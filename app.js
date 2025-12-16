// ===================================
// ANATOMIA CHE FOLLIA! - MAIN APP
// Tab Navigation & Module Logic
// ===================================

// ===== TAB NAVIGATION =====
function initTabNavigation() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const modules = document.querySelectorAll('.module');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.dataset.tab;

            // Update active tab button
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update active module
            modules.forEach(m => m.classList.remove('active'));
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// ===== MODULE 1: FLASHCARDS =====
const flashcardsData = [
    // Comparative Anatomy Concepts
    { term: "Omologia", definition: "Somiglianza strutturale tra organi di specie diverse dovuta ad un antenato comune. Esempio: l'ala di un pipistrello e il braccio umano hanno la stessa struttura ossea di base ma funzioni diverse.", category: "comparativa" },
    { term: "Analogia", definition: "Somiglianza funzionale tra strutture di organismi diversi non dovuta ad un antenato comune, ma a evoluzione convergente. Esempio: ali di uccelli e insetti.", category: "comparativa" },
    { term: "Evoluzione Convergente", definition: "Processo evolutivo per cui specie non imparentate sviluppano caratteristiche simili in risposta a pressioni selettive simili. Esempio: la forma idrodinamica di squali e delfini.", category: "evoluzione" },
    { term: "Evoluzione Divergente", definition: "Processo per cui specie con un antenato comune sviluppano caratteristiche diverse adattandosi a ambienti diversi. Esempio: gli arti anteriori dei mammiferi.", category: "evoluzione" },
    { term: "Strutture Vestigiali", definition: "Organi o strutture che hanno perso la loro funzione originale durante l'evoluzione ma sono ancora presenti. Esempio: appendice umana, coccige, muscoli auricolari.", category: "evoluzione" },
    { term: "Radiazione Adattativa", definition: "Rapida diversificazione evolutiva di un gruppo ancestrale in molte forme specializzate per sfruttare nicchie ecologiche diverse. Esempio: i fringuelli delle Galápagos.", category: "evoluzione" },

    // Skeletal System
    { term: "Endoscheletro", definition: "Scheletro interno tipico dei vertebrati, composto da ossa e cartilagine. Permette crescita continua, supporto muscolare efficiente e protezione degli organi interni.", category: "scheletrico" },
    { term: "Esoscheletro", definition: "Scheletro esterno presente negli artropodi (insetti, crostacei), fatto di chitina. Offre protezione ma limita la crescita, richiedendo mute periodiche.", category: "comparativa" },
    { term: "Cranio", definition: "Struttura ossea che protegge l'encefalo e forma il volto. Composto da neurocranio (protegge il cervello) e splancnocranio (scheletro facciale).", category: "scheletrico" },
    { term: "Mandibola", definition: "Osso mobile della mascella inferiore. Si articola con l'osso temporale del cranio e consente la masticazione. Deriva dal primo arco faringeo.", category: "scheletrico" },
    { term: "Mascella", definition: "Osso fisso che forma la parte superiore della bocca. Contiene i denti superiori e forma parte del palato e delle cavità nasali.", category: "scheletrico" },
    { term: "Vertebre", definition: "Ossa che compongono la colonna vertebrale. Proteggono il midollo spinale e supportano il peso corporeo. Si dividono in cervicali, toraciche, lombari, sacrali e coccigee.", category: "scheletrico" },
    { term: "Costole", definition: "Ossa piatte e curve che formano la gabbia toracica. Proteggono cuore e polmoni. Si articolano posteriormente con le vertebre toraciche e anteriormente con lo sterno.", category: "scheletrico" },
    { term: "Sterno", definition: "Osso piatto anteriore del torace a cui si attaccano le costole tramite cartilagini costali. Fa parte della gabbia toracica che protegge gli organi vitali.", category: "scheletrico" },
    { term: "Cinto Pettorale", definition: "Struttura scheletrica che collega gli arti anteriori al tronco. Nei mammiferi è composto da scapola e clavicola.", category: "scheletrico" },
    { term: "Cinto Pelvico", definition: "Struttura scheletrica che collega gli arti posteriori alla colonna vertebrale. Formato dall'osso iliaco, ischio e pube. Supporta il peso e protegge organi pelvici.", category: "scheletrico" },

    // Cardiovascular System
    { term: "Cuore a 2 Camere", definition: "Cuore dei pesci con un atrio e un ventricolo. Circolazione semplice: cuore → branchie → corpo → cuore. Il sangue passa una sola volta per il cuore in ogni ciclo.", category: "comparativa" },
    { term: "Cuore a 3 Camere", definition: "Cuore di anfibi e rettili con due atri e un ventricolo. Circolazione doppia incompleta con parziale mescolamento di sangue ossigenato e deossigenato nel ventricolo.", category: "comparativa" },
    { term: "Cuore a 4 Camere", definition: "Cuore di uccelli e mammiferi con due atri e due ventricoli separati. Circolazione doppia completa: separazione totale tra sangue ossigenato e deossigenato, massima efficienza.", category: "comparativa" },
    { term: "Atrio Destro", definition: "Camera superiore destra del cuore che riceve sangue deossigenato dal corpo attraverso le vene cave superiore e inferiore.", category: "comparativa" },
    { term: "Ventricolo Destro", definition: "Camera inferiore destra del cuore che pompa sangue deossigenato ai polmoni attraverso l'arteria polmonare per l'ossigenazione.", category: "comparativa" },
    { term: "Atrio Sinistro", definition: "Camera superiore sinistra del cuore che riceve sangue ossigenato dai polmoni attraverso le vene polmonari.", category: "comparativa" },
    { term: "Ventricolo Sinistro", definition: "Camera inferiore sinistra del cuore, la più muscolosa. Pompa sangue ossigenato a tutto il corpo attraverso l'aorta con grande pressione.", category: "comparativa" },
    { term: "Valvola Tricuspide", definition: "Valvola con tre lembi situata tra atrio destro e ventricolo destro. Impedisce il reflusso del sangue dal ventricolo all'atrio durante la sistole.", category: "comparativa" },
    { term: "Valvola Mitrale", definition: "Valvola bicuspide (due lembi) situata tra atrio sinistro e ventricolo sinistro. Impedisce il reflusso del sangue durante la contrazione ventricolare.", category: "comparativa" },
    { term: "Aorta", definition: "Arteria principale e più grande del corpo. Origina dal ventricolo sinistro e distribuisce sangue ossigenato a tutto il corpo attraverso le sue ramificazioni.", category: "comparativa" },
    { term: "Arteria Polmonare", definition: "Arteria che trasporta sangue deossigenato dal ventricolo destro ai polmoni per l'ossigenazione. È l'unica arteria che trasporta sangue povero di ossigeno.", category: "comparativa" },
    { term: "Vena Cava", definition: "Grandi vene che riportano sangue deossigenato al cuore. La vena cava superiore raccoglie sangue dalla parte superiore del corpo, quella inferiore dalla parte inferiore.", category: "comparativa" },
    { term: "Capillari", definition: "Vasi sanguigni microscopici dove avviene lo scambio di ossigeno, nutrienti e rifiuti tra sangue e tessuti. Hanno pareti sottilissime (un solo strato di cellule).", category: "comparativa" },

    // Respiratory System
    { term: "Branchie", definition: "Organi respiratori dei pesci e larve di anfibi. Estraggono ossigeno disciolto nell'acqua. Composte da lamelle branchiali altamente vascolarizzate.", category: "comparativa" },
    { term: "Polmoni", definition: "Organi respiratori interni dei tetrapodi che permettono lo scambio gassoso con l'aria. Si sono evoluti da vesciche natatorie dei pesci ancestrali.", category: "comparativa" },
    { term: "Alveoli", definition: "Minuscole strutture a sacco nei polmoni dei mammiferi dove avviene lo scambio gassoso. Un polmone umano contiene circa 300 milioni di alveoli, fornendo enorme superficie.", category: "comparativa" },
    { term: "Trachea", definition: "Condotto principale per il passaggio dell'aria verso i polmoni. Rinforzata da anelli cartilaginei a forma di C che impediscono il collasso durante la respirazione.", category: "comparativa" },
    { term: "Bronchi", definition: "Ramificazioni principali della trachea che entrano nei polmoni destro e sinistro. Si dividono ulteriormente in bronchi sempre più piccoli (bronchioli).", category: "comparativa" },
    { term: "Diaframma", definition: "Muscolo a forma di cupola esclusivo dei mammiferi che separa torace da addome. Contraendosi, aumenta il volume toracico permettendo l'inspirazione.", category: "comparativa" },

    // Pharyngeal Arches
    { term: "Archi Faringei", definition: "Strutture embrionali presenti in tutti i vertebrati durante lo sviluppo. Nei pesci diventano branchie, nei tetrapodi formano strutture di testa e collo (mandibola, osso ioide, laringe).", category: "comparativa" },
    { term: "Primo Arco Faringeo", definition: "Anche detto arco mandibolare. Forma la mandibola, la mascella, i muscoli della masticazione e gli ossicini dell'orecchio (martello e incudine).", category: "comparativa" },
    { term: "Secondo Arco Faringeo", definition: "Anche detto arco ioideo. Forma l'osso ioide, la staffa (ossicino dell'orecchio) e i muscoli facciali per l'espressione.", category: "comparativa" },
    { term: "Fessure Faringee", definition: "Aperture tra gli archi faringei. Nei pesci diventano fessure branchiali funzionali. Nei mammiferi, solo la prima persiste come canale uditivo esterno.", category: "comparativa" },

    // Development & Phylogeny
    { term: "Notocorda", definition: "Struttura di supporto dorsale flessibile presente in tutti gli embrioni dei cordati. Nei vertebrati viene sostituita dalla colonna vertebrale durante lo sviluppo.", category: "evoluzione" },
    { term: "Cordati", definition: "Phylum di animali che possiedono, almeno durante lo sviluppo embrionale: notocorda, cordone nervoso dorsale, fessure faringee e coda post-anale. Include vertebrati e alcuni invertebrati.", category: "evoluzione" },
    { term: "Filogenesi", definition: "Studio delle relazioni evolutive tra gli organismi. Rappresentata con alberi filogenetici che mostrano l'antenato comune e le ramificazioni evolutive.", category: "evoluzione" },
    { term: "Ontogenesi", definition: "Sviluppo individuale di un organismo dalla fecondazione alla forma adulta. Spesso riflette aspetti della storia evolutiva (la ontogenesi ricapitola la filogenesi).", category: "evoluzione" },

    // Additional Anatomical Terms
    { term: "Osso Ioide", definition: "Unico osso del corpo umano non articolato con altri. A forma di ferro di cavallo, situato nel collo. Supporta la lingua e serve per deglutizione e fonazione. Deriva dal secondo arco faringeo.", category: "scheletrico" },
    { term: "Vertebre Cervicali", definition: "Prime 7 vertebre della colonna vertebrale nella regione del collo. Permettono i movimenti della testa. La prima (atlante) e la seconda (epistrofeo) sono specializzate.", category: "scheletrico" },
    { term: "Vertebre Toraciche", definition: "12 vertebre che si articolano con le costole. Formano la parte posteriore della gabbia toracica e hanno faccette articolari per le costole.", category: "scheletrico" },
    { term: "Vertebre Lombari", definition: "5 vertebre robuste nella regione lombare (parte bassa della schiena). Supportano la maggior parte del peso corporeo e permettono movimenti di flessione e rotazione del tronco.", category: "scheletrico" },
    { term: "Sacro", definition: "Osso triangolare formato dalla fusione di 5 vertebre sacrali. Si articola lateralmente con le ossa del bacino formando l'articolazione sacro-iliaca. Parte del cinto pelvico.", category: "scheletrico" },
    { term: "Coccige", definition: "Osso finale della colonna vertebrale, formato dalla fusione di 3-5 vertebre coccigee. Rappresenta una coda vestigiale nei primati, evidenza dell'evoluzione.", category: "scheletrico" },
    { term: "Scapola", definition: "Osso piatto triangolare della spalla, parte del cinto pettorale. Fornisce attacco per numerosi muscoli del braccio e della spalla. Permette ampia gamma di movimenti dell'arto superiore.", category: "scheletrico" },
    { term: "Clavicola", definition: "Osso a forma di S che collega lo sterno alla scapola. Parte del cinto pettorale. Stabilizza la spalla e trasmette forze dall'arto superiore allo scheletro assiale.", category: "scheletrico" },
    { term: "Omero", definition: "Osso lungo del braccio tra spalla e gomito. Si articola superiormente con la scapola (articolazione gleno-omerale) e inferiormente con radio e ulna.", category: "scheletrico" },
    { term: "Radio", definition: "Osso dell'avambraccio sul lato del pollice. Ruota attorno all'ulna permettendo i movimenti di pronazione e supinazione della mano.", category: "scheletrico" },
    { term: "Ulna", definition: "Osso dell'avambraccio sul lato del mignolo. Più lungo del radio, forma il punto del gomito (olecrano) e si articola con l'omero.", category: "scheletrico" },
    { term: "Femore", definition: "Osso più lungo e robusto del corpo umano. Osso della coscia che si articola superiormente con il bacino (articolazione coxo-femorale) e inferiormente con tibia e rotula.", category: "scheletrico" },
    { term: "Tibia", definition: "Osso principale della gamba, più grande dei due (con la fibula). Sostiene la maggior parte del peso corporeo. Forma parte dell'articolazione del ginocchio e della caviglia.", category: "scheletrico" },
    { term: "Fibula", definition: "Osso sottile laterale della gamba. Non porta peso ma fornisce attacco per muscoli e stabilità alla caviglia. Si articola superiormente con la tibia.", category: "scheletrico" },
    { term: "Rotula", definition: "Osso sesamoide (dentro un tendine) situato anteriormente al ginocchio. Protegge l'articolazione e aumenta l'efficienza del muscolo quadricipite femorale.", category: "scheletrico" },
    { term: "Metameria", definition: "Organizzazione del corpo in segmenti ripetuti. Evidente nella colonna vertebrale dei vertebrati, dove ogni vertebra è un metomero. Riflette il piano corporeo ancestrale.", category: "evoluzione" },
    { term: "Simmetria Bilaterale", definition: "Tipo di simmetria corporea in cui l'organismo può essere diviso in due metà speculari lungo un piano mediano. Caratteristica di tutti i vertebrati e della maggior parte degli animali.", category: "comparativa" },
    { term: "Cefalizzazione", definition: "Concentrazione di organi sensoriali e nervosi nella regione anteriore (testa) dell'organismo. Più pronunciata negli animali con maggiore mobilità e complessità comportamentale.", category: "evoluzione" },
    { term: "Tetrapodi", definition: "Vertebrati con quattro arti (o loro discendenti). Include anfibi, rettili, uccelli e mammiferi. Si sono evoluti dai pesci con pinne lobate circa 370 milioni di anni fa.", category: "evoluzione" },
    { term: "Amnioti", definition: "Vertebrati terrestri i cui embrioni si sviluppano in un uovo amniotico (con amnios, corion, allantoide). Include rettili, uccelli e mammiferi. Completamente adattati alla vita terrestre.", category: "evoluzione" },
    { term: "Omeotermia", definition: "Capacità di mantenere costante la temperatura corporea indipendentemente dall'ambiente (animali a sangue caldo). Caratteristica di uccelli e mammiferi, richiede metabolismo elevato.", category: "comparativa" },
    { term: "Poichilotermia", definition: "Condizione in cui la temperatura corporea varia con l'ambiente (animali a sangue freddo). Caratteristica di pesci, anfibi e rettili. Metabolismo più basso ma dipendenza dall'ambiente.", category: "comparativa" },
    { term: "Adattamento", definition: "Caratteristica anatomica, fisiologica o comportamentale che aumenta la capacità di un organismo di sopravvivere e riprodursi nel suo ambiente. Risultato della selezione naturale.", category: "evoluzione" },
    { term: "Selezione Naturale", definition: "Meccanismo evolutivo proposto da Darwin. Gli individui con caratteristiche vantaggiose hanno maggiore successo riproduttivo, trasmettendo tali tratti alle generazioni successive.", category: "evoluzione" },
    { term: "Speciazione", definition: "Processo evolutivo attraverso cui si formano nuove specie da una specie ancestrale. Può avvenire per isolamento geografico, ecologico o riproduttivo.", category: "evoluzione" },
    { term: "Fossili Transizionali", definition: "Fossili che mostrano caratteristiche intermedie tra gruppi ancestrali e discendenti. Esempio: Archaeopteryx (rettile-uccello), Tiktaalik (pesce-tetrapode).", category: "evoluzione" },
    { term: "Organi Omologhi", definition: "Organi con la stessa origine embrionale e struttura base ma che possono avere funzioni diverse. Dimostrano discendenza comune. Esempio: ala di pipistrello, pinna di balena, braccio umano.", category: "comparativa" },
    { term: "Organi Analoghi", definition: "Organi con funzioni simili ma origine embrionale e struttura diverse. Risultato di evoluzione convergente. Esempio: ala di uccello e ala di insetto.", category: "comparativa" },
    { term: "Vertebrati", definition: "Sottophylum dei cordati caratterizzato dalla presenza di colonna vertebrale che sostituisce la notocorda. Include pesci, anfibi, rettili, uccelli e mammiferi.", category: "evoluzione" }
];

