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

Public JSON files are in `customer/public/config/`. The customer app reads all six configuration files and renders the request form selected by each service. Request messages open WhatsApp or email when a destination is configured; otherwise customers can copy the prepared message.

The Admin UI reads configuration from `http://localhost:5174/config/` during local development. Set `VITE_CUSTOMER_CONFIG_URL` to the customer site's public `/config/` directory when deploying the Admin UI. Both frontend dashboards check `GET /api/health` and show whether the Render API is reachable; this health check does not enable configuration publishing or request storage.

## Current scope

The Admin UI can manage services, forms and their fields, categories, content, resources, and settings. Saves are drafts in that browser's LocalStorage only; customers do not see them, and clearing browser storage removes them. Admin authentication, server authorization, validated publishing, and GitHub API integration remain future work. Do not treat the Admin UI as authenticated or expose a GitHub token in either frontend.

Customer request attachments are not sent automatically; customers must attach them after opening WhatsApp or email. Requests are not stored in a database.

Both Vite apps use a relative asset base to support GitHub Pages project paths. Configure the GitHub Pages workflow and repository settings when the app repositories are established.
