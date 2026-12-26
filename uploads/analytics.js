(() => {
  'use strict';
  const id = 'G-2C0GBM3BH9';
  const key = 'moeg-analytics-consent';
  let started = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied'
  });

  function readChoice() {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function enable() {
    window['ga-disable-' + id] = false;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    if (started) return;
    started = true;
    window.gtag('js', new Date());
    window.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.appendChild(script);
  }

  const style = document.createElement('style');
  style.textContent = `
    #moeg-analytics-choice{position:fixed;bottom:16px;left:16px;right:16px;max-width:540px;z-index:10000;background:#fffdf6;color:#24343a;padding:18px;border:1px solid #c8d4d3;border-radius:12px;box-shadow:0 4px 24px #0003;font:15px/1.5 Arial,sans-serif;text-align:left}
    #moeg-analytics-choice[hidden]{display:none}
    #moeg-analytics-choice p{margin:0 0 12px;font:inherit;color:inherit}
    #moeg-analytics-choice a{color:#185b69;text-decoration:underline}
    #moeg-analytics-choice .actions{display:flex;gap:10px;flex-wrap:wrap}
    #moeg-analytics-choice button{border:1px solid #185b69;border-radius:6px;background:#fff;color:#185b69;padding:9px 16px;font:600 14px Arial,sans-serif;cursor:pointer}
    #moeg-analytics-choice button[data-choice=accepted]{background:#185b69;color:#fff}
    #moeg-privacy-settings{position:relative;display:block;margin:16px auto;padding:8px 12px;border:0;border-radius:4px;background:#fffdf6;color:#185b69;font:13px Arial,sans-serif;cursor:pointer}
  `;
  document.head.appendChild(style);
  const panel = document.createElement('section');
  panel.id = 'moeg-analytics-choice';
  panel.setAttribute('aria-label', 'Analytics cookie choice');
  panel.innerHTML = '<p>Help us understand how people enjoy MOEG. With your permission, we use Google Analytics to measure visits and link clicks. <a href="/privacy.html">Privacy &amp; cookies</a></p><div class="actions"><button type="button" data-choice="accepted">Accept analytics</button><button type="button" data-choice="declined">Decline</button></div>';
  panel.hidden = readChoice() !== null;
  panel.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-choice]');
    if (!button) return;
    const choice = button.dataset.choice;
    try { localStorage.setItem(key, choice); } catch (_) {}
    if (choice === 'accepted') enable();
    else {
      window['ga-disable-' + id] = true;
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      for (const cookie of document.cookie.split(';')) {
        const name = cookie.split('=')[0].trim();
        if (!/^_ga(?:_|$)/.test(name)) continue;
        for (const domain of ['', location.hostname, '.' + location.hostname]) {
          document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '') + '; SameSite=Lax';
        }
      }
    }
    panel.hidden = true;
  });
  document.body.appendChild(panel);
  const settings = document.createElement('button');
  settings.id = 'moeg-privacy-settings';
  settings.type = 'button';
  settings.textContent = 'Privacy & cookie settings';
  settings.addEventListener('click', () => {
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  document.body.appendChild(settings);
  if (readChoice() === 'accepted') enable();
})();