let currentCardIndex = 0;
let currentCategory = 'all';
let filteredCards = [...flashcardsData];

function initFlashcards() {
    setupFilters();
    setupFlashcardControls();
    setupKeyboardNavigation();
    displayCard(0);
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            filterCards();
        });
    });
}

function filterCards() {
    if (currentCategory === 'all') {
        filteredCards = [...flashcardsData];
    } else {
        filteredCards = flashcardsData.filter(card => card.category === currentCategory);
    }
    currentCardIndex = 0;
    displayCard(0);
}

function setupFlashcardControls() {
    const flashcard = document.getElementById('flashcard');
    const prevBtn = document.getElementById('prevCard');
    const nextBtn = document.getElementById('nextCard');

    flashcard.addEventListener('click', () => {
        flashcard.classList.toggle('flipped');
    });

    prevBtn.addEventListener('click', () => navigateCard(-1));
    nextBtn.addEventListener('click', () => navigateCard(1));
}

function setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        if (document.querySelector('#flashcards').classList.contains('active')) {
            if (e.key === 'ArrowLeft') navigateCard(-1);
            if (e.key === 'ArrowRight') navigateCard(1);
        }
    });
}

function navigateCard(direction) {
    currentCardIndex += direction;
    if (currentCardIndex < 0) currentCardIndex = filteredCards.length - 1;
    if (currentCardIndex >= filteredCards.length) currentCardIndex = 0;
    displayCard(currentCardIndex);
}

