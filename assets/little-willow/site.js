'use strict';

// Add the campground's public CampLife booking URL once the account is ready.
const campLifeBookingUrl = '';

if (campLifeBookingUrl) {
  const bookingLink = document.querySelector('[data-camplife]');
  bookingLink.href = campLifeBookingUrl;
  bookingLink.hidden = false;
  document.querySelector('[data-booking-status]').textContent =
    'Check availability and book through CampLife.';
}

const tour = document.querySelector('.tour');
const tourPanel = tour.querySelector('.tour-panel');
const tourLink = tour.querySelector('.photo-link');
const tourImage = tourLink.querySelector('img');
const tourCaption = tour.querySelector('figcaption');
const tourControls = tour.querySelectorAll('[data-photo-caption]');

for (const control of tourControls) {
  control.addEventListener('click', () => {
    if (control.getAttribute('aria-pressed') === 'true') return;

    const source = control.querySelector('img').src;
    tourLink.href = source;
    tourImage.src = source;
    tourImage.alt = control.dataset.photoAlt;
    tourCaption.textContent = control.dataset.photoCaption;

    tour.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
    control.setAttribute('aria-pressed', 'true');
  });
}

tourPanel.hidden = false;

const photoDialog = document.querySelector('.photo-dialog');

if (typeof photoDialog.showModal === 'function') {
  const enlargedPhoto = photoDialog.querySelector('img');
  const caption = photoDialog.querySelector('figcaption');

  for (const link of document.querySelectorAll('.photo-link')) {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      enlargedPhoto.src = link.href;
      enlargedPhoto.alt = link.querySelector('img').alt;
      caption.textContent = link.nextElementSibling.textContent;
      photoDialog.showModal();
    });
  }
}
