/* Maj DM store: static premium 3D coin, no user rotation, compact top-up calculator. */
class MajDMStore extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        :host{display:block;color:#fff;font-family:var(--site-font);background:transparent}
        *{box-sizing:border-box}button,input,a{font:inherit}button{cursor:pointer}a{color:inherit;text-decoration:none}
        button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #ff72a4;outline-offset:3px}
        .store-shell{width:min(1140px,94%);margin:auto;padding:28px 0 72px}
        .store-hero{width:min(930px,100%);margin:0 auto 24px;display:grid;grid-template-columns:minmax(0,1.06fr) minmax(300px,420px);gap:48px;align-items:center;min-height:360px}
        .store-copy{max-width:640px;padding-left:30px}
        .store-heading{font-size:clamp(54px,6vw,80px);line-height:.97;letter-spacing:-.065em;font-weight:950;font-family:var(--site-font);font-style:italic;margin:0 0 22px;text-shadow:0 18px 35px #0005}
        .store-heading span{color:#fff}
        .store-subcopy{max-width:600px;font-size:18px;color:#f4d9e3;margin:0;line-height:1.52}
        .coin-stage{height:430px;min-width:0;position:relative;display:flex;align-items:flex-end;justify-content:center;isolation:isolate;overflow:visible}
        .coin-stage:before{content:"";position:absolute;inset:auto 50% 52px;transform:translateX(-50%);width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,#ff2c7b55 0%,#ff0d670f 60%,transparent 78%);filter:blur(34px);z-index:-3;pointer-events:none}
        .coin-stage:after{content:"";position:absolute;inset:auto 50% 30px;transform:translateX(-50%);width:250px;height:44px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,17,103,.55) 0%,rgba(255,17,103,.18) 50%,rgba(255,17,103,0) 78%);filter:blur(12px);opacity:.72;z-index:-2;pointer-events:none;animation:shadow-breathe 6.4s ease-in-out infinite}
        .coin-hero-wrap{position:relative;z-index:1;width:min(100%,388px);display:flex;justify-content:center;align-items:flex-end;animation:coin-float 6.4s ease-in-out infinite}
        .coin-hero-wrap:before{content:"";position:absolute;inset:9% 9% 14% 9%;border-radius:50%;background:radial-gradient(circle at 30% 30%,rgba(255,255,255,.22),rgba(255,255,255,0) 35%),radial-gradient(circle at 50% 50%,rgba(255,34,112,.22),rgba(255,34,112,0) 65%);filter:blur(26px);opacity:.6;z-index:-1;animation:coin-glow 4.8s ease-in-out infinite}
        @keyframes coin-float{0%,100%{transform:translateY(0) rotate(-6deg)}50%{transform:translateY(-12px) rotate(-4deg)}}
        @keyframes shadow-breathe{0%,100%{transform:translateX(-50%) scale(1);opacity:.7}50%{transform:translateX(-50%) scale(.92);opacity:.52}}
        @keyframes coin-glow{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:.82;transform:scale(1.02)}}
        .topup-panel{scroll-margin-top:100px;width:min(930px,100%);margin:10px auto 0;padding:27px 29px;background:#120f12;border:1px solid #ffffff1a;border-radius:24px;box-shadow:var(--object-shadow)}
        .panel-heading{display:flex;gap:16px;align-items:center;margin-bottom:21px}
        .panel-coin{width:54px;height:54px;flex:0 0 54px;border-radius:50%;display:block;background:url('assets/maj-coin-face.png') center/cover;box-shadow:0 0 0 1px #fa2a7373}
        .panel-heading h2{font-size:24px;letter-spacing:-.045em;font-weight:950;margin:0 0 8px}
        .panel-heading p{margin:0;color:#a6a4a8;font-size:15px}
        label{display:block;color:#aaa7ab;font-size:14px;font-weight:900;letter-spacing:.06em;margin:18px 0 10px;text-transform:uppercase}
        .login-gate{width:100%;min-height:53px;display:flex;align-items:center;justify-content:space-between;gap:16px;text-align:left;background:#1f1f21;border:1px solid #333135;color:#aaa7ad;border-radius:11px;padding:14px 19px;font-size:17px;font-weight:750;transition:border-color .2s,color .2s}
        
        .login-gate span:last-child{color:#f94c8f;font-size:20px}
        .amount-input{appearance:textfield;-moz-appearance:textfield;width:100%;height:53px;background:#1d1d20;border:1px solid #323034;color:white;border-radius:11px;padding:0 18px;font-size:21px;font-weight:750}
        .amount-input::-webkit-outer-spin-button,.amount-input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
        .amount-input:focus{border-color:#fc468c;outline:none;box-shadow:0 0 0 3px #ff258623}
        .preset-amounts{display:flex;flex-wrap:wrap;gap:9px;margin:15px 0}
        .preset-amounts button{background:#1e1e20;color:white;border:1px solid #333134;border-radius:10px;padding:11px 16px;font-size:14px;font-weight:850;transition:border-color .2s,background .2s}
        .preset-amounts button:hover,.preset-amounts button[aria-pressed="true"]{border-color:#fc236f;background:#3a1225}
        .preset-bonus{padding:3px 6px;border-radius:6px;background:#fa347126;color:#ffa2c2;font-size:12px;font-weight:700}
        .calculated{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;column-gap:22px;min-height:116px;padding:24px 26px;border:1px solid #ffffff18;background:#19191a;border-radius:13px}
        .calculated-info{display:flex;flex-direction:column;justify-content:center;min-width:0}
        .calculated-label{color:#d1ccd0;font-weight:900;font-size:17px}
        .calculated-amount{display:flex;align-items:center;justify-content:flex-end;align-self:center;gap:14px;min-height:60px;font-size:clamp(29px,3vw,39px);font-weight:950;letter-spacing:-.03em;font-variant-numeric:tabular-nums;white-space:nowrap;line-height:1;margin:0;padding:0}
        .calculated-amount img{height:36px;width:36px;border-radius:50%;flex:0 0 36px;display:block;align-self:center}
        .bonus-result{margin:12px 0 0;color:#ffb9ce;font-size:14px;line-height:1.5;min-height:1.5em}
        .topup-action{margin:17px 0 0;width:100%;min-height:57px;border:0;border-radius:11px;background:#ef155d;color:white;font-size:20px;font-weight:950;transition:transform .2s,background .2s,box-shadow .2s}
        .topup-action:hover{transform:translateY(-2px);background:#ff2a70;box-shadow:var(--object-shadow)}
        .topup-notice{font-size:13px;color:#959095;line-height:1.65;margin:18px 0 0}
        .topup-notice a{color:#ff72a8;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;transition:color .2s}.topup-notice a:hover{color:#fff}
        .status{font-size:14px;line-height:1.6;color:#ffbfd4;margin:13px 0 0;min-height:1em}
        @media(max-width:850px){.store-shell{width:min(900px,94%);padding-top:32px}.store-hero{grid-template-columns:1fr;gap:8px;min-height:0}.store-copy{max-width:none;padding-left:23px}.store-heading{font-size:clamp(48px,10vw,72px)}.store-subcopy{font-size:16px}.coin-stage{height:330px;order:-1;align-items:center}.coin-hero-wrap{width:min(100%,320px)}.topup-panel{padding:25px 22px;margin-top:14px}}
        @media(max-width:530px){.store-copy{padding-left:17px}.store-heading{font-size:46px}.store-subcopy{font-size:14px}.panel-heading h2{font-size:22px}.panel-heading p{font-size:12px}.panel-coin{width:53px;height:53px;flex-basis:53px}.topup-panel{padding:22px 16px}.preset-amounts button{padding:11px 12px;font-size:12px}.calculated{grid-template-columns:1fr;row-gap:15px;padding:18px}.calculated-amount{font-size:28px;justify-content:flex-start}.coin-stage{height:270px}.coin-hero-wrap{width:min(100%,255px)}}
        /* Ruby coin. The two faces and the ribbed edge rotate as one object. */
        .coin-stage{height:388px;align-items:center}
        .coin-stage::before{width:255px;height:250px;bottom:72px;top:auto;opacity:.5;background:radial-gradient(circle,#c1135563 0%,#9f0c3821 54%,transparent 76%);filter:blur(34px)}
        .coin-stage::after{width:226px;height:28px;bottom:40px;opacity:.62;animation:none;transform:translateX(-50%);background:radial-gradient(ellipse at center,#c11357a0 0%,#7c07353b 50%,transparent 80%);filter:blur(19px)}
        .coin-hero-wrap{width:min(100%,344px);animation:none}
        .coin-hero-wrap::before{opacity:.24;animation:none;filter:blur(30px)}
        .store-coin{display:block;width:100%;aspect-ratio:1;background:url('assets/maj-coin-face.png') center/contain no-repeat}
        @media(prefers-reduced-motion:no-preference){.card-reveal-pending:not(:focus-within){opacity:.15}}
        @media(max-width:850px){.coin-stage{height:280px;align-items:center}.coin-hero-wrap{width:min(100%,260px)}.coin-stage::after{bottom:19px}}
        @media(max-width:530px){.coin-stage{height:246px}.coin-hero-wrap{width:min(100%,225px)}.coin-stage::after{bottom:18px}}
        @media(prefers-reduced-motion:reduce){
          .coin-model,.coin-face::after{animation:none}
        }

        .preset-amounts{flex-wrap:nowrap;gap:6px;overflow-x:auto}
        .preset-amounts button{flex:1 0 auto;white-space:nowrap;padding-inline:clamp(7px,1vw,12px)}
        .topup-action,.preset-amounts button {
          transition:transform .2s ease,background-color .2s ease,border-color .2s ease,box-shadow .24s ease,filter .24s ease;
        }
        .topup-action:is(:hover,:focus-visible),.preset-amounts button:is(:hover,:focus-visible):is(:hover,:focus-visible) {
          box-shadow:var(--button-glow);
          filter:var(--button-halo);
        }
        .preset-amounts {padding-block:14px;margin-block:1px;}
        [hidden]{display:none!important}
        .member-card,.history-card{max-width:930px;margin:22px auto;padding:clamp(20px,4vw,34px);border:1px solid #ff72943b;border-radius:22px;background:#120f12;box-shadow:var(--object-shadow)}
        .member-card h1{margin:4px 0 20px;font-size:clamp(30px,5vw,54px);letter-spacing:-.04em}
        .member-row,.history-head{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
        .member-row strong{font-size:24px}.member-card p,.history-card p{color:#d4baca}
        .member-card button,.history-card button{border:1px solid #9c3961;border-radius:9px;background:#381526;color:white;padding:9px 13px;cursor:pointer}
        .pay-methods{border:0;padding:0;margin:22px 0}.pay-methods legend{margin-bottom:12px;font-weight:700}
        .methods-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
        .methods-grid label{position:relative;display:flex;align-items:center;gap:12px;min-height:58px;box-sizing:border-box;margin:0;padding:10px 16px;border:1px solid #303030;border-radius:14px;background:#1c1c1c;color:white;font-size:14px;font-weight:700;letter-spacing:normal;text-transform:none;cursor:pointer;transition:border-color .2s,background-color .2s}
        .methods-grid input{position:absolute;width:1px;height:1px;opacity:0}
        .method-icon{display:grid;place-items:center;flex:0 0 32px;height:32px;border-radius:10px;background:#252525;font:700 15px var(--site-font)}
        .method-icon.sbp{font-size:10px}
        .methods-grid label:hover{border-color:#69535c}
        .methods-grid label:has(:checked){border-color:#f20b60;background:#2b111b}
        .methods-grid label:has(:focus-visible){outline:2px solid #ff9bbc;outline-offset:2px}
        @media(max-width:480px){.methods-grid{grid-template-columns:1fr}}
        .member-payment input{accent-color:#ef1665}.member-payment a{color:#ff9ac2;text-decoration:underline}
        .account-actions{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:22px}
        :host([profile]) :is(.member-card,.history-card,.preset-amounts) button,:host([profile]) .topup-action{background:#df0d59;color:white;border:1px solid #ff5b99;border-radius:12px;font-weight:700;transition:box-shadow .25s,background .25s}
        :host([profile]) button:is(:hover,:focus-visible){box-shadow:0 0 22px #ff286b65}
        :host([profile]) .preset-amounts button.active{outline:2px solid #ffc4dc;outline-offset:1px}
        .account-actions{margin:36px auto 8px;gap:12px;flex-wrap:nowrap;overflow-x:auto;padding:14px 10px;justify-content:safe center}
        :host([profile]) .account-actions button{min-height:48px;padding:12px clamp(12px,2vw,24px);flex:0 0 auto;white-space:nowrap;font-weight:800;background:linear-gradient(115deg,#fa216d,#d80854);border-color:#ff5091;transition:box-shadow .25s,transform .25s}
        :host([profile]) .account-actions button:not(:disabled):hover{box-shadow:0 4px 18px #ff17655e;transform:translateY(-1px)}
        .account-actions button:disabled{opacity:.45;cursor:default}
        @media(max-width:620px){.account-actions{justify-content:flex-start}}
        .member-card{padding:clamp(26px,5vw,56px)}
        .account-actions{margin-top:48px;gap:16px}
        p,small{font-weight:400}h1,h2,h3{font-weight:800}
        .security-row{display:flex;align-items:center;gap:14px;padding:18px 0;border-bottom:1px solid #ffffff14}.security-row b{display:grid;place-items:center;width:38px;height:38px;border-radius:12px;background:#555dac}.security-row:nth-of-type(2) b{background:#b66611}.security-row:nth-of-type(3) b{background:#2c8151}
        .security-row small{display:block;color:#c9bac4;margin-top:4px}.security-row button{margin-left:auto}.security-form{margin:20px 0}.security-form input{display:block;width:100%;max-width:420px;margin:7px 0 12px;border:1px solid #50434d;border-radius:8px;padding:10px;color:white;background:#221c22}.secret-key{overflow-wrap:anywhere;user-select:all}.security-status:empty{display:none}
        .payments #historyStatus{text-align:center;padding:22px 0}
        .checkout-label{display:block;color:#aaa7ab;font-size:14px;font-weight:900;letter-spacing:.06em;margin:19px 0 9px;text-transform:uppercase}
        .checkout-help{margin:8px 0 0;color:#b5a7af;font-size:13px;line-height:1.55}
        .checkout-account-link{display:inline-flex;align-items:center;justify-content:center;min-height:39px;margin:10px 0 0;padding:7px 18px;border:1px solid #f526744d;border-radius:9px;background:#32121f;color:#ff9abc;font-size:13px;font-weight:900;text-decoration:none}
        .checkout-account-link:hover{background:#48172c;border-color:#f52674}
        #checkoutLogin[readonly]{cursor:pointer}
        .checkout-methods{margin:20px 0 12px}
        .checkout-methods legend{font-size:15px;margin-bottom:12px;color:#fff}
        .order-summary{margin:20px 0 0;padding:18px 20px;border:1px solid #ff77a039;background:#20161c;border-radius:13px}
        .order-summary h3{margin:0 0 13px;font-size:18px;color:#fff}
        .order-summary-row{display:flex;justify-content:space-between;align-items:flex-start;gap:12px;color:#c7b9c1;font-size:14px;line-height:1.6;margin:7px 0}
        .order-summary-row strong{color:#fff;text-align:right;font-size:15px}
        .order-summary-row .summary-coins{display:inline-flex;align-items:center;justify-content:flex-end;gap:8px;white-space:nowrap}
        .summary-coins img{display:block;width:27px;height:27px;object-fit:contain;flex:0 0 27px;border-radius:50%}
        .funpay-icon{background:#1e4631;color:#93ffc2}
        .funpay-action{display:flex;align-items:center;justify-content:center;text-align:center}
        .funpay-action:hover{color:#fff}
        .order-summary-row.total{padding-top:12px;margin-top:12px;border-top:1px solid #ffffff20;font-weight:800;color:#fff}
        .order-summary-row.total strong{font-size:21px}
        .checkout-consent{display:flex;align-items:flex-start;gap:11px;margin:17px 0 4px;color:#d4c6ce;font-size:13px;line-height:1.6;text-transform:none;font-weight:500;letter-spacing:normal;cursor:pointer}
        .checkout-consent input{margin-top:4px;flex-shrink:0;accent-color:#ef1665}
        .checkout-consent a,.checkout-help a{color:#ff95ba;text-decoration:underline}
        .checkout-demo-tag{font-size:13px;font-weight:700;color:#ffc1d8;margin:-4px 0 16px;}
        .checkout-label + input{max-width:none}
        .topup-action:disabled{opacity:.55;cursor:not-allowed}

        .secure-input{display:block;position:relative;width:min(100%,420px)}.secure-input input{padding-right:44px}
        :host([profile]) .security .secure-eye{position:absolute;inset:0 0 0 auto;width:42px;padding:0;display:grid;place-items:center;background:none;border:0;box-shadow:none;color:#d8bccb}
        .secure-eye[hidden]{display:none!important}.secure-eye svg{width:19px;height:19px}.secure-eye[aria-pressed=false] .eye-slash{display:none}
        :host :is(.topup-action,.preset-amounts button,.account-actions button,.history-card button):not(.secure-eye){transition:var(--action-transition)}
        :host :is(.topup-action,.preset-amounts button,.account-actions button,.history-card button):not(.secure-eye):not(:disabled):is(:hover,:focus-visible){box-shadow:var(--button-glow)!important;filter:var(--button-halo);transform:translateY(-3px)}
      .security-row>b{padding:0;margin:0;line-height:1;text-align:center;flex:0 0 38px}.security-row>b svg{display:block;width:18px;height:18px}</style>
      <div class="store-shell">
        <section class="member-card" hidden>
          
          <input id="avatarFile" type="file" accept="image/jpeg,image/png,image/webp" hidden><span id="avatarStatus" role="status"></span>
          <div class="account-actions"><button id="editAvatar">Сменить аватар</button><button id="downloadCard">Скачать карточку</button><button id="logout">Выйти</button></div>
        </section>
        <section class="store-hero" aria-labelledby="store-title">
          <div class="store-copy">
            <h1 class="store-heading" id="store-title">Пополнить<br><span>Maj Coin</span></h1>
            <p class="store-subcopy">Зачисления на аккаунт поступают обычно за несколько минут. Потратить донатную валюту вы можете в игре в F2.</p>
          </div>
          <div class="coin-stage" aria-hidden="true">
            <div class="coin-hero-wrap">
              <canvas class="store-coin" width="520" height="520"></canvas>
            </div>
          </div>
        </section>
        <section class="topup-panel" aria-labelledby="topup-title">
          <div class="panel-heading"><span class="panel-coin" aria-hidden="true"></span><div><h2 id="topup-title">Пополнение баланса</h2><p>Курс 1 ₽ = 2 Maj Coin · от 50 до 150 000 ₽</p></div></div>
          <p id="selectedPack" role="status" hidden></p>
          <p class="checkout-help"><strong>Что покупаете:</strong> Maj Coin — цифровая валюта сервера Maj DM. Её можно использовать только внутри Maj DM для приобретения игровых товаров и возможностей через <strong>F2 → Магазин</strong>. Это не реальные деньги; вывести или обменять их на рубли нельзя.</p>
          <label class="checkout-label" for="checkoutLogin">ЛОГИН ИГРОВОГО АККАУНТА</label>
          <input class="amount-input" id="checkoutLogin" type="text" autocomplete="off" maxlength="32" placeholder="Войдите в аккаунт" readonly required>
          <a class="checkout-account-link" id="loginGate" href="#account">ВОЙТИ ↗</a>
          <label class="checkout-label" for="checkoutEmail">EMAIL ПОКУПАТЕЛЯ</label>
          <input class="amount-input" id="checkoutEmail" type="email" autocomplete="email" inputmode="email" maxlength="254" placeholder="name@example.com" required>
          <label for="amountInput">СУММА ПОПОЛНЕНИЯ, ₽</label>
          <input class="amount-input" id="amountInput" type="number" inputmode="decimal" min="50" max="150000" step="0.5" value="1000" aria-describedby="amountStatus">
          <div class="preset-amounts" role="group" aria-label="Сумма пополнения">
            <button type="button" data-value="100">100 ₽</button>
            <button type="button" data-value="500">500 ₽</button>
            <button type="button" data-value="1000" aria-pressed="true">1 000 ₽</button>
            <button type="button" data-value="5000">5 000 ₽</button>
            <button type="button" data-value="10000">10 000 ₽</button>
            <button type="button" data-value="20000">20 000 ₽</button>
            <button type="button" data-value="50000">50 000 ₽</button>
          </div>
          <div class="calculated"><div class="calculated-info"><span class="calculated-label">Вы получите</span><p class="bonus-result" id="bonusResult">Без бонуса при текущей сумме.</p></div><strong class="calculated-amount"><span id="coinResult">2 000</span><img src="assets/maj-coin-face.png" alt="Maj Coin"></strong></div>
          <div id="plategaMethods" class="checkout-methods">
            <fieldset class="pay-methods"><legend>Способы оплаты</legend><div class="methods-grid">
              <label><input type="radio" name="method" value="СБП" checked><span class="method-icon sbp" aria-hidden="true">СБП</span>СБП</label>
              <label><input type="radio" name="method" value="Криптовалюта"><span class="method-icon" aria-hidden="true">₮</span>Криптовалюта</label>
              <label><input type="radio" name="method" value="CryptoBot"><span class="method-icon" aria-hidden="true">₿</span>CryptoBot</label>
              <label><input type="radio" name="method" value="xRocket"><span class="method-icon" aria-hidden="true">◉</span>xRocket</label>
            </div></fieldset>
          </div>
          <div id="alternativeMethods" class="checkout-methods" hidden>
            <fieldset class="pay-methods"><legend>Способы оплаты</legend><div class="methods-grid">
              <label><input type="radio" name="funpayMethod" value="FunPay" checked><span class="method-icon funpay-icon" aria-hidden="true">F</span>FunPay</label>
            </div></fieldset>
          </div>
          <div class="order-summary" aria-live="polite">
            <h3>Ваш заказ</h3>
            <div class="order-summary-row"><span>Товар</span><strong>Пополнение Maj Coin</strong></div>
            <div class="order-summary-row"><span>На аккаунт</span><strong id="summaryAccount">Войдите в аккаунт</strong></div>
            <div class="order-summary-row"><span>К зачислению</span><strong class="summary-coins"><span id="summaryCoins">2 000</span><img src="assets/maj-coin-face.png" alt="Maj Coin" width="27" height="27"></strong></div>
            <div class="order-summary-row"><span>Способ оплаты</span><strong id="summaryMethod">СБП</strong></div>
            <div class="order-summary-row total"><span>Итого к оплате</span><strong id="summaryPrice">1 000 ₽</strong></div>
          </div>
          <label class="checkout-consent"><input type="checkbox" id="payConsent"><span>Я ознакомился(-ась) с <a href="docs/majdm-user-agreement.pdf?v=20261127" target="_blank" rel="noopener noreferrer">пользовательским соглашением</a> и <a href="docs/majdm-privacy-policy.pdf?v=20261127" target="_blank" rel="noopener noreferrer">политикой конфиденциальности</a> и принимаю условия покупки.</span></label>
          <button type="button" class="topup-action" id="topupAction">ОПЛАТИТЬ 1 000 ₽</button>
          <a class="topup-action funpay-action" id="funpayAction" href="https://funpay.com/users/8528474/" target="_blank" rel="noopener noreferrer" title="Открыть профиль продавца на FunPay и выбрать предложение" hidden>ПЕРЕЙТИ НА FUNPAY ↗</a>
          <p class="status" id="amountStatus" role="status" aria-live="polite"></p>
          <p class="topup-notice">Зачисление обычно за несколько минут, не позднее 24 часов. Оплачивая, вы принимаете <a href="docs/majdm-user-agreement.pdf?v=20261127" target="_blank" rel="noopener noreferrer">оферту</a> и <a href="docs/majdm-privacy-policy.pdf?v=20261127" target="_blank" rel="noopener noreferrer">политику конфиденциальности</a>. Условия <a href="#buyers/delivery">доставки</a> и <a href="#buyers/returns">возврата</a>.</p>
        </section>
        <section class="history-card security" hidden><h2>Безопасность</h2>
          <div class="security-row"><b aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="10" cy="10" r="3"/><path d="M13 7v5q1 3 4 0a7 7 0 1 0-4 5"/></svg></b><div><strong>Почта</strong><small id="mailInfo"></small></div><button data-security="email">Сменить</button></div>
          <div class="security-row"><b aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M10 2v16M3 6l14 8M3 14l14-8"/></svg></b><div><strong>Пароль</strong><small>Вход в кабинет Maj DM</small></div><button data-security="password">Сменить</button></div>
          <div class="security-row"><b aria-hidden="true"><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M16 6a7 7 0 1 0 1 5h-7"/></svg></b><div><strong>Google Authenticator</strong><small id="otpInfo"></small></div><button data-security="totp"></button></div>
          <div class="security-row"><b aria-hidden="true">↪</b><div><strong>Активные сессии</strong><small>Завершить вход на сайте и в игре</small></div><button data-security="revoke">Завершить все</button></div>
          <form class="security-form" hidden><h3></h3><label>Текущий пароль<input name="current" type="password" required autocomplete="current-password"></label>
          <label class="new-value"><span></span><input name="replacement" required></label><div class="otp-qr" hidden></div><p class="secret-key"></p><label class="otp-code">Код из приложения<input name="code" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code"></label>
          <button type="submit">Сохранить</button> <button type="button" class="cancel-security">Отмена</button></form><p role="status" class="security-status"></p></section>
        <section class="history-card payments" hidden><div class="history-head"><h2>Мои пополнения</h2><button id="refreshHistory">Обновить</button></div><p id="historyStatus" role="status">Пополнений пока нет.</p></section>
      </div>`;

    const profile = this.hasAttribute('profile');
    root.querySelector('.topup-panel').hidden = profile;
    if (profile) {
      const identity = document.createElement('maj-player-card');
      root.querySelector('.member-card').prepend(identity);
    }
    if (!profile) renderStoreCoin(root.querySelector('.store-coin'));
    const amount = root.getElementById('amountInput');
    const total = root.getElementById('coinResult');
    const bonusResult = root.getElementById('bonusResult');
    const status = root.getElementById('amountStatus');
    const gate = root.getElementById('loginGate');
    const checkoutLogin = root.getElementById('checkoutLogin');
    const checkoutEmail = root.getElementById('checkoutEmail');
    const plategaMethods = root.getElementById('plategaMethods');
    const alternativeMethods = root.getElementById('alternativeMethods');
    const summaryAccount = root.getElementById('summaryAccount');
    const summaryCoins = root.getElementById('summaryCoins');
    const summaryMethod = root.getElementById('summaryMethod');
    const summaryPrice = root.getElementById('summaryPrice');
    const action = root.getElementById('topupAction');
    const funpayAction = root.getElementById('funpayAction');
    const choices = [...root.querySelectorAll('[data-value]')];
    const tiers = [
      { min: 50000, rate: 0.25, label: '+25%' },
      { min: 20000, rate: 0.15, label: '+15%' },
      { min: 10000, rate: 0.10, label: '+10%' },
      { min: 5000, rate: 0.05, label: '+5%' }
    ];

    function getTier(value) { return tiers.find(t => value >= t.min) || null; }
    for (const button of choices) {
      const tier = getTier(Number(button.dataset.value));
      if (!tier) continue;
      const badge = document.createElement('span');
      badge.className = 'preset-bonus';
      badge.textContent = tier.label;
      button.append(' ', badge);
    }

    let displayed = 0;
    let target = null;
    let visibleTotal = false;
    let countFrame = 0;
    const format = new Intl.NumberFormat('ru-RU');
    const selectedPack = root.getElementById('selectedPack');
    this.addEventListener('select-premium-pack', event => {
      const {name, price} = event.detail;
      selectedPack.textContent = name + ' набор · ' + format.format(price) + ' Maj Coin. Для покупки набора сначала пополните баланс, а затем оформите его в игре (F2 → Магазин).';
      selectedPack.hidden = false;
      amount.value = price / 2;
      syncAmount();
      amount.focus({preventScroll:true});
      root.querySelector('.topup-panel').scrollIntoView({
        block:'start', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
    });
    function animateTotal() {
      cancelAnimationFrame(countFrame);
      if (target === null || !visibleTotal) return;
      const start = displayed;
      const began = performance.now();
      function tick(now) {
        const t = Math.min(1, (now - began) / 620);
        displayed = Math.round(start + (target - start) * (1 - (1-t)**3));
        total.textContent = format.format(displayed);
        if (t < 1) countFrame = requestAnimationFrame(tick);
      }
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        displayed = target;
        total.textContent = format.format(target);
      } else countFrame = requestAnimationFrame(tick);
    }
    new IntersectionObserver(([entry]) => {
      visibleTotal = entry.isIntersecting;
      if (!visibleTotal) displayed = 0;
      animateTotal();
    }).observe(total);
    function syncCheckoutSummary(value, grand) {
      const large = value > 10000;
      plategaMethods.hidden = large;
      alternativeMethods.hidden = !large;
      action.hidden = large;
      funpayAction.hidden = !large;
      action.disabled = false;
      const method = root.querySelector('[name=method]:checked')?.value || 'СБП';
      summaryAccount.textContent = checkoutLogin.value.trim() || 'Войдите в аккаунт';
      summaryCoins.textContent = format.format(grand);
      summaryMethod.textContent = large ? 'FunPay' : method;
      summaryPrice.textContent = format.format(value) + ' ₽';
      action.textContent = 'ОПЛАТИТЬ ' + format.format(value) + ' ₽';
    }
    function syncAmount() {
      const value = Number(amount.value);
      const valid = amount.value.trim() !== '' && Number.isInteger(value * 2) && value >= 50 && value <= 150000;
      choices.forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.value) === value)));
      if (!valid) {
        cancelAnimationFrame(countFrame); target = null; displayed = 0; total.textContent = '—';
        bonusResult.textContent = '';
        status.textContent = 'Введи сумму от 50 до 150 000 ₽ с шагом 0,50 ₽.';
        summaryCoins.textContent = '—';
        summaryPrice.textContent = '—';
        action.textContent = 'ОПЛАТИТЬ';
        action.disabled = true;
        action.hidden = false;
        funpayAction.hidden = true;
        plategaMethods.hidden = true;
        alternativeMethods.hidden = true;
        return false;
      }
      const base = value * 2;
      const tier = getTier(value);
      const bonus = tier ? Math.floor(base * tier.rate) : 0;
      const grand = base + bonus;
      if (target !== grand) { target = grand; animateTotal(); }
      bonusResult.textContent = tier
        ? `Бонус за пополнение: +${bonus.toLocaleString('ru-RU')} Maj Coin (${tier.label}).`
        : 'Без бонуса при текущей сумме.';
      syncCheckoutSummary(value, grand);
      status.textContent = '';
      return true;
    }

    const settings=root.querySelector('.security-form');
    let secret='', mode='', owner='';
    const statusText=root.querySelector('.security-status');
    const eyes=[];
    for(const field of [settings.elements.current,settings.elements.replacement]){
      const wrap=document.createElement('span');wrap.className='secure-input';
      field.after(wrap);wrap.append(field);
      const eye=document.createElement('button');eye.type='button';eye.className='secure-eye';
      eye.innerHTML=document.querySelector('.password-eye svg').outerHTML;
      wrap.append(eye);
      function visibility(show){
        field.type=show?'text':'password';
        eye.setAttribute('aria-label',show?'Скрыть пароль':'Показать пароль');
        eye.setAttribute('aria-pressed',String(show));
      }
      eye.onclick=e=>{e.preventDefault();visibility(field.type==='password');};
      eyes.push(()=>visibility(false));
    }
    function closeSettings(){
      eyes.forEach(reset=>reset());
      settings.hidden=true;settings.reset();secret='';mode='';
      settings.querySelector('.secret-key').textContent='';
      settings.querySelector('.otp-qr').replaceChildren();settings.querySelector('.otp-qr').hidden=true;
    }
    function syncSecurity(){
      const u=MajLocalAccount.current();
      if(!u || !profile) return;
      root.getElementById('mailInfo').textContent=u.email ? u.email.replace(/^(.{1,2})[^@]*@/,'$1••••@')+(u.emailVerified?' · подтверждена':' · не подтверждена') : 'Адрес не указан';
      root.getElementById('otpInfo').textContent=u.twoFactor?'Подключён · вход по коду':'Не подключён';
      root.querySelector('[data-security=totp]').textContent=u.twoFactor?'Отключить':'Подключить';
    }
    for(const btn of root.querySelectorAll('[data-security]')) btn.onclick=async()=>{
      const u=MajLocalAccount.current();if(!u)return;
      closeSettings();owner=u.login;mode=btn.dataset.security;statusText.textContent='';
      btn.closest('.security-row').after(settings);settings.after(statusText);
      settings.hidden=false;
      settings.querySelector('h3').textContent=mode==='revoke'?'Завершить все сессии':mode==='totp'?btn.textContent+' Google Authenticator':mode==='email'?'Изменить почту':'Изменить пароль';
      settings.querySelector('.new-value').hidden=settings.elements.replacement.disabled=mode==='totp'||mode==='revoke';
      settings.querySelector('.new-value span').textContent=mode==='email'?'Новая почта':'Новый пароль';
      settings.elements.replacement.type=mode==='email'?'email':'password';
      settings.elements.replacement.nextElementSibling.hidden=mode!=='password';
      settings.elements.replacement.autocomplete=mode==='email'?'email':'new-password';
      settings.querySelector('.otp-code').hidden=settings.elements.code.disabled=!(mode==='totp'||u.twoFactor);
      settings.elements.code.required=u.twoFactor;
      settings.elements.code.removeAttribute('pattern');settings.elements.code.maxLength=32;
      if(mode==='totp'&&!u.twoFactor){
        settings.querySelector('.secret-key').textContent='Введи текущий пароль и нажми «Сохранить», чтобы получить ключ.';
      }
            if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        settings.getAnimations().forEach(animation=>animation.cancel());
        settings.animate([{height:'0px',opacity:0,overflow:'clip'},{height:settings.scrollHeight+'px',opacity:1,overflow:'clip'}],{duration:320,easing:'cubic-bezier(.22,.75,.25,1)'});
      }
      settings.elements.current.focus({preventScroll:true});
    };
    settings.querySelector('.cancel-security').onclick=closeSettings;
    settings.onsubmit=async e=>{
      e.preventDefault();
      const submit=settings.querySelector('[type=submit]');if(submit.disabled)return;submit.disabled=true;
      try{
        if(mode==='totp'&&!MajLocalAccount.current().twoFactor&&!secret){
          const setup=await MajLocalAccount.request('totp-begin',{password:settings.elements.current.value});secret=setup.secret;settings.querySelector('.secret-key').textContent='Ключ для ручного ввода: '+secret;
          let qrFailed=false;try{window.MajAccountQR.render(settings.querySelector('.otp-qr'),setup.url);}catch(_){qrFailed=true;}
          settings.elements.code.required=true;statusText.textContent=(qrFailed?'Введи ключ в приложение вручную.':'Отсканируй QR-код в Google Authenticator.')+' Затем введи код из приложения и нажми «Сохранить» ещё раз.';return;
        }
        const result=await MajLocalAccount.updateSecurity(owner,settings.elements.current.value,mode,mode==='totp'?secret:settings.elements.replacement.value,settings.elements.code.value);
        if(mode==='email'||mode==='password'){MajEmailVerification.open(result,()=>{statusText.textContent=mode==='password'?'Пароль изменён. Войди снова.':'Почта подтверждена. Войди снова.';});}
        closeSettings();statusText.textContent=result.codes?'Сохрани резервные коды в безопасном месте: '+result.codes.join('  '):(mode==='email'||mode==='password')?'Введи код из письма.':'Настройки сохранены.';
      }catch(err){statusText.textContent=err.message;}finally{submit.disabled=false;}
    };
    document.addEventListener('maj-security-changed',syncSecurity);
    function syncLogin() {
      closeSettings();statusText.textContent='';syncSecurity();
      const user = MajLocalAccount.current();
      root.querySelector('.store-hero').hidden = profile;
      for (const selector of ['.member-card','.security','.payments']) root.querySelector(selector).hidden = !profile || !user;
      if (window.MAJ_PLATEGA_DEMO) root.querySelector('.security').hidden = true;
      root.getElementById('historyStatus').textContent = 'Пополнений пока нет.';
      if(user) {
        checkoutLogin.value = user.login || '';
        checkoutLogin.placeholder = 'Игровой логин';
        checkoutEmail.value = user.email || '';
      } else {
        // Не позволяем произвольно вводить ник игрока и привязывать платёж к чужому аккаунту.
        checkoutLogin.value = '';
        checkoutLogin.placeholder = 'Войдите в аккаунт';
        checkoutEmail.value = '';
      }
      checkoutLogin.readOnly = true;
      gate.hidden = !!user;
      root.getElementById('payConsent').checked = false;
      status.textContent = '';
      syncAmount();
    }

    function requestLogin(){
      status.textContent = 'Для пополнения войдите в аккаунт.';
      document.dispatchEvent(new CustomEvent('maj-open-account',{detail:{returnTo:'store'}}));
    }
    checkoutLogin.addEventListener('click',()=>{if(!MajLocalAccount.current())requestLogin();});
    choices.forEach(b => b.addEventListener('click', () => { amount.value = b.dataset.value; syncAmount(); }));
    amount.addEventListener('input', syncAmount);
    checkoutLogin.addEventListener('input', () => {summaryAccount.textContent = checkoutLogin.value.trim() || 'Войдите в аккаунт';});
    root.querySelectorAll('[name=method]').forEach(item => item.addEventListener('change', syncAmount));
    action.addEventListener('click', () => {
      if (!syncAmount()) {amount.focus();return;}
      if (!MajLocalAccount.current()) {requestLogin();return;}
      if (!checkoutLogin.value.trim() || checkoutLogin.value.trim().length < 2) {
        status.textContent = 'Укажи игровой логин (не менее 2 символов).';checkoutLogin.focus();return;
      }
      if (!checkoutEmail.checkValidity()) {
        status.textContent = 'Введи корректный email покупателя.';checkoutEmail.focus();return;
      }
      const consent = root.getElementById('payConsent');
      if (!consent.checked) {status.textContent = 'Подтверди согласие с условиями покупки.';consent.focus();return;}
      const value = Number(amount.value);
      const method = root.querySelector('[name=method]:checked')?.value || 'СБП';
      status.textContent = window.MAJ_PLATEGA_DEMO ? 'Демонстрация оплаты: платёж не создаётся, деньги не списываются.' : 'Оплата пока недоступна. Деньги не списаны.';
    });
    funpayAction.addEventListener('click',event=>{
      if(window.MAJ_PLATEGA_DEMO){event.preventDefault();status.textContent='Демонстрация: переход к реальной покупке отключён.';return;}
      if (!MajLocalAccount.current()) { event.preventDefault(); requestLogin(); return; }
      const consent = root.getElementById('payConsent');
      if (!consent.checked) {
        event.preventDefault();
        status.textContent = 'Подтверди согласие с условиями покупки.';
        consent.focus();
      }
    });
    if(window.MAJ_PLATEGA_DEMO){
      const securityPanel=root.querySelector('.security');
      securityPanel.hidden=true;
      securityPanel.dataset.demoOnly='true';
      const lockSecurity=()=>{securityPanel.hidden=true;};
      document.addEventListener('maj-auth-changed',lockSecurity);
      root.getElementById('editAvatar').disabled=true;
      root.getElementById('downloadCard').disabled=true;
      const note=document.createElement('p');
      note.className='checkout-demo-tag';
      note.textContent='Тестовый режим: реальные платежи не проводятся';
      root.querySelector('.panel-heading').after(note);
    }
    const avatarFile = root.getElementById('avatarFile');
    const avatarStatus = root.getElementById('avatarStatus');
    root.getElementById('editAvatar').onclick = () => avatarFile.click();
    const downloadCard = root.getElementById('downloadCard');
    downloadCard.onclick = () => root.querySelector('maj-player-card')?.download();
    const syncDownload = () => {downloadCard.disabled = !MajLocalAccount.current()?.signature;};
    root.addEventListener('player-card-signed',syncDownload);
    document.addEventListener('maj-auth-changed',syncDownload);
    syncDownload();
    avatarFile.onchange = async () => {
      const file = avatarFile.files[0];
      const user = MajLocalAccount.current();
      avatarFile.value = '';
      if (!file || !user) return;
      if (!['image/jpeg','image/png','image/webp'].includes(file.type)) {
        avatarStatus.textContent = 'Выбери изображение JPG, PNG или WebP.';
        return;
      }
      const url = URL.createObjectURL(file);
      try {
        const image = new Image();
        image.src = url;
        await image.decode();
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 192;
        const side = Math.min(image.naturalWidth, image.naturalHeight);
        canvas.getContext('2d').drawImage(image, (image.naturalWidth-side)/2, (image.naturalHeight-side)/2, side, side, 0, 0, 192, 192);
        await MajLocalAccount.setAvatar(user.login, canvas.toDataURL('image/png'));

        avatarStatus.textContent = '';
      } catch {
        avatarStatus.textContent = 'Не удалось сохранить изображение. Попробуй другое.';
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    root.getElementById('logout').onclick = async () => {
      try{await MajLocalAccount.logout();}catch(e){avatarStatus.textContent=e.message;return;}
      location.hash = 'store';
    };
    root.getElementById('refreshHistory').onclick = () => { root.getElementById('historyStatus').textContent = 'Обновлено · пополнений пока нет.'; };
    document.addEventListener('maj-auth-changed', syncLogin);

    syncLogin();
    syncAmount();
    // Platega: пока нет серверного API, форма демонстрационная. FunPay: ссылка на профиль продавца.
    // При подключении Platega проверяйте лимит 10 000 ₽ и email НА СЕРВЕРЕ.
  }
}
function renderStoreCoin(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const texture = new Image();
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  let visible = false;
  let frame = 0;
  let previous = 0;
  let angle = -0.58;

  function draw(time) {
    frame = 0;
    if (motion.matches && previous) angle += Math.min(time - previous, 80) * Math.PI / 5600;
    previous = time;
    const radius = 210;
    const faceWidth = Math.max(.1, radius * Math.abs(Math.cos(angle)));
    const depth = 26 * Math.abs(Math.sin(angle));
    const faceX = Math.sin(angle) * Math.sign(Math.cos(angle)) * 26;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.save();
    ctx.translate(260, 260);
    ctx.rotate(-.14);

    // The projected cylinder has two elliptical ends joined by smooth tangents.
    const metal = ctx.createLinearGradient(0, -radius, 0, radius);
    for (const [position, color] of [[0,'#fff1f6'],[.09,'#dc6494'],[.26,'#81143a'],
      [.45,'#bc396c'],[.55,'#ffd6e5'],[.62,'#db6692'],[.83,'#701033'],[1,'#ef8cb1']]) {
      metal.addColorStop(position, color);
    }
    ctx.fillStyle = metal;
    ctx.beginPath();
    ctx.ellipse(depth, 0, faceWidth, radius, 0, -Math.PI / 2, Math.PI / 2);
    ctx.ellipse(-depth, 0, faceWidth, radius, 0, Math.PI / 2, 1.5 * Math.PI);
    ctx.closePath();
    ctx.fill();

    ctx.translate(faceX, 0);
    ctx.scale(faceWidth / radius, 1);
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, 2 * Math.PI);
    ctx.clip();
    ctx.drawImage(texture, -radius, -radius, radius * 2, radius * 2);
    const lightX = Math.sin(angle) * radius;
    const light = ctx.createLinearGradient(lightX - 170, -120, lightX + 170, 120);
    light.addColorStop(0, '#39031c24');
    light.addColorStop(.5, '#ffe5f125');
    light.addColorStop(1, '#35051935');
    ctx.fillStyle = light;
    ctx.fillRect(-radius, -radius, 2 * radius, 2 * radius);
    ctx.strokeStyle = '#ffb4ce';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
    if (visible && motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
  }

  function refresh() {
    cancelAnimationFrame(frame);
    previous = 0;
    if (!visible || document.hidden || !texture.naturalWidth) return;
    if (!motion.matches) angle = -.58;
    canvas.style.backgroundImage = 'none';
    frame = requestAnimationFrame(draw);
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(canvas);
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  texture.onload = refresh;
  texture.src = 'assets/maj-coin-face.png';
}
if (!customElements.get('maj-dm-store')) customElements.define('maj-dm-store', MajDMStore);

