# Checks
    pip install playwright && python -m playwright install chromium
    python tests/check.py
`known` lines are problems that already existed; `FAIL` lines are new and block a push.
After the owner approves changes (including newly added questions): `python tests/check.py --accept`.
Admin-only and database-stored question banks are not covered.
