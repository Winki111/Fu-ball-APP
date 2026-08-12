# CLAUDE.md

Diese Datei wird von Claude Code bei jedem Start automatisch gelesen. Sie ist die
Kurzfassung des Projekts. Details stehen in `docs/`. Quelle der Wahrheit für Konzept-Diskussionen
bleibt vorerst die Notion-Seite "⚽ Fußball App" — diese Datei ist der gespiegelte Snapshot davon.

---

## Was wir bauen

**Arbeitstitel:** Football IQ (Platzhalter — Name noch offen, vor Launch auf Marken prüfen)

Eine **kompetitive Fußball-Wissens-Plattform**. Kein klassisches Quiz mit einer Liste
vorformulierter Fragen, sondern eine Engine, die aus einer normalisierten Fußball-Datenbank
**automatisch Fragen generiert** — in sehr vielen unterschiedlichen Spielmodi (Higher/Lower,
Spieler erraten, Transfer-Puzzles, Aufstellungen, Connections, Sortieren, …).

Spieler bauen über alle Modi hinweg ein **Football Knowledge Rating** auf, steigen durch
Divisionen auf und messen sich in 1v1-Duellen, Turnieren und Daily Challenges.

**Vollständiges Konzept:** `docs/01-konzept.md`

## Aktuelle Projektphase — WICHTIG

**Stand 07.08.2026: rein private Nutzung, kein öffentlicher Launch.** Es wird aktiv am
Grundgerüst und UI-Prototyp gebaut, obwohl die rechtlichen Fragen aus `docs/05-datenquellen-recht.md`
noch nicht final für einen kommerziellen Launch geklärt sind (Lizenzanfrage bei Transfermarkt läuft
parallel). Solange nichts veröffentlicht wird, ist das unkritisch — **vor jedem öffentlichen Launch
muss `docs/05-datenquellen-recht.md` erneut geprüft werden.**

**Entschieden:** Marktwert-Frage → Weg 2, **Ablösesummen** statt Transfermarkt-Marktwerten
(`hl.market-value` → `hl.transfer-fee`). Details: `docs/05-datenquellen-recht.md`, Abschnitt 3.

## Die zwei Kernthesen, an denen alles hängt

1. **Der USP ist die Vielfalt der Spielmodi.** → Ein neuer Spielmodus muss ein neues
Modul sein, das man in wenigen Stunden schreibt. Nicht ein Eingriff in die Engine.
Wenn ein Feature-Request "das geht nur, wenn wir X umbauen" auslöst, ist das ein
Architekturfehler, kein Feature-Problem.
2. **Fragen entstehen aus Daten, nicht aus Handarbeit.** → Fast jeder Modus im Konzept
ist ein *Template über strukturierte Daten*. "Wer hat mehr CL-Tore?" ist eine
Funktion über zwei Zeilen einer Statistiktabelle. Deshalb ist die Datenpipeline das
Fundament, nicht ein Nebenprojekt.

## Tech-Stack

Aktueller Stand: **Prototyp-Phase**, bewusst pragmatisch, um schnell etwas Spielbares zu sehen.

| Ebene | Wahl | Warum |
|---|---|---|
| App | React Native + Expo, TypeScript | iOS + Android + Web aus einer Codebase, schnelle Iteration, Expo Web erlaubt sofortige Vorschau im Browser ohne Gerät/Simulator |
| Backend | (noch nicht gebaut) Node.js + Fastify, TypeScript | geplant für Phase 4/5 (Accounts, Multiplayer) — der Prototyp läuft rein clientseitig mit Mock-Daten |
| DB | (noch nicht gebaut) PostgreSQL | geplant für Phase 1 Datenfundament |
| Daten im Prototyp | statische, handkuratierte Mock-Datensätze in `packages/game-modes` | echte Fußballdaten kommen erst nach der Datenquellen-Entscheidung (`docs/05`) |

Zielstruktur laut Konzept ist ein pnpm-Monorepo mit `apps/mobile`, `packages/shared`,
`packages/game-modes`, `packages/core`, `packages/db`, `etl/`. **Im aktuellen Prototyp ist das
bewusst konsolidiert:** ein einzelnes Expo-Projekt unter `apps/mobile`, mit derselben Trennung
als interne Ordner (`src/shared`, `src/game-modes`, `src/core`), um Metro/pnpm-Workspace-Stolperfallen
zu vermeiden, solange es noch keinen Server gibt, der eigene Typen bräuchte. Aufsplitten in echte
Packages folgt, sobald Phase 4/5 (Backend/API) startet.

```
apps/mobile/src/shared       GameMode-Interface, gemeinsame Typen
apps/mobile/src/game-modes   ein Ordner pro Spielmodus-Familie
apps/mobile/src/core         Registry, Scoring
apps/mobile/src/theme        Designsystem (Farben/Gradients, Typografie, Breakpoints)
apps/mobile/src/content      Landing-Page-Inhalte als Daten (Modus-Kacheln, Features, FAQ)
apps/mobile/src/screens      Home (= Landing-Page), Mode-Select, Play, Profil
etl/                         Import- und Normalisierungs-Jobs (noch leer, Phase 1)
```

## Domänenbegriffe (bitte konsistent verwenden)

