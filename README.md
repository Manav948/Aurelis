# Resonex

A single-page frontend showcase built around headphones, sound, and quiet editorial design.

Resonex is a concept brand, not a store or full-stack application. There is no backend, database, login, or real checkout. It exists purely to explore layout, typography, product presentation, and scroll-driven motion on the web.

## Why I Built This

Most product pages feel loud and crowded. I wanted to try the opposite: a calm, visual page where the headphones do most of the talking and motion supports the reading pace instead of distracting from it.

Building this gave me a focused space to experiment with:

- How typography, white space, and pacing shape a product story
- Mixing horizontal and vertical movement without breaking the flow of reading
- Keeping transitions smooth while staying light and responsive across screen sizes
- Respecting `prefers-reduced-motion` so animations stay optional

## Built With

- **Next.js** and **React**
- **TypeScript**
- **Tailwind CSS**
- **GSAP** with ScrollTrigger
- **Lenis** for smooth scrolling

## Running It Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

To check types or build the static output:

```bash
npm run typecheck
npm run build
```

## Note

Product names, prices, testimonials, and addresses on the page are placeholders used strictly for visual presentation. Third-party brand marks visible in product photography belong to their respective owners.

