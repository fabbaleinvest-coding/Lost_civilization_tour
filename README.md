# Lost Civilizations Tours — sito ufficiale

Sito statico, single-page, trilingue (EN / ES / IT). Nessun build step, nessuna dipendenza.

## Struttura

```
index.html      struttura, tutte le stringhe marcate con data-i18n
styles.css      design system (palette oro antico / nero, tipografia, componenti)
app.js          dizionario 3 lingue + dati (siti, spedizione, livelli, FAQ) + interazioni
assets/         logo, poster Balkan Enigma, mappa mondiale, passaporto
vercel.json     cache headers
```

## Deploy su Vercel

Opzione A — dashboard: vercel.com → Add New → Project → Deploy, trascina questa cartella.

Opzione B — CLI:
```bash
npm i -g vercel
cd lost-civilizations-tours
vercel --prod
```

Non serve configurare nulla: Vercel riconosce il sito come statico.

## Modificare i contenuti

Tutti i testi stanno in `app.js`:

- `I18N` — le stringhe dell'interfaccia, una chiave per ciascuna delle 3 lingue
- `SITES` — i 41 siti dell'Atlante (nome, paese, categoria, la domanda)
- `DAYS` — l'itinerario giorno per giorno della Balkan Enigma
- `LEVELS`, `KIT`, `CODE`, `INCLUDED`, `WHY`, `FAQ` — le altre sezioni

Per aggiungere un sito basta una riga nell'array `SITES`: i filtri, il contatore
e la ricerca si aggiornano da soli.

## Immagini

Le foto delle sezioni sono servite da CDN (URL nell'oggetto `IMG` in cima ad `app.js`).
I quattro file in `assets/` sono i materiali di brand, compressi per il web: se vuoi
la massima qualità sostituiscili con gli originali mantenendo gli stessi nomi.

## Note sui contenuti

- Date e prezzi della Balkan Enigma sono quelli della brochure (10–17 ottobre 2026,
  early bird entro luglio 2026). La finestra early bird è tecnicamente chiusa:
  aggiorna `exp.pEarlyK` / `exp.pRegK` in `app.js` quando definisci il nuovo listino.
- I luoghi "sacri ed energetici" sono presentati come tradizioni e credenze, non come
  fatti accertati — scelta deliberata, coerente con il posizionamento del brand.
- Il form di contatto apre il client di posta dell'utente (mailto). Per raccogliere i
  lead in un database serve un backend: Vercel Forms, Formspree o una route serverless.
