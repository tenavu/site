# How the site is published

Everything runs on GitHub Actions, in [`ci.yml`](../.github/workflows/ci.yml).

| When | Jobs | What runs |
|---|---|---|
| pull request | `site`, `workflows` | the checks, the build and the tests. No secret, so a fork runs the same |
| merge into `main` | the same, then `deploy` | sends what `site` built to Cloudflare, then checks that `https://tenavu.com/version.txt` has the commit of the merge |

The approval of the pull request is the decision to publish. There is no staging, no version number and no preview link. [`wrangler.jsonc`](../wrangler.jsonc) has the name, the domain and what to serve, and [`public/_headers`](../public/_headers) has the headers.

To see the site as Cloudflare serves it: `npm run build && npx wrangler@4.173.1 dev`.

## First setup

Once, by the owner of the Cloudflare account and of the GitHub organisation, before the first merge that deploys.

1. **Create the token.** In Cloudflare, open the [API tokens of your user](https://dash.cloudflare.com/profile/api-tokens), then **Create token** > **Start from scratch**, named `tenavu-site-builds`, with only these permissions:

   | Permission | Access | On |
   |---|---|---|
   | Account: Account Settings | Read | the account |
   | Account: Workers Scripts | Edit | the account |
   | Zone: Workers Routes | Edit | only the zone `tenavu.com` |
   | User: User Details | Read | |
   | User: Memberships | Read | |

   It can change every Worker of the account. A token for one Worker cannot do the first deploy, which [creates the Worker](https://developers.cloudflare.com/workers/authorization/workers/), and was not tried with the domain. That is why only `main` gets it.

   Cloudflare shows the value [only once](https://developers.cloudflare.com/fundamentals/api/get-started/create-token/): save it in the password manager.
2. **Create the environment**, for `main` alone:

   ```bash
   gh api -X PUT repos/tenavu/site/environments/production -F 'deployment_branch_policy[protected_branches]=false' -F 'deployment_branch_policy[custom_branch_policies]=true'
   ```

   ```bash
   gh api -X POST repos/tenavu/site/environments/production/deployment-branch-policies -f name=main
   ```
3. **Save the two secrets.** Each command asks for the value. The [account ID](https://developers.cloudflare.com/fundamentals/account/find-account-and-zone-ids/) is in the Cloudflare dashboard.

   ```bash
   gh secret set CLOUDFLARE_API_TOKEN --env production -R tenavu/site
   ```

   ```bash
   gh secret set CLOUDFLARE_ACCOUNT_ID --env production -R tenavu/site
   ```
4. **Send `http` to `https`.** In the zone `tenavu.com`, **SSL/TLS** > **Edge Certificates**, turn on [**Always Use HTTPS**](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/).
5. **Count the visits.** In Cloudflare, **Web Analytics** > **Add a site** > `tenavu.com`, then in **Manage site** choose [**Enable with JS Snippet installation**](https://developers.cloudflare.com/web-analytics/get-started/), so Cloudflare injects nothing on its own and no visit is counted twice. Put the site token of the snippet in `ANALYTICS`, in [`Page.astro`](../src/layouts/Page.astro); the token is in every page, so it is not a secret. A change to what is measured changes the privacy page and its date too.

The first deploy creates the Worker, the DNS record and the certificate of `tenavu.com`. It does not work while the domain has a `CNAME` record of its own. That first run may fail in its last step, while the record and the certificate are created: open the site and, when it answers, run the failed job again.

## Go back

- **At once:** in the Cloudflare dashboard, the Worker's **Deployments**, choose the version before and roll back. The next merge publishes `main` again, so revert there too.
- **By the normal path:** a pull request that reverts the change.