function displayCard(index) {
    const card = filteredCards[index];
    const flashcard = document.getElementById('flashcard');

    // Remove flip if present
    flashcard.classList.remove('flipped');

    // Update content
    document.getElementById('flashcardTerm').textContent = card.term;
    document.getElementById('flashcardDefinition').textContent = card.definition;
    document.getElementById('cardCounter').textContent = `${index + 1} / ${filteredCards.length}`;
}

// ===== MODULE 2: MATCHING GAME =====
const matchingBlocks = [
    {
        id: 1,
        icon: "🦴",
        title: "Ossa Cranio",
        pairs: [
            { structure: "Frontale", function: "Forma la fronte e il tetto delle orbite oculari" },
            { structure: "Parietale", function: "Forma le pareti laterali e il tetto del cranio" },
            { structure: "Temporale", function: "Contiene l'orecchio interno e si articola con la mandibola" },
            { structure: "Occipitale", function: "Forma la parte posteriore del cranio e la base, contiene il forame magno" },
            { structure: "Sfenoide", function: "Osso a farfalla alla base del cranio, contiene la sella turcica" },
            { structure: "Etmoide", function: "Forma parte del setto nasale e delle cavità nasali" },
            { structure: "Mandibola", function: "Unico osso mobile del cranio, forma la mascella inferiore" },
            { structure: "Mascella", function: "Forma la mascella superiore e parte del palato" },
            { structure: "Zigomatico", function: "Forma gli zigomi e parte dell'orbita oculare" },
            { structure: "Nasale", function: "Forma il ponte del naso" }
        ]
    },
    {
        id: 2,
        icon: "🫀",
        title: "Sistema Circolatorio",
        pairs: [
            { structure: "Atrio destro", function: "Riceve sangue deossigenato dal corpo via vena cava" },
            { structure: "Ventricolo destro", function: "Pompa sangue deossigenato ai polmoni" },
            { structure: "Atrio sinistro", function: "Riceve sangue ossigenato dai polmoni" },
            { structure: "Ventricolo sinistro", function: "Pompa sangue ossigenato a tutto il corpo" },
            { structure: "Valvola tricuspide", function: "Impedisce reflusso da ventricolo a atrio destro" },
            { structure: "Valvola mitrale", function: "Impedisce reflusso da ventricolo a atrio sinistro" },
            { structure: "Valvola polmonare", function: "Controlla flusso dal ventricolo destro all'arteria polmonare" },
            { structure: "Valvola aortica", function: "Controlla flusso dal ventricolo sinistro all'aorta" },
            { structure: "Aorta", function: "Arteria principale che distribuisce sangue al corpo" },
            { structure: "Arteria polmonare", function: "Trasporta sangue deossigenato ai polmoni" }
        ]
    },
    {
        id: 3,
        icon: "🫁",
        title: "Sistema Respiratorio",
        pairs: [
            { structure: "Trachea", function: "Condotto principale dell'aria, rinforzato da anelli cartilaginei" },
            { structure: "Bronchi", function: "Ramificazioni principali della trachea che entrano nei polmoni" },
            { structure: "Bronchioli", function: "Ramificazioni più piccole dei bronchi" },
            { structure: "Alveoli", function: "Sacche dove avviene lo scambio gassoso" },
            { structure: "Diaframma", function: "Muscolo che separa torace da addome, essenziale per respirazione" },
            { structure: "Pleura", function: "Membrana che riveste i polmoni e la cavità toracica" },
            { structure: "Laringe", function: "Contiene le corde vocali e regola il passaggio dell'aria" },
            { structure: "Faringe", function: "Condotto comune per aria e cibo, collega naso e bocca alla laringe" },
            { structure: "Epiglottide", function: "Cartilagine che chiude la trachea durante la deglutizione" },
            { structure: "Cavità nasali", function: "Riscaldano, umidificano e filtrano l'aria inspirata" }
        ]
    },
    {
        id: 4,
        icon: "🦷",
        title: "Archi Faringei",
        pairs: [
            { structure: "Primo arco faringeo", function: "Forma mandibola, mascella e muscoli masticatori" },
            { structure: "Secondo arco faringeo", function: "Forma osso ioide e muscoli facciali" },
            { structure: "Terzo arco faringeo", function: "Forma parte dell'osso ioide e muscoli faringei" },
            { structure: "Quarto arco faringeo", function: "Forma cartilagini laringee" },
            { structure: "Martello", function: "Ossicino dell'orecchio derivato dal primo arco" },
            { structure: "Incudine", function: "Ossicino dell'orecchio derivato dal primo arco" },
            { structure: "Staffa", function: "Ossicino dell'orecchio derivato dal secondo arco" },
            { structure: "Osso ioide", function: "Supporta la lingua, deriva dal secondo arco" },
            { structure: "Prima tasca faringea", function: "Forma la tuba uditiva" },
            { structure: "Seconda tasca faringea", function: "Forma le tonsille palatine" }
        ]
    },
    {
        id: 5,
        icon: "🦵",
        title: "Arti e Locomozione",
        pairs: [
            { structure: "Femore", function: "Osso più lungo del corpo, forma la coscia" },
            { structure: "Tibia", function: "Osso principale della gamba, porta peso" },
            { structure: "Fibula", function: "Osso laterale della gamba, stabilizza caviglia" },
            { structure: "Rotula", function: "Osso sesamoide del ginocchio, protegge articolazione" },
            { structure: "Omero", function: "Osso del braccio tra spalla e gomito" },
            { structure: "Radio", function: "Osso laterale dell'avambraccio, lato pollice" },
            { structure: "Ulna", function: "Osso mediale dell'avambraccio, forma gomito" },
            { structure: "Carpo", function: "Ossa del polso, permettono flessibilità" },
            { structure: "Metacarpo", function: "Ossa del palmo della mano" },
            { structure: "Falangi", function: "Ossa delle dita di mani e piedi" }
        ]
    },
    {
        id: 6,
        icon: "🧠",
        title: "Sistema Nervoso",
        pairs: [
            { structure: "Encefalo", function: "Centro di controllo del sistema nervoso, dentro il cranio" },
            { structure: "Midollo spinale", function: "Trasmette segnali tra encefalo e corpo, dentro colonna vertebrale" },
            { structure: "Cervelletto", function: "Coordina movimenti e mantiene equilibrio" },
            { structure: "Cervello", function: "Sede di coscienza, pensiero, memoria e sensazioni" },
            { structure: "Tronco encefalico", function: "Controlla funzioni vitali come respirazione e battito cardiaco" },
            { structure: "Nervi cranici", function: "12 paia di nervi che partono dall'encefalo" },
            { structure: "Nervi spinali", function: "31 paia di nervi che partono dal midollo spinale" },
            { structure: "Meningi", function: "Membrane protettive che rivestono encefalo e midollo" },
            { structure: "Liquido cerebrospinale", function: "Fluido che protegge e nutre il sistema nervoso centrale" },
            { structure: "Ipotalamo", function: "Regola temperatura, fame, sete e sistema endocrino" }
        ]
    },
    {
        id: 7,
        icon: "🍖",
        title: "Sistema Digestivo",
        pairs: [
            { structure: "Esofago", function: "Trasporta cibo dalla faringe allo stomaco" },
            { structure: "Stomaco", function: "Digerisce proteine con acido cloridrico ed enzimi" },
            { structure: "Intestino tenue", function: "Assorbe nutrienti, diviso in duodeno, digiuno e ileo" },
            { structure: "Intestino crasso", function: "Assorbe acqua e forma feci" },
            { structure: "Fegato", function: "Produce bile, metabolizza nutrienti, disintossica" },
            { structure: "Pancreas", function: "Produce enzimi digestivi e ormoni (insulina, glucagone)" },
            { structure: "Cistifellea", function: "Immagazzina e concentra bile prodotta dal fegato" },
            { structure: "Appendice", function: "Struttura vestigiale, può contenere tessuto linfoide" },
            { structure: "Duodeno", function: "Prima parte intestino tenue, riceve bile e succo pancreatico" },
            { structure: "Colon", function: "Parte principale dell'intestino crasso, assorbe acqua" }
        ]
    },
    {
        id: 8,
        icon: "🔬",
        title: "Evoluzione",
        pairs: [
            { structure: "Notocorda", function: "Struttura di supporto embrionale di tutti i cordati" },
            { structure: "Cordone nervoso dorsale", function: "Si sviluppa in midollo spinale nei vertebrati" },
            { structure: "Fessure faringee", function: "Diventano branchie in pesci, strutture di collo in tetrapodi" },
            { structure: "Coda post-anale", function: "Presente in embrione, vestigiale negli umani (coccige)" },
            { structure: "Strutture omologhe", function: "Stessa origine, funzioni diverse, dimostrano evoluzione" },
            { structure: "Strutture analoghe", function: "Origine diversa, stessa funzione, evoluzione convergente" },
            { structure: "Strutture vestigiali", function: "Hanno perso funzione originale, evidenza evoluzione" },
            { structure: "Fossili transizionali", function: "Forme intermedie tra gruppi ancestrali e moderni" },
            { structure: "Selezione naturale", function: "Meccanismo evolutivo proposto da Darwin" },
            { structure: "Speciazione", function: "Formazione di nuove specie da antenato comune" }
        ]
    },
    {
        id: 9,
        icon: "🐟",
        title: "Adattamenti Acquatici",
        pairs: [
            { structure: "Branchie", function: "Estraggono ossigeno disciolto nell'acqua" },
            { structure: "Pinne", function: "Permettono nuoto direzionale e manovra" },
            { structure: "Vescica natatoria", function: "Regola galleggiamento nei pesci ossei" },
            { structure: "Linea laterale", function: "Sistema sensoriale per vibrazioni nell'acqua" },
            { structure: "Opercolo", function: "Copre e protegge le branchie nei pesci ossei" },
            { structure: "Scaglie", function: "Proteggono il corpo riducendo attrito nell'acqua" },
            { structure: "Forma idrodinamica", function: "Riduce resistenza durante il nuoto" },
            { structure: "Pinna caudale", function: "Propulsione principale nel nuoto" },
            { structure: "Circolazione semplice", function: "Sangue passa una volta per cuore in ogni ciclo" },
            { structure: "Branchie in controcorrente", function: "Massimizza estrazione ossigeno dall'acqua" }
        ]
    },
    {
        id: 10,
        icon: "🦅",
        title: "Adattamenti Aerei",
        pairs: [
            { structure: "Ossa pneumatiche", function: "Ossa cave piene d'aria, riducono peso corpo" },
            { structure: "Sacchi aerei", function: "Estensioni polmoni, migliorano efficienza respiratoria" },
            { structure: "Carena sternale", function: "Estensione dello sterno per attacco muscoli volo" },
            { structure: "Penne", function: "Strutture leggere per volo e termoregolazione" },
            { structure: "Ali", function: "Arti anteriori modificati per generare portanza" },
            { structure: "Metabolismo elevato", function: "Fornisce energia necessaria per volo sostenuto" },
            { structure: "Cuore a 4 camere", function: "Separazione completa sangue, massima efficienza" },
            { structure: "Sistema respiratorio unidirezionale", function: "Flusso continuo aria attraverso polmoni" },
            { structure: "Assenza vescica urinaria", function: "Riduce peso corporeo per il volo" },
            { structure: "Vista acuta", function: "Essenziale per navigazione e caccia in volo" }
        ]
    }
];

