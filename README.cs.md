<p align="center"><img src="plugins/ideaworks/assets/icon.png" width="128" alt="Ikona Ideaworks: jiskra se třemi větvemi"></p>

# Ideaworks

[English](README.md) | **Čeština**

**Od volného nápadu k zadání, které může převzít programovací agent.** Plugin zdarma pro Claude Code a Codex.

## K čemu slouží

Máte nápad na aplikaci nebo nástroj a chcete zjistit, jestli stojí za to, dřív než vznikne první řádek kódu. Ideaworks vás provede v běžné konverzaci:

1. Nápad **proberete** a ujasníte si, pro koho je a co ho omezuje.
2. Zjistíte, **co už existuje** a čím je váš nápad přínosný.
3. Koncept projde **kritikou**: slabá místa, rizika, chybné předpoklady.
4. Vyberete **název** a ověříte, jestli s něčím nekoliduje.
5. Pokud chcete, dostanete **logo, ikonu a banner**.
6. Výsledek se uloží do vaší složky **`.backlog`**: definice, rozhodnutí a **prompt pro agenta, který projekt postaví**.

7. Agent navrhne, **jak změřit přínos**, podle toho, co a proč vzniká.
8. Před vydáním nezávislí agenti **zkontrolují kód, jeho bezpečnost i aplikaci jako celek**.

O každém kroku rozhodujete vy a bez vašeho souhlasu se nic neuloží. Ideaworks odpovídá ve vašem jazyce.

## Co potřebujete

