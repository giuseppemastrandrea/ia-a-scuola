---
marp: true
paginate: true
size: 16:9
title: Gemini Notebook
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
  .sc img { max-height: 470px; display: block; margin: 0 auto; }
  .sc.m img { max-height: 400px; }
---

<!-- _class: lead -->
<!-- _paginate: false -->

# Gemini Notebook

<p class="muted">Fonti, chat e Studio: dalle fonti agli artefatti</p>

<p class="small muted">Grounding</p>

---

### Gemini Notebook

## Un assistente che lavora sulle vostre fonti

<div class="passi">
<div><b>1</b><p><strong>Fonti</strong><br>Le scegliete voi: documenti, siti, video. Fino a 50.</p></div>
<div><b>2</b><p><strong>Chat</strong><br>Risponde a partire dalle fonti, e cita il punto da cui prende ogni affermazione.</p></div>
<div><b>3</b><p><strong>Studio</strong><br>Dalle fonti produce artefatti: audio, video, mappe, flashcard, quiz.</p></div>
</div>

<p class="small" style="margin-top:28px">Si chiamava <strong>NotebookLM</strong> fino al 16 luglio 2026: l'indirizzo notebooklm.google.com funziona ancora. Si usa con l'<strong>account della scuola</strong>.</p>

<!--
Fonti (30/11/2026): screenshot dell'interfaccia sul notebook "Storia dell'IA e del Machine Learning";
support.google.com/gemininotebook/answer/16206563; support.google.com/edu/classroom/answer/16534159.
Google chiama gli output "studio items" e, nella guida di Classroom, "studio artifacts".
-->

---

### Le fonti

<div class="cols">
<div>

- **Carica file**: PDF, immagini, documenti, audio.
- **Siti web** e video di **YouTube**, con il link.
- **Drive**, **Play Libri**, **Libri di testo**, **testo copiato**.
- **Cerca sul web**: il notebook propone fonti, e voi scegliete quali tenere.

<p class="small muted">Fino a 50 fonti per notebook.</p>

</div>
<div class="sc"><img class="shot" src="img/aggiungi-fonti.png"></div>
</div>

---

### La chat e il grounding

- Risponde **a partire dalle fonti** e mette un **numero di citazione** accanto a ogni affermazione: cliccandolo si vede il passaggio.
- Se una cosa nelle fonti non c'è, lo deve dire. È la differenza con la chat di Gemini, che risponde anche con quello che sa già.
- La chat legge le fonti per intero finché stanno nella sua finestra di contesto: **1 milione di token**.

<div class="prompt" style="margin-top:16px"><b>La prova, sul notebook di storia dell'IA</b>
Chi ha vinto i Mondiali di calcio del 2006?</div>

<p class="small muted">Fonte sul milione di token: blog.google, "Chat in NotebookLM", 29 ottobre 2025.</p>

---

### Configurare il notebook

<div class="cols">
<div>

Dal menu in alto (i tre puntini):
- **Configura la chat**: predefinita, **guida all'apprendimento**, personalizzata; e la lunghezza delle risposte;
- **Personalizza il notebook**, **Copia notebook**;
- **Dati e analisi**: compaiono quando il notebook è condiviso con almeno 4 persone. Lo vediamo dal vivo.

</div>
<div class="sc m"><img class="shot" src="img/notebook-menu.png"></div>
</div>

---

### Configura la chat

<div class="sc"><img class="shot" src="img/notebook-configura-chat.png" style="max-height:500px"></div>

---

### Gli artefatti

<div class="cols">
<div>

- La **chat** risponde, e la risposta resta nella conversazione.
- Lo **Studio** produce un **artefatto**: un oggetto che resta nel notebook, si riapre e si condivide.
- Otto pulsanti, uno per tipo. Sotto, l'elenco di quelli già creati.

<p class="small muted">Google li chiama proprio così: <i>studio artifacts</i>.</p>

</div>
<div class="sc"><img class="shot" src="img/studio-pannello.png"></div>
</div>

---

### Un artefatto è un oggetto

<div class="cols">
<div>

Dal menu di ogni artefatto:
- **Condividi**: anche da solo, senza il notebook;
- **Visualizza prompt e fonti**: da cosa è nato. È il grounding, reso visibile;
- **Apri in una nuova scheda**, **Rinomina**, **Elimina**.

</div>
<div class="sc m"><img class="shot" src="img/studio-menu-artefatto.png"></div>
</div>

---

### Personalizzare · Overview audio

<div class="cols">
<div>

- **Formato**: approfondimento, riepilogo, critica, dibattito.
- **Lingua**, **lunghezza**, e quali **fonti** usare: anche una sola.
- **Su cosa concentrarsi**: è un prompt. Classe, lessico, cosa mettere al centro.

<div class="warn" style="margin-top:14px">La lingua può partire in inglese: controllatela prima di premere Genera.</div>

</div>
<div class="sc"><img class="shot" src="img/studio-audio-opzioni.png"></div>
</div>

---

### Personalizzare · Flashcard

<div class="cols">
<div>

- **Quante**: di meno, standard, di più.
- **Difficoltà**: facile, medio, difficile.
- **Immagini** sì o no, **lingua**, **fonti**.
- **L'argomento**: su cosa devono insistere.

</div>
<div class="sc"><img class="shot" src="img/studio-flashcard-opzioni.png"></div>
</div>

---

### Gli artefatti · Flashcard

<div class="cols">
<div>

- La domanda, poi **Vedi la risposta**.
- Lo studente risponde **So**, **Non so bene** o **Non so**.
- Le carte si dividono da sole: **da ripassare**, **imparate**, **tutte**. Il notebook tiene il conto tra una volta e l'altra.

<div class="prompt" style="margin-top:14px"><b>Sul notebook di storia dell'IA</b>
50 carte, livello medio: "Qual è la definizione generica di AI winter?"</div>

</div>
<div class="sc"><img class="shot" src="img/studio-flashcard.png"></div>
</div>

---

### Gli artefatti · Mappa mentale

<div class="cols">
<div>

- I concetti delle fonti e i loro legami: si apre **un ramo alla volta**.
- In alto, **Visualizza fonti**: su quali si basa.
- Si **scarica**, si condivide, si apre a schermo intero.

</div>
<div class="sc"><img class="shot" src="img/studio-mappa.png"></div>
</div>

---

### Gli artefatti · Dalla chat

<div class="cols">
<div>

Non tutti gli artefatti hanno un pulsante. In chat si può chiedere una **webapp**, fatta con **Canvas**:

<div class="prompt"><b>Sul notebook di storia dell'IA</b>
Genera una timeline interattiva che parta da Turing, passi per Dartmouth e arrivi al deep learning.</div>

<p class="small">La webapp finisce nello Studio, con gli altri artefatti: si riapre e si condivide.</p>

</div>
<div class="ph" style="font-size:0.8em;color:#555">Dal vivo:<br>la timeline interattiva<br>del notebook di storia dell'IA</div>
</div>

---

### Gli altri artefatti

| Artefatto | Sul notebook di storia dell'IA |
|---|---|
| **Overview video** | le primavere e gli inverni dell'IA, in pochi minuti |
| **Presentazione** | 8 slide per una lezione introduttiva |
| **Report** | una guida allo studio con domande di ripasso |
| **Quiz** | 10 domande, con una spiegazione per ogni risposta sbagliata |
| **Infografica** | la linea del tempo da appendere in classe |

<p class="small muted">Tutti si controllano sulle fonti prima di darli agli studenti: testi e date nelle immagini possono essere sbagliati.</p>
