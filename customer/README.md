# Mester Stationary Customer

React + Vite customer website. Public site configuration lives in `public/config/`; the app fetches content, services, forms, resources, and contact settings from those JSON files. Service request buttons render the assigned form and prepare a WhatsApp or email message.

Run `npm install` and `npm run dev` from this directory. Set the public WhatsApp number and email in `public/config/settings.json` to enable direct contact links. Without them, the request form still prepares a message that customers can copy.

The site checks `https://serve-i09s.onrender.com/api/health` by default and shows the connection status in its footer. Override the API base URL with `VITE_API_URL` when building. The API currently provides health status only; customer requests are not sent to or stored by the server.
