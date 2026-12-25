// Los sonidos y la ortografía del turco, para la pestaña Sonidos. El turco usa nuestro alfabeto, con seis
// letras propias (ç ğ ı ö ş ü) y unas pocas que suenan distinto que en español: c es dj, j es zh. Cada letra
// tiene un solo sonido, siempre. Las vocales van en parejas y en cuartetos (la armonía de las vocales): las
// terminaciones cambian su vocal para combinar con la palabra.
//
//   th      – cómo se escribe (grande en la pantalla)
//   name    – una palabra clave que lo lleva, dicha por la voz turca
//   rom     – la palabra clave en la guía (de app/lang.js)
//   kind    – 'vowel', 'cons', 'harmony' o 'spell'
//   sound   – el sonido en la guía, corto: grande en la tarjeta
//   say     – lo que dice el narrador sobre el sonido, comparado con el español
//   example – una frase que lo lleva {th, en}
//   spell   – las letras que lo escriben, para iluminarlas en el ejemplo
// Un hablante nativo debe revisar cada ejemplo (docs/REVIEW.md).

(() => {
  const S = (key, kind, th, name, sound, say, example, spell) => ({ id: 'L:' + key, th, name, kind, sound, say, example, spell: spell || [window.LANG.lower(th)] });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sonidos 1 · Vocales',
        items: [
          S('a', 'sonido', 'a', 'ana', 'a', 'La a es como la nuestra, corta y clara. Las vocales turcas no cambian de principio a fin', ex('Araba nerede?', '¿Dónde está el coche?'), ['a']),
          S('e', 'sonido', 'e', 'ev', 'e', 'La e es como la nuestra, a veces un poco más abierta: anne, mamá, es an-NE', ex('Evet, evde.', 'Sí, en casa.'), ['e']),
          S('i', 'sonido', 'i', 'iki', 'i', 'La i con punto es nuestra i. En mayúscula también lleva su punto: İ', ex('İki çay.', 'Dos tés.'), ['i']),
          S('o', 'sonido', 'o', 'on', 'o', 'La o es como la nuestra, con los labios redondos', ex('Oda çok güzel.', 'La habitación está muy bonita.'), ['o']),
          S('u', 'sonido', 'u', 'su', 'u', 'La u es como la nuestra, corta', ex('Su, lütfen.', 'Agua, por favor.'), ['u']),
        ],
      },
      {
        key: 'new-vowels', title: 'Sonidos 2 · Tres vocales nuevas',
        items: [
          S('i-dotless', 'sonido', 'ı', 'kız', 'ı', 'La i sin punto no existe en español: di i, y sin mover los labios jala la lengua hacia atrás. Queda entre la i y la u, sin redondear la boca. Su mayúscula tampoco lleva punto: I', ex('Kızım burada.', 'Mi hija está aquí.'), ['ı']),
          S('o-umlaut', 'sonido', 'ö', 'göz', 'ö', 'Di e, y sin mover la lengua redondea los labios como para decir o. Es la ö del alemán y la eu del francés', ex('Görüşürüz!', '¡Nos vemos!'), ['ö']),
          S('u-umlaut', 'sonido', 'ü', 'gün', 'ü', 'Di i, y sin mover la lengua redondea los labios como para decir u. Es la u del francés', ex('Bugün güzel bir gün.', 'Hoy es un día bonito.'), ['ü']),
        ],
      },
      {
        key: 'letters', title: 'Sonidos 3 · Letras que suenan distinto',
        items: [
          S('c', 'sonido', 'c', 'cami', 'dj', 'La c es siempre dj, como la y de yo dicha con fuerza, o la j de jeans: cami, una mezquita, es dja-Mİ. Nunca es k ni s', ex('Cuma camiye gidiyor.', 'El viernes va a la mezquita.'), ['c']),
          S('c-cedilla', 'sonido', 'ç', 'çay', 'ch', 'La ç, con rabito, es nuestra ch: çay, té, es chay', ex('Bir çay, lütfen.', 'Un té, por favor.'), ['ç']),
          S('s-cedilla', 'sonido', 'ş', 'şeker', 'sh', 'La ş, con rabito, es sh, el sonido de pedir silencio: şeker, azúcar', ex('Şekerli, lütfen.', 'Con azúcar, por favor.'), ['ş']),
          S('j', 'sonido', 'j', 'mesaj', 'zh', 'La j es zh, una sh con zumbido, como la y de Buenos Aires hace unos años. Solo está en palabras del francés: mesaj, un mensaje; bagaj, equipaje', ex('Bagaj nerede?', '¿Dónde está el equipaje?'), ['j']),
          S('soft-g', 'sonido', 'ğ', 'dağ', '—', 'La ğ, la g suave, nunca se dice como g. Después de a, ı, o, u solo alarga la vocal de antes: dağ, una montaña, es daa. Entre e, i, ö, ü es una y ligera: değil, no es, es de-YİL', ex('Soğuk değil.', 'No hace frío.'), ['ğ']),
          S('r', 'sonido', 'r', 'bir', 'r', 'La r es la de pero, nunca la de perro, ni siquiera al principio. Al final de la palabra es suave, casi un soplo: bir, uno', ex('Bir, iki, üç.', 'Uno, dos, tres.'), ['r']),
          S('h', 'sonido', 'h', 'hava', 'h', 'La h siempre se dice, como un soplo, más suave que nuestra jota, también en medio y al final: kahve, café, es kah-VE', ex('Hava sıcak.', 'Hace calor.'), ['h']),
        ],
      },
      {
        key: 'harmony', title: 'Sonidos 4 · La armonía de las vocales',
        items: [
          S('ler-lar', 'sonido', '-ler, -lar', 'evler', 'ler, lar', 'Las terminaciones cambian su vocal para combinar con la palabra. El plural es -ler después de e, i, ö, ü, y -lar después de a, ı, o, u: evler, casas; kitaplar, libros', ex('Evler ve arabalar.', 'Casas y coches.'), ['ler', 'lar']),
          S('de-da', 'sonido', '-de, -da', 'evde', 'de, da', 'En: -de después de e, i, ö, ü, y -da después de a, ı, o, u. Evde, en casa; okulda, en la escuela. Después de un sonido duro como k o ş, es -te, -ta: işte, en el trabajo', ex('Annem evde, babam işte.', 'Mi mamá está en casa, mi papá en el trabajo.'), ['de', 'da', 'te']),
          S('mi-mu', 'sonido', 'mı, mi, mu, mü', 'mi', 'mı, mi, mu, mü', 'La palabrita que pregunta tiene cuatro vocales: mı después de a o ı, mi después de e o i, mu después de o o u, mü después de ö o ü. Su var mı? Güzel mi? Yok mu? Bugün mü?', ex('Güzel mi?', '¿Es bonito?'), ['mi']),
          S('im-um', 'sonido', '-im, -ım, -um, -üm', 'adım', 'im, ım, um, üm', 'Mi tiene las mismas cuatro: adım, mi nombre; evim, mi casa; okulum, mi escuela; gözüm, mi ojo', ex('Benim adım Elif.', 'Me llamo Elif.'), ['ım']),
        ],
      },
      {
        key: 'spelling', title: 'Sonidos 5 · Ortografía y acento',
        items: [
          S('dot-i', 'ortografía', 'İ, I', 'İstanbul', 'i, ı', 'Son dos letras distintas: la i con punto y la ı sin punto. Las mayúsculas guardan la diferencia: İstanbul empieza con i; Işık, luz, con ı', ex('İstanbul’da yaşıyorum.', 'Vivo en Estambul.'), ['i']),
          S('apostrophe', 'ortografía', '’', 'İstanbul’da', 'is-TAN-bul-da', 'Después de un nombre propio, la terminación va tras un apóstrofo: İstanbul’da, en Estambul; Ahmet’in, de Ahmet. El nombre guarda su propio acento', ex('Ahmet’in evi.', 'La casa de Ahmet.'), ['’']),
          S('k-g', 'ortografía', 'k → ğ', 'çocuğum', 'cho-dju-UM', 'Una k al final de la palabra se vuelve ğ antes de una vocal: çocuk, un niño; çocuğum, mi hijo. Y la p se vuelve b: kitap, pero kitabı', ex('İki çocuğum var.', 'Tengo dos hijos.'), ['ğ']),
          S('stress', 'ortografía', 'Teşekkürler', 'teşekkürler', 'te-shek-kür-LER', 'El acento: casi todas las palabras turcas lo llevan en la última sílaba, y se mueve al agregar terminaciones: ev-LER, ev-ler-DE. Los lugares, muchas palabritas y algunas terminaciones son las excepciones: İs-TAN-bul, MER-ha-ba', ex('Teşekkürler, görüşürüz!', '¡Gracias, nos vemos!'), ['ler']),
        ],
      },
    ],
  };

  // La guía de pronunciación sale de app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = window.LANG.romanize(it.name);
    it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
