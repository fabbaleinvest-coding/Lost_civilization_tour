/* ============================================================
   LOST CIVILIZATIONS TOURS — app
   ============================================================ */
/* ------------------------------------------------------------
   FORM BACKEND
   Paste your Formspree endpoint here and the form goes live.
   Example: 'https://formspree.io/f/xxxxxxxx'
   Leave it empty and the form falls back to opening the visitor's
   mail client, so the site never ships with a dead contact form.
   Works with any endpoint that accepts a JSON POST (Formspree,
   Web3Forms, FormCatch, or your own /api route).
------------------------------------------------------------ */
const FORM_ENDPOINT = '';

const CDN = 'https://d2ol7oe51mr4n9.cloudfront.net/user_3DM5GSQsJZdKE0WLc3fIXqPJ7fB/';
const IMG = {
  hero:    CDN + 'f3435e49-11de-4980-b356-6cd9f556f0c5.png',
  temple:  CDN + '73161b5e-094b-4e68-b52d-caf54c13a9e4.png',
  desk:    CDN + 'cfdf8495-025a-43ef-9700-0bd7b0dc90d1.png',
  journal: CDN + '31f3c5eb-7a8e-4399-827f-0c0e8e518c2e.png',
  medals:  CDN + '0a5bd643-e6ed-4468-a895-0248dc302550.png',
  tablet:  CDN + 'c5dfb9e3-1500-4560-8a28-8dd09824312f.png',
  pyramid: CDN + '769085bf-c352-4c8f-a944-ff656e39acd2.png',
  pillars: CDN + '0ccedf14-bf64-4d38-bd9f-9f01046758ec.png',
  deep:    CDN + '0644d1d2-867d-4177-94d9-35a22ea00f02.png',
  head:    CDN + '61d8e9d9-329a-458d-9f6f-2760ab8541f2.png',
  tunnel:  CDN + '4864d5df-c30a-4919-862d-6adc659cc363.png',
  gold:    CDN + 'a8c13e8d-a506-48e9-8b38-29c47e68c3b4.png',
  fire:    CDN + 'f3f42ed6-9b06-4ac4-baad-243393cf557d.png',
  pass:    CDN + 'ce1e72c8-dc4c-4b80-bca2-49b4d84266ea.png',
  stars:   CDN + '98b54792-b1bc-4279-97c7-07e8f8574015.png',
  monolith:CDN + '05130eb3-74f5-4333-aad4-62b0adb4b3d1.png'
};

