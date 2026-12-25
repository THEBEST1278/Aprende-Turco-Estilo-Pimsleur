# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** Spanish-speaking beginners. The app, the narrator and the notes are in Spanish (Latin
  American, with *tú*); the course teaches everyday Istanbul Turkish, with *sen* and *siz*.
- **Phrases** (`app/course.js`): `I(id, meaning in Spanish, Turkish, note in Spanish, parts)`. Turkish in
  [square brackets] inside a note is said by the Turkish voice.
- **Gender:** Turkish doesn't change, Spanish does: `{m|f}` in a meaning changes with who speaks
  ({cansado|cansada}), `{>m|f}` with the person they talk to.
- **The pronunciation guide** is made by `app/lang.js` from the spelling; don't type it. Words stressed
  somewhere else than the rules say go in its `STRESS` table.
- **Check your work:** `node tools/check_course.js` catches duplicates and words without a meaning.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
