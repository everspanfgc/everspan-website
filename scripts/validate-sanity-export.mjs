import { createClient } from "@sanity/client";
import nextEnv from "@next/env";
import { readFile, readdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

nextEnv.loadEnvConfig(process.cwd());

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "cmpbwv81";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-02-19";
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://everspan.in").replace(/\/$/, "");
const exportDirectory = path.resolve("out");
const emptyCmsRouteSlug = "no-published-content";
const client = createClient({ projectId, dataset, apiVersion, perspective: "published", useCdn: false });

const [posts, applications, faqs, resources, flooringSettings] = await Promise.all([
  client.fetch(`*[_type == "blogPost"]{
    _id, title, "slug": slug.current, "coverAsset": coverImage.asset._ref,
    excerpt, body, author, category, publishedAt
  }`),
  client.fetch(`*[_type == "application"]{
    _id, title, "slug": slug.current, "coverAsset": coverImage.asset._ref, category
  }`),
  client.fetch(`*[_type == "faq"]{_id, question, answer, category}`),
  client.fetch(`*[_type == "resource"]{
    _id, title, description, category,
    publishedAt, displayOrder,
    "coverAsset": coverImage.asset._ref,
    "fileAsset": file.asset._ref,
    "fileUrl": file.asset->url,
    "fileFilename": coalesce(file.asset->originalFilename, title + ".pdf"),
    "mimeType": file.asset->mimeType
  }`),
  client.fetch(`*[_type == "flooringCalculatorSettings" && _id == "flooringCalculatorSettings"][0] {
    _id,
    tmt {pricePerKg, gstPercentage, priceIncludesGst, weightOverrides[]{diameterMm, weightKgPerMetre}},
    gfrp {priceIncludesGst, byDiameter[]{diameterMm, weightKgPerMetre, pricePerMetre, tensileLoadKN}, lowerDiameterMapping[]{selectedDiameterMm, lowerDiameterMm}},
    gridSpacingOptions[]{label, spacingMm},
    co2 {enabled, tmtEmissionFactor, gfrpEmissionFactor, unit}
  }`),
]);

function assert(condition, message) {
  if (!condition) throw new Error(message);
}

function validateFlooringSettings(settings) {
  if (!settings) return;

  assert(settings._id === "flooringCalculatorSettings",
    "Flooring calculator settings must use the singleton document ID.");
  assert(settings.tmt && Number.isFinite(settings.tmt.pricePerKg) && settings.tmt.pricePerKg >= 0,
    "Flooring calculator settings require a non-negative TMT price per kg.");
  assert(Number.isFinite(settings.tmt.gstPercentage) && settings.tmt.gstPercentage >= 0 && settings.tmt.gstPercentage <= 100,
    "Flooring calculator settings require a GST percentage from 0 to 100.");
  assert(typeof settings.tmt.priceIncludesGst === "boolean",
    "Flooring calculator settings must specify whether the TMT price includes GST.");
  assert(settings.gfrp && typeof settings.gfrp.priceIncludesGst === "boolean",
    "Flooring calculator settings must specify whether GFRP prices include GST.");
  assert(settings.gfrp.byDiameter == null || Array.isArray(settings.gfrp.byDiameter),
    "GFRP settings by diameter must be an array.");
  assert(settings.tmt.weightOverrides == null || Array.isArray(settings.tmt.weightOverrides),
    "TMT weight overrides must be an array.");
  assert(settings.gfrp.lowerDiameterMapping == null || Array.isArray(settings.gfrp.lowerDiameterMapping),
    "Lower-diameter mapping must be an array.");

  const supportedDiameters = new Set([6, 8, 10, 12, 14, 16, 20]);
  const seenGfrpDiameters = new Set();
  for (const value of settings.gfrp.byDiameter ?? []) {
    assert(supportedDiameters.has(value.diameterMm), "GFRP settings contain an unsupported diameter.");
    assert(!seenGfrpDiameters.has(value.diameterMm), `GFRP settings repeat ${value.diameterMm} mm.`);
    seenGfrpDiameters.add(value.diameterMm);
    for (const field of ["weightKgPerMetre", "pricePerMetre", "tensileLoadKN"]) {
      assert(value[field] == null || (Number.isFinite(value[field]) && value[field] > 0),
        `GFRP ${value.diameterMm} mm ${field} must be positive when provided.`);
    }
  }
  const seenTmtOverrideDiameters = new Set();
  for (const value of settings.tmt.weightOverrides ?? []) {
    assert(supportedDiameters.has(value.diameterMm), "TMT weight overrides contain an unsupported diameter.");
    assert(!seenTmtOverrideDiameters.has(value.diameterMm), `TMT weight overrides repeat ${value.diameterMm} mm.`);
    seenTmtOverrideDiameters.add(value.diameterMm);
    assert(value.weightKgPerMetre == null || (Number.isFinite(value.weightKgPerMetre) && value.weightKgPerMetre > 0),
      `TMT ${value.diameterMm} mm weight override must be positive when provided.`);
  }

  const seenMappings = new Set();
  for (const value of settings.gfrp.lowerDiameterMapping ?? []) {
    assert(supportedDiameters.has(value.selectedDiameterMm), "Lower-diameter mapping contains an unsupported selected diameter.");
    assert(!seenMappings.has(value.selectedDiameterMm), `Lower-diameter mapping repeats ${value.selectedDiameterMm} mm.`);
    seenMappings.add(value.selectedDiameterMm);
    assert(value.lowerDiameterMm == null
      || (supportedDiameters.has(value.lowerDiameterMm) && value.lowerDiameterMm < value.selectedDiameterMm),
    `Lower-diameter mapping for ${value.selectedDiameterMm} mm must be a smaller supported diameter.`);
  }

  assert(Array.isArray(settings.gridSpacingOptions) && settings.gridSpacingOptions.length > 0,
    "Flooring calculator settings require at least one grid spacing option.");
  for (const option of settings.gridSpacingOptions) {
    assert(typeof option.label === "string" && option.label.trim().length > 0
      && Number.isFinite(option.spacingMm) && option.spacingMm >= 25 && option.spacingMm <= 2000,
    "Flooring calculator grid spacing options require a label and a spacing from 25 to 2,000 mm.");
  }

  if (settings.co2?.enabled) {
    assert(Number.isFinite(settings.co2.tmtEmissionFactor) && settings.co2.tmtEmissionFactor >= 0
      && Number.isFinite(settings.co2.gfrpEmissionFactor) && settings.co2.gfrpEmissionFactor >= 0,
    "CO₂ display is enabled but one or more emission factors are missing or invalid.");
    assert(["kgCO2ePerKg", "kgCO2ePerTonne"].includes(settings.co2.unit),
      "CO₂ display is enabled with an unsupported emission-factor unit.");
  }

}

function validateSlugs(documents, type) {
  const slugs = new Set();
  for (const document of documents) {
    assert(!document._id.startsWith("drafts.") && !document._id.startsWith("versions."),
      `${type} query returned a non-published document.`);
    assert(typeof document.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(document.slug),
      `Published ${type} "${document._id}" has a missing or invalid slug.`);
    assert(!slugs.has(document.slug), `Published ${type} documents share the slug "${document.slug}".`);
    slugs.add(document.slug);
  }
  return [...slugs];
}

for (const post of posts) {
  assert(post.title && post.coverAsset && post.excerpt && post.body?.length && post.author && post.category && post.publishedAt,
    `Published blog post "${post._id}" is missing a field required by the website.`);
}
for (const application of applications) {
  assert(application.title && application.coverAsset && application.category,
    `Published application "${application._id}" is missing a field required by the website.`);
}
for (const faq of faqs) {
  assert(faq.question && faq.answer?.length && faq.category,
    `Published FAQ "${faq._id}" is missing a field required by the website.`);
}
for (const resource of resources) {
  assert(!resource._id.startsWith("drafts.") && !resource._id.startsWith("versions."),
    `Resource query returned a non-published document: "${resource._id}".`);
  assert(resource.title && resource.category && resource.fileAsset && resource.fileUrl && resource.fileFilename && resource.mimeType === "application/pdf",
    `Published resource "${resource._id}" is missing a required field or is not a PDF.`);
  assert(["Catalogue", "Product Brochure", "Technical Datasheet", "Company Documents", "Other"].includes(resource.category),
    `Published resource "${resource._id}" has an unsupported category.`);
  assert(Number.isInteger(resource.displayOrder) && resource.displayOrder >= 0,
    `Published resource "${resource._id}" is missing a valid display order.`);
  assert(!resource.publishedAt || /^\d{4}-\d{2}-\d{2}$/.test(resource.publishedAt),
    `Published resource "${resource._id}" has an invalid publication date.`);
}
validateFlooringSettings(flooringSettings);

const blogSlugs = validateSlugs(posts, "blog post");
const applicationSlugs = validateSlugs(applications, "application");

async function assertExactCmsRouteDirectories(section, expectedSlugs) {
  const entries = await readdir(path.join(exportDirectory, section), { withFileTypes: true });
  const actualSlugs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  const expected = (expectedSlugs.length ? expectedSlugs : [emptyCmsRouteSlug]).sort();
  assert(actualSlugs.length === expected.length && actualSlugs.every((slug, index) => slug === expected[index]),
    `Generated ${section} routes do not match the currently published Sanity documents.`);
}

async function exists(filePath) {
  try {
    const entry = await stat(filePath);
    return entry.isFile() && entry.size > 0;
  } catch {
    return false;
  }
}

function exportFileForRoute(route) {
  const normalized = decodeURIComponent(route).replace(/^\/+|\/+$/g, "");
  return path.join(exportDirectory, normalized, "index.html");
}

async function readExport(route) {
  const file = exportFileForRoute(route);
  assert(await exists(file), `Expected generated page is missing: ${route}`);
  return readFile(file, "utf8");
}

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#x27;");
}