/* ------------------------------------------------------------
   1. DICTIONARY
------------------------------------------------------------ */
const I18N = {
en:{
 'join.consent':'I agree to be contacted about this expedition.',
 'join.consentErr':'Please tick the consent box so we may reply to you.',
 'join.privacy':'We use your details only to answer this request. No newsletter, no sharing with third parties. Ask us to delete them at any time.',
 'join.sending':'Sending…',
 'join.okSent':'Request received. We reply within two working days — see you on the map.',
 'join.errNet':'The request could not be sent. Your mail client is opening instead, or write to info@lostcivilizationstours.com.',
 'nav.menu':'Menu','nav.close':'Close','nav.langLabel':'Language','nav.sections':'Sections',
 'pre.txt':'Charting the route…',
 'nav.manifesto':'Manifesto','nav.method':'Method','nav.atlas':'The Map','nav.journal':'The Journal',
 'nav.levels':'Levels','nav.passport':'Passport','nav.expedition':'Expedition','nav.cta':'Join',
 'hero.eyebrow':"It's not just history. It's a mystery.",
 'hero.t1':'Collect places.','hero.t2':'Collect questions.','hero.t3':'Discover yourself.',
 'hero.sub':"This is not a trip. It's an expedition. For modern explorers.",
 'hero.cta1':'Begin the expedition','hero.cta2':'Read the manifesto','hero.scroll':'Scroll',
 'man.kicker':'The Manifesto',
 'man.title':'Every civilization leaves a clue. Every clue reveals another question.',
 'man.w1':'Not history','man.w2':'A mystery','man.w3':'A mission',
 'man.p1':"We do not sell itineraries. We hand you a mission. The real value of what we do is not the tour — it is the path of initiation that begins the moment you decide to look at the world differently.",
 'man.p2':"Information is everywhere. You can find it in seconds. What is rare is the right question — the one that keeps you awake, that makes you return to a place, that changes the way you read a stone, a symbol, a horizon.",
 'man.p3':"So we do something unusual for a travel company: we withhold the answers. We take you to the threshold, we put the best researchers beside you, and we let the mystery do its work.",
 'man.quote':'“The greatest mystery is not what we discover in the world, but what we discover within ourselves.”',
 'man.cite':"The Explorer's Code",
 'man.s1':'sites on the map','man.s2':'levels of the journey','man.s3':'explorers max per group','man.s4':'questions to collect',
 'met.kicker':'The Method','met.title':'Five steps. One transformation.',
 'met.lead':'Every expedition follows the same inner sequence. It is what turns a visit into a discovery.',
 'met.w1':'Observe','met.w2':'Question','met.w3':'Transform',
 'map.kicker':"The Explorer's Map",'map.title':'Not a geographical map. A map of the search.',
 'map.lead':'Around seventy sites across the world, divided into five families of mystery. Each one has a symbol. Each visit earns a stamp. In the end, the map becomes your story.',
 'map.msKick':"The Explorer's Map",
 'map.msTitle':'Every expedition changes the map.<br>The most important one is the map within you.',
 'map.msHint':'Click to enlarge','map.search':'Search a site…','map.count':'sites shown',
 'map.w1':'Megaliths','map.w2':'Sacred lands','map.w3':'The deep',
 'map.note':'Sacred and energy sites are presented as living traditions and beliefs, not as established scientific fact. Where the academic debate is open, we say so — and that is exactly where the journey gets interesting.',
 'map.all':'All',
 'cat.meg':'Megalithic wonders','cat.civ':'Lost civilizations','cat.astro':'Astronomical alignments',
 'cat.sacred':'Sacred lands & energy','cat.deep':'Mysteries of the deep',
 'jou.kicker':'The Journal','jou.title':"We don't give answers. We give better questions.",
 'jou.lead':'Your expedition journal contains almost no information. It contains prompts. One page per site, space for the stamp, the date and what you actually thought.',
 'jou.w1':'Write','jou.w2':'Doubt','jou.w3':'Return','jou.hint':'Turn the pages',
 'jou.tag':'The page asks',
 'lev.kicker':'Levels of the Journey','lev.title':"We don't sell tours. We hand you a mission.",
 'lev.lead':'Every site you visit is a step. Your passport counts them. Your level is not a discount code — it is a record of how far you have gone.',
 'lev.w1':'Earn','lev.w2':'Descend','lev.w3':'Transmute',
 'lev.sites':'sites','lev.all':'all sites',
 'lev.stoneT':"The Philosopher's Stone",
 'lev.stoneP':'It is not an object to be found. In alchemy it stood for inner transformation as much as for the transmutation of metals. Here it means the same thing: the treasure is the expansion of your own understanding. The stone is within you.',
 'pas.kicker':'The Explorer Passport','pas.title':'Your journey. Your story.',
 'pas.lead':'A numbered leather passport. One page for every site, with room for the stamp, the date and your reflections. A QR code opens exclusive content: films, interviews with archaeologists, deeper readings. After a few years it becomes the diary of a life spent exploring.',
 'pas.w1':'Numbered','pas.w2':'Stamped','pas.w3':'Yours',
 'pas.msKick':'Explorer Passport','pas.msTitle':'Every stamp is a step.<br>Every question, a key.',
 'pas.kitT':'The Explorer Kit','pas.codeT':"The Explorer's Code",
 'pas.codeFoot':'The true treasure is the expansion of consciousness.',
 'exp.kicker':'Featured Expedition','exp.title':'The Balkan Enigma',
 'exp.lead':'Eight days through Bosnia, Serbia, Romania and Bulgaria — across the sites that keep dividing the academic world. Pyramids or hills? Writing or symbols? The oldest worked gold on earth. You will not be told what to think.',
 'exp.f1k':'Duration','exp.f1v':'8 days / 7 nights',
 'exp.f2k':'Dates','exp.f2v':'10 – 17 October 2026',
 'exp.f3k':'Group','exp.f3v':'Max 8–12 explorers',
 'exp.f4k':'Route','exp.f4v':'Bosnia · Serbia · Romania · Bulgaria',
 'exp.pEarlyK':'Early Bird — until July 2026','exp.pRegK':'Regular — after July 2026','exp.perPerson':'per person',
 'exp.priceNote':'Prices and dates as published in the current brochure. International flights are not included. Please confirm availability before booking.',
 'exp.cta':'Request your place','exp.itinT':'Day by day','exp.incT':"What's included",
 'why.kicker':'The Community','why.title':'Why Lost Civilizations Tours',
 'why.w1':'Small groups','why.w2':'Real experts','why.w3':'Come back changed',
 'faq.title':'Questions before the questions',
 'join.kicker':'Ready to begin?','join.title':'Lost civilizations are not lost. They are only forgotten.',
 'join.lead':'Will you be ready to remember?',
 'join.fName':'Name','join.fEmail':'Email','join.fExp':'Expedition','join.fLang':'Preferred language',
 'join.fMsg':'Your question','join.fMsgPh':'What do you most want to understand?',
 'join.send':'Send the request',
 'join.note':'We reply within two working days. No newsletter, no noise — only expeditions.',
 'join.err':'Please add your name and a valid email address.',
 'join.ok':'Your mail client is opening with the request ready to send. See you on the map.',
 'join.optGeneral':'General enquiry',
 'foot.tag':'Collect places. Collect questions. Discover yourself.',
 'foot.explore':'Explore','foot.contact':'Contact',
 'foot.flights':'International flights not included.','foot.rights':'All rights reserved.'
},
es:{
 'join.consent':'Acepto ser contactado sobre esta expedición.',
 'join.consentErr':'Marca la casilla de consentimiento para que podamos responderte.',
 'join.privacy':'Usamos tus datos solo para responder a esta solicitud. Sin newsletter y sin cederlos a terceros. Puedes pedirnos que los borremos cuando quieras.',
 'join.sending':'Enviando…',
 'join.okSent':'Solicitud recibida. Respondemos en dos días laborables: nos vemos en el mapa.',
 'join.errNet':'No se ha podido enviar la solicitud. Se abrirá tu cliente de correo, o escribe a info@lostcivilizationstours.com.',
 'nav.menu':'Menú','nav.close':'Cerrar','nav.langLabel':'Idioma','nav.sections':'Secciones',
 'pre.txt':'Trazando la ruta…',
 'nav.manifesto':'Manifiesto','nav.method':'Método','nav.atlas':'El Mapa','nav.journal':'El Diario',
 'nav.levels':'Niveles','nav.passport':'Pasaporte','nav.expedition':'Expedición','nav.cta':'Únete',
 'hero.eyebrow':'No es solo historia. Es un misterio.',
 'hero.t1':'Colecciona lugares.','hero.t2':'Colecciona preguntas.','hero.t3':'Descúbrete a ti mismo.',
 'hero.sub':'Esto no es un viaje. Es una expedición. Para exploradores modernos.',
 'hero.cta1':'Comienza la expedición','hero.cta2':'Lee el manifiesto','hero.scroll':'Baja',
 'man.kicker':'El Manifiesto',
 'man.title':'Cada civilización deja una pista. Cada pista revela otra pregunta.',
 'man.w1':'No es historia','man.w2':'Es un misterio','man.w3':'Es una misión',
 'man.p1':'No vendemos itinerarios. Te entregamos una misión. El verdadero valor de lo que hacemos no es el tour: es el camino iniciático que empieza en el momento en que decides mirar el mundo de otra manera.',
 'man.p2':'La información está en todas partes y se encuentra en segundos. Lo raro es la pregunta correcta: la que te desvela, la que te hace volver a un lugar, la que cambia tu manera de leer una piedra, un símbolo, un horizonte.',
 'man.p3':'Por eso hacemos algo insólito para una empresa de viajes: nos guardamos las respuestas. Te llevamos hasta el umbral, ponemos a los mejores investigadores a tu lado y dejamos que el misterio haga su trabajo.',
 'man.quote':'«El mayor misterio no es lo que descubrimos en el mundo, sino lo que descubrimos dentro de nosotros mismos.»',
 'man.cite':'El Código del Explorador',
 'man.s1':'sitios en el mapa','man.s2':'niveles del viaje','man.s3':'exploradores máx. por grupo','man.s4':'preguntas por coleccionar',
 'met.kicker':'El Método','met.title':'Cinco pasos. Una transformación.',
 'met.lead':'Cada expedición sigue la misma secuencia interior. Es lo que convierte una visita en un descubrimiento.',
 'met.w1':'Observa','met.w2':'Pregunta','met.w3':'Transforma',
 'map.kicker':'El Mapa del Explorador','map.title':'No es un mapa geográfico. Es un mapa de la búsqueda.',
 'map.lead':'Unos setenta sitios en todo el mundo, divididos en cinco familias de misterio. Cada uno tiene su símbolo. Cada visita gana un sello. Al final, el mapa se convierte en tu historia.',
 'map.msKick':'El Mapa del Explorador',
 'map.msTitle':'Cada expedición cambia el mapa.<br>El más importante es el mapa que llevas dentro.',
 'map.msHint':'Haz clic para ampliar','map.search':'Busca un sitio…','map.count':'sitios mostrados',
 'map.w1':'Megalitos','map.w2':'Tierras sagradas','map.w3':'Lo profundo',
 'map.note':'Los lugares sagrados y energéticos se presentan como tradiciones y creencias vivas, no como hechos científicos establecidos. Donde el debate académico sigue abierto, lo decimos: y ahí es justo donde el viaje se pone interesante.',
 'map.all':'Todos',
 'cat.meg':'Maravillas megalíticas','cat.civ':'Civilizaciones perdidas','cat.astro':'Alineaciones astronómicas',
 'cat.sacred':'Tierras sagradas y energía','cat.deep':'Misterios de lo profundo',
 'jou.kicker':'El Diario','jou.title':'No damos respuestas. Damos mejores preguntas.',
 'jou.lead':'Tu diario de expedición casi no contiene información. Contiene preguntas. Una página por sitio, con espacio para el sello, la fecha y lo que de verdad pensaste.',
 'jou.w1':'Escribe','jou.w2':'Duda','jou.w3':'Vuelve','jou.hint':'Gira las páginas',
 'jou.tag':'La página pregunta',
 'lev.kicker':'Niveles del Viaje','lev.title':'No vendemos tours. Te entregamos una misión.',
 'lev.lead':'Cada sitio que visitas es un paso. Tu pasaporte los cuenta. Tu nivel no es un código de descuento: es el registro de hasta dónde has llegado.',
 'lev.w1':'Gana','lev.w2':'Desciende','lev.w3':'Transmuta',
 'lev.sites':'sitios','lev.all':'todos los sitios',
 'lev.stoneT':'La Piedra Filosofal',
 'lev.stoneP':'No es un objeto que se encuentra. En la alquimia representaba tanto la transformación interior como la transmutación de los metales. Aquí significa lo mismo: el tesoro es la expansión de tu propia comprensión. La piedra está dentro de ti.',
 'pas.kicker':'El Pasaporte del Explorador','pas.title':'Tu viaje. Tu historia.',
 'pas.lead':'Un pasaporte de piel numerado. Una página por cada sitio, con espacio para el sello, la fecha y tus reflexiones. Un código QR abre contenidos exclusivos: vídeos, entrevistas con arqueólogos, lecturas en profundidad. Con los años se convierte en el diario de una vida dedicada a explorar.',
 'pas.w1':'Numerado','pas.w2':'Sellado','pas.w3':'Tuyo',
 'pas.msKick':'Pasaporte del Explorador','pas.msTitle':'Cada sello es un paso.<br>Cada pregunta, una llave.',
 'pas.kitT':'El Kit del Explorador','pas.codeT':'El Código del Explorador',
 'pas.codeFoot':'El verdadero tesoro es la expansión de la consciencia.',
 'exp.kicker':'Expedición destacada','exp.title':'El Enigma de los Balcanes',
 'exp.lead':'Ocho días por Bosnia, Serbia, Rumanía y Bulgaria, entre los sitios que siguen dividiendo al mundo académico. ¿Pirámides o colinas? ¿Escritura o símbolos? El oro trabajado más antiguo de la Tierra. Nadie te dirá qué pensar.',
 'exp.f1k':'Duración','exp.f1v':'8 días / 7 noches',
 'exp.f2k':'Fechas','exp.f2v':'10 – 17 de octubre de 2026',
 'exp.f3k':'Grupo','exp.f3v':'Máx. 8–12 exploradores',
 'exp.f4k':'Ruta','exp.f4v':'Bosnia · Serbia · Rumanía · Bulgaria',
 'exp.pEarlyK':'Early Bird — hasta julio de 2026','exp.pRegK':'Precio regular — después de julio de 2026','exp.perPerson':'por persona',
 'exp.priceNote':'Precios y fechas según el folleto vigente. Los vuelos internacionales no están incluidos. Confirma la disponibilidad antes de reservar.',
 'exp.cta':'Solicita tu plaza','exp.itinT':'Día a día','exp.incT':'Qué incluye',
 'why.kicker':'La Comunidad','why.title':'Por qué Lost Civilizations Tours',
 'why.w1':'Grupos pequeños','why.w2':'Expertos reales','why.w3':'Vuelve distinto',
 'faq.title':'Preguntas antes de las preguntas',
 'join.kicker':'¿Listo para empezar?','join.title':'Las civilizaciones perdidas no están perdidas. Solo están olvidadas.',
 'join.lead':'¿Estarás listo para recordar?',
 'join.fName':'Nombre','join.fEmail':'Email','join.fExp':'Expedición','join.fLang':'Idioma preferido',
 'join.fMsg':'Tu pregunta','join.fMsgPh':'¿Qué es lo que más quieres entender?',
 'join.send':'Enviar la solicitud',
 'join.note':'Respondemos en dos días laborables. Sin newsletter, sin ruido: solo expediciones.',
 'join.err':'Añade tu nombre y una dirección de email válida.',
 'join.ok':'Se está abriendo tu cliente de correo con la solicitud lista. Nos vemos en el mapa.',
 'join.optGeneral':'Consulta general',
 'foot.tag':'Colecciona lugares. Colecciona preguntas. Descúbrete.',
 'foot.explore':'Explora','foot.contact':'Contacto',
 'foot.flights':'Vuelos internacionales no incluidos.','foot.rights':'Todos los derechos reservados.'
},
it:{
 'join.consent':'Acconsento a essere contattato riguardo a questa spedizione.',
 'join.consentErr':'Spunta la casella del consenso così possiamo risponderti.',
 'join.privacy':'Usiamo i tuoi dati solo per rispondere a questa richiesta. Niente newsletter, nessuna cessione a terzi. Puoi chiederci di cancellarli quando vuoi.',
 'join.sending':'Invio in corso…',
 'join.okSent':'Richiesta ricevuta. Rispondiamo entro due giorni lavorativi: ci vediamo sulla mappa.',
 'join.errNet':'Non è stato possibile inviare la richiesta. Si apre il tuo client di posta, oppure scrivi a info@lostcivilizationstours.com.',
 'nav.menu':'Menu','nav.close':'Chiudi','nav.langLabel':'Lingua','nav.sections':'Sezioni',
 'pre.txt':'Tracciando la rotta…',
 'nav.manifesto':'Manifesto','nav.method':'Metodo','nav.atlas':'La Mappa','nav.journal':'Il Diario',
 'nav.levels':'Livelli','nav.passport':'Passaporto','nav.expedition':'Spedizione','nav.cta':'Unisciti',
 'hero.eyebrow':'Non è solo storia. È un mistero.',
 'hero.t1':'Colleziona luoghi.','hero.t2':'Colleziona domande.','hero.t3':'Scopri te stesso.',
 'hero.sub':'Questo non è un viaggio. È una spedizione. Per esploratori moderni.',
 'hero.cta1':'Inizia la spedizione','hero.cta2':'Leggi il manifesto','hero.scroll':'Scorri',
 'man.kicker':'Il Manifesto',
 'man.title':'Ogni civiltà lascia un indizio. Ogni indizio rivela un’altra domanda.',
 'man.w1':'Non è storia','man.w2':'È un mistero','man.w3':'È una missione',
 'man.p1':'Non vendiamo itinerari. Ti consegniamo una missione. Il vero valore di ciò che facciamo non è il tour: è il percorso iniziatico che comincia nel momento in cui decidi di guardare il mondo in modo diverso.',
 'man.p2':'Le informazioni sono ovunque, le trovi in pochi secondi. Ciò che è raro è la domanda giusta: quella che ti tiene sveglio, che ti fa tornare in un luogo, che cambia il modo in cui leggi una pietra, un simbolo, un orizzonte.',
 'man.p3':'Per questo facciamo una cosa insolita per un’azienda di viaggi: le risposte ce le teniamo. Ti portiamo sulla soglia, mettiamo i migliori ricercatori al tuo fianco e lasciamo che sia il mistero a lavorare.',
 'man.quote':'«Il mistero più grande non è ciò che scopriamo nel mondo, ma ciò che scopriamo dentro noi stessi.»',
 'man.cite':'Il Codice dell’Esploratore',
 'man.s1':'siti sulla mappa','man.s2':'livelli del percorso','man.s3':'esploratori max per gruppo','man.s4':'domande da collezionare',
 'met.kicker':'Il Metodo','met.title':'Cinque passi. Una trasformazione.',
 'met.lead':'Ogni spedizione segue la stessa sequenza interiore. È ciò che trasforma una visita in una scoperta.',
 'met.w1':'Osserva','met.w2':'Domanda','met.w3':'Trasforma',
 'map.kicker':'La Mappa dell’Esploratore','map.title':'Non una cartina geografica. Una mappa della ricerca.',
 'map.lead':'Circa settanta siti nel mondo, divisi in cinque famiglie di mistero. Ognuno ha il suo simbolo. Ogni visita ti fa guadagnare un timbro. Alla fine, la mappa diventa la tua storia.',
 'map.msKick':'La Mappa dell’Esploratore',
 'map.msTitle':'Ogni spedizione cambia la mappa.<br>La più importante è la mappa dentro di te.',
 'map.msHint':'Clicca per ingrandire','map.search':'Cerca un sito…','map.count':'siti mostrati',
 'map.w1':'Megaliti','map.w2':'Luoghi sacri','map.w3':'Il profondo',
 'map.note':'I luoghi sacri ed energetici sono presentati come tradizioni e credenze vive, non come fatti scientificamente accertati. Dove il dibattito accademico è aperto, lo diciamo: ed è esattamente lì che il viaggio si fa interessante.',
 'map.all':'Tutti',
 'cat.meg':'Meraviglie megalitiche','cat.civ':'Civiltà perdute','cat.astro':'Allineamenti astronomici',
 'cat.sacred':'Luoghi sacri ed energetici','cat.deep':'Misteri del profondo',
 'jou.kicker':'Il Diario','jou.title':'Non diamo risposte. Diamo domande migliori.',
 'jou.lead':'Il tuo diario di spedizione non contiene quasi nessuna informazione. Contiene domande. Una pagina per ogni sito, con spazio per il timbro, la data e ciò che hai davvero pensato.',
 'jou.w1':'Scrivi','jou.w2':'Dubita','jou.w3':'Torna','jou.hint':'Gira le pagine',
 'jou.tag':'La pagina chiede',
 'lev.kicker':'I Livelli del Percorso','lev.title':'Non vendiamo tour. Ti consegniamo una missione.',
 'lev.lead':'Ogni sito che visiti è un passo. Il tuo passaporto li conta. Il tuo livello non è un codice sconto: è il registro di quanto lontano sei arrivato.',
 'lev.w1':'Conquista','lev.w2':'Scendi','lev.w3':'Trasmuta',
 'lev.sites':'siti','lev.all':'tutti i siti',
 'lev.stoneT':'La Pietra Filosofale',
 'lev.stoneP':'Non è un oggetto da trovare. Nell’alchimia rappresentava la trasformazione interiore tanto quanto la trasmutazione dei metalli. Qui significa la stessa cosa: il tesoro è l’ampliamento della tua comprensione. La pietra è dentro di te.',
 'pas.kicker':'Il Passaporto dell’Esploratore','pas.title':'Il tuo viaggio. La tua storia.',
 'pas.lead':'Un passaporto in pelle numerato. Una pagina per ogni sito, con spazio per il timbro, la data e le tue riflessioni. Un QR code apre contenuti esclusivi: video, interviste con archeologi, approfondimenti. Dopo qualche anno diventa il diario di una vita dedicata all’esplorazione.',
 'pas.w1':'Numerato','pas.w2':'Timbrato','pas.w3':'Tuo',
 'pas.msKick':'Passaporto dell’Esploratore','pas.msTitle':'Ogni timbro è un passo.<br>Ogni domanda, una chiave.',
 'pas.kitT':'L’Explorer Kit','pas.codeT':'Il Codice dell’Esploratore',
 'pas.codeFoot':'Il vero tesoro è l’espansione della consapevolezza.',
 'exp.kicker':'Spedizione in evidenza','exp.title':'The Balkan Enigma',
 'exp.lead':'Otto giorni tra Bosnia, Serbia, Romania e Bulgaria, attraverso i siti che continuano a dividere il mondo accademico. Piramidi o colline? Scrittura o simboli? L’oro lavorato più antico della Terra. Nessuno ti dirà cosa pensare.',
 'exp.f1k':'Durata','exp.f1v':'8 giorni / 7 notti',
 'exp.f2k':'Date','exp.f2v':'10 – 17 ottobre 2026',
 'exp.f3k':'Gruppo','exp.f3v':'Max 8–12 esploratori',
 'exp.f4k':'Itinerario','exp.f4v':'Bosnia · Serbia · Romania · Bulgaria',
 'exp.pEarlyK':'Early Bird — entro luglio 2026','exp.pRegK':'Prezzo regolare — dopo luglio 2026','exp.perPerson':'a persona',
 'exp.priceNote':'Prezzi e date come da brochure in corso. I voli internazionali non sono inclusi. Verifica la disponibilità prima di prenotare.',
 'exp.cta':'Richiedi il tuo posto','exp.itinT':'Giorno per giorno','exp.incT':'Cosa è incluso',
 'why.kicker':'La Community','why.title':'Perché Lost Civilizations Tours',
 'why.w1':'Gruppi piccoli','why.w2':'Esperti veri','why.w3':'Torni diverso',
 'faq.title':'Domande prima delle domande',
 'join.kicker':'Pronto a cominciare?','join.title':'Le civiltà perdute non sono perdute. Sono solo dimenticate.',
 'join.lead':'Sarai pronto a ricordare?',
 'join.fName':'Nome','join.fEmail':'Email','join.fExp':'Spedizione','join.fLang':'Lingua preferita',
 'join.fMsg':'La tua domanda','join.fMsgPh':'Cosa desideri capire più di ogni altra cosa?',
 'join.send':'Invia la richiesta',
 'join.note':'Rispondiamo entro due giorni lavorativi. Niente newsletter, niente rumore: solo spedizioni.',
 'join.err':'Inserisci il tuo nome e un indirizzo email valido.',
 'join.ok':'Si sta aprendo il tuo client di posta con la richiesta pronta. Ci vediamo sulla mappa.',
 'join.optGeneral':'Richiesta generica',
 'foot.tag':'Colleziona luoghi. Colleziona domande. Scopri te stesso.',
 'foot.explore':'Esplora','foot.contact':'Contatti',
 'foot.flights':'Voli internazionali non inclusi.','foot.rights':'Tutti i diritti riservati.'
}};

