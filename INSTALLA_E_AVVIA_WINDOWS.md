# Come avviare il sito su Windows

## Metodo più semplice

1. Estrai lo ZIP.
2. Entra nella cartella vera del progetto, quella che contiene `package.json`, `src`, `index.html` e `vite.config.js`.
3. Fai doppio clic su:

```txt
avvia-sito-windows.cmd
```

Il file installerà le dipendenze e avvierà il sito.

## Metodo da terminale

Apri il Prompt dei comandi oppure PowerShell nella cartella del progetto e scrivi:

```bash
npm install
npm run dev
```

Se PowerShell dà problemi con `npm.ps1`, usa:

```bash
npm.cmd install
npm.cmd run dev
```

## Errore: Missing script: "dev"

Questo errore significa quasi sempre una di queste cose:

1. Sei nella cartella sbagliata.
2. Hai una cartella dentro un'altra cartella, per esempio:

```txt
Desktop/atlante-crisi-mondiali/atlante-crisi-mondiali/
```

Devi entrare nella cartella più interna, quella che contiene il `package.json` corretto.

Per controllare, nel terminale scrivi:

```bash
dir
npm run
```

In `npm run` devi vedere almeno:

```txt
dev
build
preview
```

Se non li vedi, sostituisci il contenuto di `package.json` con quello presente nel README.
