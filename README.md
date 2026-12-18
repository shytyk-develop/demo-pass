# Product site template

A one-page product site in an Apple-like style, with placeholders instead of real text and images.

```bash
npm install
npm run dev
```

Open the address the command prints, usually http://localhost:3000.

## Replacing the placeholders

All content lives in `content/site.ts`: text, buttons, prices, questions and specs.

To use your own image, put the file in the `public` folder (create it if it is missing) and add `src`:

```ts
export const heroLaptop: Picture = { src: "/laptop.jpg", alt: "Product on a laptop", size: "2560 × 1600" };
```

The project map for agents is in `AGENTS.md`.
