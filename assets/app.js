/* ===== CellR UP! — logique partagée (multi-pages) ===== */

// ---------- Données ----------
const PRODUCTS = [
  { id: "cire-sechage-express", name: "Cire Séchage Express", price: 10.9, tag: "Best-seller", img: "assets/products/cire-sechage-express.jpg", desc: "Séchage rapide, brillance miroir et effet déperlant en un seul geste." },
  { id: "nettoyant-miroir-a-sec", name: "Nettoyant Miroir à Sec", price: 10.9, tag: null, img: "assets/products/nettoyant-miroir-a-sec.jpg", desc: "Nettoie vitres et surfaces sans eau, sans traces, finition impeccable." },
  { id: "cire-ceramique-hybrid", name: "Cire Céramique Hybrid", price: 11.9, tag: "Premium", img: "assets/products/cire-ceramique-hybrid.jpg", desc: "Protection céramique longue durée : éclat profond et bouclier anti-saletés." },
  { id: "renovateur-plastique", name: "Rénovateur Plastique", price: 11.9, tag: null, img: "assets/products/renovateur-plastique.jpg", desc: "Redonne vie aux plastiques intérieurs et extérieurs, effet neuf durable." },
  { id: "cire-finition-express", name: "Cire De Finition Express", price: 10.9, tag: null, img: "assets/products/cire-finition-express.jpg", desc: "La touche finale : ravive la couleur et scelle la brillance après lavage." },
  { id: "mousse-active", name: "Mousse Active", price: 10.9, tag: "Nouveau", img: "assets/products/mousse-active.jpg", desc: "Prélavage moussant qui décolle la saleté en douceur avant le lavage." },
  { id: "nettoyant-tissus-moquettes", name: "Nettoyant Tissus & Moquettes", price: 9.9, tag: null, img: "assets/products/nettoyant-tissus-moquettes.jpg", desc: "Élimine taches et odeurs sur sièges, tapis et moquettes." },
  { id: "nettoyant-tableau-de-bord", name: "Nettoyant Tableau de Bord 0% Silicone", price: 9.9, tag: null, img: "assets/products/nettoyant-tableau-de-bord.jpg", desc: "Nettoie et ravive les plastiques intérieurs, finition mate sans silicone." },
  { id: "nettoyant-moteur", name: "Nettoyant Moteur", price: 10.9, tag: null, img: "assets/products/nettoyant-moteur.jpg", desc: "Dégraisse et nettoie le compartiment moteur en profondeur." },
  { id: "nettoyant-cuir", name: "Nettoyant Cuir", price: 9.9, tag: null, img: "assets/products/nettoyant-cuir.jpg", desc: "Nettoie en douceur cuirs et simili sans les agresser." },
  { id: "hydratant-cuir", name: "Hydratant Cuir", price: 14.9, tag: null, img: "assets/products/hydratant-cuir.jpg", desc: "Nourrit et protège le cuir pour éviter craquelures et dessèchement." },
  { id: "demoustiquant", name: "Démoustiquant", price: 9.9, tag: null, img: "assets/products/demoustiquant.jpg", desc: "Élimine facilement moustiques et résidus d'insectes sur la carrosserie." },
  { id: "decontaminant-ferreux", name: "Décontaminant Ferreux", price: 14.9, tag: "Pro", img: "assets/products/decontaminant-ferreux.jpg", desc: "Dissout les particules métalliques incrustées dans le vernis." },
];
const FEATURED = ["cire-sechage-express", "cire-ceramique-hybrid", "mousse-active"];

const REVIEWS = [
  { name: "Thomas L.", text: "Produits au top, ma voiture brille comme jamais. La cire séchage express est bluffante !", initial: "T" },
  { name: "Sabrina M.", text: "Atelier sérieux et passionné. Detailing nickel sur ma Golf, je recommande à 100%.", initial: "S" },
  { name: "Kevin D.", text: "Le rénovateur plastique fait des miracles sur mon tableau de bord. Effet neuf garanti.", initial: "K" },
  { name: "Julie R.", text: "Livraison rapide, packaging soigné. La céramique hybrid tient super longtemps.", initial: "J" },
  { name: "Mehdi B.", text: "Rapport qualité/prix imbattable. On sent la qualité pro d'un vrai detailer.", initial: "M" },
  { name: "Anaïs P.", text: "Le nettoyant miroir à sec, plus aucune trace sur mes vitres. Adopté définitivement !", initial: "A" },
];

const STICKER_COLORS = [
  { name: "Noir", hex: "#111111" }, { name: "Or", hex: "#f5b400" }, { name: "Orange", hex: "#f06a18" },
  { name: "Gris", hex: "#9aa0a6" }, { name: "Blanc", hex: "#ffffff" }, { name: "Rouge", hex: "#e0271f" },
  { name: "Vert", hex: "#34c724" }, { name: "Bleu", hex: "#1d4ed8" }, { name: "Jaune", hex: "#f4e400" }, { name: "Turquoise", hex: "#16c79a" },
];
const STICKER_FONTS = [
  { n: 1, family: "'Oswald', sans-serif" }, { n: 2, family: "'Bebas Neue', sans-serif" }, { n: 3, family: "'Anton', sans-serif" },
  { n: 4, family: "'Righteous', sans-serif" }, { n: 5, family: "'Bungee', sans-serif" }, { n: 6, family: "'Permanent Marker', cursive" },
  { n: 7, family: "'Pacifico', cursive" }, { n: 8, family: "'Dancing Script', cursive" }, { n: 9, family: "'Satisfy', cursive" }, { n: 10, family: "'Caveat', cursive" },
];
const STICKER_SIZES = { S: { label: "Petit — 10 cm", price: 3.9 }, M: { label: "Moyen — 15 cm", price: 4.9 }, L: { label: "Grand — 20 cm", price: 6.9 } };

const IG_IMAGES = [
  "assets/realisations/covering-370z-rose.jpg",
  "assets/realisations/covering-bmw-holo.jpg",
  "assets/realisations/covering-clio-rs.jpg",
  "assets/realisations/covering-civic-bleu.jpg",
  "assets/realisations/covering-gt86-orange.jpg",
  "assets/realisations/echappement-lignes.jpg",
];

