import type { CartConfig, Product } from "@/lib/types";

export const MOTOR_ADDON = 289;

export function configuredPrice(product: Product, config?: CartConfig): number {
  if (product.quoteOnly) return product.price;
  const width = config?.width ?? product.baseWidth;
  const height = config?.height ?? product.baseHeight;
  const baseArea = Math.max(1, (product.baseWidth * product.baseHeight) / 144);
  const area = Math.max(1, (width * height) / 144);
  let price = product.madeToMeasure
    ? Math.max(product.price, Math.round(product.price * (area / baseArea)))
    : product.price;
  if (config?.motorized && product.motorizationAvailable && !product.motorized) {
    price += MOTOR_ADDON;
  }
  if (config?.unitPrice && config.unitPrice > 0) price = config.unitPrice;
  return price;
}

export function configKey(config?: CartConfig): string {
  if (!config) return "default";
  return [
    config.width ?? "",
    config.height ?? "",
    config.fabric ?? "",
    config.mount ?? "",
    config.motorized ? "m" : "",
    config.control ?? "",
  ].join("|");
}

export function configLabel(config?: CartConfig): string {
  if (!config) return "";
  const parts: string[] = [];
  if (config.width && config.height) parts.push(`${config.width}×${config.height} in`);
  if (config.fabric) parts.push(config.fabric);
  if (config.mount) parts.push(config.mount);
  if (config.motorized) parts.push("Motorized");
  if (config.control) parts.push(config.control);
  return parts.join(" · ");
}