let currentBlock = null;
let selectedStructure = null;
let selectedFunction = null;
let matchedPairs = new Set();

function initMatching() {
    renderBlocks();
    setupMatchingControls();
}

function renderBlocks() {
    const grid = document.getElementById('blocksGrid');
    grid.innerHTML = '';

    matchingBlocks.forEach(block => {
        const card = document.createElement('div');
        card.className = 'block-card';
        card.innerHTML = `
            <div class="block-icon">${block.icon}</div>
            <div class="block-title">${block.title}</div>
            <div class="block-count">${block.pairs.length} coppie</div>
        `;
        card.addEventListener('click', () => startGame(block));
        grid.appendChild(card);
    });
}

function startGame(block) {
    currentBlock = block;
    matchedPairs.clear();
    selectedStructure = null;
    selectedFunction = null;

    document.getElementById('blocksView').style.display = 'none';
    document.getElementById('gameView').style.display = 'block';
    document.getElementById('gameTitle').textContent = block.title;

    renderGamePairs();
}

function renderGamePairs() {
    const structuresCol = document.getElementById('structuresColumn');
    const functionsCol = document.getElementById('functionsColumn');

    structuresCol.innerHTML = '';
    functionsCol.innerHTML = '';

    // Shuffle pairs
    const shuffledPairs = [...currentBlock.pairs].sort(() => Math.random() - 0.5);
    const shuffledFunctions = shuffledPairs.map(p => p.function).sort(() => Math.random() - 0.5);

    shuffledPairs.forEach((pair, index) => {
        const structureItem = document.createElement('div');
        structureItem.className = 'matching-item';
        structureItem.textContent = pair.structure;
        structureItem.dataset.structure = pair.structure;
        structureItem.addEventListener('click', () => selectStructure(structureItem));
        structuresCol.appendChild(structureItem);
    });

    shuffledFunctions.forEach((func, index) => {
        const functionItem = document.createElement('div');
        functionItem.className = 'matching-item';
        functionItem.textContent = func;
        functionItem.dataset.function = func;
        functionItem.addEventListener('click', () => selectFunction(functionItem));
        functionsCol.appendChild(functionItem);
    });

    updateScore();
}

function selectStructure(element) {
    if (element.classList.contains('correct')) return;

    document.querySelectorAll('#structuresColumn .matching-item').forEach(item => {
        item.classList.remove('selected');
    });

    element.classList.add('selected');
    selectedStructure = element;

    if (selectedFunction) {
        checkMatch();
    }
}

function selectFunction(element) {
    if (element.classList.contains('correct')) return;

    document.querySelectorAll('#functionsColumn .matching-item').forEach(item => {
        item.classList.remove('selected');
    });

    element.classList.add('selected');
    selectedFunction = element;

    if (selectedStructure) {
        checkMatch();
    }
}

function checkMatch() {
    const structure = selectedStructure.dataset.structure;
    const func = selectedFunction.dataset.function;

    const correctPair = currentBlock.pairs.find(p => p.structure === structure && p.function === func);

    if (correctPair) {
        // Correct match
        selectedStructure.classList.add('correct');
        selectedFunction.classList.add('correct');
        matchedPairs.add(structure);
        updateScore();
    } else {
        // Incorrect match
        selectedStructure.classList.add('incorrect');
        selectedFunction.classList.add('incorrect');

        setTimeout(() => {
            selectedStructure.classList.remove('incorrect', 'selected');
            selectedFunction.classList.remove('incorrect', 'selected');
        }, 1000);
    }

    selectedStructure = null;
    selectedFunction = null;
}

function updateScore() {
    document.getElementById('matchingCurrentScore').textContent = `${matchedPairs.size} / ${currentBlock.pairs.length}`;

    if (matchedPairs.size === currentBlock.pairs.length) {
        setTimeout(() => {
            alert('🎉 Complimenti! Hai abbinato tutte le coppie!');
        }, 500);
    }
}

function setupMatchingControls() {
    document.getElementById('backToBlocks').addEventListener('click', () => {
        document.getElementById('blocksView').style.display = 'block';
        document.getElementById('gameView').style.display = 'none';
    });

    document.getElementById('resetGame').addEventListener('click', () => {
        if (currentBlock) {
            startGame(currentBlock);
        }
    });
}