// ---------- Config commande / paiement ----------
const CHECKOUT = {
  merchantName: "CellR UP!",
  merchantEmail: "contact.devynt@gmail.com", // e-mail qui reçoit les commandes (commerçant)
  siteUrl: "", // URL publique du site une fois en ligne (ex. https://cellrup.fr) — laisse vide pour utiliser l'URL actuelle
  freeShippingFrom: 49, // livraison offerte à partir de ce montant (€)
  shippingFee: 4.9,
  // ---- EmailJS : passez "enabled" à true et remplissez les 3 clés (voir README) ----
  emailjs: {
    enabled: true,
    publicKey: "zpdFNtuz-ne4Y0MXY",
    serviceId: "service_9k9f90e",
    templateIdMerchant: "template_h6ws0nh", // e-mail « nouvelle commande » → commerçant
    templateIdClient: "template_yw59bzp",  // e-mail « confirmation » → client (créez le 2e template EmailJS, puis collez l'ID ici)
  },
};

const ADMIN = {
  password: "cellr26", // mot de passe espace admin (à changer en production)
};

const ORDER_STATUSES = [
  { id: "received", label: "Commande reçue" },
  {
    id: "preparing", label: "En cours de préparation",
    emailTitle: "Préparation en cours",
    emailSubject: (n) => `Commande #${n} en préparation — CellR UP!`,
    emailText: (name) => `Bonne nouvelle ${name} ! Votre commande est en cours de préparation. Nous préparons votre colis avec soin et vous tiendrons informé(e) de la suite.`,
  },
  {
    id: "shipped", label: "Expédiée",
    emailTitle: "Commande expédiée",
    emailSubject: (n) => `Commande #${n} expédiée — CellR UP!`,
    emailText: (name) => `Votre commande a quitté notre atelier, ${name}. Elle est en route vers vous ! Vous recevrez bientôt votre colis.`,
  },
  {
    id: "in_delivery", label: "En cours de livraison",
    emailTitle: "En cours de livraison",
    emailSubject: (n) => `Commande #${n} en cours de livraison — CellR UP!`,
    emailText: (name) => `Votre colis est en cours de livraison, ${name}. Il devrait arriver chez vous très prochainement. Pensez à vérifier votre boîte aux lettres !`,
  },
  {
    id: "delivered", label: "Livrée",
    emailTitle: "Commande livrée",
    emailSubject: (n) => `Commande #${n} livrée — CellR UP!`,
    emailText: (name) => `Votre commande a été livrée, ${name}. Merci pour votre confiance ! N'hésitez pas à nous taguer sur Instagram @cellr.automobile pour partager le résultat.`,
  },
];

const statusById = (id) => ORDER_STATUSES.find((s) => s.id === id) || ORDER_STATUSES[0];

const euro = (n) => n.toFixed(2).replace(".", ",") + " €";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const PAGE = document.body.dataset.page || "home";

// ---------- SVG sprite ----------
const SPRITE = `
<svg width="0" height="0" style="position:absolute" aria-hidden="true">
  <symbol id="ig-glyph" viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Z"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.4" fill="currentColor"/></symbol>
  <symbol id="ic-covering" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 12 10 5 10-5"/><path d="m2 17 10 5 10-5"/></symbol>
  <symbol id="ic-tint" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 18 21 4"/><path d="M3 11h7"/></symbol>
  <symbol id="ic-exhaust" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9h12a3 3 0 0 1 3 3v0a3 3 0 0 0 3 3"/><circle cx="6.5" cy="14.5" r="2"/><circle cx="12.5" cy="16.5" r="2"/><path d="M3 5h4"/></symbol>
  <symbol id="ic-shine" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5L19 9.9l-5.1 1.9L12 17l-1.9-5.2L5 9.9 10.1 8 12 3Z"/><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14Z"/></symbol>
  <symbol id="ic-flag" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V4"/><path d="M4 4h14l-2.5 4L18 12H4"/></symbol>
  <symbol id="ic-shield" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 4 5v6c0 5 3.4 8 8 9 4.6-1 8-4 8-9V5l-8-3Z"/><path d="m9 12 2 2 4-4"/></symbol>
  <symbol id="ic-truck" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h12v11H2z"/><path d="M14 8h4l4 4v4h-8z"/><circle cx="6.5" cy="18.5" r="1.8"/><circle cx="17.5" cy="18.5" r="1.8"/></symbol>
  <symbol id="ic-lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></symbol>
  <symbol id="ic-spray" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 8h6a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2Z"/><path d="M9 8V5h4V3"/><path d="M17 6h2M17 9h3M18 12h2"/></symbol>
  <symbol id="ic-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="10" r="2.6"/></symbol>
  <symbol id="ic-mail" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></symbol>
  <symbol id="ic-gift" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S10.5 3 8 4.5 9 8 12 8Zm0 0s1.5-5 4-3.5S15 8 12 8Z"/></symbol>
</svg>`;

