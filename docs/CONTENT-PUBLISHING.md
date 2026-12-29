# Everspan content publishing and deployment

The website is a Next.js static export hosted on the existing Hosting.com account. Sanity publication is reflected on `https://everspan.in` after the workflow builds and validates the export. There is no runtime CMS fetch or on-demand revalidation.

Supported Sanity document types are `blogPost`, `faq`, `application`, `resource`, and the singleton `rebarCalculatorSettings`. Resources have a required PDF and title, a category, display order, optional short description and cover image, and an optional publication date. Create them from **Resources** in the same Sanity Studio used for posts and applications. The rebar calculator singleton provides editable rates, weights, GST treatment, grid options, tensile-load capacity, and verified CO₂ factors. The frontend fetches with the `published` perspective and `useCdn: false`; drafts are not public. The export validator checks CMS documents, PDF file type, published calculator settings when present, generated pages and actual Sanity PDF download URLs, exact CMS sitemap routes, product routes, local assets, and generated HTML internal links. Fetch or validation errors stop deployment before upload.

Blog articles support product tags and an optional YouTube video block in the article editor. Add a YouTube video block and paste its HTTPS video link; only supported YouTube video URLs render as an embedded player. Applications and FAQs also have a **Related products** selector covering the products in the website directory. Published applications tagged for a product appear on that product page, and related product FAQs appear at the end of the matching page.

## One-time setup

Complete the staging check before configuring the webhook. The first manual workflow run must target staging.

### Create a least-privilege GitHub token

1. In GitHub, open **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.
2. Select resource owner `everspanfgc`, restrict repository access to `everspan-website` only, and set a token expiration.
3. Grant only the repository permission **Contents: Read and write**. Do not grant organization permissions or access to other repositories.
4. Generate the token and store it in an approved password manager. Never commit it, place it in `.env.local`, add it to build variables, or send it in chat.
5. To rotate it, create a replacement token, update the Sanity webhook Authorization header, verify a staging workflow run, and revoke the old token in GitHub token settings.

### Verify staging

1. In this repository's GitHub **Actions** tab, select **Publish Sanity content and deploy Everspan**.
2. Choose **Run workflow**, branch `main`, and target **staging**.
3. Confirm build output contains `SANITY_EXPORT_OK`, `PRODUCT_ROUTES_OK`, `SITEMAP_OK`, and `INTERNAL_LINKS_OK`; confirm the staging job ends with `STAGING_DEPLOY_OK`.
4. The job writes only to `~/everspan-staging` and verifies the homepage, all 15 product pages, the current published blog/application routes, sitemap, robots file, catalogue PDF, logo, product images, and placeholder. It does not touch `public_html`.

No staging HTTP hostname has been verified. If Hosting.com provides a preview URL, inspect the staged pages there as well. Do not configure the Sanity webhook until the staging run succeeds.

### Configure the Sanity webhook

In the Sanity project, open **Manage → API → Webhooks → Create webhook**:

| Setting | Value |
| --- | --- |
| Name | Everspan published content |
| URL | `https://api.github.com/repos/everspanfgc/everspan-website/dispatches` |
| Dataset | `production` |
| Events | Create, Update, Delete |
| Include drafts | Disabled |
| Include all versions | Disabled |
| HTTP method | `POST` |
| `Authorization` header | Enter the literal `Bearer`, one space, then paste the fine-grained token directly into Sanity |
| `Accept` header | `application/vnd.github+json` |
| `X-GitHub-Api-Version` header | `2022-11-28` |
| Filter (GROQ) | `coalesce(after()._type, before()._type) in ["blogPost", "faq", "application", "resource", "rebarCalculatorSettings"]` |

Set the projection to:

```groq
{
  "event_type": "sanity-publish",
  "client_payload": {
    "document_type": coalesce(after()._type, before()._type),
    "document_id": coalesce(after()._id, before()._id)
  }
}
```

Sanity sends webhook projections as JSON and supplies `Content-Type: application/json`. The event type and payload shape above match GitHub's repository-dispatch API. Validate/save the filter and projection in Sanity's webhook editor before creating the webhook.

Draft and version events stay disabled. Sanity's default webhook behavior ignores draft-only changes. Publishing or editing a published document triggers a build; unpublishing/deleting triggers a delete event, with `before()` supplying its type and ID. The next fresh export therefore omits unpublished pages and stale slug routes.

## Ongoing publishing

Once the webhook is enabled with the filter above, publish a supported post, FAQ, application, resource, or rebar calculator settings document in Sanity Studio; the webhook dispatches the `sanity-publish` repository event and GitHub builds from `main`. The checked-in workflows currently have `repository_dispatch` and `workflow_dispatch` triggers only; none has a `push` trigger. A regular push to `main` does not deploy production. Manual workflow runs default to staging. Production can also be chosen manually, but should only be used intentionally.

The filter shown here is a required **manual update in Sanity** for an existing webhook. Repository documentation and code cannot change that external configuration, and this work does not claim that the Sanity webhook has been edited or verified.

The workflow uses Node.js 24 and `npm ci`, then `npm run build` and `npm run validate:export`. A build, Sanity fetch, or export-validation failure prevents deployment.

### Production release and rollback

Repository dispatch deploys to production. The workflow:

1. Uploads the validated export to a unique `~/everspan-release-<run-id>-<attempt>` directory, never directly over live files.
2. Copies top-level hidden host files and known hosting configuration entries from the current `public_html` into the release, preserving files such as `.htaccess`, `.well-known`, `cgi-bin`, `error_docs`, `php.ini`, and `web.config`.
3. Verifies the complete release, including the homepage, sitemap, robots file, all product routes, CMS routes, and required assets.
4. Moves the existing `public_html` to a unique `~/everspan-rollback-*` directory, promotes the verified release, and checks the public homepage, all product pages, and sitemap over HTTPS.
5. Restores the previous `public_html` automatically if promotion fails or an HTTP smoke check fails.

After a successful deployment, the five newest automatic rollback directories are retained. The retention pattern is restricted to `everspan-rollback-*` and does not include or modify `public_html-backup-20261029`. Production deployments are serialized and are not canceled in progress. DNS is not changed.

## Host verification boundary

The workflow reuses `HOSTING_SSH_PRIVATE_KEY` and `HOSTING_KNOWN_HOSTS`, host `190.92.174.187`, account `everspan3`, port 22, and strict host-key checking from the existing staging workflow. These GitHub secret values are never logged. Host-side access, directory permissions, free disk space, staging preview URL, and any Hosting.com-specific configuration outside top-level hidden files remain unverified until the staging run. Production promotion deliberately stops unless `public_html` exists as a real directory rather than a symlink.

Never deploy to the live `public_html` manually, change DNS, or overwrite/rename `public_html-backup-20261029`.
