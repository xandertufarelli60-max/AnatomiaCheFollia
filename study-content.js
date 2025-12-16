// ===================================
// STUDY CONTENT - ANATOMIA COMPARATA
// Educational chapters in Italian
// ===================================

const studyChapters = [
    {
        id: 1,
        title: "🐟 Pesci - Anatomia e Adattamenti Acquatici",
        content: `
            <h3>Caratteristiche Generali</h3>
            <p>I pesci sono i vertebrati più antichi e diversificati, con oltre 30.000 specie adattate a quasi ogni ambiente acquatico.</p>
            
            <h3>Sistema Scheletrico</h3>
            <ul>
                <li><strong>Scheletro:</strong> Cartilagineo (condroitti: squali, razze) o osseo (osteitti: maggior parte dei pesci)</li>
                <li><strong>Cranio:</strong> Acinesi (cranio fisso) nei pesci ossei</li>
                <li><strong>Pinne:</strong> Pettorali, pelviche, dorsali, anale, caudale per locomozione e stabilità</li>
                <li><strong>Colonna vertebrale:</strong> Vertebre ripetute con archi neurali ed emali</li>
            </ul>
            
            <h3>Sistema Circolatorio</h3>
            <ul>
                <li><strong>Cuore a 2 camere:</strong> 1 atrio + 1 ventricolo</li>
                <li><strong>Circolazione semplice:</strong> Cuore → Branchie (ossigenazione) → Corpo → Cuore</li>
                <li><strong>Sangue freddo:</strong> Temperatura corporea varia con l'ambiente (poichilotermi)</li>
            </ul>
            
            <h3>Sistema Respiratorio</h3>
            <ul>
                <li><strong>Branchie:</strong> Organi respiratori con lamelle per scambio gassoso</li>
                <li><strong>Opercolo:</strong> Copre branchie nei pesci ossei</li>
                <li><strong>Fessure branchiali:</strong> 5-7 aperture negli squali</li>
                <li><strong>Scambio contro-corrente:</strong> Massimizza estrazione ossigeno (80%)</li>
                <li><strong>Vescica natatoria:</strong> Organo per galleggiamento (derivato da polmoni primitivi)</li>
            </ul>
            
            <h3>Sistemi Sensoriali Specializzati</h3>
            <ul>
                <li><strong>Linea laterale:</strong> Rileva vibrazioni e correnti d'acqua</li>
                <li><strong>Elettrorecezione:</strong> Ampolle di Lorenzini negli squali</li>
                <li><strong>Olfatto sviluppato:</strong> Narici per chemorecezione</li>
            </ul>
        `
    },
    {
        id: 2,
        title: "🐸 Anfibi - La Transizione Acqua-Terra",
        content: `
            <h3>Caratteristiche Generali</h3>
            <p>Gli anfibi sono i primi vertebrati terrestri, ma mantengono dipendenza dall'acqua per riproduzione. Includono rane, rospi, salamandre e cecilie.</p>
            
            <h3>Sistema Scheletrico</h3>
            <ul>
                <li><strong>Arti tetrapodi:</strong> 4 arti con dita per locomozione terrestre</li>
                <li><strong>Cranio:</strong> Piatto e largo negli anuri (rane)</li>
                <li><strong>Colonna vertebrale:</strong> Ridotta negli anuri, lunga negli urodeli (salamandre)</li>
                <li><strong>Cinto pelvico:</strong> Fuso al sacro per supporto</li>
            </ul>
            
            <h3>Sistema Circolatorio</h3>
            <ul>
                <li><strong>Cuore a 3 camere:</strong> 2 atri + 1 ventricolo</li>
                <li><strong>Circolazione doppia incompleta:</strong> Parziale mescolamento sangue</li>
                <li><strong>Atrio destro:</strong> Riceve sangue deossigenato dal corpo</li>
                <li><strong>Atrio sinistro:</strong> Riceve sangue ossigenato da polmoni/pelle</li>
            </ul>
            
            <h3>Sistema Respiratorio</h3>
            <ul>
                <li><strong>Metamorfosi respiratoria:</strong> Branchie (girino) → Polmoni (adulto)</li>
                <li><strong>Polmoni semplici:</strong> Sacchi con pieghe limitate</li>
                <li><strong>Respirazione cutanea:</strong> 50% scambio gassoso attraverso pelle umida</li>
                <li><strong>Respirazione buccale:</strong> Pompaggio aria con bocca</li>
            </ul>
            
            <h3>Metamorfosi</h3>
            <ul>
                <li><strong>Larva acquatica:</strong> Branchie, coda, vita acquatica</li>
                <li><strong>Adulto terrestre:</strong> Polmoni, arti, perdita coda (anuri)</li>
                <li><strong>Controllo ormonale:</strong> Tiroxina induce metamorfosi</li>
            </ul>
        `
    },
    {
        id: 3,
        title: "🦎 Rettili - Conquista della Terraferma",
        content: `
            <h3>Caratteristiche Generali</h3>
            <p>I rettili sono i primi vertebrati completamente terrestri grazie all'uovo amniotico. Includono lucertole, serpenti, tartarughe, coccodrilli e tuatara.</p>
            
            <h3>Innovazioni Evolutive</h3>
            <ul>
                <li><strong>Uovo amniotico:</strong> Guscio, amnios, corion, allantoide - indipendenza dall'acqua</li>
                <li><strong>Pelle impermeabile:</strong> Scaglie cheratinizzate prevengono disidratazione</li>
                <li><strong>Reni metanefrici:</strong> Conservano acqua, escretano acido urico</li>
            </ul>
            
            <h3>Sistema Scheletrico</h3>
            <ul>
                <li><strong>Cranio:</strong> Un osso temporale con finestra (diapsidi)</li>
                <li><strong>Costole:</strong> Vertebre costali sviluppate</li>
                <li><strong>Carapace:</strong> Guscio osseo nelle tartarughe (fusione vertebre e costole)</li>
                <li><strong>Serpenti:</strong> 200-400 vertebre, senza arti (vestigiali in alcuni)</li>
            </ul>
            
            <h3>Sistema Circolatorio</h3>
            <ul>
                <li><strong>Cuore a 3 camere:</strong> 2 atri + 1 ventricolo parzialmente diviso</li>
                <li><strong>Coccodrilli:</strong> Cuore a 4 camere (unici tra rettili) con forame di Panizza</li>
                <li><strong>Separazione funzionale:</strong> Ridotto mescolamento sangue</li>
            </ul>
            
            <h3>Sistema Respiratorio</h3>
            <ul>
                <li><strong>Polmoni complessi:</strong> Setti interni aumentano superficie</li>
                <li><strong>Respirazione costale:</strong> Movimenti costole per ventilazione</li>
                <li><strong>Tartarughe:</strong> Respirazione diaframmatica modificata (guscio non si espande)</li>
            </ul>
        `
    },
    {
        id: 4,
        title: "🦅 Uccelli - Maestri del Volo",
        content: `
            <h3>Caratteristiche Generali</h3>
            <p>Gli uccelli sono dinosauri piumati sopravvissuti, altamente specializzati per il volo con adattamenti unici tra i vertebrati.</p>
            
            <h3>Adattamenti per il Volo</h3>
            <ul>
                <li><strong>Penne:</strong> Strutture leggere di cheratina per portanza e termoregolazione</li>
                <li><strong>Ossa pneumatiche:</strong> Cave, piene d'aria, riducono peso (50% più leggere)</li>
                <li><strong>Carena sternale:</strong> Cresta dello sterno per muscoli pettorali potenti</li>
                <li><strong>Assenza vescica:</strong> Riduce peso, urina mescolata con feci</li>
                <li><strong>Metabolismo elevato:</strong> Temperatura 40-42°C, supporta volo sostenuto</li>
            </ul>
            
            <h3>Sistema Scheletrico</h3>
            <ul>
                <li><strong>Cranio leggero:</strong> Fuso, becco corneo senza denti (riduce peso)</li>
                <li><strong>Colonna vertebrale:</strong> Vertebre fuse (sinsacro) per rigidità</li>
                <li><strong>Ali:</strong> Arti anteriori modificati con dita fuse</li>
                <li><strong>Osso del desiderio:</strong> Clavicole fuse (furcula) per flessibilità ali</li>
            </ul>
            
            <h3>Sistema Circolatorio</h3>
            <ul>
                <li><strong>Cuore a 4 camere:</strong> Separazione completa, massima efficienza</li>
                <li><strong>Arco aortico destro:</strong> A differenza dei mammiferi (sinistro)</li>
                <li><strong>Frequenza cardiaca elevata:</strong> 200-1000 bpm a riposo</li>
            </ul>
            
            <h3>Sistema Respiratorio</h3>
            <ul>
                <li><strong>Sacchi aerei:</strong> 9 sacchi estensioni polmoni, attraversano corpo e ossa</li>
                <li><strong>Flusso unidirezionale:</strong> Aria fluisce in una direzione attraverso polmoni</li>
                <li><strong>Scambio continuo:</strong> Ossigenazione durante inspirazione ED espirazione</li>
                <li><strong>Efficienza massima:</strong> Supporta volo ad alta quota</li>
            </ul>
        `
    },
    {
        id: 5,
        title: "🦁 Mammiferi - Diversificazione e Adattamenti",
        content: `
            <h3>Caratteristiche Generali</h3>
            <p>I mammiferi sono vertebrati endotermi con pelo, ghiandole mammarie e alta cura parentale. Includono oltre 6.000 specie adattate a ogni ambiente.</p>
            
            <h3>Caratteristiche Uniche</h3>
            <ul>
                <li><strong>Ghiandole mammarie:</strong> Producono latte per nutrire i piccoli</li>
                <li><strong>Pelo/Pelliccia:</strong> Termoregolazione e mimetismo</li>
                <li><strong>Diaframma:</strong> Muscolo esclusivo per respirazione efficiente</li>
                <li><strong>Dentizione eterodonte:</strong> Incisivi, canini, premolari, molari specializzati</li>
                <li><strong>Orecchio medio:</strong> 3 ossicini (martello, incudine, staffa)</li>
            </ul>
            
            <h3>Sistema Scheletrico</h3>
            <ul>
                <li><strong>Cranio:</strong> Cavità cranica espansa per cervello grande</li>
                <li><strong>Mandibola:</strong> Un solo osso (dentale) - articolazione dentale-squamosa</li>
                <li><strong>Vertebre cervicali:</strong> 7 in quasi tutti mammiferi (giraffa, balena, topo)</li>
                <li><strong>Arti:</strong> Diversificati - zampe, ali (pipistrelli), pinne (cetacei), mani (primati)</li>
            </ul>
            
            <h3>Sistema Circolatorio</h3>
            <ul>
                <li><strong>Cuore a 4 camere:</strong> 2 atri + 2 ventricoli completamente separati</li>
                <li><strong>Arco aortico sinistro:</strong> A differenza degli uccelli</li>
                <li><strong>Globuli rossi anucleati:</strong> Trasportano più ossigeno (eccetto cammelli)</li>
            </ul>
            
            <h3>Sistema Respiratorio</h3>
            <ul>
                <li><strong>Polmoni alveolari:</strong> 300 milioni alveoli nell'uomo</li>
                <li><strong>Diaframma:</strong> Separa torace da addome, permette pressione negativa</li>
                <li><strong>Laringe:</strong> Corde vocali per vocalizzazione complessa</li>
            </ul>
            
            <h3>Categorie Mammiferi</h3>
            <ul>
                <li><strong>Monotremi:</strong> Depongono uova (ornitorinco, echidna)</li>
                <li><strong>Marsupiali:</strong> Nascita precoce, sviluppo nel marsupio</li>
                <li><strong>Placentati:</strong> Placenta complessa, sviluppo intrauterino lungo</li>
            </ul>
        `
    },
    {
        id: 6,
        title: "🦴 Sistema Scheletrico Comparato",
        content: `
            <h3>Evoluzione dello Scheletro</h3>
            <p>Lo scheletro dei vertebrati mostra adattamenti progressivi dalla vita acquatica a terrestre e aerea.</p>
            
            <h3>Cranio</h3>
            <ul>
                <li><strong>Pesci:</strong> Cranio acinesi (fisso), molte ossa</li>
                <li><strong>Anfibi:</strong> Cranio largo e piatto</li>
                <li><strong>Rettili:</strong> Finestre temporali (diapsidi)</li>
                <li><strong>Uccelli:</strong> Leggero, fuso, becco</li>
                <li><strong>Mammiferi:</strong> Cavità cranica espansa, dentizione eterodonte</li>
            </ul>
            
            <h3>Arti</h3>
            <ul>
                <li><strong>Pinne (Pesci):</strong> Raggi ossei o cartilaginei</li>
                <li><strong>Arti tetrapodi:</strong> 1 omero/femore, 2 radio-ulna/tibia-fibula, carpali/tarsali, dita</li>
                <li><strong>Ali (Uccelli):</strong> Dita fuse, piume per portanza</li>
                <li><strong>Ali (Pipistrelli):</strong> Dita allungate, membrana di pelle</li>
                <li><strong>Pinne (Cetacei):</strong> Arti modificati, ossa all'interno</li>
            </ul>
        `
    },
    {
        id: 7,
        title: "❤️ Sistema Cardiovascolare Comparato",
        content: `
            <h3>Evoluzione del Cuore</h3>
            
            <h3>Cuore a 2 Camere (Pesci)</h3>
            <ul>
                <li>1 Atrio + 1 Ventricolo</li>
                <li>Circolazione semplice: Cuore → Branchie → Corpo → Cuore</li>
                <li>Bassa pressione sanguigna</li>
            </ul>
            
            <h3>Cuore a 3 Camere (Anfibi/Rettili)</h3>
            <ul>
                <li>2 Atri + 1 Ventricolo</li>
                <li>Circolazione doppia incompleta</li>
                <li>Mescolamento parziale sangue nel ventricolo</li>
            </ul>
            
            <h3>Cuore a 4 Camere (Uccelli/Mammiferi)</h3>
            <ul>
                <li>2 Atri + 2 Ventricoli</li>
                <li>Circolazione doppia completa</li>
                <li>Separazione totale sangue ossigenato/deossigenato</li>
                <li>Massima efficienza metabolica</li>
            </ul>
        `
    },
    {
        id: 8,
        title: "🫁 Sistema Respiratorio Comparato",
        content: `
            <h3>Adattamenti Respiratori</h3>
            
            <h3>Ambiente Acquatico</h3>
            <ul>
                <li><strong>Branchie:</strong> Lamelle vascolarizzate, scambio contro-corrente</li>
                <li><strong>Opercolo:</strong> Pompa acqua attraverso branchie</li>
                <li><strong>Efficienza:</strong> Estrazione 80% ossigeno disciolto</li>
            </ul>
            
            <h3>Transizione Acqua-Terra (Anfibi)</h3>
            <ul>
                <li><strong>Doppia respirazione:</strong> Polmoni semplici + pelle</li>
                <li><strong>Metamorfosi:</strong> Branchie larvali → polmoni adulti</li>
                <li><strong>Ventilazione buccale:</strong> Pompaggio aria con bocca</li>
            </ul>
            
            <h3>Ambiente Terrestre</h3>
            <ul>
                <li><strong>Rettili:</strong> Polmoni con setti interni, ventilazione costale</li>
                <li><strong>Uccelli:</strong> Sacchi aerei + flusso unidirezionale (massima efficienza)</li>
                <li><strong>Mammiferi:</strong> Alveoli + diaframma (ventilazione pressione negativa)</li>
            </ul>
        `
    },
    {
        id: 9,
        title: "🧬 Embriologia e Sviluppo",
        content: `
            <h3>Archi Faringei</h3>
            <p>Strutture embrionali presenti in tutti vertebrati - evidenza antenati acquatici.</p>
            <ul>
                <li><strong>Pesci:</strong> Sviluppano branchie funzionali</li>
                <li><strong>Tetrapodi:</strong> Formano strutture testa/collo (mandibola, osso ioide, laringe)</li>
                <li><strong>Primo arco:</strong> Mandibola, martello, incudine</li>
                <li><strong>Secondo arco:</strong> Osso ioide, staffa, muscoli facciali</li>
            </ul>
            
            <h3>Uova e Sviluppo</h3>
            <ul>
                <li><strong>Anamnioti (Pesci/Anfibi):</strong> Uova in acqua, senza membrane protettive</li>
                <li><strong>Amnioti (Rettili/Uccelli/Mammiferi):</strong> Uovo amniotico con guscio</li>
                <li><strong>Membrane extraembrionali:</strong> Amnios, corion, allantoide, sacco vitellino</li>
            </ul>
        `
    },
    {
        id: 10,
        title: "🌍 Evoluzione e Filogenesi",
        content: `
            <h3>Albero Evolutivo Vertebrati</h3>
            <ul>
                <li><strong>Ciclostomi:</strong> Agnati primitivi senza mascelle (lamprede, missine)</li>
                <li><strong>Pesci Cartilaginei:</strong> Condroitti (squali, razze)</li>
                <li><strong>Pesci Ossei:</strong> Osteitti (maggioranza pesci)</li>
                <li><strong>Tetrapodi:</strong> Quattro arti (anfibi, rettili, uccelli, mammiferi)</li>
                <li><strong>Amnioti:</strong> Uovo amniotico (rettili, uccelli, mammiferi)</li>
                <li><strong>Endotermi:</strong> Sangue caldo (uccelli, mammiferi)</li>
            </ul>
            
            <h3>Fossili Transizionali</h3>
            <ul>
                <li><strong>Tiktaalik:</strong> Pesce-tetrapode (370 milioni anni fa)</li>
                <li><strong>Archaeopteryx:</strong> Dinosauro-uccello (150 milioni anni fa)</li>
                <li><strong>Ambulocetus:</strong> Mammifero terrestre-cetaceo (50 milioni anni fa)</li>
            </ul>
            
            <h3>Radiazione Adattativa</h3>
            <ul>
                <li><strong>Pesci:</strong> Diversificazione in oceani, fiumi, laghi</li>
                <li><strong>Mammiferi:</strong> Esplosione dopo estinzione dinosauri (65 milioni anni fa)</li>
                <li><strong>Uccelli:</strong> 10.000 specie da dinosauri teropodi</li>
            </ul>
        `
    }
];
