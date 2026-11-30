// ============================================================
//  MOTORE DELLA SCUOLA PER I QUIZ SU GOOGLE MODULI
//  Libreria Apps Script, identificatore: MotoreScuola
//
//  Nel progetto del docente bastano queste righe:
//    const CONFIG = { titolo: "...", descrizione: "..." };
//    const DOMANDE = [ ... ];
//    function creaForm() { Logger.log(MotoreScuola.creaForm(CONFIG, DOMANDE)); }
//
//  Il docente non tocca questo codice: lo aggiorna la scuola
//  pubblicando una nuova versione della libreria.
// ============================================================


// I messaggi si raccolgono e tornano al docente, che li stampa
// nel suo Registro di esecuzione.
var registro_ = [];
function log_(msg) { registro_.push(String(msg)); console.log(String(msg)); }


/**
 * Crea un Modulo Google in modalità quiz.
 * @param {Object} config {titolo, descrizione}
 * @param {Object[]} domande le voci del Modulo
 * @return {string} il resoconto, con i link al Modulo
 */
function creaForm(config, domande) {
  registro_ = [];
  config = config || {};
  if (!Array.isArray(domande) || domande.length === 0) {
    return "ERRORE: la lista DOMANDE è vuota o manca.";
  }

  // --- 1. Creazione del form e proprietà di base ---
  const form = FormApp.create(config.titolo || "Nuovo Form");
  if (config.descrizione) form.setDescription(config.descrizione);

  // --- 2. Comportamenti fissi: quiz + identità studente ---
  form.setIsQuiz(true);
  try {
    form.setCollectEmail(true);
  } catch (e) {
    log_("Avviso: impossibile attivare la raccolta email: " + e);
  }
  try {
    form.setRequireLogin(true);
  } catch (e) {
    log_("Avviso: impossibile restringere al dominio (setRequireLogin): " + e);
  }

  log_("Form creato. Elaborazione delle " + domande.length + " voci...");

  // --- 3. Costruzione voci, ognuna protetta da try/catch ---
  domande.forEach(function (dato, index) {
    try {
      costruisciVoce_(form, dato, index);
    } catch (error) {
      log_("Voce all'indice " + index + " (" + (dato && dato.tipo) + ") saltata per errore: " + error);
    }
  });

  // --- 4. Link e promemoria ---
  log_("==========================================================");
  log_("FORM GENERATO");
  log_("Modifica (docente):      " + form.getEditUrl());
  log_("Compilazione (studenti): " + form.getPublishedUrl());
  log_("==========================================================");
  log_("PROMEMORIA MANUALE: nelle impostazioni del form verifica che");
  log_("1) la raccolta email sia su 'Verificati';");
  log_("2) (se quiz valutato) il rilascio del punteggio sia 'Subito dopo l'invio'.");
  log_("Queste impostazioni l'API di Forms non le espone.");
  return registro_.join("\n");
}


// ============================================================
//  Funzioni interne: il trattino basso finale le nasconde
//  a chi usa la libreria.
// ============================================================

// ------------------------------------------------------------
//  Dispatcher: costruisce una singola voce in base al tipo
// ------------------------------------------------------------

function costruisciVoce_(form, dato, index) {
  if (!dato || typeof dato !== "object" || !dato.tipo) {
    log_("Voce all'indice " + index + " ignorata: formato o tipo mancante.");
    return;
  }

  const tipo = dato.tipo;
  const titolo = dato.titolo || "Voce senza titolo";
  const descrizione = dato.descrizione || "";
  const obbligatoria = (dato.obbligatoria !== undefined) ? dato.obbligatoria : true;
  const punti = (typeof dato.punti === "number") ? dato.punti : 0;

  let item;

  switch (tipo) {

    case "text":
      item = form.addTextItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      assegnaPunti_(item, punti);
      applicaFeedbackGenerale_(item, dato.feedback);
      break;

    case "paragraph":
      item = form.addParagraphTextItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      assegnaPunti_(item, punti);
      applicaFeedbackGenerale_(item, dato.feedback);
      break;

    case "multipleChoice":
      item = form.addMultipleChoiceItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      assegnaPunti_(item, punti);
      impostaScelteSingole_(item, dato.opzioni, dato.rispostaCorretta);
      applicaFeedbackScelte_(item, dato.feedback);
      break;

    case "list":
      item = form.addListItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      assegnaPunti_(item, punti);
      impostaScelteSingole_(item, dato.opzioni, dato.rispostaCorretta);
      applicaFeedbackScelte_(item, dato.feedback);
      break;

    case "checkbox":
      item = form.addCheckboxItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      assegnaPunti_(item, punti);
      impostaScelteMultiple_(item, dato.opzioni, dato.rispostaCorretta);
      applicaFeedbackScelte_(item, dato.feedback);
      break;

    case "scale":
      item = form.addScaleItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      impostaScala_(item, dato.min, dato.max, dato.etichettaMin, dato.etichettaMax);
      assegnaPunti_(item, punti);
      applicaFeedbackGenerale_(item, dato.feedback);
      break;

    case "grid":
      item = form.addGridItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      impostaGriglia_(item, dato.righe, dato.colonne);
      applicaFeedbackGenerale_(item, dato.feedback);
      break;

    case "checkboxGrid":
      item = form.addCheckboxGridItem().setTitle(titolo).setRequired(obbligatoria);
      if (descrizione) item.setHelpText(descrizione);
      impostaGriglia_(item, dato.righe, dato.colonne);
      applicaFeedbackGenerale_(item, dato.feedback);
      break;

    case "sectionHeader":
      item = form.addSectionHeaderItem().setTitle(titolo);
      if (descrizione) item.setHelpText(descrizione);
      break;

    case "pageBreak":
      item = form.addPageBreakItem().setTitle(titolo);
      if (descrizione) item.setHelpText(descrizione);
      break;

    case "image":
      inserisciImmagine_(form, dato);
      break;

    case "video":
      inserisciVideo_(form, dato);
      break;

    default:
      log_("Avviso: tipo '" + tipo + "' non riconosciuto all'indice " + index + ". Voce saltata.");
  }
}


