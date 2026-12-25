// Frases nuevas para Escuchar › Frases nuevas: cosas que el estudiante nunca ha oído, hechas solo con
// palabras que ya conoce. Un grupo por unidad, que se abre cuando se aprendieron sus palabras. Las frases
// de un grupo se parecen a propósito: las respuestas falsas de una son los significados de las otras.
//   [turco, significado]   (la guía de pronunciación sale de app/lang.js, al final de este archivo)
// node tools/check_course.js también las revisa.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['İyi akşamlar! Nasılsın?', '¡Buenas noches! ¿Cómo estás?'], ['Teşekkürler, iyiyim.', 'Gracias, estoy bien.'], ['Merhaba! Görüşürüz!', '¡Hola! ¡Nos vemos!'], ['İyi geceler, anne.', 'Buenas noches, mamá.']),
  S('getting-by', ['Türkçe bilmiyorum.', 'No sé turco.'], ['Anladın mı?', '¿Entendiste?'], ['Lütfen daha yavaş.', 'Por favor, más despacio.'], ['Bu ne, bilmiyorum.', 'No sé qué es esto.']),
  S('numbers', ['Yirmi yaşındayım.', 'Tengo veinte años.'], ['Üç ve dört, yedi.', 'Tres y cuatro, siete.'], ['Yüz bir.', 'Ciento uno.'], ['Kaç? Beş mi?', '¿Cuántos? ¿Cinco?']),
  S('money', ['Bu çok ucuz.', 'Esto es muy barato.'], ['Kartla mı, nakit mi?', '¿Con tarjeta o en efectivo?'], ['Yüz lira, lütfen.', 'Cien liras, por favor.'], ['Son fiyat elli lira.', 'El último precio son cincuenta liras.']),
  S('want-have-can', ['Zamanım var.', 'Tengo tiempo.'], ['Bunu istemiyorum.', 'No quiero este.'], ['Arabam yok.', 'No tengo coche.'], ['Su lazım mı?', '¿Hace falta agua?']),
  S('question-words', ['Bu kim?', '¿Quién es?'], ['Ne zaman geliyorsun?', '¿Cuándo vienes?'], ['Tuvalet nerede, biliyor musunuz?', '¿Sabe dónde está el baño?'], ['Nasıl? Neden?', '¿Cómo? ¿Por qué?']),
  S('cafe', ['İki çay, lütfen.', 'Dos tés, por favor.'], ['Bir kahve ve bir su.', 'Un café y un agua.'], ['Hesap ne kadar?', '¿De cuánto es la cuenta?'], ['Şekerli, lütfen.', 'Con azúcar, por favor.']),
  S('food', ['Et çok lezzetli.', 'La carne está deliciosa.'], ['Balık yemiyorum.', 'No como pescado.'], ['Kahvaltı hazır mı?', '¿Ya está listo el desayuno?'], ['Biraz su, lütfen.', 'Un poco de agua, por favor.']),
  S('market', ['Mavisi var mı?', '¿Hay uno azul?'], ['Bu taze değil.', 'Esto no está fresco.'], ['Yarım kilo, lütfen.', 'Medio kilo, por favor.'], ['Saat kaçta açık?', '¿A qué hora abre?']),
  S('directions', ['Otel nerede?', '¿Dónde está el hotel?'], ['Burası çok uzak.', 'Este lugar está muy lejos.'], ['Sola dönün, sonra düz gidin.', 'Doble a la izquierda y luego siga derecho.'], ['Müze otelin yanında.', 'El museo está al lado del hotel.']),
  S('transport', ['Bu vapur nereye gidiyor?', '¿A dónde va este ferry?'], ['İki bilet, lütfen.', 'Dos boletos, por favor.'], ['Otobüs ne zaman geliyor?', '¿Cuándo viene el autobús?'], ['Taksiyle gidelim.', 'Vámonos en taxi.']),
  S('airport', ['Bavulum nerede?', '¿Dónde está mi maleta?'], ['Bir hafta kalacağım.', 'Me voy a quedar una semana.'], ['İş için mi geldiniz?', '¿Vino por trabajo?'], ['Pasaportum burada.', 'Mi pasaporte está aquí.']),
  S('hotel', ['İki gece için.', 'Para dos noches.'], ['Oda çok sıcak.', 'En la habitación hace mucho calor.'], ['Havlu yok.', 'No hay toalla.'], ['Asansör çalışmıyor.', 'El elevador no funciona.']),
  S('about-you', ['Ben öğretmenim, sen?', 'Yo soy maestro, ¿y tú?'], ['Evli değilim.', 'No estoy casado.'], ['Ankara’da yaşıyorum.', 'Vivo en Ankara.'], ['Ne iş yapıyorsun?', '¿A qué te dedicas?']),
  S('family', ['Babam öğretmen.', 'Mi papá es maestro.'], ['Oğlum yedi yaşında.', 'Mi hijo tiene siete años.'], ['Kızın var mı?', '¿Tienes una hija?'], ['Annem ve babam evde.', 'Mi mamá y mi papá están en casa.']),
  S('free-time', ['Futbol oynar mısın?', '¿Juegas fútbol?'], ['Film izlemeyi severim.', 'Me gusta ver películas.'], ['Hafta sonu denize gidiyorum.', 'El fin de semana voy al mar.'], ['Tavla oynayalım mı?', '¿Jugamos tavla?']),
  S('days', ['Bugün pazartesi.', 'Hoy es lunes.'], ['Dün pazardı.', 'Ayer fue domingo.'], ['Her cuma camiye gidiyor.', 'Todos los viernes va a la mezquita.'], ['Yarın salı mı?', '¿Mañana es martes?']),
  S('telling-time', ['Saat beş buçuk.', 'Son las cinco y media.'], ['Saat kaçta geliyorsun?', '¿A qué hora vienes?'], ['Sabah erken.', 'Temprano por la mañana.'], ['Beş dakika geç kaldım.', 'Voy cinco minutos tarde.']),
  S('weather', ['Bugün hava sıcak.', 'Hoy hace calor.'], ['Yarın kar yağacak mı?', '¿Mañana va a nevar?'], ['Hava çok güneşli.', 'Hay mucho sol.'], ['Kışın çok soğuk.', 'En invierno hace mucho frío.']),
  S('feelings', ['Çok mutluyum!', '¡Estoy muy feliz!'], ['Yorgun musun?', '¿Estás cansado?'], ['Annemi özledim.', 'Extrañé a mi mamá.'], ['Merak etme, iyiyim.', 'No te preocupes, estoy bien.']),
  S('health', ['Başım çok ağrıyor.', 'Me duele mucho la cabeza.'], ['Hastane nerede?', '¿Dónde está el hospital?'], ['Ateşin var mı?', '¿Tienes fiebre?'], ['Bu ilaç iyi mi?', '¿Es buena esta medicina?']),
  S('phone', ['Seni sonra ararım.', 'Te llamo después.'], ['Numaram yanlış.', 'Mi número está mal.'], ['Sizi duyuyorum.', 'Lo oigo.'], ['Ahmet Bey burada değil.', 'El señor Ahmet no está aquí.']),
  S('city', ['Cami çok güzel.', 'La mezquita es muy bonita.'], ['En yakın fırın nerede?', '¿Dónde está la panadería más cercana?'], ['Müze bugün kapalı.', 'El museo está cerrado hoy.'], ['Fotoğraf çekelim mi?', '¿Tomamos una foto?']),
  S('faith', ['Ramazan’da oruç tutuyorum.', 'En Ramadán hago ayuno.'], ['Bayramınız kutlu olsun!', '¡Que tenga una feliz fiesta!'], ['İnşallah yarın gelirim.', 'Si Dios quiere, voy mañana.'], ['Ezan okunuyor.', 'Están llamando a la oración.']),
  S('reactions', ['Gerçekten çok komik!', '¡De verdad está muy chistoso!'], ['Ne güzel bir fikir!', '¡Qué idea tan bonita!'], ['Yazık, olmaz.', 'Qué lástima, no se puede.'], ['Olabilir, bilmiyorum.', 'Puede ser, no sé.']),
  S('home', ['Mutfak çok büyük.', 'La cocina es muy grande.'], ['Kapıyı aç, lütfen.', 'Abre la puerta, por favor.'], ['Banyo nerede?', '¿Dónde está el baño de la casa?'], ['Komşumuz çok iyi.', 'Nuestro vecino es muy bueno.']),
  S('problems', ['Cüzdanımı kaybettim.', 'Perdí mi cartera.'], ['Telefon bozuldu.', 'Se descompuso el teléfono.'], ['Kapı kilitli değil.', 'La puerta no está cerrada con llave.'], ['Bir yanlışlık var.', 'Hay un error.']),
  S('opinions', ['Bence çok pahalı.', 'Me parece muy caro.'], ['Sence güzel mi?', '¿A ti te parece bonito?'], ['Filmi beğendim.', 'Me gustó la película.'], ['Kahveyi tercih ederim.', 'Prefiero café.']),
  S('work', ['Bugün işim yok.', 'Hoy no tengo trabajo.'], ['Saat altıda bitiriyorum.', 'Termino a las seis.'], ['Patronum çok iyi.', 'Mi jefe es muy bueno.'], ['Toplantı ne zaman?', '¿Cuándo es la junta?']),
  S('describing', ['Araba çok eski.', 'El coche es muy viejo.'], ['Bu kolay değil.', 'Esto no es fácil.'], ['Yeni bir ev.', 'Una casa nueva.'], ['Oda temiz ve büyük.', 'La habitación es limpia y grande.']),
  S('past', ['Dün sinemaya gittin mi?', '¿Fuiste al cine ayer?'], ['Erken uyudum.', 'Me dormí temprano.'], ['Kitabı unuttum.', 'Se me olvidó el libro.'], ['Çok iyi uyudum.', 'Dormí muy bien.']),
  S('future', ['Yarın denize gideceğiz.', 'Mañana vamos a ir al mar.'], ['Seni yarın arayacağım.', 'Te voy a llamar mañana.'], ['Gelecek yıl Türkçe öğreneceğim.', 'El próximo año voy a aprender turco.'], ['Akşam buluşalım.', 'Nos vemos en la noche.']),
  S('doing-now', ['Çocuklar uyuyor mu?', '¿Los niños están durmiendo?'], ['Seni dinliyorum.', 'Te estoy escuchando.'], ['Kitap okuyor.', 'Está leyendo un libro.'], ['Ne arıyorsun?', '¿Qué estás buscando?']),
  S('comparing', ['Kahve çaydan daha pahalı.', 'El café es más caro que el té.'], ['Bu en iyi otel.', 'Este es el mejor hotel.'], ['İkisi aynı.', 'Los dos son iguales.'], ['Daha az şeker, lütfen.', 'Menos azúcar, por favor.']),
  S('connectors', ['Çay mı istersin, kahve mi?', '¿Quieres té o café?'], ['Hastayım ama çalışıyorum.', 'Estoy enfermo pero estoy trabajando.'], ['Yorgunum, o yüzden evdeyim.', 'Estoy cansado, por eso estoy en casa.'], ['Hem güzel hem ucuz.', 'Bonito y barato a la vez.']),
  S('story', ['Bir gün eve döndüm.', 'Un día regresé a casa.'], ['Sonunda her şey güzel oldu.', 'Al final todo salió bien.'], ['Önce çay içtik.', 'Primero tomamos té.'], ['Birden yağmur yağdı.', 'De repente llovió.']),
];

// La guía de pronunciación sale de app/lang.js (romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
})();
