import {
  Cable,
  CircleDot,
  Clock3,
  Droplets,
  Feather,
  FileText,
  Flame,
  Hand,
  Layers,
  Link,
  MapPin,
  PackageCheck,
  Paintbrush,
  Palette,
  PlugZap,
  Repeat,
  Ruler,
  Settings,
  Shapes,
  ShieldCheck,
  Sparkles,
  Sun,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import type { CatalogueBenefitIcon } from "@/lib/product-catalogue";

const namedIcons = {
  "shield-check": ShieldCheck,
  paintbrush: Paintbrush,
  feather: Feather,
  settings: Settings,
  sun: Sun,
  "plug-zap": PlugZap,
} satisfies Record<CatalogueBenefitIcon, LucideIcon>;

export function ProductFeatureIcon({
  label,
  icon,
  size = 19,
}: {
  label: string;
  icon?: CatalogueBenefitIcon;
  size?: number;
}) {
  const text = label.toLowerCase();
  const Icon = icon
    ? namedIcons[icon]
    : text.includes("non-conductive") || text.includes("electrical")
      ? PlugZap
      : text.includes("water") || text.includes("wet")
        ? Droplets
        : text.includes("fire")
          ? Flame
          : text.includes("corrosion") || text.includes("rust") || text.includes("crack") || text.includes("strength") || text.includes("durability") || text.includes("service life") || text.includes("resistant")
            ? ShieldCheck
            : text.includes("lightweight")
              ? Feather
              : text.includes("colour") || text.includes("color")
                ? Palette
                : text.includes("paint") || text.includes("finish")
                  ? Paintbrush
                  : text.includes("dimension") || text.includes("size") || text.includes("length")
                    ? Ruler
                    : text.includes("time") || text.includes("curing")
                      ? Clock3
                      : text.includes("site") || text.includes("project suitability")
                        ? MapPin
                        : text.includes("availability") || text.includes("supply") || text.includes("coil")
                          ? PackageCheck
                          : text.includes("documentation")
                            ? FileText
                            : text.includes("bond")
                              ? Link
                              : text.includes("cable") || text.includes("tray")
                                ? Cable
                                : text.includes("accessory") || text.includes("maintenance")
                                  ? Wrench
                                  : text.includes("workability") || text.includes("application") || text.includes("clean") || text.includes("easy to use")
                                    ? Hand
                                    : text.includes("shape") || text.includes("design") || text.includes("configuration")
                                      ? Shapes
                                      : text.includes("fibre") || text.includes("fiber") || text.includes("material") || text.includes("grating") || text.includes("mortar") || text.includes("option") || text.includes("type")
                                        ? Layers
                                        : text.includes("perforated")
                                          ? CircleDot
                                          : text.includes("weather")
                                            ? Sun
                                            : text.includes("consistent")
                                              ? Repeat
                                              : Sparkles;

  return <Icon size={size} aria-hidden="true" />;
}