// ---------- Header / Footer ----------
const NAV = [
  { href: "index.html", label: "Accueil", page: "home" },
  { href: "atelier.html", label: "Atelier", page: "atelier" },
  { href: "boutique.html", label: "Boutique", page: "boutique" },
  { href: "stickers.html", label: "Stickers", page: "stickers" },
  { href: "carte-cadeau.html", label: "Carte cadeau", page: "carte-cadeau" },
  { href: "contact.html", label: "Contact", page: "contact" },
];
function headerHTML() {
  const links = NAV.map((n) => `<a href="${n.href}"${n.page === PAGE ? ' class="is-active"' : ""}>${n.label}</a>`).join("");
  return `
  <div class="topbar"><span>Livraison offerte dès 49€ &nbsp;·&nbsp; Atelier custom dans la Drôme <strong>26</strong> &nbsp;·&nbsp; Covering · Teintage · Échappement · Detailing</span></div>
  <header class="header" id="header">
    <div class="container nav">
      <a href="index.html" class="brand" aria-label="CellR UP! accueil">
        <img src="assets/brand/logo.png" alt="Logo CellR UP!" class="brand__logo" />
        <span class="brand__name">CellR <span class="brand__up">UP!</span></span>
      </a>
      <nav class="nav__links" id="navLinks">${links}</nav>
      <div class="nav__actions">
        <button class="btn btn--ghost btn--cart" id="cartOpen">Panier <span class="cart-count" id="cartCount">0</span></button>
        <button class="nav__toggle" id="navToggle" aria-label="Ouvrir le menu"><span></span><span></span><span></span></button>
      </div>
    </div>
  </header>`;
}
function footerHTML() {
  return `
  <footer class="footer">
    <div class="container footer__grid">
      <div class="footer__brand">
        <img src="assets/brand/logo.png" alt="Logo CellR UP!" />
        <p class="footer__name">CellR <span>UP!</span></p>
        <p class="footer__tag">Un upgrade de votre véhicule.</p>
      </div>
      <div class="footer__col">
        <h4>Atelier</h4>
        <a href="atelier.html">Covering</a><a href="atelier.html">Vitres teintées</a>
        <a href="atelier.html">Ligne d'échappement</a><a href="atelier.html">Detailing &amp; céramique</a>
      </div>
      <div class="footer__col">
        <h4>Boutique</h4>
        <a href="boutique.html">Produits</a><a href="stickers.html">Stickers Instagram</a>
        <a href="carte-cadeau.html">Carte cadeau</a>
      </div>
      <div class="footer__col">
        <h4>Contact</h4>
        <a href="https://www.instagram.com/cellr.automobile/" target="_blank" rel="noopener"><svg class="footer__glyph"><use href="#ig-glyph"></use></svg> @cellr.automobile</a>
        <a href="mailto:contact@cellr-automobile.fr"><svg class="footer__glyph"><use href="#ic-mail"></use></svg> contact@cellr-automobile.fr</a>
        <p class="footer__loc"><svg class="footer__glyph"><use href="#ic-pin"></use></svg> Drôme (26), France</p>
      </div>
    </div>
    <nav class="footer__legal container" aria-label="Informations légales">
      <a href="politique-confidentialite.html">Politique de confidentialité</a><span aria-hidden="true">·</span>
      <a href="conditions-generales-vente.html">Conditions générales de vente</a><span aria-hidden="true">·</span>
      <a href="politique-remboursement.html">Politique de remboursement</a><span aria-hidden="true">·</span>
      <a href="conditions-utilisation.html">Conditions d'utilisation</a><span aria-hidden="true">·</span>
      <a href="politique-expedition.html">Politique d'expédition</a><span aria-hidden="true">·</span>
      <a href="coordonnees.html">Coordonnées</a><span aria-hidden="true">·</span>
      <a href="mentions-legales.html">Mentions légales</a>
    </nav>
    <div class="footer__bottom container">
      <p>© <span id="year"></span> CellR UP! — Tous droits réservés.</p>
      <p class="footer__pay">Paiement sécurisé · Visa · Mastercard · PayPal</p>
    </div>
  </footer>`;
}
const CART_HTML = `
  <div class="cart-overlay" id="cartOverlay"></div>
  <aside class="cart" id="cart" aria-label="Panier">
    <div class="cart__head"><h3>Votre panier</h3><button class="cart__close" id="cartClose" aria-label="Fermer">✕</button></div>
    <div class="cart__items" id="cartItems"></div>
    <div class="cart__foot">
      <div class="cart__total"><span>Total</span><strong id="cartTotal">0,00 €</strong></div>
      <a href="commande.html" class="btn btn--primary btn--block" id="cartCheckout">Commander</a>
      <p class="cart__note">Livraison offerte dès 49€ · Paiement 100% sécurisé</p>
    </div>
  </aside>
  <div class="toast" id="toast"></div>`;

// ---------- Injection ----------
document.body.insertAdjacentHTML("afterbegin", SPRITE);
const headerMount = document.getElementById("site-header");
if (headerMount) headerMount.innerHTML = headerHTML();
const footerMount = document.getElementById("site-footer");
if (footerMount) footerMount.innerHTML = footerHTML();
document.body.insertAdjacentHTML("beforeend", CART_HTML);

// ---------- Panier (localStorage) ----------
const CART_KEY = "cellr_cart";
const ORDER_KEY = "cellr_last_order";
const ORDERS_KEY = "cellr_orders";
const ADMIN_SESSION = "cellr_admin_session";
let cart = [];
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { cart = []; }
const saveCart = () => localStorage.setItem(CART_KEY, JSON.stringify(cart));

const cartEl = document.getElementById("cart");
const cartOverlay = document.getElementById("cartOverlay");
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");

const openCart = () => { cartEl.classList.add("open"); cartOverlay.classList.add("open"); };
const closeCart = () => { cartEl.classList.remove("open"); cartOverlay.classList.remove("open"); };

function addLine(item) {
  const line = cart.find((c) => c.id === item.id);
  if (line) line.qty++; else cart.push({ ...item, qty: 1 });
  saveCart(); renderCart(); showToast(`${item.name} ajouté au panier`); openCart();
}
function addProduct(id) { const p = PRODUCTS.find((x) => x.id === id); if (p) addLine({ id: p.id, name: p.name, price: p.price, img: p.img }); }
function changeQty(id, d) { const l = cart.find((c) => c.id === id); if (!l) return; l.qty += d; if (l.qty <= 0) cart = cart.filter((c) => c.id !== id); saveCart(); renderCart(); }
function removeFromCart(id) { cart = cart.filter((c) => c.id !== id); saveCart(); renderCart(); }

function renderCart() {
  const count = cart.reduce((s, c) => s + c.qty, 0);
  const total = cart.reduce((s, c) => s + c.qty * c.price, 0);
  if (cartCountEl) cartCountEl.textContent = count;
  if (cartTotalEl) cartTotalEl.textContent = euro(total);
  if (!cartItemsEl) return;
  if (!cart.length) { cartItemsEl.innerHTML = `<p class="cart__empty">Votre panier est vide.<br>Découvrez nos produits 👇</p>`; return; }
  cartItemsEl.innerHTML = cart.map((c) => `
    <div class="cart-item">
      <img src="${esc(c.img)}" alt="${esc(c.name)}" />
      <div class="cart-item__info">
        <div class="cart-item__name">${esc(c.name)}</div>
        <div class="cart-item__price">${euro(c.price)}</div>
        <div class="cart-item__qty">
          <button data-act="dec" data-id="${esc(c.id)}">−</button><span>${c.qty}</span><button data-act="inc" data-id="${esc(c.id)}">+</button>
        </div>
      </div>
      <button class="cart-item__remove" data-act="rm" data-id="${esc(c.id)}" aria-label="Retirer">🗑</button>
    </div>`).join("");
}

// ---------- Toast ----------
let toastTimer; const toastEl = document.getElementById("toast");
function showToast(msg) { toastEl.textContent = msg; toastEl.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200); }

// ---------- Events globaux ----------
document.addEventListener("click", (e) => {
  const add = e.target.closest(".product__add"); if (add) addProduct(add.dataset.id);
  const act = e.target.closest("[data-act]");
  if (act) { const { act: a, id } = act.dataset; if (a === "inc") changeQty(id, 1); if (a === "dec") changeQty(id, -1); if (a === "rm") removeFromCart(id); }
  if (e.target.closest("#cartOpen")) openCart();
  if (e.target.closest("#cartClose")) closeCart();
  if (e.target.id === "cartOverlay") closeCart();
  const checkout = e.target.closest("#cartCheckout");
  if (checkout && !cart.length) { e.preventDefault(); showToast("Votre panier est vide 😉"); }
});
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle?.addEventListener("click", () => { navToggle.classList.toggle("open"); navLinks.classList.toggle("open"); });
const header = document.getElementById("header");
window.addEventListener("scroll", () => header?.classList.toggle("scrolled", window.scrollY > 20));
document.getElementById("year") && (document.getElementById("year").textContent = new Date().getFullYear());
renderCart();

