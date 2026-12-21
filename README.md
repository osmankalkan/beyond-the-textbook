# Beyond the Textbook

An interactive study desk that turns textbooks into bilingual (English & Turkish) web workspaces — starting with engineering mathematics and computer networking, with more subjects and books on the way. Pick a book, work through a derivation, test your prediction in a lab, or ask the Library Cat. Your notes and progress stay in your browser.

![The study desktop with its two-book shelf, adjustable focus timer, quick note, and Library Cat assistant](docs/images/desktop.webp)

## On the shelf

| Textbook | Ready to study |
| --- | --- |
| *Differential Equations for Engineers* · Wei-Chau Xie | 26 lessons, from first-order equations to Laplace transforms and linear systems |
| *Computer Networking: A Top-Down Approach* · Kurose & Ross, 8th ed. | 65 lessons covering all 8 chapters (1.1–8.10) |
| *More textbooks coming soon* | Planned across operating systems, algorithms, databases, and other core subjects |

Each lesson pairs bilingual notes (English and Turkish) and inline diagrams with interactive labs, worked exam cases, practice questions, and an optional Library Cat assistant that answers questions grounded in the active lesson. Source references stay tucked inside collapsible `Source` / `Kaynak` toggles to keep the reading view focused.

![Networking lesson with an Internet topology diagram, lesson outline, and source references](docs/images/networking-lesson.webp)

## Run locally

With Node.js installed, run `npm start` and open the local address printed in the terminal. No dependency install or build step is needed.

- Run `npm test` to check the models, lesson content, formulas, lab lifecycle, and tutor proxy (252 tests).
- Run `python3 build_math.py` after editing LaTeX equations in lesson Markdown files.

## Library Cat (optional)

Click the **Library Cat** icon in the bottom-right corner to ask questions about the active lesson.

- **Local proxy (recommended):** Copy `.env.example` to `.env` and add either `NVIDIA_API_KEY` (from [build.nvidia.com](https://build.nvidia.com)) or `GEMINI_API_KEY` (from [aistudio.google.com](https://aistudio.google.com)), then restart `npm start`. `.env` is gitignored and keys stay on the server.
- **Browser key (BYOK):** Open the gear (`⚙`) menu inside the tutor dialog to store a personal key locally in your browser when running without `.env`.

[Architecture](ARCHITECTURE.md) · [UI standard](docs/UI-STANDARD.md) · [Project status](docs/PROJE-DURUMU.md)
