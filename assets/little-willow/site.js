'use strict';

// Add the campground’s public CampLife booking URL when it is available.
const campLifeBookingUrl = '';
const bookingLink = document.querySelector('[data-camplife]');

if (campLifeBookingUrl && bookingLink) {
  bookingLink.href = campLifeBookingUrl;
  bookingLink.hidden = false;
  document.querySelector('[data-booking-status]').textContent =
    'Check availability and book through CampLife.';
}
