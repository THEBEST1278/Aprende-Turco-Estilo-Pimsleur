# Checking the Turkish (and the Spanish): a guide for the native speaker

The course was written by Claude, not by a native speaker, so every phrase needs a native speaker's eye
before learners rely on it. The phrases are in [app/course.js](../app/course.js), the conversations in
[app/dialogues.js](../app/dialogues.js). Almost all the Turkish is the same as in the
[course for English speakers](https://github.com/THEBEST1278/learn-turkish-pimsleur-style); the Spanish side is new.

## What to look for

1. **Would people actually say it this way?** The course teaches everyday spoken Turkish.
2. **Sen and siz.** Each phrase's meaning says which one it is.
3. **The Spanish meanings and notes.** They are in Latin American Spanish (mostly Mexican). Change anything
   that sounds wrong or too regional.
4. **The computer voice.** Listen in the app: if a voice says something wrong, note it. Your recording (see
   [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon), or tell Claude the phrase id (like `hello`) and the fix. After
changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look: how each sound is compared with Spanish in [app/letters.js](../app/letters.js), the stress page
and the sound pairs in [app/tones.js](../app/tones.js), the new sentences in [app/drills.js](../app/drills.js), the
word stories in [app/etymology.js](../app/etymology.js), the songs in [app/songs.js](../app/songs.js) and the word
meanings in [app/lexicon.js](../app/lexicon.js).

## Please check these first

| Phrase id | Question |
|---|---|
| `checkout` | Saat kaçta çıkış?: natural at a hotel desk, or do people say *check-out*? |
| `battery` | Şarjım bitti: right for "my battery is dead"? |
| `no-way` | Hadi ya!: right for "no way!"? |
| `in-the-end` | Sonunda: or *En sonunda*, for "in the end" in a story? |
| `shoes-off` | Ayakkabılarınızı çıkarın, lütfen: what a host would say, or something softer? |
| `exchange` | Döviz bürosu: or *döviz* on its own, as on the signs? |
| `stress` (song) | Vurgu hep sonda: a chant written for this course. Natural? |
| `dandini` (song) | Dandini dandini dastana: the words as mothers sing them? There are many versions. |
| `uskudar` (song) | Üsküdar’a gider iken: the first verse as it is sung? |
| `istiklal` (song) | The first verse of İstiklal Marşı: please check it word for word. |
| the guide: ğ | *dağ* is *daa*, *değil* is *de-YİL*: the way you'd teach it to a Spanish speaker? |
| the guide: stress | *güle güle* comes out *gü-LE gü-LE*: or *GÜ-le GÜ-le*? And the places (*AN-ka-ra*, *is-TAN-bul*), *nerede* (*NE-re-de*), *-iyor* (*gue-Lİ-yo-rum*), the negative (*GUEL-mi-yo-rum*): all right? |
| `from-mexico`, `im-mexican`, `im-spanish`, `im-colombian` | New in this course: *Meksika’dan geldim*, *Meksikalıyım*, *İspanyolum*, *Kolombiyalıyım*. |
