# Разбор на изи

A grammar game for 3rd-grade Russian lessons. Each topic opens with short theory cards, then
a game with hints, stars and a diploma at the end.

| Tab | What children do |
|---|---|
| **Члены предложения** | underline the subject, predicate and secondary parts (normal and «хитрые» sentences) |
| **Состав слова** | mark the prefix, root, suffix, ending and stem |
| **Части речи** | label words: сущ., прил., гл., мест., предл. |
| **Разбор предложения** | full 7-step syntactic analysis, including word combinations |

## Project structure

```
razbor-na-izi/
├── index.html              page markup (tabs, theory cards, game boards, diploma)
├── css/
│   ├── fonts.css           self-hosted fonts (Balsamiq Sans, Nunito)
│   └── style.css           all styles
├── js/
│   ├── storage.js          saved progress (browser + claude.ai account) — loads first
│   ├── sentence-parts.js   tab 1 «Члены предложения»
│   ├── word-parts.js       tab 2 «Состав слова»
│   ├── parts-of-speech.js  tab 3 «Части речи»
│   ├── sentence-analysis.js tab 4 «Разбор предложения»
│   ├── theory-cards.js     swipeable theory cards
│   ├── tabs.js             tab switching, remembering the open view, reset
│   ├── diploma.js          diploma: name, stars, date, download
│   ├── reactions.js        pencil reactions, scrolling messages into view
│   └── main.js             start-up: load progress, then start every module
├── img/
│   ├── logo.webp           title with the pencil
│   ├── poses/              cheer, thumbs-up, think, star, teacher
│   ├── stickers/           star, eraser, check, medal, tape, tab icons…
│   ├── badges/             one badge per topic (for the diploma)
│   ├── diploma.webp        diploma frame
│   └── thumb.jpg           link-preview picture
├── fonts/                  .woff2 files (Cyrillic + Latin)
├── robots.txt, sitemap.xml  for search engines
├── tools/bundle.py         builds a single-file version
└── dist/razbor-na-izi.html single-file version (everything inlined)
```

No build step and no dependencies: open `index.html` in a browser, or serve the folder.

## Publishing on GitHub Pages

1. Create a repository, e.g. `easy-mode-grammar`, and push this folder to it.
2. Repository → **Settings → Pages** → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. The game appears at `https://<user>.github.io/easy-mode-grammar/`.

For a nice link preview, change `og:image` in `index.html` to the full URL, e.g.
`https://<user>.github.io/easy-mode-grammar/img/thumb.jpg`.

## Single-file version

```
python3 tools/bundle.py
```

creates `dist/razbor-na-izi.html` with all styles, scripts, images and fonts inside.
Use it to send the game by email, keep it on Google Drive or open it without internet.

## Notes

- **Progress** is saved in the browser (localStorage). On claude.ai it is also saved privately to
  the signed-in account. «Начать всё заново» clears it.
- **Diploma download** works when the game is served over http(s) or opened from the single-file
  version; browsers block it for the folder version opened straight from disk (`file://`).
- The page is light-only and works on phones, tablets and interactive whiteboards
  (tap or drag).

## Credits and license

Created and designed by [vkozh](https://github.com/vkozh).
Game content and artwork: [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en).
Fonts: Nunito and Balsamiq Sans, SIL Open Font License 1.1.