// ---------- Reveal ----------
function setupReveal() {
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
}

// ---------- Rendu produits ----------
function productCard(p) {
  return `<article class="product reveal">
    <div class="product__media">${p.tag ? `<span class="product__tag">${p.tag}</span>` : ""}<img src="${p.img}" alt="${esc(p.name)}" loading="lazy" /></div>
    <div class="product__body">
      <h3 class="product__name">${p.name}</h3>
      <p class="product__desc">${p.desc}</p>
      <div class="product__foot"><span class="product__price">${euro(p.price)} <small>/ 450 ml</small></span><button class="product__add" data-id="${p.id}">Ajouter</button></div>
    </div>
  </article>`;
}
function renderProducts(el, list) { el.innerHTML = list.map(productCard).join(""); }

function renderReviews(el) {
  el.innerHTML = REVIEWS.map((r) => `
    <article class="review reveal">
      <div class="review__stars">★★★★★</div><p class="review__text">"${r.text}"</p>
      <div class="review__author"><span class="review__avatar">${r.initial}</span><div><div class="review__name">${r.name}</div><div class="review__src">Avis Google vérifié</div></div></div>
    </article>`).join("");
}
function renderIG(el) {
  el.innerHTML = IG_IMAGES.map((img) => `
    <a class="ig-cell" href="https://www.instagram.com/cellr.automobile/" target="_blank" rel="noopener" aria-label="Voir sur Instagram">
      <img src="${img}" alt="Réalisation CellR Automobile Custom" loading="lazy" /><svg class="ig-cell__glyph"><use href="#ig-glyph"></use></svg>
    </a>`).join("");
}

// ---------- Formulaires ----------
function bindForms() {
  document.getElementById("newsletterForm")?.addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); showToast("Merci ! Vous êtes bien inscrit·e 🎉"); });
  document.getElementById("contactForm")?.addEventListener("submit", (e) => { e.preventDefault(); e.target.reset(); showToast("Message envoyé ! On vous recontacte vite 🙌"); });
}

// ---------- Sticker builder ----------
function initStickerBuilder() {
  const stage = document.getElementById("stickerStage"); if (!stage) return;
  const text = document.getElementById("stickerText");
  const input = document.getElementById("stickerInput");
  const priceEl = document.getElementById("stickerPrice");
  const sizeEl = document.getElementById("stickerSize");
  const swatchesEl = document.getElementById("swatches");
  const fontsEl = document.getElementById("fontStyles");
  const st = { color: STICKER_COLORS[0], font: STICKER_FONTS[0], size: "M" };

  swatchesEl.innerHTML = STICKER_COLORS.map((c, i) => `<button class="swatch${i === 0 ? " swatch--active" : ""}" data-i="${i}" style="background:${c.hex}" title="${c.name}" aria-label="${c.name}"></button>`).join("");
  fontsEl.innerHTML = STICKER_FONTS.map((f, i) => `<button class="font-chip${i === 0 ? " font-chip--active" : ""}" data-i="${i}" style="font-family:${f.family}" title="Style ${f.n}" aria-label="Style d'écriture ${f.n}">Aa</button>`).join("");

  function update() {
    text.textContent = (input.value || "votre_pseudo").trim();
    text.style.fontFamily = st.font.family;
    stage.style.color = st.color.hex;
    stage.style.background = st.color.hex === "#ffffff" ? "#1c1c22" : "rgba(255,255,255,.96)";
    priceEl.textContent = euro(STICKER_SIZES[st.size].price);
  }
  input.addEventListener("input", update);
  sizeEl.addEventListener("change", () => { st.size = sizeEl.value; update(); });
  swatchesEl.addEventListener("click", (e) => { const b = e.target.closest(".swatch"); if (!b) return; st.color = STICKER_COLORS[+b.dataset.i]; swatchesEl.querySelectorAll(".swatch").forEach((s) => s.classList.remove("swatch--active")); b.classList.add("swatch--active"); update(); });
  fontsEl.addEventListener("click", (e) => { const b = e.target.closest(".font-chip"); if (!b) return; st.font = STICKER_FONTS[+b.dataset.i]; fontsEl.querySelectorAll(".font-chip").forEach((s) => s.classList.remove("font-chip--active")); b.classList.add("font-chip--active"); update(); });
  document.getElementById("stickerAdd").addEventListener("click", () => {
    const pseudo = (input.value || "").trim();
    if (!pseudo) { showToast("Entrez votre pseudo Instagram 😉"); input.focus(); return; }
    addLine({ id: `sticker-${pseudo}-${st.color.name}-style${st.font.n}-${st.size}`, name: `Sticker @${pseudo} · ${st.color.name} · Style ${st.font.n} · ${st.size}`, price: STICKER_SIZES[st.size].price, img: "assets/brand/stickers.jpg" });
  });
  update();
}

// ---------- Carte cadeau ----------
function initGift() {
  const amounts = document.getElementById("giftAmounts"); if (!amounts) return;
  let val = 50;
  amounts.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; val = +b.dataset.amount; amounts.querySelectorAll(".chip").forEach((c) => c.classList.remove("chip--active")); b.classList.add("chip--active"); });
  document.getElementById("giftAdd").addEventListener("click", () => addLine({ id: `gift-${val}`, name: `Carte cadeau CellR UP! — ${val}€`, price: val, img: "assets/brand/carte-cadeau.jpg" }));
}

// ---------- Commande / Paiement (démo) ----------
function cartTotals() {
  const subtotal = cart.reduce((s, c) => s + c.qty * c.price, 0);
  const shipping = subtotal >= CHECKOUT.freeShippingFrom || subtotal === 0 ? 0 : CHECKOUT.shippingFee;
  return { subtotal, shipping, total: subtotal + shipping };
}

