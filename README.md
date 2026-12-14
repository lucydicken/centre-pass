# Centre Pass: putting it on your phone

These files are a complete web app. Put them on a free website host and anyone with the link can add Centre Pass to their home screen. It opens full screen with its own icon and works offline.

## Files

- `index.html`: the app itself
- `manifest.webmanifest`: the app's name, colours and icons, so phones can install it
- `sw.js`: saves the app on the phone so it works without signal
- `icon-*.png`, `apple-touch-icon.png`: home-screen icons

## Adding it to a phone

- **iPhone:** open the link in **Safari**, tap **Share**, then **Add to Home Screen**.
- **Android:** open the link in **Chrome**, tap **⋮**, then **Install app** or **Add to home screen**.

Open it once with signal. After that it works offline.

## Updating it later

1. Replace `index.html` with the new version (on GitHub, open the file and upload over it).
2. In `sw.js`, change `centre-pass-v1` to `centre-pass-v2` (then v3 and so on). This tells phones there's a new version.
3. Phones pick up the update the next time they open the app with signal. Sometimes it takes closing and reopening it once.

## Things to know

- Everyone's history, training days and custom exercises stay on their own phone. Nothing is sent anywhere and there are no accounts.
- On iPhone, the home-screen app keeps its data separately from Safari. Deleting the app from the home screen deletes its history.
- History from the claude.ai version doesn't carry over.
- The link is public: anyone who has it can use the app.
