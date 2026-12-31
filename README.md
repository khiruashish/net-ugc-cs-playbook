# NET CS Playbook

Learn UGC NET **Paper 1** and **Paper 2, Computer Science and Applications (code 87)** from zero.

Website: **https://khiruashish.github.io/net-ugc-cs-playbook/**

- **127 topics** in 20 units. Each one is a path of short cards: Start, Lesson, Examples, Remember, Recall, Practise.
- **1,791 questions**, each with a reason and a link to its lesson.
- **43 papers:** 20 unit tests, 19 past-session papers, 3 mocks and one set of class questions.
- **Daily revision:** recall cards and wrong answers come back after 1, 3, 7, 16 and 30 days.

The site keeps your progress in your own browser. It needs no account.

## Folders

| Folder | What is in it |
|---|---|
| `content/` | All lessons, as plain Markdown. `paper-2/unit-07/05-….md` is a topic and `unit.md` holds the revision notes of the unit |
| `questions/` | The question bank, one file for each unit. Every question is stored once |
| `papers/` | Unit tests, past sessions and mocks. Each is a list of question ids |
| `assets/diagrams/` | Circuits, charts and other drawings |
| `listen/` | Slides for the "Listen to this unit" pages |
| `app/` | The site itself: one script, one style file, fonts |
| `data/` | Made by `tools/build.py`. Do not edit it by hand |

## Change something

1. Edit a file in `content/`, `questions/` or `papers/`.
2. Run:

```bash
python3 tools/build.py
```

It rebuilds the menu and the search, and it stops if a link, a heading, a picture or a question is broken. To write new topics with an AI assistant, use the [master prompt](MASTER-PROMPT.md).

## Put it online

In GitHub open **Settings → Pages**, choose **Deploy from a branch**, then branch **main** and folder **/ (root)**.

## About the content

The notes and questions are original and are not made by NTA or UGC. Past-session papers follow the topics of the real papers, but the questions are not copied from them. The lessons were moved from [net-prep-playbook](https://github.com/khiruashish/net-prep-playbook) and arranged again for this site.

Fonts: Atkinson Hyperlegible Next and Mono, Source Sans 3, DejaVu. Libraries: marked, Mermaid. Their licences are in `app/fonts/` and `app/vendor/`.
