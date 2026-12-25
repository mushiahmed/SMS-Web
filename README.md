# School Management System — Marketing Website

This is the static public marketing website. Its source of truth remains in the private `student-management-system` repository under `website/`.

## Local preview

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Automatic publishing

The private source repository publishes this folder to the public repository `mushiahmed/SMS-Web` whenever `website/**` changes on `main` or `feature/parent-mobile-app`.

The source repository requires a repository secret named `WEBSITE_PUBLISH_TOKEN`. It must contain a fine-grained personal access token with **Contents: Read and write** access to the public website repository only.

The `.github/workflows/deploy-pages.yml` file is copied into the public repository and deploys its root to GitHub Pages.

## Contact and demo requests

All contact and demo actions use WhatsApp click-to-chat for **+92 333 3385676**. The visitor reviews and sends the prepared message in WhatsApp. The website does not store or submit form details to a server.

## Scope

The web and mobile screen mockups are illustrative previews, not live customer screenshots. Keep product capability descriptions aligned with `../docs/PRODUCT-FUNCTIONALITY-MARKETING.md`. Do not claim unsupported features such as Teacher Mobile, push notifications, online payments or offline operation.
