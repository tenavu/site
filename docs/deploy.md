# How the site is published

| When | Where | What runs |
|---|---|---|
| pull request | GitHub Actions | the checks, the build and the tests. No secret, so a fork runs the same |
| merge into `main` | [Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/), of Cloudflare | the same checks, then `npx wrangler deploy` |

The approval of the pull request is the decision to publish. There is no staging and no version number. [`wrangler.jsonc`](../wrangler.jsonc) has the name, the domain and what to serve, and [`public/_headers`](../public/_headers) has the headers.

## First setup

Once, by the owner of the Cloudflare account and of the GitHub organisation.

1. **Create the token.** In the Cloudflare dashboard, **My Profile** > **API Tokens** > **Create Token** > **Create Custom Token**, named `tenavu-site-builds`:

   | Permission | Access | On |
   |---|---|---|
   | Account: Account Settings | Read | the account |
   | Account: Workers Scripts | Edit | the account |
   | Zone: Workers Routes | Edit | only the zone `tenavu.com` |
   | User: User Details | Read | |
   | User: Memberships | Read | |

   It is the [token that Cloudflare creates by default](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/#api-token) without KV and R2, and for one zone instead of all of them. It can still change every Worker of the account, because Workers Scripts has no smaller scope.
2. **Connect the repository.** **Workers & Pages** > **Create application** > **GitHub**. Install the app of Cloudflare in the organisation `tenavu` with **Only select repositories**, and choose `site`.
3. **Configure the build**, then **Save and Deploy**:

   | Setting | Value |
   |---|---|
   | Name of the Worker | `tenavu-site` |
   | Branch | `main` |
   | Build command | `npm ci && npm run check && npm run build && npm test` |
   | Deploy command | `npx wrangler deploy` |
   | Preview builds | off |
   | API token | `tenavu-site-builds` |

4. **Check** that **Settings** > **Build** > **Branch control** has **Enable Preview Builds** off. With it on, a branch that nobody approved runs next to the token.

The first deploy creates the DNS record and the certificate of `tenavu.com`. It does not work while the domain has a `CNAME` record of its own.

## Go back

- **At once:** in the dashboard, the Worker's **Deployments**, choose the version before and roll back. The next merge publishes `main` again, so revert there too.
- **By the normal path:** a pull request that reverts the change.
