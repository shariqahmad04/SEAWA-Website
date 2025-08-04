const searchInput = document.getElementById('searchInput');
const libraryList = document.getElementById('libraryList');
const items = libraryList.getElementsByTagName('li');

searchInput.addEventListener('input', () => {
  const filter = searchInput.value.toLowerCase();
  for (const item of items) {
    const text = item.textContent.toLowerCase();
    item.style.display = text.includes(filter) ? '' : 'none';
  }
});
