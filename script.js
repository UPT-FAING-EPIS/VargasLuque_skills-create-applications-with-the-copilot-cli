document.getElementById('calc').addEventListener('click', async () => {
  const a = document.getElementById('a').value;
  const b = document.getElementById('b').value;
  const op = document.getElementById('op').value;
  const resEl = document.getElementById('result');
  try {
    const q = new URLSearchParams({ op, a, b });
    const resp = await fetch('/api/calc?' + q.toString());
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || 'Error');
    resEl.textContent = data.result;
  } catch (err) {
    resEl.textContent = 'Error: ' + err.message;
  }
});