- [Claude Code](https://code.claude.com/docs) nebo [Codex](https://developers.openai.com/codex) s přihlášeným účtem
- Git, přes který se plugin při instalaci stáhne
- Jen pro loga a ikony v PNG: nástroj na převod SVG, například `rsvg-convert` nebo Inkscape

## Instalace

### Claude Code

V terminálu spusťte:

```bash
claude plugin marketplace add Vector-Vision/ideaworks
claude plugin install ideaworks@ideaworks
```

Instalaci ověříte příkazem `claude plugin list`. Pak otevřete novou relaci.

### Codex

V terminálu spusťte:

```bash
codex plugin marketplace add Vector-Vision/ideaworks
codex plugin add ideaworks@ideaworks
```

Instalaci ověříte příkazem `codex plugin list`. Pak otevřete novou relaci.

## První spuštění

**1. Založte si backlog.** Spusťte Claude Code nebo Codex a napište:

> Založ backlog

Plugin se zeptá, kde má složka být, v jakém jazyce mají být soubory a jestli mají být nové projekty standardně veřejné, nebo privátní. Vhodné místo je složka `.backlog` vedle vašich projektů, mimo jakýkoli Git repozitář.

**2. Proberte nápad.**

> Mám nápad na aplikaci, která z mých poznámek z četby udělá týdenní kvízy

**3. Když za to stojí, uložte ho.**

> Založ projekt

**4. Předejte ho dál.** Až bude projekt definovaný, napište „Připrav prompt“. Potom otevřete novou relaci v prázdné složce a dejte agentovi obsah souboru `05-build-prompt.md`.

**5. Před vydáním výsledek zkontrolujte.** Otevřete relaci, která kód nepsala, a napište:

> Zkontroluj projekt před vydáním

Kontroly jen doporučují. O vydání rozhodujete vy a plugin zapíše váš důvod.

## Úrovně projektu

Aby malý skript neprocházel stejným procesem jako aplikace na prodej, má každý projekt svou úroveň. Zvolíte ji při založení a později ji můžete změnit.

| Úroveň | Pro koho | Co se očekává |
|---|---|---|
| **Osobní** (Personal) | Pro vás a pár známých | Stručná definice, 1–3 měření, základní kontrola |
| **Veřejný** (Public) | Zveřejněný zdarma nebo používaný v organizaci | Navíc distribuce, údržba a všechny kontroly |
| **Komerční** (Commercial) | Na prodej nebo součást placené práce | Navíc výchozí stav, podpis a ukončení podpory |

## Nastavení

### Kde backlog leží

Plugin použije první umístění, které najde:

| Pořadí | Umístění | Kdy se hodí |
|---|---|---|
| 1 | Cesta, kterou napíšete v konverzaci | Jednorázové použití |
| 2 | Proměnná prostředí `IDEAWORKS_BACKLOG` | Více počítačů nebo profilů |
| 3 | `backlogPath` v souboru `~/.ideaworks/config.json` | Běžné používání; vytvoření nabídne první nastavení |
| 4 | `.backlog` v aktuální složce nebo ve složce nad ní | Backlog uložený vedle projektů |

Příklad souboru `~/.ideaworks/config.json`. Ve Windows je ve složce `%USERPROFILE%\.ideaworks\` a každé zpětné lomítko v cestě musí být zdvojené:

```json
{ "backlogPath": "/cesta/k/projektum/.backlog" }
```

Když je backlog mimo složku, ve které pracujete, povolte k němu přístup při spuštění:

```bash
claude --add-dir "/cesta/k/.backlog"
codex --add-dir "/cesta/k/.backlog"
```

### Jak se backlog chová

Upravte soubor `ideaworks.json` v backlogu, nebo jen řekněte, co chcete změnit.

| Klíč | Význam | Výchozí hodnota |
|---|---|---|
| `language` | Jazyk souborů v backlogu | `en` |
| `docsLanguage` | Jazyk dokumentace budoucích projektů | `en` |
| `readmeLanguages` | Jazyky README a uživatelských návodů | `["en"]` |
| `codeCommentLanguage` | Jazyk komentářů v kódu | `en` |
| `appNameLanguage` | Jazyk navrhovaných názvů | `en` |
| `defaultVisibility` | `public`, `private` nebo `ask` (zeptat se) | `ask` |
| `defaultLevel` | `personal`, `public`, `commercial` nebo `ask` (zeptat se) | `ask` |
| `defaultLicense` | Licence veřejných projektů | `MIT` |
| `platforms`, `stack`, `relatedProjects` | Co používáte, aby se plugin neptal znovu | `[]` |

Pro češtinu nastavte `"language": "cs"`.

### Vlastní šablona projektu

Nové projekty vznikají jako kopie složky `_template/` ve vašem backlogu. Když její soubory upravíte, další projekt se jimi bude řídit.

## O co si můžete říct

Popište to vlastními slovy, nebo skill zavolejte přímo: `/ideaworks:new-idea` v Claude Code, `$ideaworks:new-idea` v Codexu.

| Skill | Řekněte například | Co udělá |
|---|---|---|
| `setup-backlog` | „Založ backlog“ | Založí nebo připojí backlog |
| `new-idea` | „Mám nápad na…“ | Zahájí diskusi, nezakládá soubory |
| `summarize-idea` | „Shrň mi to do celku“ | Ukáže celý koncept před rozhodnutím |
| `create-project` | „Založ projekt“ | Uloží nápad jako projekt |
| `name-ideas` | „Navrhni názvy“ | Navrhne 9 názvů a vybraný ověří |
| `brand` | „Udělej logo a ikonu“ | Vytvoří logo, ikonu a banner |
| `measure-project` | „Navrhni měření“, „Vyhodnoť výsledek“ | Navrhne měření, později vyhodnotí výsledek |
| `review-project` | „Je projekt připravený k vývoji?“, „Zkontroluj projekt před vydáním“ | Zkontroluje návrh před vývojem nebo hotovou aplikaci před vydáním |
| `idea-backlog` | „Co mám v backlogu?“ | Pracuje s existujícími projekty, připraví prompt |

Cestou pomáhá osm specialistů:

| Role | Úkol |
|---|---|
| `competition-scout` | Najde existující nástroje, překryvy a mezery |
| `name-checker` | Hledá kolize názvu na webu, GitHubu a v registrech balíčků |
| `brand-designer` | Nezávisle posoudí logo, ikonu a banner |
| `devils-advocate` | Hledá slabá místa a vydá verdikt |
| `measurement-designer` | Navrhne měření podle účelu projektu |
| `code-reviewer` | Posoudí kvalitu kódu a shodu se zadáním |
| `security-reviewer` | Hledá zranitelnosti, skrytý přístup a uniklé tajné údaje |
| `app-auditor` | Zkontroluje osobní údaje, logování, licence a údržbu |

V Claude Code jsou to agenti pluginu. V Codexu skilly spustí obecného subagenta se stejnými instrukcemi, proto je v seznamu agentů neuvidíte.

## Složka `.backlog`

```
.backlog/
├── README.md              přehled projektů a jejich stavů
├── AGENTS.md, CLAUDE.md   pravidla složky pro Codex a Claude
├── ideaworks.json         nastavení
├── _template/             šablona nových projektů
└── muj-projekt/
    ├── README.md          karta projektu a stav
    ├── 01-definition.md   co, proč, pro koho, rozsah, rizika
    ├── 02-name.md         název a kolize
    ├── 03-github.md       viditelnost, licence, struktura
    ├── 04-design.md       směr designu
    ├── 05-build-prompt.md prompt pro programovacího agenta
    ├── 06-measurement.md  co měřit a výsledky
    ├── 07-distribution.md uživatelé, instalace, údržba
    ├── notes.md           rozhodnutí s daty
    ├── reviews/           protokoly z kontrol (volitelné)
    └── brand/             logo, ikona, banner (volitelné)
```

[Výchozí strukturu](plugins/ideaworks/skills/setup-backlog/assets/backlog) můžete zkopírovat i ručně. Názvy souborů jsou anglicky, obsah ve vámi nastaveném jazyce. Backlog, který už máte, si své názvy souborů ponechá.

## Co kontroly neumějí

Kontrolu provádějí agenti AI. Najdou hodně problémů, ale ne všechny, takže „nenalezeno“ neznamená „není tam“. Kontrola nenahrazuje penetrační test, certifikaci ISO ani právní poradenství. U komerční aplikace nebo aplikace s citlivými údaji si důležité části nechte ověřit odborníkem.

## Aktualizace a odebrání

| | Claude Code | Codex |
|---|---|---|
| **Aktualizace** | `claude plugin marketplace update ideaworks`<br>`claude plugin update ideaworks@ideaworks` | `codex plugin marketplace upgrade ideaworks`<br>`codex plugin add ideaworks@ideaworks` |
| **Odebrání** | `claude plugin uninstall ideaworks@ideaworks` | `codex plugin remove ideaworks@ideaworks` |

Backlog funguje i po aktualizaci. Nové soubory, například `06-measurement.md`, se do starších projektů doplní, až budou potřeba. Odebráním pluginu o svůj backlog nepřijdete.

## Řešení potíží

| Problém | Řešení |
|---|---|
| Skilly se nenabízejí | Otevřete novou relaci a zkontrolujte `claude plugin list` nebo `codex plugin list` |
| Plugin nenajde backlog | Napište jeho cestu v konverzaci, nebo ho připojte větou „Založ backlog“ |
| Soubory nejde zapsat | Spusťte nástroj s `--add-dir` a cestou k backlogu, nebo přístup schvalte |
| Ve Windows se nenačte `config.json` | Zdvojte v cestě každé zpětné lomítko |
| U loga chybí PNG | Doinstalujte nástroj na převod SVG; soubory SVG fungují i bez něj |
| Soubory jsou ve špatném jazyce | Změňte `language` v `ideaworks.json`; platí pro nové soubory |

## Soukromí

Backlog zůstává tam, kam ho uložíte. Plugin nemá server ani telemetrii. Konverzaci zpracovává váš poskytovatel AI a rešeršní role posílají na web vyhledávací dotazy podle vašeho nápadu, proto do něj nepište důvěrné údaje. Backlog neukládejte do veřejných repozitářů.

## Spolupráce

Viz [CONTRIBUTING.md](CONTRIBUTING.md). Licence: [MIT](LICENSE).
