# Getting started

## Foundation preview

The initial screen is a foundation test, not a medication tracker. Install it from the production URL once a release is published, or run the local preview using README instructions. On the test card, save a synthetic marker and view it again after reload. The status indicator reports when the shell is cached. For offline verification, load once while online, then switch the device to airplane mode and reopen the app. Restore network afterward.

Use **Check for updates** while online. If a complete release is available, choose **Install update**. Application updates preserve the separate local data store. This initial release cannot verify a second-version update until version 0.0.2 is published.

## Phone installation

Open `https://guardst7.github.io/take-my-meds/` in the phone browser. On iPhone, use Safari's Share menu and choose **Add to Home Screen**. On Android, use the browser menu's **Install app** or **Add to Home screen** action. Browser labels vary. Physical installation and offline behavior must be confirmed on the device.

## Development

Node.js 22+: `npm run build`, then `npm run serve`. The preview address is `http://127.0.0.1:4173/take-my-meds/`.
