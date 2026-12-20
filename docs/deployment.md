## Cloudflare

Deploy with the `cf` CLI (the project uses `cloudflare.config.ts`):

```sh
npm run deploy
```

Provide the `RESEND_API_KEY` secret when deploying, for example:

```sh
npm run deploy -- --secrets-file <file-containing-RESEND_API_KEY>
```

See the [Cloudflare deployment guide](https://docs.astro.build/en/guides/deploy/cloudflare/) for more information.