function buildOrder() {
  const number = String(Date.now()).slice(-6);
  const date = new Date().toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" });
  const t = cartTotals();
  const lines = cart.map((c) => ({ name: c.name, qty: c.qty, total: c.qty * c.price, img: c.img || "" }));
  const itemsText = lines.map((l) => `• ${l.name} ×${l.qty} — ${euro(l.total)}`).join("\n");
  const itemsHtml = lines.map((l) => `
    <div class="checkout-item">
      <div class="checkout-item__info"><span class="checkout-item__name">${esc(l.name)}</span><span class="checkout-item__qty">Qté ${l.qty}</span></div>
      <span class="checkout-item__price">${euro(l.total)}</span>
    </div>`).join("");
  const html = `
    <div class="checkout-items">${itemsHtml}</div>
    <div class="checkout-totals">
      <div class="checkout-totals__row"><span>Sous-total</span><span>${euro(t.subtotal)}</span></div>
      <div class="checkout-totals__row"><span>Livraison</span><span>${t.shipping === 0 ? "Offerte" : euro(t.shipping)}</span></div>
      <div class="checkout-totals__row checkout-totals__row--grand"><span>Total payé</span><strong>${euro(t.total)}</strong></div>
    </div>`;
  return { number, date, itemsText, html, lines, ...t };
}

// ---------- E-mails HTML (EmailJS → {{{email_html}}}) ----------
function emailAssetUrl(path) {
  if (!path) return "";
  if (/^https?:\/\//i.test(path) || path.startsWith("data:")) return path;
  const base = (CHECKOUT.siteUrl || window.location.origin).replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

async function emailAssetToThumb(path, size = 44, quality = 0.42) {
  if (!path || path.startsWith("data:")) return path || "";
  try {
    const res = await fetch(emailAssetUrl(path));
    if (!res.ok) return "";
    const blob = await res.blob();
    if (!blob.type.startsWith("image/")) return "";
    const img = await createImageBitmap(blob);
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const scale = Math.max(size / img.width, size / img.height);
    const w = img.width * scale;
    const h = img.height * scale;
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
    img.close?.();
    return canvas.toDataURL("image/jpeg", quality);
  } catch {
    return "";
  }
}

async function prepareOrderForEmail(order) {
  const logo = await emailAssetToThumb("assets/brand/logo.png", 72, 0.55);
  const lines = await Promise.all(order.lines.map(async (l) => ({
    ...l,
    img: l.img ? await emailAssetToThumb(l.img, 44, 0.42) : "",
  })));
  return { ...order, logo, lines };
}

function fitEmailHtml(orderEmail, data, buildFn) {
  let o = { ...orderEmail, lines: [...orderEmail.lines] };
  let html = buildFn(o, data);
  const size = () => new Blob([html]).size;
  if (size() > 42000) {
    o = { ...o, lines: o.lines.map((l) => ({ ...l, img: "" })) };
    html = buildFn(o, data);
  }
  if (size() > 42000) o = { ...o, logo: "" };
  html = buildFn(o, data);
  return html;
}

function emailShell({ title, badge, body, logo }) {
  const logoBlock = logo
    ? `<img src="${logo}" alt="CellR UP!" width="72" height="72" style="display:block;margin:0 auto 10px;border:0;outline:none;width:72px;height:72px;border-radius:12px;" />`
    : `<div style="font-size:28px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#ffffff;margin-bottom:8px;">CellR <span style="color:#c4cf1e;">UP!</span></div>`;
  return `<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#0b0b0d;font-family:Arial,Helvetica,sans-serif;color:#ffffff;">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#0b0b0d;padding:32px 16px;">
<tr><td align="center">
<table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;">
  <tr><td style="padding:0 0 24px;text-align:center;">
    ${logoBlock}
    <div style="font-size:12px;color:#a7a7b0;letter-spacing:2px;text-transform:uppercase;">Un upgrade de votre véhicule</div>
  </td></tr>
  <tr><td style="background:#18181c;border:1px solid #26262c;border-radius:16px;overflow:hidden;">
    <div style="background:linear-gradient(135deg,#c4cf1e 0%,#9aa400 100%);padding:20px 28px;text-align:center;">
      <div style="font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:#14160a;opacity:.75;">${badge}</div>
      <div style="font-size:22px;font-weight:800;color:#14160a;margin-top:6px;text-transform:uppercase;">${title}</div>
    </div>
    <div style="padding:28px;">${body}</div>
  </td></tr>
  <tr><td style="padding:24px 8px 0;text-align:center;font-size:12px;color:#6f6f78;line-height:1.7;">
    CellR UP! · Drôme (26) · <a href="https://www.instagram.com/cellr.automobile/" style="color:#c4cf1e;text-decoration:none;">@cellr.automobile</a><br>
    <a href="mailto:contact@cellr-automobile.fr" style="color:#a7a7b0;text-decoration:none;">contact@cellr-automobile.fr</a>
  </td></tr>
</table>
</td></tr></table></body></html>`;
}

function emailItemsTable(lines) {
  const rows = lines.map((l) => {
    const img = l.img
      ? `<img src="${l.img}" alt="" width="44" height="44" style="display:block;border-radius:8px;border:1px solid #26262c;object-fit:cover;background:#141417;width:44px;height:44px;" />`
      : `<div style="width:44px;height:44px;border-radius:8px;background:#141417;border:1px solid #26262c;"></div>`;
    return `<tr>
      <td style="padding:14px 14px 14px 0;border-bottom:1px solid #26262c;width:44px;vertical-align:middle;">${img}</td>
      <td style="padding:14px 0;border-bottom:1px solid #26262c;color:#ffffff;font-size:14px;vertical-align:middle;line-height:1.4;">${esc(l.name)}</td>
      <td style="padding:14px 8px;border-bottom:1px solid #26262c;color:#a7a7b0;font-size:13px;text-align:center;vertical-align:middle;">×${l.qty}</td>
      <td style="padding:14px 0;border-bottom:1px solid #26262c;color:#c4cf1e;font-size:14px;font-weight:700;text-align:right;white-space:nowrap;vertical-align:middle;">${euro(l.total)}</td>
    </tr>`;
  }).join("");
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin:8px 0 20px;">
    <tr>
      <td style="padding:0 0 10px;width:44px;"></td>
      <td style="padding:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6f6f78;">Produit</td>
      <td style="padding:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6f6f78;text-align:center;">Qté</td>
      <td style="padding:0 0 10px;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6f6f78;text-align:right;">Prix</td>
    </tr>${rows}</table>`;
}

function emailTotalsBlock(order) {
  const ship = order.shipping === 0 ? "Offerte" : euro(order.shipping);
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#141417;border:1px solid #26262c;border-radius:12px;padding:4px 18px;">
    <tr><td style="padding:12px 0;color:#a7a7b0;font-size:14px;">Sous-total</td><td style="padding:12px 0;color:#ffffff;font-size:14px;text-align:right;">${euro(order.subtotal)}</td></tr>
    <tr><td style="padding:12px 0;color:#a7a7b0;font-size:14px;border-top:1px solid #26262c;">Livraison</td><td style="padding:12px 0;color:#ffffff;font-size:14px;text-align:right;border-top:1px solid #26262c;">${ship}</td></tr>
    <tr><td style="padding:14px 0;color:#ffffff;font-size:16px;font-weight:700;border-top:1px solid #26262c;">Total</td><td style="padding:14px 0;color:#c4cf1e;font-size:20px;font-weight:800;text-align:right;border-top:1px solid #26262c;">${euro(order.total)}</td></tr>
  </table>`;
}

function emailInfoCard(title, rows) {
  const lines = rows.map(([label, value]) => `
    <tr><td style="padding:8px 0;color:#6f6f78;font-size:12px;width:90px;vertical-align:top;">${label}</td>
    <td style="padding:8px 0;color:#ffffff;font-size:14px;">${esc(value)}</td></tr>`).join("");
  return `<div style="background:#141417;border:1px solid #26262c;border-radius:12px;padding:18px 20px;margin-bottom:22px;">
    <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#c4cf1e;margin-bottom:12px;">${title}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">${lines}</table>
  </div>`;
}

function buildMerchantEmailHtml(order, data) {
  const fullName = `${data.firstname} ${data.lastname}`.trim();
  const address = `${data.address}, ${data.zip} ${data.city}`;
  const body = `
    <p style="margin:0 0 20px;color:#a7a7b0;font-size:15px;line-height:1.6;">Bonjour <strong style="color:#fff;">${esc(CHECKOUT.merchantName)}</strong>, une nouvelle commande vient d'être passée le <strong style="color:#fff;">${order.date}</strong>.</p>
    <div style="display:inline-block;background:#fc2c25;color:#fff;font-size:13px;font-weight:700;padding:6px 14px;border-radius:999px;margin-bottom:22px;">Commande #${order.number}</div>
    ${emailInfoCard("Informations client", [
      ["Nom", fullName],
      ["E-mail", data.email],
      ["Téléphone", data.phone || "—"],
      ["Adresse", address],
    ])}
    <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6f6f78;margin-bottom:4px;">Détail de la commande</div>
    ${emailItemsTable(order.lines)}
    ${emailTotalsBlock(order)}
    <p style="margin:20px 0 0;color:#6f6f78;font-size:13px;text-align:center;">Répondez directement à cet e-mail pour contacter le client.</p>`;
  return emailShell({ title: "Nouvelle commande", badge: "Notification atelier", body, logo: order.logo });
}

function buildClientEmailHtml(order, data) {
  const fullName = `${data.firstname} ${data.lastname}`.trim();
  const address = `${data.address}, ${data.zip} ${data.city}`;
  const body = `
    <p style="margin:0 0 8px;color:#ffffff;font-size:18px;font-weight:700;">Merci ${esc(data.firstname)} ! 🎉</p>
    <p style="margin:0 0 22px;color:#a7a7b0;font-size:15px;line-height:1.6;">Votre commande <strong style="color:#c4cf1e;">#${order.number}</strong> a bien été enregistrée le ${order.date}. Nous préparons votre colis avec soin.</p>
    ${emailInfoCard("Adresse de livraison", [["Livraison", address]])}
    <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6f6f78;margin-bottom:4px;">Votre commande</div>
    ${emailItemsTable(order.lines)}
    ${emailTotalsBlock(order)}
    <div style="background:rgba(196,207,30,.08);border:1px solid rgba(196,207,30,.25);border-radius:12px;padding:16px 18px;margin-top:22px;text-align:center;">
      <p style="margin:0;color:#e7eeb0;font-size:14px;line-height:1.6;">Une question sur votre commande ?<br>Répondez à cet e-mail ou écrivez-nous sur Instagram <a href="https://www.instagram.com/cellr.automobile/" style="color:#c4cf1e;font-weight:700;text-decoration:none;">@cellr.automobile</a></p>
    </div>
    <p style="margin:22px 0 0;color:#6f6f78;font-size:13px;text-align:center;">Merci pour votre confiance,<br><strong style="color:#c4cf1e;">L'équipe CellR UP!</strong></p>`;
  return emailShell({ title: "Commande confirmée", badge: `Commande #${order.number}`, body, logo: order.logo });
}

function buildStatusEmailHtml(order, status) {
  const c = order.customer;
  const name = c.firstname || c.name || "Client";
  const body = `
    <p style="margin:0 0 8px;color:#ffffff;font-size:18px;font-weight:700;">Bonjour ${esc(name)} !</p>
    <p style="margin:0 0 22px;color:#a7a7b0;font-size:15px;line-height:1.6;">${status.emailText(name)}</p>
    <div style="background:#141417;border:1px solid #26262c;border-radius:12px;padding:14px 18px;margin-bottom:22px;text-align:center;">
      <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6f6f78;margin-bottom:6px;">Statut actuel</div>
      <div style="font-size:16px;font-weight:700;color:#c4cf1e;">${esc(status.label)}</div>
    </div>
    <div style="font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#6f6f78;margin-bottom:4px;">Votre commande #${order.number}</div>
    ${emailItemsTable(order.lines)}
    ${emailTotalsBlock(order)}
    <p style="margin:22px 0 0;color:#6f6f78;font-size:13px;text-align:center;">Une question ? Répondez à cet e-mail ou contactez-nous sur Instagram <a href="https://www.instagram.com/cellr.automobile/" style="color:#c4cf1e;text-decoration:none;">@cellr.automobile</a></p>`;
  return emailShell({ title: status.emailTitle, badge: `Commande #${order.number}`, body, logo: order.logo });
}

function loadOrders() {
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY)) || []; } catch { return []; }
}
function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

