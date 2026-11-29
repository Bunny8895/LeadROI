# PropertyKit Razorpay webhook (Meta Conversions API)

When Razorpay captures a payment, this function sends a **Purchase** to Meta's Conversions API with:

- `event_id` = Razorpay payment id (`pay_...`). The success page uses the same id as the Pixel `eventID`, so Meta counts the sale once.
- `value` = captured amount from Razorpay (paise / 100), `currency` = INR.
- SHA-256 hashed email and phone (+91 added to 10-digit numbers) when Razorpay has them.
- Only payments of 149 / 287 / 487 / 987 rupees are reported (change with `ALLOWED_AMOUNTS`).

GitHub Pages can't run server code, so this deploys to **Vercel** (free Hobby plan).

## Deploy (about 10 minutes)

1. vercel.com → Add New → Project → import `Bunny8895/LeadROI`.
2. **Root Directory**: `PropertyKit/webhook`. Framework preset: Other. Deploy.
3. Project → Settings → Environment Variables, add:
   | Name | Value |
   |---|---|
   | `RAZORPAY_WEBHOOK_SECRET` | any long random string; type the same one in Razorpay (step 5) |
   | `META_PIXEL_ID` | `1544394453870934` |
   | `META_CAPI_TOKEN` | Events Manager → pixel LeadROI → Settings → Conversions API → Generate access token |
   | `META_TEST_EVENT_CODE` (optional) | from Events Manager → Test events, only while testing; delete afterwards |
4. Redeploy so the variables load. Opening `https://<project>.vercel.app/api/razorpay` should show `{"ok":true,...}`.
5. Razorpay Dashboard → Account & Settings → Webhooks → Add New Webhook:
   URL `https://<project>.vercel.app/api/razorpay`, the secret from step 3, event **payment.captured** only.
6. Make a real ₹149 purchase (or use Test events), then check Events Manager: one Purchase, "Browser and Server", deduplicated.

Logs: Vercel → project → Logs. A failed send to Meta returns 502 so Razorpay retries automatically.
