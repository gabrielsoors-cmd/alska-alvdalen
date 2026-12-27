# Älska Älvdalen — webbplats

Statisk sajt (ren HTML/CSS/JS, inget byggsteg), byggd mobil-först efter
`Alska_Grafisk_manual_2015.pdf`, Vintermagasinet 2026 och mötet 26 oktober 2026. Hostas på GitHub
Pages (`CNAME` = alskaalvdalen.com).

## Sidor

- `index.html` – Hem: hero med logga och tre knappar, tips, flytta hit, magasin
- `se-och-gora.html` – Aktiviteter, evenemang, planera besöket
- `vintermagasinet.html` – Magasinet: brev, innehåll, Älvdalsbingo, redaktion
- `vintertips.html` – 14 vintertips (magasinet s. 4–5)
- `nastgards.html` – Utflykter utanför Älvdalen (s. 10–11)
- `pa-glid-i-byarna.html` – Spårguide (s. 14–15)
- `flytta-hit.html` – Varför flytta hit, jobb, driva eget, skolor
- `boende.html` – Hyra, köpa/bygga, prova på, fritidshus
- `om-alvdalen.html` – Byarna och människorna
- `alska-alvdalen.html` – Föreningen: vision, idéråd, magasin, Creativet
- `kontakt.html` – Kontakt, medlemskap (diskret), formulär (mailto)
- `om.html` – Omdirigering till `alska-alvdalen.html`

## Varumärke och formspråk

Formspråket följer Vintermagasinet 2026: vitt papper, tunga versalrubriker med
tunn underrubrik, tvåsiffriga nummer, mörka textplattor på blek lila yta och
foton med raka hörn. Upplägget är en vanlig hemsida, inte en tidning: korta
sektioner, tydliga knappar och utfällbara listor (`.fold`) på mobil. Färger och mått ligger överst i `assets/css/style.css`.
Ropa Soft Pro används till rubriker och Nunito Sans till brödtext, båda från
`assets/fonts/`. Höj `?v=` på CSS- och JS-länkarna när filerna ändras.

## Att tänka på

- **Bilder:** hero- och sektionsbilderna är beskurna ur föreningens egna
  bilder så att den inbakade loggan inte syns. Videon är borttagen.
- **Evenemang:** länkar till Visit Dalarnas kalender för Älvdalen
  (`visitdalarna.se/alvdalen/evenemang`). Ingen live-koppling än — Visit
  Dalarna erbjuder ingen känd inbäddning, se action item för Hannah.
- **Innehåll som återstår:** intervjuer med inflyttade, boendeinformation
  (hyresvärdar, mäklare, avstånd), byarna, skolor/förskolor och film.
- **Medlemskap och kostnad** läggs till senare; tills vidare hänvisas till
  kontaktsidan.
- **Magasinets bilder:** foton från andra (Nästgårds) ligger inte på sajten;
  de behöver fotografernas ja för webben. Omslaget och slädbilden
  är avfotograferade ur trycket och bör bytas mot original.

## Sökning och delning

- Varje sida har egen titel, metabeskrivning och delningsbild
  (`assets/img/delning/`, 1200 × 630, samma namn som sidan).
- Strukturerad data (JSON-LD) ligger i `<head>`: förening, webbplats,
  brödsmulor samt listor för vintertips, skidspår och utflykter. Ändras
  en text på sidan ska den ändras där också.
- `llms.txt` är en kort översikt för AI-tjänster. Google använder den inte.
- Byts en delningsbild: höj `?v=` i sidans `og:image`, annars visar
  Facebook och andra den gamla bilden.
