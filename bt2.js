document.getElementById('editBtn').addEventListener('click', function () {
  const box = document.getElementById('contentBox');
  const editableTags = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SPAN', 'DIV', 'LI'];
  const nodes = box.querySelectorAll('*');

  nodes.forEach(node => {
    if (editableTags.includes(node.tagName)) {
      const oldText = node.textContent.trim();
      if (oldText.length > 0 && !oldText.includes('(đã sửa)')) {
        node.textContent = `${oldText} (đã sửa)`;
      }
    }
  });
});

document.getElementById('searchApply').addEventListener('click', function () {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const items = document.querySelectorAll('#contentBox p');

  items.forEach(p => {
    const text = p.textContent.toLowerCase();
    p.style.outline = text.includes(q) && q ? '2px solid #0d6efd' : 'none';
  });
});