// ===== MODULE 3: QUIZ =====
const quizData = [
    // Domande 1-20 (originali)
    {
        question: "Quale struttura è presente in TUTTI gli embrioni dei cordati?",
        options: ["Notocorda", "Colonna vertebrale", "Cranio", "Mascella"],
        correct: 0,
        explanation: "La notocorda è una struttura di supporto dorsale presente in tutti gli embrioni dei cordati. Nei vertebrati viene sostituita dalla colonna vertebrale durante lo sviluppo, ma è presente almeno nella fase embrionale in tutti i cordati."
    },
    {
        question: "Quale tipo di cuore hanno gli uccelli e i mammiferi?",
        options: ["Cuore a 2 camere", "Cuore a 3 camere", "Cuore a 4 camere", "Cuore a 5 camere"],
        correct: 2,
        explanation: "Uccelli e mammiferi hanno un cuore a 4 camere (2 atri e 2 ventricoli) che permette una circolazione doppia completa con separazione totale tra sangue ossigenato e deossigenato, fornendo la massima efficienza metabolica."
    },
    {
        question: "Le ali di uccelli e pipistrelli sono un esempio di:",
        options: ["Omologia", "Analogia", "Strutture vestigiali", "Metameria"],
        correct: 0,
        explanation: "Le ali di uccelli e pipistrelli sono strutture omologhe perché derivano dalla stessa struttura ancestrale (arto anteriore dei tetrapodi) e hanno la stessa organizzazione ossea di base, anche se si sono evolute indipendentemente per il volo."
    },
    {
        question: "Qual è la funzione principale del diaframma?",
        options: ["Digestione", "Circolazione", "Respirazione", "Filtrazione"],
        correct: 2,
        explanation: "Il diaframma è un muscolo esclusivo dei mammiferi che separa la cavità toracica da quella addominale. Contraendosi, aumenta il volume toracico permettendo l'inspirazione. È essenziale per una respirazione efficiente."
    },
    {
        question: "Da quale arco faringeo deriva la mandibola?",
        options: ["Primo arco", "Secondo arco", "Terzo arco", "Quarto arco"],
        correct: 0,
        explanation: "La mandibola deriva dal primo arco faringeo, anche chiamato arco mandibolare. Questo arco forma anche la mascella, i muscoli della masticazione e gli ossicini dell'orecchio medio (martello e incudine)."
    },
    {
        question: "Quale struttura nei pesci corrisponde ai polmoni nei tetrapodi?",
        options: ["Cuore", "Branchie", "Reni", "Fegato"],
        correct: 1,
        explanation: "Le branchie nei pesci sono gli organi respiratori che estraggono ossigeno dall'acqua, funzionalmente equivalenti ai polmoni dei tetrapodi che estraggono ossigeno dall'aria. Sono strutture analoghe per funzione ma hanno origini evolutive diverse."
    },
    {
        question: "Cos'è l'evoluzione convergente?",
        options: [
            "Specie imparentate che diventano diverse",
            "Specie non imparentate che sviluppano caratteristiche simili",
            "Estinzione di massa",
            "Formazione di fossili"
        ],
        correct: 1,
        explanation: "L'evoluzione convergente è il processo per cui specie non strettamente imparentate sviluppano caratteristiche simili in risposta a pressioni selettive simili. Esempio: la forma idrodinamica di squali (pesci) e delfini (mammiferi)."
    },
    {
        question: "Quante vertebre cervicali ha l'essere umano?",
        options: ["5", "7", "12", "33"],
        correct: 1,
        explanation: "L'essere umano ha 7 vertebre cervicali nella regione del collo. Interessante notare che questo numero è costante in quasi tutti i mammiferi, dalla giraffa al topo, nonostante le diverse lunghezze del collo."
    },
    {
        question: "Quale valvola cardiaca si trova tra atrio e ventricolo sinistro?",
        options: ["Tricuspide", "Mitrale", "Polmonare", "Aortica"],
        correct: 1,
        explanation: "La valvola mitrale (o bicuspide) si trova tra l'atrio sinistro e il ventricolo sinistro. Ha due lembi e impedisce il reflusso del sangue ossigenato dal ventricolo all'atrio durante la sistole ventricolare."
    },
    {
        question: "Cosa sono le strutture vestigiali?",
        options: [
            "Organi che si sono appena evoluti",
            "Organi che hanno perso la loro funzione originale",
            "Organi presenti solo negli embrioni",
            "Organi essenziali per la sopravvivenza"
        ],
        correct: 1,
        explanation: "Le strutture vestigiali sono organi o parti del corpo che hanno perso la loro funzione originale durante l'evoluzione ma sono ancora presenti. Esempi includono l'appendice umana, il coccige (coda vestigiale) e i muscoli auricolari."
    },
    {
        question: "Quale osso è l'unico del corpo umano a non articolarsi con altre ossa?",
        options: ["Rotula", "Osso ioide", "Sterno", "Coccige"],
        correct: 1,
        explanation: "L'osso ioide è l'unico osso del corpo umano che non si articola con nessun altro osso. A forma di ferro di cavallo, è sospeso da legamenti nel collo e supporta la lingua. Deriva dal secondo arco faringeo."
    },
    {
        question: "Dove avviene lo scambio gassoso nei polmoni dei mammiferi?",
        options: ["Trachea", "Bronchi", "Bronchioli", "Alveoli"],
        correct: 3,
        explanation: "Lo scambio gassoso nei polmoni dei mammiferi avviene negli alveoli, minuscole strutture a sacco alla fine dei bronchioli. Un polmone umano contiene circa 300 milioni di alveoli, fornendo un'enorme superficie per lo scambio di ossigeno e anidride carbonica."
    },
    {
        question: "Qual è la caratteristica principale degli amnioti?",
        options: [
            "Respirano con branchie",
            "Hanno uovo amniotico",
            "Vivono solo in acqua",
            "Hanno cuore a 2 camere"
        ],
        correct: 1,
        explanation: "Gli amnioti sono vertebrati i cui embrioni si sviluppano in un uovo amniotico protetto da membrane (amnios, corion, allantoide). Include rettili, uccelli e mammiferi. Questa caratteristica ha permesso la completa indipendenza dall'ambiente acquatico per la riproduzione."
    },
    {
        question: "Cosa dimostra la presenza di omologie tra diverse specie?",
        options: [
            "Evoluzione convergente",
            "Discendenza da un antenato comune",
            "Speciazione recente",
            "Adattamento all'ambiente"
        ],
        correct: 1,
        explanation: "La presenza di strutture omologhe (con la stessa origine embrionale e organizzazione di base) tra diverse specie dimostra che discendono da un antenato comune. È una delle prove più forti dell'evoluzione e delle relazioni filogenetiche."
    },
    {
        question: "Quale arteria trasporta sangue deossigenato?",
        options: ["Aorta", "Arteria polmonare", "Arteria carotide", "Arteria femorale"],
        correct: 1,
        explanation: "L'arteria polmonare è l'unica arteria del corpo che trasporta sangue deossigenato. Origina dal ventricolo destro e porta il sangue ai polmoni per l'ossigenazione. Tutte le altre arterie trasportano sangue ossigenato."
    },
    {
        question: "Cos'è la radiazione adattativa?",
        options: [
            "Estinzione di molte specie",
            "Rapida diversificazione di un gruppo in molte forme",
            "Mutazione genetica casuale",
            "Adattamento a un singolo ambiente"
        ],
        correct: 1,
        explanation: "La radiazione adattativa è la rapida diversificazione evolutiva di un gruppo ancestrale in molte forme specializzate per sfruttare diverse nicchie ecologiche. Esempio classico: i fringuelli delle Galápagos che Darwin studiò."
    },
    {
        question: "Quale struttura protegge il midollo spinale?",
        options: ["Costole", "Cranio", "Colonna vertebrale", "Sterno"],
        correct: 2,
        explanation: "Il midollo spinale è protetto dalla colonna vertebrale. Passa attraverso il forame vertebrale di ogni vertebra, formando un canale osseo continuo che protegge questa struttura nervosa vitale dalle lesioni."
    },
    {
        question: "I tetrapodi sono caratterizzati da:",
        options: [
            "Quattro arti o loro discendenti",
            "Quattro camere cardiache",
            "Quattro lobi cerebrali",
            "Quattro archi faringei"
        ],
        correct: 0,
        explanation: "I tetrapodi ('quattro piedi') sono vertebrati caratterizzati dalla presenza di quattro arti (o loro discendenti evolutivi anche se modificati). Include anfibi, rettili, uccelli e mammiferi. Si sono evoluti dai pesci con pinne lobate circa 370 milioni di anni fa."
    },
    {
        question: "Quale delle seguenti NON è una caratteristica dei cordati?",
        options: [
            "Notocorda",
            "Cordone nervoso dorsale",
            "Esoscheletro di chitina",
            "Fessure faringee"
        ],
        correct: 2,
        explanation: "L'esoscheletro di chitina è caratteristico degli artropodi (insetti, crostacei), non dei cordati. I cordati sono caratterizzati da: notocorda, cordone nervoso dorsale, fessure faringee e coda post-anale, presenti almeno durante lo sviluppo embrionale."
    },
    {
        question: "Qual è la funzione principale delle costole?",
        options: [
            "Supportare testa e collo",
            "Proteggere cuore e polmoni",
            "Collegare arti al tronco",
            "Produrre cellule sanguigne"
        ],
        correct: 1,
        explanation: "La funzione principale delle costole è proteggere gli organi vitali della cavità toracica, in particolare cuore e polmoni. Insieme allo sterno e alle vertebre toraciche, formano la gabbia toracica. Le costole hanno anche un ruolo importante nella respirazione."
    },

    // Domande 21-40 - Sistema Scheletrico Avanzato
    {
        question: "Quale osso del cranio contiene la sella turcica che ospita l'ipofisi?",
        options: ["Etmoide", "Sfenoide", "Temporale", "Frontale"],
        correct: 1,
        explanation: "L'osso sfenoide, situato alla base del cranio, contiene la sella turcica, una depressione che ospita la ghiandola ipofisi (pit uitaria). Questo osso ha forma di farfalla ed è centrale nell'anatomia cranica."
    },
    {
        question: "Quante vertebre toraciche possiede l'essere umano?",
        options: ["7", "12", "5", "10"],
        correct: 1,
        explanation: "L'essere umano ha 12 vertebre toraciche, ciascuna delle quali si articola con un paio di costole. Queste vertebre sono intermediate tra le cervicali e le lombari e formano la parte posteriore della gabbia toracica."
    },
    {
        question: "Quale struttura collega le costole allo sterno?",
        options: ["Legamenti costali", "Cartilagini costali", "Tendini costali", "Ossa costali"],
        correct: 1,
        explanation: "Le cartilagini costali sono strutture di cartilagine ialina che collegano le costole allo sterno anteriormente. Permettono flessibilità durante la respirazione e proteggono il torace dagli impatti."
    },
    {
        question: "Quale osso forma il 'gomito' sporgente?",
        options: ["Radio", "Omero", "Ulna", "Carpo"],
        correct: 2,
        explanation: "L'ulna, tramite il suo processo chiamato olecrano, forma la prominenza ossea del gomito. Questo processo si inserisce nella fossa olecranica dell'omero quando il braccio è esteso."
    },
    {
        question: "Quale articolazione è la più mobile del corpo umano?",
        options: ["Ginocchio", "Anca", "Spalla", "Polso"],
        correct: 2,
        explanation: "L'articolazione della spalla (gleno-omerale) è la più mobile del corpo umano, permettendo movimenti in tutti i piani. Questa mobilità, tuttavia, la rende anche più suscettibile a lussazioni."
    },
    {
        question: "Il sacro è formato dalla fusione di quante vertebre?",
        options: ["3", "4", "5", "6"],
        correct: 2,
        explanation: "Il sacro è formato dalla fusione di 5 vertebre sacrali. Si articola superiormente con la quinta vertebra lombare e lateralmente con le ossa iliache, formando le articolazioni sacro-iliache."
    },
    {
        question: "Quale osso del piede è più comunemente fratturato?",
        options: ["Calcagno", "Astragalo", "Scafoide", "Cuboide"],
        correct: 0,
        explanation: "Il calcagno (osso del tallone) è l'osso del piede più frequentemente fratturato, solitamente a causa di cadute dall'alto. È il più grande osso del tarso e supporta gran parte del peso corporeo."
    },
    {
        question: "Quante ossa compongono il carpo (polso) umano?",
        options: ["6", "7", "8", "10"],
        correct: 2,
        explanation: "Il carpo umano è composto da 8 ossa disposte in due file: prossimale (scafoide, semilunare, piramidale, pisiforme) e distale (trapezio, trapezoide, capitato, uncinato)."
    },
    {
        question: "Quale osso non fa parte del neurocranio?",
        options: ["Parietale", "Frontale", "Mandibola", "Occipitale"],
        correct: 2,
        explanation: "La mandibola fa parte dello splancnocranio (scheletro facciale), non del neurocranio. Il neurocranio è formato da frontale, parietali, temporali, occipitale, sfenoide ed etmoide."
    },
    {
        question: "La prima vertebra cervicale, l'atlante, si caratterizza per:",
        options: [
            "Avere il processo odontoideo",
            "Non avere corpo vertebrale",
            "Essere la più grande vertebra",
            "Articolarsi con le costole"
        ],
        correct: 1,
        explanation: "L'atlante (C1) è unico perché non ha un vero corpo vertebrale. Forma un anello che supporta il cranio e permette il movimento di flessione ed estensione della testa (annuire)."
    },

    // Domande 41-60 - Sistema Cardiovascolare e Circolatorio
    {
        question: "Nei rettili, come i coccodrilli, il cuore presenta:",
        options: [
            "2 camere separate",
            "3 camere con setto incompleto",
            "4 camere funzionalmente separate",
            "5 camere"
        ],
        correct: 2,
        explanation: "I coccodrilli sono unici tra i rettili per avere un cuore con 4 camere quasi completamente separate, simile a quello di uccelli e mammiferi, anche se mantengono il forame di Panizza che può permettere un certo mescolamento."
    },
    {
        question: "Quale vena riporta sangue ossigenato al cuore?",
        options: ["Vena cava", "Vena polmonare", "Vena porta", "Vena giugulare"],
        correct: 1,
        explanation: "Le vene polmonari sono le uniche vene del corpo che trasportano sangue ossigenato. Riportano il sangue dai polmoni all'atrio sinistro dopo che è stato ossigenato negli alveoli."
    },
    {
        question: "La circolazione portale epatica trasporta sangue:",
        options: [
            "Dal fegato al cuore",
            "Dall'intestino al fegato",
            "Dal cuore al fegato",
            "Dal fegato all'intestino"
        ],
        correct: 1,
        explanation: "La vena porta epatica trasporta sangue ricco di nutrienti dall'intestino al fegato per il metabolismo. Questo sistema portale permette al fegato di processare i nutrienti assorbiti prima che raggiungano la circolazione sistemica."
    },
    {
        question: "Quale struttura fetale devia il sangue dai polmoni non funzionanti?",
        options: ["Forame ovale", "Dotto arterioso", "Entrambe", "Nessuna"],
        correct: 2,
        explanation: "Nel feto, sia il forame ovale (tra gli atri) che il dotto arterioso (tra arteria polmonare e aorta) deviano il sangue dai polmoni non funzionanti. Entrambe le strutture si chiudono dopo la nascita."
    },
    {
        question: "Quale camera cardiaca ha le pareti muscolari più spesse?",
        options: ["Atrio destro", "Atrio sinistro", "Ventricolo destro", "Ventricolo sinistro"],
        correct: 3,
        explanation: "Il ventricolo sinistro ha le pareti muscolari più spesse perché deve pompare sangue a tutto il corpo contro una resistenza maggiore, generando pressioni fino a 120 mmHg."
    },
    {
        question: "Nei pesci, dopo aver lasciato il cuore, il sangue va prima a:",
        options: ["Cervello", "Branchie", "Corpo", "Reni"],
        correct: 1,
        explanation: "Nei pesci con circolazione semplice, il sangue deossigenato lascia il cuore e va direttamente alle branchie per l'ossigenazione, poi fluisce al resto del corpo prima di tornare al cuore."
    },
    {
        question: "Il nodo seno-atriale, pacemaker naturale del cuore, si trova in:",
        options: ["Ventricolo sinistro", "Atrio destro", "Atrio sinistro", "Ventricolo destro"],
        correct: 1,
        explanation: "Il nodo seno-atriale si trova nella parete dell'atrio destro, vicino allo sbocco della vena cava superiore. Genera spontaneamente impulsi elettrici che regolano il ritmo cardiaco."
    },
    {
        question: "Quale caratteristica distingue le arterie dalle vene?",
        options: [
            "Presenza di valvole",
            "Direzione del flusso sanguigno",
            "Spessore della parete",
            "Tutte le precedenti"
        ],
        correct: 3,
        explanation: "Le arterie hanno pareti più spesse e muscolarizzate, portano sangue dal cuore, e generalmente non hanno valvole (eccetto alla base). Le vene hanno pareti più sottili, portano sangue al cuore, e hanno valvole per prevenire il reflusso."
    },
    {
        question: "Negli anfibi adulti, la circolazione è:",
        options: [
            "Semplice",
            "Doppia completa",
            "Doppia incompleta",
            "Tripla"
        ],
        correct: 2,
        explanation: "Gli anfibi adulti hanno circolazione doppia incompleta con cuore a 3 camere. C'è separazione negli atri ma mescolamento parziale nel ventricolo singolo tra sangue ossigenato e deossigenato."
    },
    {
        question: "L'arco aortico negli uccelli si curva verso:",
        options: ["Destra", "Sinistra", "Entrambi i lati", "Nessuna curvatura"],
        correct: 0,
        explanation: "Negli uccelli, l'arco aortico si curva verso destra (arco aortico destro), a differenza dei mammiferi in cui si curva verso sinistra. Questa è una differenza anatomica fondamentale tra i due gruppi."
    },

    // Domande 61-80 - Sistema Respiratorio e Scambio Gassoso
    {
        question: "Quale adattamento permette agli uccelli di avere la respirazione più efficiente?",
        options: [
            "Alveoli più grandi",
            "Flusso unidirezionale dell'aria",
            "Polmoni più grandi",
            "Frequenza respiratoria elevata"
        ],
        correct: 1,
        explanation: "Gli uccelli hanno un sistema di sacchi aerei che permette un flusso unidirezionale continuo dell'aria attraverso i polmoni. Questo sistema permette lo scambio gassoso sia durante l'inspirazione che l'espirazione, massimizzando l'efficienza."
    },
    {
        question: "La respirazione cutanea è particolarmente importante in:",
        options: ["Rettili", "Uccelli", "Anfibi", "Mammiferi"],
        correct: 2,
        explanation: "Negli anfibi, specialmente nelle salamandre e nei giovani stadi, la pelle sottile e umida permette uno scambio gassoso significativo. Alcune salamandre sono interamente dipendenti dalla respirazione cutanea."
    },
    {
        question: "I sacchi aerei degli uccelli:",
        options: [
            "Partecipano allo scambio gassoso",
            "Servono solo a immagazzinare aria",
            "Facilitano la circolazione dell'aria nei polmoni",
            "Sono vestigiali"
        ],
        correct: 2,
        explanation: "I sacchi aerei degli uccelli non partecipano direttamente allo scambio gassoso, ma funzionano come mantici per far circolare l'aria unidirezionalmente attraverso i polmoni, dove avviene lo scambio."
    },
    {
        question: "Quale struttura impedisce al cibo di entrare nella trachea durante la deglutizione?",
        options: ["Faringe", "Epiglottide", "Ugola", "Laringe"],
        correct: 1,
        explanation: "L'epiglottide è una cartilagine a forma di foglia che si ripiega sulla laringe durante la deglutizione, dirigendo il cibo nell'esofago e impedendogli di entrare nella trachea."
    },
    {
        question: "Nei pesci, lo scambio gassoso avviene per:",
        options: [
            "Flusso co-corrente",
            "Flusso contro-corrente",
            "Diffusione semplice",
            "Trasporto attivo"
        ],
        correct: 1,
        explanation: "Le branchie dei pesci utilizzano un sistema a contro-corrente in cui l'acqua fluisce in direzione opposta al sangue nelle lamelle branchiali. Questo massimizza l'estrazione di ossigeno dall'acqua (fino all'80%)."
    },
    {
        question: "Quale gas ha la maggiore influenza sul controllo della respirazione nei mammiferi?",
        options: ["Ossigeno", "Anidride carbonica", "Azoto", "Monossido di carbonio"],
        correct: 1,
        explanation: "L'anidride carbonica (CO2) è il principale stimolo per la respirazione nei mammiferi. I chemocettori nel bulbo cerebrale rilevano l'aumento di CO2 (o diminuzione del pH) e aumentano la frequenza respiratoria."
    },
    {
        question: "La pleura è:",
        options: [
            "Un muscolo respiratorio",
            "Una membrana sierosa",
            "Un osso toracico",
            "Un vaso sanguigno"
        ],
        correct: 1,
        explanation: "La pleura è una membrana sierosa a doppio strato che riveste i polmoni (pleura viscerale) e la cavità toracica (pleura parietale). Il liquido pleurico tra i due strati riduce l'attrito durante la respirazione."
    },
    {
        question: "Quale animale ha sviluppato polmoni libro ('book lungs')?",
        options: ["Insetti", "Ragni", "Pesci", "Anfibi"],
        correct: 1,
        explanation: "I ragni e altri aracnidi hanno polmoni libro, strutture respiratorie con lamelle impilate come le pagine di un libro. Queste forniscono una grande superficie per lo scambio gassoso in animali terrestri."
    },
    {
        question: "Nei mammiferi acquatici come i delfini, il diaframma è:",
        options: [
            "Assente",
            "Vestigiale",
            "Particolarmente sviluppato",
            "Sostituito da altri muscoli"
        ],
        correct: 2,
        explanation: "I mammiferi acquatici hanno un diaframma particolarmente sviluppato e muscoloso per permettere inspirazioni ed espirazioni rapide e potenti quando emergono per respirare."
    },
    {
        question: "Le corde vocali si trovano nella:",
        options: ["Faringe", "Laringe", "Trachea", "Bronchi"],
        correct: 1,
        explanation: "Le corde vocali (pieghe vocali) si trovano nella laringe. La loro vibrazione durante il passaggio dell'aria produce i suoni che vengono poi modellati dalla faringe, bocca e naso per formare il linguaggio."
    },

    // Domande 81-100 - Embriologia e Sviluppo
    {
        question: "Il terzo arco faringeo contribuisce a formare:",
        options: [
            "Mandibola",
            "Parte dell'osso ioide",
            "Mascella",
            "Osso temporale"
        ],
        correct: 1,
        explanation: "Il terzo arco faringeo contribuisce a formare il corno maggiore e la parte inferiore del corpo dell'osso ioide, oltre a muscoli faringei importanti per la deglutizione."
    },
    {
        question: "Gli ossicini dell'orecchio medio derivano da:",
        options: [
            "Primo e secondo arco faringeo",
            "Terzo e quarto arco faringeo",
            "Solo primo arco",
            "Neurocranio"
        ],
        correct: 0,
        explanation: "Il martello e l'incudine derivano dal primo arco faringeo (mandibolare), mentre la staffa deriva dal secondo arco faringeo (ioideo). Questo dimostra la trasformazione evolutiva degli archi branchiali."
    },
    {
        question: "La notocorda negli umani adulti persiste come:",
        options: [
            "Midollo spinale",
            "Nucleo polposo dei dischi intervertebrali",
            "Legamento vertebrale posteriore",
            "Scompare completamente"
        ],
        correct: 1,
        explanation: "Negli umani adulti, la notocorda persiste come nucleo polposo, la parte centrale gelatinosa dei dischi intervertebrali. Questa è una struttura vestigiale della notocorda embrionale."
    },
    {
        question: "Il sacco vitellino nei mammiferi:",
        options: [
            "Contiene tuorlo nutritivo",
            "È completamente assente",
            "È presente ma non funzionale per nutrizione",
            "Fornisce nutrienti al feto"
        ],
        correct: 2,
        explanation: "Nei mammiferi, il sacco vitellino è presente nello sviluppo embrionale ma non contiene tuorlo. È importante per la formazione iniziale delle cellule del sangue e delle cellule germinali primordiali."
    },
    {
        question: "Quale struttura embrionale diventa la vescica urinaria?",
        options: ["Allantoide", "Amnios", "Corion", "Sacco vitellino"],
        correct: 0,
        explanation: "L'allantoide, una delle membrane extraembrionali, contribuisce a formare la vescica urinaria nei mammiferi. Nei rettili e uccelli, serve anche per lo stoccaggio dei rifiuti metabolici."
    },
    {
        question: "La cresta neurale embrionale dà origine a:",
        options: [
            "Solo neuroni",
            "Melanociti, gangli e cartilagine facciale",
            "Solo ossa del cranio",
            "Muscoli scheletrici"
        ],
        correct: 1,
        explanation: "La cresta neurale è una popolazione cellulare pluripotente che migra durante lo sviluppo e forma melanociti, neuroni e cellule gliali del sistema nervoso periferico, cartilagine e ossa facciali, e altri tessuti."
    },
    {
        question: "Il tubo neurale embrionale forma:",
        options: [
            "Sistema nervoso periferico",
            "Sistema nervoso centrale",
            "Sistema endocrino",
            "Sistema muscolare"
        ],
        correct: 1,
        explanation: "Il tubo neurale si sviluppa per formare tutto il sistema nervoso centrale: l'encefalo (dalla porzione anteriore) e il midollo spinale (dalla porzione posteriore)."
    },
    {
        question: "La somitogenesi produce:",
        options: [
            "Organi interni",
            "Segmenti metamerici",
            "Sistema nervoso",
            "Sistema circolatorio"
        ],
        correct: 1,
        explanation: "La somitogenesi è il processo di formazione dei somiti, segmenti metamerici del mesoderma parassiale che daranno origine alle vertebre, costole, muscolatura del tronco, e derma."
    },
    {
        question: "Quali membrane extraembrionali sono esclusive degli amnioti?",
        options: [
            "Sacco vitellino",
            "Amnios, corion e allantoide",
            "Solo amnios",
            "Solo corion"
        ],
        correct: 1,
        explanation: "Gli amnioti (rettili, uccelli, mammiferi) sono caratterizzati dalla presenza di tre membrane extraembrionali: amnios (protegge l'embrione), corion (scambio gassoso), e allantoide (stoccaggio rifiuti/ vascolarizzazione)."
    },
    {
        question: "La placenta nei mammiferi si forma da:",
        options: [
            "Solo tessuto materno",
            "Solo tessuto fetale",
            "Tessuto materno e corion fetale",
            "Allantoide"
        ],
        correct: 2,
        explanation: "La placenta è un organo temporaneo formato dall'interazione tra tessuto uterino materno (decidua) e il corion fetale (in particolare i villi coriali). Permette lo scambio di nutrienti, gas e rifiuti tra madre e feto."
    },

    // Domande 101-120 - Evoluzione, Filogenesi e Comparativa Avanzata
    {
        question: "Tiktaalik è un fossile importante perché mostra:",
        options: [
            "Transizione da pesci a tetrapodi",
            "Origine degli uccelli",
            "Origine dei mammiferi",
            "Estinzione dei dinosauri"
        ],
        correct: 0,
        explanation: "Tiktaalik è un fossile transizionale del Devoniano che mostra caratteristiche intermedie tra pesci e tetrapodi, come pinne con strutture ossee simili agli arti e un collo mobile, dimostrando la transizione dall'acqua alla terra."
    },
    {
        question: "Quale caratteristica NON è esclusiva dei mammiferi?",
        options: [
            "Ghiandole mammarie",
            "Pelo/pelliccia",
            "Cuore a 4 camere",
            "Diaframma"
        ],
        correct: 2,
        explanation: "Il cuore a 4 camere è presente sia negli uccelli che nei mammiferi (evoluzione convergente), mentre ghiandole mammarie, pelo e diaframma sono esclusivi dei mammiferi."
    },
    {
        question: "L'osso dentale che forma la mandibola nei mammiferi deriva da:",
        options: [
            "Neurocranio",
            "Primo arco faringeo",
            "Secondo arco faringeo",
            "Cartilagine di Meckel"
        ],
        correct: 1,
        explanation: "L'osso dentale, che forma l'intera mandibola nei mammiferi, deriva dal primo arco faringeo. Nei rettili, la mandibola è composta da più ossa, ma nei mammiferi solo il dentale persiste."
    },
    {
        question: "La presenza di penne è una sinapomorfia (carattere derivato condiviso) di:",
        options: [
            "Tutti i rettili",
            "Dinosauri teropodi e uccelli moderni",
            "Solo uccelli moderni",
            "Tutti i vertebrati volanti"
        ],
        correct: 1,
        explanation: "Le penne sono una sinapomorfia del clade che include i dinosauri teropodi (come velociraptor) e gli uccelli moderni, dimostrando che gli uccelli sono dinosauri piumati sopravvissuti."
    },
    {
        question: "Quale innovazione evolutiva ha permesso ai rettili di colonizzare completamente la terraferma?",
        options: [
            "Polmoni",
            "Uovo amniotico",
            "Arti",
            "Scaglie"
        ],
        correct: 1,
        explanation: "L'uovo amniotico, con le sue membrane protettive (amnios, corion, allantoide) e guscio, ha permesso ai rettili di riprodursi indipendentemente dall'acqua, conquistando ambienti terrestri aridi."
    },
    {
        question: "I marsupiali e i mammiferi placentati condividono un antenato comune ma hanno diversi:",
        options: [
            "Numero di camere cardiache",
            "Modalità riproduttive",
            "Numero di vertebre",
            "Tipo di respirazione"
        ],
        correct: 1,
        explanation: "Marsupiali e placentati condividono la maggior parte delle caratteristiche mammali ma differiscono nelle modalità riproduttive: i marsupiali partoriscono giovani molto immaturi che completano lo sviluppo nel marsupio."
    },
    {
        question: "Archaeopteryx è importante perché mostra caratteristiche di:",
        options: [
            "Pesci e anfibi",
            "Anfibi e rettili",
            "Rettili (dinosauri) e uccelli",
            "Uccelli e mammiferi"
        ],
        correct: 2,
        explanation: "Archaeopteryx è un fossile transizionale che mostra caratteristiche rettiliane (denti, artigli sulle ali, coda ossea lunga) e caratteristiche aviarie (penne asimmetriche per il volo), dimostrando l'origine dinosauriana degli uccelli."
    },
    {
        question: "La presenza di cloaca è caratteristica di:",
        options: [
            "Solo uccelli",
            "Monotremi, uccelli, rettili e anfibi",
            "Solo mammiferi primitivi",
            "Tutti i vertebrati"
        ],
        correct: 1,
        explanation: "La cloaca, una camera comune per i sistemi digestivo, urinario e riproduttivo, è presente in monotremi (ornitorinco ed echidna), uccelli, rettili e anfibi. I mammiferi placentati e marsupiali hanno aperture separate."
    },
    {
        question: "Quale caratteristica dei cetacei (balene, delfini) è un esempio di struttura vestigiale?",
        options: [
            "Pinne pettorali",
            "Piccole ossa pelviche",
            "Polmoni",
            "Pinna caudale"
        ],
        correct: 1,
        explanation: "I cetacei possiedono piccole ossa pelviche vestigiali interne che non si articolano con la colonna vertebrale, evidenza della loro origine da antenati terrestri quadrupedi con arti posteriori funzionali."
    },
    {
        question: "La metamorfosi negli anfibi rappresenta:",
        options: [
            "Ripetizione della filogenesi",
            "Transizione da vita acquatica a terrestre",
            "Cambiamento stagionale",
            "Processo di crescita normale"
        ],
        correct: 1,
        explanation: "La metamorfosi anfibiana (da girino acquatico con branchie ad adulto terrestre con polmoni) ricapitola in miniatura la transizione evolutiva dei vertebrati dall'acqua alla terra, con cambiamenti profondi nell'anatomia."
    },
    {
        question: "I serpenti hanno perso gli arti durante l'evoluzione, ma alcuni conservano:",
        options: [
            "Arti anteriori vestigiali",
            "Piccoli speroni pelvici vestigiali",
            "Pinne",
            "Nessuna traccia di arti"
        ],
        correct: 1,
        explanation: "Alcuni serpenti, particolarmente boa e pitoni, conservano piccoli speroni vestigiali derivati da ossa pelviche e femorali, evidenza dei loro antenati con arti. Sono più evidenti nei maschi e usati durante l'accoppiamento."
    },
    {
        question: "Quale gruppo di vertebrati ha la maggiore diversità di specie?",
        options: ["Mammiferi", "Uccelli", "Pesci", "Rettili"],
        correct: 2,
        explanation: "I pesci, con oltre 30.000 specie, rappresentano circa metà di tutte le specie di vertebrati. La loro diversificazione è iniziata oltre 500 milioni di anni fa e si è adattata a quasi ogni ambiente acquatico."
    },
    {
        question: "La dentizione eterodonte (denti di forme diverse) è caratteristica di:",
        options: [
            "Tutti i vertebrati",
            "Mammiferi",
            "Solo carnivori",
            "Solo erbivori"
        ],
        correct: 1,
        explanation: "I mammiferi hanno dentizione eterodonte con denti specializzati (incisivi, canini, premolari, molari) per diverse funzioni. La maggior parte degli altri vertebrati ha dentizione omodonte (denti tutti simili)."
    },
    {
        question: "Il lateral line system (linea laterale) nei pesci serve per:",
        options: [
            "Rilevare vibrazioni e movimenti nell'acqua",
            "Respirazione",
            "Galleggiamento",
            "Riproduzione"
        ],
        correct: 0,
        explanation: "La linea laterale è un sistema sensoriale meccanico nei pesci e anfibi acquatici che rileva vibrazioni, correnti e movimenti nell'acqua tramite neuromasti (cellule capelli). È essenziale per navigazione e caccia."
    },
    {
        question: "Quale adattamento NON è tipico degli animali che volano?",
        options: [
            "Riduzione del peso corporeo",
            "Aumento della massa muscolare pettorale",
            "Ingrossamento del sistema digestivo",
            "Metabolismo elevato"
        ],
        correct: 2,
        explanation: "Gli animali volanti tendono ad avere sistemi digestivi ridotti e efficienti per minimizzare il peso. Hanno invece muscolatura pettorale sviluppata, ossa leggere e metabolismo elevato per sostenere il volo."
    },
    {
        question: "La neotenia (mantenimento di caratteristiche giovanili nell'adulto) è evidente in:",
        options: [
            "Axolotl (salamandra)",
            "Coccodrilli",
            "Uccelli",
            "Serpenti"
        ],
        correct: 0,
        explanation: "L'axolotl è un esempio classico di neotenia: raggiunge la maturità sessuale mantenendo caratteristiche larvali come branchie esterne e vita acquatica, senza completare la metamorfosi a forma terrestre."
    },
    {
        question: "Quale NON è una funzione della coda nei vertebrati?",
        options: [
            "Bilancia mento durante locomozione",
            "Immagazzinamento di grassi",
            "Comunicazione sociale",
            "Fotosintesi"
        ],
        correct: 3,
        explanation: "Le code nei vertebrati hanno molteplici funzioni (bilanciamento, propulsione nel nuoto, immagazzinamento riserve, display sociale) ma mai fotosintesi, che è una funzione esclusiva di piante e alcuni microrganismi."
    },
    {
        question: "I ciclostomi (lamprede e missine) sono primitivi perché:",
        options: [
            "Mancano di mascelle",
            "Hanno solo cartilagine, non ossa",
            "Hanno un solo orifizio nasale",
            "Tutte le precedenti"
        ],
        correct: 3,
        explanation: "I ciclostomi sono vertebrati primitivi agnati (senza mascelle) con scheletro completamente cartilagineo, un singolo orifizio nasale mediano, e molte altre caratteristiche primitive. Rappresentano i vertebrati viventi più antichi."
    },
    {
        question: "L'elettrorecezione, capacità di rilevare campi elettrici, è presente in:",
        options: [
            "Tutti i pesci",
            "Squali, razze e alcuni pesci ossei",
            "Solo mammiferi acquatici",
            "Solo uccelli"
        ],
        correct: 1,
        explanation: "L'elettrorecezione è presente in squali, razze (attraverso le ampolle di Lorenzini), alcuni pesci ossei (come pesci elefante), e anche in alcuni mammiferi come l'ornitorinco. Permette di rilevare prede e navigare."
    },
    {
        question: "Quale affermazione sulla metameria (segmentazione del corpo) è corretta?",
        options: [
            "È presente solo negli invertebrati",
            "Nei vertebrati è evidente nelle vertebre, costole e muscolatura segmentaria",
            "È una caratteristica solo embrionale",
            "È presente solo nei pesci"
        ],
        correct: 1,
        explanation: "La metameria nei vertebrati è particolarmente evidente nella colonna vertebrale (vertebre ripetute), costole, muscolatura del tronco segmentaria (miotomi), e nervi spinali. Questa organizzazione riflette il piano corporeo ancestrale."
    }
];

