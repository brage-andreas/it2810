# Review Summary P2: IT2810-H25-T29

_Generated on 2025-11-12_

**Takk for at du leser tilbakemeldingene fra medstudentvurderingene!**
Vi vil gjerne høre din mening om de oppsummerte tilbakemeldingene. Bruk dette [spørreskjemaet](https://nettskjema.no/a/565641). Etter å ha svart på skjemaet har du mulighet til å være med i trekking av 3 gavekort á 200 kroner.

---

## Tilgjengelighet

Begrenset semantisk HTML og overskriftsstruktur
Flere kritikere peker på at markuppen i stor grad bruker div-elementer i stedet for semantiske landemerker, og at overskriftshierarkiet ikke følger god praksis. Dette gjør det vanskeligere for skjermlesere å tolke innholdet og for brukere å navigere logisk gjennom sidene, spesielt i songpage.tsx og page.tsx. Det understrekes av Ethan, Uri og Aria28, med Kevin som bekrefter at semantisk HTML i praksis er viktig hele veien. Forbedringer bør derfor inkludere bruk av semantiske elementer som main, nav og section der det gir mening, samt en tydeligere og riktig ordnet overskriftsstruktur. Dette vil styrke tilgjengeligheten og den samlede brukeropplevelsen betydelig.

Reviewer(s): [Ethan](#tilgjengelighet-ethan), [Uri](#tilgjengelighet-uri), [Aria28](#tilgjengelighet-aria28), [Kevin](#tilgjengelighet-kevin)

Knappeetiketter og ARIA-navn for kontroller
En sentral del av utfordringen gjelder manglende tydelig navn på interaktive kontroller, slik som knappen som endrer eller starter filteret og Comboboxbutton. Ifølge tilbakemeldingene blir disse kontrollene lest opp som generiske “button” eller “comboboxbutton”, noe som gir lite kontekst for brukere av skjermlesere. Mia, Aria28 og Ulrich peker på behovet for klare navn eller etiketter, og Ulrich fremmer også at Combobox/Listbox bør ha synlige etiketter eller tydelig aria-label. Når disse endringene gjøres, vil skjermleseren kunne gi brukerne en meningsfull beskrivelse av hva hver kontroll gjør. Tiltaket vil sannsynligvis forbedre operabiliteten betydelig for alle som støtter seg på assistiv teknologi.

Reviewer(s): [Mia](#tilgjengelighet-mia), [Aria28](#tilgjengelighet-aria28), [Ulrich](#tilgjengelighet-ulrich)

Kontrast og lesbarhet i Songcard
Det påpekes særlig av Mia og Aria28 at kontrasten mellom tekst og bakgrunn på Songcard ikke er tilstrekkelig, noe som kan gjøre det vanskelig å lese for enkelte brukere. Dette inkluderer tekstfelt som tittel, vurdering og artistnavn. En lav kontrast påvirker lesbarheten og kan gjøre det vanskelig å få med seg viktig informasjon i kortene. En tydelig forbedring av kontrastforholdet vil gjøre innholdet mer tilgjengelig for flere brukere, og samtidig støtte bedre lesbarhet i ulike lysforhold. Dette er en viktig, synlig tilgjengelighetsforbedring som bør prioritere raskt.

Reviewer(s): [Mia](#tilgjengelighet-mia), [Aria28](#tilgjengelighet-aria28)

ARIA-atributter og listesemantikk
Et annet fokus er forbedring av ARIA-attributter og riktig rollmapping, spesielt rundt favorittknappen og SongList-elementene. River36 og Ulrich peker på manglende aria-pressed på favorittknappen, samt at SongList-innholdet ikke har riktig rolle som listitem. Dette reduserer skjermleserens evne til å rapportere tilstanden til knappen og å lese listen korrekt. Å sette aria-pressed i toggle-tilstand og å gi hver SongList-rad rollen listitem vil gjøre interaktiviteten tydeligere for brukere av hjelpemidler og bidra til en mer konsistent tilgjengelighetsopplevelse.

Reviewer(s): [River36](#tilgjengelighet-river36), [Ulrich](#tilgjengelighet-ulrich)

Navigasjonsflyt og tilbake-til-oversikt-tilgjengelighet
Mia beskriver en opplevelse der det ikke er lett å vende tilbake til oversikten når man har valgt en artist, og at navigasjonen med tastatur kan havne i en ny artist uten eksplisitt vei tilbake. Dette påvirker flyten for brukere som kun bruker tastaturnavigasjon, og kan gjøre det frustrerende å få en helhetlig oversiktsvisning. Forslagene innebærer å legge til en tydelig “Tilbake til oversikt”-knapp eller lignende navigasjonslenke, samt bedre fokusstyring som hindrer utilsiktet hopp mellom artister. Dette bør adresseres for å sikre en forutsigbar og intuitiv navigasjon.

Reviewer(s): [Mia](#tilgjengelighet-mia)

Diverse mindre tilgjengelighetsforbedringer
Til slutt nevner Ulrich en samling små, men viktige forbedringer som ikke nødvendigvis er kritiske feil, men som vil styrke tilgjengeligheten: legg inn en skip-lenke til hovedinnholdet, vurdér aria-live for dynamisk innhold somInfinite scroll/Load more-elementer, gi Navbar en tydelig landemerke med aria-label, og sett aria-pressed på favoritt-knappen når den toggles. I tillegg anbefales det å unngå dekorative “ placeholder”-diver med å sette aria-hidden="true" og sikre at Combobox/Listbox har synlig label eller riktig aria-label. Dette er overveiende små justeringer som samlet løfter tilgjengeligheten ytterligere og vil være relativt enkle å implementere.

Reviewer(s): [Ulrich](#tilgjengelighet-ulrich)

---

## Funksjonalitet

Begrensede filtreringsmuligheter og behov for tilbake-tilbakestill filter
Filtreringsfunksjonaliteten oppleves som begrenset til artist og sang, og det etterspilles i tillegg sjanger og utgivelsesår. Aria28 påpeker at filtrering kan bli uforutsigbar og i verste fall føre til ingen treff, noe som kan skape forvirring hos brukeren. Dette påvirker brukervennligheten og kan gjøre det vanskelig å finne tilbake til ønskede sanger. Forslagene inkluderer å legge til flere filtre (sjanger og utgivelsesår), å sørge for at filtrering ikke fører til umulige eller tomme resultater, og å implementere en enkel tilbakestillingsknapp slik at man raskt kan komme tilbake til oversikten. I tillegg bør man vurdere hvordan filtrering påvirker URL-tilstand og deling av søk.
Reviewer(s): [Ethan](#funksjonalitet-ethan), [Aria28](#funksjonalitet-aria28), [Nova](#funksjonalitet-nova)

Autentisering og brukerhåndtering mangler
Det finnes ingen ordentlig innloggings- eller brukerhåndteringsfunksjonalitet, og brukerne må stole på en «placeholder user» som gir begrenset personlig opplevelse. Ethan peker på manglende autentisering og brukerhåndtering som en viktig funksjonalitet som allerede var planlagt, spesielt for å knytte favoritter til en faktisk bruker. Uri fremhever også at det ikke finnes mulighet til å logge inn eller se hvilke sanger en har favorisert eller anmeldt. Å implementere innlogging og en brukerkonto vil forbedre personalisering og sporing av bidrag betydelig. Forslagene inkluderer å legge til en konto/profil-seksjon og koble favorittlister og anmeldelser til innloggede brukere.
Reviewer(s): [Ethan](#funksjonalitet-ethan), [Uri](#funksjonalitet-uri)

Søk og tilbakemeldingsoppførsel for ikkekjente artister
Mia peker på at søkefunksjonen ikke gir noe respons når man søker etter en artist som ikke finnes i databasen, og foreslår at man heller går til en tom side eller viser en melding. Dette kan skape forvirring hos brukeren og gi et inntrykk av at søket ikke fungerer. Hun setter også pris på at filtrering og å legge til nye sanger fungerer bra, men foreslår en tydeligere håndtering av ugyldige søk og en mulig tilbakestillings- eller tomtilstandsside. Dette påvirker opplevelsen ved uventede eller ulogiske resultater i søk.
Reviewer(s): [Mia](#funksjonalitet-mia)

Lyd- og brukergrensesnittstabilitet trenger bedre robusthet
River36 påpeker at lydspilleren viser feil tidsangivelse og ikke tar høyde for feil under avspilling, og at også enkelte knapper som favoritttasten og Write-a-review ikke oppfører seg riktig. Dette reduserer profesjonaliteten i applikasjonen og kan føre til frustrasjon hos brukere som forventer pålitelige medier og tiltak ved feil. Anbefalingen er å forbedre feilbehandling i avspilling og gjøre knappene mer robust slik at klikk alltid gir forventet respons.
Reviewer(s): [River36](#funksjonalitet-river36)

Asynkron feilbehandling og optimistic updates kan styrkes
Ulrich roser den tekniske implementeringen, men peker på at feilhåndtering i asynkrone operasjoner og bruk av optimistic updates kunne vært sterkere for å gjøre appen enda mer robust i varierende nettverk og realtidsscenarier. Dette påvirker påliteligheten og brukeropplevelsen i praksis, særlig ved datalast og oppdateringer av favoritter eller anmeldelser. En konkret forbedring ville være å styrke feilhåndtering og tydeliggjøre hvordan UI responderer ved feil eller utilgjengelige ressurser, samt å vurdere mer robuste optimistic updates.
Reviewer(s): [Ulrich](#funksjonalitet-ulrich)

Interaksjons- og navigasjonsnyanser i sangkort og søk
Uri påpeker at sangkortets artistnavn er interaktivt, men klikkingen gir ingen respons, og søkefeltet kan være litt laggy når man skriver eller sletter. I tillegg undrer brukeren hvor man kan se hvilke sanger man har favorisert eller anmeldt, og det finnes ingen innloggingsfunksjon. Dette skaper forvirring rundt hvordan brukergrensesnittet bør fungere og hvor man finner personlige data. Forslagene er å koble artistnavnet til en meningsfull handling (f.eks. filtrering eller navigasjon), forbedre ytelsen i søket, og gjøre tilgang til egne favoritter og anmeldelser tydelig.
Reviewer(s): [Uri](#funksjonalitet-uri)

---

## Design og utforming

**Lesbarhet og kontrast på kortene**  
Dette problemet handler om at teksten på kortene kan bli vanskelig å lese når ratingsfargen endres, noe River36 påpeker. De foreslår også at kortene burde få litt mer skygge for å skape større kontrast mot bakgrunnen. Dette påvirker lesbarheten og dermed brukervennligheten, særlig når fargeendringer skjer i ratingen. En løsning kan være å justere kontrasten mellom tekst og bakgrunn og legge til litt ekstra skygge eller kant for å gjøre teksten tydeligere under ulike fargeforhold.

Reviewer(s): [River36](#design-og-utforming-river36)

---

**Badges under filterområdet blir trangt på små skjermer**  
River36 nevner at badges under filterdelen blir trangt på små skjermer, noe som reduserer luft og potensielt gjør det vanskeligere å trykke riktig. Dette påvirker spesielt mobilbruk, hvor knapper og filtre må være lett tilgjengelige. Forbedringen vil innebære å justere avstand og plassering av badges slik at de får bedre plass på små skjermbredder, uten å forringe layouten på større skjermer.

Reviewer(s): [River36](#design-og-utforming-river36)

---

**Add Song-funksjonens plassering virker forvirrende**  
Aria28 peker ut at Add Song-funksjonen har en litt forvirrende plassering, fordi det virker som man først skal søke på sang/artist og sortere før man trykker på Add Song. Dette skaper uklarhet rundt hva som faktisk skjer når man prøver å legge til en sang. Tanken er at Add Song bør skilles fra filtrering og sortering og få en tydeligere, separat plassering. Forbedringen vil gjøre funksjonalitetens rolle tydeligere og enklere å bruke.

Reviewer(s): [Aria28](#design-og-utforming-aria28)

---

**Savnet en favorites-side**  
Aria28 savner en side der man kan se favorittene sine, noe som ikke er til stede i dagens design. Dette mangler en sentral plassering for å håndtere og få oversikt over foretrukne sanger. Å legge til en favorites-side vil gi brukerne en enklere måte å finne tilbake til sine toppsanger, og styrke engasjementet med applikasjonen.

Reviewer(s): [Aria28](#design-og-utforming-aria28)

---

**Begrensning av vurderinger per bruker**  
Aria28 påpeker at samme bruker kan gi flere vurderinger til samme sang, og foreslår å sette en begrensing på én vurdering per bruker. Dette kan gjøre vurderingssystemet mer rettferdig og unngå input-dubler. Implementering av en slik begrensning vil kreve en tydelig logikk i backend og en tydelig brukerindikasjon når en vurdering er registrert.

Reviewer(s): [Aria28](#design-og-utforming-aria28)

---

**Sangliste-grid: plass og potensial for annonser**  
Uri kommenterer at det er tre sanger per rad, noe som skaper mye tomrom på skjermen. Dette kunne kanskje vært fire per rad, og det ekstra plass kunne potensielt utnyttes til annonser på en ekte side. Endringen vil kunne øke utnyttelsen av skjermplassen og gjøre gridet mer kompakt på bredere skjermer.

Reviewer(s): [Uri](#design-og-utforming-uri)

---

**Indikator for om brukeren har vurdert en sang**  
Uri peker på at det ikke er tydelig om man allerede har vurdert en sang, noe som kan gjøre det vanskelig å få oversikt over egne aktiviteter. Å få en visuell indikator for tidligere vurderinger vil forbedre brukerkonteksten og forhindre duplisering av ratinger.

Reviewer(s): [Uri](#design-og-utforming-uri)

---

**Albumkunst og sangidentifikasjon når flere sanger fra samme album**  
 Uri påpeker at albumbildet brukes for å vise sangen, noe som kan være forvirrende når det er flere sanger fra samme album; det kan se ut som duplikater selv om titler er forskjellige. Dette kan skape forvirring i navigasjonen og gjøre det vanskelig å tydelig skille mellom ulike spor på samme album. En løsning kan være å bruke mer sangspesifikk visuell representasjon eller tydeligere tekstopplisting for hver sang.

Reviewer(s): [Uri](#design-og-utforming-uri)

---

---

## Bærekraft

**Logo-størrelse og medieassetter belaster ytelsen**  
Logoen i prosjektet har en størrelse på omtrent 1,6 MB og lastes i både header og footer, noe som øker dataforbruket og kan påvirke ytelsen. Dette kan særlig påvirke første lasting og brukere med begrenset båndbredde, noe som også kan reflekteres i lavere Lighthouse-score. Siden effekten er tydelig for brukere ved første visitt, anbefales det å redusere predikerte filer og overflødige forespørsler. Tiltak som foreslås av kommentarene inkluderer å komprimere eller bytte logoen til et lettere format (for eksempel SVG eller lavere oppløsning) og å unngå å laste inn separate kopier i header og footer.

Reviewer(s): [Mia](#b-rekraft-mia), [Kevin](#b-rekraft-kevin)

---

**Font- og bildeoptimalisering og strategi**  
Mia peker på ineffektiv fontbruk hvor hele fontfamilier installeres samtidig som kun noen få fonter faktisk brukes, noe som kan påvirke innlasting og ytelse. Ulrich etterlyser også en tydelig font-strategi i dokumentasjonen og påpeker at bildeflyt ikke beskrives fullt ut (komprimering, responsive formater og lazy-loading). Dette gjør det vanskelig å vurdere ytelsen og vedlikeholdet i prosjektet. Tiltakene som anbefales er å installere kun fontene som faktisk brukes, samt å legge inn en tydelig font-strategi og dokumentere bildeoptimalisering i README.

Reviewer(s): [Mia](#b-rekraft-mia), [Ulrich](#b-rekraft-ulrich)

---

**Tunge CSS-bakgrunnseffekter og animasjoner**  
Kommentarene peker på at CSS-animasjoner og bakgrunnseffekter kan være ressurskrevende. Mia nevner at bakgrunnsanimasjoner generelt bruker mer CPU og dermed øker strømforbruket, mens River36 legger til at bakgrunnseffektene i index.css kan være GPU-tunge på svake enheter. Dette kan føre til dårligere ytelse på lavere maskiner og påvirke brukeropplevelsen. Tiltak som kan vurderes er å redusere eller forenkle animasjoner og vurdere ytelsen på lavere enheter, samt å implementere fallbacks eller deaktivere tunge effekter der det passer.

Reviewer(s): [Mia](#b-rekraft-mia), [River36](#b-rekraft-river36)

---

**Caching av søk og artistdata – API-kall**  
River36 påpeker at filtreringen går direkte mot API for hvert debounced søk og artistoppslag uten synlig caching utover URQL, noe som fører til flere API-kall og høyere dataforbruk. Dette påvirker både ytelse og bærekraft ved unødvendig nettverkstrafikk. Tiltakene som foreslås er å forbedre caching for søk og artistdata og utnytte URQL-caching mer effektivt, eventuelt med tillegg av lokal eller server-side caching for å redusere antall kall.

Reviewer(s): [River36](#b-rekraft-river36)

---

## Bruk av kunstig intelligens

**Underutnyttelse av KI til koding og rutineoppgaver**
Dette problemet handler om at KI-bruken i prosjektet virker underutnyttet. Flere kommentarer peker på at KI i hovedsak ikke brukes for koding, boilerplate eller styling, men heller begrenses til idemyldring og feilsøking. River36 peker spesielt på at KI kunne ha generert mer tilgjengelig tekst eller tester knyttet til infinite scroll og modaler, mens Aria28 og Ulrich peker på muligheter for å bruke KI til styling og andre rutineoppgaver. Denne manglende bruken kan gjøre utviklingen mer tidkrevende og potensielt øke teknisk gjeld. For å adressere dette foreslås det å bruke KI til boilerplate-koding, generering av styling, testing og andre rutineoppgaver, og oppdatere README for å tydelig beskrive KI-bruken.

Reviewer(s): [Mia](#bruk-av-kunstig-intelligens-mia), [River36](#bruk-av-kunstig-intelligens-river36), [Aria28](#bruk-av-kunstig-intelligens-aria28), [Ulrich](#bruk-av-kunstig-intelligens-ulrich), [Uri](#bruk-av-kunstig-intelligens-uri)

---

**Konsistens og tydelighet i dokumentasjonen av KI-bruk**
Et annet tema er konsistens og tydelighet i dokumentasjonen av KI-bruken. Mia sier at readme ikke dokumenterer KI-bruk, mens andre som River36, Ulrich og Uri oppfatter dokumentasjonen som ryddig og forklart. Denne uenigheten kan skape forvirring om hva KI faktisk ble brukt til og hvor mye støtte den gav i utviklingsprosessen. Konsekvensen er at det er vanskelig å vurdere riktig bruksområde av KI i prosjektet og muligheten for videre adopsjon. Det anbefales å oppdatere og standardisere README slik at formål, områder og verktøy som ble brukt blir tydelig beskrevet og holdt konsistent med dokumentasjonen.

Reviewer(s): [Mia](#bruk-av-kunstig-intelligens-mia), [River36](#bruk-av-kunstig-intelligens-river36), [Ulrich](#bruk-av-kunstig-intelligens-ulrich), [Uri](#bruk-av-kunstig-intelligens-uri)

---

---

## Tekniske valg

**Manglende lastetilstand ved uendelig rulling**
Den uendelige scroll-funksjonen implementert med IntersectionObserver mangler en tydelig lastetilstand på selve listen. Uten en loading-indikator vet ikke brukeren om flere elementer lastes inn eller om innholdet har stoppet opp, noe som kan skape forvirring og en mindre god brukeropplevelse. Dette kan gjøre at brukeren opplever appen som treg eller uresponsiv. Forslaget fra reviewer er å legge til en loading-state eller spinner (eller en skeleton) som vises mens nye data hentes, for å forbedre tilbakemeldingen til brukeren.

Reviewer(s): [River36](#tekniske-valg-river36)

---

---

## Kodekvalitet

**Klar mappestruktur og arkitektur**
Feedbacken viser at prosjektet generelt har en veldig god og tydelig mappeinndeling, og at navngivningen følger industristandard. Likevel blir det foreslått å gå mot en mer feature-basert struktur (for eksempel web/features/song/…) for å gjøre relaterte filer lettere å finne og gjenbruke. Flere nevner at noen mapper og konvensjoner kan være litt utfordrende for nykommere å navigere, noe som kan påvirke onboarding og vedlikehold. Dette påvirker blant annet muligheten til raskt å sette seg inn i hvordan UI, forretningslogikk og API/hjelpefunksjoner henger sammen. Forslagene inkluderer å vurdere en tydeligere feature-basert katalogisering og å dokumentere strukturen bedre i README.

Reviewer(s): [Ethan](#kodekvalitet-ethan), [Mia](#kodekvalitet-mia), [River36](#kodekvalitet-river36), [Aria28](#kodekvalitet-aria28), [Ulrich](#kodekvalitet-ulrich), [Uri](#kodekvalitet-uri), [Kevin](#kodekvalitet-kevin)

---

**Bedre organisering av hjelpefunksjoner og imports**
Flere påpeker at små hjelpefunksjoner (som getReviewColorScheme) og deler av redux-koden kunne ligge i egne utils-moduler for bedre gjenbruk og mindre import-støy. Det foreslås også å lage barrel-filer (index.ts) og å sette opp alias/path i tsconfig slik at lange relative imports unngås. I songpage.tsx ligger det mange imports, noe som gjør koden mindre oversiktlig og mer tungt å navigere. Å flytte relaterte funksjoner og kodebiter til egne mapper vil gjøre vedlikehold lettere og koden mer modularisert. Reviewer(s): [River36](#kodekvalitet-river36), [Ulrich](#kodekvalitet-ulrich), [Uri](#kodekvalitet-uri)

---

**Semantikk og tilgjengelighet i markup**
Aria28 påpeker at frontend-koden bruker mange div-elementer og burde byttes til mer informerende eller semantiske elementer for bedre tilgjengelighet og forståelse av markup. Dette påvirker lesbarhet og brukeropplevelse, spesielt for assistive teknologier. Anbefalingen er å bruke relevante semantiske tagger eller legge til ARIA-attributter der det gir mening, og å unngå unødig bruk av generiske div-er. Dette vil gjøre koden mer vedlikeholdbar og tilgjengelig for et bredere publikum. Reviewer(s): [Aria28](#kodekvalitet-aria28)

---

**Økt kommentar- og tallforklaring**
Mia peker på at koden mangler kommentarer som kan hjelpe lesere å forstå intensjonen bak logikk og funksjoner, selv om navnene i koden er descriptive. I tillegg nevner hun magiske tall som burde forklares eller erstattes av navngitte konstanter eller variabler for bedre lesbarhet og konfigurerbarhet. Dette påvirker nyinnlærte utviklere og videre arbeid. For å forbedre vedlikeholdbarheten bør kommentarer legges til der logikken ikke er opplagt, og magiske tall erstattes av navngitte konstanter eller konfigurerbare verdier. Reviewer(s): [Mia](#kodekvalitet-mia)

---

**Bedre testdekning og integrasjonstester**
Ulrich peker på at backend-delen virker solid og at det finnes tester for sentrale UI-komponenter, men foreslår også å supplere med integrasjonstester rundt resolvere. River36 støtter behovet for tester som går utover enkle enhetstester, og peker på betydningen av testdekning for å sikre at endringer ikke introduserer regresjoner. Dette vil bidra til økt pålitelighet og redusert feilrate i videreutviklingen av applikasjonen. Forslaget er å legge til integrasjonstester for resolvere og å utvide testdekningen av UI-komponenter. Reviewer(s): [Ulrich](#kodekvalitet-ulrich), [River36](#kodekvalitet-river36)

---

---

# Original Feedback

## Tilgjengelighet

<a id="tilgjengelighet-ethan"></a>
**Reviewer Ethan:**

> Gruppen har gjort svært gode valg for tilgjengelighet med bruk av aria-labels og hele nettsiden kan fint navigeres med kun tastatur. Det kunne derimot med fordel lagt mer fokus på html semantikk, per nå er det primert mange div-er og kunne gjerne brukt f.eks. main, nav og sections mer konsekvent.

<a id="tilgjengelighet-mia"></a>
**Reviewer Mia:**

> Etter en lighthouse rapport av nettsiden har den et par tilbakemeldinger:
>
> 1. Pass på at det er tilhørende tekst til knapper. Knappen for å endre/starte filteret er ikke navngitt. Denne vil derfor bli lest opp som "button" av en skjermleser.
> 2. Kontrasten mellom elementer i forgrunn og bakgrunn er ikke stor nok. Fargen for de forskjellige kortene er altså for like bakgrunnen. Dette kan gjøre det vanskelig å lese for noen brukere.
>
> Manuel testing viser at det ikke er så lett å navigere nettsiden kun med tastatur heller. etter at man har valgt en artist feks, er det vanskelig å komme seg ut på oversiktssiden uten en egen knapp for dette. Man havner heller rett inn på en annen artist, hvis man bare bruker tastatur for navigasjon.
>
> Litt man kan endre på for å gjøre tilgjengeligheten enda bedre!

<a id="tilgjengelighet-river36"></a>
**Reviewer River36:**

> Tilgjengeligheten er delvis på plass. Headless UI gir sematisk HTML og flere felt har aria-label, men ting som favouriteButton og SongList magler aria-pressed. Samtidig burde elementene i SongList ha role="listItem" for skjermlesere. Tastaturnavigasjon virker som det funker bra!

<a id="tilgjengelighet-aria28"></a>
**Reviewer Aria28:**

> Dere får en del trekk fra Google Lighthouse på tilgjengelighet. Det er for lite kontrast mellom tekst og bakgrunn på Songcard. Dette gjelder sandtittel, vurdering, artistnavn. Det er også trukket for at Comboboxbutton ikke har et accessible name. Dere bør her legge til en aria-label med en informerende tekst om hva knappen gjør, slik at den blir tilgjengelig for screen readers. Google Lighthouse sier også at dere ikke følger riktig hierarkisk rekkefølge for elementer. Dere bruker det som oppleves som <h3> \(level 3\) for tittel i songcard. <h3> skal brukes for underoverskift, men her er det brukt for visuell stil, noe som lighthouse reagerer på. Tab-funksjonen fungerer veldig bra!

<a id="tilgjengelighet-ulrich"></a>
**Reviewer Ulrich:**

> Dere bruker Headless UI \(Dialog, Combobox, Listbox, Button\) som gir tastaturnavigasjon, fokusstyring og riktige aria-attributter “by default”. Skjemaer er koblet med Label/Field/Description og feilmeldinger har role="alert"; bilder har stort sett meningsfulle alt-tekster; modaler har tittel/close-knapp med aria-label; range-kontroller \(seek/volume\) i AudioPlayer er merket.
>
> Noen små forbedringer: legg til skip-link til hovedinnhold, vurder aria-live for “infinite scroll” eller visuell “Load more”-knapp som alternativ, gi Navbar nav-landmark med tydelig aria-label, og sett aria-pressed på favoritt-knappen når den toggles \(nå kun title-tekst\).
>
> Unngå dekorative “placeholder”-diver med aria-label \(bruk aria-hidden="true"\) og gi Combobox/Listbox synlig Label eller aria-label \(nå er det mye placeholder-basert\).

<a id="tilgjengelighet-uri"></a>
**Reviewer Uri:**

> Testet nettsiden med Lighthouse. Nettsiden får 88 på accessibility, som er veldig bra.
>
> I songpage.tsx og page.tsx er det brukt flere "div" elementer, som ikke er semantisk html.
>
> Testet å navigere nettsiden med bare tastaturet. Det fungerer fint, uten problemer.

<a id="tilgjengelighet-kevin"></a>
**Reviewer Kevin:**

> Tilgjengeligheten er meget god med Lighthouse score 88. Gruppen har gjort et solid arbeid med:
> Semantic HTML throughout
> Comprehensive ARIA labeling
> Accessible form design
> Keyboard navigation support
> Screen reader compatibility

---

## Funksjonalitet

<a id="funksjonalitet-ethan"></a>
**Reviewer Ethan:**

> Applikasjonen har mye god funksjonalitet på plass. Man kan både søke på sanger, artister og sortere på både sangens utgivelsesår og antall reviews. Her savner jeg derimot filtreringsmuligheter som f.eks. musikksjanger. Man kan også legge til sanger med url til spotify låten som henter den fra et spotify api, veldig bra løst! Heretter kan både du og andre brukere legge til reviews på denne sangen som er et kult konsept. Her savner jeg derimot autentisering og brukerhåndtering som det ser ut til at dere har planlagt allerede etter med bruken av "placeholder user", da kan dere gjerne håndtere favoriserte sanger i tillegg knyttet til brukeren som gjør den funksjonaliteten litt mer nyttig, men ellers mye bra og godt løst konsept!

<a id="funksjonalitet-mia"></a>
**Reviewer Mia:**

> Syntes oversiktssiden er fin. Når man trykker på sanger skjer akkurat det man forventer. Fint med litt detaljer om sangen osv. Ryddig og fin side. Reviews er også veldig ryddig!
> Syntes det er litt rart at noen sanger har mulighet for å høre en preview av sangen, og noen som ikke har det?
> FUnket veldig bra å legge til en ny sang med anmeldelse, og koblingen til spotify funker bra!
>
> Søkebaren syntes jeg var litt rar. Hvis jeg feks søker på en artist som ikke er i databasen så skjer det bare ingenting. Forventet egentlig at man da skulle ha kommet til en tom side eller noe lignende. Men når man skjønner at man kun kan "søke" på de artistene som ligger inne så gjør den jo absolutt det den skal gjøre! Dere kan jo vurdere å endre på dette.
>
> Filter funker også bra! Gjør akkurat som den skal, og fungerer når man søker også.
>
> Savner muligens en "reset" knapp eller lignende. Sånn at jeg kan kommer meg til oversiktsiden etter at jeg har sortert og søkt på en artist.
>
> Bra skalerbarhet, med gode løsninger

<a id="funksjonalitet-river36"></a>
**Reviewer River36:**

> Prosjektet har mange sterke sider, for eksempel at filtrere lagres i URL-en så man kan dele søk, og at Spotify-modalene viser en forhåndsvisning før man legger til sangen. Samtidig så er det noen ting som ikke er like bra: lydspilleren viser feil tid og tar ikke hensyn til feil ved avspilling. Det samme gjelder både "favoritt-knappen" eller "Write-a-review" knappene. Dette bør implementeres for å sørge for at appen er så profesjonell som mulig.

<a id="funksjonalitet-aria28"></a>
**Reviewer Aria28:**

> Nå kan man filtrere på artist og sang. Dette kan være litt tynt hvis dere sikter mot en A. Her kunne dere også filtrert på utgivelsesår eller sjanger. Det er også mulig å filtrer seg til ingen resultater, noe faglærer advarte mot. Song på sang bør begrense hvilke artister du kan filtrere på. Det var litt forvirrende hvordan man kom ut av en filtrering. Her kunne det blitt lagt inn et kryss som slettet filtreringen som er lagt på. Nå må man inn å slette dette manuelt selv. Ellers var siden fin og lett å interagere med!

<a id="funksjonalitet-ulrich"></a>
**Reviewer Ulrich:**

> Løsningen viser solid teknisk implementering med moderne React-patterns som React Hook Form med Zod-validering, debounced søk via use-debounce, og URL-synkronisert state med nuqs noe som er mer avansert enn andre prosjekter jeg har sett på.
>
> AudioPlayer-komponenten er spesielt godt utført med custom seek/volume-kontroller og riktig event-håndtering, mens Redux Toolkit med redux-persist for favoritter viser forståelse for skalerbar state management.
>
> Dere har unngått trivielle løsninger og implementert profesjonell UX som loading states, form-validering og accessibility-attributter, men noen områder som feilhåndtering i async operations og optimistic updates kunne vært sterkere. Overordnet er det en robust og skalerbar løsning som matcher forventningene til moderne webapplikasjoner.
>
> hadde vært nice om man kunne slette sanger man har lasta opp, men dette kommer nok senere. Veldig kul integrasjon mot spotify, imponert assa

<a id="funksjonalitet-nova"></a>
**Reviewer Nova:**

> Gruppen har laget musikk anmeldelse nettside, hvor man kan søke etter sanger og legge til egne sanger via Spotify link. Man kan legge til sanger som favoritter, og man kan også legge ved en anmeldelse av en sang hvor man legger ved en rating fra 1 til 5. For noen av sangene var det også mulig å spille av en 30 sekunder lang preview for å høre litt på sangen.
>
> Jeg liker spesielt godt muligheten brukeren har til å utvide katalogen selv ved å legge til sanger fra spotify.
> Jeg likte også godt at man kunne få en preview av en sang.
>
> Det hadde vært fint om man kunne filtrert eller sortert for å gjøre det enklere å finne tilbake til sine favoritter.
> En til ting som kunne vært fin å få inn i appen er muligheten til å sortere etter sjanger.
>
> Dette er en meget skalerbar løsning hvor brukeren selv kan skalere applikasjonen ved å legge inn egne sanger via spotify. Appen er også lett å navigere og gir en bra brukeropplevelse. Synes denne gruppen har gått for en litt mer utfordrende løsning.

<a id="funksjonalitet-uri"></a>
**Reviewer Uri:**

> De interaktive elementene er gode. De virker klare og enkle å bruke. Sangkortene er responsive og virker profesjonelle. Smart at fargen på sangkortet endrer farge basert på om reviews er bra eller dårlige. Innholdet i dem er passende. Det er tydelig hvor favorittknappen er. Virker profesjonelt at man kan høre på en snutt av sangen inne på sang-siden.
>
> Litt dumt er at inne på sangen, så er artistnavnet interaktivt, men det skjer ikke noe om jeg trykker på den.
> Search songs feltet kan være litt laggy om man skriver litt fort, eller om man skal slette tekst som er skrevet der.
>
> Hvor finner jeg mulighet til å se hvilke sanger jeg har favorisert eller rewieved?
> Heller ikke mulig å logge inn?

<a id="funksjonalitet-kevin"></a>
**Reviewer Kevin:**

> Dette er et meget godt prosjekt som viser dyp forståelse av moderne web development. De har gått langt utover trivielle CRUD-operasjoner og implementert profesjonelle løsninger som DataLoader, cursor-based pagination, URL state management, og domain-driven architecture. Brukeropplevelsen er polished med parallax effects, color-coded ratings, og infinite scroll. Arkitekturen er skalerbar og performant.

---

## Design og utforming

<a id="design-og-utforming-ethan"></a>
**Reviewer Ethan:**

> Nettsiden er svært simplistisk og stilren med en fin og ryddig utforming. Den både gir inntrykk av og føles ganske profesjonell i bruk. Den har fine fargegradienter og apellerende fargepallette. Applikasjonen har også et veldig bra responsivt design som ser bra ut på alle skjermstørrelser jeg testet. Veldig bra!

<a id="design-og-utforming-mia"></a>
**Reviewer Mia:**

> Fint design og utforming. Ryddig og oversiktlig. ser bra ut.
> Testet med litt forksjellig enheter, som iphoneSE. Siden skalerer bra og har et fleksibelt layout. Dette er bra!

<a id="design-og-utforming-river36"></a>
**Reviewer River36:**

> Bakgrunnsgradienten og blob-animasjonene gir appen en fin og profosjonell stemning, det samme gjelder fonten. Samtidig kan teksten på kortene bli litt vanskelig å lese når ratingsfargen endres. Kortene kan også få mer skygge rundt, dette er med på å gi de enda større kontrast til bakgrunnen. Layouten er generelt ryddg med filtrene på toppen og grid som skalerer fra én kolonne på mobil til 3 på desktop. Knappene har god spacing og større treffflater, men badges under filterdelen blir litt trangt paket sammen på små skjermer. Alt i alt virker designet ganske fleksibelt, men noen små justeringer for konstrast og luft vil gjøre appen enda bedre å bruke.

<a id="design-og-utforming-aria28"></a>
**Reviewer Aria28:**

> Siden er svært estetisk, og alle elementene står i stil til hverandre. Add song funksjonen har en litt forvirrende plassering. Det virker som man skal søke på sang, artist og sortere, før man skal trykke på add song. Denne kunne med fordel blitt plassert separert fra filtering og sortering, da denne tilbyr en annen funksjonalitet. Kult at man kan hente inn en sang fra Spotify! Savnet en side der man kan se favorittene sine. Det er også mulig at samme bruker gir flere vurderinger til samme sang. Her kunne dere satt en begrensing på en vurdering per bruker.
>
> Siden benytter seg av sans-serif, som gir god lesbarhet. Siden har også et godt responsivt design.

<a id="design-og-utforming-ulrich"></a>
**Reviewer Ulrich:**

> Visuelt oppleves siden som ryddig og moderne med god typografi, konsekvent spacing og en behagelig fargepalett som gir tydelig kontrast
>
> Elementene er plassert logisk \(søk/filtre, kort, handlinger\) med passe luft, så innholdet er lett å skanne. Layouten ser ut til å skalere fint i varierende bredder uten å knekke.

<a id="design-og-utforming-uri"></a>
**Reviewer Uri:**

> Fargevalget er godt. Smart med filtrering rett over sanglisten, det viser tydelig og enkelt hvor man filtrerer.
>
> Det er valgt å ha 3 sanger på rad, dette kunne vært 4, det er mye tom plass på siden av sangene. Kunne vært brukt til plass for reklame \(ads\) på en ekte side, så kanksje det er riktig med 3 sanger?.
>
> Bra med hjerte på sangkortet, så man kan se hvilke sanger som er favorisert. Ikke mulig å se om man allerede har reviewed en sang, selv om man kan se hva andre har ratet mellom 1 og 5.
>
> Er det album-bildet som er brukt for å vise sangen?. Dette gjør det forvirrende når det er flere sanger fra samme album, det virker som om det er duplikater av samme sang, selv om man kan se ulike titler når man er inne på sangen.
>
> Det er gjort en god jobb på fleksibel layout. Det er logisk hvordan endring av visning gjøres, og det ser naturlig og profesjonelt ut på en liten skjerm.
>
> Fonten og tekstfargen på reviews er passer godt med bakgrunnsfargen, og stikker ikke veldig ut. Virker som det er lagt fokus på "dark mode" type look.

<a id="design-og-utforming-kevin"></a>
**Reviewer Kevin:**

> Designet deres funker veldig bra. Det er enkelt, ryddig og fargene passer bra. Fett at dere har bevegelse i backgrunnen som litt ekstra. Responsivt design er solid implementert med konsistente patterns. kanskje dere kunne gjort det mulig å trykke på artistene å få opp noe informasjon om dei.

---

## Bærekraft

<a id="b-rekraft-ethan"></a>
**Reviewer Ethan:**

> Som gruppen dokumenterer har de gjort mange gode og bevviste valg for bærekraft som: paginering/infinite scroll begrenser overføring, mørkt tema med begrenset palett, og API for Spotify som bruker CDN for henting av data fra serveren nærmest klienten, som reduserer langdistanse-trafikk. Fokus på enkel navigasjon uten unødige sider er også positivt. Dette er godt dokumentert i README.

<a id="b-rekraft-mia"></a>
**Reviewer Mia:**

> Gruppen har tenkt på bærekraft. De har redusert antall sanger som blir lastet inn med en gang, noe som gjør at mindre båndbredde blir brukt.
> Nevnes også at de har brukt et mørkt tema for ¨å redusere strømbruk.
> Sanger som lastes inn blir cached, som igjen reduserer API kall, og strømforbruk.
> Noen forbedringer:
>
> 1. Alle hele font familier blir installert, mens de kun bruker noen få fonter. Burde kun installere fontene de bruker.
> 2. Logo bildet deres er på 1.6MB, som er veldig stort for en logo som vises i et ganske lite bilde. Den blir også hentet både i header og footer.
> 3. CSS animasjoner, som ble bruk i bakgrunnen osv, bruker generelt mer CPU, som igjen bruker mer strøm

<a id="b-rekraft-river36"></a>
**Reviewer River36:**

> Det som er bra er at appen bruker Spotify-embeds i CreateSongModal og små albumscovers i SongCard, istedenfor å hoste store mediefiler selv. Samtidig er det noen valg som er mindre bærekraftige: Filtreringen gåre rett mot API for hvert debounced søk og artistoppslag uten synlig caching utover det URQL gir. Samtidig kan brakgrunnseffektene i index.css være GPU-heavy for svake enheter, men dette er bare en lite detalj.

<a id="b-rekraft-aria28"></a>
**Reviewer Aria28:**

> Gruppen forklarer utdypende om valg av gode og effektive løsninger for bærekraft. De har redusert antall ganger en side lastes, ved at brukeren kan nå enhver side fra hvilke som helst side innen 1 til 2 tastetrykk. De har også et enkelt design slik at brukeren lettere kan interagere med siden, og at brukeren slipper å prøve seg frem med mange spørringer. De har et begrenset fargepalett, men mørke farger. De forklarer også hvordan Spotify API krever færre dataoverføringer over lange strekninger, enn andre API. Dere har gjort svært gode valg for bærekraft.

<a id="b-rekraft-ulrich"></a>
**Reviewer Ulrich:**

> Gruppa har valgt mye som er effektivt og ganske bærekraftig: GraphQL for mindre overføring, Vite/Tailwind for små pakker, og god gjenbruk via eget komponentbibliotek.
> Jeg savner kanskje en kort beskrivelse av bildeflyt \(komprimering, responsive formater og lazy-loading\) og en tydelig font-strategi

<a id="b-rekraft-uri"></a>
**Reviewer Uri:**

> Gruppen har skrevet som bærekraft i sin .readme fil. Her er det beskrevet hvordan gruppen har bevisst jobbet for å få nettsiden bærekraftig. De har feks. brukt en mørk farge på nettsiden som gjør at skjermen bruker mindre strøm, og begrenset hvor mye innhold som vises på en gang på nettsiden.

<a id="b-rekraft-kevin"></a>
**Reviewer Kevin:**

> Konklusjon: Gruppen viser god forståelse og bevissthet rundt bærekraft. De har eksplisitt dokumentert strategi og implementert flere effektive tiltak:
> Dark theme \(forced\)
> Efficient pagination
> CDN usage
> GraphQL selective fetching
> DataLoader batching
>
> Den største svakheten eg kunne finne her er at logoen tar veldig mye plass, når jeg kjørte lighthouse var logoen 1,6MB so er litt mykje.

---

## Bruk av kunstig intelligens

<a id="bruk-av-kunstig-intelligens-ethan"></a>
**Reviewer Ethan:**

> Gruppen har valgt en svært bevisst bruk av KI ved å begrense det til så minimal bruk som mulig for å gi gruppen bedre forståelse for kodebase og unngå å ta snarveier som fører til mye teknisk gjeld, veldig bra.

<a id="bruk-av-kunstig-intelligens-mia"></a>
**Reviewer Mia:**

> I følge read.ME er det ikke brukt NOE KI for skriving av kode i dette prosjektet, kun for brainstorming.
> Jeg syntes dette høres litt rart ut.
> I et fag som dette, hvor vi blir oppfordret til å bruke KI for utviklingen syntes jeg at dette er noe dere burde begynne med. Tanken om at man ønsker å holde oversikt over koden man skriver er absolutt viktig, men bruk av feks co-pilot til å skrive enkel boilerplate kode, som dere har MYE av, burde man gjøre.
> Håper at dere har skrevet feil i readME, fordi det er veldig lite effektivt å sitte og skrive alt manuelt. Spesielt når man har så mange gode verktøy tilgjengelig.
>
> Ingen dokumentasjon på hva KI har blitt brukt til heller. Men siden er jo fin, så hvis alt er skrevet manuelt så har det tydeligvis gått greit å ikke bruke KI.

<a id="bruk-av-kunstig-intelligens-river36"></a>
**Reviewer River36:**

> I README filen forteller gruppen at de har hovedsakelig brukt KI til idemyldring og feilsøking. Dokumentasjonen virker ganske ryddig. De kunne blant annet spart tid ved bruk av KI til å generere mer tilgjengelig tekster eller tester rundt infinite scroll og modaler.

<a id="bruk-av-kunstig-intelligens-aria28"></a>
**Reviewer Aria28:**

> Gruppen har ikke brukt KI til å generere kode eller tekst. De begrunner dette med at de ønsker å forstå kodebasen, og sikre seg mot eventuelle feil i fremtiden. De har derimot brukt KI til å debugge kode. Dere kunne valgt å benytte dere av KI for å generere styling, da dette kan være tidkrevende å kode manuelt.

<a id="bruk-av-kunstig-intelligens-ulrich"></a>
**Reviewer Ulrich:**

> Ifølge README har gruppa ikke brukt generativ KI til å skrive kode eller tekst, bare til idemyldring og debugging, det er ryddig dokumentert, avgrenset og begrunnet
>
> Dere kunne med fordel brukt KI til å effektivisere rutineoppgaver og sånn.

<a id="bruk-av-kunstig-intelligens-uri"></a>
**Reviewer Uri:**

> I .readme filen sin sier gruppen hvordan de har brukt KI. De forklarer godt hvordan de har brukt KI. De kunne brukt KI til å gå igjennom filene og se hvordan semantisk html var fulgt.

<a id="bruk-av-kunstig-intelligens-kevin"></a>
**Reviewer Kevin:**

> Dere koder alt sjølv som gjør at dere har nok fått veldig god forståelse av koden og kva den gjør. Ut frå hva jeg kan se , så ser det veldig bra ut.

---

## Tekniske valg

<a id="tekniske-valg-ethan"></a>
**Reviewer Ethan:**

> Gruppen har valgt en teknologistack med PostgreSQL + Prisma, Apollo Server, urql på klient, Redux for ren klientside-tilstand, og god TypeScript-dekning. Domenedrevet modulstruktur i API’et gir oversikt og vedlikeholdbarhet. Alle de tekniske valgene i prosjektet samsvarer veldig godt med gruppas grundige begrunnelser ogdokumentasjon av strukturen i README filen, veldig ryddig. De bruker også codegen for type-safety som er veldig bra

<a id="tekniske-valg-mia"></a>
**Reviewer Mia:**

> Her viser gruppen gode tekniske egenskaper.
> Postgresql som database passer veldig bra for denne applikasjonen.
> GraphQL er også brukt, med urql som klient. Dette fungerer bra. GraphQL code generator sikrer også automatisk type-generering.
>
> React-programmeringen er også veldig god. Det er en tydelig mappestruktur, og gjenbrukbare UI komponenter fra CatalystUI er brukt.
> Bruk av hooks er bra, og det er feks god validering av at spotify lenkene man legger ved er riktige.
>
> Styling er gjort med Tailwind, og de viser flere eksempler på at de tenker på at nettsiden skal være tilgjengelig.
>
> Gruppen viser god forståelse av for moderne web utvikling.

<a id="tekniske-valg-river36"></a>
**Reviewer River36:**

> De tekniske valgene virker gjennomtenkte. URQL håndterer spørringer og caching på en grei måte i både forsiden og detaljsiden. God bruk av useQuery og useMutation. URL-state via nuqs sammen med debouncing i søket viser at gruppen har tenkt på API-belasting. Infinite scroll funksjonen med IntersectionObserver er meget imponerende, men jeg savner en "loading state" på selve listen. Totaltsett god kontroll på React-mønstre og alle importere biblioteker oppfyller ønsket behov.

<a id="tekniske-valg-aria28"></a>
**Reviewer Aria28:**

> Gruppen viser god teknisk forståelse og har gjort gode valg. De bruker Redux for strukturert state-håndtering, og urql med caching og paginering for effektiv databehandling og raskere brukeropplevelse. Oppdatering av cache etter mutasjoner viser kontroll på dataflyten mellom klient og server. Samlet viser dette en profesjonell teknisk implementasjon.

<a id="tekniske-valg-ulrich"></a>
**Reviewer Ulrich:**

> Teknisk er dette solid: GraphQL via urql \(lettvekts cache\), React Hook Form + Zod for sikker validering, Redux Toolkit med redux-persist for favoritter, nuqs for URL-synket state, og Headless UI + egne Catalyst-komponenter noe som er moderne valg som tyder på god forståelse av React-arkitektur.
>
> For prosjektets scope fremstår valgene som fornuftige og profesjonelle.

<a id="tekniske-valg-uri"></a>
**Reviewer Uri:**

> Det er gjort gode valg av tekniske løsninger.
>
> Bruk av PostgreSQL til database er smart. Det gir en fleksibel og god database med mye dokumentasjon som gruppen virker å ha endel erfaring med fra før.
>
> Tailwind CSS gir en fleksibel og brukervennlig måte å gjøre css på. Dersom gruppen har erfaring med det fra før, desto bedre.
>
> CatalystUI virker som et godt valg med mange ferdige komponenter som er brukt i nettsiden. Dette gjør at gruppen slipper å lage komponentene sine helt fra bunn.
>
> Bruk av Redux som state management er bra. Det er et populært valg som har masse dokumentasjon som gruppen virker å ha endel erfaring med fra før.
>
> Apollo Server som graphql server implemetation er et smart valg som er enkelt å implementere og bruke.
>
> Jeg mener gruppen viser god forståelse i sine valg av tekniske løsninger.

<a id="tekniske-valg-kevin"></a>
**Reviewer Kevin:**

> De tekniske valgene er vedlig bra. URL state management, DataLoader pattern, urql cache exchange, og domain-driven arkitektur viser dyp forståelse av moderne web development.

---

## Kodekvalitet

<a id="kodekvalitet-ethan"></a>
**Reviewer Ethan:**

> Prosjektet har en veldig god og tydelig mappeinndeling med api/web og types, samt rene genererte typer fra codegen i `__generated__`. De fulger også en veldig god og konsekvent navngivning utover i helte prosjektet med mye industristandard konvensjoner. Det er alt i alt et veldig bra utført prosjekt med ryddig og god kode med god modulering og type-sikkerhet.

<a id="kodekvalitet-mia"></a>
**Reviewer Mia:**

> Som nevnt tidligere, veldig fin mappestruktur.
>
> Navngivning er også konsekvent igjennom hele prosjektet. PascalCase er brukt for komponenter, men camelCase er brukt for hooks og funksjoner.
>
> Koden generelt er ryddig og oversiktlig som gjør at jeg som er helt utenfor kan få oversikt. Noe som mangler er kommentarer til koden. Selvom beskrivende navn til funksjoner osv. gir en pekepinne, kunne kommentarer gjort det enda enklere å skjønne hva som skjer, og gjort det letter å vedlikeholde prosjektet.
>
> Det er også noen "magic numbers", altså nummere som ikke har noen forklaring. bedre å lagre nummere i variabler, også heller bruke denne.
>
> Prinsipper som DRY og SOLID er fulgt.

<a id="kodekvalitet-river36"></a>
**Reviewer River36:**

> Mappestruktren er ryddig med klart skille mellom sider, komponenter og API-typer. Egne catalyst-komponenter for knapper, tekst osv. gjør det lett å gjenbruke styling. Navngivningen er konsekvent og filene holder seg korte nok til at de oversiktelige.
>
> Samtidig hadde jeg satt pris på om hjelpefunksjoner \(som getReviewColorScheme\) lå plassert i en egen utils-mappe, det samme gjelder redux-koden.
>
> Det er lite dupliserte komponenter og rotete imports, så koden oppfyller stort sett clean code prinsippene.

<a id="kodekvalitet-aria28"></a>
**Reviewer Aria28:**

> Prosjektstrukturen kunne blitt tydeligere inndelt i frontend og backend. Dette hadde gjort det lettere å finne frem i mappestrukturen. Gruppen har svært god bruk av komponenter, som gjør at koden blir lettere å gjenbruke. Det gjør koden også mer ryddig. Prinsippet for clean code er også blitt tatt hensyn til. Gruppen bruker mye <div>, dette bør endres til et mer informerende attributt.

<a id="kodekvalitet-ulrich"></a>
**Reviewer Ulrich:**

> Ser overordnet ryddig ut, med klar separasjon mellom backend \(GraphQL/Prisma under api\) og frontend \(web\), fornuftig mappestruktur og gode, beskrivende filnavn på komponenter \(PascalCase\) og genererte typer/queries.
>
> Gjenbruk er fint ivaretatt via web/components/catalyst-ui som et lite design-system, og det er positivt med tester for sentrale UI-komponenter under web/test. For React-best practice ville jeg vurdert en mer feature-basert struktur \(f.eks. web/features/song/... som samler komponenter, slice, queries og tester\) i stedet for å splitte components, reducers og client i hver sin rotmappe. men dette er bare pirk
>
> Små clean code-forbedringer: lag barrel-filer \(index.ts\) for vanlige imports, sett opp alias/paths i tsconfig for å slippe lange relative stier, og hold komponenter små med ett ansvar hver \(single responsibility\).
>
> Backend-delen virker solid med modules/\* \(services/repos/resolvers\) og migrasjoner; jeg ville supplert med noen integrasjonstester rundt resolvere kanskje.
>
> Veldig bra overall

<a id="kodekvalitet-uri"></a>
**Reviewer Uri:**

> Prosjektet er organisert i mapper som gjør det svært oversiktlig. Selve navnene på mappene er litt forvirrende for utenforstående \(meg\), men innholdet i readme-en om prosjektstrukturen er godt og klargjør masse.
>
> Smart å bruke CatalystUI så slipper gruppen å lage alle komponenter selv.
>
> Filnavn er gode med tydelige med referanse til hva de gjelder. Dette gjør det enkelt å se hva slags filer det er.
>
> I songpage.tsx er det veldig mange imports, Kan noen av dem kanskje bli abstraksjert bort og kombinert til komponenter for enklere importer?
>
> Bra at typer er lagt i egen mappe, dette gjør det tydelig hvor typene er og hvordan de er laget.

<a id="kodekvalitet-kevin"></a>
**Reviewer Kevin:**

> Kodekvaliteten er høy. Prosjektet følger Clean Architecture, SOLID principles, og TypeScript/React best practices.
> Domain-driven design med repository/service/resolver layers, dependency injection, branded types, og comprehensive error handling viser dyp forståelse av software engineering principles. Dere har logisk struktur i filene med konsistent navnsetting.

---

---

**Takk for at du leste tilbakemeldingene!**
Husk å fylle ut [https://nettskjema.no/a/565641]!