assert(await exists(path.join(exportDirectory, "index.html")), "Static export is missing out/index.html.");
assert(await exists(path.join(exportDirectory, "sitemap.xml")), "Static export is missing out/sitemap.xml.");
assert(await exists(path.join(exportDirectory, "robots.txt")), "Static export is missing out/robots.txt.");

const productCatalogue = await readFile("lib/product-catalogue.ts", "utf8");
const catalogueSourceEnd = productCatalogue.indexOf("export const productDirectoryItems");
const catalogueSource = catalogueSourceEnd < 0 ? productCatalogue : productCatalogue.slice(0, catalogueSourceEnd);
const productSlugs = [...catalogueSource.matchAll(/\bslug:\s*"([a-z0-9-]+)"/g)].map((match) => match[1]);
const productImages = [...catalogueSource.matchAll(/\bimage:\s*"\/([^"]+)"/g)].map((match) => match[1]);
assert(productSlugs.length === 14, `Expected 14 catalogue product routes; found ${productSlugs.length}.`);
assert(new Set(productSlugs).size === productSlugs.length, "Catalogue product routes contain duplicate slugs.");
const productRoutes = ["gfrp-rebar", ...productSlugs];
assert(new Set(productRoutes).size === 15, "Expected 15 unique product routes.");

for (const route of productRoutes) {
  await readExport(`/products/${route}/`);
}

