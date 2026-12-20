# Layer 8 contact form

The statically rendered `layer8-contact` form posts only name, email and message and includes a hidden spam trap. Netlify stores submissions in its project dashboard. The success page is at `/thank-you/` and is not indexed. No attachments, webhooks, notification addresses or JavaScript are included.

## Manual retention procedure

Kingsdale Bridge Ltd, trading as Layer 8, is responsible for enquiries. Route privacy requests to hello@layereight.net.

Before enabling the form, assign an inbox owner and backup, set a monthly review reminder and test the following workflow with a test enquiry. This repository does not schedule reminders or delete data. A monthly review alone can leave records past the 90-day deadline.

1. When an enquiry arrives, record its submission reference, status and last correspondence date in a restricted register. For unanswered enquiries use the submission date. Set a reminder for 90 calendar days later. Avoid duplicating contact details or message content.
2. On every reply, update the date and reschedule the reminder. If work starts, identify the record as client work and follow the client records process instead.
3. On the due date, check for later correspondence and confirm no client work resulted. Manually remove the submission from Netlify Forms and the matching notification, replies and sent messages from Zoho Mail. Check trash and spam for matching copies only. Record the completion date for each system. Escalate any blocked removal to the controller immediately.
4. On the first working day each month, reconcile both systems against the register. Resolve missed deletions, check upcoming due dates and backup cover, and record the review date and any exceptions. Keep unrelated mailbox records untouched.

## Release checks

Keep the form off production until the privacy wording is confirmed and mail delivery is tested. Use only hello@layereight.net for notification emails. Verify on a Git deploy preview before merging. Keep the email link available if the form is disabled.

1. Use the existing Netlify project `layer8-landing-page` linked to `kingsdale-bridge/layer8-landing-page`. Production tracks `main`. Check that form detection remains enabled before building the PR preview.
2. Check that `layer8-contact` appears in the Forms dashboard. With separate permission for a live test, send one clearly identified test enquiry, check the success page and verify the dashboard records it. If missing, check both verified and spam submissions.
3. Check the existing submission notification in Netlify Forms. Its only recipient is `hello@layereight.net`. The address has been confirmed in Zoho. Do not add a duplicate notification. Match the test submission to the notification in the inbox before merging.
4. Verify notification delivery with permission and manage retention of real enquiries in the project. Do not imply a response time until one is agreed.