/* ------------------------------------------------------------
   2. DATA
------------------------------------------------------------ */
const CATS = {
  meg:   {c:'#c9a24a'}, civ:{c:'#3fa9a0'}, astro:{c:'#8a78e0'},
  sacred:{c:'#5fa85f'}, deep:{c:'#c2543f'}
};

const STEPS = [
  {t:{en:'Explore',es:'Explora',it:'Esplora'},
   d:{en:'Every place holds a piece of the puzzle.',es:'Cada lugar guarda una pieza del rompecabezas.',it:'Ogni luogo custodisce un pezzo del puzzle.'}},
  {t:{en:'Observe',es:'Observa',it:'Osserva'},
   d:{en:'Look beyond what is visible. Listen deeper.',es:'Mira más allá de lo visible. Escucha más hondo.',it:'Guarda oltre il visibile. Ascolta più a fondo.'}},
  {t:{en:'Question',es:'Pregunta',it:'Domanda'},
   d:{en:'The right question opens the door.',es:'La pregunta correcta abre la puerta.',it:'La domanda giusta apre la porta.'}},
  {t:{en:'Connect',es:'Conecta',it:'Connetti'},
   d:{en:'Everything is connected. Nothing is random.',es:'Todo está conectado. Nada es casual.',it:'Tutto è connesso. Nulla è casuale.'}},
  {t:{en:'Transform',es:'Transforma',it:'Trasforma'},
   d:{en:'Knowledge changes your path. You change the world.',es:'El conocimiento cambia tu camino. Tú cambias el mundo.',it:'La conoscenza cambia il tuo cammino. Tu cambi il mondo.'}}
];

