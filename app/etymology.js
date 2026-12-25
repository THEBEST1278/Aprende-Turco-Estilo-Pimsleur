// De dónde vienen las palabras: se ve al tocar una palabra en el texto que se ilumina (subrayado punteado).
// El turco arma palabras poniendo terminaciones a una raíz, una tras otra, y la raíz nunca cambia: göz, un
// ojo; gözlük, lentes (cosa del ojo). Muchas palabras diarias vienen también del árabe, el persa, el italiano
// y el griego.
//   en:    lo que quiere decir la palabra entera
//   parts: sus piezas: [turco, guía, lo que quiere decir la pieza sola]   (guía null: la hace app/lang.js)
//   note:  opcional; la historia detrás, u otras palabras hechas igual
// Las claves son las palabras como salen en el curso, en minúscula. Son las historias que cuentan los maestros
// de turco; de algunas, los expertos conocen una más antigua y complicada. Un hablante nativo debe revisar
// cada entrada (docs/REVIEW.md).
window.ETYMOLOGY = {
  'kahvaltı': { en: 'desayuno', parts: [['kahve', null, 'café'], ['altı', null, 'debajo']], note: 'Debajo del café: lo que comes antes del café, para no tomarlo con el estómago vacío.' },
  'günaydın': { en: 'buenos días', parts: [['gün', null, 'día, sol'], ['aydın', null, 'claro, luminoso']], note: 'El día está claro. El mismo aydın de aydınlık, claridad.' },
  'merhaba': { en: 'hola', parts: [['marhaban', 'MAR-ha-ban', 'árabe: bienvenido, con espacio y comodidad']], note: 'Del árabe para dar la bienvenida: llegaste a donde hay lugar para ti.' },
  'teşekkür': { en: 'gracias', parts: [['tashakkur', 'ta-SHAK-koor', 'árabe: dar las gracias']], note: 'Teşekkür ederim: hago gracias. Sağ ol, la expresión turca de origen, quiere decir que estés sano.' },
  'kahve': { en: 'café', parts: [['qahwa', 'KAH-wa', 'árabe: café']], note: 'Del turco pasó al italiano caffè, y de ahí a nuestro café.' },
  'kardeşim': { en: 'mi hermano, mi hermana', parts: [['karın', null, 'vientre'], ['-daş', null, 'que comparte']], note: 'Kardeş: quien compartió el mismo vientre. Arkadaş, un amigo, es quien comparte tu espalda: arka, la espalda.' },
  'arkadaşım': { en: 'mi amigo, mi amiga', parts: [['arka', null, 'la espalda'], ['-daş', null, 'que comparte'], ['-ım', null, 'mi']], note: 'Un amigo: quien te cuida la espalda.' },
  'pazartesi': { en: 'lunes', parts: [['pazar', null, 'domingo, día de mercado'], ['ertesi', null, 'el día después']], note: 'El día después del domingo. Cumartesi, sábado, es el día después de cuma, viernes.' },
  'cumartesi': { en: 'sábado', parts: [['cuma', null, 'viernes'], ['ertesi', null, 'el día después']] },
  'cuma': { en: 'viernes', parts: [['jumu‘a', 'DJU-mu-a', 'árabe: la reunión']], note: 'El día en que la gente se reúne para la oración del viernes.' },
  'çarşamba': { en: 'miércoles', parts: [['chahar', 'cha-HAR', 'persa: cuatro'], ['shanbe', 'SHAN-be', 'persa: día de la semana']], note: 'El cuarto día, contando desde el sábado. Perşembe, jueves, es el quinto.' },
  'perşembe': { en: 'jueves', parts: [['panj', 'pandj', 'persa: cinco'], ['shanbe', 'SHAN-be', 'persa: día de la semana']] },
  'eczane': { en: 'una farmacia', parts: [['ecza', null, 'medicinas (árabe)'], ['hane', null, 'una casa (persa)']], note: 'La casa de las medicinas. Hastane, un hospital, es la casa de los enfermos; postane, la casa del correo.' },
  'hastane': { en: 'un hospital', parts: [['hasta', null, 'enfermo, paciente'], ['hane', null, 'una casa (persa)']] },
  'postane': { en: 'una oficina de correos', parts: [['posta', null, 'el correo'], ['hane', null, 'una casa (persa)']] },
  'öğretmen': { en: 'un maestro, una maestra', parts: [['öğret-', null, 'enseñar'], ['-men', null, 'quien lo hace']], note: 'Öğren- es aprender; con una -t se vuelve enseñar (hacer aprender). Öğrenci, estudiante, es quien aprende.' },
  'öğrenciyim': { en: 'soy estudiante', parts: [['öğren-', null, 'aprender'], ['-ci', null, 'quien lo hace'], ['-yim', null, 'soy']] },
  'dolmuş': { en: 'un minibús compartido', parts: [['dol-', null, 'llenarse'], ['-muş', null, 'ya se (ha)']], note: 'Literalmente: ya se llenó. Sale cuando todos los asientos están ocupados.' },
  'bankamatik': { en: 'un cajero automático', parts: [['banka', null, 'un banco'], ['otomatik', null, 'automático']], note: 'Banco y automático, pegados.' },
  'görüşürüz': { en: 'nos vemos', parts: [['gör-', null, 'ver'], ['-üş', null, 'uno al otro'], ['-ür', null, '(futuro, costumbre)'], ['-üz', null, 'nosotros']], note: 'Nos veremos el uno al otro: cuatro piezas, una sola palabra.' },
  'tavla': { en: 'backgammon', parts: [['tavola', 'TA-vo-la', 'italiano: una tabla, una mesa']], note: 'Del italiano de los mercaderes de Venecia y Génova, como vapur, un barco de vapor, y banyo, un baño.' },
  'vapur': { en: 'un ferry', parts: [['vapore', 'va-PO-re', 'italiano: vapor']], note: 'Un vapor: los primeros ferris del Bósforo andaban con vapor.' },
  'kilise': { en: 'una iglesia', parts: [['ekklesia', 'ek-kle-SI-a', 'griego: una asamblea']], note: 'La misma palabra griega de la que viene nuestra iglesia.' },
  'boğaz': { en: 'una garganta; el Bósforo', parts: [['boğaz', null, 'una garganta']], note: 'El mar angosto que cruza Estambul es la garganta. Boğazım ağrıyor: me duele la garganta.' },
  'kayboldum': { en: 'me perdí', parts: [['kayıp', null, 'perdido'], ['ol-', null, 'volverse'], ['-dum', null, 'yo (pasado)']], note: 'Me volví perdido.' },
};

