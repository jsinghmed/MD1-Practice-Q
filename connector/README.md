# JJ QBank Study Planner connector
Lets any approved JJ QBank user add the Study Planner to their own Claude.

## One-time setup (owner)
1. Create a free Cloudflare account.
2. In this folder: `npx wrangler login`, then `npx wrangler deploy`.
3. `npx wrangler secret put TOKEN_KEY` and enter a long random value (32+ characters).
4. Put `<worker address>` into `claude-planner-url.js` and push.
5. Check that the Firestore rules let a signed-in person read and write `users/{their uid}/private/plannerInbox`.

## Tests
`node connector/test.mjs`

## Safety
Saved progress is only read. Changes go to `plannerInbox`; the site applies them to planner blocks.
Changing TOKEN_KEY signs every connector out.