const SITES = [
 {n:'Giza',c:'meg',k:{en:'Egypt',es:'Egipto',it:'Egitto'},q:{en:'What do we know for certain — and what is still open?',es:'¿Qué sabemos con certeza y qué sigue abierto?',it:'Cosa sappiamo con certezza e quali domande restano aperte?'}},
 {n:'Göbekli Tepe',c:'meg',k:{en:'Türkiye',es:'Turquía',it:'Turchia'},q:{en:'Who builds a temple before building a city?',es:'¿Quién construye un templo antes que una ciudad?',it:'Chi costruisce un tempio prima di costruire una città?'}},
 {n:'Ħaġar Qim & Mnajdra',c:'meg',k:{en:'Malta',es:'Malta',it:'Malta'},q:{en:'Why does an island build in stone before Egypt does?',es:'¿Por qué una isla construye en piedra antes que Egipto?',it:'Perché un’isola costruisce in pietra prima dell’Egitto?'}},
 {n:'Carnac',c:'meg',k:{en:'France',es:'Francia',it:'Francia'},q:{en:'Three thousand stones in a line. To mark what?',es:'Tres mil piedras alineadas. ¿Para señalar qué?',it:'Tremila pietre allineate. Per segnare cosa?'}},
 {n:'Stonehenge',c:'meg',k:{en:'England',es:'Inglaterra',it:'Inghilterra'},q:{en:'How far would you carry a stone to be exactly right?',es:'¿Cuánto llevarías una piedra para acertar exactamente?',it:'Quanto lontano porteresti una pietra per essere esatto?'}},
 {n:'Baalbek',c:'meg',k:{en:'Lebanon',es:'Líbano',it:'Libano'},q:{en:'How do you move a thousand tonnes with ancient technology?',es:'¿Cómo se mueven mil toneladas con tecnología antigua?',it:'Come si spostano mille tonnellate con tecnologia antica?'}},
 {n:'Nan Madol',c:'meg',k:{en:'Micronesia',es:'Micronesia',it:'Micronesia'},q:{en:'Why build a city on water, stone by stone?',es:'¿Por qué construir una ciudad sobre el agua, piedra a piedra?',it:'Perché costruire una città sull’acqua, pietra su pietra?'}},
 {n:'Sacsayhuamán',c:'meg',k:{en:'Peru',es:'Perú',it:'Perù'},q:{en:'Not a blade fits between the blocks. How?',es:'No cabe una hoja entre los bloques. ¿Cómo?',it:'Tra i blocchi non passa una lama. Come?'}},
 {n:'Petra',c:'meg',k:{en:'Jordan',es:'Jordania',it:'Giordania'},q:{en:'What makes a people carve a city out of a cliff?',es:'¿Qué lleva a un pueblo a tallar una ciudad en un acantilado?',it:'Cosa spinge un popolo a scolpire una città nella roccia?'}},
 {n:'Dolmen de Menga',c:'meg',k:{en:'Spain',es:'España',it:'Spagna'},q:{en:'A 150-tonne roof, five thousand years ago. Why?',es:'Un techo de 150 toneladas hace cinco mil años. ¿Por qué?',it:'Una copertura di 150 tonnellate cinquemila anni fa. Perché?'}},

 {n:'Vinča',c:'civ',k:{en:'Serbia',es:'Serbia',it:'Serbia'},q:{en:'Do these symbols really tell a language?',es:'¿Estos símbolos cuentan realmente un idioma?',it:'Questi simboli raccontano davvero una lingua?'}},
 {n:'Lepenski Vir',c:'civ',k:{en:'Serbia',es:'Serbia',it:'Serbia'},q:{en:'Who were the faces carved to look at the river?',es:'¿Quiénes eran los rostros tallados mirando al río?',it:'Chi erano i volti scolpiti che guardano il fiume?'}},
 {n:'Tărtăria',c:'civ',k:{en:'Romania',es:'Rumanía',it:'Romania'},q:{en:'Writing, religious symbols or a calendar?',es:'¿Escritura, símbolos religiosos o un calendario?',it:'Scrittura, simboli religiosi o un calendario?'}},
 {n:'Varna',c:'civ',k:{en:'Bulgaria',es:'Bulgaria',it:'Bulgaria'},q:{en:'How did they master such advanced metallurgy so early?',es:'¿Cómo dominaron una metalurgia tan avanzada tan pronto?',it:'Come padroneggiarono una metallurgia così avanzata così presto?'}},
 {n:'Tiwanaku',c:'civ',k:{en:'Bolivia',es:'Bolivia',it:'Bolivia'},q:{en:'What happened to this advanced civilization?',es:'¿Qué le ocurrió a esta civilización avanzada?',it:'Cosa è successo a questa civiltà avanzata?'}},
 {n:'Puma Punku',c:'civ',k:{en:'Bolivia',es:'Bolivia',it:'Bolivia'},q:{en:'Who cut these angles, and with what?',es:'¿Quién cortó estos ángulos, y con qué?',it:'Chi ha tagliato questi angoli, e con cosa?'}},
 {n:'Rapa Nui',c:'civ',k:{en:'Chile',es:'Chile',it:'Cile'},q:{en:'How do you walk a statue across an island?',es:'¿Cómo se hace caminar a una estatua por una isla?',it:'Come si fa camminare una statua attraverso un’isola?'}},
 {n:'Great Zimbabwe',c:'civ',k:{en:'Zimbabwe',es:'Zimbabue',it:'Zimbabwe'},q:{en:'Why was this city denied its own builders for so long?',es:'¿Por qué se negó tanto tiempo a esta ciudad sus constructores?',it:'Perché a questa città sono stati negati a lungo i suoi costruttori?'}},
 {n:'Mohenjo-daro',c:'civ',k:{en:'Pakistan',es:'Pakistán',it:'Pakistan'},q:{en:'A city with drains and no palaces. What kind of power?',es:'Una ciudad con alcantarillas y sin palacios. ¿Qué poder?',it:'Una città con fognature e senza palazzi. Quale potere?'}},
 {n:'Çatalhöyük',c:'civ',k:{en:'Türkiye',es:'Turquía',it:'Turchia'},q:{en:'No streets, no doors. Why enter through the roof?',es:'Sin calles ni puertas. ¿Por qué entrar por el techo?',it:'Niente strade né porte. Perché entrare dal tetto?'}},
 {n:'Visoko',c:'civ',k:{en:'Bosnia',es:'Bosnia',it:'Bosnia'},q:{en:'Why does this place keep dividing the academic world?',es:'¿Por qué este lugar sigue dividiendo al mundo académico?',it:'Perché questo luogo continua a dividere il mondo accademico?'}},
 {n:'Ravne Tunnels',c:'civ',k:{en:'Bosnia',es:'Bosnia',it:'Bosnia'},q:{en:'How do you tell a fact from a theory underground?',es:'¿Cómo distinguir un hecho de una teoría bajo tierra?',it:'Come si distingue un fatto da una teoria, sottoterra?'}},

 {n:'Chichén Itzá',c:'astro',k:{en:'Mexico',es:'México',it:'Messico'},q:{en:'What knowledge of cycles is still hidden in these stones?',es:'¿Qué saber de los ciclos sigue oculto en estas piedras?',it:'Quale sapere dei cicli è ancora nascosto in queste pietre?'}},
 {n:'Newgrange',c:'astro',k:{en:'Ireland',es:'Irlanda',it:'Irlanda'},q:{en:'Why build for one sunrise a year?',es:'¿Por qué construir para un solo amanecer al año?',it:'Perché costruire per una sola alba all’anno?'}},
 {n:'Nabta Playa',c:'astro',k:{en:'Egypt',es:'Egipto',it:'Egitto'},q:{en:'Who was reading the sky in the desert before the pyramids?',es:'¿Quién leía el cielo en el desierto antes de las pirámides?',it:'Chi leggeva il cielo nel deserto prima delle piramidi?'}},
 {n:'Angkor Wat',c:'astro',k:{en:'Cambodia',es:'Camboya',it:'Cambogia'},q:{en:'Is a temple a machine for measuring time?',es:'¿Es un templo una máquina para medir el tiempo?',it:'Un tempio è una macchina per misurare il tempo?'}},
 {n:'Borobudur',c:'astro',k:{en:'Indonesia',es:'Indonesia',it:'Indonesia'},q:{en:'Can a building be a path you walk to understand?',es:'¿Puede un edificio ser un camino que se recorre para entender?',it:'Un edificio può essere un cammino che si percorre per capire?'}},
 {n:'Chankillo',c:'astro',k:{en:'Peru',es:'Perú',it:'Perù'},q:{en:'Thirteen towers, one horizon calendar. Who needed it?',es:'Trece torres, un calendario de horizonte. ¿Quién lo necesitaba?',it:'Tredici torri, un calendario d’orizzonte. A chi serviva?'}},
 {n:'Maeshowe',c:'astro',k:{en:'Scotland',es:'Escocia',it:'Scozia'},q:{en:'Why aim a tomb at the shortest day of the year?',es:'¿Por qué orientar una tumba al día más corto del año?',it:'Perché orientare una tomba al giorno più corto dell’anno?'}},

 {n:'Mount Shasta',c:'sacred',k:{en:'USA',es:'EE. UU.',it:'USA'},q:{en:'What do the traditions of this mountain actually claim?',es:'¿Qué afirman realmente las tradiciones de esta montaña?',it:'Cosa affermano davvero le tradizioni di questa montagna?'}},
 {n:'Sedona',c:'sacred',k:{en:'USA',es:'EE. UU.',it:'USA'},q:{en:'Where does the landscape end and the belief begin?',es:'¿Dónde acaba el paisaje y empieza la creencia?',it:'Dove finisce il paesaggio e comincia la credenza?'}},
 {n:'Uluru',c:'sacred',k:{en:'Australia',es:'Australia',it:'Australia'},q:{en:'Can a rock be a law, a story and an ancestor at once?',es:'¿Puede una roca ser ley, relato y antepasado a la vez?',it:'Una roccia può essere legge, racconto e antenato insieme?'}},
 {n:'Mount Kailash',c:'sacred',k:{en:'Tibet',es:'Tíbet',it:'Tibet'},q:{en:'Why do four religions circle the same mountain?',es:'¿Por qué cuatro religiones rodean la misma montaña?',it:'Perché quattro religioni girano intorno alla stessa montagna?'}},
 {n:'Glastonbury Tor',c:'sacred',k:{en:'England',es:'Inglaterra',it:'Inghilterra'},q:{en:'How does a hill become a legend that outlives its facts?',es:'¿Cómo una colina se vuelve leyenda que sobrevive a sus hechos?',it:'Come una collina diventa una leggenda che sopravvive ai fatti?'}},
 {n:'Delphi',c:'sacred',k:{en:'Greece',es:'Grecia',it:'Grecia'},q:{en:'“Know thyself.” Was that the whole answer all along?',es:'«Conócete a ti mismo». ¿Era esa toda la respuesta?',it:'«Conosci te stesso». Era questa tutta la risposta?'}},

 {n:'Yonaguni',c:'deep',k:{en:'Japan',es:'Japón',it:'Giappone'},q:{en:'Natural formation or something someone shaped?',es:'¿Formación natural o algo tallado por alguien?',it:'Formazione naturale o qualcosa modellato da qualcuno?'}},
 {n:'Pavlopetri',c:'deep',k:{en:'Greece',es:'Grecia',it:'Grecia'},q:{en:'What does a whole town do at the bottom of the sea?',es:'¿Qué hace una ciudad entera en el fondo del mar?',it:'Cosa ci fa un’intera città in fondo al mare?'}},
 {n:'Baiae',c:'deep',k:{en:'Italy',es:'Italia',it:'Italia'},q:{en:'How quickly can the ground swallow an empire’s pleasure?',es:'¿Con qué rapidez traga la tierra el placer de un imperio?',it:'Quanto in fretta la terra può inghiottire il lusso di un impero?'}},
 {n:'Dwarka',c:'deep',k:{en:'India',es:'India',it:'India'},q:{en:'When does a sacred text become an archaeological map?',es:'¿Cuándo un texto sagrado se vuelve un mapa arqueológico?',it:'Quando un testo sacro diventa una mappa archeologica?'}},
 {n:'Atlit Yam',c:'deep',k:{en:'Israel',es:'Israel',it:'Israele'},q:{en:'A stone circle under the waves. What did it watch?',es:'Un círculo de piedra bajo las olas. ¿Qué vigilaba?',it:'Un cerchio di pietra sotto le onde. Cosa osservava?'}},
 {n:'Bimini Road',c:'deep',k:{en:'Bahamas',es:'Bahamas',it:'Bahamas'},q:{en:'How much do we see because we want to see it?',es:'¿Cuánto vemos porque queremos verlo?',it:'Quanto vediamo solo perché vogliamo vederlo?'}}
];

