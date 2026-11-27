# MediPoche

French blue bento landing-page prototype by request for Dalila Fares.

## Run

npm install
npm run dev -- --host 0.0.0.0 --port 4173

## Build

npm run build

Includes a medication notification demo (confirm, postpone, reset, adjust time), optional caregiver sharing demo, fictional pharmacy search, and accessible native FAQ disclosures. All state is local to the current page session. No notification delivery, medical database, live pharmacy directory, contact transmission, or backend is connected.

The production build passes. Browser verification was blocked by the hosted preview connection. See design-qa.md. The preview-only network fallback is optional for hosts unable to enumerate network adapters:

NODE_OPTIONS="--require=$PWD/scripts/preview-network.cjs" npm run dev -- --host 0.0.0.0 --port 4173
