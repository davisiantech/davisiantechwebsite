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

const reservations = document.querySelector('#reservations');

function openReservationsFromLink() {
  if (location.hash === '#reservations') reservations.open = true;
}

window.addEventListener('hashchange', openReservationsFromLink);
openReservationsFromLink();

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
