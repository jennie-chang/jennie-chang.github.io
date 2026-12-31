Avoid unnecessary secondary labels and descriptions. Let the layout do the explaining.

## Commits

- Make one Git commit per independently reversible change. Separate unrelated requests, fixes, and refactors even when they arrive in the same message.
- Keep code, assets, and tests required for the same change together so reverting that commit leaves the site working.
- Before each commit, review the staged diff and run the relevant checks. Stage only the files or hunks for that change. Leave unrelated work untouched.
- Use a descriptive commit subject and report the commit hash for each change. Push only when explicitly requested.
