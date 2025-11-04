# 💡 Guida Pratica a Codex CLI

Questa guida ti accompagna passo dopo passo nell’utilizzo di **Codex CLI**, uno strumento basato su intelligenza artificiale che permette di esplorare, modificare e creare codice in modo automatico.  
Ogni esercizio introduce una modalità diversa, utile per comprendere come Codex può assisterti nello sviluppo di progetti software.

---

## 🔧 Prerequisiti

Prima di iniziare, assicurati di avere tutto il necessario installato sul tuo computer.

### 1️⃣ Node.js e npm
Codex CLI richiede **Node.js** (che include anche npm).

Scaricalo da 👉 [https://nodejs.org](https://nodejs.org)

Per verificare l’installazione:
```bash
node -v
npm -v
```

### 2️⃣ Installazione di Codex CLI
Una volta installato Node.js, apri il terminale ed esegui:
```bash
npm install -g codex-cli
```

Per verificare che sia stato installato correttamente:
```bash
codex --help
```

### 3️⃣ (Facoltativo – solo per l’Esercizio 6)
Per utilizzare le funzioni MCP (Model Context Protocol) serve anche **npx** (incluso con npm) e una chiave API, già fornita nelle istruzioni.

---

## 🧩 Esercizio 1
### Titolo: Suggest Mode
**Obiettivo:** Esplorare un progetto e ottenere una panoramica automatica del codice.

**Istruzioni:**
1. Apri il terminale nella cartella del tuo progetto.
2. Esegui il comando:
   ```bash
   codex "Give me an overview of this codebase, how it is composed and details about what the code here do."
   ```
3. Codex analizzerà i file del progetto e ti restituirà una descrizione della struttura e delle funzionalità principali.

---

## 🧰 Esercizio 2
### Titolo: AutoEdit Mode
**Obiettivo:** Trovare e correggere errori nel codice automaticamente.

**Istruzioni:**
1. Posizionati nella cartella del progetto che contiene la procedura di login.
2. Chiedi a Codex di individuare l’errore:
   ```bash
   codex "Every time i try to login i have an error, can you find why"
   ```
3. Una volta individuato il problema, chiedi di correggerlo:
   ```bash
   codex "Fix the error in the login procedure"
   ```
4. Codex modificherà automaticamente il codice per risolvere il bug.

---

## 🏗️ Esercizio 3
### Titolo: Full Auto Mode
**Obiettivo:** Creare automaticamente un’applicazione da zero.

**Istruzioni:**
1. Esegui nel terminale:
   ```bash
   codex "Create in a folder called todo-app a todo application to manage tasks"
   ```
2. Verrà creata una nuova cartella chiamata `todo-app` contenente un’applicazione base per la gestione di attività (to-do list).

---

## 🎨 Esercizio 4
### Titolo: Uso di un Mockup
**Obiettivo:** Analizzare e migliorare lo stile di una pagina di Login utilizzando un’immagine di riferimento.

**Istruzioni:**
1. Cerca online un’immagine di una pagina di login e scaricala.
2. Salvala nella cartella del progetto, ad esempio `mockups/login.png`.
3. Esegui il comando:
   ```bash
   codex "Review the style of the login page in order to follow the style of the provided image"
   ```
4. Codex confronterà il tuo design con il mockup e suggerirà modifiche o miglioramenti di stile.

---

## 📘 Esercizio 5
### Titolo: Creazione basata su mockup e documentazione
**Obiettivo:** Creare un’applicazione seguendo istruzioni contenute in un file di documentazione.

**Istruzioni:**
1. Assicurati che esista un file `docs/agents.txt` con le istruzioni necessarie, copia il contenuto del file e crea un nuovo file chiamato AGENTS.md nella cartella base.
2. Esegui:
   ```bash
   codex "Create in a folder called expense-traker-app an expenses traker sample"
   ```

---

## 🧠 Esercizio 6 (Avanzato)
### Titolo: Uso del MCP (Model Context Protocol)
**Obiettivo:** Potenziare le capacità di Codex utilizzando il contesto fornito da MCP.

> ⚠️ Per questo esercizio è necessario che **npm** sia installato:  
> Scaricalo da [https://nodejs.org](https://nodejs.org)

**Istruzioni:**
1. Aggiungi il tool MCP chiamato `context7`:
   ```bash
   codex mcp add context7 -- npx -y @upstash/context7-mcp --api-key "ctx7sk-8deed466-19a5-45fc-9baa-8b1d7a386029"
   ```

2. Crea due middleware Next.js:
   - Il primo **senza contesto**:
     ```bash
     codex "Crea un middleware Next.js che controlli JWT nei cookie e reindirizzi a /login gli utenti non autenticati, in una cartella chiamata nocontext7"
     ```
   - Il secondo **con contesto MCP attivo**:
     ```bash
     codex "Crea un middleware Next.js che controlli JWT nei cookie e reindirizzi a /login gli utenti non autenticati, in una cartella chiamata context7, use context7"
     ```

3. Confronta i due risultati chiedendo:
   ```bash
   codex "Quale codice è migliore e perchè?"
   ```

Codex analizzerà entrambi i file e spiegherà quale implementazione è più robusta, leggibile o sicura.

---

## ✅ Conclusione

Hai completato tutti gli esercizi!  
Ora conosci le principali modalità di **Codex CLI**:
- 🔍 *Suggest Mode* → per esplorare il codice  
- 🪄 *AutoEdit Mode* → per correggere errori automaticamente  
- ⚙️ *Full Auto Mode* → per creare nuove app  
- 🎨 *Mockup Mode* → per migliorare l’interfaccia grafica  
- 📘 *Documentation Mode* → per seguire istruzioni e pattern  
- 🧠 *MCP Mode* → per sfruttare il contesto AI avanzato  

Con questi strumenti puoi automatizzare gran parte del ciclo di sviluppo e scoprire la potenza dell’assistenza AI nel tuo flusso di lavoro quotidiano.

---

*Documento realizzato per uso formativo – versione 1.0*