const FLIPS = [
 {img:IMG.pillars, loc:'Göbekli Tepe · Türkiye',
  q:{en:'Who builds a temple before building a city?',es:'¿Quién construye un templo antes que una ciudad?',it:'Chi costruisce un tempio prima di costruire una città?'},
  a:{en:'Eleven thousand years ago, hunter-gatherers raised carved pillars here — long before agriculture, pottery or the wheel. The journal will not tell you why. It will ask you what that means for everything you were taught about the order of civilization.',
     es:'Hace once mil años, cazadores-recolectores levantaron aquí pilares tallados, mucho antes de la agricultura, la cerámica o la rueda. El diario no te dirá por qué. Te preguntará qué significa eso para todo lo que te enseñaron sobre el orden de la civilización.',
     it:'Undicimila anni fa, cacciatori-raccoglitori hanno eretto qui pilastri scolpiti, molto prima dell’agricoltura, della ceramica e della ruota. Il diario non ti dirà perché. Ti chiederà cosa significa per tutto ciò che ti hanno insegnato sull’ordine della civiltà.'}},
 {img:IMG.pyramid, loc:'Visoko · Bosnia',
  q:{en:'Why does this place keep dividing the academic world?',es:'¿Por qué este lugar sigue dividiendo al mundo académico?',it:'Perché questo luogo continua a dividere il mondo accademico?'},
  a:{en:'Here you will practise the hardest skill of the explorer: telling a measurement from an interpretation. We visit, we measure, we listen to both sides — and we write down which is which. The workshop is called “facts and theories”, and it is the most useful hour of the whole expedition.',
     es:'Aquí practicarás la habilidad más difícil del explorador: distinguir una medición de una interpretación. Visitamos, medimos, escuchamos a ambas partes y anotamos qué es cada cosa. El taller se llama «hechos y teorías» y es la hora más útil de toda la expedición.',
     it:'Qui eserciterai l’abilità più difficile dell’esploratore: distinguere una misura da un’interpretazione. Visitiamo, misuriamo, ascoltiamo entrambe le parti e annotiamo cosa è cosa. Il workshop si chiama «fatti e teorie» ed è l’ora più utile dell’intera spedizione.'}},
 {img:IMG.tablet, loc:'Vinča · Tărtăria',
  q:{en:'Do these symbols really tell a language?',es:'¿Estos símbolos cuentan realmente un idioma?',it:'Questi simboli raccontano davvero una lingua?'},
  a:{en:'Marks scratched into clay, centuries before the first accepted writing systems. Proto-writing? Ownership marks? Ritual signs? Specialists disagree, publicly and fiercely. You will hold a replica in your hands and take your own position — in writing, dated, signed.',
     es:'Marcas grabadas en arcilla, siglos antes de los primeros sistemas de escritura aceptados. ¿Proto-escritura? ¿Marcas de propiedad? ¿Signos rituales? Los especialistas discrepan, en público y con dureza. Sostendrás una réplica en las manos y tomarás tu propia posición: por escrito, fechada y firmada.',
     it:'Segni incisi nell’argilla, secoli prima dei primi sistemi di scrittura riconosciuti. Proto-scrittura? Marchi di proprietà? Segni rituali? Gli specialisti non sono d’accordo, pubblicamente e duramente. Terrai in mano una replica e prenderai la tua posizione: per iscritto, datata, firmata.'}}
];

const LEVELS = [
 {n:'Explorer', c:5,  d:{en:'The first five stamps. The map stops being decoration.',es:'Los primeros cinco sellos. El mapa deja de ser decoración.',it:'I primi cinque timbri. La mappa smette di essere un ornamento.'}},
 {n:'Seeker',   c:15, d:{en:'You start noticing patterns nobody pointed out to you.',es:'Empiezas a notar patrones que nadie te señaló.',it:'Inizi a notare schemi che nessuno ti ha indicato.'}},
 {n:'Keeper',   c:30, d:{en:'You are no longer a visitor. You carry the questions for others.',es:'Ya no eres un visitante. Llevas las preguntas para otros.',it:'Non sei più un visitatore. Porti le domande per gli altri.'}},
 {n:'Master Explorer', c:50, d:{en:'Fifty sites. Continents stop being separate stories.',es:'Cincuenta sitios. Los continentes dejan de ser historias separadas.',it:'Cinquanta siti. I continenti smettono di essere storie separate.'}},
 {n:'Philosopher', c:0, d:{en:'Every site on the map. And the understanding that the map was never the point.',es:'Todos los sitios del mapa. Y la comprensión de que el mapa nunca fue lo importante.',it:'Tutti i siti della mappa. E la consapevolezza che la mappa non era mai il punto.'}}
];

const KIT = [
 {en:'Numbered Explorer Passport',es:'Pasaporte del Explorador numerado',it:'Explorer Passport numerato'},
 {en:"World Explorer's Map",es:'Mapa Mundial del Explorador',it:'Mappa Mondiale dell’Esploratore'},
 {en:'Expedition journal of questions',es:'Diario de expedición con preguntas',it:'Diario di spedizione delle domande'},
 {en:'Brass compass & carabiner compass',es:'Brújula de latón y brújula mosquetón',it:'Bussola in ottone e bussola moschettone'},
 {en:'Flashlight for underground sites',es:'Linterna para sitios subterráneos',it:'Torcia per i siti sotterranei'},
 {en:'Personalised badge & exclusive stickers',es:'Insignia personalizada y pegatinas exclusivas',it:'Badge personalizzato e sticker esclusivi'},
 {en:'Explorer backpack',es:'Mochila del explorador',it:'Zaino dell’esploratore'},
 {en:'Welcome letter & instructions',es:'Carta de bienvenida e instrucciones',it:'Lettera di benvenuto e istruzioni'},
 {en:'QR access to films, interviews and deeper readings',es:'Acceso QR a vídeos, entrevistas y lecturas profundas',it:'Accesso QR a video, interviste e approfondimenti'}
];

const CODE = [
 {en:'Be curious',es:'Sé curioso',it:'Sii curioso'},
 {en:'Question everything',es:'Cuestiona todo',it:'Metti tutto in discussione'},
 {en:'Respect every culture',es:'Respeta cada cultura',it:'Rispetta ogni cultura'},
 {en:'Leave no trace',es:'No dejes rastro',it:'Non lasciare tracce'},
 {en:'Share knowledge',es:'Comparte el conocimiento',it:'Condividi la conoscenza'},
 {en:'Grow in awareness',es:'Crece en consciencia',it:'Cresci in consapevolezza'}
];