const requiredAssets = [...new Set([
  "catalogue/Everspan_Catalogue.pdf",
  "images/everspan-logo.png",
  "images/products/product-placeholder.svg",
  "images/products/gfrp-rebar/hero.jpg",
  "hero-images/flooring-reinforcement.webp",
  "hero-images/fabrication.webp",
  "hero-images/everspan-fibers-pouring-fixed.webp",
  "hero-images/crack-control-plastering-in-progress.webp",
  "hero-images/frp-product-showcase-with-bathroom-jali.webp",
  "about-us-images/same-structure-15-years-later.png",
  "images/products/block-joint/block_joint.PNG",
  "images/products/ready-plaster/ready_plaster.PNG",
  "images/products/product-sheets/crack-control-fibres.jpg",
  "images/products/product-sheets/frp-moulded-grating.jpg",
  "images/products/product-sheets/frp-cable-trays.jpg",
  "images/products/product-sheets/concrete-reinforcement-fibre.jpg",
  ...new Set(productImages),
])];
for (const asset of requiredAssets) {
  assert(await exists(path.join(exportDirectory, asset)), `Required exported asset is missing: ${asset}`);
}

const homepage = await readExport("/");
const blogListing = await readExport("/blogs/");
const applicationListing = await readExport("/applications/");
const faqListing = await readExport("/faqs/");
const resourceListing = await readExport("/resources/");
const gfrpCalculatorPage = await readExport("/products/gfrp-rebar/");
await readExport("/about/");
await readExport("/products/");
assert(gfrpCalculatorPage.includes("CALCULATE YOUR SAVINGS"),
  "The GFRP Rebar product page is missing the Flooring Cost & Savings Calculator.");
