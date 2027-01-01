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

/* =========================================
   EDUCAMENTE — NIEVE NAVIDEÑA
========================================= */

(() => {
  const container = document.getElementById("snow-container");

  if (!container) return;

  // Respeta las preferencias de accesibilidad.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  // Menos partículas en móviles para optimizar rendimiento.
  const mobile = window.innerWidth <= 600;
  const totalSnowflakes = mobile ? 12 : 28;

  const symbols = ["❄", "✦", "•"];

  for (let i = 0; i < totalSnowflakes; i++) {
    const snow = document.createElement("span");

    snow.className = "snowflake";
    snow.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = Math.random() * 9 + 5;
    const duration = Math.random() * 12 + 12;

    snow.style.left = `${Math.random() * 100}%`;
    snow.style.fontSize = `${size}px`;
    snow.style.animationDuration = `${duration}s`;
    snow.style.animationDelay = `${-Math.random() * duration}s`;

    container.appendChild(snow);
  }
})();
