# Mester Stationary Customer

React + Vite customer website. Public site configuration lives in `public/config/`; the app fetches content, services, forms, resources, and contact settings from those JSON files. The Admin publishing API commits updates to these files on the `main` branch. That push runs the GitHub Pages workflow, which rebuilds and deploys this site.

Run `npm install` and `npm run dev` from this directory. Set the public WhatsApp number and email in `public/config/settings.json` to enable direct contact links. Without them, the request form still prepares a message that customers can copy.

The site checks `https://serve-i09s.onrender.com/api/health` by default and shows the connection status in its footer. Override the API base URL with `VITE_API_URL` when building. Customer service requests are not sent to or stored by the server.
