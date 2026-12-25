// El acento y los sonidos difíciles del turco, para Sonidos › Acento, Escuchar › Oye el acento y Escuchar ›
// Sonidos difíciles.
//
// Casi todas las palabras turcas llevan el acento en la última sílaba, y al agregar terminaciones se mueve a
// la nueva última: EV, ev-LER, ev-ler-DE. Las excepciones son de tres tipos: lugares y muchas palabritas
// (is-TAN-bul, MER-ha-ba, NE-re-de); terminaciones que nunca llevan acento, así que cae justo antes
// (GEL-me, no vengas; ge-Lİ-yor, está viniendo); y un nombre con una terminación tras un apóstrofo, que
// guarda su propio acento. El acento turco es más ligero que el español. La guía lo muestra en mayúsculas.
//
//   check(palabra)     el acento de una palabra: sus sílabas, cuál es la fuerte, y cómo suena
//   CHART              palabras de dos, tres y cuatro sílabas, según la sílaba fuerte
//   CONTRASTS          palabras cuyo acento se mueve (o no) al crecer
//   CHANGES            sonidos que no se dicen como uno creería, con ejemplos
//   SOUNDS, KINDS      pares de palabras a un sonido de distancia
//
// Un hablante nativo debe revisar cada palabra (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  // Los patrones son la sílaba fuerte, contada desde el principio. El ejercicio pregunta qué sílaba
  // de la palabra es (BY_SYLLABLE): un botón por sílaba.
  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'primera', 2: 'segunda', 3: 'tercera', 4: 'cuarta', 5: 'quinta', 6: 'sexta' };
  const LABEL = { 1: 'Acento en la 1.ª', 2: 'Acento en la 2.ª', 3: 'Acento en la 3.ª', 4: 'Acento en la 4.ª' };
  const SHORT = { 1: '1.ª', 2: '2.ª', 3: '3.ª', 4: '4.ª' };
  const TONE_NAMES = { 1: 'de primera sílaba', 2: 'de segunda sílaba', 3: 'de tercera sílaba', 4: 'de cuarta sílaba' };
  const TONE_HOW = { 1: 'la primera sílaba es la fuerte', 2: 'la segunda sílaba es la fuerte', 3: 'la tercera sílaba es la fuerte', 4: 'la cuarta sílaba es la fuerte' };
  // Un dibujito para cada una: una línea con un pico en la sílaba fuerte.
  const peak = x => `M2 13 L${x - 3} 13 L${x} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(5), 2: peak(10), 3: peak(15), 4: peak(19) };

  // El acento de una palabra. Null si no es una sola palabra.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || /[^A-Za-zÇçĞğİıÖöŞşÜüÂâÎîÛû'’]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    let k = parts.findIndex(s => s.stressed);
    if (k < 0) k = n - 1;
    const syls = parts.map((s, i) => ({ ch: s.ch || s.text, text: s.text, tone: i === k ? 'hi' : 'lo', stressed: i === k, drop: false }));
    const tone = String(k + 1);
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const regular = n < 2 || k === n - 1;
    a.why = n < 2
      ? 'Una sola sílaba: no hay nada que escoger, esa es la fuerte.'
      : `${n} sílabas (${syls.map(s => s.ch).join('·')}): el acento va en la ${ORD[k + 1]}, ${syls[k].ch}. ` +
        (regular ? 'La última, como en casi todas las palabras turcas.' : 'No es la última: es un lugar, una palabrita, o una terminación que nunca lleva acento.') +
        ` Se dice ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 sílabas', '3 sílabas', '4 sílabas'],
    cols: [
      { key: '1', label: '1.ª', sub: 'acento en la primera' },
      { key: '2', label: '2.ª', sub: 'acento en la segunda' },
      { key: '3', label: '3.ª', sub: 'acento en la tercera' },
      { key: '4', label: '4.ª', sub: 'acento en la cuarta' },
    ],
    rows: {
      '2 sílabas': { 1: [W('şimdi', null, 'ahora'), W('lütfen', null, 'por favor')], 2: [W('kitap', null, 'un libro'), W('güzel', null, 'bonito')], 3: [], 4: [] },
      '3 sílabas': { 1: [W('merhaba', null, 'hola'), W('nerede', null, '¿dónde?')], 2: [W('İstanbul', null, 'Estambul'), W('geliyor', null, 'está viniendo')], 3: [W('kitaplar', null, 'libros'), W('arkadaş', null, 'un amigo, una amiga')], 4: [] },
      '4 sílabas': { 1: [W('nasılsınız', null, '¿cómo está?')], 2: [W('geliyorum', null, 'ya voy'), W('Amerika', null, 'América')], 3: [W('Kapadokya', null, 'Capadocia')], 4: [W('teşekkürler', null, 'gracias'), W('kitaplarda', null, 'en los libros')] },
    },
  };

  // Palabras cuyo acento se mueve al crecer, o se queda. El ejercicio pone una y pregunta cuál.
  const CONTRASTS = [
    { key: 'ev', title: 'ev, evler, evlerde', note: 'Una casa, casas, en las casas: EV, ev-LER, ev-ler-DE. Cada terminación nueva se lleva el acento.', words: [W('ev', null, 'una casa'), W('evler', null, 'casas'), W('evlerde', null, 'en las casas')] },
    { key: 'gelmiyor', title: 'geliyor, gelmiyor', note: 'Está viniendo: gue-Lİ-yor. No está viniendo: GUEL-mi-yor. El no, -me o -mi, nunca lleva acento, y lo jala a la sílaba de antes.', words: [W('geliyor', null, 'está viniendo'), W('gelmiyor', null, 'no está viniendo')] },
    { key: 'ankara', title: 'Ankara, Ankaralı', note: 'La ciudad: AN-ka-ra, con el acento al principio como casi todos los lugares. Alguien de Ankara: an-ka-ra-LI, ya una palabra común, con el acento al final.', words: [W('Ankara', null, 'Ankara'), W('Ankaralı', null, 'alguien de Ankara')] },
    { key: 'nerede', title: 'nerede, neredesin', note: 'Dónde: NE-re-de. Dónde estás: NE-re-de-sin. La terminación de tú estás, -sin, nunca lleva acento.', words: [W('nerede', null, '¿dónde?'), W('neredesin', null, '¿dónde estás?')] },
    { key: 'istanbul', title: 'İstanbul, İstanbul’da', note: 'is-TAN-bul, e is-TAN-bul-da, en Estambul: la terminación después del apóstrofo no se lleva el acento.', words: [W('İstanbul', null, 'Estambul'), W('İstanbul’da', null, 'en Estambul')] },
    { key: 'geliyor', title: 'geliyor, geliyorum', note: 'Está viniendo: gue-Lİ-yor. Ya voy: gue-Lİ-yo-rum. La terminación -yor deja el acento justo antes.', words: [W('geliyor', null, 'está viniendo'), W('geliyorum', null, 'ya voy')] },
    { key: 'yorgun', title: 'yorgun, yorgunum', note: 'Cansado: yor-GUN. Estoy cansado: yor-GU-num. El estoy, -um, nunca lleva acento.', words: [W('yorgun', null, 'cansado, cansada'), W('yorgunum', null, 'estoy cansado, estoy cansada')] },
  ];

  // Sonidos que un principiante diría mal. Salen en la página Acento, una tarjeta cada uno.
  const CHANGES = [
    { key: 'last', title: 'La última sílaba', note: 'Casi todas las palabras turcas llevan ahí el acento: ki-TAP, gü-ZEL, te-şek-kür-LER. Al agregar terminaciones, el acento se mueve al nuevo final.',
      words: [W('kitap', null, 'un libro'), W('kitaplar', null, 'libros'), W('güzel', null, 'bonito'), W('teşekkürler', null, 'gracias')] },
    { key: 'places', title: 'Lugares y palabritas', note: 'Los nombres de lugares, y muchas palabritas como ahora, dónde y pero, llevan el acento cerca del principio: AN-ka-ra, is-TAN-bul, ŞİM-di, NE-re-de, A-ma.',
      words: [W('Ankara', null, 'Ankara'), W('İstanbul', null, 'Estambul'), W('şimdi', null, 'ahora'), W('nerede', null, '¿dónde?')] },
    { key: 'not', title: 'El no de los verbos', note: 'El no, -me o -ma, nunca lleva acento, y el acento cae justo antes: an-LA-ma-dım, no entendí; GEL-mi-yor, no está viniendo.',
      words: [W('anlamadım', null, 'no entendí'), W('bilmiyorum', null, 'no sé'), W('gitmedim', null, 'no fui'), W('olmaz', null, 'no se puede')] },
    { key: 'mi', title: 'La palabrita mi', note: 'Mi, mı, mu y mü se escriben aparte, pero se dicen pegadas a la palabra de antes, y el acento cae en esa palabra: gü-ZEL mi? ¿es bonito?',
      words: [W('Güzel mi?', null, '¿es bonito?'), W('Var mı?', null, '¿hay?'), W('Doğru mu?', null, '¿es verdad?')] },
    { key: 'soft-g', title: 'La ğ no se dice', note: 'La g suave solo alarga la vocal de antes: dağ es daa, soğuk so-UK, yağmur yaa-MUR. Entre e, i, ö, ü es una y ligera: değil, de-YİL.',
      words: [W('dağ', null, 'una montaña'), W('soğuk', null, 'frío'), W('yağmur', null, 'lluvia'), W('değil', null, 'no es')] },
    { key: 'c', title: 'La c es dj', note: 'Siempre, como la y de yo dicha con fuerza: cami, una mezquita, es dja-Mİ; cuma, viernes, DJU-ma; ceket, una chamarra, dje-KET. El sonido de la ch se escribe ç.',
      words: [W('cami', null, 'una mezquita'), W('cuma', null, 'viernes'), W('çocuk', null, 'un niño, una niña'), W('gece', null, 'noche')] },
    { key: 'double', title: 'Las letras dobles se sostienen', note: 'Dos letras iguales se dicen más largas: anne, mamá, es an-NE, sosteniendo la n; elli, cincuenta, el-Lİ. Compárala con ana, madre (palabra antigua), con una sola n.',
      words: [W('anne', null, 'una madre, mamá'), W('elli', null, 'cincuenta'), W('teşekkür', null, 'un agradecimiento'), W('ana', null, 'madre (antiguo); principal')] },
  ];

  // Pares a un sonido de distancia, para Escuchar › Sonidos difíciles.
  const SOUNDS = [
    { key: 'kir', kind: 'ii', title: 'kır o kir', words: [W('kır', null, 'el campo'), W('kir', null, 'mugre')] },
    { key: 'kil', kind: 'ii', title: 'kıl o kil', words: [W('kıl', null, 'un pelo'), W('kil', null, 'arcilla')] },
    { key: 'ol', kind: 'oo', title: 'ol u öl', words: [W('ol', null, '¡sé!'), W('öl', null, '¡muere!')] },
    { key: 'kor', kind: 'oo', title: 'kor o kör', words: [W('kor', null, 'una brasa'), W('kör', null, 'ciego')] },
    { key: 'uc', kind: 'uu', title: 'uç o üç', words: [W('uç', null, 'una punta; ¡vuela!'), W('üç', null, 'tres')] },
    { key: 'kul', kind: 'uu', title: 'kul o kül', words: [W('kul', null, 'un siervo'), W('kül', null, 'ceniza')] },
    { key: 'cam', kind: 'cc', title: 'cam o çam', words: [W('cam', null, 'vidrio'), W('çam', null, 'un pino')] },
    { key: 'can', kind: 'cc', title: 'can o çan', words: [W('can', null, 'vida, alma'), W('çan', null, 'una campana')] },
    { key: 'kas', kind: 'ss', title: 'kas o kaş', words: [W('kas', null, 'un músculo'), W('kaş', null, 'una ceja')] },
    { key: 'sis', kind: 'ss', title: 'sis o şiş', words: [W('sis', null, 'neblina'), W('şiş', null, 'una brocheta; hinchado')] },
    { key: 'el', kind: 'ea', title: 'el o al', words: [W('el', null, 'una mano'), W('al', null, '¡toma!')] },
    { key: 'kel', kind: 'ea', title: 'kel o kal', words: [W('kel', null, 'calvo'), W('kal', null, '¡quédate!')] },
  ];
  const KINDS = { ii: 'ı o i', oo: 'o u ö', uu: 'u o ü', cc: 'c o ç', ss: 's o ş', ea: 'e o a' };

  const api = { check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
