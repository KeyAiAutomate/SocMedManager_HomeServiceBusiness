# Home Service Sample Project 2: Tannerbrook Plumbing

**The company is fictional and the report uses sample data.** Nothing has been published.

| Folder | What is inside |
|---|---|
| `1_HOME_SERVICE_SAMPLE_PROJECT_Tannerbrook` | Photo posts, carousels, video, calendar, tracker and report |
| `2_NOTES_AND_GUIDES` | Instructions, memory log, research, captions and handbook |
| `../1_PORTFOLIO` | Website (open with `WEBSITE/OPEN_PORTFOLIO.bat`) and the case study PDFs |
| `archive` | The website files as they were before this project was added |

## Open first
1. `TANNERBROOK_PHOTO_POSTS` for the 12 graphics
2. `TANNERBROOK_VIDEO/wheres-your-shutoff_video.mp4`
3. `TANNERBROOK_CONTENT_CALENDAR_NOVEMBER_2027.xlsx`

## For Claude
Before any home service task, read `SOCIAL_MEDIA_MANAGER_INSTRUCTIONS.md` and all three projects' memory logs. After each task, add a dated entry. Do not use GoHighLevel in this portfolio.

## Keep private
`HOME_SERVICE_PROJECTS.md` names real competitors.

To rebuild files in `DESIGN_SOURCE`: `node render.mjs` makes the images, `python build_docs.py` makes the Excel files, captions guide and report page (needs `openpyxl`), then `node pdf.mjs` makes the report PDF.
