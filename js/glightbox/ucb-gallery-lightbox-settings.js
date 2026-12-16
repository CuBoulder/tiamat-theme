/**
 * @file
 * Opens GLightbox
 * Override for managing focus and alt text --
 * One button passes all alt text to GLightbox. Focus coded to move to 'Close ' because the library leaves both behind
 */

// Link that opened the default lightbox, so focus can return to it on close
var ucbGlightboxOpener = null;

// Moves focus to the lightbox Close button once it renders, also can hit ESC to close, arrow keys to navigate, and tab to ping around

function ucbFocusGlightboxClose() {
  var modal = document.getElementById('glightbox-body');
  if (modal) {
    modal.setAttribute('aria-modal', 'true'); // aria-modal tells screen readers to ignore the page behind the lightbox
    modal.setAttribute('aria-label', 'Image gallery'); // announces the modal to screen readers
  }
  var close = document.querySelector('#glightbox-body .gclose');
  if (close) {
    window.requestAnimationFrame(function () {
      close.classList.add('focused');
      close.focus();
    });
  }
}

// Records which .glightbox link was clicked. Capture phase runs before
// GLightbox's own click handler opens the lightbox.
document.addEventListener('click', function (event) {
  var trigger = event.target.closest('.glightbox');
  if (trigger) {
    ucbGlightboxOpener = trigger;
  }
}, true);

// Default
GLightbox({ // eslint-disable-line
  onOpen: ucbFocusGlightboxClose,
  onClose: function () {
    if (ucbGlightboxOpener) {
      ucbGlightboxOpener.focus();
      ucbGlightboxOpener = null;
    }
  },
});

// Image gallery blocks/paragraphs: each button gets its own lightbox built from the thumbnails in its gallery
document.querySelectorAll('.ucb-image-gallery__fullscreen').forEach(function (button) {
  // One slide per thumbnail, incl. alt text and caption
  var images = button.closest('.ucb-image-gallery').querySelectorAll('.gallery-item img');
  var elements = Array.prototype.map.call(images, function (img) {
    var slide = {
      href: img.getAttribute('data-full-src') || img.getAttribute('src'),
      type: 'image',
      alt: img.getAttribute('alt') || '',
    };
    var description = img.getAttribute('data-description');
    if (description) {
      slide.description = description;
    }
    return slide;
  });

  // Focus moves into the lightbox on open and back to the button on close
  var galleryLightbox = GLightbox({ // eslint-disable-line
    elements: elements,
    onOpen: ucbFocusGlightboxClose,
    onClose: function () {
      button.focus();
    },
  });

  // Opens the gallery at first image on btn click
  button.addEventListener('click', function () {
    galleryLightbox.open();
  });
});