assert(gfrpCalculatorPage.includes("Final reinforcement selection must be approved by a qualified structural engineer."),
  "The flooring calculator is missing its required engineering disclaimer.");
await assertExactCmsRouteDirectories("blogs", blogSlugs);
await assertExactCmsRouteDirectories("applications", applicationSlugs);

for (const post of posts) {
  const detail = await readExport(`/blogs/${post.slug}/`);
  assert(detail.includes(escapeHtml(post.title)), `Published blog post is missing from its generated detail page: ${post.slug}`);
  assert(blogListing.includes(escapeHtml(post.title)), `Published blog post is missing from the blog listing: ${post.slug}`);
}
for (const post of posts.slice(0, 3)) {
  assert(homepage.includes(escapeHtml(post.title)), `Published blog post is missing from the homepage highlights: ${post.slug}`);
}
for (const application of applications) {
  const detail = await readExport(`/applications/${application.slug}/`);
  assert(detail.includes(escapeHtml(application.title)), `Published application is missing from its generated detail page: ${application.slug}`);
  assert(applicationListing.includes(escapeHtml(application.title)), `Published application is missing from the applications listing: ${application.slug}`);
}
for (const faq of faqs) {
  assert(faqListing.includes(escapeHtml(faq.question)), `Published FAQ is missing from the generated FAQ page: ${faq._id}`);
}
for (const resource of resources) {
  assert(resourceListing.includes(escapeHtml(resource.title)), `Published resource is missing from the resources listing: ${resource._id}`);
  const expectedDownloadUrl = new URL(resource.fileUrl);
  expectedDownloadUrl.searchParams.set("dl", resource.fileFilename);
  assert(resourceListing.includes(`href="${escapeHtml(expectedDownloadUrl.toString())}"`),
    `Published resource download does not point to its Sanity PDF asset: ${resource._id}`);
}

const sitemap = await readFile(path.join(exportDirectory, "sitemap.xml"), "utf8");
const sitemapUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].replaceAll("&amp;", "&"));
const sitemapPaths = sitemapUrls.map((url) => new URL(url).pathname);
assert(sitemapPaths.includes("/"), "Sitemap is missing the homepage.");
for (const route of ["/about/", "/products/", "/resources/"]) {
  assert(sitemapPaths.includes(route), `Sitemap is missing static route: ${route}`);
}
for (const route of productRoutes) {
  assert(sitemapPaths.includes(`/products/${route}/`), `Sitemap is missing product route: ${route}`);
}
for (const slug of blogSlugs) {
  assert(sitemapPaths.includes(`/blogs/${slug}/`), `Sitemap is missing published blog route: ${slug}`);
}
for (const slug of applicationSlugs) {
  assert(sitemapPaths.includes(`/applications/${slug}/`), `Sitemap is missing published application route: ${slug}`);
}
const sitemapBlogSlugs = sitemapPaths.filter((route) => route.startsWith("/blogs/") && route !== "/blogs/")
  .map((route) => route.split("/")[2]);
const sitemapApplicationSlugs = sitemapPaths.filter((route) => route.startsWith("/applications/") && route !== "/applications/")
  .map((route) => route.split("/")[2]);
