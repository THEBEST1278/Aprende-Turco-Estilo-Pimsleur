// Canciones para la pestaña Canción. Solo palabras de uso libre: un canto del acento escrito para esta app, dos
// canciones tradicionales (la de cuna Dandini dandini y la antigua de Estambul Üsküdar'a gider iken), y la
// primera estrofa del himno nacional, İstiklal Marşı, de Mehmet Akif Ersoy (1921; murió en 1936).
//   sections: líneas de th (turco), en (significado), gloss: pares [español, turco] en el orden del español,
//             para que el significado se ilumine palabra por palabra. La guía: app/lang.js.
//   words: vocabulario clave, que se enseña al principio de la canción (y se suma a Palabras)
// node tools/check_course.js también las revisa. Un hablante nativo debe revisar cada línea.
window.SONGS = [
  {
    id: 'stress',
    title: 'Vurgu hep sonda',
    titleEn: 'El canto del acento',
    artist: 'Un canto del acento · escrito para esta app',
    source: '',
    video: '',
    about: 'El turco pone el acento en la última sílaba, y al agregar terminaciones el acento se mueve a la nueva última. Di cada palabra y golpea la mesa en la sílaba fuerte: EV, ev-LER, ev-ler-DE.',
    sections: [
      { name: 'Canto', lines: [
        { th: 'Ev, evler, evlerde', en: 'una casa, casas, en las casas', gloss: [['una casa', 'Ev'], ['casas', 'evler'], ['en las casas', 'evlerde']] },
        { th: 'Göz, gözler, gözlerde', en: 'un ojo, ojos, en los ojos', gloss: [['un ojo', 'Göz'], ['ojos', 'gözler'], ['en los ojos', 'gözlerde']] },
        { th: 'Kitap, kitaplar, kitaplarda', en: 'un libro, libros, en los libros', gloss: [['un libro', 'Kitap'], ['libros', 'kitaplar'], ['en los libros', 'kitaplarda']] },
        { th: 'Çocuk, çocuklar, çocuklarla', en: 'un niño, niños, con los niños', gloss: [['un niño', 'Çocuk'], ['niños', 'çocuklar'], ['con los niños', 'çocuklarla']] },
        { th: 'Vurgu hep sonda!', en: '¡el acento siempre al final!', gloss: [['el acento', 'Vurgu'], ['siempre', 'hep'], ['al final', 'sonda']] },
      ] },
    ],
    words: [
      { id: 'song-stress', en: 'el acento (de una palabra)', th: 'Vurgu' },
      { id: 'song-always', en: 'siempre', th: 'Hep' },
      { id: 'song-at-end', en: 'al final', th: 'Sonda' },
    ],
    more: [
      { id: 'song-eye', en: 'un ojo', th: 'Göz' },
    ],
  },
  {
    id: 'dandini',
    title: 'Dandini dandini dastana',
    titleEn: 'Dandini, la canción de cuna',
    artist: 'Canción de cuna turca · tradicional',
    source: '',
    video: '',
    about: 'La canción con la que se duermen todos los niños turcos. La primera línea son puros sonidos para mecer la cuna; luego unos terneros se metieron a la huerta, y le piden al jardinero que los eche antes de que se coman la col.',
    sections: [
      { name: 'Canción', lines: [
        { th: 'Dandini dandini dastana', en: 'dandini, dandini, dastana (sonidos para mecer)', gloss: [['dandini, dandini', 'Dandini dandini'], ['dastana', 'dastana']] },
        { th: 'Danalar girmiş bostana', en: 'los terneros se metieron a la huerta', gloss: [['los terneros', 'Danalar'], ['se metieron', 'girmiş'], ['a la huerta', 'bostana']] },
        { th: 'Kov bostancı danayı', en: 'echa, jardinero, al ternero', gloss: [['echa', 'Kov'], ['jardinero', 'bostancı'], ['al ternero', 'danayı']] },
        { th: 'Yemesin lahanayı', en: 'para que no se coma la col', gloss: [['para que no se coma', 'Yemesin'], ['la col', 'lahanayı']] },
      ] },
    ],
    words: [
      { id: 'song-calves', en: 'terneros', th: 'Danalar' },
      { id: 'song-garden', en: 'a la huerta', th: 'Bostana' },
      { id: 'song-chase', en: '¡échalo! (a una amistad)', th: 'Kov' },
    ],
    more: [
      { id: 'song-cabbage', en: 'la col', th: 'Lahanayı' },
    ],
  },
  {
    id: 'uskudar',
    title: 'Üsküdar’a gider iken',
    titleEn: 'Camino a Üsküdar',
    artist: 'Canción popular de Estambul · tradicional',
    source: '',
    video: '',
    about: 'Una canción antigua de Estambul que se canta en Turquía y en todos los Balcanes: camino a Üsküdar, en la orilla asiática, empezó a llover, y el abrigo largo del escribano se enlodó. Su turco tiene ciento cincuenta años: kâtip, un escribano, y setre, una levita, son palabras de entonces.',
    sections: [
      { name: 'Estrofa', lines: [
        { th: 'Üsküdar’a gider iken aldı da bir yağmur', en: 'camino a Üsküdar empezó a llover', gloss: [['camino', 'gider iken'], ['a Üsküdar', 'Üsküdar’a'], ['empezó', 'aldı da'], ['a llover', 'bir yağmur']] },
        { th: 'Kâtibimin setresi uzun, eteği çamur', en: 'de mi escribano el abrigo es largo, su orilla está enlodada', gloss: [['de mi escribano', 'Kâtibimin'], ['el abrigo', 'setresi'], ['es largo', 'uzun'], ['su orilla', 'eteği'], ['está enlodada', 'çamur']] },
        { th: 'Kâtip uykudan uyanmış, gözleri mahmur', en: 'el escribano despertó del sueño, sus ojos están adormilados', gloss: [['el escribano', 'Kâtip'], ['despertó', 'uyanmış'], ['del sueño', 'uykudan'], ['sus ojos', 'gözleri'], ['están adormilados', 'mahmur']] },
        { th: 'Kâtip benim, ben kâtibin, el ne karışır', en: 'el escribano es mío, yo soy del escribano: ¿qué les importa a los extraños?', gloss: [['el escribano', 'Kâtip'], ['es mío', 'benim'], ['yo', 'ben'], ['soy del escribano', 'kâtibin'], ['qué les importa', 'ne karışır'], ['a los extraños', 'el']] },
      ] },
    ],
    words: [
      { id: 'song-on-the-way', en: 'mientras va', th: 'Gider iken' },
      { id: 'song-clerk', en: 'un escribano, un secretario (palabra antigua)', th: 'Kâtip' },
      { id: 'song-mud', en: 'lodo', th: 'Çamur' },
    ],
    more: [
      { id: 'song-woke', en: 'despertó', th: 'Uyanmış' },
      { id: 'song-sleepy', en: 'adormilado, con los ojos pesados', th: 'Mahmur' },
    ],
  },
  {
    id: 'istiklal',
    title: 'İstiklal Marşı',
    titleEn: 'La marcha de la independencia',
    artist: 'El himno nacional de Turquía · Mehmet Akif Ersoy, 1921',
    source: '',
    video: '',
    about: 'El himno nacional de Turquía, escrito en 1921 durante la guerra de independencia. En las escuelas se canta esta primera estrofa cada lunes por la mañana: no temas, la bandera roja no se apagará. Sus palabras son más antiguas y solemnes que las de todos los días.',
    sections: [
      { name: 'Primera estrofa', lines: [
        { th: 'Korkma, sönmez bu şafaklarda yüzen al sancak', en: 'no temas: no se apagará la bandera roja que ondea en estos amaneceres', gloss: [['no temas', 'Korkma'], ['no se apagará', 'sönmez'], ['que ondea', 'yüzen'], ['en estos amaneceres', 'bu şafaklarda'], ['la bandera roja', 'al sancak']] },
        { th: 'Sönmeden yurdumun üstünde tüten en son ocak', en: 'antes de que se apague el último hogar que arde en mi patria', gloss: [['antes de que se apague', 'Sönmeden'], ['el último', 'en son'], ['hogar', 'ocak'], ['que arde', 'tüten'], ['en mi patria', 'yurdumun üstünde']] },
        { th: 'O benim milletimin yıldızıdır, parlayacak', en: 'ella es la estrella de mi nación, y brillará', gloss: [['ella', 'O'], ['es la estrella', 'yıldızıdır'], ['de mi nación', 'benim milletimin'], ['brillará', 'parlayacak']] },
        { th: 'O benimdir, o benim milletimindir ancak', en: 'ella es mía, ella es solo de mi nación', gloss: [['ella', 'O'], ['es mía', 'benimdir'], ['ella', 'o'], ['es', 'milletimindir'], ['de mi nación', 'benim'], ['solo', 'ancak']] },
      ] },
    ],
    words: [
      { id: 'song-dont-fear', en: 'no tengas miedo (a una amistad)', th: 'Korkma' },
      { id: 'song-flag', en: 'la bandera roja (palabra antigua y solemne)', th: 'Al sancak' },
      { id: 'song-nation', en: 'de mi nación', th: 'Milletimin' },
    ],
    more: [
      { id: 'song-star', en: 'es la estrella', th: 'Yıldızıdır' },
      { id: 'song-will-shine', en: 'brillará', th: 'Parlayacak' },
    ],
  },
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Las palabras de cada canción forman una unidad de Palabras, con repaso espaciado como todo lo demás.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Canción · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