const DAYS = [
 {img:IMG.desk, t:{en:'Sarajevo',es:'Sarajevo',it:'Sarajevo'},
  s:{en:'The gateway to the Balkans',es:'La puerta a los Balcanes',it:'La porta dei Balcani'},
  b:[{en:'Arrival in Sarajevo and transfer to the hotel',es:'Llegada a Sarajevo y traslado al hotel',it:'Arrivo a Sarajevo e trasferimento in hotel'},
     {en:'Welcome briefing',es:'Briefing de bienvenida',it:'Briefing di benvenuto'},
     {en:'Explorer Kit presentation',es:'Presentación del Explorer Kit',it:'Presentazione dell’Explorer Kit'},
     {en:'Introduction to the adventure',es:'Introducción a la aventura',it:'Introduzione all’avventura'}]},
 {img:IMG.pyramid, t:{en:'Visoko',es:'Visoko',it:'Visoko'},
  s:{en:'The lost pyramids',es:'Las pirámides perdidas',it:'Le piramidi perdute'},
  b:[{en:'Pyramid of the Sun',es:'Pirámide del Sol',it:'Piramide del Sole'},
     {en:'Pyramid of the Moon',es:'Pirámide de la Luna',it:'Piramide della Luna'},
     {en:'Dragon Mound',es:'Túmulo del Dragón',it:'Tumulo del Drago'},
     {en:'Energy points and astronomical alignments, as described by local researchers',es:'Puntos energéticos y alineaciones astronómicas, según los investigadores locales',it:'Punti energetici e allineamenti astronomici, come descritti dai ricercatori locali'}]},
 {img:IMG.tunnel, t:{en:'Ravne Tunnels',es:'Túneles de Ravne',it:'Tunnel di Ravne'},
  s:{en:'The underground world',es:'El mundo subterráneo',it:'Il mondo sotterraneo'},
  b:[{en:'Explore the Ravne tunnel network',es:'Explora la red de túneles de Ravne',it:'Esplorazione della rete di tunnel di Ravne'},
     {en:'Photo mission and measurements',es:'Misión fotográfica y mediciones',it:'Missione fotografica e misurazioni'},
     {en:'Mysterious ceramic blocks and structures',es:'Misteriosos bloques y estructuras de cerámica',it:'Misteriosi blocchi e strutture ceramiche'},
     {en:'Workshop: how to tell facts from theories',es:'Taller: cómo distinguir hechos de teorías',it:'Workshop: come distinguere i fatti dalle teorie'}]},
 {img:IMG.head, t:{en:'Lepenski Vir',es:'Lepenski Vir',it:'Lepenski Vir'},
  s:{en:'The Danube people',es:'El pueblo del Danubio',it:'Il popolo del Danubio'},
  b:[{en:'Private visit',es:'Visita privada',it:'Visita privata'},
     {en:'The enigmatic sculptures',es:'Las esculturas enigmáticas',it:'Le sculture enigmatiche'},
     {en:'Archaeoastronomy of the site',es:'Arqueoastronomía del sitio',it:'Archeoastronomia del sito'},
     {en:'Connections with other ancient cultures',es:'Conexiones con otras culturas antiguas',it:'Connessioni con altre culture antiche'}]},
 {img:IMG.pillars, t:{en:'Vinča',es:'Vinča',it:'Vinča'},
  s:{en:'The civilization that wrote?',es:'¿La civilización que escribió?',it:'La civiltà che scriveva?'},
  b:[{en:'Visit to the Vinča site and museum',es:'Visita al sitio y museo de Vinča',it:'Visita al sito e al museo di Vinča'},
     {en:'Symbols and possible proto-writing',es:'Símbolos y posible proto-escritura',it:'Simboli e possibile proto-scrittura'},
     {en:'Advanced metallurgy',es:'Metalurgia avanzada',it:'Metallurgia avanzata'},
     {en:'Interactive workshop: “do symbols really tell a language?”',es:'Taller interactivo: «¿los símbolos cuentan realmente un idioma?»',it:'Workshop interattivo: «i simboli raccontano davvero una lingua?»'}]},
 {img:IMG.tablet, t:{en:'Tărtăria',es:'Tărtăria',it:'Tărtăria'},
  s:{en:'The enigmatic tablets — Romania',es:'Las tablillas enigmáticas — Rumanía',it:'Le tavolette enigmatiche — Romania'},
  b:[{en:'Visit to the Tărtăria area and museum',es:'Visita a la zona y museo de Tărtăria',it:'Visita all’area e al museo di Tărtăria'},
     {en:'The famous tablets',es:'Las famosas tablillas',it:'Le famose tavolette'},
     {en:'Writing? Religious symbols? Calendar?',es:'¿Escritura? ¿Símbolos religiosos? ¿Calendario?',it:'Scrittura? Simboli religiosi? Calendario?'},
     {en:'Discussion and analysis of the competing theories',es:'Debate y análisis de las teorías en disputa',it:'Discussione e analisi delle teorie a confronto'}]},
 {img:IMG.gold, t:{en:'Varna',es:'Varna',it:'Varna'},
  s:{en:'The oldest gold in the world — Bulgaria',es:'El oro más antiguo del mundo — Bulgaria',it:'L’oro più antico del mondo — Bulgaria'},
  b:[{en:'Visit to the Varna Necropolis',es:'Visita a la Necrópolis de Varna',it:'Visita alla Necropoli di Varna'},
     {en:'A 6,000-year-old treasure',es:'Un tesoro de 6.000 años',it:'Un tesoro di 6.000 anni'},
     {en:'How did they master such advanced metallurgy?',es:'¿Cómo dominaron una metalurgia tan avanzada?',it:'Come padroneggiarono una metallurgia così avanzata?'},
     {en:'Closing ceremony and certificate',es:'Ceremonia de clausura y certificado',it:'Cerimonia di chiusura e certificato'}]},
 {img:IMG.hero, t:{en:'Departure',es:'Salida',it:'Partenza'},
  s:{en:'And the map you take home',es:'Y el mapa que te llevas a casa',it:'E la mappa che porti a casa'},
  b:[{en:'Breakfast and final debrief',es:'Desayuno y debrief final',it:'Colazione e debrief finale'},
     {en:'Your passport stamped, your journal filled',es:'Tu pasaporte sellado, tu diario lleno',it:'Il tuo passaporto timbrato, il tuo diario pieno'},
     {en:'Transfer and departure',es:'Traslado y salida',it:'Trasferimento e partenza'},
     {en:'The next question begins at home',es:'La siguiente pregunta empieza en casa',it:'La prossima domanda comincia a casa'}]}
];

const INCLUDED = [
 {en:'7 nights in 4★ hotels with breakfast',es:'7 noches en hoteles 4★ con desayuno',it:'7 notti in hotel 4★ con colazione'},
 {en:'All internal transfers',es:'Todos los traslados internos',it:'Tutti i trasferimenti interni'},
 {en:'Expert guide for the entire tour',es:'Guía experto durante todo el tour',it:'Guida esperta per l’intero tour'},
 {en:'Entrance fees to sites and museums',es:'Entradas a sitios y museos',it:'Ingressi a siti e musei'},
 {en:'Meetings with local archaeologists, geologists and researchers',es:'Encuentros con arqueólogos, geólogos e investigadores locales',it:'Incontri con archeologi, geologi e ricercatori locali'},
 {en:'Exclusive Explorer Kit',es:'Explorer Kit exclusivo',it:'Explorer Kit esclusivo'},
 {en:'Professional photo service',es:'Servicio fotográfico profesional',it:'Servizio fotografico professionale'},
 {en:'Group mini documentary',es:'Mini documental del grupo',it:'Mini documentario di gruppo'},
 {en:'Basic travel insurance',es:'Seguro de viaje básico',it:'Assicurazione di viaggio base'}
];

const WHY = [
 {en:'Small groups, premium quality',es:'Grupos pequeños, calidad premium',it:'Gruppi piccoli, qualità premium'},
 {en:'Exclusive access to unique sites',es:'Acceso exclusivo a sitios únicos',it:'Accessi esclusivi a siti unici'},
 {en:'Experts and researchers by your side',es:'Expertos e investigadores a tu lado',it:'Esperti e ricercatori al tuo fianco'},
 {en:'Storytelling and real adventure',es:'Narrativa y aventura real',it:'Storytelling e avventura vera'},
 {en:'Energy, passion and connection',es:'Energía, pasión y conexión',it:'Energia, passione e connessione'},
 {en:'Discover. Live. Transform.',es:'Descubre. Vive. Transforma.',it:'Scopri. Vivi. Trasforma.'},
 {en:'Come back changed',es:'Vuelve distinto',it:'Torna diverso'},
 {en:'A community, not a customer list',es:'Una comunidad, no una lista de clientes',it:'Una community, non una lista clienti'}
];

const FAQ = [
 {q:{en:'Do I have to believe in “alternative” theories to come?',es:'¿Tengo que creer en teorías «alternativas» para venir?',it:'Devo credere alle teorie «alternative» per partecipare?'},
  a:{en:'No — and we would rather you did not arrive with a fixed position at all. We present the evidence, the mainstream reading and the contested interpretations side by side, clearly labelled. Sceptics tend to enjoy these expeditions most.',
     es:'No, y preferimos que no llegues con una posición fija. Presentamos las pruebas, la lectura académica dominante y las interpretaciones discutidas, una junto a otra y claramente etiquetadas. Los escépticos suelen ser quienes más disfrutan.',
     it:'No, anzi: preferiamo che tu non arrivi con una posizione già presa. Presentiamo le prove, la lettura accademica prevalente e le interpretazioni contestate, affiancate e chiaramente distinte. Gli scettici sono spesso quelli che si divertono di più.'}},
 {q:{en:'Is the Explorer Passport included in every expedition?',es:'¿El Pasaporte del Explorador está incluido en cada expedición?',it:'Il Passaporto dell’Esploratore è incluso in ogni spedizione?'},
  a:{en:'Yes. The first expedition you book includes your numbered passport, the world map and the full kit. Every following expedition adds new stamps and new pages to the same passport.',
     es:'Sí. La primera expedición que reservas incluye tu pasaporte numerado, el mapa mundial y el kit completo. Cada expedición siguiente añade nuevos sellos y páginas al mismo pasaporte.',
     it:'Sì. La prima spedizione che prenoti include il passaporto numerato, la mappa mondiale e il kit completo. Ogni spedizione successiva aggiunge nuovi timbri e nuove pagine allo stesso passaporto.'}},
 {q:{en:'How physically demanding is an expedition?',es:'¿Qué exigencia física tiene una expedición?',it:'Quanto è impegnativa fisicamente una spedizione?'},
  a:{en:'Moderate. Expect several hours of walking a day on uneven ground, some underground sections and early starts for light. No technical climbing. Tell us about any limitation and we will adapt what we can.',
     es:'Moderada. Cuenta con varias horas de caminata diaria por terreno irregular, algunos tramos subterráneos y madrugones para aprovechar la luz. Sin escalada técnica. Cuéntanos cualquier limitación y adaptaremos lo posible.',
     it:'Moderata. Prevedi diverse ore di cammino al giorno su terreno irregolare, alcuni tratti sotterranei e sveglie presto per la luce. Nessuna arrampicata tecnica. Segnalaci ogni limitazione e adatteremo il possibile.'}},
 {q:{en:'What language are the expeditions run in?',es:'¿En qué idioma se realizan las expediciones?',it:'In che lingua si svolgono le spedizioni?'},
  a:{en:'English, Spanish and Italian, depending on the departure. Tell us your preference in the form and we will confirm which groups are running in your language.',
     es:'Inglés, español e italiano, según la salida. Indícanos tu preferencia en el formulario y te confirmamos qué grupos salen en tu idioma.',
     it:'Inglese, spagnolo e italiano, a seconda della partenza. Indicaci la tua preferenza nel modulo e ti confermiamo quali gruppi partono nella tua lingua.'}},
 {q:{en:'Why are the groups so small?',es:'¿Por qué los grupos son tan pequeños?',it:'Perché i gruppi sono così piccoli?'},
  a:{en:'Because the whole method depends on conversation. Eight to twelve people can stand around one researcher and actually argue with them. Forty cannot.',
     es:'Porque todo el método depende de la conversación. Ocho o doce personas pueden rodear a un investigador y discutir de verdad con él. Cuarenta, no.',
     it:'Perché tutto il metodo si regge sulla conversazione. Otto o dodici persone possono stare intorno a un ricercatore e discuterci davvero. Quaranta no.'}},
 {q:{en:'Are flights included?',es:'¿Están incluidos los vuelos?',it:'I voli sono inclusi?'},
  a:{en:'International flights are not included. Everything on the ground — hotels, transfers, entrances, guides, the kit — is. We can advise on the best arrival times for the group.',
     es:'Los vuelos internacionales no están incluidos. Todo lo terrestre —hoteles, traslados, entradas, guías, el kit— sí. Podemos aconsejarte los mejores horarios de llegada para el grupo.',
     it:'I voli internazionali non sono inclusi. Tutto il resto a terra — hotel, trasferimenti, ingressi, guide, kit — sì. Possiamo consigliarti gli orari di arrivo migliori per il gruppo.'}}
];

