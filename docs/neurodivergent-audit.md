# Audit: how calm and readable is this site?

Date: 20 December 2026. Version: the local one, before any change for this project.

> **What this is:** a check of my own site against published guidelines.
> **What this is not:** test results. Nobody has tested the site for this yet. What P1, P2 and P3 do and say will be written down separately.
>
> This audit was drafted with AI help (Claude).

**Pages checked:** homepage, Mergers & Misfits (the longest project page) and About, at phone, tablet and laptop size, in the code and in screenshots. Other project pages are mentioned where they differ.

**Guidelines used**

- **COGA:** W3C, [Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/). Numbers like 4.4.11 are its sections.
- **Poster:** UK Home Office, ["Designing for users on the autistic spectrum"](https://ukhomeoffice.github.io/accessibility-posters/). Do: simple colours, plain English, simple sentences and bullets, descriptive buttons, simple and consistent layouts. Don't: bright contrasting colours, figures of speech and idioms, walls of text, vague buttons, cluttered layouts.

**Priority:** 1 = fix first, 2 = worth fixing, 3 = small.

## 1. On every page

**Already works**

- Same header on every page, and a skip link.
- Nothing starts moving by itself, and no video or audio plays by itself.
- Text is straight, left-aligned and has strong contrast (body text about 12:1).
- Animations are already switched off for people who set "reduce motion" on their device.
- Both languages have the same structure.

**Might overwhelm or confuse**

| Prio | What | Why (guideline) |
| --- | --- | --- |
| 1 | A grain texture lies behind all text on the page. It's faint, but it's everywhere. | Solid backgrounds for text (COGA 4.4.11) |
| 1 | No way to make the site calmer. It's one look or nothing. | Let people simplify (COGA 4.9.3) |
| 2 | Four kinds of lettering: poster titles, body font, handwriting, and drawn marks. Handwriting also carries real information, like "Work in progress". | Consistent visual design (COGA 4.2.3) |
| 2 | Clicking a menu link to a section scrolls smoothly past everything in between. Photos and buttons tilt or jump when the mouse passes over them. With "reduce motion" they still jump, just without the animation. | Controls and content shouldn't move unexpectedly (COGA 4.5.1) |
| 2 | On phones up to 520 px wide the contact link disappears from the menu. | Consistent navigation (COGA 4.3.2) |
| 2 | The menu doesn't show which page you're on. | Clear hierarchy (COGA 4.3.2) |
| 3 | The menu says "Say hi" for contact. Friendly, but you have to guess a little. | Descriptive labels (Poster) |
| 3 | GitHub and LinkedIn in the contact part open a new tab without saying so. Other external links have an arrow. | Changes only when expected (COGA 4.9.1) |

## 2. Homepage

**Already works**

- Clear order: who I am, table of contents, how I work, about, contact.
- Every work in the list has the same row: number, picture, title, question, type.
- "How I work" is five short steps.

**Might overwhelm or confuse**

| Prio | What | Why (guideline) |
| --- | --- | --- |
| 1 | The first screen has a lot at once: speech bubble, star, three tilted photos, tape, three handwritten captions, a paragraph, a pink button and an arrow. | Avoid too much content (COGA 4.6.3), no clutter (Poster) |
| 2 | Unclear reading order at the top: bubble, big photo, two small photos, captions, then text. | Clear page structure (COGA 4.3.3) |
| 2 | Handwritten captions lie partly on top of the photos. | Text not on busy backgrounds (COGA 4.4.11) |
| 2 | The notepad for "How I work" is slightly tilted, so its text is too. Next to it is a busy face collage. | Clear visual design (COGA 4.2.3), distractions (COGA 3.5.1) |
| 3 | The bright notebook picture, pink marks and the dark background compete with each other. | No bright contrasting colours (Poster) |
| 3 | On phones, the list of works starts only after three photos and a paragraph. | Important things first (COGA 4.3.4) |

## 3. Project page: Mergers & Misfits

**Already works**

- "At a glance" at the top gives the short version first.
- "On this page" links jump to every section.
- The title is always on the left and the text on the right.
- Numbered points can be read by their bold part only.
- Every picture and embed has a caption.

**Might overwhelm or confuse**

| Prio | What | Why (guideline) |
| --- | --- | --- |
| 1 | It's long, and nothing says how long. | Say what to expect before you start (COGA 4.6.4) |
| 1 | Some paragraphs are over 50 words (list in section 5). | Short blocks of text (COGA 4.4.5) |
| 2 | The character picture changes its text as soon as the mouse passes over a figure, even without a click. | Content shouldn't change unexpectedly (COGA 4.9.1) |
| 2 | Many ways to say "this is important": pink highlights, big quote, bold points, handwriting. If everything stands out, nothing does. | Avoid too much content (COGA 4.6.3) |
| 2 | The big quote runs across the whole page on torn paper, in the middle of the Idea section. It breaks the text column. | Consistent layout (COGA 4.2.3) |
| 2 | The white "At a glance" box is very bright on the dark page. | Simple colours (Poster) |
| 3 | Lines are long: body text runs up to about 79 characters on laptops, "At a glance" up to 86, captions about 80. | Easy-to-follow lines (my own goal: 65) |
| 3 | The header has seven different bits before the content starts: type, title, role, status, tags, icons, jump links. | Avoid too much content (COGA 4.6.3) |

**Other project pages**

- The section order is fixed in the code, so it's the same everywhere. Empty sections are left out, so some pages are shorter.
- **Drawings & Collage:** the picture gallery sits between two sections without a heading of its own.
- **Media Library:** the longest paragraph on the site is in Testing.
- **Media Library:** the button "Open BPM Webpage-Version Extractor" is hard to understand.
- **At a glance:** "Who it's for" is only filled in for the Media Library. The other fields are missing on some pages too.

## 4. About

**Already works**

- Short: two paragraphs, skills, contact.
- Skills are in four labelled groups, not one long list.
- One picture object only.

**Might overwhelm or confuse**

| Prio | What | Why (guideline) |
| --- | --- | --- |
| 2 | The camera shows "01 / 01" and two arrow buttons that do nothing, because there's only one photo. | Clear operation (COGA 3.1.2) |
| 2 | Skills are rows of words with dots between them, in small grey text. | Bullets and simple layouts (Poster) |
| 3 | "Say hi" at the bottom is much bigger than any other title, and bigger than the page title. | Consistent visual design (COGA 4.2.3) |
| 3 | The English text is longer than the German one and says more (photography). | Same content in both languages (my own rule) |

## 5. Long or complicated texts

Only listed, nothing rewritten. Texts for screen readers (image descriptions) are not included.

### Paragraphs over 50 words

COGA 4.4.5 suggests trying to split paragraphs of more than 50 words.

| Page | Language | Words | Starts with |
| --- | --- | --- | --- |
| My personal Media Library | EN | 112 | Testing it with a real song broke … |
| My personal Media Library | DE | 111 | Beim Test mit einem echten Song ist … |
| Mergers & Misfits | DE | 92 | Klemmbrett, Krawatte und ein aufgemaltes Lächeln, hinter … |
| Mergers & Misfits | EN | 86 | Clipboard, tie, and a painted-on smile hiding … |
| Mergers & Misfits | EN | 81 | Two art styles tell the story. The … |
| Mergers & Misfits | DE | 70 | Zwei Grafikstile erzählen die Geschichte. Die Konzernwelt … |
| Mergers & Misfits | EN | 60 | The world is a huge glass skyscraper … |
| Album + visual identity | EN | 59 | The whole industry is built around that … |
| Album + visual identity | DE | 58 | Die ganze Industrie ist auf diesen nächsten … |
| Album + visual identity | EN | 57 | The booklet is the part you only … |
| Mergers & Misfits | DE | 56 | Die Welt ist ein riesiger Glas-Wolkenkratzer, der … |
| Mergers & Misfits | DE | 55 | Ein glänzender, unheimlicher Roboter, der sich die … |
| Album + visual identity | EN | 54 | The cover is the front door of … |
| Mergers & Misfits | EN | 52 | The corporate cast. Everyone in the tower … |
| Mergers & Misfits | DE | 52 | Die goldene Krawatte ist die einzige satte … |
| Mergers & Misfits | DE | 51 | Krumme Haltung, viel zu langes Badge-Band, ein … |
| Homepage / About | EN | 51 | I like building things that line up … |

### Long sentences, English (25 words or more)

**Mapvent**

- (40 words) Earlier test fixes still hold: the sport icon looked like a “no entry” sign on the map (now it's a dumbbell), the fourth filter didn't fit on small phones, and keyboard users lost their place after closing a detail view.
- (25 words) Mapvent is a small Google Maps replacement for Zürich: a map with public transport directions, my own calendar events, and Zürich's events on the side.

**Mergers & Misfits**

- (39 words) What I'm learning right now: gameplay that's synced to audio, game feel and juice, 2D physics, save systems, Unity editor tools, getting hand-drawn art into the engine, frame-by-frame animation, and scoping a solo project so it actually gets finished.
- (33 words) A burnt-out office worker who makes music and art at night quits for good, and fights his way up a corporate tower with his guitar, freeing his co-workers one floor at a time.
- (31 words) The same person, same pose, but redrawn by hand: scratchy pencil lines, coloured pencil going outside the lines, a sticker on the sleeve and, for the first time, a real face.
- (30 words) The world is a huge glass skyscraper that works like a merger machine: it swallows small companies, studios and artists and turns them all into the same grey, faceless style.
- (30 words) So far I have learned more about Unity and C#, but mostly about game design itself: I started to understand design principles and how to apply them to my work.
- (29 words) Orders rain down on him from upstairs, and he passes them straight on in the same words: “Per my last email.” In duels he fights with memos and deadlines.
- (27 words) One technical decision that matters for the feel: the beat clock runs on the audio hardware clock instead of the frame rate, so the timing never drifts.
- (27 words) It scans the hero and attacks with soulless copies of his own riffs, so the only way to beat it is to play something it can't predict.
- (25 words) He guards the floor, challenges anyone without a badge, and is the one who drags you off the stage when a duel takes too long.

**Album + visual identity**

- (32 words) These are pencil sketches from my sketchbook for a cover called “Maske” (mask): faces split down the middle, street lamps and roads, and lettering that runs through the rings of a disc.
- (25 words) The lyrics come from other people: I shared an anonymous Google Form in an online forum, where people could write about their worries and struggles.

**My personal Media Library**

- (26 words) It also measures every 20 seconds separately, because a real drummer speeds up: Nirvana: Smells Like Teen Spirit for example goes from about 116 to 118.

### Long sentences, German (22 words or more)

The limit is lower because German words are longer.

**Mapvent**

- (42 words) Frühere Fixes aus Tests gelten weiterhin: Das Sport-Icon sah auf der Karte wie ein Fahrverbot aus (jetzt ist es eine Hantel), der vierte Filter passte nicht auf kleine Handys, und mit der Tastatur verlor man nach dem Schliessen einer Detailansicht seine Position.

**Mergers & Misfits**

- (34 words) Was ich gerade lerne: Gameplay, das mit Audio synchron läuft, Game Feel und Juice, 2D-Physik, Speichersysteme, Unity-Editor-Tools, handgezeichnete Grafik in die Engine bringen, Frame-by-Frame-Animation und ein Solo-Projekt so planen, dass es auch fertig wird.
- (28 words) Dieselbe Person, dieselbe Pose, aber von Hand neu gezeichnet: kratzige Bleistiftlinien, Farbstift über den Rand hinaus, ein Sticker auf dem Ärmel und zum ersten Mal ein echtes Gesicht.
- (28 words) Bisher habe ich mehr über Unity und C# gelernt, aber vor allem über Game Design selbst: Ich habe angefangen, Design-Prinzipien zu verstehen und sie in meiner Arbeit anzuwenden.
- (27 words) Von oben prasseln Anweisungen auf ihn herab, und er gibt sie wortwörtlich weiter: «Wie in meiner letzten Mail erwähnt.» Im Duell kämpft er mit Memos und Deadlines.
- (27 words) Wenn das klappt, bricht das falsche Lächeln zu einem echten, schiefen, handgezeichneten auf, und er fängt an, wie ein Mensch zu führen und sein Team zu schützen.
- (26 words) Die Welt ist ein riesiger Glas-Wolkenkratzer, der wie eine Fusionsmaschine funktioniert: Er schluckt kleine Firmen, Studios und Künstler und macht aus allen denselben grauen, gesichtslosen Stil.
- (24 words) Eine technische Entscheidung, die für das Spielgefühl wichtig ist: Die Beat-Uhr läuft auf der Audio-Hardware-Uhr statt auf der Framerate, damit das Timing nie abdriftet.
- (24 words) Er bewacht das Stockwerk, hält alle ohne Badge auf und ist derjenige, der dich von der Bühne zerrt, wenn ein Duell zu lange dauert.
- (23 words) Angestellte befreit man, indem man mit ihnen redet und im Takt jammt, mittlere Manager, indem man ihre Memos im Takt nach oben zurückschlägt.

**Album + visual identity**

- (29 words) Das sind Bleistiftskizzen aus meinem Skizzenbuch für ein Cover namens «Maske»: in der Mitte geteilte Gesichter, Strassenlampen und Strassen, und ein Schriftzug, der durch die Ringe einer Disc läuft.
- (26 words) Die Songtexte kommen von anderen Menschen: Ich habe ein anonymes Google-Formular in einem Online-Forum geteilt, in dem die Leute über ihre Sorgen und Probleme schreiben konnten.
- (24 words) Ein Musiker aus meinem Interview meinte, Jahre später schaue man sie an und denke: «Das ist cool.» Eine verlorene Datei gibt dir das nie.

**My personal Media Library**

- (26 words) Ausserdem misst es alle 20 Sekunden einzeln, weil ein echter Drummer schneller wird: Nirvana: Smells like Teen Spirit zum Beispiel geht von etwa 116 auf 118.
- (25 words) Für das BPM habe ich die Library librosa benutzt: die Schläge im Song finden, schauen, in welchem Abstand sie sich wiederholen, und die Beats setzen.
- (23 words) Eine einfache Version, die direkt im Browser läuft: Zieh ein paar Songs rein (oder klick auf «Demo-Loops testen») und sie findet das BPM.
- (23 words) Also habe ich die Methode zu einem «Tempo-Rad» geändert: Man wickelt den Song um einen Kreis, bei dem eine Runde ein Beat ist.

### Figures of speech

The poster says to avoid them. Some are part of my voice, so this is my decision, not an automatic fix.

- "The cover is the front door of the music."
- "Streaming makes music weightless."
- "you climb the corporate ladder, literally"
- "punch up, not down"
- "a goofy surface with a sincere heart"
- "running on fumes"
- "The pipe the pressure flows through."

### Technical words without an explanation

- Mergers & Misfits: grey-box prototype, ragdoll, roguelite, parry, game feel and juice
- Mapvent: PWA, API key, .ics file, tiles
- Media Library: metadata, librosa, FastAPI, SQLite

## 6. What I can't know from this audit

- Whether the grain, the tilted photos or the handwriting really bother anyone.
- Whether the table of contents is found quickly.
- Whether a calm mode gets noticed and used.

That's what the sessions with P1, P2 and P3 are for.
