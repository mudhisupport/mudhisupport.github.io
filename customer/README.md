# Mester Stationary Customer

React + Vite customer website. Public site configuration lives in `public/config/`; the app fetches content, services, forms, resources, and contact settings from those JSON files. The Admin publishing API commits updates to these files on the `main` branch. That push runs the GitHub Pages workflow, which rebuilds and deploys this site.

Run `npm install` and `npm run dev` from this directory. Set the public WhatsApp number and email in `public/config/settings.json` (or Admin Settings) to enable the matching send buttons. Tanzanian numbers beginning with `0` are converted to the international `255` format for WhatsApp links. After customers complete the request form, those buttons open WhatsApp or email with the request prefilled; the customer confirms sending in that app. Attachments must still be added manually.

The site checks `https://serve-i09s.onrender.com/api/health` by default and shows the connection status in its footer. Override the API base URL with `VITE_API_URL` when building. Customer service requests are not sent to or stored by the server.
