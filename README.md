# Mester Stationary

Starter workspace for the Mester Stationary three-tier application:

- `admin/` — React + Vite admin UI scaffold.
- `customer/` — React + Vite customer site reading public JSON configuration.
- `server/` — Express API scaffold with a health endpoint.
- Admin and Customer use Font Awesome Free Solid icons.

The folders are kept together for development in this workspace. They can be moved into separate repositories when the deployment setup is decided.

## Run locally

Install dependencies once in each application:

```sh
npm install --prefix admin
npm install --prefix customer
npm install --prefix server
```

In separate terminals, start each app:

```sh
npm run dev --prefix admin
npm run dev --prefix customer
npm run dev --prefix server
```

The server listens on port `3000` by default and exposes `GET /api/health`. Its health endpoint permits cross-origin requests so both browser apps can check the deployed service. Set `VITE_API_URL` in either frontend to override the default API URL (`https://serve-i09s.onrender.com`). No credentials or GitHub token are included.

## Customer configuration

Public JSON files are in `customer/public/config/`. The customer app reads all six configuration files and renders the request form selected by each service. Configured WhatsApp and email details are published in `settings.json`; request buttons open the matching app with the message ready to send. Tanzanian numbers beginning with `0` are converted to the international `255` format for WhatsApp links.

The Admin UI reads configuration from `http://localhost:5174/config/` during local development and from the public `/config/` directory in production. Admin edits are staged in browser storage until explicitly published. The server validates the config and commits all six JSON files under `customer/public/config/`; that commit starts the GitHub Pages deployment workflow. The server requires an Admin access key and a GitHub token stored only in its hosting environment. Both frontend dashboards check `GET /api/health`; customer requests are not stored by the server.

## Current scope

The Admin UI can manage services, forms and their fields, categories, content, resources, and settings. Unpublished drafts are stored in that browser's LocalStorage; publishing sends the complete config through the authenticated server. Never expose a GitHub token in either frontend.

Customer request attachments are not sent automatically; customers must attach them after opening WhatsApp or email. Requests are not stored in a database.

Both Vite apps use a relative asset base to support GitHub Pages project paths. Configure the GitHub Pages workflow and repository settings when the app repositories are established.
