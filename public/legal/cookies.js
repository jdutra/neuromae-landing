/* NeuroMãe — gerenciador de consentimento de cookies (LGPD)
 * --------------------------------------------------------------
 * Carrega GA4 e Meta Pixel SOMENTE com consentimento da usuária.
 *
 * COMO ATIVAR OS TRACKERS:
 *   1. Crie a propriedade GA4 em https://analytics.google.com (Measurement ID
 *      formato G-XXXXXXXXXX). Cole o valor abaixo em GA4_ID.
 *   2. Crie o Pixel em https://business.facebook.com → Eventos → Pixels
 *      (ID numérico, ex: 1234567890123456). Cole o valor abaixo em META_PIXEL_ID.
 *   3. Faça commit, push, deploy. Pronto — começa a medir só pra quem aceitar.
 * --------------------------------------------------------------
 */
(function () {
  'use strict';

  // ========== CONFIG ==========
  var GA4_ID = '';          // ex: 'G-ABCD123456' — vazio = desativado
  var META_PIXEL_ID = '';   // ex: '1234567890123456' — vazio = desativado
  var STORAGE_KEY = 'neuromae.cookies.consent.v1';
  var POLICY_VERSION = 1;   // suba este número se a política mudar drasticamente; força novo aceite
  var COOKIES_POLICY_URL = '/politica-de-cookies/';

  // ========== STATE HELPERS ==========
  function readChoice() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.v === POLICY_VERSION) return parsed;
      return null;
    } catch (e) { return null; }
  }

  function saveChoice(choice) {
    var payload = {
      v: POLICY_VERSION,
      ts: new Date().toISOString(),
      necessary: true,
      functional: !!choice.functional,
      analytics: !!choice.analytics,
      marketing: !!choice.marketing
    };
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(payload)); } catch (e) {}
    applyChoice(payload);
    return payload;
  }

  function clearChoice() {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  }

  // ========== TRACKER LOADERS ==========
  var loaded = { ga4: false, pixel: false };

  function loadGA4() {
    if (loaded.ga4 || !GA4_ID) return;
    loaded.ga4 = true;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA4_ID);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4_ID, {
      anonymize_ip: true,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
  }

  function loadMetaPixel() {
    if (loaded.pixel || !META_PIXEL_ID) return;
    loaded.pixel = true;
    /* eslint-disable */
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
      t = b.createElement(e); t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }

  function applyChoice(choice) {
    if (!choice) return;
    if (choice.analytics) loadGA4();
    if (choice.marketing) loadMetaPixel();
  }

  // ========== UI ==========
  function el(tag, attrs, html) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'class') node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    if (html != null) node.innerHTML = html;
    return node;
  }

  var bannerEl = null;
  var modalEl = null;

  function renderBanner() {
    if (bannerEl) return bannerEl;
    bannerEl = el('div', { class: 'ck-banner', role: 'region', 'aria-label': 'Aviso de cookies' });
    bannerEl.innerHTML =
      '<div class="ck-banner-inner">' +
        '<div class="ck-banner-text">' +
          'Usamos cookies <strong>estritamente necessários</strong> para o site funcionar. ' +
          'Quando ativarmos análise de tráfego e remarketing, eles só serão carregados com o seu aceite. ' +
          '<a href="' + COOKIES_POLICY_URL + '">Saiba mais na Política de Cookies</a>.' +
        '</div>' +
        '<div class="ck-banner-actions">' +
          '<button type="button" class="ck-btn ck-btn-link" data-action="customize">Personalizar</button>' +
          '<button type="button" class="ck-btn ck-btn-secondary" data-action="reject">Recusar não-essenciais</button>' +
          '<button type="button" class="ck-btn ck-btn-primary" data-action="accept">Aceitar todos</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(bannerEl);
    // Pequeno delay pra a transição rodar
    requestAnimationFrame(function () { bannerEl.classList.add('is-visible'); });

    bannerEl.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
      if (!btn) return;
      var action = btn.getAttribute('data-action');
      if (action === 'accept') {
        saveChoice({ functional: true, analytics: true, marketing: true });
        hideBanner();
      } else if (action === 'reject') {
        saveChoice({ functional: true, analytics: false, marketing: false });
        hideBanner();
      } else if (action === 'customize') {
        openModal();
      }
    });

    return bannerEl;
  }

  function hideBanner() {
    if (!bannerEl) return;
    bannerEl.classList.remove('is-visible');
    setTimeout(function () {
      if (bannerEl && bannerEl.parentNode) bannerEl.parentNode.removeChild(bannerEl);
      bannerEl = null;
    }, 320);
  }

  function renderModal(currentChoice) {
    if (modalEl) { modalEl.remove(); modalEl = null; }
    var c = currentChoice || { functional: true, analytics: false, marketing: false };

    modalEl = el('div', { class: 'ck-modal-backdrop', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'ck-modal-title' });
    modalEl.innerHTML =
      '<div class="ck-modal">' +
        '<div class="ck-modal-body">' +
          '<button type="button" class="ck-modal-close" aria-label="Fechar">' +
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>' +
            '</svg>' +
          '</button>' +
          '<span class="ck-kicker">Preferências de cookies</span>' +
          '<h2 id="ck-modal-title">Você decide quais cookies aceita.</h2>' +
          '<p class="ck-modal-desc">' +
            'Cookies estritamente necessários sempre ficam ativos — sem eles o site não funciona. ' +
            'Os demais só são ativados se você autorizar. Mais detalhes na ' +
            '<a href="' + COOKIES_POLICY_URL + '" target="_blank" rel="noopener">Política de Cookies</a>.' +
          '</p>' +

          buildCatRow('necessary', 'Estritamente necessários', 'Fazem o site funcionar e lembrar da sua escolha de cookies. Não podem ser desativados.', true, true) +
          buildCatRow('functional', 'Funcionais', 'Carregam a tipografia da marca (Google Fonts) e lembram preferências de exibição.', !!c.functional, false) +
          buildCatRow('analytics', 'Analíticos (GA4)', 'Medição agregada do uso do site — quantas pessoas visitam, de onde vêm, sem identificar você individualmente.', !!c.analytics, false) +
          buildCatRow('marketing', 'Marketing (Meta Pixel)', 'Medição de campanhas pagas e remarketing em Instagram/Facebook. Só ativos se rodarmos anúncio.', !!c.marketing, false) +

          '<div class="ck-modal-footer">' +
            '<button type="button" class="ck-btn ck-btn-secondary" data-action="reject">Só os essenciais</button>' +
            '<button type="button" class="ck-btn ck-btn-primary" data-action="save">Salvar preferências</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modalEl);
    requestAnimationFrame(function () { modalEl.classList.add('is-open'); });

    var prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function closeModal() {
      if (!modalEl) return;
      modalEl.classList.remove('is-open');
      document.body.style.overflow = prevOverflow;
      setTimeout(function () {
        if (modalEl && modalEl.parentNode) modalEl.parentNode.removeChild(modalEl);
        modalEl = null;
      }, 220);
    }

    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) return closeModal();
      var btn = e.target && e.target.closest ? e.target.closest('[data-action], .ck-modal-close') : null;
      if (!btn) return;
      if (btn.classList.contains('ck-modal-close')) return closeModal();
      var action = btn.getAttribute('data-action');
      if (action === 'save') {
        var functional = modalEl.querySelector('input[name="ck-functional"]').checked;
        var analytics = modalEl.querySelector('input[name="ck-analytics"]').checked;
        var marketing = modalEl.querySelector('input[name="ck-marketing"]').checked;
        saveChoice({ functional: functional, analytics: analytics, marketing: marketing });
        hideBanner();
        closeModal();
      } else if (action === 'reject') {
        saveChoice({ functional: true, analytics: false, marketing: false });
        hideBanner();
        closeModal();
      }
    });

    document.addEventListener('keydown', function escHandler(e) {
      if (e.key === 'Escape' && modalEl) {
        closeModal();
        document.removeEventListener('keydown', escHandler);
      }
    });
  }

  function buildCatRow(name, title, desc, checked, disabled) {
    return '' +
      '<div class="ck-cat">' +
        '<div class="ck-cat-info">' +
          '<p class="ck-cat-title">' + title + '</p>' +
          '<p class="ck-cat-desc">' + desc + '</p>' +
        '</div>' +
        '<label class="ck-switch">' +
          '<input type="checkbox" name="ck-' + name + '"' +
            (checked ? ' checked' : '') +
            (disabled ? ' disabled' : '') + ' />' +
          '<span class="ck-switch-track"></span>' +
        '</label>' +
      '</div>';
  }

  function openModal() {
    var current = readChoice() || { functional: true, analytics: false, marketing: false };
    renderModal(current);
  }

  // ========== PUBLIC API ==========
  window.NeuromaeCookies = {
    open: openModal,
    reset: function () { clearChoice(); location.reload(); },
    get: readChoice,
    accept: function () { saveChoice({ functional: true, analytics: true, marketing: true }); hideBanner(); },
    reject: function () { saveChoice({ functional: true, analytics: false, marketing: false }); hideBanner(); }
  };

  // ========== INIT ==========
  function init() {
    // Botões "Gerenciar cookies" no rodapé (elemento com data-cookies-manage ou .ck-manage-trigger)
    document.addEventListener('click', function (e) {
      var trigger = e.target && e.target.closest
        ? e.target.closest('[data-cookies-manage], .ck-manage-trigger')
        : null;
      if (!trigger) return;
      e.preventDefault();
      openModal();
    });

    var existing = readChoice();
    if (existing) {
      applyChoice(existing);
    } else {
      renderBanner();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