assert(sitemapBlogSlugs.length === blogSlugs.length && blogSlugs.every((slug) => sitemapBlogSlugs.includes(slug)),
  "Sitemap contains stale or duplicate blog routes.");
assert(sitemapApplicationSlugs.length === applicationSlugs.length && applicationSlugs.every((slug) => sitemapApplicationSlugs.includes(slug)),
  "Sitemap contains stale or duplicate application routes.");

async function collectHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectHtmlFiles(fullPath));
    else if (entry.isFile() && entry.name.endsWith(".html")) files.push(fullPath);
  }
  return files;
}

const htmlFiles = await collectHtmlFiles(exportDirectory);
const exportedHtml = await Promise.all(htmlFiles.map((file) => readFile(file, "utf8")));
const siteOrigin = new URL(siteUrl).origin;
let checkedInternalLinks = 0;
for (let index = 0; index < htmlFiles.length; index += 1) {
  const source = htmlFiles[index];
  const html = exportedHtml[index];
  const relativeDirectory = path.relative(exportDirectory, path.dirname(source)).replaceAll(path.sep, "/");
  const sourceUrl = new URL(`/${relativeDirectory ? `${relativeDirectory}/` : ""}`, siteOrigin);
  for (const match of html.matchAll(/\b(?:href|src|action|poster)\s*=\s*["']([^"'<>]+)["']/gi)) {
    const reference = match[1].trim();
    if (!reference || reference.startsWith("#") || /^(?:data:|mailto:|tel:|javascript:)/i.test(reference)) continue;
    let target;
    try {
      target = new URL(reference, sourceUrl);
    } catch {
      throw new Error(`Invalid local link in ${path.relative(exportDirectory, source)}: ${reference}`);
    }
    if (target.origin !== siteOrigin) continue;

    let pathname;
    try {
      pathname = decodeURIComponent(target.pathname);
    } catch {
      throw new Error(`Invalid URL encoding in ${path.relative(exportDirectory, source)}: ${reference}`);
    }
    let targetPath = path.join(exportDirectory, pathname.replace(/^\/+/, ""));
    if (pathname.endsWith("/")) targetPath = path.join(targetPath, "index.html");
    else if (!(await exists(targetPath)) && await exists(path.join(targetPath, "index.html"))) {
      targetPath = path.join(targetPath, "index.html");
    }
    assert(await exists(targetPath), `Broken internal link in ${path.relative(exportDirectory, source)}: ${reference}`);
    checkedInternalLinks += 1;
  }
}

for (const route of productRoutes) {
  const link = `href="/products/${route}/"`;
  assert(exportedHtml.some((html) => html.includes(link)), `No generated page links to product route: ${route}`);
}

const manifestFileArgument = process.argv.find((argument) => argument.startsWith("--write-manifest="));
if (manifestFileArgument) {
  const manifestFile = manifestFileArgument.slice("--write-manifest=".length);
  const manifestEntries = [
    ...productRoutes.map((slug) => `product:${slug}`),
    ...blogSlugs.map((slug) => `blog:${slug}`),
    ...applicationSlugs.map((slug) => `application:${slug}`),
    ...resources.map(({ _id }) => `resource:${_id}`),
    ...requiredAssets.map((asset) => `asset:${asset}`),
  ];
  await writeFile(manifestFile, manifestEntries.join("\n") + "\n", "utf8");
}

console.log(`FLOORING_SETTINGS_OK source=${flooringSettings ? "published" : "fallback"}`);
console.log(`SANITY_EXPORT_OK blogPosts=${posts.length} applications=${applications.length} faqs=${faqs.length} resources=${resources.length}`);
console.log(`PRODUCT_ROUTES_OK count=${productRoutes.length}`);
console.log(`SITEMAP_OK cmsRoutes=${blogSlugs.length + applicationSlugs.length}`);
console.log(`INTERNAL_LINKS_OK checked=${checkedInternalLinks} htmlFiles=${htmlFiles.length}`);