function saveOrderRecord(order, data) {
  const orders = loadOrders();
  if (orders.some((o) => o.number === order.number)) return;
  orders.unshift({
    number: order.number,
    date: order.date,
    createdAt: Date.now(),
    status: "received",
    customer: {
      firstname: data.firstname,
      lastname: data.lastname,
      email: data.email,
      phone: data.phone || "",
      address: data.address,
      zip: data.zip,
      city: data.city,
    },
    lines: order.lines,
    subtotal: order.subtotal,
    shipping: order.shipping,
    total: order.total,
    statusHistory: [{ status: "received", at: Date.now() }],
  });
  saveOrders(orders);
}

async function sendStatusEmail(order, statusId) {
  const status = statusById(statusId);
  if (!status.emailText || !CHECKOUT.emailjs.enabled || !window.emailjs) return { ok: false, error: "E-mail non configuré" };
  const cfg = CHECKOUT.emailjs;
  try { emailjs.init({ publicKey: cfg.publicKey }); } catch (e) {}
  const c = order.customer;
  const fullName = `${c.firstname} ${c.lastname}`.trim();
  const orderEmail = await prepareOrderForEmail(order);
  const html = fitEmailHtml(orderEmail, status, (o, st) => buildStatusEmailHtml(o, st));
  try {
    await emailjs.send(cfg.serviceId, cfg.templateIdClient, {
      to_email: c.email,
      to_name: fullName,
      reply_to: CHECKOUT.merchantEmail,
      email_subject: status.emailSubject(order.number),
      email_html: html,
    });
    return { ok: true };
  } catch (e) {
    console.error("EmailJS (statut) :", e);
    return { ok: false, error: e.text || e.message || "erreur" };
  }
}

