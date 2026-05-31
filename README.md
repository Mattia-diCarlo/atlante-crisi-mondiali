# Atlante delle Crisi Mondiali

Sito web scolastico, giornalistico e cinematografico sulle crisi mondiali più importanti, con focus sulla policrisi contemporanea.

## Contenuto del progetto

```txt
atlante-crisi-mondiali/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── .github/workflows/deploy.yml
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    ├── data/
    └── utils/
```

## Come aprirlo sul computer

1. Installa Node.js: https://nodejs.org
2. Apri il terminale dentro questa cartella.
3. Installa le dipendenze:

```bash
npm install
```

4. Avvia il sito:

```bash
npm run dev
```

5. Apri nel browser l'indirizzo mostrato dal terminale, di solito:

```txt
http://localhost:5173/
```

## Come creare la versione finale

```bash
npm run build
```

La versione pronta per la pubblicazione verrà creata nella cartella `dist/`.

## Come pubblicarlo su GitHub Pages

1. Crea un repository GitHub chiamato **atlante-crisi-mondiali**.
2. Carica tutti questi file nel repository.
3. Vai in **Settings → Pages**.
4. In **Build and deployment**, scegli **Source: GitHub Actions**.
5. Fai un commit/push sul branch `main`.
6. GitHub avvierà il workflow `.github/workflows/deploy.yml`.
7. Alla fine il sito sarà online a un indirizzo simile:

```txt
https://TUO-USERNAME.github.io/atlante-crisi-mondiali/
```

## Se cambi nome al repository

Apri `vite.config.js` e cambia:

```js
base: "/atlante-crisi-mondiali/"
```

Esempio: se il repository si chiama `crisi-mondiali`, usa:

```js
base: "/crisi-mondiali/"
```

## Nota sulle fonti

La sezione finale del sito contiene fonti consigliate. Per un lavoro scolastico serio, aggiorna periodicamente i dati usando fonti autorevoli come OCHA, UNHCR, WMO, Copernicus, World Bank, FAO, UNICEF, OMS e IPCC.
