# TW&D payment acknowledgement deployment
The website has separate payment routes for NDT (NGN 20,000 per report), Academy (NGN 3,000), Marketplace subscriptions and existing Design Studio invoices. Do not use one service's payment reference for another.

## Production Supabase — currently blocked
GitHub workflow run 49475687737 failed before applying SQL because SUPABASE_ACCESS_TOKEN was missing. The production project is dawrvqdrnunigmzehhim, not the unrelated inactive project. The owner must add a valid production-management token in GitHub repository Actions secrets (SUPABASE_ACCESS_TOKEN). Never paste a token into chat or commit it to the repository.
- Project: https://supabase.com/dashboard/project/dawrvqdrnunigmzehhim
- Repository secrets: https://github.com/adedayoadegboyea-bit/twd-engineering-website/settings/secrets/actions
- Workflow: https://github.com/adedayoadegboyea-bit/twd-engineering-website/actions/workflows/deploy-payment-services.yml
- Configure RESEND_API_KEY and PAYMENT_MAIL_CRON_SECRET as secrets and PAYMENT_FROM_EMAIL as a GitHub Actions variable. Verify sender domain and recipient admin@twdengineeringconsult.com first.
- Deploy workflow without activation; test synthetic NDT computation, verified administrator role, two separate customer accounts, receipt submission, independent bank-credit acknowledgement, duplicate transaction rejection, report isolation, PDF download, and actual email delivery.
- After verified tests, dispatch workflow with enable_checkout=true. Confirm both settings flags are true and verify the live customer journey. Enable Flutterwave separately after its merchant setup and tests.
- Email sends use the private outbox and immediate authenticated function invocation. A scheduled retry job should call the function with PAYMENT_MAIL_CRON_SECRET; without the scheduled job a later portal invocation can retry queued events. Do not assume queued mail has been delivered.
- Applicant reports are not public downloads. The email opens the paid report after ownership and payment status are checked. Approval links require authenticated management sign-in and an explicit acknowledgement; GET requests cannot approve anything.

## Marketplace — separate Google Apps Script deployment
Run 49475849079 failed because MARKETPLACE_SCRIPT_ID, MARKETPLACE_DEPLOYMENT_ID, or MARKETPLACE_GOOGLE_OAUTH is missing in the marketplace-production GitHub environment. Configure the existing deployment ID, script ID and OAuth credentials using that environment, reconcile the live baseline, then deploy the updated Apps Script. Test with a signed-in seller and authorized administrator. The previous checkout remains the compatibility route if the updated evidence API is unavailable. The new portal accepts JPG, PNG and PDF evidence and stores it privately in the marketplace database; management must verify funds independently.

## Design Studio
Existing invoice-based Flutterwave route is retained. Its production invoice schema and provider implementation must be inspected and tested before adding a competing manual bank-transfer acknowledgement route. Do not mark a design invoice paid based on a receipt or redirect alone.

## Testing
JavaScript syntax checks have passed for the changed browser scripts; live SQL, email delivery, bank reconciliation, account redirect and payment/download tests remain necessary because production credentials were absent.