async function sendOrderEmails(order, data) {
  const cfg = CHECKOUT.emailjs;
  const result = { merchant: false, client: false, errors: [] };
  const tplMerchant = cfg.templateIdMerchant || cfg.templateId;
  const tplClient = cfg.templateIdClient || tplMerchant;
  if (!cfg.enabled || !window.emailjs || !cfg.publicKey || !cfg.serviceId || !tplMerchant) {
    result.errors.push("EmailJS non configuré");
    return result;
  }
  try { emailjs.init({ publicKey: cfg.publicKey }); } catch (e) {}
  const orderEmail = await prepareOrderForEmail(order);
  const fullName = `${data.firstname} ${data.lastname}`.trim();
  const merchantHtml = fitEmailHtml(orderEmail, data, buildMerchantEmailHtml);
  const clientHtml = fitEmailHtml(orderEmail, data, buildClientEmailHtml);
  try {
    await emailjs.send(cfg.serviceId, tplMerchant, {
      to_email: CHECKOUT.merchantEmail,
      to_name: CHECKOUT.merchantName,
      reply_to: data.email,
      email_subject: `Nouvelle commande #${order.number} — CellR UP!`,
      email_html: merchantHtml,
    });
    result.merchant = true;
  } catch (e) {
    console.error("EmailJS (commerçant) :", e);
    result.errors.push("Commerçant : " + (e.text || e.message || "erreur"));
  }
  try {
    await emailjs.send(cfg.serviceId, tplClient, {
      to_email: data.email,
      to_name: fullName,
      reply_to: CHECKOUT.merchantEmail,
      email_subject: `Confirmation commande #${order.number} — CellR UP!`,
      email_html: clientHtml,
    });
    result.client = true;
  } catch (e) {
    console.error("EmailJS (client) :", e);
    result.errors.push("Client : " + (e.text || e.message || "erreur"));
  }
  return result;
}

function initCheckout() {
  const grid = document.getElementById("checkoutGrid");
  if (!grid) return;
  const emptyEl = document.getElementById("checkoutEmpty");
  const itemsEl = document.getElementById("checkoutItems");

  if (!cart.length) { grid.hidden = true; emptyEl.hidden = false; return; }
  grid.hidden = false;

  function renderSummary() {
    itemsEl.innerHTML = cart.map((c) => `
      <div class="checkout-item">
        <img src="${esc(c.img)}" alt="${esc(c.name)}" />
        <div class="checkout-item__info"><span class="checkout-item__name">${esc(c.name)}</span><span class="checkout-item__qty">Qté ${c.qty}</span></div>
        <span class="checkout-item__price">${euro(c.qty * c.price)}</span>
      </div>`).join("");
    const t = cartTotals();
    document.getElementById("sumSubtotal").textContent = euro(t.subtotal);
    document.getElementById("sumShipping").textContent = t.shipping === 0 ? "Offerte" : euro(t.shipping);
    document.getElementById("sumTotal").textContent = euro(t.total);
    document.getElementById("checkoutPay").textContent = `Payer ${euro(t.total)}`;
  }
  renderSummary();

  const num = document.getElementById("cardNumber");
  const exp = document.getElementById("cardExp");
  const cvc = document.getElementById("cardCvc");
  num.addEventListener("input", () => {
    const v = num.value.replace(/\D/g, "").slice(0, 16);
    num.value = v.replace(/(.{4})(?=.)/g, "$1 ");
  });
  exp.addEventListener("input", () => {
    let v = exp.value.replace(/\D/g, "").slice(0, 4);
    if (v.length >= 3) v = v.slice(0, 2) + "/" + v.slice(2);
    exp.value = v;
  });
  cvc.addEventListener("input", () => { cvc.value = cvc.value.replace(/\D/g, "").slice(0, 4); });

  const form = document.getElementById("checkoutForm");
  const errEl = document.getElementById("checkoutError");
  const payBtn = document.getElementById("checkoutPay");

  const showErr = (msg) => { errEl.textContent = msg; errEl.hidden = false; payBtn.disabled = false; payBtn.classList.remove("is-loading"); };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    errEl.hidden = true;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (num.value.replace(/\s/g, "").length < 13) return showErr("Numéro de carte invalide.");
    const m = exp.value.match(/^(\d{2})\/(\d{2})$/);
    if (!m || +m[1] < 1 || +m[1] > 12) return showErr("Date d'expiration invalide (MM/AA).");
    if (cvc.value.length < 3) return showErr("Code CVC invalide.");

    payBtn.disabled = true;
    payBtn.classList.add("is-loading");
    payBtn.textContent = "Paiement en cours…";
    await new Promise((r) => setTimeout(r, 1400));

    const data = Object.fromEntries(new FormData(form).entries());
    const order = buildOrder();
    const emailResult = await sendOrderEmails(order, data);
    saveOrderRecord(order, data);

    cart = []; saveCart(); renderCart();

    const sent = [];
    if (emailResult.merchant) sent.push(CHECKOUT.merchantEmail);
    if (emailResult.client) sent.push(data.email);
    let emailMessage = "";
    if (sent.length === 2) emailMessage = "E-mails de confirmation envoyés à " + sent.join(" et ");
    else if (sent.length === 1) emailMessage = "E-mail de confirmation envoyé à " + sent[0];
    else emailMessage = "Commande enregistrée. L'e-mail de confirmation n'a pas pu être envoyé.";

    sessionStorage.setItem(ORDER_KEY, JSON.stringify({
      number: order.number,
      html: order.html,
      emailMessage,
      emailWarn: emailResult.errors.length
        ? "Erreur EmailJS : " + emailResult.errors.join(" · ")
        : "",
    }));
    window.location.href = "commande-confirmee.html";
  });
}

