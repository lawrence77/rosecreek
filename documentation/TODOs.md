# Rose Creek roadmap

Help visitors meet the golden retrievers, explore litters, learn about Rose Creek, follow updates, and send inquiries. Give the owner a way to manage dogs, litters, photos, and text without editing code.

## Foundation

- [x] Verify [local setup](setup/local.md) in a fresh checkout, including six builds and both development servers.
- [x] Establish [contributor guidance](../AGENTS.md), [architecture decisions](adrs/0001-nx-angular-nestjs.md), setup guides, and [runbooks](runbooks/).

## 1. Choose hosting and a domain

- [ ] Decide whether manually maintained content can support the first public release. List which services are needed now and which can wait for inquiries and admin.
- [ ] Review [Tim’s GitHub Pages project](https://github.com/etler/fourstreamskitchen) for reusable deployment steps. Compare GitHub Pages, Cloudflare, AWS S3, GCP, and a cloud server with a load balancer. Evaluate Kubernetes only if the workload justifies it.
- [ ] Estimate monthly costs for both the initial and full site. Include domain renewal spread over 12 months, hosting, photo storage, bandwidth, database, backups, and email. Keep the total **under $20 per month**. Record the choice and trade-offs in an ADR.
- [ ] Check availability and renewal prices for `rosecreekgolden.com`, `rosecreekgoldens.com`, `rosecreekgoldenretriever.com`, and `rosecreekgoldenretrievers.com`. Register the chosen domain and assign responsibility for renewal.

## 2. Publish Coming Soon

- [ ] Build a Coming Soon page with an optimized photo of Violet and descriptive alt text.
- [ ] Before the first release, automate pull request builds and tests, preferably with GitHub Actions. Configure deployment from approved changes and document [CI and deployment](setup/ci.md).
- [ ] Configure DNS and HTTPS. Choose the primary domain and redirect the alternate www or bare domain to it.
- [ ] Deploy through the pipeline. Check the public address and Violet’s photo on a phone and desktop. Rehearse rollback and document it in a runbook.

## 3. Launch the public site

- [ ] Use the existing Angular views for dogs, litters, and About Us. Replace sample records and placeholder content with owner-approved copy and photos.
- [ ] Choose where photos live and how to resize, publish, and replace them. Verify image quality and load times on mobile.
- [ ] Replace the simulated Instagram feed with a live feed, manual updates, or a profile link. If the live feed is deferred, track it separately.
- [ ] Provide a tested contact method while the inquiry form is pending. Keep unfinished pages out of navigation and disable their routes.
- [ ] Test direct links and page refreshes on the deployed host, keyboard navigation, image descriptions, and mobile layouts. Get owner approval before replacing Coming Soon.

## 4. Accept inquiries

- [ ] Decide who receives inquiries and whether to use email, Google Sheets, or both. Document what is collected, who has access, and when records are deleted.
- [ ] Implement the submission handler. Replace the hard-coded localhost URL with deployment configuration. If using NestJS, align the client with the API’s `/v0` prefix and allow the deployed frontend origin.
- [ ] Add server-side validation, spam controls, and clear success and retry messages.
- [ ] Before enabling the form publicly, send a test inquiry from the deployed site and confirm receipt with the intended recipient. Simulate a delivery failure and verify the visitor sees a useful error.

## 5. Enable owner-managed content

- [ ] Compare a managed content editor with a custom admin site backed by a NestJS REST API and database. Check costs against the hosting budget.
- [ ] Define dog and litter relationships, photo storage, and draft and published states. Plan how to import the initial content.
- [ ] Include sign-in, account recovery, and server-side permission checks with the first editing feature. Verify visitors cannot change records or upload files.
- [ ] Support creating, editing, and deleting dogs, litters, photos, and text. Connect public views to published content.
- [ ] Have the owner publish a litter with photos, correct a mistake, and verify the changes on the public site. Document the workflow in a runbook.

## 6. Maintain the site

Start each task when its service goes live.

- [ ] Assign owners for domain renewal, cost alerts, uptime checks, and failed deployments or inquiry deliveries. Test that alerts reach them.
- [ ] Schedule backups before storing live records. Restore a deleted record and its photos in a test environment and document the recovery steps.
- [ ] Schedule dependency updates and periodically retest deployment, rollback, and inquiry delivery.
