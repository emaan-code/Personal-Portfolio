const yearElement = document.querySelector('#current-year');
if (yearElement) {
    yearElement.textcntext = new Date().getFullYear();
}
const copyBtn = document.querySelector('#copy-email');
if (copyBtn) {
  copyBtn.addEventListener('click', function() {
    navigator.clipboard.writeText('emaan.waheed@email.com');
    copyBtn.textContent = 'Copied!';
  });
}
const backToTopBtn = document.querySelector('#back-to-top');
if (backToTopBtn) {
  backToTopBtn.addEventListener('click', function() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}