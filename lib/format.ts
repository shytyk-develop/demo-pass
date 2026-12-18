import { site } from "@/content/site";

export const formatPrice = (price: number) => `${site.currency}${price.toLocaleString("en-US")}`;
