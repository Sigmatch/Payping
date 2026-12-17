# PayPing: Day 6
1. Create a Supabase project and run supabase/schema.sql in its SQL editor.
2. In Supabase Auth > URL configuration, add http://localhost:3000/auth/callback** as a redirect URL.
3. Copy .env.example to .env.local and fill in the values.
4. npm install && npm run dev, then open http://localhost:3000/signup

## WhatsApp (Day 5)
Run supabase/day5.sql once. In Meta, create three **Utility** templates (language English) with these bodies, and put their names in .env.local:
- BEFORE: Hello {{1}}, this is a friendly reminder that your payment of {{2}} for invoice {{3}} is due on {{4}}. Thank you!
- DUE: Hello {{1}}, your payment of {{2}} for invoice {{3}} is due today. Please let us know once payment has been completed. Thank you!
- OVERDUE: Hello {{1}}, our records show that invoice {{2}} for {{3}} is still outstanding. Kindly arrange payment at your earliest convenience. Thank you!

Webhook URL (after deploying): https://YOUR-SITE/api/whatsapp/webhook, using WHATSAPP_VERIFY_TOKEN. Keep SUPABASE_SERVICE_ROLE_KEY and the WhatsApp values secret: never prefix them with NEXT_PUBLIC_.

## Billing (Day 6)
Run supabase/day6.sql once (it also starts a 7-day trial for existing businesses). In your Paystack dashboard create three monthly Plans ($5, $12, $25, or your chosen currency) and put their codes and your secret key in .env.local. Add the webhook URL https://YOUR-SITE/api/paystack/webhook in Paystack settings. Test in Paystack test mode first. The secret key must never start with NEXT_PUBLIC_.
