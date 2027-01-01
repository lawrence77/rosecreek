# ADR 0002 — Host Angular on Cloudflare and use Cloud Run with Firestore

**Status** — Accepted for planning. Deployment is pending.

## Context

Rose Creek expects about ten visitors a day and has a monthly budget below $20 including domain renewal. Visitors need dog and litter profiles. The owner will eventually receive inquiries and publish changes without editing code. Multi-generation pedigree queries are unlikely. Keep the [Angular and NestJS applications](0001-nx-angular-nestjs.md) independently deployable.

## Decision and rollout

1. **Coming Soon and initial public site.** Maintain approved text and optimized photos in the repository. Use GitHub Actions to check pull requests and publish the Angular browser build from main after checks pass. Serve it through [Cloudflare Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) with [single-page routing](https://developers.cloudflare.com/workers/static-assets/routing/single-page-application/) so a refresh on a litter page works. No database or running API is needed yet.
2. **Inquiries.** Deploy NestJS to Google Cloud Run with request-based billing and zero minimum instances. Put Firestore in the same Google Cloud project and choose nearby regions before creating the database. Configure Angular with the deployed API address and allow the site origin in the [API](../../apps/rosecreek-api/src/main.ts). Send inquiries over HTTPS under the existing `/v0` prefix. NestJS validates submissions, applies spam controls and stores private records. Choose the notification method and test delivery before enabling the form.
3. **Owner editing.** Have NestJS verify owner permissions for changes and return only published records to visitors. Store dogs, litters and photo references in Firestore. Reference parent dogs by ID so a correction has one source. Keep database access on the server using its service identity. Use [Cloudflare R2](https://developers.cloudflare.com/r2/pricing/) for uploaded photos, keeping originals private. Once Angular reads published content from the API, a new litter appears on the next fetch without a site deployment.

## Monthly budget in USD

These are planning allowances for low traffic, not quotes or spending caps.

| Item | Static launch | With inquiries and admin |
| --- | ---: | ---: |
| Domain at an assumed $18 annual renewal | $1.50 | $1.50 |
| Cloudflare static hosting and bandwidth | $0 | $0 |
| [Cloud Run](https://cloud.google.com/run/pricing) and [Firestore](https://firebase.google.com/docs/firestore/quotas), including a small transfer allowance | $0 | $0–2 |
| R2 photos within the free tier | $0 | $0 |
| Independent backups | $0 | $2 |
| [Notification email](https://resend.com/pricing) within a free allowance to an existing inbox | $0 | $0 |
| **Estimated total** | **$1.50** | **$3.50–5.50** |

At 100 document reads per visitor, ten daily visitors use 1,000 of Firestore's 50,000 free daily reads. Assume fewer than 20,000 writes per day and under 1 GiB of records. Recheck renewal, storage, transfer, build, backup and email costs before launch. Set billing alerts and test restoring records and photos before accepting live data. Alerts do not cap charges.

## Alternatives and trade-offs

- [Tim's workflow](https://github.com/etler/fourstreamskitchen/blob/HEAD/.github/workflows/integrate.yml) demonstrates building before publishing. Reuse that sequence with Nx and npm. [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) restricts business hosting.
- Firebase Hosting would consolidate providers. S3 with CloudFront would add AWS configuration. Cloudflare fits the static launch and later photo delivery, at the cost of managing two providers. A dedicated server and load balancer would add ongoing maintenance for little traffic.
- MongoDB Atlas also supports document records. Firestore keeps API and database administration together. Neon or Cloud SQL would suit complex relationships better. Revisit PostgreSQL if pedigree reporting becomes important.
- Cloud Run may respond slowly after idle periods. Firestore bills by operation beyond its allowances. Watch for repeated reads, bots and growing photo traffic. A frontend rollback cannot restore deleted data.

See the [roadmap](../TODOs.md) for remaining launch checks and the [domain record](../infrastructure/domain.md) for registration details.
