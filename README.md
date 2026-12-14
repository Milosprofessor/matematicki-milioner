# Matematički milioner

🌐 **Uživo na internetu:** https://milosprofessor.github.io/matematicki-milioner/  
🏠 **Deo portala Obrazovne platforme:** https://milosprofessor.github.io/

**Matematički milioner** je besplatna offline-ready web aplikacija i interaktivni kviz iz matematike za učenike od **5. do 8. razreda osnovne škole** na srpskom jeziku.

## Glavne funkcionalnosti

- **Dva režima igre:**
  - **Klasični Milioner:** 15 pitanja od `1.000` do `5.000.000` Matematičkih dinara, zagarantovane sume (`10.000` i `320.000`), 3 klasične pomoći (`50:50`, *Pomoć publike*, *Pozovi prijatelja*) i opcija odustajanja.
  - **Trening režim (bez ispadanja):** prolazi svih 15 zadataka sa postupcima i završnom analizom po oblastima.
- **5 razrednih profila:** Mešovito (`5–8. razred`) ili pojedinačno za `5.`, `6.`, `7.` i `8.` razred, sa odvojenim rekordima u `localStorage`.
- **Bogata i automatski proverena baza:** `240` statičkih zadataka (po `60` za svaki razred, `4` po nivou 1–15) + `120` dinamičkih generatora (najmanje `2` različite oblasti na svakom nivou težine, uključujući zadatke u stilu male mature).
- **Matematička tipografija i SVG skice:** pravi složeni razlomci (`.math-fraction`) i tematski SVG geometrijski dijagrami za trouglove, krugove, uglove, trapeze i geometrijska tela.
- **Tamna (Studio) i Svetla (Učionička) tema:** visok kontrast prilagođen i radu u učionici i vežbanju kod kuće.
- **Dvodelni Pomoćni papir:** tabla za crtanje prstom/mišem (`<canvas>`) sa bojama i gumicom + tekstualne beleške.
- **100% bez spoljnih CDN-ova (Offline PWA):** ugrađen CSS, SVG ikone, Web Audio zvuci, konfete i Service Worker (`sw.js`) za pouzdan rad i bez interneta.

## Lokalno pokretanje i QA provera

```bash
node scripts/qa_verify_all.mjs
python3 -m http.server 8000
```
