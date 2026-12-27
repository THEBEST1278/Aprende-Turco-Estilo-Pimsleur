// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [turco, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Letreros en la calle", kind: "Letreros", lines: [
    ["açık", null, "Abierto"],
    ["bugün kapalı", null, "Cerrado hoy"],
    ["çıkış", null, "Salida"],
    ["tuvalet", null, "Baño"],
    ["eczane", null, "Farmacia"],
  ], questions: [
    ["¿Qué letrero indica por dónde salir?", 2, 0, 4],
    ["Te duele la cabeza. ¿Qué letrero buscas?", 4, 3, 2],
    ["¿Cuál te dice que vuelvas mañana?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Elif se presenta", kind: "Una presentación", lines: [
    ["merhaba! benim adım Elif.", null, "¡Hola! Me llamo Elif."],
    ["İstanbul’da yaşıyorum.", null, "Vivo en Estambul."],
    ["otuz yaşındayım ve öğretmenim.", null, "Tengo treinta años y soy maestra."],
    ["evliyim ve iki çocuğum var.", null, "Estoy casada y tengo dos hijos."],
    ["müziği severim.", null, "Me gusta la música."],
  ], questions: [
    ["¿Cuántos años tiene Elif?", "Treinta", "Veinte", "Cincuenta"],
    ["¿En qué trabaja?", "Es maestra", "Es doctora", "Es estudiante"],
    ["¿Cuántos hijos tiene?", "Dos", "Uno", "Tres"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Un amigo que llega tarde", kind: "Un mensaje", lines: [
    ["merhaba! özür dilerim, geç kaldım.", null, "¡Hola! Perdón, voy tarde."],
    ["çok yağmur yağıyor.", null, "Está lloviendo mucho."],
    ["otobüsteyim.", null, "Estoy en el autobús."],
    ["on dakika sonra kafedeyim.", null, "Llego al café en diez minutos."],
    ["çok acıktım! görüşürüz!", null, "¡Tengo mucha hambre! ¡Nos vemos pronto!"],
  ], questions: [
    ["¿Qué tiempo hace?", "Está lloviendo", "Hace sol", "Está nevando"],
    ["¿Cómo viene tu amigo?", "En autobús", "En tren", "A pie"],
    ["¿Dónde se van a ver?", "En el café", "En la estación", "En el hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "La lista de compras", kind: "Una nota", lines: [
    ["lütfen pazara git.", null, "Por favor, ve al mercado."],
    ["ekmek, süt ve yumurta lazım.", null, "Necesitamos pan, leche y huevos."],
    ["bir kilo da domates.", null, "Y un kilo de tomates."],
    ["balık alma, çok pahalı.", null, "No compres pescado: es demasiado caro."],
    ["teşekkürler! akşam görüşürüz.", null, "¡Gracias! Nos vemos esta noche."],
  ], questions: [
    ["¿Cuántos tomates tienes que comprar?", "Un kilo", "Medio kilo", "Dos kilos"],
    ["¿Qué no debes comprar?", "Pescado", "Huevos", "Pan"],
    ["¿Cuándo se van a ver?", "Esta noche", "Mañana", "El domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Un mensaje desde Esmirna", kind: "Un mensaje", lines: [
    ["merhaba! şimdi İzmir’deyim.", null, "¡Hola! Ahora estoy en Esmirna."],
    ["buraya ilk defa geliyorum, çok güzel.", null, "Es mi primera vez aquí, y es muy bonito."],
    ["dün müzeye gittim.", null, "Ayer fui al museo."],
    ["yemekler çok lezzetli ve ucuz.", null, "La comida es muy buena y es barata."],
    ["yarın yağmur yağacak, o yüzden otelde kalacağım.", null, "Mañana va a llover, así que me quedo en el hotel."],
    ["seni özledim!", null, "¡Te extraño!"],
  ], questions: [
    ["¿Qué hizo ayer tu amiga?", "Fue al museo", "Fue al mercado", "Fue a la playa"],
    ["¿Cómo es la comida?", "Buena y barata", "Buena pero cara", "No muy buena"],
    ["¿Por qué se queda mañana en el hotel?", "Va a llover", "Va a hacer mucho calor", "El museo está cerrado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Un mensaje de la abuela", kind: "Un mensaje", lines: [
    ["merhaba canım! bugün nasılsın?", null, "¡Hola, mi amor! ¿Cómo estás hoy?"],
    ["annen ateşin var diyor.", null, "Tu mamá dice que tienes fiebre."],
    ["çay iç ve çok uyu.", null, "Toma té y duerme mucho."],
    ["yarın işe gitme.", null, "No vayas al trabajo mañana."],
    ["senin için dua ediyorum.", null, "Estoy orando por ti."],
    ["geçmiş olsun! Allah’a emanet ol!", null, "Que te mejores pronto. ¡Dios te bendiga!"],
  ], questions: [
    ["¿Qué dice mamá?", "Que tienes fiebre", "Que te duele la cabeza", "Que llegas tarde"],
    ["¿Qué debes tomar?", "Té", "Café", "Leche"],
    ["¿Qué no debes hacer mañana?", "Ir al trabajo", "Dormir mucho", "Tomar té"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "La billetera perdida", kind: "Un cuento", lines: [
    ["bir gün Zeynep pazara gitti.", null, "Un día, Zeynep fue al mercado."],
    ["birden \"cüzdanım nerede?\" dedi.", null, "De repente dijo: «¿Dónde está mi billetera?»."],
    ["çok endişeliydi.", null, "Estaba muy preocupada."],
    ["bir adam \"bu sizin cüzdanınız mı?\" dedi.", null, "Un hombre dijo: «¿Esta es tu billetera?»."],
    ["\"evet! teşekkürler!\" dedi Zeynep.", null, "«¡Sí! ¡Gracias!», dijo Zeynep."],
    ["sonunda mutluydu. \"Allah’a şükür!\"", null, "Al final estaba feliz. «¡Gracias a Dios!»."],
  ], questions: [
    ["¿Adónde fue Zeynep?", "Al mercado", "Al banco", "Al hotel"],
    ["¿Qué le faltaba?", "La billetera", "El teléfono", "La llave"],
    ["¿Quién la tenía?", "Un hombre", "Una amiga", "Su esposo"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
