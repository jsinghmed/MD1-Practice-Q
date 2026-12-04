# Checks
    pip install playwright && python -m playwright install chromium
    python tests/check.py
`known` lines are problems that already existed; `FAIL` lines are new and block a push.
After the owner approves changes (including newly added questions): `python tests/check.py --accept`.
Admin-only and database-stored question banks are not covered.

## Live site monitor
`.github/workflows/live.yml` runs `python tests/live.py` every hour against https://jjqbank.com: home page, every script and stylesheet, deployed version vs the repo, version.json, a sample of figures and browser errors. On failure it opens one GitHub issue labelled `live-site` (GitHub emails the owner) and closes it when the site is healthy again.
