// remembers which pledges are ticked
const KEY = 'zrak.pledges';
const boxes = document.querySelectorAll('#pledges input');

let saved = [];
try {
  saved = JSON.parse(localStorage.getItem(KEY)) ?? [];
} catch (error) {
  console.error(error);
}

boxes.forEach(box => {
  box.checked = saved.includes(box.value);
  box.addEventListener('change', () => {
    const checked = [...boxes].filter(b => b.checked).map(b => b.value);
    localStorage.setItem(KEY, JSON.stringify(checked));
  });
});