let currentQuestionIndex = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let quizAnswered = false;

function initQuiz() {
    resetQuiz();
    displayQuestion();
    setupQuizControls();
}

function resetQuiz() {
    currentQuestionIndex = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;
    quizAnswered = false;
    document.getElementById('quizView').style.display = 'block';
    document.getElementById('resultsView').style.display = 'none';
}

function displayQuestion() {
    const question = quizData[currentQuestionIndex];
    quizAnswered = false;

    document.getElementById('currentQuestion').textContent = currentQuestionIndex + 1;
    document.getElementById('questionText').textContent = question.question;

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.addEventListener('click', () => selectAnswer(index));
        optionsContainer.appendChild(btn);
    });

    document.getElementById('explanation').style.display = 'none';
    document.getElementById('nextQuestion').style.display = 'none';
}

function selectAnswer(selectedIndex) {
    if (quizAnswered) return;

    quizAnswered = true;
    const question = quizData[currentQuestionIndex];
    const options = document.querySelectorAll('.option-btn');

    options.forEach((btn, index) => {
        btn.style.pointerEvents = 'none';
        if (index === question.correct) {
            btn.classList.add('correct');
        } else if (index === selectedIndex) {
            btn.classList.add('incorrect');
        }
    });

    if (selectedIndex === question.correct) {
        correctAnswers++;
    } else {
        incorrectAnswers++;
    }

    document.getElementById('explanationText').textContent = question.explanation;
    document.getElementById('explanation').style.display = 'block';
    document.getElementById('nextQuestion').style.display = 'block';
}

function setupQuizControls() {
    document.getElementById('nextQuestion').addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            displayQuestion();
        } else {
            showResults();
        }
    });

    document.getElementById('restartQuiz').addEventListener('click', () => {
        resetQuiz();
        displayQuestion();
    });
}

function showResults() {
    document.getElementById('quizView').style.display = 'none';
    document.getElementById('resultsView').style.display = 'block';

    const percentage = Math.round((correctAnswers / quizData.length) * 100);

    document.getElementById('scorePercentage').textContent = `${percentage}%`;
    document.getElementById('correctAnswers').textContent = correctAnswers;
    document.getElementById('incorrectAnswers').textContent = incorrectAnswers;

    // Update hero stats
    document.getElementById('quizScore').textContent = `${percentage}%`;
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initTabNavigation();
    initFlashcards();
    initMatching();
    initQuiz();
});
