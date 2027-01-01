# Rose Creek roadmap

Help visitors meet the golden retrievers, explore litters, learn about Rose Creek, follow updates, and send inquiries. Give the owner a way to manage dogs, litters, photos, and text without editing code.

## Foundation

- [x] Verify [local setup](setup/local.md) in a fresh checkout, including six builds and both development servers.
- [x] Establish [contributor guidance](../AGENTS.md), [architecture decisions](adrs/0001-nx-angular-nestjs.md), setup guides, and [runbooks](runbooks/).

## 1. Choose hosting and a domain

- [x] Choose static hosting for manually maintained content and plan the later API, database and photo storage. See [ADR 0002](adrs/0002-hosting-and-firestore.md) for alternatives and monthly estimates.
- [ ] Confirm actual renewal and service costs against the **under $20 per month** budget before enabling each service.
- [x] Register [`rosecreekgoldens.com`](infrastructure/domain.md) with Cloudflare Registrar.
- [ ] Assign renewal responsibility and record the renewal date, price and auto-renewal setting in the [domain record](infrastructure/domain.md).

## 2. Publish Coming Soon

- [x] Use the approved swimming golden retriever artwork and descriptive alt text on the Coming Soon page.
- [x] Verify the [GitHub Actions build and test check](setup/cicd.md) on a pull request and on main.
- [x] Configure deployment from main and document it in the [CI/CD guide](setup/cicd.md).
- [ ] Configure Cloudflare credentials in GitHub Actions and verify a successful deployment to the temporary workers.dev address.
- [ ] Configure DNS and HTTPS. Choose the primary domain and redirect the alternate www or bare domain to it.
- [ ] Deploy through the pipeline. Check the public address and the portrait on a phone and desktop. Rehearse rollback and document it in a runbook.

## 3. Launch the public site

- [ ] Use the existing Angular views for dogs, litters, and About Us. Replace sample records and placeholder content with owner-approved copy and photos.
- [ ] Choose where photos live and how to resize, publish, and replace them. Verify image quality and load times on mobile.
- [ ] Replace the simulated Instagram feed with a live feed, manual updates, or a profile link. If the live feed is deferred, track it separately.
- [ ] Provide a tested contact method while the inquiry form is pending. Keep unfinished pages out of navigation and disable their routes.
- [ ] Test direct links and page refreshes on the deployed host, keyboard navigation, image descriptions, and mobile layouts. Get owner approval before replacing Coming Soon.

## 4. Accept inquiries

- [ ] Decide who receives inquiries and whether to use email, Google Sheets, or both. Document what is collected, who has access, and when records are deleted.
- [ ] Implement the submission handler. Replace the hard-coded localhost URL with deployment configuration. Deploy NestJS to Cloud Run with Firestore and align the client with the API’s `/v0` prefix and allow the deployed frontend origin.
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
