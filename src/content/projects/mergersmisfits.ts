import type { Project } from "../types"

// Media for this project goes in public/work/mergers-misfits/
const mergersmisfits: Project = {
    id: "mergers-misfits",
    title: "Mergers & Misfits",
    type: { en: "Game · Interaction study", de: "Game · Interaktionsstudie" },
    summary: {
        en: "A burnt-out office worker who makes music and art at night quits for good, and fights his way up a corporate tower with his guitar, freeing his co-workers one floor at a time.",
        de: "Ein ausgebrannter Büroangestellter, der nachts Musik und Kunst macht, kündigt endgültig und kämpft sich mit seiner Gitarre einen Konzernturm hoch. Stockwerk für Stockwerk befreit er dabei seine Arbeitskollegen.",
    },
    role: {
        en: "Solo: game design, code, art, animation, music, writing",
        de: "Solo: Game Design, Code, Art, Animation, Musik, Story",
    },
    question: {
        en: "Does the same interaction feel different when it's corporate vs. handmade and synced to music?",
        de: "Fühlt sich dieselbe Interaktion anders an, wenn sie nach Konzern aussieht statt handgemacht und im Takt der Musik?",
    },
    signals: ["screen", "sound"],
    forWhom: "TODO: who is it for?",
    testedWith: "TODO: who did you test it with?",
    tools: ["Unity", "C#"],
    timeSpan: "TODO: since when have you been working on it?",
    status: "wip",
    tags: [{ en: "Game design", de: "Game Design" }, { en: "2D action roguelite", de: "2D-Action-Roguelite" }, { en: "Hand-drawn", de: "Handgezeichnet" }],
    thumbnail: {
        src: "/work/mergers-misfits/cover-art.jpg",
        alt: { en: "Mergers & Misfits cover art", de: "Cover-Art von Mergers & Misfits" },
        width: 1916,
        height: 1082,
    },
    links: [],
    thread: true,

    idea: {
        text: [
            // DRAFT – Tristan to confirm
            {
                en: "What does the same action feel like when it's grey and corporate, or handmade and loud, in time with the music?",
                de: "Wie fühlt sich dieselbe Aktion an, wenn sie grau und nach Konzern aussieht, oder handgemacht und laut, im Takt der Musik?",
            },
            {
                en: "The player is a desk worker who does music and art in his free time. The game is about taking your life and creativity back.",
                de: "Der Spieler ist ein Bürojob-Typ, der in seiner Freizeit Musik und Kunst macht. Im Game geht es darum, sich sein Leben und seine Kreativität zurückzuholen.",
            },
            {
                en: "The world is a huge glass skyscraper that works like a merger machine: it swallows small companies, studios and artists and turns them all into the same grey, faceless style. Its newest weapon is an AI lab that “acquires” people's art. Every floor is a department, from the Lobby up to the Boardroom, so you climb the corporate ladder, literally.",
                de: "Die Welt ist ein riesiger Glas-Wolkenkratzer, der wie eine Fusionsmaschine funktioniert: Er schluckt kleine Firmen, Studios und Künstler und macht aus allen denselben grauen, gesichtslosen Stil. Seine neuste Waffe ist ein KI-Labor, das die Kunst von Menschen «übernimmt». Jedes Stockwerk ist eine Abteilung, von der Lobby bis zum Boardroom. Man klettert die Karriereleiter also wortwörtlich hoch.",
            },
        ],
        quote: {
            kicker: { en: "My main design rule", de: "Meine wichtigste Design-Regel" },
            text: {
                en: "Freeing people is better than beating them, but it takes skill and effort.",
                de: "Menschen befreien ist besser als sie zu besiegen, braucht aber Können und Aufwand.",
            },
            note: {
                en: "Workers are freed by talking and jamming with them on the beat, middle managers by parrying their memos back upstairs. Only the higher-ups have to be beaten.",
                de: "Angestellte befreit man, indem man mit ihnen redet und im Takt jammt, mittlere Manager, indem man ihre Memos im Takt nach oben zurückschlägt. Nur die Chefs muss man wirklich besiegen.",
            },
        },
        points: {
            title: { en: "The five design pillars", de: "Die fünf Design-Pfeiler" },
            items: [
                {
                    title: { en: "Human-made vs. machine-made", de: "Menschengemacht gegen maschinengemacht" },
                    text: { en: "in everything (art, music, story)", de: "in allem (Kunst, Musik, Story)" },
                },
                {
                    title: { en: "Freeing beats fighting", de: "Befreien schlägt kämpfen" },
                    text: { en: "but takes skill", de: "braucht aber Können" },
                },
                {
                    title: { en: "The world remembers your choices", de: "Die Welt merkt sich deine Entscheidungen" },
                    text: { en: "across runs", de: "über mehrere Runs" },
                },
                {
                    title: { en: "Goofy surface, sincere heart", de: "Alberne Oberfläche, ehrlicher Kern" },
                    text: { en: "punch up, not down", de: "nach oben treten, nicht nach unten" },
                },
                {
                    title: { en: "Short and dense", de: "Kurz und dicht" },
                    text: { en: "beats long and repetitive", de: "statt lang und repetitiv" },
                },
            ],
        },
        media: [
            {
                type: "image",
                src: "/work/mergers-misfits/cover-art.jpg",
                alt: {
                    en: "Cover art: the title Mergers & Misfits in first hand-drawn, later digital, zine-style letters on a red, yellow and purple collage, over a grey corporate skyline with the cast as black silhouettes.",
                    de: "Cover-Art: der Titel Mergers & Misfits in Zine-Buchstaben, zuerst von Hand gezeichnet, später digital, auf einer roten, gelben und violetten Collage, über einer grauen Konzern-Skyline mit den Figuren als schwarze Silhouetten.",
                },
                width: 1916,
                height: 1082,
                // Hand-drawn notes on top of this image. top/left/width in % of the image.
                // notes: [
                //     { src: "/hand/note-title.webp", width: 22, top: 6, left: 70, rotate: -6 },
                //     { src: "/hand/note-arrow.webp", width: 12, top: 60, left: 8, rotate: 10 },
                // ],
                caption: {
                    en: "Cover art: hand-drawn, zine-style title over the grey corporate skyline, with the cast as silhouettes.",
                    de: "Cover-Art: handgezeichneter Titel im Zine-Stil über der grauen Konzern-Skyline, davor die Figuren als Silhouetten.",
                },
            },
        ],
    },

    research: {
        text: ["TODO: who did you talk to or watch, and what did you learn? Keep quotes anonymous."],
    },

    process: {
        media: [
            { type: "slot", label: "Notebook doodles (the first characters)" },
            { type: "slot", kind: "compare", label: "Corporate vs hand-drawn, side by side (use type: \"compare\")" },
            { type: "slot", kind: "annotated", label: "Unity screenshot with labels (use type: \"annotated\")" },
        ],
        text: [
            {
                en: "It started as doodles in my notebook. My ideas went back and forth between a goofy world and a serious one, mostly inspired by Hollow Knight, Scott Pilgrim and Deltarune. In the end I kept both: ==a goofy surface with a sincere heart==.",
                de: "Angefangen hat es mit Kritzeleien in meinem Notizbuch. Meine Ideen schwankten zwischen einer albernen und einer ernsten Welt, vor allem inspiriert von Hollow Knight, Scott Pilgrim und Deltarune. Am Ende habe ich beides behalten: ==eine alberne Oberfläche mit einem ehrlichen Kern==.",
            },
            {
                en: "The game changed a lot on the way. The first version was a top-down fighter where you challenge enemies to 1v1 duels in an arena. Now it's a side-view game where ==duels are music battles that run on a beat==.",
                de: "Das Spiel hat sich unterwegs stark verändert. Die erste Version war ein Kampfspiel in Draufsicht, in dem man Gegner zu 1-gegen-1-Duellen in einer Arena herausfordert. Jetzt ist es ein Side-View-Game, in dem ==Duelle Musik-Battles im Takt sind==.",
            },
            {
                en: "Two art styles tell the story. The corporate world is flat vector art made on the computer, with long limbs, tiny heads, blank faces and greys. The hero and everyone he frees are drawn by hand on paper in pencil and fineliner and scanned in. ==When you free a worker, their flat look gets swapped for a hand-drawn one.== The music follows the same split: sterile elevator muzak on corporate floors, 2000s pop-punk and garage rock once a floor is free.",
                de: "Zwei Grafikstile erzählen die Geschichte. Die Konzernwelt ist flache Vektorgrafik vom Computer, mit langen Gliedern, winzigen Köpfen, leeren Gesichtern und Grautönen. Der Held und alle, die er befreit, sind von Hand auf Papier gezeichnet, mit Bleistift und Fineliner, und eingescannt. ==Befreit man jemanden, wird sein flacher Look durch einen handgezeichneten ersetzt.== Die Musik folgt derselben Trennung: sterile Fahrstuhlmusik auf den Konzern-Stockwerken, 2000er-Pop-Punk und Garage Rock, sobald ein Stockwerk frei ist.",
            },
            {
                en: "Right now I'm in Phase 1: a grey-box prototype with placeholder shapes. The rule for moving on: freeing a worker by jamming on the beat ==has to feel good even with rectangles==.",
                de: "Zurzeit bin ich in Phase 1: ein Grey-Box-Prototyp mit Platzhalter-Formen. Die Regel, um weiterzumachen: Einen Angestellten durch Jammen im Takt zu befreien, ==muss sich schon mit Rechtecken gut anfühlen==.",
            },
            {
                en: "One technical decision that matters for the feel: the beat clock runs on the ==audio hardware clock instead of the frame rate==, so the timing never drifts. Every memo an enemy throws is calculated to arrive exactly on a beat.",
                de: "Eine technische Entscheidung, die für das Spielgefühl wichtig ist: Die Beat-Uhr läuft auf der ==Audio-Hardware-Uhr statt auf der Framerate==, damit das Timing nie abdriftet. Jedes Memo, das ein Gegner wirft, ist so berechnet, dass es genau auf einem Beat ankommt.",
            },
        ],
        explore: {
            intro: {
                en: "==The corporate cast.== Everyone in the tower is drawn in a flat, faceless corporate illustration style: smooth shapes, no outlines, muted greys and office blues. The look is the satire. The company merges everyone into the same bland house style, and the higher you go, the more comfortable people are inside it.",
                de: "==Die Konzern-Besetzung.== Alle im Turm sind im flachen, gesichtslosen Corporate-Illustrationsstil gezeichnet: glatte Formen, keine Konturen, gedämpfte Grautöne und Büroblau. Der Look ist die Satire. Die Firma presst alle in denselben faden Hausstil, und je weiter oben man ist, desto wohler fühlen sich die Leute darin.",
            },
            image: {
                src: "/work/mergers-misfits/enemies-concept-art.png",
                alt: {
                    en: "Lineup of the corporate cast in a flat grey style: Tired Intern with a coffee tray, Middle Manager with a clipboard, HR Rep with a contract, Security Guard with crossed arms, the Executive on the phone in a black suit and gold tie, and a glossy AI art-generator robot. Below, the Middle Manager freed and redrawn in scratchy coloured pencil, cheering.",
                    de: "Aufstellung der Konzern-Figuren im flachen, grauen Stil: müder Praktikant mit Kaffeetablett, Middle Manager mit Klemmbrett, HR-Verantwortliche mit Vertrag, Security-Mann mit verschränkten Armen, der Executive am Telefon in schwarzem Anzug und goldener Krawatte und ein glänzender KI-Kunstgenerator-Roboter. Darunter der befreite Middle Manager, mit kratzigem Farbstift neu gezeichnet und jubelnd.",
                },
                width: 1344,
                height: 896,
                caption: {
                    en: "The corporate cast, and a freed middle manager in the hand-drawn style. Early concept reference. Final art in progress.",
                    de: "Die Konzern-Figuren und ein befreiter Middle Manager im handgezeichneten Stil. Frühe Konzept-Referenz. Die finale Grafik ist in Arbeit.",
                },
            },
            // box = [left, top, width, height], dot = [x, y], both in % of the image
            spots: [
                {
                    name: { en: "The Tired Intern", de: "Der müde Praktikant" },
                    kind: { en: "Worker", de: "Angestellter" },
                    tone: "sand",
                    hook: { en: "Unpaid, over-caffeinated and running on fumes.", de: "Unbezahlt, überkoffeiniert und am Ende seiner Kräfte." },
                    text: {
                        en: "Slumped posture, oversized lanyard, a tray of coffee for everyone except himself. He doesn't want to fight; his attacks are slow, hesitant coffee-cup throws. He isn't an enemy, just someone stuck at the bottom. Talk to him and jam with him on the beat, and he's freed.",
                        de: "Krumme Haltung, viel zu langes Badge-Band, ein Tablett mit Kaffee für alle ausser für sich selbst. Er will nicht kämpfen; seine Angriffe sind langsame, zögerliche Würfe mit Kaffeebechern. Er ist kein Gegner, nur jemand, der ganz unten feststeckt. Rede mit ihm und jamme mit ihm im Takt, dann ist er befreit.",
                    },
                    box: [3.5, 6, 12, 46],
                    dot: [15.3, 7.8],
                },
                {
                    name: { en: "The Middle Manager", de: "Der Middle Manager" },
                    kind: { en: "Manager", de: "Manager" },
                    tone: "soft",
                    status: { en: "Can be freed", de: "Kann befreit werden" },
                    hook: { en: "The pipe the pressure flows through.", de: "Das Rohr, durch das der Druck fliesst." },
                    text: {
                        en: "Clipboard, tie, and a painted-on smile hiding someone just as tired as his team. Orders rain down on him from upstairs, and he passes them straight on in the same words: “Per my last email.” In duels he fights with memos and deadlines. Beating him isn't enough; you free him by breaking the chain, parrying his memos back upstairs on the beat. When it works, the fake smile cracks into a real, crooked, hand-drawn one, and he starts managing like a human and protecting his team.",
                        de: "Klemmbrett, Krawatte und ein aufgemaltes Lächeln, hinter dem jemand steckt, der genauso müde ist wie sein Team. Von oben prasseln Anweisungen auf ihn herab, und er gibt sie wortwörtlich weiter: «Wie in meiner letzten Mail erwähnt.» Im Duell kämpft er mit Memos und Deadlines. Ihn zu besiegen reicht nicht; man befreit ihn, indem man die Kette durchbricht und seine Memos im Takt nach oben zurückschlägt. Wenn das klappt, bricht das falsche Lächeln zu einem echten, schiefen, handgezeichneten auf, und er fängt an, wie ein Mensch zu führen und sein Team zu schützen.",
                    },
                    box: [18.5, 3, 12, 49],
                    dot: [22.3, 3.9],
                },
                {
                    name: { en: "The HR Rep", de: "Die HR-Verantwortliche" },
                    kind: { en: "Higher-up", de: "Chefetage" },
                    tone: "olive",
                    status: { en: "Can only be humbled", de: "Kann nur in die Schranken gewiesen werden" },
                    hook: { en: "Blazer, lanyard, and a contract always ready to sign.", de: "Blazer, Badge-Band und immer einen Vertrag zum Unterschreiben bereit." },
                    text: {
                        en: "She enforces the company's rules with a smile: policies, paperwork and mandatory fun. In duels she bans your moves with official stamps and traps you with forms. She's comfortable in the system, so she doesn't need saving: you can only win and take away her power.",
                        de: "Sie setzt die Firmenregeln mit einem Lächeln durch: Richtlinien, Papierkram und Pflicht-Spass. Im Duell verbietet sie deine Moves mit offiziellen Stempeln und stellt dir Fallen aus Formularen. Sie fühlt sich im System wohl, also muss sie nicht gerettet werden: Man kann nur gewinnen und ihr die Macht nehmen.",
                    },
                    box: [35.5, 6, 11.5, 46],
                    dot: [35, 8.4],
                },
                {
                    name: { en: "The Security Guard", de: "Der Security-Mann" },
                    kind: { en: "Higher-up", de: "Chefetage" },
                    tone: "olive",
                    status: { en: "Can only be humbled", de: "Kann nur in die Schranken gewiesen werden" },
                    hook: { en: "Shoulders wider than the door frame, sunglasses indoors, arms permanently crossed.", de: "Schultern breiter als der Türrahmen, Sonnenbrille drinnen, Arme dauernd verschränkt." },
                    text: {
                        en: "He guards the floor, challenges anyone without a badge, and is the one who drags you off the stage when a duel takes too long. His attacks are heavy shoves and calls for backup. Build enough reputation, and he starts conveniently looking the other way.",
                        de: "Er bewacht das Stockwerk, hält alle ohne Badge auf und ist derjenige, der dich von der Bühne zerrt, wenn ein Duell zu lange dauert. Er greift mit schweren Stössen an und ruft Verstärkung. Hast du genug Ruf aufgebaut, schaut er plötzlich ganz zufällig weg.",
                    },
                    box: [48.5, 6, 14, 47],
                    dot: [51.3, 5],
                },
                {
                    name: { en: "The Executive", de: "Der Executive" },
                    kind: { en: "Boss", de: "Boss" },
                    tone: "ink",
                    status: { en: "Can't be freed", de: "Kann nicht befreit werden" },
                    hook: { en: "A towering, faceless giant in a black suit.", de: "Ein riesiger, gesichtsloser Hüne im schwarzen Anzug." },
                    text: {
                        en: "The gold tie is the only rich colour in the whole corporate world. He never puts down the phone, because he's always in a call with someone even higher up. He fights with booming phone calls, ground-shaking slams and falling stock charts, and he can't be freed, only brought down.",
                        de: "Die goldene Krawatte ist die einzige satte Farbe in der ganzen Konzernwelt. Er legt das Telefon nie weg, weil er immer mit jemandem telefoniert, der noch weiter oben ist. Er kämpft mit dröhnenden Anrufen, Schlägen, die den Boden beben lassen, und abstürzenden Börsenkursen. Befreien kann man ihn nicht, nur zu Fall bringen.",
                    },
                    box: [63.5, 1.5, 20, 52],
                    dot: [67.7, 3.9],
                },
                {
                    name: { en: "The AI Art-Generator", de: "Der KI-Kunstgenerator" },
                    kind: { en: "Boss", de: "Boss" },
                    tone: "ink",
                    hook: { en: "The corporation's newest way of “acquiring”.", de: "Die neuste Art des Konzerns, sich Dinge «einzuverleiben»." },
                    text: {
                        en: "A glossy, uncanny robot that takes people's art and music directly. It's more polished than anything else in the tower, and slightly wrong. It scans the hero and attacks with soulless copies of his own riffs, so the only way to beat it is to play something it can't predict.",
                        de: "Ein glänzender, unheimlicher Roboter, der sich die Kunst und Musik der Leute direkt nimmt. Er ist polierter als alles andere im Turm, und dabei ein bisschen falsch. Er scannt den Helden und greift mit seelenlosen Kopien von dessen eigenen Riffs an. Besiegen kann man ihn nur, indem man etwas spielt, das er nicht vorhersehen kann.",
                    },
                    box: [84.5, 6, 12.5, 49],
                    dot: [86.3, 6.1],
                },
                {
                    name: { en: "The Freed Worker", de: "Der befreite Angestellte" },
                    kind: { en: "Freed", de: "Befreit" },
                    tone: "rust",
                    hook: { en: "What happens when someone gets out.", de: "Das passiert, wenn jemand rauskommt." },
                    text: {
                        en: "The same person, same pose, but redrawn by hand: scratchy pencil lines, coloured pencil going outside the lines, a sticker on the sleeve and, for the first time, a real face. Freed workers stay changed, colour their floor, and can join the hero's band.",
                        de: "Dieselbe Person, dieselbe Pose, aber von Hand neu gezeichnet: kratzige Bleistiftlinien, Farbstift über den Rand hinaus, ein Sticker auf dem Ärmel und zum ersten Mal ein echtes Gesicht. Befreite bleiben verändert, bringen Farbe in ihr Stockwerk und können der Band des Helden beitreten.",
                    },
                    box: [18, 54, 17, 44],
                    dot: [19.3, 55.8],
                },
            ],
        },
    },

    outcome: {
        media: [{ type: "slot", kind: "video", label: "Gameplay clip (use type: \"video\")" }],
        text: [
            {
                en: "Not playable yet. The Phase 1 prototype code already has:",
                de: "Noch nicht spielbar. Der Code des Phase-1-Prototyps hat schon:",
            },
        ],
        points: {
            items: [
                { title: { en: "The beat clock", de: "Die Beat-Uhr" }, text: { en: "with Perfect/Good/Off timing", de: "mit Perfect/Good/Off-Timing" } },
                { title: { en: "Memos timed to the beat", de: "Memos im Takt" } },
                { title: { en: "A ragdoll system", de: "Ein Ragdoll-System" }, text: { en: "for all characters", de: "für alle Figuren" } },
                { title: { en: "A world that remembers", de: "Eine Welt, die sich erinnert" }, text: { en: "who you freed across runs", de: "wen man über Runs befreit hat" } },
                { title: { en: "Colour that comes back", de: "Farbe, die zurückkommt" }, text: { en: "around the hero as he walks through the grey offices", de: "rund um den Helden, während er durch die grauen Büros läuft" } },
            ],
        },
    },

    testing: {
        text: ["TODO: who tried it (how many, how you found them), what they did, what surprised you, what you changed."],
    },

    reflection: {
        text: [
            {
                en: "So far I have learned more about Unity and C#, but mostly about game design itself: I started to understand design principles and how to apply them to my work.",
                de: "Bisher habe ich mehr über Unity und C# gelernt, aber vor allem über Game Design selbst: Ich habe angefangen, Design-Prinzipien zu verstehen und sie in meiner Arbeit anzuwenden.",
            },
            {
                en: "What I'm learning right now: gameplay that's synced to audio, game feel and juice, 2D physics, save systems, Unity editor tools, getting hand-drawn art into the engine, frame-by-frame animation, and scoping a solo project so it actually gets finished. The target is ==a tight 3–5 hour game==.",
                de: "Was ich gerade lerne: Gameplay, das mit Audio synchron läuft, Game Feel und Juice, 2D-Physik, Speichersysteme, Unity-Editor-Tools, handgezeichnete Grafik in die Engine bringen, Frame-by-Frame-Animation und ein Solo-Projekt so planen, dass es auch fertig wird. Ziel ist ==ein kompaktes Game von 3–5 Stunden==.",
            },
        ],
    },
}

export default mergersmisfits