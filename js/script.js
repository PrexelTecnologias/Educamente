const TEL = "5215659681866";

function waLink(msg){
  return `https://wa.me/${TEL}?text=${encodeURIComponent(msg)}`;
}

function pedirInfo(modalidad){
  const msg = `Hola Fatima, me interesa información sobre las clases de regularización, modalidad ${modalidad}.`;
  window.open(waLink(msg), '_blank');
}

document.getElementById('cta-general').href = waLink("Hola Fatima, me gustaría más información sobre las clases de regularización.");
document.getElementById('float-wa').href = waLink("Hola Fatima, tengo una duda sobre las clases de regularización.");

const head = document.getElementById('head');
addEventListener('scroll', () => head.classList.toggle('scrolled', scrollY > 10));

const menuBtn = document.getElementById('menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
