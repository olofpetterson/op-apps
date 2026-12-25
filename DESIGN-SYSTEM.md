# OP Apps

Webbplatsen är statisk. GitHub Pages serverar innehållet i `docs/`. För lokal granskning kan du köra `python3 -m http.server 8000 --directory docs --bind 127.0.0.1` från projektroten och öppna [startsidan](http://127.0.0.1:8000/).

## Gemensam form

Startsidan visar apparna i två kolumner på större skärmar och en kolumn upp till 800 px. Varje app har en egen ikon, en kort beskrivning, en skärmbild och grafik som återkommer på produktsidan. Kategoriknapparna filtrerar apparna utan att ladda om sidan.

Produktsidan börjar med en kort rubrik, en förklaring och en länk till App Store eller information om lanseringen. Visa den mest informativa skärmbilden först. På mobil ligger bilden under texten. På större skärmar står den bredvid. Använd bilder från appen och låt bakgrundsgrafiken lämna textytan fri.

Systemtypsnitt används i gränssnittet. Singivo använder Georgia i huvudrubriken. Brödtexten i introduktionen har en radlängd på högst 23 em. Grundfärgerna är `#0c0d10` för bakgrund, `#121317` för sektioner, `#f9f9fb` för rubriker och `#b6b7c0` för sekundär text.

## Filer

| Fil i `docs/` | Ansvar |
| --- | --- |
| `index.html`, `i18n.js` | Appkatalog, kategorier och översättningar |
| `<app>/index.html` | Appens introduktion, galleri, funktioner och lanseringsinformation |
| `<app>/i18n.js` | Appens texter och bildtexter |
| `shared/styles.css` | Grundstilar, innehållssektioner, sidfot, support och integritet |
| `shared/showcase.css` | Katalog, appar, skärmbilder, mobilmeny och accentfärger |
| `shared/showcase.js` | Filter, bildväxling, meny och apparnas SVG-grafik |
| `shared/i18n-base.js` | Språkval och vanliga frågor |

## Lägg till en app

1. Utgå från en app med samma lanseringsstatus. Anpassa sidtitel, beskrivningar, delningsmetadata, länkar, support och integritet. Behåll relativa sökvägar för GitHub Pages.
2. Lägg en kvadratisk `icon.webp` i appens mapp. Använd helst oförpackade skärmbilder i stående format. Standardramen ritas i CSS. Kopior av skärmbilder som redan har en ram behöver egna utsnittsregler, som för ProbePad, BeaconPad och DeltaPad.
3. Använd samma `data-app` på produktsidans `body` och på länken i katalogen. Välj accentfärg i `showcase.css` och lägg till eventuell grafik i `drawArtwork`. Ikon, text och första bilden ska fungera utan JavaScript.
4. Lägg bilder och bildtexter i samma ordning i `.preview`. Visa den första och sätt `hidden` och `loading="lazy"` på övriga bilder samt `hidden` på övriga bildtexter. Använd `data-sv` för svenska bildvarianter.
5. Lägg till katalogtext och kategori. Kategorins `data-category` ska motsvara en knapp med samma `data-filter`. Kommande appar har en synlig lanseringsmarkering. Kontrollera alla knappar vid lansering.
6. Uppdatera `sitemap.xml` och kontrollera att alla lokala länkar fungerar.

## Kontroll före publicering

- Prova alla språk som finns i sidans språkmeny. Språket väljs från URL, sparat val, webbläsaren och till sist engelska.
- Kontrollera 320 px, en vanlig mobil, surfplatta och bred datorskärm. Granska även långa tyska texter och japanska radbrytningar.
- Testa meny, filter, länkar och bildgalleri med tangentbord. Kontrollera svep på pekskärm och inställningen för minskad rörelse.
- Kontrollera att bilderna inte klipps i galleriet och att rätt app öppnas i App Store.