function initOrderConfirmation() {
  const orderEl = document.getElementById("confirmOrder");
  if (!orderEl) return;
  let order;
  try { order = JSON.parse(sessionStorage.getItem(ORDER_KEY)); } catch (e) {}
  if (!order?.number) { window.location.href = "boutique.html"; return; }

  orderEl.textContent = "#" + order.number;
  document.getElementById("confirmEmail").textContent = order.emailMessage || "";
  document.getElementById("confirmRecap").innerHTML = order.html || "";
  const warnEl = document.getElementById("confirmEmailWarn");
  if (order.emailWarn) {
    warnEl.hidden = false;
    warnEl.textContent = order.emailWarn;
  }
  sessionStorage.removeItem(ORDER_KEY);
}

function initLegalPage() {
  const id = document.body.dataset.legal;
  const mount = document.getElementById("legalContent");
  if (!id || !mount || !window.LEGAL_PAGES?.[id]) return;
  const page = LEGAL_PAGES[id];
  document.title = page.title + " — CellR UP!";
  const titleEl = document.getElementById("legalTitle");
  const crumbEl = document.getElementById("legalCrumb");
  if (titleEl) titleEl.textContent = page.title;
  if (crumbEl) crumbEl.textContent = page.title;
  mount.innerHTML = page.html;
}

function initAdmin() {
  const loginEl = document.getElementById("adminLogin");
  if (!loginEl) return;

  const panelEl = document.getElementById("adminPanel");
  const ordersEl = document.getElementById("adminOrders");
  const loginForm = document.getElementById("adminLoginForm");
  const logoutBtn = document.getElementById("adminLogout");

  const isAuth = () => sessionStorage.getItem(ADMIN_SESSION) === "1";
  const showPanel = () => { loginEl.hidden = true; panelEl.hidden = false; renderAdminOrders(); };
  const showLogin = () => { loginEl.hidden = false; panelEl.hidden = true; sessionStorage.removeItem(ADMIN_SESSION); };

  if (isAuth()) showPanel();

  loginForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const pwd = e.target.password.value;
    if (pwd === ADMIN.password) {
      sessionStorage.setItem(ADMIN_SESSION, "1");
      showPanel();
      e.target.reset();
    } else showToast("Mot de passe incorrect");
  });

  logoutBtn?.addEventListener("click", showLogin);

  function renderAdminOrders() {
    const orders = loadOrders();
    if (!orders.length) {
      ordersEl.innerHTML = `<div class="admin-empty"><p>Aucune commande pour le moment.</p><p class="admin-empty__hint">Les commandes apparaissent ici après un paiement sur ce navigateur.</p></div>`;
      return;
    }
    ordersEl.innerHTML = orders.map((o) => {
      const st = statusById(o.status);
      const c = o.customer;
      const fullName = `${c.firstname} ${c.lastname}`.trim();
      const opts = ORDER_STATUSES.filter((s) => s.id !== "received").map((s) =>
        `<option value="${s.id}"${s.id === o.status ? " selected" : ""}>${s.label}</option>`
      ).join("");
      const items = o.lines.map((l) => `<li>${esc(l.name)} ×${l.qty} — ${euro(l.total)}</li>`).join("");
      return `<article class="admin-order" data-number="${o.number}">
        <div class="admin-order__head">
          <div><span class="admin-order__num">#${o.number}</span><span class="admin-order__date">${o.date}</span></div>
          <span class="admin-order__badge admin-order__badge--${o.status}">${st.label}</span>
        </div>
        <div class="admin-order__grid">
          <div><strong>${esc(fullName)}</strong><br><a href="mailto:${esc(c.email)}">${esc(c.email)}</a>${c.phone ? `<br>${esc(c.phone)}` : ""}</div>
          <div>${esc(c.address)}<br>${esc(c.zip)} ${esc(c.city)}</div>
          <div class="admin-order__total">${euro(o.total)}</div>
        </div>
        <ul class="admin-order__items">${items}</ul>
        <div class="admin-order__actions">
          <label class="field"><span>Nouveau statut</span>
            <select class="admin-status-select">${opts}</select>
          </label>
          <button type="button" class="btn btn--primary admin-status-btn">Mettre à jour et notifier le client</button>
        </div>
        <p class="admin-order__msg" hidden></p>
      </article>`;
    }).join("");
  }

  ordersEl?.addEventListener("click", async (e) => {
    const btn = e.target.closest(".admin-status-btn");
    if (!btn) return;
    const card = btn.closest(".admin-order");
    const number = card.dataset.number;
    const select = card.querySelector(".admin-status-select");
    const newStatus = select.value;
    const msgEl = card.querySelector(".admin-order__msg");
    const orders = loadOrders();
    const order = orders.find((o) => o.number === number);
    if (!order) return;
    if (order.status === newStatus) {
      msgEl.hidden = false;
      msgEl.className = "admin-order__msg admin-order__msg--warn";
      msgEl.textContent = "Ce statut est déjà appliqué. Choisissez un autre statut pour notifier le client.";
      return;
    }
    btn.disabled = true;
    btn.textContent = "Envoi en cours…";
    const result = await sendStatusEmail(order, newStatus);
    if (result.ok) {
      order.status = newStatus;
      order.statusHistory = order.statusHistory || [];
      order.statusHistory.push({ status: newStatus, at: Date.now() });
      saveOrders(orders);
      card.querySelector(".admin-order__badge").textContent = statusById(newStatus).label;
      card.querySelector(".admin-order__badge").className = `admin-order__badge admin-order__badge--${newStatus}`;
      msgEl.hidden = false;
      msgEl.className = "admin-order__msg admin-order__msg--ok";
      msgEl.textContent = `Statut mis à jour. E-mail envoyé à ${order.customer.email}.`;
      showToast("Client notifié par e-mail");
    } else {
      msgEl.hidden = false;
      msgEl.className = "admin-order__msg admin-order__msg--err";
      msgEl.textContent = `Erreur e-mail : ${result.error}`;
    }
    btn.disabled = false;
    btn.textContent = "Mettre à jour et notifier le client";
  });
}

// ---------- Router par page ----------
(function initPage() {
  const homeProducts = document.getElementById("homeProducts");
  if (homeProducts) renderProducts(homeProducts, PRODUCTS.filter((p) => FEATURED.includes(p.id)));
  const grid = document.getElementById("productGrid");
  if (grid) renderProducts(grid, PRODUCTS);
  const rev = document.getElementById("reviewGrid");
  if (rev) renderReviews(rev);
  const ig = document.getElementById("igGrid");
  if (ig) renderIG(ig);
  initStickerBuilder();
  initGift();
  initCheckout();
  initOrderConfirmation();
  initLegalPage();
  initAdmin();
  bindForms();
  setupReveal();
})();
