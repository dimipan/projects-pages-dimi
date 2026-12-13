// Page behaviour: figure lightbox and BibTeX copy.
document.addEventListener('DOMContentLoaded', () => {
  const box = document.createElement('div'); box.className = 'lightbox';
  const img = document.createElement('img'); img.alt = ''; box.appendChild(img); document.body.appendChild(box);
  document.querySelectorAll('.gallery img, .figure-block img.zoom').forEach(i => i.addEventListener('click', () => {
    img.src = i.src; img.alt = i.alt; box.style.display = 'flex';
  }));
  box.addEventListener('click', () => { box.style.display = 'none'; });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') box.style.display = 'none'; });
  const btn = document.querySelector('.copy-bibtex-btn');
  if (btn) btn.addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('bibtex-code').textContent).then(() => {
      btn.querySelector('.copy-text').textContent = 'Copied'; setTimeout(() => btn.querySelector('.copy-text').textContent = 'Copy', 1800);
    });
  });
});
