const viewer = document.querySelector('dialog');
const original = viewer.querySelector('.full-size');
const preview = viewer.querySelector('img');
const caption = viewer.querySelector('#caption');

if (viewer.showModal) {
  for (const link of document.querySelectorAll('.figure')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      original.href = link.href;
      preview.src = link.href;
      caption.textContent = link.querySelector('img').alt;
      viewer.showModal();
    });
  }

  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
