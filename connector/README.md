# JJ QBank Study Planner connector
Lets any approved JJ QBank user add the Study Planner to their own Claude.

## One-time setup (owner)
1. Use your existing Cloudflare account. Create an API token there with the "Edit Cloudflare Workers" template.
2. Add it to the GitHub repo as the secret CLOUDFLARE_API_TOKEN. The "Deploy planner connector" workflow then deploys, makes TOKEN_KEY and turns on the button by itself.
3. `npx wrangler secret put TOKEN_KEY` and enter a long random value (32+ characters).
4. Put `<worker address>` into `claude-planner-url.js` and push.
5. Check that the Firestore rules let a signed-in person read and write `users/{their uid}/private/plannerInbox`.

## Tests
`node connector/test.mjs`

## Safety
Saved progress is only read. Changes go to `plannerInbox`; the site applies them to planner blocks.
Changing TOKEN_KEY signs every connector out.
