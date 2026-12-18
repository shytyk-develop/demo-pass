// Shape of the site data. If a field is missing in content/site.ts, `npm run typecheck` will report it.

export type Link = { label: string; href: string };

// Color of a placeholder and of the device body. The values live in app/globals.css
export type Tone = "silver" | "sky" | "sage" | "sand" | "orange" | "midnight";

// An image. Until src is set, a placeholder labeled with size is shown.
// To use your own, put the file in public and set src: "/photo.jpg"
export type Picture = { src?: string; alt: string; size: string };

export type Highlight = { id: string; title: string; text: string; tone: Tone; device: "phone" | "laptop" | "none"; picture: Picture };
// view: which close-up to show until the picture has a src
export type Feature = { id: string; title: string; text: string; tone: Tone; view: "back" | "front"; picture: Picture };

export type Finish = { id: string; name: string; tone: Tone };
export type Option = { id: string; name: string; text: string; price: number }; // price without the currency

export type Spec = { id: string; name: string; value: string };
export type Question = { id: string; question: string; answer: string };
export type FooterColumn = { id: string; title: string; links: Link[] };
