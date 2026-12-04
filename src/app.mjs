import { courseTotal } from './course.mjs';
const money = new Intl.NumberFormat('en-NG', { style:'currency', currency:'NGN', maximumFractionDigits:0 });
document.querySelector('#calculator').addEventListener('submit', event => {
  event.preventDefault();
  try { document.querySelector('#total').textContent = money.format(courseTotal(Number(document.querySelector('#seats').value),5000)); }
  catch(error) { document.querySelector('#total').textContent = error.message; }
});
document.querySelector('#host').textContent = location.host;
try {
 const response = await fetch('/version.json',{cache:'no-store'});
 if (!response.ok) throw new Error('Metadata unavailable');
 const release = await response.json();
 for (const key of ['commit','build','version']) document.querySelector(`#${key}`).textContent=release[key];
} catch {for(const key of ['commit','build','version']) document.querySelector(`#${key}`).textContent='Metadata unavailable';}
