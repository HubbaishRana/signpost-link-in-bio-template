# Signpost: free link-in-bio page template for React, Next.js, Vue and HTML

[![Signpost demo: Link-in-bio page](media/signpost.jpg)](https://motionmart.store/p/signpost/signpost-page)

Signpost is a free link-in-bio page template, MIT licensed. Five complete pages: the public page, Editor, Analytics, Templates, and Settings and publish. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, with no dependencies.

**[Open the live demo](https://motionmart.store/p/signpost)**

A link-in-bio template in five pages, light with a designed dark version, built around one creator, Ren Takeda, a home cook in Leeds. The public page sets his name in big expanded type whose letters rise from a mask, then gives every link its own flat colour field: a featured cookbook with a photo, a video placeholder that plays, a newsletter signup that checks the address, a cooking class to book, a shop item, plain links and a row of neutral social icons. Point at a link and its colours invert in a wipe from the side your pointer came in. On a phone it is one column; on a wide screen the name stays on the left while the blocks scroll on the right. The editor shows the same page live in a phone beside the block list: drag a block and it follows the pointer one to one, the others make room and it springs into place with the speed you let go at, or lift it with Space and move it with the arrow keys. Pick one of six themes and the whole page restyles as one coordinated morph; add a block of any of the seven types and it wipes in. Analytics counts views and clicks per block from one 180-day data set, with a daily chart that draws itself, a scrubber and the click share laid over the page itself. Templates shows the same page in six very different themes on live phones that open into a large preview. Settings covers the page address, a custom domain with the DNS record to add, a search title and description with a live search result preview, a share card preview and publishing. Pages change behind a poster curtain. Photos from Unsplash, Anybody and Onest served with the kit, phones to wide screens, keyboard ready, reduced motion.

## Pages

| Page | What it does |
|---|---|
| [Link-in-bio page](https://motionmart.store/p/signpost/signpost-page) | The creator’s name rises letter by letter, then one poster block per link; point at a link and its colours invert in a wipe from your side. |
| [Editor](https://motionmart.store/p/signpost/signpost-editor) | Drag a block and the live page beside it reorders; pick a theme and the whole page restyles as one coordinated morph. |
| [Analytics](https://motionmart.store/p/signpost/signpost-analytics) | Views and clicks per block from one data set: a chart that draws itself with a scrubber, and the click share laid over the page. |
| [Templates](https://motionmart.store/p/signpost/signpost-templates) | The same page in six very different themes on live phones; open one into a large preview and use it. |
| [Settings and publish](https://motionmart.store/p/signpost/signpost-settings) | A custom domain with its DNS record, a search title and description with a live result preview, a share card and publishing. |

Each one has its own live demo on the store; click its name.

## Use it

Every page is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the page folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

Or let the shadcn CLI copy the React files for you, one page at a time or all 5 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/signpost-page.json
npx motionmart add signpost
```

### With an AI coding agent

Claude Code can add Signpost for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Signpost pages to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#8800b4`. Set `--signpost-accent` (and `--signpost-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --signpost-accent: #e8431c;
}
```

## Questions

### Is this a self-hosted link-in-bio page?

It is the complete interface: the public page, a drag and drop editor and analytics. It ships with sample data; connect your own storage and sign-in to run it for real accounts.

### How many themes does it have?

Six. Choose one in the editor and the whole page restyles beside you.

### Does Signpost work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Do I have to install a package?

No. You copy the files into your project and they are yours to edit. Only the Motion version uses a package, `motion`.

### Can I use Signpost in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free website templates

- [Halo](https://github.com/HubbaishRana/halo-portfolio-website-template): portfolio website template
- [Mise](https://github.com/HubbaishRana/mise-restaurant-website-template): restaurant website template
- [Vow](https://github.com/HubbaishRana/vow-wedding-website-template): wedding planner and photographer website template
- [Negative](https://github.com/HubbaishRana/negative-photography-portfolio-website): photography portfolio website template
- [Morrow](https://github.com/HubbaishRana/morrow-design-studio-website-template): design studio website template
- [Studio](https://github.com/HubbaishRana/studio-website-template): agency and freelancer website template
- [Feedline](https://github.com/HubbaishRana/feedline-social-media-agency-website): social media agency website template
- [Prism](https://github.com/HubbaishRana/prism-3d-landing-page): 3D landing page template

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Signpost is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
