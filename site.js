const dug=document.querySelector('.menudug'),menu=document.querySelector('.menu');
dug.addEventListener('click',()=>{dug.setAttribute('aria-expanded',menu.classList.toggle('acik'))});
menu.addEventListener('click',e=>{if(e.target.closest('a')){menu.classList.remove('acik');dug.setAttribute('aria-expanded','false')}});
// Önizleme: form hiçbir yere veri göndermez.
document.querySelectorAll('.randevu').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.bildir').textContent='Bu bir tasarım önizlemesi, bilgileriniz gönderilmedi. Randevu için 0212 908 23 32’yi arayın.'}));
const suz=document.querySelectorAll('.suz button');
suz.forEach(b=>b.addEventListener('click',()=>{suz.forEach(x=>x.setAttribute('aria-pressed',x===b));document.querySelectorAll('.hekim').forEach(h=>h.hidden=b.dataset.b&&h.dataset.b!==b.dataset.b)}));
