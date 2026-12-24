# Security and privacy standard

Every change must meet these rules. Open risks are tracked in the private roadmap, not in this public file.

## Content and privacy
- Show only what the owner of a project allows. Client and office work needs their OK first.
- Screenshots use sample data. No real names, employee records, phone numbers, addresses, IDs or payment details.
- Remove location and device data from photos before publishing.
- Personal data of other people falls under the Philippine Data Privacy Act (RA 10173): do not publish it.
- Before linking a repository, check its files and history for secrets and private data.

## Secrets
- `.env` and `.env.local` stay out of git. `.env.example` holds names only.
- Every `VITE_` value ends up in the visitor's browser. Only publishable values may use that prefix.
- A Supabase secret or service-role key never goes in this project.
- If a secret is ever committed, replace it at its source. Deleting the file is not enough.

## Public site
- It must work without the database.
- Show content as React text. Do not use `dangerouslySetInnerHTML`.
- Links to other sites use `https` and `rel="noreferrer"`.
- Scripts, fonts and icons are self-hosted.
- `vercel.json` must send these headers: Content-Security-Policy, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, and `frame-ancestors 'none'`. Test them on a preview deployment before release.

## Admin and database (while they exist)
- The database decides who may read or write, through row-level security. Hiding a page in React is not protection.
- Every table and storage bucket has row-level security. Visitors can read published rows only.
- Test each rule as a visitor, as a signed-in non-admin, and as an admin.
- Public sign-up stays off. The admin uses a strong, unique password and two-factor sign-in.
- Uploads are limited by type and size in the bucket, not only in the form.
- Tests never run against the live database.
- Back up the database before a migration, and test that the backup restores.

## Dependencies
- Install well-known packages only, and keep the lockfile in git.
- Run `npm audit --registry=https://registry.npmjs.org` before each release.
- No high or critical advisory in code that ships to visitors. Review and note any that affect build tools only.
- Never run `npm audit fix --force` without reading what it changes.

## Release check
- [ ] Lint, tests and build pass
- [ ] Audit reviewed
- [ ] No secrets or private data in `dist/`
- [ ] Headers present on the preview deployment
- [ ] Owner permission recorded for each client or office project
- [ ] Every outside link opens
