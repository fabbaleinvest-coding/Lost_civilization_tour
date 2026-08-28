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
- I luoghi "sacri ed energetici" sono presentati come tradizioni e credenze, non come
  fatti accertati.


## Attivare il form contatti

Il form funziona gia' cosi' com'e': senza endpoint configurato apre il client di posta
del visitatore. Nessun form morto in produzione. Per raccogliere davvero i lead:

1. Crea un form su [formspree.io](https://formspree.io) (piano free: 50 invii/mese)
2. Imposta come destinatario `info@lostcivilizationstours.com`
3. Copia l'endpoint, tipo `https://formspree.io/f/xxxxxxxx`
4. Aprilo in `app.js`, prima riga utile del file:

```js
const FORM_ENDPOINT = 'https://formspree.io/f/xxxxxxxx';
```

5. Commit e push: Vercel ridispiega da solo

Vercel non ha una gestione form nativa, quindi serve un servizio esterno o una route
serverless. L'endpoint e' agnostico: qualunque servizio che accetti una POST JSON va
bene (Formspree, Web3Forms, FormCatch) e lo stesso vale per una tua `/api/lead`.

### Cosa arriva

```json
{
  "name": "...", "email": "...", "expedition": "...", "language": "...",
  "message": "...", "page_language": "it", "sent_at": "2026-08-28T16:00:00.000Z"
}
```

`page_language` e' la lingua in cui il visitatore stava navigando: utile per capire da
quale mercato arrivano le richieste, indipendentemente dalla lingua che ha scelto per
essere ricontattato.

### Antispam e privacy

Il form include un campo trappola `_gotcha`, invisibile alle persone ma compilato dai
bot: se risulta pieno l'invio viene scartato in silenzio. Serve, perche' il piano free
di Formspree non filtra lo spam.

C'e' anche una checkbox di consenso obbligatoria e una nota privacy: stai raccogliendo
dati personali di residenti UE, quindi il consenso esplicito non e' opzionale. Se
aggiungi il form a una newsletter serve un consenso separato, non basta questo.

Se l'invio fallisce per un problema di rete, il form ripiega sul client di posta invece
di perdere la richiesta.
