![AWS hosting diagram](/public/portfolio-in-the-cloud.png)



## This is the complete portfolio website

**This project is built with:**

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

**Feel free to clone and customize it to fit your preferences.**

```sh
# Step 1: Clone the repository using the project's Git URL.
#This command option <...> is optional. If you want a unique directory name to clone all the contents inside, use the <...> option.
git clone https://github.com/ZenoOps/kst-portfolio.git < the directory you wish to create >  

# Step 2: Navigate to the project directory.
cd <Your cloned directory>

# Step 3: Install the dependencies from the npm lockfile.
npm ci --legacy-peer-deps

# Step 4: Start the development server with auto-reloading and an instant preview.
npm run dev

```
## Deploy Kyaw Soe Thet’s contact form

The form sends a JSON request to [`/api/contact`](functions/api/contact.js) on the portfolio’s own domain. This Cloudflare Pages Function verifies Turnstile and passes the message to [Google Apps Script](google-apps-script/Code.gs). The script always sends to `kyawsoe.thet27@gmail.com`. The visitor’s address is used for replies.

### 1. Create a separate Pages project

In **Workers & Pages → Create application → Continue to Pages**, import `ZenoOps/kst-portfolio` again. Give this project its own name, such as `kyawsoethet`. Keep the other portfolio’s project and production branch unchanged.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Leave blank |
| Framework | React (Vite) |
| Build command | `npm ci --legacy-peer-deps && npm run build` |
| Output directory | `dist` |
| Build variable | `SKIP_DEPENDENCY_INSTALL=true` |

Use Node 22.12 or newer on the Node 22 release line. To build only the production branch, select **Settings → Build → Branch control** and set preview branches to **None**. The Pages Git build compiles the top-level `functions/` folder automatically.

### 2. Create Kyaw’s Google mailer

1. Open [Google Apps Script](https://script.google.com/home) using the account that will send the notifications. Create a **new project** for Kyaw and paste [Code.gs](google-apps-script/Code.gs) from `main` into the editor. Confirm the recipient and save. The same Google account can own multiple scripts, which share its [daily sending quota](https://developers.google.com/apps-script/guides/services/quotas).
2. Generate a fresh secret with `openssl rand -hex 32` in a private terminal. Store it in a password manager. Add it as `CONTACT_SECRET` under **Project Settings → Script Properties** and save.
3. Select **Deploy → New deployment → Web app**. Choose **Execute as me** and **Who has access → Anyone**. Authorize email sending and copy the web app URL ending in `/exec`. The script validates the shared secret before sending. Opening the URL in a browser invokes GET, while the script accepts only POST.

Keep this deployment and secret separate from other projects. Updating the GitHub copy of `Code.gs` does not update Google. For later changes, paste the revised script into Kyaw’s project and use **Deploy → Manage deployments → Edit → New version → Deploy**.

### 3. Enable verification and delivery

Create a new [Managed Turnstile widget](https://developers.cloudflare.com/turnstile/get-started/widget-management/dashboard/) for Kyaw’s actual production hostname, without the protocol or path. Add these values in the new Pages project under **Settings → Variables and Secrets → Production**. Encrypt the three secrets and keep them out of Git and preview deployments.

| Name | Type | Value |
| --- | --- | --- |
| `VITE_TURNSTILE_SITE_KEY` | Public text | New widget’s site key |
| `TURNSTILE_SECRET_KEY` | Secret | Matching Turnstile secret |
| `APPS_SCRIPT_URL` | Secret | Kyaw’s new Google web app URL ending in `/exec` |
| `CONTACT_SECRET` | Secret | Same value as Kyaw’s Google script property |

Leave `VITE_CONTACT_ENDPOINT` unset on Pages. Deploy the updated `main` branch and rebuild after changing settings. Check that **Send Message** appears, submit one test, verify receipt in Kyaw’s Gmail account and check the reply address. Google accepting a send request does not guarantee inbox delivery.

### Other deployments and local testing

For [AWS Amplify](https://docs.amplify.aws/react/start/) builds that should keep using Lambda, set `VITE_CONTACT_ENDPOINT` to the existing public Lambda URL at build time and leave `VITE_TURNSTILE_SITE_KEY` unset. The form sends `name`, `email` and `message` as JSON. With neither variable set, **Open Email App** opens a draft addressed to Kyaw. Never put a secret or the Apps Script URL in a `VITE_` variable.

Run `node tests/contact.test.mjs` to exercise the Worker and mailer with simulated services. Run `npm run build` to build the frontend. Vite alone does not serve the Pages Function.

