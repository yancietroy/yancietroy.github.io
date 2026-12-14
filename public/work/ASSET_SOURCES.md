# Asset sources

- `grocerybudget/hero-v18|add-items|cart|insights-v18|price-memory|store-screenshots-v18.webp`: built from Troy's v1.8 app captures (`~/Pictures/GroceryBudget/app screenshots/v1.8/`) and the v1.8.4 App Store set with `python -I scripts/import-gb-v18.py` (2026-12-14). They replace the older mockup-based hero, cart, insights, label-scan and screenshot strip.
- `fifi/*`: Troy's own Fifi assets, converted with `node scripts/import-fifi.mjs`. Covers (`cover`, `cast`, `what-arrives`, `different-ways`, `how-it-works`, `note`) and the six-screen `store-screenshots` strip come from `~/Downloads/Fifi Assets/`. `call-morning`, `call-sergeant` and `streak` are real app screens Troy shared in chat (run with `FIFI_SCREENS` pointing at them). `icon.png` is from `ringrise-marketing`.
- `about/portrait.webp`: from the old site's About page in `../framer-backup/about/`, reused at Troy's request.
- `src/app/icon.svg`: the old site's "YTS" favicon redrawn as vector paths. `icon.png` (32px) and `apple-icon.png` (180px) are rendered from it with sharp.
- Everything else (`velaro/`, `allie/`, `marketing-sites/`, `earlier-work/`, and the other `grocerybudget/` images): Troy's own case-study images, backed up from his old Framer site to `../framer-backup/` and converted with `node scripts/import-assets.mjs` (WebP, max 2000px wide).

The EmergencyCare concept from the backup is deliberately excluded: its screens show phone numbers.
- `fifi/char-*.webp`, `fifi/scene-dawn.webp`: Fifi character art and the dawn call scene from `../ringrise/assets/` (`brand/caller-fifi.png`, `kiwi/*.png`), resized to WebP for the home page call.
- `allie/setup-connected|targets-panel|team-comparison|invite-role|permissions|mentoring-notes.webp`, `velaro/ai-faq-review|workflow-logs|agent-availability.webp`, `family-hub/*`: Troy's own Figma exports in `~/Downloads/Allie`, `~/Downloads/Velaro` and `~/Downloads/Trial Stuff` (family hub = his 2026 design test), converted with `node scripts/import-new-work.mjs` (2026-12-14).