/* ------------------------------------------------------------
   3. I18N ENGINE
------------------------------------------------------------ */
let LANG = (localStorage.getItem('lct_lang')) ||
           (['en','es','it'].includes((navigator.language||'en').slice(0,2).toLowerCase())
             ? (navigator.language||'en').slice(0,2).toLowerCase() : 'en');

const t  = k => (I18N[LANG] && I18N[LANG][k]) || I18N.en[k] || k;
const tx = o => (o && (o[LANG] || o.en)) || '';
const el = (s,r=document) => r.querySelector(s);
const els= (s,r=document) => [...r.querySelectorAll(s)];

function applyI18n(){
  document.documentElement.lang = LANG;
  els('[data-i18n]').forEach(n=>{ n.innerHTML = t(n.dataset.i18n); });
  els('[data-i18n-ph]').forEach(n=>{ n.placeholder = t(n.dataset.i18nPh); });
  renderAll();
}

function setLang(l){
  LANG = l;
  localStorage.setItem('lct_lang', l);
  els('.lang button').forEach(b=>b.classList.toggle('on', b.dataset.lang===l));
  document.body.style.opacity = '.45';
  setTimeout(()=>{ applyI18n(); document.body.style.opacity=''; }, 180);
}

/* ------------------------------------------------------------
   4. RENDERERS
------------------------------------------------------------ */
function renderMarquee(){
  const w = [t('met.w1'),t('jou.w2'),t('met.w2'),t('lev.w1'),t('met.w3'),t('jou.w3')];
  const words = ['Explore','Observe','Question','Connect','Transform'];
  let html='';
  for(let i=0;i<2;i++){
    words.forEach((_,j)=>{
      html += `<span>${tx(STEPS[j].t)}<em>✦</em></span>`;
    });
  }
  el('#mqTrack').innerHTML = html;
}

function renderSteps(){
  el('#steps').innerHTML = STEPS.map((s,i)=>`
    <article class="step reveal" data-d="${Math.min(i,4)}">
      <div class="step-n">0${i+1}</div>
      <h3>${tx(s.t)}</h3>
      <p>${tx(s.d)}</p>
    </article>`).join('');
}

let activeCat = 'all';
function renderChips(){
  const keys = ['all','meg','civ','astro','sacred','deep'];
  el('#chips').innerHTML = keys.map(k=>{
    const col = k==='all' ? 'var(--gold)' : CATS[k].c;
    const lab = k==='all' ? t('map.all') : t('cat.'+k);
    return `<button class="chip ${k===activeCat?'on':''}" data-cat="${k}" style="--c:${col}">
      <i style="color:${col}"></i>${lab}</button>`;
  }).join('');
  els('#chips .chip').forEach(b=>b.addEventListener('click',()=>{
    activeCat = b.dataset.cat; renderChips(); renderAtlas();
  }));
}

function renderAtlas(){
  const q = (el('#siteSearch')?.value || '').trim().toLowerCase();
  const list = SITES.filter(s=>{
    const okCat = activeCat==='all' || s.c===activeCat;
    const hay = (s.n + ' ' + tx(s.k) + ' ' + tx(s.q)).toLowerCase();
    return okCat && (!q || hay.includes(q));
  });
  el('#atlasCount').textContent = list.length;
  el('#atlasGrid').innerHTML = list.length ? list.map((s,i)=>`
    <article class="site" style="--c:${CATS[s.c].c};animation-delay:${Math.min(i*22,420)}ms">
      <div class="site-cat"><i></i>${t('cat.'+s.c)}</div>
      <h3>${s.n}</h3>
      <div class="cty">${tx(s.k)}</div>
      <p class="q">“${tx(s.q)}”</p>
    </article>`).join('')
    : `<p class="empty">— ${t('map.count')} 0 —</p>`;
}

function renderFlips(){
  el('#flips').innerHTML = FLIPS.map((f,i)=>`
    <div class="flip reveal" data-d="${i}" tabindex="0" role="button">
      <div class="flip-f">
        <img src="${f.img}" alt="">
        <span class="flip-turn">↻</span>
        <div class="flip-loc">${f.loc}</div>
        <h3>“${tx(f.q)}”</h3>
      </div>
      <div class="flip-b">
        <span class="flip-turn">↺</span>
        <div class="tag">${t('jou.tag')}</div>
        <p>${tx(f.a)}</p>
      </div>
    </div>`).join('');
  els('.flip').forEach(f=>{
    const go = ()=>f.classList.toggle('on');
    f.addEventListener('click', go);
    f.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(); }});
  });
}

function renderLadder(){
  el('#ladder').innerHTML = LEVELS.map((l,i)=>`
    <article class="rung reveal" data-d="${Math.min(i,4)}" data-pct="${l.c?Math.round(l.c/70*100):100}">
      <div class="rung-n">0${i+1}</div>
      <div>
        <h3>${l.n}</h3>
        <p>${tx(l.d)}</p>
      </div>
      <div class="rung-c">
        <b>${l.c ? l.c : '∞'}</b>
        <span>${l.c ? t('lev.sites') : t('lev.all')}</span>
      </div>
      <i class="rung-bar"></i>
    </article>`).join('');
}

function renderLists(){
  el('#kitList').innerHTML  = KIT.map(k=>`<li>${tx(k)}</li>`).join('');
  el('#codeList').innerHTML = CODE.map(k=>`<li>${tx(k)}</li>`).join('');
  el('#incList').innerHTML  = INCLUDED.map(k=>`<li>${tx(k)}</li>`).join('');
  el('#whyList').innerHTML  = WHY.map(k=>`<li>${tx(k)}</li>`).join('');
}

function renderDays(){
  el('#days').innerHTML = DAYS.map((d,i)=>`
    <article class="day reveal">
      <button class="day-h" aria-expanded="false">
        <span class="day-n">${t('exp.itinT').split(' ')[0]} ${String(i+1).padStart(2,'0')}</span>
        <span class="day-t">${tx(d.t)}<span class="day-s">${tx(d.s)}</span></span>
        <span class="day-x">+</span>
      </button>
      <div class="day-b">
        <div class="day-in">
          <img src="${d.img}" alt="" loading="lazy">
          <ul>${d.b.map(b=>`<li>${tx(b)}</li>`).join('')}</ul>
        </div>
      </div>
    </article>`).join('');
  els('.day').forEach(d=>{
    const h = el('.day-h',d), b = el('.day-b',d);
    h.addEventListener('click',()=>{
      const open = d.classList.toggle('on');
      h.setAttribute('aria-expanded', open);
      b.style.maxHeight = open ? b.scrollHeight+'px' : '0px';
    });
  });
}

function renderFaq(){
  el('#faq').innerHTML = FAQ.map(f=>`
    <div class="qa reveal">
      <button class="qa-h" aria-expanded="false">${tx(f.q)}<i>+</i></button>
      <div class="qa-b"><p>${tx(f.a)}</p></div>
    </div>`).join('');
  els('.qa').forEach(qa=>{
    const h = el('.qa-h',qa), b = el('.qa-b',qa);
    h.addEventListener('click',()=>{
      const open = qa.classList.toggle('on');
      h.setAttribute('aria-expanded', open);
      b.style.maxHeight = open ? b.scrollHeight+'px' : '0px';
    });
  });
}

function renderFormOpts(){
  const s = el('#fExp');
  s.innerHTML = `<option value="The Balkan Enigma">${t('exp.title')} — ${t('exp.f2v')}</option>
                 <option value="General">${t('join.optGeneral')}</option>`;
  el('#fLang').value = LANG==='es' ? 'Español' : LANG==='it' ? 'Italiano' : 'English';
}

function renderAll(){
  renderMarquee(); renderSteps(); renderChips(); renderAtlas();
  renderFlips(); renderLadder(); renderLists(); renderDays(); renderFaq(); renderFormOpts();
  renderDrawerNav();
  observeReveals(); observeLadder();
}

/* ------------------------------------------------------------
   5. INTERACTIONS
------------------------------------------------------------ */
let revealIO, ladderIO;
function observeReveals(){
  if(revealIO) revealIO.disconnect();
  revealIO = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); revealIO.unobserve(e.target); }});
  },{threshold:.14, rootMargin:'0px 0px -8% 0px'});
  els('.reveal').forEach(n=>revealIO.observe(n));
}
function observeLadder(){
  if(ladderIO) ladderIO.disconnect();
  ladderIO = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){
      const bar = el('.rung-bar', e.target);
      if(bar) setTimeout(()=>{ bar.style.width = e.target.dataset.pct+'%'; }, 220);
      ladderIO.unobserve(e.target);
    }});
  },{threshold:.4});
  els('.rung').forEach(n=>ladderIO.observe(n));
}

