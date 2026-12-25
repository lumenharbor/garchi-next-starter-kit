# Garchi CMS — Next.js Starter Kit

A Next.js starter kit for [Garchi CMS](https://garchi.co.uk), a cloud-based
headless CMS with a full-write MCP server. Clone it, add an API key, and you
have a Next.js app rendering content from Garchi — with the option of letting
an AI agent author that content for you.

Use it as the base for a new project, or as a reference for wiring Garchi into
an existing one.

## Requirements

- Node.js 22.12+
- A free Garchi account — [sign up](https://garchi.co.uk)

## Quick start

```bash
git clone https://github.com/lumenharbor/garchi-next-starter-kit.git
cd garchi-next-starter-kit
npm install
```

`npm install` creates `.env.local` from `.env.example`. Add your Garchi
credentials to it:

```env
GARCHI_API_URL=https://garchi.co.uk/api/v2
GARCHI_API_KEY=your_api_key
GARCHI_SPACE_UID=your_space_uid
```

Your API key is in the Garchi CMS dashboard under Settings → API Keys.

These are server-side variables — no `NEXT_PUBLIC_` prefix. Content is fetched
in server components, so the key never reaches the browser.

To preview drafts on a production site, also set `GARCHI_PREVIEW_TOKEN` (from
Space Settings) and add `?preview_token=YOUR_TOKEN` to the page address. With no
token set, production only shows published content. `npm run dev` always shows
drafts.

```bash
npm run dev
```

Visit `http://localhost:3000` to see your home page from Garchi, or `/about` for
the example page in this kit.

To run it in production:

```bash
npm run build
npm run start
```

## Let an agent build the content

Garchi CMS ships an MCP server, so an AI agent can create and edit content directly
— pages, section trees, structured data, images — while this starter kit
renders it.

Add the server to your MCP client (Claude Desktop, Claude Code, Cursor):

```json
{
  "mcpServers": {
    "GarchiCMS": {
      "url": "https://garchi.co.uk/mcp-oauth"
    }
  }
}
```

Then try: *"Run prerequisites for my Garchi space, then create a services
page with a hero and three feature sections."* Then open `/services` in your
Next.js app and it's there.

## Links

- [Documentation](https://garchi.co.uk/documentation)
- [Next.js usage guide](https://garchi.co.uk/documentation/1.0/usage/next-app-router)
- [API reference](https://garchi.co.uk/docs)
- Starter kits for [Laravel](https://github.com/lumenharbor/garchi-laravel-starter-kit) and [Nuxt](https://github.com/lumenharbor/garchi-nuxt-starter-kit)

## Licence

[MIT](LICENSE)