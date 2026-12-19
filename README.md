# Beyond the Textbook

An interactive study desk for mathematics and computer networking, in English and Turkish. Pick a textbook, work through a derivation, then test your prediction in a lab. Your notes and progress stay in your browser.

![The study desktop with its two-book shelf, adjustable focus timer and quick note](docs/images/desktop.webp)

## On the shelf

| Textbook | Ready to study |
| --- | --- |
| *Differential Equations for Engineers* · Wei-Chau Xie | 26 lessons, from first-order equations to Laplace transforms and linear systems |
| *Computer Networking: A Top-Down Approach* · Kurose & Ross, 8th ed. | 47 lessons covering Chapters 1 (1.1–1.8), 2 (2.1–2.8), 3 (3.1–3.9), 4 (4.1–4.6), 5 (5.1–5.8), and 6 (6.1–6.8) |

Each lesson pairs bilingual notes (English and Turkish) and inline diagrams with interactive labs, worked exam cases, and practice questions. Source references stay tucked inside collapsible `Source` / `Kaynak` toggles to keep the reading view focused.

![Networking lesson with an Internet topology diagram, lesson outline, and source references](docs/images/networking-lesson.webp)

## Run locally

With Node.js installed, run `npm start` and open the local address printed in the terminal. No dependency install or build step is needed.

- Run `npm test` to check the models, lesson content, formulas, and lab lifecycle.
- Run `python3 build_math.py` after editing LaTeX equations in lesson Markdown files.

[Architecture](ARCHITECTURE.md) · [UI standard](docs/UI-STANDARD.md) · [Project status](docs/PROJE-DURUMU.md)
