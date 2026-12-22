/* ============================================================
   Huijui · 请作者喝杯咖啡
   纯静态交互 —— 无依赖
   ============================================================ */
(function () {
  'use strict';

  var root = document.documentElement;
  var $ = function (sel, scope) { return (scope || document).querySelector(sel); };
  var $$ = function (sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); };

  /* ---------- 深浅色 ---------- */
  var themeToggle = $('#themeToggle');
  function syncThemeButton() {
    if (!themeToggle) return;
    var dark = root.dataset.theme === 'dark';
    themeToggle.setAttribute('aria-pressed', dark ? 'true' : 'false');
    themeToggle.title = dark ? '切换到浅色模式' : '切换到深色模式';
  }
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('huijui-theme', root.dataset.theme); } catch (e) {}
      syncThemeButton();
    });
  }
  syncThemeButton();

  /* ---------- 顶栏阴影 ---------- */
  var header = $('#siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-stuck', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 入场动画 ---------- */
  var revealEls = $$('.reveal');
  revealEls.forEach(function (el) { el.classList.add('is-in'); });

  /* ---------- Toast / 复制 ---------- */
  var toastEl = $('#toast');
  var toastTimer = 0;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ---------- 咖啡单：选择金额 ---------- */
  var menuItems = $$('.menu-item');
  var pickedAmount = $('#pickedAmount');
  var pickedName = $('#pickedName');
  var customAmount = $('#customAmount');
  var copyAmountBtn = $('#copyAmount');
  var amount = '18';

  function setAmount(value, name) {
    amount = value;
    if (pickedAmount) pickedAmount.textContent = '¥' + value;
    if (pickedName) pickedName.textContent = name;
  }
  function clearMenuPressed() {
    menuItems.forEach(function (item) { item.setAttribute('aria-pressed', 'false'); });
  }

  menuItems.forEach(function (item) {
    item.addEventListener('click', function () {
      clearMenuPressed();
      item.setAttribute('aria-pressed', 'true');
      if (customAmount) customAmount.value = '';
      setAmount(item.dataset.amount, item.dataset.name || '');
    });
  });

  if (customAmount) {
    customAmount.addEventListener('input', function () {
      var v = customAmount.value.replace(/[^\d.]/g, '');
      var dot = v.indexOf('.');
      if (dot !== -1) v = v.slice(0, dot + 1) + v.slice(dot + 1).replace(/\./g, '');
      var parts = v.split('.');
      var intPart = (parts[0] || '').slice(0, 5);
      var decPart = (parts[1] || '').slice(0, 2);
      v = parts.length > 1 ? intPart + '.' + decPart : intPart;
      customAmount.value = v;

      var n = parseFloat(v);
      if (!isNaN(n) && n > 0) {
        clearMenuPressed();
        amount = String(n);
        if (pickedAmount) pickedAmount.textContent = '¥' + amount;
        if (pickedName) pickedName.textContent = '自定义金额';
      } else {
        amount = '';
        if (pickedAmount) pickedAmount.textContent = '—';
        if (pickedName) pickedName.textContent = '自定义金额';
      }
    });
  }

  if (copyAmountBtn) {
    copyAmountBtn.addEventListener('click', function () {
      if (!amount) { toast('先选一个金额，或者自己填一个'); return; }
      copyText(amount).then(function (ok) {
        toast(ok ? '已复制 ¥' + amount + '，去付款吧' : '复制失败，请手动输入 ¥' + amount);
      });
    });
  }

  /* ---------- 支付宝链接复制 ---------- */
  var alipayLink = $('#alipayLink');
  var copyAlipayBtn = $('#copyAlipay');
  if (copyAlipayBtn && alipayLink) {
    copyAlipayBtn.addEventListener('click', function () {
      copyText(alipayLink.href).then(function (ok) {
        toast(ok ? '支付宝链接已复制' : '复制失败，请长按链接复制');
      });
    });
  }

  /* ---------- 微信二维码弹窗 ---------- */
  var qrDialog = $('#qrDialog');
  var qrOpen = $('#qrOpen');
  var qrClose = $('#qrClose');
  if (qrDialog && qrOpen) {
    qrOpen.addEventListener('click', function () {
      if (typeof qrDialog.showModal === 'function') qrDialog.showModal();
      else qrDialog.setAttribute('open', '');
    });
    if (qrClose) qrClose.addEventListener('click', function () { qrDialog.close(); });
    qrDialog.addEventListener('click', function (e) {
      if (e.target === qrDialog) qrDialog.close();
    });
  }

  /* ---------- 年份 ---------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