function counters(){
  const io = new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(!e.isIntersecting) return;
      const n = e.target, to = +n.dataset.to, suf = n.dataset.suffix;
      if(suf && !to){ n.textContent = suf; io.unobserve(n); return; }
      let cur = 0; const dur = 1500, t0 = performance.now();
      const tick = now=>{
        const p = Math.min((now-t0)/dur,1);
        cur = Math.round(to * (1-Math.pow(1-p,3)));
        n.textContent = cur + (p===1 && suf ? suf : '');
        if(p<1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      io.unobserve(n);
    });
  },{threshold:.6});
  els('.count').forEach(n=>io.observe(n));
}

function parallax(){
  if(innerWidth <= 860 || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const items = els('[data-parallax]');
  let ticking = false;
  const run = ()=>{
    const vh = innerHeight;
    items.forEach(n=>{
      const r = n.getBoundingClientRect();
      if(r.bottom < -200 || r.top > vh+200) return;
      const off = (r.top + r.height/2 - vh/2) * -parseFloat(n.dataset.parallax);
      const img = n.tagName==='FIGURE' ? n.querySelector('img') : n;
      if(img) img.style.transform = `translate3d(0,${off.toFixed(1)}px,0)`;
    });
    ticking = false;
  };
  addEventListener('scroll',()=>{ if(!ticking){ ticking=true; requestAnimationFrame(run); }},{passive:true});
  run();
}

function cursor(){
  const c = el('#cursor');
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  let x=0,y=0,cx=0,cy=0;
  addEventListener('mousemove',e=>{ x=e.clientX; y=e.clientY; },{passive:true});
  (function loop(){ cx+=(x-cx)*.18; cy+=(y-cy)*.18;
    c.style.transform=`translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover',e=>{
    c.classList.toggle('hot', !!e.target.closest('a,button,.flip,.site,.map-showcase,.exp-poster,input,select,textarea'));
  });
}

function magnetic(){
  if(!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  els('.magnetic').forEach(b=>{
    b.addEventListener('mousemove',e=>{
      const r=b.getBoundingClientRect();
      b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.22}px,${(e.clientY-r.top-r.height/2)*.32}px)`;
    });
    b.addEventListener('mouseleave',()=>{ b.style.transform=''; });
  });
}

function navBehaviour(){
  const nav = el('#nav'), bar = el('#scrollbar'), top = el('#totop');
  const secs = els('main section[id]');
  const links = els('.nav-links a');
  const onScroll = ()=>{
    const y = scrollY;
    nav.classList.toggle('stuck', y > 40);
    top.classList.toggle('on', y > innerHeight);
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h>0 ? (y/h*100) : 0) + '%';
    let cur = '';
    secs.forEach(s=>{ if(y >= s.offsetTop - innerHeight*0.35) cur = s.id; });
    links.forEach(a=>a.classList.toggle('active', a.getAttribute('href') === '#'+cur));
    els('#drawerNav a').forEach(a=>a.classList.toggle('active', a.dataset.sec === cur));
  };
  addEventListener('scroll', onScroll, {passive:true});
  onScroll();

}

/* ---------- mobile drawer ---------- */
const NAVITEMS = ['manifesto','method','atlas','journal','levels','passport','expedition','join'];

function renderDrawerNav(){
  el('#drawerNav').innerHTML = NAVITEMS.map((id,i)=>`
    <a href="#${id}" data-sec="${id}">
      <span class="dn-n">${String(i+1).padStart(2,'0')}</span>
      <span class="dn-t">${t(id==='join' ? 'nav.cta' : 'nav.'+id)}</span>
    </a>`).join('');
}

let drawerOpen = false, lastFocus = null;
function setDrawer(open){
  const d = el('#drawer'), b = el('#drawerBack'), burger = el('#burger');
  drawerOpen = open;
  d.classList.toggle('on', open);
  b.classList.toggle('on', open);
  burger.classList.toggle('on', open);
  d.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
  if(open){ lastFocus = document.activeElement; el('#drawerX').focus(); }
  else if(lastFocus){ lastFocus.focus(); lastFocus = null; }
}

function drawerBehaviour(){
  el('#burger').addEventListener('click', ()=>setDrawer(!drawerOpen));
  el('#drawerX').addEventListener('click', ()=>setDrawer(false));
  el('#drawerBack').addEventListener('click', ()=>setDrawer(false));
  el('#drawerNav').addEventListener('click', e=>{ if(e.target.closest('a')) setDrawer(false); });
  addEventListener('keydown', e=>{ if(e.key==='Escape' && drawerOpen) setDrawer(false); });
  // keep focus inside the drawer while it is open
  el('#drawer').addEventListener('keydown', e=>{
    if(e.key!=='Tab') return;
    const f = els('a[href],button:not([disabled])', el('#drawer'));
    if(!f.length) return;
    const first = f[0], last = f[f.length-1];
    if(e.shiftKey && document.activeElement===first){ e.preventDefault(); last.focus(); }
    else if(!e.shiftKey && document.activeElement===last){ e.preventDefault(); first.focus(); }
  });
  // close if the viewport grows past the mobile breakpoint
  addEventListener('resize', ()=>{ if(innerWidth > 1080 && drawerOpen) setDrawer(false); });
}

function actionBar(){
  const bar = el('#mbar');
  document.body.classList.add('has-bar');
  const onScroll = ()=>{ bar.classList.toggle('on', scrollY > innerHeight * 0.6 && !drawerOpen); };
  addEventListener('scroll', onScroll, {passive:true});
  onScroll();
}

function lightbox(){
  const lb = el('#lightbox'), img = el('img', lb);
  document.addEventListener('click',e=>{
    const fig = e.target.closest('[data-lightbox]');
    if(fig){ img.src = fig.dataset.lightbox; lb.classList.add('on'); document.body.style.overflow='hidden'; return; }
    if(e.target.closest('#lightbox')){ lb.classList.remove('on'); document.body.style.overflow=''; }
  });
  addEventListener('keydown',e=>{ if(e.key==='Escape'){ lb.classList.remove('on'); document.body.style.overflow=''; }});
}

function formHandler(){
  const f = el('#form'), note = el('#formNote'), btn = el('#formBtn');
  const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

  const say = (key, kind)=>{
    note.textContent = t(key);
    note.classList.toggle('ok', kind === 'ok');
    note.classList.toggle('bad', kind === 'bad');
  };

  const mailtoFallback = p =>{
    const body = [
      `Name: ${p.name}`, `Email: ${p.email}`,
      `Expedition: ${p.expedition}`, `Language: ${p.language}`,
      '', p.message || ''
    ].join('\n');
    location.href = 'mailto:info@lostcivilizationstours.com'
      + '?subject=' + encodeURIComponent('Expedition request — ' + p.expedition)
      + '&body=' + encodeURIComponent(body);
  };

  f.addEventListener('submit', async e=>{
    e.preventDefault();
    const d = new FormData(f);

    // bot filled the hidden field: pretend all is well, send nothing
    if((d.get('_gotcha') || '').trim()){ say('join.okSent','ok'); f.reset(); return; }

    const p = {
      name: (d.get('name')||'').trim(),
      email: (d.get('email')||'').trim(),
      expedition: d.get('expedition') || '',
      language: d.get('language') || '',
      message: (d.get('message')||'').trim()
    };

    const badName = p.name.length < 2, badMail = !EMAIL_RE.test(p.email);
    el('[name=name]', f).classList.toggle('err', badName);
    el('[name=email]', f).classList.toggle('err', badMail);
    if(badName || badMail){ say('join.err','bad'); return; }
    if(!el('#fConsent').checked){ say('join.consentErr','bad'); return; }

    // no endpoint configured yet — keep the form usable
    if(!FORM_ENDPOINT){ mailtoFallback(p); say('join.ok','ok'); return; }

    btn.disabled = true;
    const label = btn.textContent;
    btn.textContent = t('join.sending');
    say('join.sending');

    try{
      const res = await fetch(FORM_ENDPOINT, {
        method:'POST',
        headers:{ 'Content-Type':'application/json', 'Accept':'application/json' },
        body: JSON.stringify({
          ...p,
          _subject: 'Expedition request — ' + p.expedition,
          page_language: LANG,
          sent_at: new Date().toISOString()
        })
      });
      if(!res.ok) throw new Error('HTTP ' + res.status);
      f.reset();
      els('.err', f).forEach(n=>n.classList.remove('err'));
      say('join.okSent','ok');
    }catch(err){
      console.error('Form submission failed:', err);
      say('join.errNet','bad');
      mailtoFallback(p);
    }finally{
      btn.disabled = false;
      btn.textContent = label;
    }
  });

  // clear the error outline as soon as the visitor starts fixing it
  els('input,textarea,select', f).forEach(n=>
    n.addEventListener('input', ()=>n.classList.remove('err')));
}

function preloader(){
  const p = el('#preloader'), bar = el('#preBar');
  let v = 0;
  const iv = setInterval(()=>{ v = Math.min(v + Math.random()*18, 92); bar.style.width = v+'%'; }, 130);
  const done = ()=>{
    clearInterval(iv); bar.style.width='100%';
    setTimeout(()=>{ p.classList.add('done'); document.body.classList.add('ready'); }, 320);
  };
  if(document.readyState==='complete') setTimeout(done,500);
  else addEventListener('load',()=>setTimeout(done,450));
  setTimeout(done, 5200); // safety net
}

/* ------------------------------------------------------------
   6. BOOT
------------------------------------------------------------ */
document.addEventListener('DOMContentLoaded',()=>{
  el('#year').textContent = new Date().getFullYear();
  els('.lang button').forEach(b=>{
    b.addEventListener('click',()=>setLang(b.dataset.lang));
    b.classList.toggle('on', b.dataset.lang===LANG);
  });
  applyI18n();
  el('#siteSearch').addEventListener('input', renderAtlas);
  navBehaviour(); drawerBehaviour(); actionBar(); parallax(); cursor(); magnetic();
  lightbox(); formHandler(); counters(); preloader();
});
