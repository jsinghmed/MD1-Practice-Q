# SAMS routine

A scheduled Claude run. Read `CLAUDE.md` first. Keep usage low: run no more than this.
Post each step live with `python tests/live_status.py --desk sams ...` (see CLAUDE.md, "Live status in SAMS"), and `--done` at the end.

1. **Last results.** Read the latest "JJ QBank checks" run on GitHub (steps and annotations). GitHub already runs
   every check after each push and nightly, so do not repeat the full set unless you change something. Also read any open `live-site` issue from the hourly live monitor and fix what it reports.
1b. **Desk messages.** Read `messages` in `hq.json`. Handle open messages addressed to `sams`, and any other open
   message this run can do within the rulebook; mark each done with a one-line reply. Leave messages that need the
   USMLE key or the owner's decision open, and list them in the final message.
2. **Fix what the rulebook allows** without asking: code errors, broken pages, broken links, layout faults and
   missing figures. Add a check for anything the tester missed. Run the affected group, then the full set once,
   and push quietly. If a fix cannot pass the checks, do not push it.
3. **Dr. Sage.** Put at most one small, measurable suggestion in `suggestion` in `tests/review.json`, set `last`
   to today's date and push quietly. Do not act on the suggestion. The file is public: no names, emails or student information.
4. The scheduled Second Opinion medical review is off (owner decision, Dec 2026). Run it only when the owner asks in chat.
5. **Tell the owner only what needs him:** items waiting for approval, a fix you could not make, or access that
   failed. Put them first in your final message, in plain words. If nothing needs him, say so in one line.