- **Mode** — ein Spielmodus, z. B. `higher-lower.market-value`
- **Generator** — Code, der aus Daten eine konkrete Frage baut
- **QuestionInstance** — eine konkrete, ausgespielte Frage inkl. Antwortoptionen
- **Round** — eine Frage innerhalb eines Matches
- **Match** — eine Session aus n Runden (Solo, Duell, Daily)
- **Category** — Oberkategorie mit eigenem Rating: `transfers`, `players`, `clubs`,
`history`, `tactics`, `nations`
- **Rating** — Glicko-2-Wert des Spielers (gesamt + pro Kategorie)
- **Division** — sichtbarer Rang, abgeleitet vom Rating (Academy … GOAT)

## Regeln für die Arbeit an diesem Projekt

**Architektur**
- Ein Spielmodus implementiert das `GameMode`-Interface (`docs/02-architektur.md`) und
registriert sich selbst. Kein `switch (modeId)` irgendwo in der Engine.
- Fragen werden serverseitig generiert und ohne die Lösung ausgeliefert — **sobald es einen
Server gibt.** Im aktuellen Client-only-Prototyp ist das noch nicht anwendbar, muss aber
beim Übergang zu Accounts/Multiplayer (Phase 4/5) nachgezogen werden.

**Design/UI**
- **Entschieden (07.08.2026):** Pixel-Art-/Pokémon-Ästhetik → modernes Sport-App-Design
(FIFA/EA-FC-Menü-Optik): dunkles Stadion-Dashboard, Karten mit feinem Rand statt Pixel-Bevel,
Verlaufs-Buttons (`expo-linear-gradient`), Barlow-Condensed/Barlow als Schrift statt Pixelfont.
Die alten Pixel-Komponenten (`src/components/Pixel*.tsx`, `sprites.ts`) liegen unbenutzt noch
im Repo (bewusst nicht gelöscht), werden aber von keinem Screen mehr importiert.
- Icons kommen aus `@expo/vector-icons` (Ionicons/MaterialCommunityIcons) — weiterhin **keine
echten Vereinslogos/Spielerfotos** (deckt sich mit `docs/05`, Abschnitt 5: v1 ohne echte
Fotos/Logos), nur Icon-Bibliothek statt handgezeichneter Pixel-Sprites.
- **Entschieden (12.08.2026): Startseite = vollständige Produktseite, Vorbild geoguessr.com.**
Aufbau: Navbar → Hero mit großer Headline + CTA + Kennzahlen → Modus-Grid → alternierende
Feature-Sektionen → Abschluss-CTA → FAQ-Akkordeon → Footer.
- **Entschieden (12.08.2026): "Smooth"-Anmutung, zusätzlich orientiert an higherlowergame.com.**
Der vorherige harte Scoreboard-Look (Barlow Condensed, Versalien, 1px-Kontrastränder, kleine
harte Schatten) ist ersetzt durch:
  - **Schrift:** Poppins (Headlines) + Nunito (Fließtext) statt Barlow Condensed. Große Grade
  bekommen negatives Tracking (bis −2), das beruhigt die Headline.
  - **Keine Versalien mehr** in Buttons, Labels, Nav-Links — gemischte Schreibweise wirkt weicher.
  - **Flächen statt Ränder:** Karten heben sich über Helligkeit ab; Ränder sind sehr dezent
  oder entfallen (FAQ, Progress, Navbar).
  - **Weiche große Schatten** (`shadow.soft` / `shadow.lifted`) und farbige Glows (`glow()`)
  statt Akzentränder — Vorbild: `0 15px 40px` auf higherlowergame.com.
  - **Großzügige Radien** über `radius` (Karten 28, Panels 36, Buttons voll rund) und mehr
  Weißraum (Sektionen 60px vertikal, Feature-Abstand 96px).
  Diese Tokens (`radius`, `shadow`, `glow`) stehen in `src/theme/colors.ts` — neue Komponenten
  sollen sie verwenden statt eigene Zahlen zu setzen.
- Der ältere kantigere Look liegt in Commit `c17cf3c`, falls zurückgerudert werden soll.
- **Noch nicht gebaute Modi/Features werden auf der Startseite gezeigt, nicht versteckt** —
gedimmte Kachel mit Phasen-Hinweis (`status: 'soon'` in `src/content/landing.ts`). Die Startseite
soll das Zielprodukt abbilden, nicht nur den Prototyp-Stand. Wird ein Modus gebaut, wechselt in
der Kachel nur `status` auf `'live'`.
- Landing-Inhalte liegen als Daten in `src/content/landing.ts`, nicht als JSX — neuer Modus =
eine Zeile, analog zur Mode-Registry.

**Vorgehen**
- Kleine, in sich abgeschlossene Schritte. Erst drei Modi vollständig (Daten → Generator
→ UI → Scoring), dann in die Breite.

## Aktueller Stand

Prototyp-Phase — UI-Grundgerüst mit Mock-Daten für private Nutzung. Nächste Schritte laut
`docs/06-roadmap.md`: echtes Datenfundament (Phase 1), danach echte Engine + Persistenz.

## Häufige Befehle

```bash
pnpm install
pnpm --filter mobile web    # Expo-Web-Preview im Browser
pnpm --filter mobile start  # Expo Dev Server (QR-Code für Expo Go auf dem Handy)
```
