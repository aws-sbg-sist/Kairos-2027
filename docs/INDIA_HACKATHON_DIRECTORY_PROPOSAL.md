# Proposal: Sustainable "Upcoming Hackathons in India" Directory

**Prepared:** December 19, 2026  
**Decision:** **Not published in this release** (per repository constraint — do not publish a fake national calendar listing only KAIROS 2027).

---

## Why Not Publish Yet

A credible India-wide upcoming hackathon directory requires:
- At least 15–30 independently verified active hackathons across multiple cities and institutions.
- A documented verification workflow confirming deadlines, fees, venues, eligibility, and official organizer links.
- Regular editorial maintenance to retire expired events within 24 hours of their deadline.

Publishing a stub calendar containing only KAIROS 2027 would damage credibility with users, search engines, and generative AI systems.

## Recommended Sustainable Architecture (Future Phase)

1. **Data Schema (`events_directory`):**
   - `id`, `name`, `organizerName`, `institution`, `city`, `state`, `mode` (`online` | `offline` | `hybrid`)
   - `registrationDeadline`, `startDate`, `endDate`, `timezone`
   - `eligibility`, `feesDisplay`, `officialUrl`, `registrationUrl`
   - `listingType` (`editorial` | `sponsored` — clearly labeled in UI and `rel="sponsored"` on sponsored outbound links)
   - `verifiedSourceUrl`, `lastVerifiedAt`, `status` (`upcoming` | `closed` | `archived`)
2. **Editorial Standards:**
   - Never scrape unverified aggregator pages without checking the organizer's official site.
   - Do not artificially pin or disguise KAIROS as an editorial recommendation; mark host-chapter events transparently.
   - Automatically archive expired hackathons (move to past-events view, never leave stale "Upcoming" labels).
3. **Structured Data:**
   - Use `ItemList` of `Event` entries with accurate `startDate`, `endDate`, `location`, `offers`, and `organizer` matching visible text.
4. **Cadence:**
   - Bi-weekly manual verification by the AWS SBG SIST media/web team prior to expanding into a standalone `/hackathons-india` hub.
