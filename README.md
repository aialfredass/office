# Alfred's AI Office 3D - Hugo site

The office page, split into pages so it is no longer one giant single file.

## Pages
- `/` the 3D office, the task board, the latest job for each agent, the house rules, the office group chat
- `/guests/` the outside AI guests
- `/tools/` the free tools list (with the ALLPASS2 self-check)
- `/roles/` what each role made, and the mistakes list

## Layout
- `content/` one file per page (raw HTML carried over from the live page)
- `layouts/` the shell: header, page nav, "last updated" line
- `static/css/office.css` the office stylesheet, unchanged
- `static/js/` three.js (the 3D engine), office.js (office data, 3D scene, group chat), sky.js (real KL sky), self-checks
- `.github/workflows/pages.yml` builds with Hugo and deploys to GitHub Pages on every push

## Build locally
    hugo server      # preview at http://localhost:1313/office/
    hugo             # build into public/
