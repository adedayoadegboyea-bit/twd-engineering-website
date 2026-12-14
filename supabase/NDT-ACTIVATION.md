# NDT production activation checklist

The NDT page uses the Supabase project configured in supabase-config.js (dawrvqdrnunigmzehhim). Do not deploy to an unrelated project.

1. In that project's SQL editor, install supabase/ndt-paid-analysis.sql as a privileged database owner. Keep twd_ndt_private outside exposed API schemas. Never expose a service-role key.
2. Confirm the actual company bank account numbers and reconciliation procedure. Management accounts must use trusted existing twd_academy_is_admin() or a server-assigned app_metadata role ndt_admin. Do not grant roles based on names or user_metadata.
3. Confirm the account email-confirmation redirect URL /account.html?next=ndt is allowed (or use the original tab to sign in). Test draft persistence, the readings-first flow, server-issued checkout reference, bank account copy buttons, receipt upload, retrying the same checkout after a network failure, and automatic report retrieval after approval. Verify admin summary counts and the management dashboard link. Status RPC must return version 3. Test with two distinct regular accounts and an authorized admin: guest denied; pending cannot analyse; admin approves confirmed credit; user A cannot open user B's report; duplicate bank reference rejected; receipt submission stores the validated draft; approval creates exactly one immutable report, automatically available to the customer; reopening is free; malformed input leaves credit intact; 300 mm / 75 microseconds yields 4.00 km/s; median 36; 18/25 shortfall 28%. Check PDF logo, graphs and print fallback.
4. When tests and actual receiving bank verification pass, execute:
   update twd_ndt_private.settings set checkout_enabled=true where singleton=true;
   Until then no payment instructions appear and submit fails server-side. To pause new payments set checkout_enabled=false.
5. Reconcile bank references across all company services; this ledger prevents reuse within NDT only. A payment is not approved automatically from a receipt.
6. Card/USSD/mobile-money hosted checkout is not active. To add it, configure the company's verified payment-provider merchant account and server-side secret; implement signed webhook and independent amount/currency/reference verification. Never unlock using a client callback.
7. Check hosting deployment and public site. No structural safety certification is implied by a paid analysis.

Data: report parameters and payment details saved in the private database and accessed only by the account owner or appropriate server functions. Admin payment list contains payer details and a private receipt download, but not report measurements. Receipt is required for manual transfer; verify bank credit independently. The guide is served only after a paid report exists. One paid credit produces one report, with repeat access to that report. Review the site's privacy terms before enabling.
