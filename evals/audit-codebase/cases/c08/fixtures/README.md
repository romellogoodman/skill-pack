# Queueline

Self check-in for the Northgate Clinic waiting room. Patients tap in on the
wall tablets; reception sees the queue on their desktop browsers.

## Supported browsers

The wall tablets are managed iPads held on iPadOS 14 until the hardware
refresh planned for 2027. Reception desktops run the trust's Firefox ESR and
Chrome builds. The supported range is in `browserslist` in `package.json`
and is repeated in the esbuild `--target`; esbuild lowers syntax to that
range but does not add missing APIs.

## Develop

    npm install
    npm run dev
