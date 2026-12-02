# Gallery photo naming convention

Put each photo in the subfolder for its section of the gallery page:

| Folder | Section on the page |
| --- | --- |
| `conferences/` | Conferences & Posters |
| `talks-workshops/` | Talks, Workshops & Visitors |
| `research/` | Research in Action |
| `students/` | Student Highlights (defenses, graduations, awards) |
| `outreach/` | Community Outreach |
| `lab-life/` | Lab Life (celebrations, dinners, group photos) |

A photo left directly in this folder still shows, under "More Moments".

Name files in this format:

    YYYY-MM-DD_short_description.jpg

Examples:
- `2024-06-15_lab_retreat.jpg`
- `2024-09-03_new_member_welcome.jpg`
- `2025-01-20_sfn_conference.jpg`

Rules:
- Use the actual date the photo was taken
- Use underscores `_` between words (will display as spaces)
- Lowercase letters only
- Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`

## What happens on the gallery page

**Files matching the convention** show:
- a hover caption (e.g., `Lab retreat`)
- a "Mon YYYY" date label (e.g., `Jun 2024`)
- sorted newest-first

**Files NOT matching the convention** still display, but with:
- no caption overlay at all (photo only)
- sorted after all dated photos

So if you want a clean photo-only thumbnail, you can drop a file in with any name (e.g., `IMG_2938.jpg`). If you want it labeled, rename to the `YYYY-MM-DD_description.jpg` format.
