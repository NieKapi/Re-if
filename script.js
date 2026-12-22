/* ==========================================================================
   Re:IF — Oficjalne Alternatywne Ścieżki Re:Zero (Hub + Full-Page Reader)
   ========================================================================== */

(() => {
  "use strict";

  // =========================================================================
  // KONFIGURACJA LINKÓW I PAMIĘCI
  // =========================================================================
  const SITE_LINKS = {
    main: "https://niekapi.github.io/Re-Counter/",
    rankings: "https://niekapi.github.io/Re-list/",
    quiz: "https://niekapi.github.io/Re-quiz/",
    cut: "https://niekapi.github.io/Re-cut/",
    if: "https://niekapi.github.io/Re-iF/",
    dle: "https://niekapi.github.io/Re-DLE/"
  };

  const STORAGE_KEYS = {
    read: "reif_read_v1",
    scope: "reif_scope_v1",
    audioVol: "recounter_audio_vol_v1",
    audioPaused: "recounter_audio_paused_v1",
    audioTrack: "recounter_audio_track_v1",
    audioTime: "recounter_audio_time_v1",
    audioTs: "recounter_audio_ts_v1"
  };

  const PLAYLIST = [
    { file: "assets/audio/Memento.mp3", title: "Memento", subtitle: "nonoc · Re:Zero S2 ED1" },
    { file: "assets/audio/Greatest_Battle.mp3", title: "Takt of Heroes", subtitle: "Re:Zero Battle OST" },
    { file: "assets/audio/Reweave.mp3", title: "Reweave", subtitle: "Konomi Suzuki · Re:Zero S3 OP" },
    { file: "assets/audio/NOX_LUX.mp3", title: "NOX LUX", subtitle: "MYTH & ROID · Re:Zero S3 ED" },
    { file: "assets/audio/Rondo_of_Love_and_Darkness.mp3", title: "Rondo of Love & Darkness", subtitle: "Kenichiro Suehiro · Re:Zero S1 OST" }
  ];

  // =========================================================================
  // 6 ŚCIEŻEK IF — PEŁNE, ROZBUDOWANE OPRACOWANIA + ŻART DLA LUST IF
  // =========================================================================
  const IF_ROUTES = [
    {
      id: "pride",
      shortName: "Pride",
      sinLabel: "PYCHA",
      jpTitle: "AYAMATSU · PRIMA APRILIS 2017",
      title: "Pride IF — Ścieżka Pychy",
      accent: "#e8453c",
      minSeason: 1,
      divergenceShort: "S1E01–E03 (Arc 1)",
      deathsShort: "10 000+ zgonów",
      readUrl: "https://witchculttranslation.com/wp-content/uploads/2019/02/ayamatsu-april-fools-2017.pdf",
      readSource: "Witch Cult Translations (PDF · EN)",
      cardImg: "assets/img/if/pride1.jpg",
      cardPos: "50% 18%",
      heroImg: "assets/img/if/pride1.jpg",
      heroPos: "50% 18%",
      secondImg: "assets/img/if/pride2.jpg",
      secondLayout: "wide",
      secondCaption: "Płonąca stolica Luguniki: Subaru Pychy wręczający koronę Emilii na oczach zszokowanego Reinharda — w otoczeniu Elsy, Meili, Petelgeuse i Regulusa.",
      hook: "Subaru nigdy nie woła strażników po pomoc w zaułku i nie spotyka Reinharda. Aby pokonać Elsę, umiera 88 razy — i sam staje się największym potworem królestwa.",
      quote: "„Skoro cały ten świat cię odrzuca, Emilio… zostanę najstraszniejszym złoczyńcą w historii, żebyś mogła mnie pokonać i zostać królową.”",
      lead: "Pride IF (Ayamatsu — „Błądząc”) to najbardziej bezlitosna wizja tego, kim stałby się Natsuki Subaru, gdyby od pierwszego dnia nie zaufał nikomu silniejszemu od siebie i postanowił udowodnić swoją wartość za absolutnie każdą cenę.",
      dossier: [
        { label: "PUNKT ROZGAŁĘZIENIA", val: "S1E03 · Brak wezwania straży i brak Reinharda w magazynie łupów" },
        { label: "SZACOWANE ŚMIERCI", val: "Ponad 10 000 (w tym 88 razy od samej Elsy w Arc 1)" },
        { label: "SOJUSZNICY", val: "Elsa Granhiert, Meili Portroute, Wielki Duch Ognia" },
        { label: "TON HISTORII", val: "Mroczny thriller · Narodziny arcyzłoczyńcy" }
      ],
      divergenceLong: [
        "W głównej historii Subaru — przyparty do muru przez trzech zbirów w zaułku — bez wstydu krzyczy o pomoc, co sprowadza Reinharda van Astreę. To jedno wołanie zmienia wszystko: Reinhard pojawia się później w magazynie łupów, przepędza Elsę i ratuje życie Emilii. W Pride IF urażona duma Subaru nie pozwala mu poprosić o ratunek. Zamiast tego sam przedziera się do magazynu i wpada w niekończącą się pętlę śmierci z ręki Łowczyni Wnętrzności.",
        "Bez Świętego Miecza Subaru jest całkowicie bezsilny wobec Elsy. Umiera z jej rąk dokładnie 88 razy — z każdą kolejną śmiercią tracąc resztki zdrowego rozsądku, lęku przed bólem i empatii. Kiedy wreszcie rozgryza wszystkie jej ruchy i przy pomocy strażnika z zaułka oraz sprytu wygrywa jedno starcie, wychodzi z tej pętli już jako zupełnie inny człowiek: zimny, obsesyjny fanatyk przekonany, że skoro świat nie chce pomóc Emilii, to on sam wyniesie ją na tron po trupach wszystkich innych."
      ],
      storyLong: [
        "Zamiast trafić jako lokaj do posiadłości Roswaala, Subaru znika w podziemiu Luguniki. Zawiera przerażający sojusz z własną oprawczynią — Elsą Granhiert — oraz młodą władczynią Mabeastów, Meili. Zdobywa także kontrakt z Małym Duchem Ognia, którego z czasem karmi maną aż do formy niszczycielskiego Wielkiego Ducha. Posługując się Powrotem przez Śmierć niczym skalpelem, Subaru zaczyna metodycznie eliminować każdą przeszkodę stojącą na drodze Emilii do korony.",
        "Jego największą obsesją staje się jednak Reinhard van Astrea. Kiedy Subaru widzi, jak „idealny bohater” z łatwością potrafi robić rzeczy, za które Subaru musiał płacić dziesiątkami zgonów, rodzi się w nim czysta, trująca nienawiść. Ponieważ fizycznie nie da się zabić Świętego Miecza, Subaru postanawia go złamać psychicznie: niszczy jego reputację, odbiera mu ludzi, których przysiągł chronić, doprowadza do zniknięcia Felt i udowadnia całemu królestwu, że „bohater nie potrafi nikogo ocalić”.",
        "W międzyczasie Subaru po kolei poluje na cały Kult Wiedźmy! Zabija Petelgeuse, rozpracowuje sekret Regulusa Corneasa, likwiduje pozostałych Arcybiskupów — i sam ogłasza się samozwańczym Arcybiskupem Pychy. Na koniec, kiedy wszystkie pozostałe kandydatki są wyeliminowane lub zdyskredytowane, Subaru podpala całą Stolicę Królewską Luguniki ogniem swojego Wielkiego Ducha, stawiając się jako absolutny wróg ludzkości, przed którym królestwo może ocalić już tylko jedna osoba: Emilia."
      ],
      fates: [
        { name: "Natsuki Subaru", status: "Arcybiskup Pychy · Zmarł spełniony", text: "Przez tysiące pętli całkowicie zatracił człowieczeństwo. Umiera z uśmiechem z ręki Emilii — a ponieważ jest w pełni zadowolony ze swojego dzieła, Powrót przez Śmierć przestaje działać i odchodzi na zawsze." },
        { name: "Emilia", status: "Królowa Luguniki (złamana)", text: "Nie ma pojęcia, kim naprawdę jest zamaskowany potwór, który spalił stolicę. Zostaje bohaterką i królową na zgliszczach, lecz ostatnie słowa konającego Subaru zostawiają ją w totalnym szoku i rozpaczy." },
        { name: "Reinhard van Astrea", status: "Złamany „fałszywy bohater”", text: "Subaru zabił każdego, kogo Reinhard miał chronić, i zamienił go w obiekt nienawiści tłumu. Nawet mając boską siłę, Reinhard przegrywa z Subaru wojnę ideologiczną." },
        { name: "Elsa & Meili", status: "Najwierniejsze towarzyszki", text: "Paradoksalnie to właśnie w tej najmroczniejszej linii czasowej Elsa zyskuje coś na kształt prawdziwej lojalności — ginie, osłaniając Subaru i jego plan aż do samego końca." },
        { name: "Rem & Ram", status: "Nigdy nie poznały Subaru", text: "Ponieważ Subaru nie trafił do rezydencji Roswaala, cała historia z wioską Arlam potoczyła się bez niego — Rem zginęła w starciu lub pozostała nieznajomą, a Subaru nawet nie wiedział o jej poświęceniu." }
      ],
      ending: "W płonących ruinach pałacu Subaru staje twarzą w twarz z przerażoną Emilią i pozwala jej zadać śmiertelny cios lodem. Gdy umiera w jej ramionach, wyznaje, że kochał ją od pierwszego dnia i zrobił to wszystko, żeby uczynić ją władczynią. Ponieważ Subaru odczuwa absolutną satysfakcję ze zwycięstwa nad Reinhardem i wyniesienia Emilii na tron, klątwa Powrotu przez Śmierć nie cofa już czasu. Pride IF to genialny kontrast z kanonem: pokazuje, że bez pokory i proszenia o pomoc nawet miłość Subaru zamienia się w apokaliptyczną obsesję."
    },
    {
      id: "wrath",
      shortName: "Wrath",
      sinLabel: "GNIEW",
      jpTitle: "OBORERU · PRIMA APRILIS 2018",
      title: "Wrath IF — Ścieżka Gniewu",
      accent: "#d89c46",
      minSeason: 1,
      divergenceShort: "S1E07 (Arc 2)",
      deathsShort: "Kilkadziesiąt (potem unika śmierci)",
      readUrl: "https://witchculttranslation.com/2018/08/23/rezero-if-oboreru/",
      readSource: "Witch Cult Translations (EN)",
      cardImg: "assets/img/if/wrath1.jpg",
      cardPos: "50% 24%",
      heroImg: "assets/img/if/wrath1.jpg",
      heroPos: "50% 24%",
      secondImg: "assets/img/if/wrath2.jpg",
      secondLayout: "side",
      secondCaption: "Król Czystek (Purge King) w zamku Pandemonium — paranoik rzucający monetą o życie każdego, kto się do niego zbliży.",
      hook: "Subaru nie skacze z klifu w 7. odcinku 1. sezonu. Zamiast ratować posiadłość, ucieka, popada w paranoję i staje się bezwzględnym „Królem Czystek” półświatka.",
      quote: "„Orzeł — żyjesz. Reszka — giniesz. Świat stracił dla mnie wszystkie kolory… poza dwoma.”",
      lead: "Wrath IF (Oboreru — „Tonąc”) opowiada o Subaru, który nigdy nie wybaczył Rem i Ram podejrzeń z rezydencji Roswaala. Zamiast przełamać strach skokiem z klifu, wybrał ucieczkę — i utonął we własnej paranoi.",
      dossier: [
        { label: "PUNKT ROZGAŁĘZIENIA", val: "S1E07 · Subaru NIE skacze z klifu, by ocalić Rem i rezydencję" },
        { label: "SZACOWANE ŚMIERCI", val: "Relatywnie mało — obsesyjnie boi się bólu i ufa tylko sile" },
        { label: "SOJUSZNICY", val: "Halibel (Wilk Shinobi z Kararagi) oraz Cecilus Segmunt (Niebieski Błysk)" },
        { label: "TON HISTORII", val: "Mroczna mafia / Paranoja psychologiczna" }
      ],
      divergenceLong: [
        "W 7. odcinku 1. sezonu, kiedy Rem umiera od klątwy, a zrozpaczona Ram oskarża Subaru o jej śmierć, Beatrice ratuje go i wyprowadza na skraj klifu. W kanonie Subaru skacze w przepaść, by cofnąć czas i ocalić wszystkich. W Wrath IF paraliżujący strach przed śmiercią i gorycz biorą górę — Subaru nie skacze. Odwraca się od przepaści, ucieka w las i pozwala, by dawna rezydencja Roswaala pogrążyła się w tragedii.",
        "Po ucieczce z pomocą Beatrice i konfrontacji z zrozpaczoną Ram, w Subaru pęka coś nieodwracalnego: przestaje wierzyć, że ktokolwiek na tym świecie może go kochać bez ukrytego motywu. Zaczyna postrzegać świat dosłownie w czerni i bieli — traci zdolność widzenia „kolorów” u innych ludzi, co symbolizuje jego totalny brak zaufania. Wyjątkiem pozostają zaledwie dwie osoby, przy których jeszcze czuje prawdziwe emocje: Emilia oraz… Ram."
      ],
      storyLong: [
        "W ciągu kilku lat Subaru buduje z niczego potężną, brutalną organizację przestępczą o nazwie Pleiades, działającą z ponurej fortecy Pandemonium na pograniczu królestw. Jego przydomek — Król Czystek (Purge King) — budzi grozę w całej Lugunice, Kararagi i Imperium Vollachii. Subaru nie walczy sam; zamiast tego wykorzystuje wiedzę z Powrotu przez Śmierć i manipulację, by zwerbować absolutną elitę świata: legendarnego wilka-shinobi Halibela z Kararagi oraz szalonego szermierza Cecilusa Segmunta, najsilniejszego wojownika Imperium Vollachii!",
        "Jego paranoja sięga jednak poziomu totalnego szaleństwa. Subaru jest przekonany, że każdy podwładny wcześniej czy później go zdradzi, więc co chwilę urządza krwawe „czystki” we własnych szeregach. Często nie podejmuje nawet decyzji racjonalnie — podrzuca monetę, pozwalając ślepemu losowi decydować o tym, czy dany człowiek przeżyje dzisiejszy dzień. Jednocześnie w najgłębszej, strzeżonej komnacie Pandemonium trzyma Emilię — odizolowaną od świata, chronioną w złotej klatce jak bezcenny klejnot, bo tylko ona wciąż ma w jego oczach „kolor”.",
        "W przeciwieństwie do kanonu, Król Czystek żyje w wiecznym udręczeniu: zabił dziesiątki tysięcy ludzi ze strachu przed tym, że ktoś skrzywdzi jego. Jego królestwo strachu przyciąga w końcu ostateczny kontratak ze strony Luguniki — na Pandemonium rusza sam Reinhard van Astrea, a w murach zamku dochodzi do epickich starć Cecilusa i Halibela ze Świętym Miecza oraz do finałowego rozliczenia z Ram."
      ],
      fates: [
        { name: "Natsuki Subaru", status: "Król Czystek · Zabity przez Ram", text: "Zbudował imperium ze strachu, tracąc radość życia. Gdy Reinhard niszczy Pandemonium, w ruinach spotyka Ram — i pozwala jej się zabić, na koniec wreszcie znów widząc „kolory”." },
        { name: "Emilia", status: "Uwięziona w złotej klatce (załamała się)", text: "Subaru odebrał jej Pucka i cały kontakt ze światem, by ją „chronić”. Pozbawiona wspomnień i przyjaciół stała się pustą, całkowicie zależną od niego marionetką." },
        { name: "Ram", status: "Mścicielka · Zabójczyni Króla Czystek", text: "Przez lata żyła tylko po to, by pomścić Rem i zniszczyć potwora, którym stał się Subaru. Kiedy w końcu zadaje mu śmiertelny cios, nie znajduje w tym jednak żadnej ulgi." },
        { name: "Halibel & Cecilus", status: "Dwaj strażnicy tronu Pleiades", text: "Najpotężniejsi wojownicy spoza Luguniki służyli Subaru z własnych powodów — ich starcie z Reinhardem w Pandemonium to jedna z najbardziej legendarnych walk w całym lore Re:Zero." },
        { name: "Beatrice", status: "Zginęła w pożarze / rozdzielona", text: "Choć to ona wyprowadziła Subaru z posiadłości, jego pogłębiająca się paranoja sprawiła, że nie zdołał ocalić jej przed samotnością i zagładą." }
      ],
      ending: "Gdy zamek Pandemonium upada pod natarciem Reinharda, a Emilia w panice odsuwa się od potwora, którym stał się jej „opiekun”, Subaru zostaje sam w gruzach z Ram. Zamiast uciekać lub resetować pętlę, przyjmuje jej ostrze. W ostatnich sekundach życia, gdy z jego oczu opada zasłona paranoi, znów widzi barwy świata. Wrath IF jest gorzką lekcją o tym, że nieumiejętność wybaczenia i zaufania zamienia nawet największą potęgę w samotne więzienie."
    },
    {
      id: "sloth",
      shortName: "Sloth",
      sinLabel: "LENISTWO",
      jpTitle: "REM IF · KARARAGI LIFE",
      title: "Sloth IF — Ścieżka Lenistwa (Rem IF)",
      accent: "#6fa8f5",
      minSeason: 1,
      divergenceShort: "S1E18 (Arc 3)",
      deathsShort: "0 po ucieczce (do spokojnej starości)",
      readUrl: "https://remonwater.wordpress.com/2017/06/04/reif-starting-life-in-a-different-world-prologue-the-beginning/",
      readSource: "Remonwater · link z Witch Cult Translations (EN)",
      cardImg: "assets/img/if/sloth2.jpg",
      cardPos: "50% 18%",
      heroImg: "assets/img/if/sloth2.jpg",
      heroPos: "50% 18%",
      secondImg: "assets/img/if/sloth1.jpg",
      secondLayout: "side",
      secondCaption: "Dorosły Natsuki Subaru z dłuższymi włosami w niebieskim kimonie z Kararagi — ojciec rodziny, który jednak czasem wciąż spogląda w stronę Luguniki.",
      hook: "W 18. odcinku 1. sezonu Rem zgadza się uciec z załamanym Subaru do Kararagi. Porzucają Emilię i wojnę z Kultem, by założyć ciepłą, kochającą rodzinę.",
      quote: "„Jeśli nie możemy zostać bohaterami… to bądźmy chociaż szczęśliwi, Rem.”",
      lead: "Sloth IF (znane jako Rem IF) to jedyna oficjalna alternatywna ścieżka Re:Zero z prawdziwie ciepłym, domowym klimatem — a jednocześnie jedna z najbardziej słodko-gorzkich, bo ich szczęście wyrosło na ucieczce od przeszłości.",
      dossier: [
        { label: "PUNKT ROZGAŁĘZIENIA", val: "S1E18 · Rem mówi „TAK” na propozycję ucieczki do Kararagi" },
        { label: "SZACOWANE ŚMIERCI", val: "0 po ucieczce — żyją spokojnym życiem bez Powrotu przez Śmierć" },
        { label: "RODZINA I PRZYJACIELE", val: "Żona Rem, syn Rigel, córka Spica, sąsiad Halibel i Tia" },
        { label: "TON HISTORII", val: "Slice of life / Ciepły, ale słodko-gorzki" }
      ],
      divergenceLong: [
        "W 18. odcinku 1. sezonu („From Zero”) całkowicie zdruzgotany Subaru błaga Rem, żeby zostawili wszystko — Emilię, Kult Wiedźmy, Białego Wieloryba — i uciekli razem daleko na zachód, do kupieckiego państwa Kararagi. W kanonie Rem odmawia, bo kocha w Subaru jego niezłomność i woli odbudować jego wiarę w siebie. W Sloth IF Rem, widząc jego niewyobrażalne cierpienie, nie ma serca go zatrzymać. Chwyta jego dłoń i mówi: „Ucieknijmy razem, Subaru-kun”.",
        "Wsiadają w powóz i opuszczają Lugunikę, świadomie zostawiając za plecami Emilię, Ram, Beatrice i mieszkańców wioski Arlam na pewną rzeź z rąk Petelgeuse i Kultu Wiedźmy. Ta jedna chwila „lenistwa” — rezygnacji z walki o innych — zamyka za nimi drzwi do głównej fabuły, ale otwiera zupełnie nowe, ludzkie życie."
      ],
      storyLong: [
        "Subaru i Rem docierają do tętniącego życiem miasta Banan w państwie Kararagi (kraju mocno inspirowanym dawną Japonią, założonym przez innego przybysza z Ziemi — Hoshina!). Z początku nie mają ani grosza, więc Subaru imając się różnych prac fizycznych i ucząc się lokalnych zwyczajów, stopniowo staje na nogi. Bierze ślub z Rem, która zapuszcza długie, lśniące niebieskie włosy, a sam Subaru dorasta, zapuszcza kucyk i staje się szanowanym nauczycielem oraz gospodarzem domu.",
        "Na świat przychodzi ich dwójka dzieci: starszy syn Rigel (o czarnych włosach po ojcu, nieco marudny jak Subaru, ale z sercem na dłoni) oraz młodsza córeczka Spica (z niebieskimi włosami po Rem!). Choć ich codzienność pełna jest ciepła, żartów i małych rodzinnych dramatów, Kararagi też kryje własne niebezpieczeństwa — poznają tam m.in. leniwego, lecz potężnego wilka-shinobi Halibela (tego samego, który w Wrath IF służył Królowi Czystek!), a Subaru i Rem muszą raz jeszcze zawalczyć ramię w ramię, gdy na miasto spada cień Wielkiego Ducha Wiatru, Zarestii.",
        "Przez wszystkie te lata w sercu Subaru i Rem tli się jednak cicha, niewypowiedziana rysa. Czasem nocą oboje budzą się z poczuciem winy za ludzi, których porzucili w Lugunice. Subaru nigdy nie zapomina o Emilii ani o cenie swojej ucieczki — ale przysięga sobie, że skoro już wybrali tę drogę, to uczyni Rem i ich dzieci najszczęśliwszą rodziną na świecie, żeby ich grzech „lenistwa” nie poszedł na marne."
      ],
      fates: [
        { name: "Natsuki Subaru", status: "Kochający mąż i ojciec", text: "Z dala od koszmaru pętli śmierci wreszcie dojrzewa w spokoju. Nie jest wielkim bohaterem królestwa — jest po prostu dobrym człowiekiem, który kocha swoją żonę i dzieci." },
        { name: "Rem Natsuki", status: "Szczęśliwa żona i matka", text: "Zapuszcza długie włosy i zakłada z Subaru prawdziwy dom. W głębi duszy czuje ból po utracie kontaktu z Ram, ale miłość do męża i dzieci daje jej pełnię spokoju." },
        { name: "Rigel & Spica Natsuki", status: "Dzieci Subaru i Rem", text: "Rigel odziedziczył po ojcu charakter (i imię po gwieździe z Oriona), a malutka Spica jest oczkiem w głowie całej rodziny. Symbolizują przyszłość, której w kanonie nie ma." },
        { name: "Halibel", status: "Najlepszy przyjaciel rodziny", text: "W Wrath IF był zabójcą na usługach paranoika — w Sloth IF jest wyluzowanym sąsiadem z fajką, który wpada na obiad i opiekuje się dziećmi Subaru jak dobry wujek!" },
        { name: "Obóz Emilii (Lugunica)", status: "Zniszczony przez Kult Wiedźmy", text: "Bez Subaru, Emilia, Ram, Beatrice i wioska Arlam zginęli w ataku Petelgeuse, a Puck najpewniej zamroził okolicę, zanim powstrzymał go Reinhard." }
      ],
      ending: "Sloth IF doczekało się aż pełnej, oficjalnej książki wydanej jako bonus do Blu-ray 1. sezonu! Nie kończy się krwawym finałem, lecz cichym, wzruszającym pytaniem, które autor podsunął fanom: czy po śmierci ze starości Powrót przez Śmierć nie cofnie nagle starego Subaru z powrotem aż do stoiska z jabłkami z 18. odcinka, kasując całe jego małżeństwo i dzieci? Ta jedna myśl sprawia, że nawet najsłodsza ścieżka Re:Zero potrafi wywołać ciarki."
    },
    {
      id: "greed",
      shortName: "Greed",
      sinLabel: "CHCIWOŚĆ",
      jpTitle: "KASANERU · PRIMA APRILIS 2016 / LN",
      title: "Greed IF — Ścieżka Chciwości",
      accent: "#dce2f5",
      minSeason: 2,
      divergenceShort: "S2E13 (Arc 4)",
      deathsShort: "Ponad 100 000 000 zgonów!",
      readUrl: "https://witchculttranslation.com/2019/02/11/kasaneru-if-re-repeating-life-in-another-world-from-zero/",
      readSource: "Witch Cult Translations (EN)",
      cardImg: "assets/img/if/greed1.jpg",
      cardPos: "50% 45%",
      heroImg: "assets/img/if/greed1.jpg",
      heroPos: "50% 42%",
      secondImg: "assets/img/if/greed2.jpg",
      secondLayout: "side",
      secondCaption: "„Subaru?” — krótko ostrzyżona, emocjonalnie złamana Emilia z Greed IF, całkowicie uzależniona od obecności Subaru.",
      hook: "W 13. odcinku 2. sezonu Subaru przyjmuje kontrakt Echidny. Ratuje życie absolutnie każdemu — płacąc za to ponad 100 MILIONAMI własnych śmierci i utratą własnej duszy.",
      quote: "„Dzisiaj na pewno nie będzie padać, Petro. Skąd wiem? Bo już kilka razy dzisiaj umarłem, żeby to sprawdzić.”",
      lead: "Greed IF (Kasaneru — „Powtarzając”) to przerażający psychologiczny koszmar o „idealnym zakończeniu”. Wszyscy żyją, nikt nie ginie — ale cena, jaką Subaru i jego bliscy płacą za ten fałszywy perfekcjonizm, jest gorsza niż śmierć.",
      dossier: [
        { label: "PUNKT ROZGAŁĘZIENIA", val: "S2E13 · Subaru przyjmuje kontrakt Echidny na Herbaciarni" },
        { label: "SZACOWANE ŚMIERCI", val: "Ponad 100 MILIONÓW razy (zginął dla każdej drobnostki)" },
        { label: "SOJUSZNICY", val: "Echidna (zawsze u boku), Reinhard van Astrea, Elsa Granhiert" },
        { label: "TON HISTORII", val: "Psychologiczny horror · Pusta nieśmiertelność" }
      ],
      divergenceLong: [
        "W 13. odcinku 2. sezonu Echidna składa Subaru kuszącą ofertę: odda mu całą swoją wiedzę i strategię, by ocalić każdego, w zamian za prawo do obserwowania wszystkich jego pętli. W kanonie Subaru odrzuca jej rękę, bo rozumie, że Echidna traktuje jego ból jak ciekawy eksperyment, i wybiera zaufanie żywym przyjaciołom (Otto, Garfielowi, Emilii). W Greed IF złamany samotnością Subaru ściska jej dłoń.",
        "Od tej sekundy nie ma już odwrotu. Echidna zostaje przy nim na stałe — podpowiada mu optymalne ruchy, planuje każdą walkę, ale jednocześnie podsyca w nim obsesyjną Chciwość: pragnienie absolutnej kontroli nad losem każdego człowieka wokół. Jeśli cokolwiek idzie choćby o milimetr gorzej niż „idealnie”, Subaru bez mrugnięcia okiem popełnia samobójstwo, żeby powtórzyć dzień."
      ],
      storyLong: [
        "Z pomocą nieograniczonej wiedzy Echidny i nieskończonej liczby prób Subaru z łatwością rozwiązuje kryzys w Sanktuarium oraz posiadłości Roswaala. Zamiast pozwolić Emilii dorosnąć i samej przejść Próby Grobowca, Subaru sam bierze ciężar wszystkiego na siebie — łamiąc psychikę Emilii i sprawiając, że staje się całkowicie niezdolna do samodzielnego życia bez niego. Mało tego: Subaru doprowadza do zrezygnowania Felt z Wyboru Królewskiego i sprowadza samego Reinharda van Astreę do obozu Emilii, a nawet wynajmuje Elsę Granhiert jako swoją prywatną ochroniarz!",
        "Z zewnątrz obóz Emilii wygląda na niezwyciężony i perfekcyjny — każdy przeżył, nawet w bitwie o Priestellę w Arc 5 nie ma ani jednej ofiary! Wewnątrz jednak wszystko zgniło. Subaru umarł już ponad <strong>100 milionów razy</strong>. Śmierć przestała dla niego cokolwiek znaczyć — zabija się, żeby dobrać idealną temperaturę herbaty, sprawdzić czy po południu spadnie deszcz (żeby Petra mogła wysuszyć pranie!), albo przetestować sto wariantów jednej krótkiej rozmowy.",
        "Ta nieludzka „doskonałość” niszczy psychicznie wszystkich wokół niego. Garfiel, nie mogąc znieść nienaturalnego, martwego spokoju swojego przywódcy, odchodzi z obozu. Beatrice żyje, bo Subaru wyciągnął ją z płonącej biblioteki siłą… ale nie zawarła z nim prawdziwej więzi i wegetuje w cichym odrętwieniu. Otto zostaje odsunięty na bok, bo Echidna zastąpiła każdego przyjaciela. A sam Subaru chodzi z przyklejonym, sztucznym uśmiechem, martwymi oczami i pustką w środku."
      ],
      fates: [
        { name: "Natsuki Subaru", status: "Pusta skorupa · 100 000 000+ zgonów", text: "Osiągnął to, czego chciał — nikt z bliskich nie zginął. Ale stracił resztki człowieczeństwa, emocji i zdolności kochania, stając się narzędziem ciekawości Echidny." },
        { name: "Echidna", status: "Wieczna doradczyni u boku Subaru", text: "Dostała dokładnie to, czego pragnęła: nieskończoną fontannę wiedzy z milionów pętli. Z czasem jednak nawet ona zaczyna z lekkim smutkiem patrzeć, co zostało z chłopaka, któremu pomogła." },
        { name: "Emilia", status: "Złamana i całkowicie zależna od Subaru", text: "Ponieważ Subaru rozwiązał wszystkie Próby za nią, nigdy nie dorosła emocjonalnie. Obcięła włosy, zamknęła się w sobie i błaga Subaru o uwagę niczym zagubione dziecko." },
        { name: "Reinhard van Astrea", status: "Rycerz w obozie Emilii (nieszczęśliwy)", text: "Subaru wciągnął go do swojego obozu jak pionek na szachownicy. Reinhard wyczuwa, że coś w tym „idealnym” rycerzu jest głęboko nieludzkie, ale nie potrafi mu się sprzeciwić." },
        { name: "Beatrice & Garfiel", status: "Odrętwiała / Odszedł z obozu", text: "Beatrice żyje, lecz straciła sens istnienia; Garfiel nie wytrzymał fałszywej atmosfery w rezydencji i opuścił przyjaciół, czując, że Subaru przestał być człowiekiem." }
      ],
      ending: "Greed IF nie kończy się wybuchem ani śmiercią — kończy się czymś o wiele bardziej przerażającym: zwykłym, „idealnym” porankiem, podczas którego Subaru po raz stumilionowy wraca z kolejnego samobójstwa tylko po to, by powiedzieć Petrze, jaka będzie dziś pogoda, i uśmiechnąć się pustym wzrokiem do Emilii. To najmocniejszy dowód na to, dlaczego słowa Satelli z S2E13 — „pokochaj także samego siebie” — ocaliły Subaru przed losem gorszym od śmierci."
    },
    {
      id: "gluttony",
      shortName: "Gluttony",
      sinLabel: "OBŻARSTWO",
      jpTitle: "TSUGIHAGU · PRIMA APRILIS 2019",
      title: "Gluttony IF — Ścieżka Obżarstwa",
      accent: "#b288f8",
      minSeason: 4,
      divergenceShort: "S4E10 (Arc 6 — Wieża Plejad)",
      deathsShort: "Około 20 (potem sam staje się łowcą)",
      readUrl: "https://witchculttranslation.com/2019/04/05/tsugihagu-if-re-patching-together-a-life-in-another-world-from-zero/",
      readSource: "Witch Cult Translations (EN)",
      cardImg: "assets/img/if/gluttony1.jpg",
      cardPos: "50% 14%",
      heroImg: "assets/img/if/gluttony1.jpg",
      heroPos: "50% 14%",
      secondImg: "assets/img/if/gluttony2.jpg",
      secondLayout: "side",
      secondCaption: "Białowłosy „Natsuki Subaru” i bezgranicznie oddana mu Shaula, polujący na Księgi Umarłych jego własnych przyjaciół.",
      hook: "W Wieży Plejad (S4) amnezyjny Subaru nie wytrzymuje presji bycia „tym prawdziwym Natsuki Subaru” — wpada na obłąkany pomysł, by zabić wszystkich przyjaciół i poskładać siebie z ich Ksiąg Umarłych.",
      quote: "„Żeby znowu stać się Natsuki Subaru… muszę po prostu przeczytać wszystkie wspomnienia ludzi, którzy go znali.”",
      lead: "Gluttony IF (Tsugihagu — „Łatając / Zszywając”) to najbardziej przerażający psychologiczny thriller ze wszystkich ścieżek IF. Zamiast odzyskać siebie, pozbawiony pamięci Subaru w Wieży Plejad osuwa się w obłęd i zaczyna dosłownie „zszywać” swoją tożsamość z trupów swoich przyjaciół.",
      dossier: [
        { label: "PUNKT ROZGAŁĘZIENIA", val: "S4E10 · Po przeczytaniu Księgi Umarłych Meili w Wieży Plejad" },
        { label: "SZACOWANE ŚMIERCI", val: "Kilkadziesiąt w wieży, potem zimnokrwiste polowanie na świat" },
        { label: "SOJUSZNICY", val: "Shaula (ślepo wierna „Mistrzowi”) oraz głosy zmarłych w jego głowie" },
        { label: "TON HISTORII", val: "Horror psychologiczny · Szaleństwo tożsamości" }
      ],
      divergenceLong: [
        "W 4. sezonie (Arc 6) Subaru traci wszystkie wspomnienia z tego świata w Wieży Obserwacyjnej Plejad. Czuje się jak oszust otoczony obcymi ludźmi, którzy nazywają go wielkim bohaterem „Natsuki Subaru”. W 10. odcinku, kiedy amnezyjny Subaru czyta w bibliotece Taygeta Księgę Umarłych Meili Portroute, jej wspomnienia i głos zostają w jego głowie.",
        "W kanonie Subaru walczy z paranoją, odnajduje oparcie w Emilii i Beatrice, aż wreszcie odzyskuje własną tożsamość w Korytarzu Wspomnień. W Gluttony IF stres i presja łamią go doszczętnie — dochodzi do przerażająco logicznego, szalonego wniosku: jeśli przeczytanie Księgi Umarłych Meili pokazało mu kawałek „prawdziwego Natsuki Subaru”, to zabicie <strong>każdego człowieka, który go znał</strong>, i przeczytanie ich Ksiąg Umarłych pozwoli mu poskładać idealnego „Natsuki Subaru” z powrotem!"
      ],
      storyLong: [
        "Z pomocą bezgranicznie lojalnej Shauli (która bez pytania spełnia każdy rozkaz „Mistrza”) oraz zabójczego zmysłu taktycznego, amnezyjny Subaru zamienia Wieżę Plejad w rzeźnię. Podstępem, trucizną i zaskoczeniem eliminuje po kolei wszystkich swoich towarzyszy w wieży — Emilię (którą zostawia albo oszczędza do samego końca), Beatrice, Ram, Juliusa, Anastazję (Eris/Scarfdonę) — a każdą ich śmierć zamienia w nową Księgę Umarłych na półkach Taygety, którą chciwie pochłania.",
        "Z każdym kolejnym przeczytanym życiem jego włosy bieleją ze stresu, a umysł pęka na dziesiątki głosów. Subaru nie jest już sam — w swojej głowie nieustannie rozmawia z realistycznymi halucynacjami zamordowanych przyjaciół (Beatrice, Ram, Otto, Juliusa), traktując ich jak żywych doradców i bawiąc się ich wspomnieniami niczym kukiełkami. Następnie, razem z Shaulą i starymi tajemnicami z Ksiąg, opuszcza Wieżę Plejad i wyrusza z powrotem do Luguniki, by „zebrać brakujące fragmenty” — czyli zamordować każdego, kto kiedykolwiek spotkał Natsuki Subaru: Otto, Garfiela, Petrę, Crusch, Wilhelma, a na końcu nawet Reinharda!",
        "Świat pogrąża się w terrorze przed białowłosym widmem, które zna sekrety i słabości każdego bohatera w królestwie. W jednej z najbardziej mrożących krew w żyłach scen Subaru spotyka zszokowanego Otto i Garfiela, którzy nie mogą uwierzyć, że ich najlepszy przyjaciel uśmiecha się ciepło, planując ich śmierć wyłącznie po to, by „lepiej ich zrozumieć”."
      ],
      fates: [
        { name: "„Natsuki Subaru” (Amnezyjny)", status: "Białowłosy zbieracz wspomnień", text: "Obłąkany przez dziesiątki głosów zmarłych w swojej głowie. Szczerze wierzy, że mordując przyjaciół, ratuje „prawdziwego Subaru”, który był mu jak brat." },
        { name: "Shaula", status: "Wierna broń i jedyna żywa towarzyszka", text: "Z miłości do „Mistrza” pomaga mu w każdej zbrodni bez cienia sprzeciwu — chociaż nawet ona wyczuwa, że coś strasznego stało się z jej ukochanym Mistrzem." },
        { name: "Beatrice, Ram, Julius & Reszta", status: "Zamordowani · Żyją jako głosy w jego głowie", text: "Ich wspomnienia zostały przeczytane w bibliotece Taygeta. W chorym umyśle Subaru wciąż z nim żartują i radzą mu, jak zabić kolejnych znajomych." },
        { name: "Reinhard van Astrea", status: "Ostatni cel na liście", text: "Polowanie na Świętego Miecza staje się ostateczną przeszkodą — zdesperowany świat rzuca wszystko, by powstrzymać szaleńca znającego na pamięć sekrety całego królestwa." }
      ],
      ending: "Gluttony IF urywa się w momencie, gdy białowłosy Subaru i Shaula ruszają dalej w głąb królestwa, z uśmiechem na twarzy i szaleństwem w oczach, gotowi „zszyć” ostatnie kawałki układanki z ciał dawnych przyjaciół. To najbardziej niepokojący portret tego, jak krucha jest ludzka tożsamość — i jak cienka granica dzieli miłość do wspomnień od potwornego Obżarstwa."
    },
    {
      id: "lust",
      shortName: "Lust",
      sinLabel: "POŻĄDANIE",
      jpTitle: "BUTTERFLY DREAM · PRIMA APRILIS 2016",
      title: "Lust IF — Ścieżka Pożądania",
      accent: "#f08cb8",
      minSeason: 1,
      isJoke: true,
      divergenceShort: "Prima Aprilis 2016 (Mem)",
      deathsShort: "0 (tylko śmierć godności)",
      readUrl: "https://eminenttranslations.com/rezero/side-stories/lust-if-the-butterfly-dream/",
      readSource: "Eminent Translations (EN)",
      cardImg: "assets/img/if/lust.gif",
      cardPos: "50% 35%",
      hook: "[AKTA SKASOWANE] Najbardziej memiczna i najgorsza ścieżka IF, którą nawet sam autor ze wstydu usunął z internetu. Kliknij na własną odpowiedzialność.",
      gifImg: "assets/img/if/lust.gif"
    }
  ];

  // =========================================================================
  // STAN APLIKACJI (localStorage + URL Hash)
  // =========================================================================
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {
      // ignoruj
    }
  }

  let readMap = loadJson(STORAGE_KEYS.read, {});
  let unlockedScope = parseInt(localStorage.getItem(STORAGE_KEYS.scope), 10);
  if (Number.isNaN(unlockedScope) || (unlockedScope !== 2 && unlockedScope !== 4)) {
    unlockedScope = 2; // Domyślnie bez spoilerów S4 (Gluttony IF zablokowany)
  }

  let activeRouteId = null;
  let toastTimeout = null;

  // =========================================================================
  // CACHE ELEMENTÓW DOM
  // =========================================================================
  const el = {
    ifHub: document.getElementById("if-hub"),
    ifScopeGroup: document.getElementById("if-scope-group"),
    hubReadCounter: document.getElementById("hub-read-counter"),
    ifGrid: document.getElementById("if-grid"),

    ifReader: document.getElementById("if-reader"),
    btnReaderBack: document.getElementById("btn-reader-back"),
    readerQuickTabs: document.getElementById("reader-quick-tabs"),
    ifReaderContent: document.getElementById("if-reader-content"),
    btnReaderPrev: document.getElementById("btn-reader-prev"),
    btnReaderMarkRead: document.getElementById("btn-reader-mark-read"),
    btnReaderNext: document.getElementById("btn-reader-next"),

    audioBar: document.getElementById("audio-bar"),
    audioToggle: document.getElementById("audio-toggle"),
    audioTrackBtn: document.getElementById("audio-track-btn"),
    audioTrackName: document.getElementById("audio-track-name"),
    audioTrackIdx: document.getElementById("audio-track-idx"),
    audioNext: document.getElementById("audio-next"),
    audioVolume: document.getElementById("audio-volume"),
    audioProgressTrack: document.getElementById("audio-progress-track"),
    audioProgressFill: document.getElementById("audio-progress-fill"),
    audioProgressThumb: document.getElementById("audio-progress-thumb"),
    audioProgressTooltip: document.getElementById("audio-progress-tooltip"),
    bgAudio: document.getElementById("bg-audio"),
    toast: document.getElementById("toast")
  };

  function setText(node, text) {
    if (node) node.textContent = text;
  }

  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add("is-visible");
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => el.toast.classList.remove("is-visible"), 2800);
  }

  function encodeAssetPath(path) {
    return path.split("/").map(encodeURIComponent).join("/");
  }

  function getRouteById(id) {
    return IF_ROUTES.find((r) => r.id === id) || null;
  }

  function isRouteLocked(route) {
    return route.minSeason > unlockedScope;
  }

  // =========================================================================
  // RENDEROWANIE MENU HUB (6 KART IF)
  // =========================================================================
  function renderHub() {
    el.ifScopeGroup.querySelectorAll(".pill-btn").forEach((btn) => {
      btn.classList.toggle("is-active", parseInt(btn.dataset.scope, 10) === unlockedScope);
    });

    const readCount = IF_ROUTES.filter((r) => Boolean(readMap[r.id])).length;
    setText(el.hubReadCounter, `Przeczytane: ${readCount} / ${IF_ROUTES.length}`);

    el.ifGrid.innerHTML = "";
    const frag = document.createDocumentFragment();

    IF_ROUTES.forEach((route) => {
      const locked = isRouteLocked(route);
      const isRead = Boolean(readMap[route.id]);

      const card = document.createElement("button");
      card.type = "button";
      card.className = `if-card${locked ? " is-locked" : ""}`;
      card.style.setProperty("--sin-accent", route.accent);

      card.innerHTML = `
        <div class="if-card-media">
          <img src="${route.cardImg}" alt="${route.title}" style="object-position: ${route.cardPos || "50% 25%"};" loading="lazy" decoding="async">
          <div class="if-card-scrim"></div>
          ${
            locked
              ? `<div class="if-card-lock-overlay">
                   <span>SPOILER SEZONU 4 (ARC 6)</span>
                   <small>Kliknij „Odblokuj wszystko” wyżej lub kliknij kartę, aby odblokować.</small>
                 </div>`
              : ""
          }
          <div class="if-card-badges">
            <span class="if-sin-pill">${route.sinLabel}</span>
            ${isRead ? `<span class="if-done-pill">✓ PRZECZYTANE</span>` : ""}
          </div>
        </div>
        <div class="if-card-body">
          <span class="if-card-jp">${route.jpTitle}</span>
          <h2 class="if-card-title">${route.title}</h2>
          <p class="if-card-hook">${locked ? "Ścieżka ukryta przez tarczę spoilerową — dotyczy wydarzeń w Wieży Plejad (Sezon 4)." : route.hook}</p>
          <div class="if-card-foot">
            <span>${route.divergenceShort}</span>
            <span class="if-card-open">${locked ? "Odblokuj →" : "Czytaj całość →"}</span>
          </div>
        </div>
      `;

      card.addEventListener("click", () => {
        if (locked) {
          unlockedScope = 4;
          try {
            localStorage.setItem(STORAGE_KEYS.scope, "4");
          } catch (_) {
            // ignoruj
          }
          showToast("Odblokowano Gluttony IF (uwaga na spoilery S4!).");
        }
        openRoute(route.id, true);
      });

      frag.appendChild(card);
    });

    el.ifGrid.appendChild(frag);
  }

  // =========================================================================
  // RENDEROWANIE PEŁNOEKRANOWEGO CZYTNIKA ŚCIEŻKI IF
  // =========================================================================
  function openRoute(routeId, updateHash) {
    const route = getRouteById(routeId);
    if (!route) {
      closeReader(updateHash);
      return;
    }

    activeRouteId = route.id;
    el.ifHub.hidden = true;
    el.ifReader.hidden = false;
    el.ifReader.style.setProperty("--sin-accent", route.accent);

    if (updateHash) {
      try {
        window.history.pushState({ routeId: route.id }, "", `#${route.id}`);
      } catch (_) {
        // file:// może ograniczać pushState
      }
    }

    renderQuickTabs();
    renderReaderContent(route);
    syncReaderFooter(route);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeReader(updateHash) {
    activeRouteId = null;
    el.ifReader.hidden = true;
    el.ifHub.hidden = false;

    if (updateHash && window.location.hash) {
      try {
        window.history.pushState({}, "", window.location.pathname);
      } catch (_) {
        // ignoruj
      }
    }

    renderHub();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderQuickTabs() {
    el.readerQuickTabs.innerHTML = "";
    IF_ROUTES.forEach((r) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isAct = r.id === activeRouteId;
      btn.className = `reader-tab-btn${isAct ? " is-active" : ""}`;
      btn.textContent = `${r.shortName}${readMap[r.id] ? " ✓" : ""}`;
      btn.addEventListener("click", () => {
        if (isRouteLocked(r)) {
          unlockedScope = 4;
          try {
            localStorage.setItem(STORAGE_KEYS.scope, "4");
          } catch (_) {
            // ignoruj
          }
          showToast("Odblokowano Gluttony IF (spoilery S4).");
        }
        openRoute(r.id, true);
      });
      el.readerQuickTabs.appendChild(btn);
    });
  }

  function renderReaderContent(route) {
    el.ifReaderContent.innerHTML = "";

    // Specjalna strona-żart dla Lust IF z wrzuconym GIF-em!
    if (route.isJoke) {
      const box = document.createElement("section");
      box.className = "lust-joke-card";
      box.innerHTML = `
        <span class="lust-stamp">DOKUMENT SKASOWANY PRZEZ SAMEGO TAPPEIA NAGATSUKIEGO</span>
        <h1 class="reader-title">Lust IF — Butterfly Dream</h1>
        <div class="lust-gif-frame">
          <img src="${route.gifImg}" alt="Lust IF — cały sens tej ścieżki w jednym GIF-ie" decoding="async">
        </div>
        <p class="lust-joke-text">
          Serio tu kliknąłeś? Nawet sam Tappei Nagatsuki po Prima Aprilis 2016 uznał tę ścieżkę za tak słabą, że <strong>usunął tekst z sieci</strong> i do dziś udaje, że ta historia nigdy nie powstała.
        </p>
        <p class="lust-joke-text">
          Ten GIF wyżej w 100% zastępuje całą treść Lust IF — właśnie zaoszczędziliśmy Ci 15 minut życia. Lepiej wróć do reszty ścieżek!
        </p>
        <div class="lust-joke-stats">
          <div class="reader-dossier-cell">
            <span class="mini-label">LICZBA ŚMIERCI SUBARU</span>
            <strong>0 (tylko śmierć godności)</strong>
          </div>
          <div class="reader-dossier-cell">
            <span class="mini-label">REAKCJA AUTORA</span>
            <strong>„Usuńcie to z internetu”</strong>
          </div>
          <div class="reader-dossier-cell">
            <span class="mini-label">POZIOM POWAGI</span>
            <strong>&minus;999%</strong>
          </div>
        </div>
        <button type="button" class="btn-primary" id="btn-lust-escape">
          Wróć do poważnych ścieżek IF
        </button>
        ${
          route.readUrl
            ? `<a href="${route.readUrl}" target="_blank" rel="noopener noreferrer" class="lust-dare-link">Jeśli mimo ostrzeżeń naprawdę chcesz to przeczytać (EN) &#8599;</a>`
            : ""
        }
      `;
      box.querySelector("#btn-lust-escape").addEventListener("click", () => closeReader(true));
      el.ifReaderContent.appendChild(box);
      return;
    }

    // Standardowe, pełne opracowanie poważnej ścieżki IF
    const hero = document.createElement("section");
    hero.className = "reader-hero";

    const dossierHtml = route.dossier
      .map(
        (d) => `
          <div class="reader-dossier-cell">
            <span class="mini-label">${d.label}</span>
            <strong>${d.val}</strong>
          </div>
        `
      )
      .join("");

    const readFullBtnHtml = route.readUrl
      ? `
        <div class="reader-external-row">
          <a href="${route.readUrl}" target="_blank" rel="noopener noreferrer" class="btn-read-full">
            <span>Przeczytaj całe (EN)</span>
            <span aria-hidden="true">&#8599;</span>
          </a>
          <span class="reader-source-note">${route.readSource || "Tłumaczenie angielskie"}</span>
        </div>
      `
      : "";

    hero.innerHTML = `
      <div class="reader-hero-art">
        <img src="${route.heroImg}" alt="${route.title}" style="object-position: ${route.heroPos || "50% 20%"};" decoding="async">
      </div>
      <div class="reader-hero-info">
        <span class="reader-kicker">GRZECH: ${route.sinLabel} &middot; ${route.jpTitle}</span>
        <h1 class="reader-title">${route.title}</h1>
        <blockquote class="reader-quote">${route.quote}</blockquote>
        <p class="reader-lead">${route.lead}</p>
        <div class="reader-dossier-grid">${dossierHtml}</div>
        ${readFullBtnHtml}
      </div>
    `;

    const article = document.createElement("section");
    article.className = "reader-article";

    const divParas = route.divergenceLong.map((p) => `<p>${p}</p>`).join("");
    const storyParas = route.storyLong.map((p) => `<p>${p}</p>`).join("");
    const fatesHtml = route.fates
      .map(
        (f) => `
          <div class="fate-card">
            <span class="fate-card-status">${f.status}</span>
            <div class="fate-card-name">${f.name}</div>
            <p>${f.text}</p>
          </div>
        `
      )
      .join("");

    const isSideArt = route.secondLayout === "side";
    const sec2Html = isSideArt
      ? `
      <div class="reader-section">
        <div class="reader-section-head">
          <span class="reader-sec-num">02</span>
          <h2 class="reader-sec-title">Przebieg tej linii czasowej</h2>
        </div>
        <div class="reader-split-layout">
          <div class="reader-split-text">${storyParas}</div>
          <figure class="reader-gallery-figure reader-gallery-figure--side">
            <div class="reader-gallery-img-wrap">
              <img src="${route.secondImg}" alt="Ilustracja: ${route.title}" loading="lazy" decoding="async">
            </div>
            <figcaption>${route.secondCaption}</figcaption>
          </figure>
        </div>
      </div>
      `
      : `
      <div class="reader-section">
        <div class="reader-section-head">
          <span class="reader-sec-num">02</span>
          <h2 class="reader-sec-title">Przebieg tej linii czasowej</h2>
        </div>
        ${storyParas}
      </div>

      <figure class="reader-gallery-figure">
        <div class="reader-gallery-img-wrap">
          <img src="${route.secondImg}" alt="Ilustracja: ${route.title}" loading="lazy" decoding="async">
        </div>
        <figcaption>${route.secondCaption}</figcaption>
      </figure>
      `;

    article.innerHTML = `
      <div class="reader-section">
        <div class="reader-section-head">
          <span class="reader-sec-num">01</span>
          <h2 class="reader-sec-title">Punkt rozgałęzienia — co poszło inaczej?</h2>
        </div>
        ${divParas}
      </div>

      ${sec2Html}

      <div class="reader-section">
        <div class="reader-section-head">
          <span class="reader-sec-num">03</span>
          <h2 class="reader-sec-title">Losy kluczowych postaci</h2>
        </div>
        <div class="fates-grid">${fatesHtml}</div>
      </div>

      <div class="reader-section">
        <div class="reader-section-head">
          <span class="reader-sec-num">04</span>
          <h2 class="reader-sec-title">Finał i cena tej ścieżki</h2>
        </div>
        <div class="reader-verdict-box">
          <p>${route.ending}</p>
          ${readFullBtnHtml}
        </div>
      </div>
    `;

    el.ifReaderContent.appendChild(hero);
    el.ifReaderContent.appendChild(article);
  }

  function syncReaderFooter(route) {
    const idx = IF_ROUTES.findIndex((r) => r.id === route.id);
    const prevRoute = IF_ROUTES[(idx - 1 + IF_ROUTES.length) % IF_ROUTES.length];
    const nextRoute = IF_ROUTES[(idx + 1) % IF_ROUTES.length];

    setText(el.btnReaderPrev, `← ${prevRoute.shortName} IF`);
    setText(el.btnReaderNext, `${nextRoute.shortName} IF →`);
    el.btnReaderPrev.dataset.targetId = prevRoute.id;
    el.btnReaderNext.dataset.targetId = nextRoute.id;

    const isRead = Boolean(readMap[route.id]);
    el.btnReaderMarkRead.classList.toggle("is-checked", isRead);
    setText(el.btnReaderMarkRead, isRead ? "✓ Oznaczono jako przeczytaną" : "Oznacz jako przeczytaną");
  }

  // =========================================================================
  // WSPÓLNE KOMPONENTY: PRZEJŚCIE STRON, MENU, TŁO WIDEO, AUDIO Z PRZEWIJANIEM
  // =========================================================================
  let isPageTransitioning = false;

  function saveAudioHandoff() {
    if (!el.bgAudio) return;
    try {
      if (Number.isFinite(el.bgAudio.currentTime) && el.bgAudio.currentTime > 0.5) {
        localStorage.setItem(STORAGE_KEYS.audioTime, el.bgAudio.currentTime.toFixed(2));
        localStorage.setItem(STORAGE_KEYS.audioTs, String(Date.now()));
      }
    } catch (_) {
      // ignoruj
    }
  }

  function initPageTransition() {
    const overlay = document.getElementById("page-transition");
    if (!overlay) return;

    const clearOverlay = () => {
      isPageTransitioning = false;
      overlay.classList.remove("is-leaving", "is-entering");
      if (el.bgAudio && el.audioVolume) {
        const v = parseInt(el.audioVolume.value, 10);
        el.bgAudio.volume = (Number.isNaN(v) ? 35 : v) / 100;
      }
    };

    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        overlay.classList.remove("is-entering");
      }, 90);
    });

    window.addEventListener("pageshow", (evt) => {
      if (evt.persisted) clearOverlay();
    });
    window.addEventListener("pagehide", saveAudioHandoff);
  }

  function navigateWithTransition(href, labelText) {
    if (!href || isPageTransitioning) return;
    saveAudioHandoff();

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const overlay = document.getElementById("page-transition");
    if (!overlay || prefersReduced) {
      window.location.href = href;
      return;
    }

    isPageTransitioning = true;
    const labelEl = document.getElementById("page-transition-label");
    if (labelEl && labelText) labelEl.textContent = labelText;

    if (el.bgAudio && !el.bgAudio.paused) {
      el.bgAudio.volume = el.bgAudio.volume * 0.45;
    }

    overlay.classList.remove("is-entering");
    overlay.classList.add("is-leaving");

    window.setTimeout(() => {
      window.location.href = href;
    }, 560);
  }

  function initSideDrawer() {
    const trigger = document.getElementById("nav-trigger");
    const drawer = document.getElementById("side-drawer");
    const backdrop = document.getElementById("drawer-backdrop");
    const closeBtn = document.getElementById("drawer-close");
    const linkMain = document.getElementById("nav-link-main");
    const linkRankings = document.getElementById("nav-link-rankings");
    const linkQuiz = document.getElementById("nav-link-quiz");
    const linkCut = document.getElementById("nav-link-cut");
    const linkIf = document.getElementById("nav-link-if");
    const linkDle = document.getElementById("nav-link-dle");

    if (!trigger || !drawer || !backdrop) return;

    if (window.location.protocol !== "file:") {
      if (linkMain && SITE_LINKS.main) linkMain.href = SITE_LINKS.main;
      if (linkRankings && SITE_LINKS.rankings) linkRankings.href = SITE_LINKS.rankings;
      if (linkQuiz && SITE_LINKS.quiz) linkQuiz.href = SITE_LINKS.quiz;
      if (linkCut && SITE_LINKS.cut) linkCut.href = SITE_LINKS.cut;
      if (linkIf && SITE_LINKS.if) linkIf.href = SITE_LINKS.if;
      if (linkDle && SITE_LINKS.dle) linkDle.href = SITE_LINKS.dle;
    }

    function setOpen(isOpen) {
      drawer.classList.toggle("is-open", isOpen);
      backdrop.classList.toggle("is-open", isOpen);
      trigger.setAttribute("aria-expanded", String(isOpen));
      drawer.setAttribute("aria-hidden", String(!isOpen));
      backdrop.setAttribute("aria-hidden", String(!isOpen));
    }

    [linkMain, linkRankings, linkQuiz, linkCut, linkIf, linkDle].forEach((link) => {
      if (!link) return;
      link.addEventListener("click", (evt) => {
        if (evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey || evt.button !== 0) return;
        evt.preventDefault();
        setOpen(false);
        if (link.classList.contains("is-current")) {
          if (activeRouteId) closeReader(true);
          return;
        }
        navigateWithTransition(link.href, link.dataset.transitionLabel || "COUNTER");
      });
    });

    trigger.addEventListener("click", () => setOpen(!drawer.classList.contains("is-open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (evt) => {
      if (evt.key === "Escape" && drawer.classList.contains("is-open")) setOpen(false);
    });
  }

  function initBackgroundVideo() {
    const bgVideo = document.getElementById("bg-video");
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!bgVideo || prefersReducedMotion) return;

    bgVideo.muted = true;
    bgVideo.addEventListener("playing", () => document.body.classList.add("has-bg-video"));
    bgVideo.addEventListener("error", () => document.body.classList.remove("has-bg-video"));

    function syncVideoPlayback() {
      if (!document.hidden) {
        const p = bgVideo.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => document.body.classList.remove("has-bg-video"));
        }
      } else {
        bgVideo.pause();
      }
    }

    document.addEventListener("visibilitychange", syncVideoPlayback);
    syncVideoPlayback();
  }

  function initAudioPlayer() {
    if (!el.audioBar || PLAYLIST.length === 0) return;

    const audio = el.bgAudio || new Audio();
    audio.preload = "metadata";

    let trackIndex = 0;
    let userPaused = false;
    let unlockArmed = false;
    let isScrubbing = false;
    let scrubRatio = 0;
    let pendingSeekRatio = null;
    let pendingResumeSec = null;

    try {
      const savedIdx = parseInt(localStorage.getItem(STORAGE_KEYS.audioTrack), 10);
      if (!Number.isNaN(savedIdx) && savedIdx >= 0 && savedIdx < PLAYLIST.length) {
        trackIndex = savedIdx;
      }
      const savedVol = parseInt(localStorage.getItem(STORAGE_KEYS.audioVol), 10);
      if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 100) {
        el.audioVolume.value = String(savedVol);
      }
      userPaused = localStorage.getItem(STORAGE_KEYS.audioPaused) === "1";

      const savedTs = parseInt(localStorage.getItem(STORAGE_KEYS.audioTs), 10);
      const savedTime = parseFloat(localStorage.getItem(STORAGE_KEYS.audioTime));
      if (!Number.isNaN(savedTs) && Date.now() - savedTs < 10000 && Number.isFinite(savedTime) && savedTime > 0.5) {
        pendingResumeSec = savedTime;
      }
      localStorage.removeItem(STORAGE_KEYS.audioTs);
    } catch (_) {
      // ignoruj
    }

    function formatAudioTime(sec) {
      if (!Number.isFinite(sec) || sec < 0) return "0:00";
      const total = Math.floor(sec);
      return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
    }

    const initVol = parseInt(el.audioVolume.value, 10);
    audio.volume = (Number.isNaN(initVol) ? 35 : initVol) / 100;
    audio.autoplay = !userPaused;
    audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);

    function applyProgressVisual(ratio, active) {
      const clamped = Math.min(1, Math.max(0, ratio));
      if (el.audioProgressFill) {
        el.audioProgressFill.classList.toggle("is-active", active);
        el.audioProgressFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
      }
      if (el.audioProgressThumb) {
        el.audioProgressThumb.classList.toggle("is-visible", active);
        el.audioProgressThumb.style.left = `${(clamped * 100).toFixed(2)}%`;
      }
      if (el.audioProgressTrack) {
        el.audioProgressTrack.setAttribute("aria-valuenow", String(Math.round(clamped * 100)));
      }
    }

    function updateAudioProgress() {
      if (!el.audioProgressFill || isScrubbing) return;
      const dur = audio.duration;
      const ratio = Number.isFinite(dur) && dur > 0 ? Math.min(1, Math.max(0, audio.currentTime / dur)) : 0;
      applyProgressVisual(ratio, !audio.paused || ratio > 0);
    }

    function getRatioFromPointer(evt) {
      if (!el.audioProgressTrack) return 0;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return 0;
      return Math.min(1, Math.max(0, (evt.clientX - rect.left) / rect.width));
    }

    function updateScrubTooltip(clientX, ratio) {
      if (!el.audioProgressTrack || !el.audioProgressTooltip) return;
      const rect = el.audioProgressTrack.getBoundingClientRect();
      if (!rect.width) return;
      const x = Math.min(Math.max(clientX - rect.left, 44), Math.max(44, rect.width - 44));
      el.audioProgressTooltip.style.left = `${x.toFixed(1)}px`;
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        el.audioProgressTooltip.textContent = `${formatAudioTime(ratio * dur)} / ${formatAudioTime(dur)}`;
        el.audioProgressTooltip.classList.add("has-time");
      } else {
        el.audioProgressTooltip.classList.remove("has-time");
      }
    }

    function seekToRatio(ratio) {
      const clamped = Math.min(1, Math.max(0, ratio));
      const dur = audio.duration;
      if (Number.isFinite(dur) && dur > 0) {
        audio.currentTime = Math.min(Math.max(0, clamped * dur), Math.max(0, dur - 0.1));
        pendingSeekRatio = null;
        applyProgressVisual(clamped, true);
      } else {
        pendingSeekRatio = clamped;
        applyProgressVisual(clamped, true);
      }
    }

    function updateAudioUI() {
      const track = PLAYLIST[trackIndex];
      const playing = !audio.paused && !audio.ended;
      el.audioBar.classList.toggle("is-playing", playing);
      el.audioBar.classList.toggle("is-armed", unlockArmed && !playing && !userPaused);
      setText(el.audioTrackName, track.title);
      setText(el.audioTrackIdx, `${trackIndex + 1}/${PLAYLIST.length}`);
      el.audioTrackBtn.title = playing
        ? `${track.title} (${track.subtitle}) — gra w pętli`
        : unlockArmed && !userPaused
          ? `${track.title} — kliknij dowolne miejsce na stronie lub ▶, aby uruchomić muzykę`
          : `${track.title} (${track.subtitle}) — wstrzymano`;
      updateAudioProgress();
    }

    function loadTrack(index, shouldPlay) {
      trackIndex = ((index % PLAYLIST.length) + PLAYLIST.length) % PLAYLIST.length;
      const track = PLAYLIST[trackIndex];
      pendingSeekRatio = null;
      isScrubbing = false;
      if (el.audioProgressTrack) el.audioProgressTrack.classList.remove("is-scrubbing");
      applyProgressVisual(0, false);
      audio.src = encodeAssetPath(track.file);
      try {
        localStorage.setItem(STORAGE_KEYS.audioTrack, String(trackIndex));
      } catch (_) {
        // ignoruj
      }
      updateAudioUI();
      if (shouldPlay) attemptPlay(false);
    }

    function disarmUnlock() {
      if (!unlockArmed) return;
      unlockArmed = false;
      window.removeEventListener("mousedown", handleFirstInteraction, true);
      window.removeEventListener("click", handleFirstInteraction, true);
      window.removeEventListener("touchend", handleFirstInteraction, true);
      window.removeEventListener("keydown", handleFirstInteraction, true);
    }

    function handleFirstInteraction(evt) {
      if (el.audioBar.contains(evt.target) || (el.audioProgressTrack && el.audioProgressTrack.contains(evt.target))) {
        return;
      }
      if (!userPaused && audio.paused) attemptPlay(false);
    }

    function armUnlock() {
      if (unlockArmed || userPaused) return;
      unlockArmed = true;
      window.addEventListener("mousedown", handleFirstInteraction, true);
      window.addEventListener("click", handleFirstInteraction, true);
      window.addEventListener("touchend", handleFirstInteraction, true);
      window.addEventListener("keydown", handleFirstInteraction, true);
      updateAudioUI();
    }

    function attemptPlay(isAutoAttempt) {
      if (!audio.src) audio.src = encodeAssetPath(PLAYLIST[trackIndex].file);
      const promise = audio.play();
      if (promise && typeof promise.then === "function") {
        promise.then(
          () => {
            disarmUnlock();
            updateAudioUI();
          },
          () => {
            if (isAutoAttempt) armUnlock();
            else updateAudioUI();
          }
        );
      } else {
        disarmUnlock();
        updateAudioUI();
      }
    }

    function togglePlay() {
      disarmUnlock();
      if (audio.paused) {
        userPaused = false;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
        } catch (_) {
          // ignoruj
        }
        attemptPlay(false);
      } else {
        userPaused = true;
        try {
          localStorage.setItem(STORAGE_KEYS.audioPaused, "1");
        } catch (_) {
          // ignoruj
        }
        audio.pause();
        updateAudioUI();
      }
    }

    function playNextTrack() {
      disarmUnlock();
      userPaused = false;
      try {
        localStorage.setItem(STORAGE_KEYS.audioPaused, "0");
      } catch (_) {
        // ignoruj
      }
      loadTrack(trackIndex + 1, true);
      showToast(`Odtwarzanie: ${PLAYLIST[trackIndex].title} (${trackIndex + 1}/${PLAYLIST.length})`);
    }

    audio.addEventListener("ended", () => loadTrack(trackIndex + 1, true));
    audio.addEventListener("play", updateAudioUI);
    audio.addEventListener("pause", updateAudioUI);
    audio.addEventListener("timeupdate", updateAudioProgress);
    audio.addEventListener("loadedmetadata", () => {
      if (pendingSeekRatio !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(Math.max(0, pendingSeekRatio * audio.duration), Math.max(0, audio.duration - 0.1));
        pendingSeekRatio = null;
        pendingResumeSec = null;
      } else if (pendingResumeSec !== null && Number.isFinite(audio.duration) && audio.duration > 0) {
        audio.currentTime = Math.min(pendingResumeSec, Math.max(0, audio.duration - 0.5));
        pendingResumeSec = null;
      }
      updateAudioProgress();
    });

    if (el.audioProgressTrack) {
      el.audioProgressTrack.addEventListener("pointerdown", (evt) => {
        if (evt.pointerType === "mouse" && evt.button !== 0) return;
        evt.preventDefault();
        isScrubbing = true;
        scrubRatio = getRatioFromPointer(evt);
        el.audioProgressTrack.classList.add("is-scrubbing");
        try {
          el.audioProgressTrack.setPointerCapture(evt.pointerId);
        } catch (_) {
          // ignoruj
        }
        applyProgressVisual(scrubRatio, true);
        updateScrubTooltip(evt.clientX, scrubRatio);
      });

      el.audioProgressTrack.addEventListener("pointermove", (evt) => {
        const ratio = getRatioFromPointer(evt);
        if (isScrubbing) {
          scrubRatio = ratio;
          applyProgressVisual(scrubRatio, true);
          updateScrubTooltip(evt.clientX, scrubRatio);
        } else if (evt.pointerType === "mouse") {
          el.audioProgressTrack.classList.add("is-hovering");
          updateScrubTooltip(evt.clientX, ratio);
        }
      });

      const finishScrub = (evt) => {
        if (!isScrubbing) return;
        isScrubbing = false;
        el.audioProgressTrack.classList.remove("is-scrubbing");
        try {
          if (el.audioProgressTrack.hasPointerCapture(evt.pointerId)) {
            el.audioProgressTrack.releasePointerCapture(evt.pointerId);
          }
        } catch (_) {
          // ignoruj
        }
        seekToRatio(scrubRatio);
        if (!userPaused && audio.paused) attemptPlay(false);
      };

      el.audioProgressTrack.addEventListener("pointerup", finishScrub);
      el.audioProgressTrack.addEventListener("pointercancel", finishScrub);
      el.audioProgressTrack.addEventListener("pointerleave", () => {
        el.audioProgressTrack.classList.remove("is-hovering");
      });

      el.audioProgressTrack.addEventListener("keydown", (evt) => {
        const dur = audio.duration;
        if (!Number.isFinite(dur) || dur <= 0) return;
        if (evt.key === "ArrowRight") {
          evt.preventDefault();
          seekToRatio((audio.currentTime + 5) / dur);
        } else if (evt.key === "ArrowLeft") {
          evt.preventDefault();
          seekToRatio((audio.currentTime - 5) / dur);
        } else if (evt.key === "Home") {
          evt.preventDefault();
          seekToRatio(0);
        } else if (evt.key === "End") {
          evt.preventDefault();
          seekToRatio(1);
        }
      });
    }

    el.audioToggle.addEventListener("click", togglePlay);
    el.audioTrackBtn.addEventListener("click", togglePlay);
    el.audioNext.addEventListener("click", playNextTrack);
    el.audioVolume.addEventListener("input", () => {
      const vol = parseInt(el.audioVolume.value, 10) || 0;
      audio.volume = vol / 100;
      try {
        localStorage.setItem(STORAGE_KEYS.audioVol, String(vol));
      } catch (_) {
        // ignoruj
      }
    });

    updateAudioUI();
    if (!userPaused) attemptPlay(true);
  }

  // =========================================================================
  // PODPIĘCIE ZDARZEŃ I START
  // =========================================================================
  el.ifScopeGroup.querySelectorAll(".pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      unlockedScope = parseInt(btn.dataset.scope, 10) || 2;
      try {
        localStorage.setItem(STORAGE_KEYS.scope, String(unlockedScope));
      } catch (_) {
        // ignoruj
      }
      renderHub();
      showToast(unlockedScope === 4 ? "Odblokowano wszystkie 6 ścieżek IF." : "Ukryto spoilery S4 (Gluttony IF).");
    });
  });

  el.btnReaderBack.addEventListener("click", () => closeReader(true));

  [el.btnReaderPrev, el.btnReaderNext].forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.dataset.targetId;
      const route = getRouteById(targetId);
      if (!route) return;
      if (isRouteLocked(route)) {
        unlockedScope = 4;
        try {
          localStorage.setItem(STORAGE_KEYS.scope, "4");
        } catch (_) {
          // ignoruj
        }
      }
      openRoute(targetId, true);
    });
  });

  el.btnReaderMarkRead.addEventListener("click", () => {
    if (!activeRouteId) return;
    if (readMap[activeRouteId]) delete readMap[activeRouteId];
    else readMap[activeRouteId] = true;
    saveJson(STORAGE_KEYS.read, readMap);
    const route = getRouteById(activeRouteId);
    if (route) {
      syncReaderFooter(route);
      renderQuickTabs();
    }
  });

  window.addEventListener("popstate", () => {
    const hashId = (window.location.hash || "").replace(/^#/, "");
    if (hashId && getRouteById(hashId)) {
      openRoute(hashId, false);
    } else {
      closeReader(false);
    }
  });

  initPageTransition();
  initSideDrawer();
  initBackgroundVideo();
  initAudioPlayer();
  renderHub();

  // Obsługa bezpośredniego wejścia przez hash np. #pride
  const initialHash = (window.location.hash || "").replace(/^#/, "");
  if (initialHash && getRouteById(initialHash)) {
    const initRoute = getRouteById(initialHash);
    if (!isRouteLocked(initRoute)) openRoute(initialHash, false);
  }
})();
