# Setup guide
Unzip, then edit files in any text editor (VS Code is good). Refresh the browser to see changes.

## 1. Contact details
In `js/config.js`, fill `email`, `whatsapp`, `instagram`, `linkedin`. Empty ones show "coming soon".

## 2. Logo and images
- Logo: replace `assets/logos/logo.svg`. For a PNG, change both `logo.svg` references in `index.html`.
- Favicon: replace `assets/icons/favicon.svg`.
- Projects: put images in `assets/images/` (4:3, about 1200x900, WebP or JPG under 200 KB).

## 3. Projects
In `js/config.js`, each `{ ... }` in `projects` is one card. Change the title, category, description,
image path and link. Delete a line to remove a card; copy a line (keep the comma) to add one.
Only have two? Delete the third. File names are case-sensitive once online.

## 4. Formspree
1. Sign up at formspree.io and create a new form.
2. Copy its endpoint (https://formspree.io/f/xxxxxxx).
3. Paste it into `formspree` in `js/config.js`.
4. Deploy, send a test enquiry and check that it arrives. Confirm your email if Formspree asks.

## 5. GitHub
1. Create a new repository on github.com.
2. Choose "uploading an existing file".
3. Drag in the CONTENTS of the KRE8Q folder (index.html must be at the top level), then commit.

## 6. Netlify
- From GitHub: Add new project > Import an existing project > pick the repo. Leave build command
  empty, publish directory `.`, then deploy.
- Without GitHub: drag the KRE8Q folder onto app.netlify.com/drop.

A custom domain can be added under Domain management. Menu names may change over time.
