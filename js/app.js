const services = [
  {name:'Netflix',category:'streaming',label:'Streaming',icon:'N',description:'Entretenimiento en series y películas.'},
  {name:'Prime Video',category:'streaming',label:'Streaming',icon:'▶',description:'Películas, series y producciones.'},
  {name:'HBO Max',category:'streaming',label:'Streaming',icon:'M',description:'Series, películas y contenido premium.'},
  {name:'Disney+',category:'streaming',label:'Streaming',icon:'✦',description:'Historias, películas y contenido familiar.'},
  {name:'YouTube Premium',category:'streaming',label:'Streaming',icon:'▷',description:'Consulta las opciones de suscripción.'},
  {name:'Crunchyroll',category:'streaming',label:'Streaming',icon:'◉',description:'Anime y entretenimiento japonés.'},
  {name:'Paramount+',category:'streaming',label:'Streaming',icon:'P',description:'Películas y series para disfrutar.'},
  {name:'Apple TV+',category:'streaming',label:'Streaming',icon:'',description:'Producciones y series originales.'},
  {name:'Spotify',category:'musica',label:'Música',icon:'♫',description:'Música, playlists y podcasts.'},
  {name:'Deezer',category:'musica',label:'Música',icon:'♪',description:'Música y listas para cada momento.'},
  {name:'Canva',category:'productividad',label:'Productividad',icon:'C',description:'Herramientas de diseño y creatividad.'},
  {name:'Microsoft 365',category:'productividad',label:'Productividad',icon:'▦',description:'Aplicaciones para trabajar y estudiar.'},
  {name:'Duolingo',category:'productividad',label:'Productividad',icon:'文',description:'Herramientas para aprender idiomas.'},
  {name:'Antivirus',category:'software',label:'Software',icon:'⌑',description:'Consulta opciones de protección digital.'},
  {name:'Windows',category:'software',label:'Software',icon:'⊞',description:'Consulta opciones de licenciamiento.'},
  {name:'VPN',category:'software',label:'Software',icon:'◇',description:'Consulta soluciones de privacidad y conexión.'},
  {name:'DGO',category:'streaming',label:'Streaming',icon:'D',description:'Televisión en vivo y entretenimiento.'},
  {name:'ViX',category:'streaming',label:'Streaming',icon:'V',description:'Películas, series y contenido en español.'},
  {name:'Viki Rakuten',category:'streaming',label:'Streaming',icon:'V',description:'Series y películas asiáticas con subtítulos.'},
  {name:'CapCut',category:'productividad',label:'Productividad',icon:'C',description:'Edición de video y herramientas creativas.'},
  {name:'ChatGPT',category:'productividad',label:'Productividad',icon:'AI',description:'Asistente de inteligencia artificial.'},
  {name:'Claude',category:'productividad',label:'Productividad',icon:'AI',description:'Asistente de inteligencia artificial para escritura y análisis.'},
  {name:'Turnitin',category:'productividad',label:'Productividad',icon:'T',description:'Herramientas de revisión de similitud académica.'},
];

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const filters = document.getElementById('filters');
let activeFilter = 'todos';

function renderServices() {
  const term = searchInput.value.trim().toLocaleLowerCase('es');
  const filtered = services.filter(service => {
    const matchesFilter = activeFilter === 'todos' || service.category === activeFilter;
    const matchesSearch = `${service.name} ${service.description} ${service.label}`.toLocaleLowerCase('es').includes(term);
    return matchesFilter && matchesSearch;
  });

  if (!filtered.length) {
    productGrid.innerHTML = '<div class="empty-state">No encontramos resultados. Prueba con otro nombre o categoría.</div>';
    return;
  }

  productGrid.innerHTML = filtered.map(service => {
    const message = encodeURIComponent(`Hola Edwars Streaming, deseo consultar disponibilidad y condiciones de ${service.name}.`);
    return `
      <article class="product-card">
        <div class="product-top"><span class="product-icon">${service.icon}</span><span class="category-label">${service.label}</span></div>
        <h3>${service.name}</h3>
        <p>${service.description}</p>
        <a class="product-link" href="https://wa.me/51953815682?text=${message}" target="_blank" rel="noopener">Consultar disponibilidad <span>↗</span></a>
      </article>`;
  }).join('');
}

filters.addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  filters.querySelectorAll('.filter-chip').forEach(chip => chip.classList.toggle('active', chip === button));
  renderServices();
});
searchInput.addEventListener('input', renderServices);

document.getElementById('year').textContent = new Date().getFullYear();
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!expanded));
  mainNav.classList.toggle('open', !expanded);
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
renderServices();
