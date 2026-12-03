import type { Project } from "../types"

// Media for this project goes in public/work/mergers-misfits/
const mergersmisfits: Project = {
    id: "mergers-misfits",
    title: "Mergers & Misfits",
    type: { en: "Game in development · 2D action roguelite", de: "Game in Entwicklung · 2D-Action-Roguelite" },
    summary: {
        en: "A burnt-out office worker who makes music and art at night quits for good, and fights his way up a corporate tower with his guitar, freeing his co-workers one floor at a time.",
        de: "Ein ausgebrannter Büroangestellter, der nachts Musik und Kunst macht, kündigt endgültig und kämpft sich mit seiner Gitarre einen Konzernturm hoch. Stockwerk für Stockwerk befreit er dabei seine Arbeitskollegen.",
    },
    role: {
        en: "Solo: game design, code, art, animation, music, writing",
        de: "Solo: Game Design, Code, Art, Animation, Musik, Story",
    },
    status: "wip",
    tags: [{ en: "Game design", de: "Game Design" }, "Unity", "C#", { en: "Hand-drawn", de: "Handgezeichnet" }],
    thumbnail: {
        src: "/work/mergers-misfits/cover-art.jpg",
        alt: { en: "Mergers & Misfits cover art", de: "Cover-Art von Mergers & Misfits" },
        width: 1916,
        height: 1082,
    },
    links: [],

    idea: {
        text: [
            {
                en: "The player is a bit like me: a desk worker who does music and art in his free time. The game is about taking your life and creativity back.",
                de: "Der Spieler ist ein bisschen wie ich: ein Bürojob-Typ, der in seiner Freizeit Musik und Kunst macht. Im Game geht es darum, sich sein Leben und seine Kreativität zurückzuholen.",
            },
            {
                en: "The world is a huge glass skyscraper that works like a merger machine: it swallows small companies, studios and artists and turns them all into the same grey, faceless style. Its newest weapon is an AI lab that “acquires” people's art. Every floor is a department, from the Lobby up to the Boardroom, so you climb the corporate ladder, literally.",
                de: "Die Welt ist ein riesiger Glas-Wolkenkratzer, der wie eine Fusionsmaschine funktioniert: Er schluckt kleine Firmen, Studios und Künstler und macht aus allen denselben grauen, gesichtslosen Stil. Seine neuste Waffe ist ein KI-Labor, das die Kunst von Menschen «übernimmt». Jedes Stockwerk ist eine Abteilung, von der Lobby bis zum Boardroom. Man klettert die Karriereleiter also wortwörtlich hoch.",
            },
            {
                en: "My main design rule: freeing people is better than beating them, but it takes skill and effort. Workers are freed by talking and jamming with them on the beat, middle managers by parrying their memos back upstairs. Only the higher-ups have to be beaten.",
                de: "Meine wichtigste Design-Regel: Menschen befreien ist besser als sie zu besiegen, braucht aber Können und Aufwand. Angestellte befreit man, indem man mit ihnen redet und im Takt jammt, mittlere Manager, indem man ihre Memos im Takt nach oben zurückschlägt. Nur die Chefs muss man wirklich besiegen.",
            },
            {
                en: "The five design pillars: human-made vs. machine-made in everything (art, music, story) · freeing beats fighting, but takes skill · the world remembers your choices across runs · goofy surface, sincere heart (punch up, not down) · short and dense beats long and repetitive.",
                de: "Die fünf Design-Pfeiler: menschengemacht gegen maschinengemacht, in allem (Kunst, Musik, Story) · befreien schlägt kämpfen, braucht aber Können · die Welt merkt sich deine Entscheidungen über mehrere Runs · alberne Oberfläche, ehrlicher Kern (nach oben treten, nicht nach unten) · kurz und dicht statt lang und repetitiv.",
            },
        ],
        media: [
            {
                type: "image",
                src: "/work/mergers-misfits/cover-art.jpg",
                alt: {
                    en: "Cover art: the title Mergers & Misfits in hand-drawn, zine-style letters on a red, yellow and purple collage, over a grey corporate skyline with the cast as black silhouettes.",
                    de: "Cover-Art: der Titel Mergers & Misfits in handgezeichneten Zine-Buchstaben auf einer roten, gelben und violetten Collage, über einer grauen Konzern-Skyline mit den Figuren als schwarze Silhouetten.",
                },
                width: 1916,
                height: 1082,
                caption: {
                    en: "Cover art: hand-drawn, zine-style title over the grey corporate skyline, with the cast as silhouettes.",
                    de: "Cover-Art: handgezeichneter Titel im Zine-Stil über der grauen Konzern-Skyline, davor die Figuren als Silhouetten.",
                },
            },
        ],
    },

    process: {
        text: [
            {
                en: "It started as doodles in my notebook. My ideas went back and forth between a goofy world and a serious one, mostly inspired by Hollow Knight, Scott Pilgrim and Deltarune. In the end I kept both: a goofy surface with a sincere heart.",
                de: "Angefangen hat es mit Kritzeleien in meinem Notizbuch. Meine Ideen schwankten zwischen einer albernen und einer ernsten Welt, vor allem inspiriert von Hollow Knight, Scott Pilgrim und Deltarune. Am Ende habe ich beides behalten: eine alberne Oberfläche mit einem ehrlichen Kern.",
            },
            {
                en: "The game changed a lot on the way. The first version was a top-down fighter where you challenge enemies to 1v1 duels in an arena. Now it's a side-view game where duels are music battles that run on a beat.",
                de: "Das Spiel hat sich unterwegs stark verändert. Die erste Version war ein Kampfspiel in Draufsicht, in dem man Gegner zu 1-gegen-1-Duellen in einer Arena herausfordert. Jetzt ist es ein Side-View-Game, in dem Duelle Musik-Battles im Takt sind.",
            },
            {
                en: "Two art styles tell the story. The corporate world is flat vector art made on the computer, with long limbs, tiny heads, blank faces and greys. The hero and everyone he frees are drawn by hand on paper in pencil and fineliner and scanned in. When you free a worker, their flat look gets swapped for a hand-drawn one. The music follows the same split: sterile elevator muzak on corporate floors, 2000s pop-punk and garage rock once a floor is free.",
                de: "Zwei Grafikstile erzählen die Geschichte. Die Konzernwelt ist flache Vektorgrafik vom Computer, mit langen Gliedern, winzigen Köpfen, leeren Gesichtern und Grautönen. Der Held und alle, die er befreit, sind von Hand auf Papier gezeichnet, mit Bleistift und Fineliner, und eingescannt. Befreit man jemanden, wird sein flacher Look durch einen handgezeichneten ersetzt. Die Musik folgt derselben Trennung: sterile Fahrstuhlmusik auf den Konzern-Stockwerken, 2000er-Pop-Punk und Garage Rock, sobald ein Stockwerk frei ist.",
            },
            {
                en: "Right now I'm in Phase 1: a grey-box prototype with placeholder shapes. The rule for moving on: freeing a worker by jamming on the beat has to feel good even with rectangles.",
                de: "Zurzeit bin ich in Phase 1: ein Grey-Box-Prototyp mit Platzhalter-Formen. Die Regel, um weiterzumachen: Einen Angestellten durch Jammen im Takt zu befreien, muss sich schon mit Rechtecken gut anfühlen.",
            },
            {
                en: "One technical decision that matters for the feel: the beat clock runs on the audio hardware clock instead of the frame rate, so the timing never drifts. Every memo an enemy throws is calculated to arrive exactly on a beat.",
                de: "Eine technische Entscheidung, die für das Spielgefühl wichtig ist: Die Beat-Uhr läuft auf der Audio-Hardware-Uhr statt auf der Framerate, damit das Timing nie abdriftet. Jedes Memo, das ein Gegner wirft, ist so berechnet, dass es genau auf einem Beat ankommt.",
            },
            {
                en: "The corporate cast. Everyone in the tower is drawn in a flat, faceless corporate illustration style: smooth shapes, no outlines, muted greys and office blues. The look is the satire. The company merges everyone into the same bland house style, and the higher you go, the more comfortable people are inside it.",
                de: "Die Konzern-Besetzung. Alle im Turm sind im flachen, gesichtslosen Corporate-Illustrationsstil gezeichnet: glatte Formen, keine Konturen, gedämpfte Grautöne und Büroblau. Der Look ist die Satire. Die Firma presst alle in denselben faden Hausstil, und je weiter oben man ist, desto wohler fühlen sich die Leute darin.",
            },
            {
                en: "The Tired Intern (worker): unpaid, over-caffeinated and running on fumes. Slumped posture, oversized lanyard, a tray of coffee for everyone except himself. He doesn't want to fight; his attacks are slow, hesitant coffee-cup throws. He isn't an enemy, just someone stuck at the bottom. Talk to him and jam with him on the beat, and he's freed.",
                de: "Der müde Praktikant (Angestellter): unbezahlt, überkoffeiniert und am Ende seiner Kräfte. Krumme Haltung, viel zu langes Badge-Band, ein Tablett mit Kaffee für alle ausser für sich selbst. Er will nicht kämpfen; seine Angriffe sind langsame, zögerliche Würfe mit Kaffeebechern. Er ist kein Gegner, nur jemand, der ganz unten feststeckt. Rede mit ihm und jamme mit ihm im Takt, dann ist er befreit.",
            },
            {
                en: "The Middle Manager (manager, can be freed): the pipe the pressure flows through. Clipboard, tie, and a painted-on smile hiding someone just as tired as his team. Orders rain down on him from upstairs, and he passes them straight on in the same words: “Per my last email.” In duels he fights with memos and deadlines. Beating him isn't enough; you free him by breaking the chain, parrying his memos back upstairs on the beat. When it works, the fake smile cracks into a real, crooked, hand-drawn one, and he starts managing like a human and protecting his team.",
                de: "Der Middle Manager (Manager, kann befreit werden): das Rohr, durch das der Druck fliesst. Klemmbrett, Krawatte und ein aufgemaltes Lächeln, hinter dem jemand steckt, der genauso müde ist wie sein Team. Von oben prasseln Anweisungen auf ihn herab, und er gibt sie wortwörtlich weiter: «Wie in meiner letzten Mail erwähnt.» Im Duell kämpft er mit Memos und Deadlines. Ihn zu besiegen reicht nicht; man befreit ihn, indem man die Kette durchbricht und seine Memos im Takt nach oben zurückschlägt. Wenn das klappt, bricht das falsche Lächeln zu einem echten, schiefen, handgezeichneten auf, und er fängt an, wie ein Mensch zu führen und sein Team zu schützen.",
            },
            {
                en: "The HR Rep (higher-up, can only be humbled): blazer, lanyard, and a contract always ready to sign. She enforces the company's rules with a smile: policies, paperwork and mandatory fun. In duels she bans your moves with official stamps and traps you with forms. She's comfortable in the system, so she doesn't need saving: you can only win and take away her power.",
                de: "Die HR-Verantwortliche (Chefetage, kann nur in die Schranken gewiesen werden): Blazer, Badge-Band und immer einen Vertrag zum Unterschreiben bereit. Sie setzt die Firmenregeln mit einem Lächeln durch: Richtlinien, Papierkram und Pflicht-Spass. Im Duell verbietet sie deine Moves mit offiziellen Stempeln und stellt dir Fallen aus Formularen. Sie fühlt sich im System wohl, also muss sie nicht gerettet werden: Man kann nur gewinnen und ihr die Macht nehmen.",
            },
            {
                en: "The Security Guard (higher-up, can only be humbled): shoulders wider than the door frame, sunglasses indoors, arms permanently crossed. He guards the floor, challenges anyone without a badge, and is the one who drags you off the stage when a duel takes too long. His attacks are heavy shoves and calls for backup. Build enough reputation, and he starts conveniently looking the other way.",
                de: "Der Security-Mann (Chefetage, kann nur in die Schranken gewiesen werden): Schultern breiter als der Türrahmen, Sonnenbrille drinnen, Arme dauernd verschränkt. Er bewacht das Stockwerk, hält alle ohne Badge auf und ist derjenige, der dich von der Bühne zerrt, wenn ein Duell zu lange dauert. Er greift mit schweren Stössen an und ruft Verstärkung. Hast du genug Ruf aufgebaut, schaut er plötzlich ganz zufällig weg.",
            },
            {
                en: "The Executive (boss): a towering, faceless giant in a black suit, the gold tie the only rich colour in the whole corporate world. He never puts down the phone, because he's always in a call with someone even higher up. He fights with booming phone calls, ground-shaking slams and falling stock charts, and he can't be freed, only brought down.",
                de: "Der Executive (Boss): ein riesiger, gesichtsloser Hüne im schwarzen Anzug; die goldene Krawatte ist die einzige satte Farbe in der ganzen Konzernwelt. Er legt das Telefon nie weg, weil er immer mit jemandem telefoniert, der noch weiter oben ist. Er kämpft mit dröhnenden Anrufen, Schlägen, die den Boden beben lassen, und abstürzenden Börsenkursen. Befreien kann man ihn nicht, nur zu Fall bringen.",
            },
            {
                en: "The AI Art-Generator (boss): the corporation's newest way of “acquiring”: a glossy, uncanny robot that takes people's art and music directly. It's more polished than anything else in the tower, and slightly wrong. It scans the hero and attacks with soulless copies of his own riffs, so the only way to beat it is to play something it can't predict.",
                de: "Der KI-Kunstgenerator (Boss): die neuste Art des Konzerns, sich Dinge «einzuverleiben»: ein glänzender, unheimlicher Roboter, der sich die Kunst und Musik der Leute direkt nimmt. Er ist polierter als alles andere im Turm, und dabei ein bisschen falsch. Er scannt den Helden und greift mit seelenlosen Kopien von dessen eigenen Riffs an. Besiegen kann man ihn nur, indem man etwas spielt, das er nicht vorhersehen kann.",
            },
            {
                en: "The Freed Worker: what happens when someone gets out. The same person, same pose, but redrawn by hand: scratchy pencil lines, coloured pencil going outside the lines, a sticker on the sleeve and, for the first time, a real face. Freed workers stay changed, colour their floor, and can join the hero's band.",
                de: "Der befreite Angestellte: Das passiert, wenn jemand rauskommt. Dieselbe Person, dieselbe Pose, aber von Hand neu gezeichnet: kratzige Bleistiftlinien, Farbstift über den Rand hinaus, ein Sticker auf dem Ärmel und zum ersten Mal ein echtes Gesicht. Befreite bleiben verändert, bringen Farbe in ihr Stockwerk und können der Band des Helden beitreten.",
            },
        ],
        media: [
            {
                type: "image",
                src: "/work/mergers-misfits/enemies-concept-art.png",
                alt: {
                    en: "Lineup of the corporate cast in a flat grey style: Tired Intern with a coffee tray, Middle Manager with a clipboard, HR Rep with a contract, Security Guard with crossed arms, the Executive on the phone in a black suit and gold tie, and a glossy AI art-generator robot. Below, the Middle Manager freed and redrawn in scratchy coloured pencil, cheering.",
                    de: "Aufstellung der Konzern-Figuren im flachen, grauen Stil: müder Praktikant mit Kaffeetablett, Middle Manager mit Klemmbrett, HR-Verantwortliche mit Vertrag, Security-Mann mit verschränkten Armen, der Executive am Telefon in schwarzem Anzug und goldener Krawatte und ein glänzender KI-Kunstgenerator-Roboter. Darunter der befreite Middle Manager, mit kratzigem Farbstift neu gezeichnet und jubelnd.",
                },
                width: 1344,
                height: 896,
                caption: {
                    en: "The corporate cast, and a freed middle manager in the hand-drawn style. Early concept reference, AI-assisted. Final art in progress.",
                    de: "Die Konzern-Figuren und ein befreiter Middle Manager im handgezeichneten Stil. Frühe Konzept-Referenz, mit KI-Unterstützung erstellt. Die finale Grafik ist in Arbeit.",
                },
            },
        ],
    },

    outcome: {
        text: [
            {
                en: "Not playable yet. The Phase 1 prototype code has the beat clock with Perfect/Good/Off timing, memos timed to the beat, a ragdoll system for all characters, a world that remembers who you freed across runs, and colour that comes back around the hero as he walks through the grey offices.",
                de: "Noch nicht spielbar. Der Code des Phase-1-Prototyps hat die Beat-Uhr mit Perfect/Good/Off-Timing, Memos im Takt, ein Ragdoll-System für alle Figuren, eine Welt, die sich über Runs merkt, wen man befreit hat, und Farbe, die rund um den Helden zurückkommt, während er durch die grauen Büros läuft.",
            },
        ],
    },

    people: {
        text: [],
    },

    reflection: {
        text: [
            {
                en: "So far I have learned more about Unity and C#, but mostly about game design itself: I started to understand design principles and how to apply them to my work.",
                de: "Bisher habe ich mehr über Unity und C# gelernt, aber vor allem über Game Design selbst: Ich habe angefangen, Design-Prinzipien zu verstehen und sie in meiner Arbeit anzuwenden.",
            },
            {
                en: "What I'm learning right now: gameplay that's synced to audio, game feel and juice, 2D physics, save systems, Unity editor tools, getting hand-drawn art into the engine, frame-by-frame animation, and scoping a solo project so it actually gets finished. The target is a tight 3–5 hour game.",
                de: "Was ich gerade lerne: Gameplay, das mit Audio synchron läuft, Game Feel und Juice, 2D-Physik, Speichersysteme, Unity-Editor-Tools, handgezeichnete Grafik in die Engine bringen, Frame-by-Frame-Animation und ein Solo-Projekt so planen, dass es auch fertig wird. Ziel ist ein kompaktes Game von 3–5 Stunden.",
            },
        ],
    },
}

export default mergersmisfits