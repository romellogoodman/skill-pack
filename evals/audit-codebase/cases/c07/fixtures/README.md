# Pulseboard

The wall dashboard in the ops room. Which widgets appear, and in what order,
is set in `src/dashboard.config.json`; each name there is a file in
`src/widgets/`.

    npm install
    npm run dev
    npm run build     # also writes dist/manifest.json for the kiosk loader
