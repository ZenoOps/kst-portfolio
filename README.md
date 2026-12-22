# Hnin Ka Byar Lwin | Junior Network Engineer

Hnin’s portfolio covers her work at Horizon Telecom International Company Limited, networking skills, education and languages. It uses React, TypeScript, Vite, Tailwind CSS and shadcn/ui.

## Local development

From the project directory, run

```sh
npm ci --legacy-peer-deps
npm run dev
```

Run `npm run build` for a production build and `npm run preview` to preview it locally.

## Get in Touch

The form posts to [`/api/contact`](functions/api/contact.js) on the same Cloudflare Pages site. This Pages Function runs on Workers, validates the fields and verifies Cloudflare Turnstile. [Google Apps Script](google-apps-script/Code.gs) then calls `MailApp.sendEmail` with Hnin’s address as the fixed recipient and the visitor’s address as `Reply-To`. The site can stay on `pages.dev`.

### 1. Deploy the Google mailer

1. Use the Google account that should send the notifications. Open [Apps Script](https://script.google.com/home), choose **New project**, and replace the contents of `Code.gs` with [this file](google-apps-script/Code.gs). Check the `RECIPIENT` address and save.
2. Generate a random shared secret in a private terminal with `openssl rand -hex 32`. Keep it in a password manager. You will use the same value in Google and Cloudflare.
3. In **Project Settings → Script Properties → Add script property**, set `CONTACT_SECRET` to that value and save. Never put it in the code, a URL or a `VITE_` variable.
4. Select **Deploy → New deployment → Web app**. Choose **Execute as me** and **Who has access → Anyone** so Cloudflare can call the script without a Google login. The script checks the shared secret before sending. Authorize email sending and copy the web app URL ending in `/exec`. A Google account that disallows anonymous web apps cannot host this setup.

Google hosts a separate copy of the script. After changing `Code.gs`, update that copy and select **Deploy → Manage deployments → Edit → New version → Deploy**. Opening the URL in a browser sends a GET, while the mailer accepts only POST.

### 2. Configure the production Pages project

1. In [Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/), add a **Managed** widget. Add the production hostname shown in the Pages dashboard, for example `hninkabyarlwin.pages.dev`. Omit the protocol and path.
2. Open **Workers & Pages → your Pages project → Settings → Variables and Secrets**. Select **Production** and add these values. Use **Encrypt** for the three secrets.

| Name | Type | Value |
| --- | --- | --- |
| `VITE_TURNSTILE_SITE_KEY` | Public text | Turnstile site key |
| `TURNSTILE_SECRET_KEY` | Secret | The matching Turnstile secret key |
| `APPS_SCRIPT_URL` | Secret | Google web app URL ending in `/exec` |
| `CONTACT_SECRET` | Secret | Same value as the Google script property |

3. Deploy the branch `gf/chit-thu-ly` with the repository root as the project root and `dist` as the output directory. Keep the existing Vite build settings. Cloudflare compiles the top-level `functions/` directory during the Pages Git build. Redeploy after changing the variables. No separate Worker project or custom domain is needed.

Leave `VITE_CONTACT_ENDPOINT` unset for this setup. The public site key selects the Pages Function. Without a site key, the original optional external endpoint still works, or the form opens an email draft if neither variable is set. Keep production secrets out of preview deployments.

### 3. Verify delivery

Open the production URL. Complete the verification, send one test message and confirm it arrives in the intended Gmail inbox. Check that **Reply** addresses the visitor. The success message means Google accepted the send request. It cannot confirm inbox delivery.

If the form still shows **Open Email App**, check the production site key and rebuild. For failures, inspect `POST /api/contact` in the browser’s Network tab.

| Response | Check |
| --- | --- |
| 400 | Name, email or message is invalid. The message limit is 4,000 characters. |
| 403 | Verify the production hostname, widget keys and browser origin. Retry with a fresh challenge. |
| 429 | The Google account has no remaining [Apps Script email quota](https://developers.google.com/apps-script/guides/services/quotas). |
| 502 | Check the Google deployment permissions, shared secret, Apps Script executions and service availability. Check Gmail before retrying a timed-out send. |
| 503 | Check the three encrypted variables and the `/exec` URL. |
| HTML instead of JSON | Check that the Git deployment built `functions/api/contact.js`. A static Vite preview alone cannot run the function. |

Run `node tests/contact.test.mjs` to exercise the Worker and the Apps Script source with simulated services. The tests send no email.

## Downloads

The site serves `public/resume.pdf` and `public/profile-photo.jpg` publicly. Review the résumé’s contact and reference details before deploying.
