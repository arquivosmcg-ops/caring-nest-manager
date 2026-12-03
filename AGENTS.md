<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Correct ongoing visits through the SECURITY INVOKER RPC with a row lock and atomic resident-link updates; preserve checkout and reception attribution, and isolate corrected visitor identity from earlier visits.
- Derive room occupancy from active resident assignments as well as room status so stale status labels cannot hide occupancy warnings.
- Grant resident creation, updates and photo uploads to approved Other professionals through a narrowly scoped RLS helper; never widen is_staff or grant administrative roles to enable registration.
- Resident updates must return a saved row before showing success, so RLS-filtered zero-row updates cannot silently appear saved.
- Finance uses separate resident-linked records, minimal resident projections, protected finance grants and atomic audited RPCs; never widen clinical staff access or derive financial privileges from editable signup metadata.
- Financial amounts use integer cents and date-based simple-interest intervals; server-authoritative calculations and idempotent payment allocations prevent client previews or retries from corrupting balances.
- Keep Asaas operations disabled until a connector is authorized and reconciliation is validated; use pending local invoices and externalReference recovery to prevent duplicate charges on retries.
- Preserve resident selection only after successful new visitor entries; clear visitor-specific consent, signature and triage each time, and keep correction/reset flows separate.
- Centralize return-obligation logic for item possession so personal-use materials do not produce rental-return alerts.
