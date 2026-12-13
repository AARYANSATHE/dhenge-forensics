# Website audit

Source review identified unsupported statistics (500+ cases, 98% satisfaction), founding date, stock-photo practitioner profiles, unverified case histories, placeholder contact details and a form that reset after showing success without sending anything. Privacy copy claimed unverified secure storage. Mobile navigation used non-button elements on several pages.

Redesign replaces these with neutral development content, semantic navigation, local CSS, no external imagery or scripts, and explicit enquiry unavailability. All nine existing HTML routes retained. Noindex and robots disallow are indexing hints, not access controls.

## Release gates
- Confirm legal business identity, practitioner credentials, actual service scope and contact details.
- Implement and test approved secure enquiry handling and review legal notices.
- Test browser rendering, keyboard navigation, mobile layout, contrast and links.
- Review sitemap and remove preview indexing restrictions only at approved launch.
- Do not merge or deploy before approval.
