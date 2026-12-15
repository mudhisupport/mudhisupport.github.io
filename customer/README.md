# Mester Stationary Customer

React + Vite customer website. Public site configuration lives in `public/config/`; the app fetches content, services, forms, resources, and contact settings from those JSON files. Service request buttons render the assigned form and prepare a WhatsApp or email message.

Run `npm install` and `npm run dev` from this directory. Set the public WhatsApp number and email in `public/config/settings.json` to enable direct contact links. Without them, the request form still prepares a message that customers can copy.
