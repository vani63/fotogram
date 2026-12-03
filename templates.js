const THUMBNAIL_SIZE = 150;

/**
 * Liefert das HTML für ein Vorschaubild der Galerie.
 * @param {number} index - Position des Fotos im PHOTOS-Array.
 * @returns {string} HTML eines Listeneintrags mit Bild-Button.
 */
function getGalleryItemTemplate(index) {
  const PHOTO = PHOTOS[index];
  return `
    <li>
      <button id="gallery-item-${index}" class="gallery-item" onclick="openDialog(${index})" aria-haspopup="dialog" aria-label="Foto ${PHOTO.title} groß anzeigen">
        <img class="gallery-image" src="${PHOTO.src}" alt="${PHOTO.alt}" width="${THUMBNAIL_SIZE}" height="${THUMBNAIL_SIZE}" loading="lazy" draggable="false">
      </button>
    </li>
  `;
}
