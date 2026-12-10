CHRISTMAS CAMPAIGN CHAMPIONSHIP 2026 — SHARED-DATA VERSION

WHAT WAS FIXED
- Match results, knockout scores, group draw, news and player statistics now save to Netlify Blobs (shared online storage).
- All visitors read the same tournament data.
- Open pages refresh shared data automatically about every 10 seconds.
- The organiser's browser keeps a local backup.
- Server checks the organiser PIN before accepting changes.

IMPORTANT: THIS VERSION NEEDS A NETLIFY BUILD DEPLOY
The old Netlify Drop drag-and-drop method only uploads static files and does not run the serverless database function. Deploy this folder through a Git-connected Netlify site (recommended), or use the Netlify CLI. Do not upload only index.html.

GITHUB + NETLIFY DEPLOY
1. Extract this ZIP on your computer.
2. Create a new GitHub repository and upload the CONTENTS of this folder (index.html, assets, netlify.toml, package.json and netlify/).
3. In Netlify, open your existing championship site.
4. Go to Site configuration / Build & deploy / Continuous deployment and connect that GitHub repository.
5. Set the build command to: npm install
6. Set the publish directory to: . 
7. Deploy. Netlify should install @netlify/blobs and publish the function at /.netlify/functions/data.
8. Open the deployed site and test that /.netlify/functions/data returns null or JSON (not a 404).

FIRST-TIME DATA MIGRATION (IMPORTANT)
Your old match results are still saved in the organiser's phone browser. After the new version is deployed:
1. Open the new website on the SAME phone and browser where you entered the old results.
2. Go to Admin Panel and unlock with your current PIN (default 2026).
3. Tap "Publish this phone's existing tournament data" once.
4. Wait for the success message. This copies the phone's saved draw, results, knockout scores, news and player stats to the shared database.
5. Ask another person to open the website or refresh it. They should now see the same results.

ADMIN PIN
The default server PIN is 2026. To change it securely, add an environment variable named ADMIN_PIN in Netlify Site configuration > Environment variables, then redeploy. If you use the in-site PIN field, you must also set ADMIN_PIN to exactly the same value in Netlify and redeploy. The first time the browser PIN is changed, make sure the server variable is updated too.

NOTES
- Netlify Blobs stores the shared tournament state in the Netlify site account.
- Do not delete the Netlify site or disconnect its storage if you want to preserve the saved tournament data.
- The first successful "Publish this phone's existing tournament data" operation is what migrates the old browser-only results.
- The website is still a community tournament site and is not affiliated with KONAMI.
