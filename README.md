# Studio R

A white-theme website foundation for an architecture, engineering and construction brand. Built with Next.js 16, React 19 and Tailwind CSS 4.

## Development

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run lint
npm run build
```

## Global theme

- `app/layout.js` loads Playfair Display and DM Sans through `next/font`.
- `app/globals.css` contains the colour tokens, page container, body typography and responsive h1–h6 styles.
- All theme values use px units. Tailwind spacing, text and breakpoint tokens are overridden to px as well.
- Breakpoints: mobile below 768px, tablet 768–1023px, desktop 1024px and up.

### Colour tokens

| Token | Hex |
| --- | --- |
| Ink | `#0A0A0A` |
| Body | `#3A3A3A` |
| Muted | `#6B6B6B` |
| Gold | `#B8975A` |
| Gold deep | `#8A6D3B` |
| Ivory | `#F7F5F0` |
| White | `#FFFFFF` |

### Layout

Use `.container-page` for the 1440px page container. Side padding is 20px on mobile, 40px on tablet and 64px on desktop.

### Typography

Headings use Playfair Display. Body copy uses DM Sans at 16px with a comfortable reading line height. H6 uses DM Sans because Playfair below 20px loses its hairlines.