// ------------------------------------------------------------
//  Helper: punteggio (solo se > 0; isolato per non rompere l'item)
// ------------------------------------------------------------

function assegnaPunti_(item, punti) {
  if (typeof punti !== "number" || punti <= 0) return;  // 0 punti -> non chiamare setPoints
  try {
    item.setPoints(punti);
  } catch (e) {
    log_("Nota: punti non applicabili a '" + item.getTitle() + "': " + e);
  }
}


// ------------------------------------------------------------
//  Helper: scelte e correttezza (per indice)
// ------------------------------------------------------------

function impostaScelteSingole_(item, opzioni, indiceCorretto) {
  if (!Array.isArray(opzioni) || opzioni.length === 0) return;

  let valida = (typeof indiceCorretto === "number");
  if (valida && (indiceCorretto < 0 || indiceCorretto >= opzioni.length)) {
    log_("Avviso: indice corretto " + indiceCorretto + " fuori range in '" +
               item.getTitle() + "'. Corretta non impostata.");
    valida = false;
  }

  const scelte = opzioni.map(function (op, i) {
    return item.createChoice(op, valida && i === indiceCorretto);
  });
  item.setChoices(scelte);
}

function impostaScelteMultiple_(item, opzioni, indiciCorretti) {
  if (!Array.isArray(opzioni) || opzioni.length === 0) return;

  const target = Array.isArray(indiciCorretti) ? indiciCorretti
               : (typeof indiciCorretti === "number" ? [indiciCorretti] : []);

  let valida = target.length > 0;
  for (let k = 0; k < target.length; k++) {
    if (typeof target[k] !== "number" || target[k] < 0 || target[k] >= opzioni.length) {
      log_("Avviso: indice corretto fuori range in '" + item.getTitle() +
                 "'. Corrette non impostate.");
      valida = false;
      break;
    }
  }

  const scelte = opzioni.map(function (op, i) {
    return item.createChoice(op, valida && target.indexOf(i) !== -1);
  });
  item.setChoices(scelte);
}

function impostaScala_(item, min, max, etichettaMin, etichettaMax) {
  const lo = (typeof min === "number") ? min : 1;
  const hi = (typeof max === "number") ? max : 5;
  item.setBounds(lo, hi);
  if (etichettaMin || etichettaMax) {
    item.setLabels(etichettaMin || "", etichettaMax || "");
  }
}

function impostaGriglia_(item, righe, colonne) {
  if (Array.isArray(righe) && righe.length > 0) item.setRows(righe);
  if (Array.isArray(colonne) && colonne.length > 0) item.setColumns(colonne);
}


// ------------------------------------------------------------
//  Helper: feedback
// ------------------------------------------------------------

function creaFeedback_(fb) {
  if (!fb || !fb.testo) return null;
  const builder = FormApp.createFeedback().setText(fb.testo);
  if (fb.link) builder.addLink(fb.link, fb.etichetta || "Approfondisci");
  return builder.build();
}

// Solo per multipleChoice, checkbox, list (auto-corretti)
function applicaFeedbackScelte_(item, feedback) {
  if (!feedback) return;
  const c = creaFeedback_(feedback.corretto);
  const e = creaFeedback_(feedback.errato);
  if (c) item.setFeedbackForCorrect(c);
  if (e) item.setFeedbackForIncorrect(e);
}

// Per gli altri item: feedback generale, con fallback su corretto/errato
function applicaFeedbackGenerale_(item, feedback) {
  if (!feedback) return;
  const scelto = feedback.generale || feedback.corretto || feedback.errato;
  const fbObj = creaFeedback_(scelto);
  if (!fbObj) return;
  try {
    item.setGeneralFeedback(fbObj);
  } catch (e) {
    log_("Nota: feedback generale non supportato per '" + item.getType() +
               "'. Ignorato.");
  }
}


// ------------------------------------------------------------
//  Helper: media (immagine / video)
// ------------------------------------------------------------

function inserisciImmagine_(form, dato) {
  if (!dato.url) {
    log_("Avviso: immagine senza url. Saltata.");
    return;
  }
  // Molti host (es. Wikimedia) bloccano richieste senza User-Agent.
  const resp = UrlFetchApp.fetch(dato.url, {
    headers: { "User-Agent": "Mozilla/5.0 (compatible; GoogleAppsScript)" },
    muteHttpExceptions: true
  });
  if (resp.getResponseCode() !== 200) {
    log_("Avviso: immagine non scaricata (HTTP " + resp.getResponseCode() +
               "): " + dato.url);
    return;
  }
  const img = form.addImageItem().setImage(resp.getBlob());
  if (dato.titolo) img.setTitle(dato.titolo);
  if (dato.descrizione) img.setHelpText(dato.descrizione);
}

function inserisciVideo_(form, dato) {
  if (!dato.url) {
    log_("Avviso: video senza url. Saltato.");
    return;
  }
  const vid = form.addVideoItem().setVideoUrl(dato.url);
  if (dato.titolo) vid.setTitle(dato.titolo);
  if (dato.descrizione) vid.setHelpText(dato.descrizione);
}