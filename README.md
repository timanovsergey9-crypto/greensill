# GreenSill

Official English-language journal for GreenSill, paired with the Pinterest account [@greensilltips](https://www.pinterest.com/greensilltips/).

## Local development

```sh
npm install
npm run dev
```

The site builds to static files:

```sh
npm run build
npm run preview
```

## Add a post

1. Create a Markdown file in `src/content/posts/`. The filename becomes the URL slug: `src/content/posts/my-new-guide.md` publishes at `/posts/my-new-guide`.
2. Copy the frontmatter from an existing post and update the title, description, board, hero image, keywords, and shop item ids.
3. Put any new photo in `public/images/`.
4. Rebuild. The home page, board page, and sitemap pick up the new post automatically.

Board slugs:

- `windowsill-herb-garden-ideas`
- `microgreens-growing-guide`
- `indoor-kitchen-garden-tips`
- `easy-green-recipes-meal-prep`
- `small-space-plant-care-tips`

## Amazon Associates tag

Open `src/data/affiliates.ts` and set `AMAZON_ASSOCIATE_TAG` to your Associate ID. Product links stay as Amazon search URLs and gain the tag automatically.

## GitHub Pages

The production build is configured for `https://timanovsergey9-crypto.github.io/greensill/`.

```sh
npm run build
```

The static files in `dist/` include a `.nojekyll` file, `404.html`, `sitemap.xml`, and `robots.txt`. Publish the contents of `dist/` so every route is a real `index.html` file under `/greensill/`.
