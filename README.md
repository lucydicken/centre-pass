# Centre Pass: putting it on your phone

These files are a complete web app. Put them on a free website host and anyone with the link can add Centre Pass to their home screen. It opens full screen with its own icon and works offline.

## Files

- `index.html`: the app itself
- `manifest.webmanifest`: the app's name, colours and icons, so phones can install it
- `sw.js`: saves the app on the phone so it works without signal
- `icon-*.png`, `apple-touch-icon.png`: home-screen icons

Keep all the files together in the same folder.

## Option A: GitHub Pages (free, permanent link)

1. Sign up for a free account at github.com.
2. Click **+** (top right), then **New repository**. Name it `centre-pass`, set it to **Public**, then click **Create repository**.
3. On the next page, click **uploading an existing file**. Drag in all the files from this folder (the files, not the folder itself). Click **Commit changes**.
4. Go to **Settings**, then **Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, Branch to **main** and folder to **/ (root)**. Click **Save**.
5. After a minute or two, the app will be at `https://YOUR-USERNAME.github.io/centre-pass/`. The Pages settings screen shows the link.

## Option B: Netlify Drop (quickest)

1. Go to app.netlify.com/drop.
2. Drag this whole folder onto the page. You get a link straight away.
3. Sign up for a free account when it asks, or the site is taken down after a short time. You can rename the site to something friendlier in its settings.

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
