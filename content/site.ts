// All text, prices, images and links of the site. Change the values in quotes, the layout needs no edits.

import type { Feature, Finish, FooterColumn, Highlight, Link, Option, Picture, Question, Spec } from "./types";

// Name, search description, currency, email
export const site = {
  name: "Apple",
  seoTitle: "Product",
  seoDescription: "A short description of the product for search results.",
  currency: "$",
  email: "hello@example.com",
};

// Top menu. href points to a section id
export const navigation: Link[] = [
  { label: "Highlights", href: "#highlights" },
  { label: "Features", href: "#features" },
  { label: "Story", href: "#story" },
  { label: "Specs", href: "#specs" },
];

export const headerButton: Link = { label: "Buy", href: "#buy" };

// Slim bar fixed to the bottom. The starting price is the cheapest size
export const buyBar = { priceLabel: "From", button: { label: "Buy", href: "#buy" } satisfies Link };

// Hero
export const hero = {
  eyebrow: "New",
  title: "Designed to make every day easier.",
  text: "Use this paragraph to say what the product is and who it is for. Two sentences are enough.",
  primaryButton: { label: "Buy", href: "#buy" },
  secondaryButton: { label: "Learn more", href: "#features" },
  finishLabel: "Finish",
  // Three short facts under the devices
  facts: [
    { id: "speed", value: "2×", label: "Faster than before" },
    { id: "battery", value: "18 hr", label: "All-day battery" },
    { id: "weight", value: "1.2 kg", label: "Light enough to carry" },
  ],
};

export const heroLaptop: Picture = {
  src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&h=1000&q=80",
  alt: "Product on a laptop",
  size: "2560 × 1600",
};
export const heroPhone: Picture = {
  src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=600&h=1300&q=80",
  alt: "Product on a phone",
  size: "1179 × 2556",
};

// Cards that scroll sideways
export const highlights = { title: "Get the highlights." };

export const highlightCards: Highlight[] = [
  {
    id: "first",
    title: "The first thing people should know.",
    text: "One sentence that explains it.",
    tone: "orange",
    device: "phone",
    picture: { alt: "First highlight", size: "1179 × 2556" },
  },
  {
    id: "second",
    title: "A second reason to care.",
    text: "Keep every card to a single idea.",
    tone: "silver",
    device: "laptop",
    picture: { alt: "Second highlight", size: "2560 × 1600" },
  },
  {
    id: "third",
    title: "Something they will notice on day one.",
    text: "Name the detail, then stop.",
    tone: "midnight",
    device: "phone",
    picture: { alt: "Third highlight", size: "1179 × 2556" },
  },
  {
    id: "fourth",
    title: "The part you are proud of.",
    text: "A photo works well on this card.",
    tone: "sage",
    device: "none",
    picture: { alt: "Fourth highlight", size: "1200 × 1000" },
  },
];

// Two features with large images
export const features = {
  title: "Show how it works.",
  link: { label: "See all specs", href: "#specs" },
};

export const featureList: Feature[] = [
  {
    id: "main",
    title: "Main feature.",
    text: "Describe what it does in plain words, then say what changes for the person using it. This paragraph can run to three or four lines.",
    tone: "sky",
    view: "back",
    picture: { alt: "Main feature", size: "1600 × 1200" },
  },
  {
    id: "supporting",
    title: "Supporting feature.",
    text: "A shorter note about something that makes the main feature better.",
    tone: "sand",
    view: "front",
    picture: { alt: "Supporting feature", size: "1100 × 1200" },
  },
];

// Paragraphs
export const story = {
  title: "Tell the longer story.",
  lead: "Open with the sentence you would say out loud if someone asked why this exists.",
  paragraphs: [
    "Use this paragraph for the background. Where did the idea come from, what was missing, and who noticed it first? Real names and dates are better than adjectives.",
    "Use the next one for the work itself. Mention a decision that was hard to make and what you gave up for it. Readers remember trade-offs.",
    "Finish with what happens next. You can add or delete paragraphs here, and the page will adjust.",
  ],
  link: { label: "Read more", href: "#" },
};

// Configurator. The first finish and size are selected by default
export const configurator = {
  title: "Choose yours.",
  finishLabel: "Finish",
  sizeLabel: "Size",
  extrasLabel: "Add-ons",
  quantityLabel: "Quantity",
  totalLabel: "Total",
  button: "Continue",
};

export const finishes: Finish[] = [
  { id: "orange", name: "Orange", tone: "orange" },
  { id: "silver", name: "Silver", tone: "silver" },
  { id: "sky", name: "Sky", tone: "sky" },
  { id: "midnight", name: "Midnight", tone: "midnight" },
];

export const sizes: Option[] = [
  { id: "regular", name: "Regular", text: "Short note about this size", price: 100 },
  { id: "large", name: "Large", text: "Short note about this size", price: 150 },
];

export const extras: Option[] = [
  { id: "care", name: "Extended care", text: "What the add-on includes", price: 20 },
  { id: "gift", name: "Gift wrap", text: "What the add-on includes", price: 5 },
];

// Specs
export const specs = { title: "Specs." };

export const specList: Spec[] = [
  { id: "dimensions", name: "Dimensions", value: "00.0 × 00.0 × 0.0 mm" },
  { id: "weight", name: "Weight", value: "000 grams" },
  { id: "materials", name: "Materials", value: "First material, second material" },
  { id: "box", name: "In the box", value: "Product, cable, printed guide" },
  { id: "warranty", name: "Warranty", value: "00 months" },
];

// Questions and answers
export const faq = { title: "Questions." };

export const questions: Question[] = [
  { id: "first", question: "What do people ask most often?", answer: "Put the direct answer in the first sentence. Add one more sentence if it needs a condition or an example." },
  { id: "delivery", question: "How long does delivery take?", answer: "Write the usual number of days and what can change it." },
  { id: "returns", question: "Can I return it?", answer: "Write the return period and who pays for shipping." },
  { id: "contact", question: "How do I get help?", answer: "Say where to write and how soon you reply." },
];

// Call to action at the bottom of the page
export const closing = {
  title: "End with one clear step.",
  button: { label: "Buy", href: "#buy" },
  link: { label: "Contact us", href: "mailto:hello@example.com" },
};

// Footer
export const footerColumns: FooterColumn[] = [
  { id: "product", title: "Product", links: [{ label: "Highlights", href: "#highlights" }, { label: "Features", href: "#features" }, { label: "Specs", href: "#specs" }] },
  { id: "company", title: "Company", links: [{ label: "Story", href: "#story" }, { label: "Careers", href: "#" }, { label: "Press", href: "#" }] },
  { id: "support", title: "Support", links: [{ label: "Questions", href: "#questions" }, { label: "Contact us", href: "mailto:hello@example.com" }] },
];

export const footer = { note: "Company name, street address, city, country." };
