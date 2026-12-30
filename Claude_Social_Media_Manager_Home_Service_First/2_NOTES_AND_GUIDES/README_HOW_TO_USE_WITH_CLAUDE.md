# Home Service Sample Project 1: Larkstead Heating & Air

**The company is fictional and the report uses sample data.** Nothing has been published.

| Folder | What is inside |
|---|---|
| `1_HOME_SERVICE_SAMPLE_PROJECT_Larkstead` | Photo posts, carousels, video, calendar, tracker and report |
| `2_NOTES_AND_GUIDES` | Instructions, memory log, research, captions and handbook |
| `2_NOTES_AND_GUIDES/REFERENCE_COPIES_FROM_DENTAL` | Unchanged copies of the dental instruction and memory files |
| `../1_PORTFOLIO` | Website (open with `WEBSITE/OPEN_PORTFOLIO.bat`) and the case study PDF |
| `../2_PREVIOUS_CLIENTS` | Copies of the Clear Financials and Global Marketing Group files |
| `archive` | Earlier versions of the notes |

## Open first
1. `LARKSTEAD_PHOTO_POSTS` for the 12 graphics
2. `LARKSTEAD_CONTENT_CALENDAR_APRIL_2027.xlsx` for the month
3. `HOME_SERVICE_LEARNING_SUMMARY.md` for the short lessons

## For Claude
Before any home service task, read `SOCIAL_MEDIA_MANAGER_INSTRUCTIONS.md` and `SOCIAL_MEDIA_MANAGER_MEMORY_LOG.md`. After each task, add a dated entry to the memory log. Put each new sample project in its own folder beside this one.

## Keep private
`HOME_SERVICE_PROJECTS.md` names real competitors.

To rebuild files: `node render.mjs` makes the images and `python build_docs.py` makes the Excel files and captions guide (needs `openpyxl`). Both are in `DESIGN_SOURCE`.
