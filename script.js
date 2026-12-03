const PHOTOS = [
  { src: "./img/alaska.jpg", title: "Alaska", alt: "Gletscher zwischen schneebedeckten Bergen fließt in eine ruhige Bucht" },
  { src: "./img/neonstadt.jpg", title: "Neonstadt", alt: "Nächtliche Gasse mit rot leuchtenden Lampions und Neonschildern" },
  { src: "./img/atmosphaere.jpg", title: "Atmosphäre", alt: "Wolkendecke von oben unter tiefblauem Himmel" },
  { src: "./img/blaumeise.jpg", title: "Blaumeise", alt: "Blaumeise sitzt auf einem abgebrochenen Ast" },
  { src: "./img/sturm.jpg", title: "Sturm", alt: "Dunkle Gewitterwolke hängt tief über einer grünen Ebene" },
  { src: "./img/bergsee.jpg", title: "Bergsee", alt: "Stiller See zwischen bewaldeten Bergen unter blauem Himmel" },
  { src: "./img/moorente.jpg", title: "Moorente", alt: "Ente steht im flachen, blau schimmernden Wasser" },
  { src: "./img/meer.jpg", title: "Meer", alt: "Weites dunkelblaues Meer unter hellem Himmel mit Wolken am Horizont" },
  { src: "./img/wintervogel.jpg", title: "Wintervogel", alt: "Kleiner Vogel auf einem verschneiten Ast" },
  { src: "./img/schneeleopard.jpg", title: "Schneeleopard", alt: "Schneeleopard liegt entspannt auf einem Felsen" },
  { src: "./img/reise.jpg", title: "Reise", alt: "Zug fährt über eine geschwungene Brücke durch dichten Wald" },
  { src: "./img/winterwald.jpg", title: "Winterwald", alt: "Abendsonne leuchtet orange durch verschneite Tannenzweige" },
];

const GALLERY = document.getElementById("gallery");
const DIALOG = document.getElementById("photo-dialog");
const DIALOG_IMAGE = document.getElementById("dialog-image");
const DIALOG_TITLE = document.getElementById("dialog-title");
const DIALOG_COUNTER = document.getElementById("dialog-counter");
const DIALOG_CAPTION = document.getElementById("dialog-caption");
const CLOSE_BUTTON = document.getElementById("close-button");
const CLOSING_CLASS = "dialog-closing";

let currentIndex = 0;
let isDialogClosing = false;

/** Startet die Seite und rendert die Galerie. */
function init() {
  renderGallery();
}

/** Rendert alle Fotos als Vorschaubilder in die Galerie. */
function renderGallery() {
  let galleryHtml = "";
  for (let i = 0; i < PHOTOS.length; i++) {
    galleryHtml += getGalleryItemTemplate(i);
  }
  GALLERY.innerHTML = galleryHtml;
}

/**
 * Öffnet die Großansicht mit dem gewählten Foto und setzt den Fokus in den Dialog.
 * @param {number} index - Position des Fotos im PHOTOS-Array.
 */
function openDialog(index) {
  currentIndex = index;
  isDialogClosing = false;
  updateDialogContent();
  DIALOG.showModal();
  CLOSE_BUTTON.focus();
}

/** Startet die Schließ-Animation der Großansicht. */
function closeDialog() {
  if (isDialogClosing || !DIALOG.open) {
    return;
  }
  isDialogClosing = true;
  DIALOG.classList.add(CLOSING_CLASS);
  DIALOG.addEventListener("animationend", finishClosingDialog, { once: true });
}

/** Schließt den Dialog nach der Animation und setzt den Fokus zurück auf das Vorschaubild. */
function finishClosingDialog() {
  DIALOG.classList.remove(CLOSING_CLASS);
  DIALOG.close();
  isDialogClosing = false;
  document.getElementById(`gallery-item-${currentIndex}`).focus();
}

/**
 * Fängt die Esc-Taste ab, damit der Dialog animiert schließt.
 * @param {Event} event - Das cancel-Event des Dialogs.
 */
function handleDialogCancel(event) {
  event.preventDefault();
  closeDialog();
}

/**
 * Schließt den Dialog, wenn direkt auf den Hintergrund geklickt wurde.
 * @param {MouseEvent} event - Das Klick-Event.
 */
function handleBackdropClick(event) {
  const IS_BACKDROP_CLICK = event.target === event.currentTarget;
  if (IS_BACKDROP_CLICK) {
    closeDialog();
  }
}

/**
 * Blättert mit den Pfeiltasten durch die Fotos.
 * @param {KeyboardEvent} event - Das Tastatur-Event.
 */
function handleDialogKeydown(event) {
  if (event.key === "ArrowRight") {
    showNextImage();
  } else if (event.key === "ArrowLeft") {
    showPreviousImage();
  }
}

/** Zeigt das nächste Foto, nach dem letzten wieder das erste. */
function showNextImage() {
  currentIndex = (currentIndex + 1) % PHOTOS.length;
  updateDialogContent();
}

/** Zeigt das vorherige Foto, vor dem ersten wieder das letzte. */
function showPreviousImage() {
  currentIndex = (currentIndex - 1 + PHOTOS.length) % PHOTOS.length;
  updateDialogContent();
}

/** Aktualisiert Bild, Alt-Text, Bildunterschrift, Titel und Zähler in der Großansicht. */
function updateDialogContent() {
  const PHOTO = PHOTOS[currentIndex];
  DIALOG_IMAGE.setAttribute("src", PHOTO.src);
  DIALOG_IMAGE.setAttribute("alt", PHOTO.title);
  DIALOG_CAPTION.innerText = PHOTO.alt;
  DIALOG_TITLE.innerText = PHOTO.title;
  DIALOG_COUNTER.innerText = getCounterText(currentIndex);
}

/**
 * Liefert den Zählertext für die Großansicht.
 * @param {number} index - Position des aktuellen Fotos.
 * @returns {string} Text wie "3 / 12".
 */
function getCounterText(index) {
  return `${index + 1} / ${PHOTOS.length}`;
}