// Familias de palabras que comparten una raíz o una terminación: si la sabes, adivinas la palabra.
window.ROOTS = [
  { root: '-cı, -ci', en: 'quien lo hace o lo vende', note: 'La vocal sigue a la palabra: -cı, -ci, -cu, -cü, y -çı después de un sonido duro.', words: [['simitçi', null, 'quien vende simit'], ['kahveci', null, 'quien prepara café; un café'], ['işçi', null, 'un obrero, una obrera'], ['bostancı', null, 'un jardinero']] },
  { root: '-lı, -li', en: 'con; de (un lugar)', words: [['şekerli', null, 'con azúcar, dulce'], ['güneşli', null, 'soleado: con sol'], ['lezzetli', null, 'delicioso: con sabor'], ['Meksikalı', null, 'un mexicano, una mexicana: de México']] },
  { root: '-sız, -siz', en: 'sin', words: [['şekersiz', null, 'sin azúcar'], ['susuz', null, 'sin agua'], ['parasız', null, 'sin dinero; gratis'], ['işsiz', null, 'sin trabajo, desempleado']] },
  { root: '-lık, -lik', en: 'una cosa para eso; el estado de serlo', words: [['gözlük', null, 'lentes: cosa del ojo'], ['tuzluk', null, 'un salero'], ['güzellik', null, 'belleza'], ['yanlışlık', null, 'un error: lo equivocado']] },
  { root: 'gör', en: 'ver', words: [['görmek', null, 'ver'], ['görüşürüz', null, 'nos vemos: nos veremos'], ['görüşmek', null, 'verse, hablar'], ['görünüş', null, 'un aspecto, una apariencia']] },
  { root: 'bil', en: 'saber', words: [['bilmek', null, 'saber'], ['bilmiyorum', null, 'no sé'], ['bilgi', null, 'conocimiento, información'], ['bilgisayar', null, 'una computadora: contador de conocimiento']] },
  { root: 'öğren, öğret', en: 'aprender, enseñar', words: [['öğrenmek', null, 'aprender'], ['öğretmek', null, 'enseñar'], ['öğrenci', null, 'estudiante'], ['öğretmen', null, 'un maestro, una maestra']] },
  { root: 'iş', en: 'trabajo', words: [['iş', null, 'trabajo, un empleo'], ['işçi', null, 'un obrero, una obrera'], ['işsiz', null, 'desempleado'], ['iş yeri', null, 'un lugar de trabajo']] },
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
