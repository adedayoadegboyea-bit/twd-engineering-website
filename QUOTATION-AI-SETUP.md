# TW&D quotation AI — production activation

The public page is /quotation.html. The chat uses OpenAI Responses API via the Supabase quotation-ai Edge Function, with gpt-4o-mini by default and optional OPENAI_QUOTE_MODEL. The browser never receives the OpenAI API key. Verified existing TW&D accounts are required for AI; the standard quotation calculator remains available without login.

## One-time production setup
1. In the Supabase project daw r v q d r n u n i g m z e h h i m (project ref: dawrvqdrnunigmzehhim), open SQL Editor and run the contents of supabase/quotation-ai-setup.sql. This installs a private daily quota table and a service-role-only atomic quota function (20 calls/account/day and 300 globally/day).
2. Create an OpenAI API project key at https://platform.openai.com/api-keys with API billing enabled. Set appropriate project usage alerts and access restrictions. ChatGPT subscriptions do not include API credits.
3. In Supabase Dashboard > Edge Functions > Secrets, set OPENAI_API_KEY. Optionally set OPENAI_QUOTE_MODEL to a compatible structured-output model. Never put these values in HTML, JavaScript, commits, screenshots or chat.
4. Deploy from a trusted terminal using the Supabase CLI: `supabase login`, then `supabase functions deploy quotation-ai --project-ref dawrvqdrnunigmzehhim --no-verify-jwt`. The handler validates the bearer token against Supabase Auth itself, requires a verified non-anonymous account and fails closed if its durable quota RPC is unavailable. No database credentials are sent to the browser.
5. Alternatively, set repository Actions secret SUPABASE_ACCESS_TOKEN and run the Deploy quotation AI workflow (if installed). OPENAI_API_KEY can remain in Supabase secrets.
6. Sign in on the website, open /quotation.html, and send a brief. Verify the model responds, asks follow-up questions, and allows a user to confirm the extracted details. Test both stamped concrete and an unpriced other service. Test unauthenticated access and quota failure. Confirm the manual estimator and PNG/PDF exports still work.

## Pricing and privacy
The model collects scope, not invented rates. Stamped concrete uses existing dated indicative rates (NGN 18,500/m²) and requires site-condition confirmation. Other services receive an unpriced scope for management review. No real-time supplier or market data feed is connected. Names, email and telephone entered into separate client fields are not sent to OpenAI; avoid personal/confidential information in chat. The conversation uses store:false and is not persisted by the website. OpenAI API data handling policies still apply. Clients can submit a WhatsApp request after reviewing it. Final pricing, site assessment and signed approval remain TW&D's responsibility.
