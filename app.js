/*
  Statische mehrsprachige Wartungsseite.
  Aktivierung und zeitliche Umschaltung erfolgen ausschließlich durch das
  Netzwerk-Team auf Server-, Load-Balancer- oder Deployment-Ebene.
*/
const CONTENT = {
  unavailableUntil: '05.01.2027',
  availableFrom: '05.01.2027',
  dealerUrl: 'https://www.deutz.com/en/parts-service/sales-and-service-network/'
};

const translations = {
  de: { title:'DEUTZ Service Portal – Systemupdate', eyebrow:'SYSTEMUPDATE', heading:'Service Portal vorübergehend nicht verfügbar', availability:u=>`Das DEUTZ Service Portal ist aufgrund eines umfassenden Systemupdates bis ${u} nicht verfügbar.`, support:'Für Service Support und Ersatzteile können Sie sich bitte an Ihren DEUTZ Service Partner vor Ort wenden.', dealer:'DEUTZ Partner vor Ort finden', expected:'Voraussichtlich wieder verfügbar ab', legal:'Impressum', privacy:'Datenschutz' },
  en: { title:'DEUTZ Service Portal – System Update', eyebrow:'SYSTEM UPDATE', heading:'Service Portal temporarily unavailable', availability:u=>`The DEUTZ Service Portal is not available until ${u} due to a system update.`, support:'For service support and spare parts, please contact your local DEUTZ service partner.', dealer:'Find your local DEUTZ partner', expected:'Expected to be available again from', legal:'Legal notice', privacy:'Data protection' },
  fr: { title:'Portail de service DEUTZ – Mise à jour du système', eyebrow:'MISE À JOUR DU SYSTÈME', heading:'Portail de service temporairement indisponible', availability:u=>`Le portail de service DEUTZ n'est pas disponible jusqu'au ${u} en raison d'une mise à jour du système.`, support:"Pour l'assistance technique et les pièces détachées, veuillez contacter votre partenaire de service DEUTZ local.", dealer:'Trouver votre partenaire DEUTZ local', expected:'Disponibilité prévue à partir du', legal:'Mentions légales', privacy:'Protection des données' },
  es: { title:'Portal de servicio DEUTZ – Actualización del sistema', eyebrow:'ACTUALIZACIÓN DEL SISTEMA', heading:'Portal de servicio temporalmente no disponible', availability:u=>`El portal de servicio DEUTZ no estará disponible hasta el ${u} debido a una actualización del sistema.`, support:'Para soporte de servicio y repuestos, por favor contacta a tu servicio oficial DEUTZ local.', dealer:'Encontrar el servicio oficial DEUTZ local', expected:'Disponibilidad prevista a partir del', legal:'Aviso legal', privacy:'Protección de datos' },
  it: { title:'Portale di Servizio DEUTZ – Aggiornamento del sistema', eyebrow:'AGGIORNAMENTO DEL SISTEMA', heading:'Portale di Servizio temporaneamente non disponibile', availability:u=>`Il Portale di Servizio DEUTZ non sarà disponibile fino al ${u} a causa di un importante aggiornamento del sistema.`, support:'Per assistenza e ricambi, vi invitiamo a rivolgervi al vostro partner di assistenza DEUTZ di zona.', dealer:'Trova il partner DEUTZ di zona', expected:'Disponibilità prevista a partire dal', legal:'Note legali', privacy:'Protezione dei dati' }
};

function selectInitialLanguage(){
  const requested = new URLSearchParams(location.search).get('lang')?.toLowerCase();
  if (requested && translations[requested]) return requested;
  try {
    const stored = localStorage.getItem('deutz-language');
    if (stored && translations[stored]) return stored;
  } catch (_) {}
  const browser = (navigator.language || 'de').slice(0, 2).toLowerCase();
  return translations[browser] ? browser : 'de';
}

function setLanguage(lang, updateUrl = true){
  const t = translations[lang] || translations.de;
  document.documentElement.lang = lang;
  document.title = t.title;

  const values = {
    eyebrow: t.eyebrow,
    'page-title': t.heading,
    availability: t.availability(CONTENT.unavailableUntil),
    support: t.support,
    'dealer-text': t.dealer,
    'expected-label': t.expected,
    'expected-date': CONTENT.availableFrom,
    'legal-link': t.legal,
    'privacy-link': t.privacy
  };

  Object.entries(values).forEach(([id, value]) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  });

  const dealer = document.getElementById('dealer-link');
  if (dealer) dealer.href = CONTENT.dealerUrl;

  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });

  try { localStorage.setItem('deutz-language', lang); } catch (_) {}

  if (updateUrl) {
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    history.replaceState({}, '', url);
  }
}

document.querySelectorAll('[data-lang]').forEach(button => {
  button.addEventListener('click', () => setLanguage(button.dataset.lang));
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
setLanguage(selectInitialLanguage(), false);
