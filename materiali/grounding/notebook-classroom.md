---
marp: true
paginate: true
size: 16:9
title: Un notebook per la classe
style: |
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&display=swap');
  :root { --fg: #1a1a1a; --muted: #777; --accent: #2563eb; --line: #e5e5e5; --soft: #e6eeff; }
  section { background: #fff; color: var(--fg); font-family: 'Inter', sans-serif; font-weight: 300; font-size: 28px; padding: 56px 80px; }
  h1 { font-weight: 800; font-size: 1.9em; letter-spacing: -0.02em; margin: 0 0 0.4em; }
  h2 { font-weight: 600; font-size: 1.25em; margin: 0 0 0.6em; }
  h3 { font-weight: 600; font-size: 0.6em; color: var(--muted); text-transform: uppercase; letter-spacing: 0.18em; margin: 0 0 0.8em; }
  strong { font-weight: 600; color: var(--accent); }
  li { margin: 0.3em 0; }
  a { color: inherit; text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 3px; }
  section::after { color: #bbb; font-size: 0.5em; }
  section.lead { display: flex; flex-direction: column; justify-content: center; }
  section.lead h1 { font-size: 2.4em; }
  section.big { display: flex; flex-direction: column; justify-content: center; text-align: center; }
  section.big h1 { font-size: 1.8em; line-height: 1.25; }
  section.big h3 { margin-bottom: 1.2em; }
  .cols { display: flex; gap: 48px; align-items: center; }
  .cols > * { flex: 1; }
  .cols.top { align-items: flex-start; }
  .small { font-size: 0.7em; } .muted { color: var(--muted); }
  img { max-width: 100%; }
  .shot { border: 1px solid var(--line); border-radius: 10px; box-shadow: 0 4px 16px rgba(0,0,0,.08); }

  .passi { display: flex; gap: 18px; margin-top: 0.6em; }
  .passi > div { flex: 1; background: #fafbff; border-top: 4px solid var(--accent); padding: 18px 20px; }
  .passi b { display: block; font-size: 2em; font-weight: 800; color: var(--accent); line-height: 1; }
  .passi p { margin: 0.5em 0 0; font-size: 0.68em; }

  .consegna ul { list-style: none; padding: 0; margin: 0; }
  .consegna li { font-size: 0.95em; font-weight: 400; padding: 14px 0 14px 22px; border-left: 4px solid var(--accent); margin: 0 0 14px; background: #fafbff; }
  .consegna li span { display: block; font-size: 0.65em; font-weight: 300; color: var(--muted); margin-top: 4px; }

  .prompt { background: #f6f7f9; border-left: 4px solid var(--accent); padding: 16px 22px; font-size: 0.6em; font-family: 'Inter', sans-serif; line-height: 1.45; }
  .prompt b { display: block; font-size: 0.85em; text-transform: uppercase; letter-spacing: 0.14em; color: var(--muted); margin-bottom: 6px; }
  .warn { background: #fff4d6; border-radius: 10px; padding: 12px 18px; font-size: 0.68em; }

  .tre { display: flex; gap: 18px; margin-top: 0.3em; }
  .tre > div { flex: 1; background: #fafbff; border-top: 4px solid var(--accent); padding: 12px 16px; font-size: 0.56em; }
  .tre > div.big { flex: 1.5; }
  .tre h4 { margin: 0 0 6px; font-size: 1.25em; font-weight: 600; }
  .tre ul { margin: 0; padding-left: 1.1em; } .tre li { margin: 0.12em 0; }
  .tre .exp { color: var(--muted); }
  .classroom { margin-top: 14px; border: 1px solid var(--line); border-radius: 10px; padding: 10px 16px; font-size: 0.56em; }
  .classroom b { color: var(--accent); font-weight: 600; }
  .ph { border: 2px dashed #c4c4c4; border-radius: 10px; background: #fafafa; color: #9a9a9a; display: flex; align-items: center; justify-content: center; text-align: center; height: 300px; font-size: 0.55em; padding: 0 30px; }
---

<!-- _class: lead -->
<!-- _paginate: false -->

# Un notebook per la classe

<p class="muted">Gemini Notebook assegnato in Classroom</p>

<p class="small muted">Grounding · Assessment</p>

---

### Prima di cominciare

<p>Fonti, chat, Studio e i nove artefatti: <a href="notebook-studio.html">Lo Studio di Gemini Notebook</a>.</p>

---

### Assessment

## Il percorso

<div class="passi">
<div><b>1</b><p>Un notebook su un argomento del vostro programma, con le fonti scelte da voi</p></div>
<div><b>2</b><p>Due o tre artefatti pensati per gli studenti</p></div>
<div><b>3</b><p>La prova: una domanda fuori dalle fonti</p></div>
<div><b>4</b><p>Condividere il notebook</p></div>
</div>

<p class="small muted">Alla fine lo stesso notebook visto dall'altra parte: diventate studenti in Classroom.</p>

---

### Passo 1 · Il notebook

<div class="cols">
<div>

1. **Gemini Notebook** con l'account della scuola → **Crea nuovo**.
2. Un argomento che farete nel prossimo mese.
3. Da 3 a 5 **fonti** scelte da voi: un PDF, un sito affidabile, un video, i Libri di testo.

</div>
<div><img class="shot" src="img/aggiungi-fonti.png"></div>
</div>

---

### Passo 2 · Gli artefatti per gli studenti

<div class="cols top">
<div>

Nello **Studio**, due o tre artefatti a scelta. Per esempio:
- **Report** → guida allo studio;
- **Flashcard** per ripassare;
- **Panoramica audio**, in italiano, breve.

Con la **matita** si personalizzano: lingua, lunghezza, istruzioni.

</div>
<div>

<div class="prompt"><b>Per esempio, per il quiz</b>
10 domande per una classe seconda, solo sui concetti delle fonti, con una spiegazione per ogni risposta sbagliata.</div>

<div class="warn" style="margin-top:14px">Apriteli tutti e controllateli sulle fonti: gli studenti vedranno questi, così come sono.</div>

</div>
</div>

---

### Passo 3 · La prova

Nella chat, tre domande che farebbe uno studente. Una è **fuori dalle fonti**.

<div class="prompt"><b>Per esempio, su un notebook di storia</b>
Chi ha vinto i Mondiali di calcio del 2006?</div>

<p class="small">Cosa risponde? Resta sulle fonti o va a cercare altrove? È la differenza tra un notebook e una chat.</p>

---

### Passo 4 · Condividere

<div class="cols">
<div>

1. **Condividi** in alto a destra.
2. Accesso: chiunque nella scuola abbia il link.
3. Scegliete se gli altri vedono **tutto il notebook** o **solo la chat**.

</div>
<div class="ph">Screenshot: la finestra Condividi del notebook</div>
</div>

---

### Assessment

## Cosa consegnate

<div class="consegna">

* Il link al notebook condiviso<span>Si vedono le fonti e gli artefatti</span>
* Quali artefatti avete scelto e perché<span>Una riga per artefatto</span>
* La domanda fuori dalle fonti e la risposta<span>Una riga: il notebook è rimasto sulle fonti?</span>

</div>

---

<!-- _class: big -->

### Ultima cosa

# Dall'altra parte:<br>siete studenti in Classroom

---

### Da studenti · Il notebook sull'IA

<div class="cols">
<div>

1. Entrate nel corso con il **codice** che vi do.
2. Aprite il compito: c'è un notebook sull'intelligenza artificiale e il machine learning.
3. Usate un artefatto e fate almeno tre domande in chat.

</div>
<div class="ph">Screenshot: il notebook visto dallo studente, con l'avviso che le conversazioni sono visibili al docente</div>
</div>

<p class="small muted">Cercate l'avviso: le vostre conversazioni le vedo io. Potete creare artefatti o aggiungere fonti?</p>

---

### Da docente · Cosa vedo io

<div class="cols top">
<div>

Nel compito, la pagina **Insights**:
- quanti l'hanno **aperto** o hanno **iniziato una conversazione**;
- per ogni studente: la data dell'ultima apertura e dell'ultimo uso dello Studio;
- la **trascrizione** della chat;
- un riepilogo dell'IA: temi, domande frequenti, dove serve aiuto.

</div>
<div class="warn">

**Cosa non c'è:** il tempo passato sul notebook. E il riepilogo, dice Google, <b>non serve per valutare</b>.<br><br>
Le trascrizioni ci sono solo se lo studente ha l'attività Gemini attiva. Se cancella una chat, sparisce anche per il docente.

</div>
</div>

<p class="small muted">Per assegnarne uno: Lavori del corso → Crea → Gemini Notebook. Serve l'account della scuola, per voi e per gli studenti.</p>

---

<!-- _class: big -->
<!-- _paginate: false -->

### Parliamone

# Lo assegnereste alla vostra classe?
