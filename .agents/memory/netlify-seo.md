---
name: Netlify SEO constraints
description: Hosting and privacy constraints that should guide future SEO changes.
---

Keep the existing static Netlify deployment workflow rather than migrating the website to a server-dependent framework.

**Why:** The user deploys the compiled website by uploading a ZIP to Netlify. SEO work should not silently require different hosting.

**How to apply:** Generate full page content, correct headings, metadata and sitemap coverage at build time, while updating head tags during client-side navigation. Head-only HTML shells leave crawlers dependent on JavaScript; build-time rendering preserves the static Netlify workflow without requiring a runtime server.

Do not publish the business owner's private home address in website content or structured data.

**Why:** The user previously requested removal of the private address.

**How to apply:** Use confirmed service areas for local SEO. Do not add a street address merely to satisfy a structured-data recommendation.

When a user-supplied full article supersedes an earlier short agent-written draft on the same topic, keep the established URL rather than create a competing article route.

**Why:** This preserves existing links and avoids splitting the same search intent across duplicate articles.

**How to apply:** Compare topic and intent first. This does not apply when the user explicitly wants a separate article or the new article has a distinct purpose.

Confirm additional blog drafts before turning meeting notes into new website articles.

**Why:** A previous SEO pass treated a monthly content target as approval to write extra posts, creating overlap with the user's supplied articles. The user chose to remove those extra overlapping drafts.

**How to apply:** Distinguish a content strategy or publishing target from approval of specific article topics; do not add competing short versions of supplied content.
