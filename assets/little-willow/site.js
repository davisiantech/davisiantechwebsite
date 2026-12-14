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

const gallery = document.querySelector('#gallery');
const photo = gallery.querySelector('img');
const photos = [];
for (const link of document.querySelectorAll('#photos [data-gallery]')) {
  photos[Number(link.dataset.gallery)] = link.querySelector('img');
}
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  const selected = photos[currentPhoto];
  photo.src = selected.src;
  photo.alt = selected.alt;
  gallery.querySelector('#counter').textContent = `${currentPhoto + 1} of ${photos.length}`;
  gallery.querySelector('#caption').textContent = selected.alt;
}

if (gallery.showModal) {
  document.querySelectorAll('[data-gallery]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(Number(link.dataset.gallery));
      gallery.showModal();
    });
  });
  gallery.querySelector('#close').onclick = () => gallery.close();
  gallery.querySelector('#previous').onclick = () => showPhoto(currentPhoto - 1);
  gallery.querySelector('#next').onclick = () => showPhoto(currentPhoto + 1);
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
    if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  });
  gallery.addEventListener('click', event => {
    if (event.target === gallery) gallery.close();
  });
}
