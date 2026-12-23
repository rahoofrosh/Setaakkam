(() => {
  const C = SplitCore;
  const A = SetAkamAuth;
  const languages = [
    ['Malayalam','മലയാളം'],['Hindi','हिन्दी'],['Tamil','தமிழ்'],['English','English'],
    ['Telugu','తెలుగు'],['Kannada','ಕನ್ನಡ'],['Bengali','বাংলা'],['Marathi','मराठी'],
    ['Gujarati','ગુજરાતી'],['Punjabi','ਪੰਜਾਬੀ'],['Urdu','اردو'],['Assamese','অসমীয়া'],
    ['Odia','ଓଡ଼ିଆ'],['Konkani','कोंकणी'],['Kashmiri','کٲشُر'],['Nepali','नेपाली'],
    ['Sindhi','سنڌي'],['Sanskrit','संस्कृतम्'],['Bodo','बर’'],['Dogri','डोगरी'],
    ['Maithili','मैथिली'],['Manipuri','মৈতৈলোন্'],['Santali','ᱥᱟᱱᱛᱟᱲᱤ'],['Other','Other']
  ];
  const en = {
    home:'Home',groups:'Groups',activity:'Activity',settings:'Settings',welcome:'Welcome to Set Akkam',
    first:'Your first language',choose:'Choose your native language.',search:'Search languages',
    name:'Your name',nameHint:'Enter your name',continue:'Continue',sample:'Include a sample group to explore',
    tagline:'Shared expenses, made simple.',intro:'Keep track of shared bills with your friends and roommates.',
    appLanguage:'App language',translation:'Available in English and Malayalam.',hello:'Hello',
    overview:'Shared space overview',net:'Your net balance',owed:'You are owed',owe:'You owe',
    settled:'All settled up',yourGroups:'Your groups',recent:'Recent expenses',all:'View all',
    add:'Add expense',newGroup:'Create group',members:'members',paid:'Paid by',amount:'Amount',
    description:'Description',group:'Group',payer:'Paid by',split:'Split equally among',save:'Save expense',
    per:'per person',select:'Select at least one member.',cancel:'Cancel',close:'Close',
    groupName:'Group name',currency:'Currency',memberNames:'Other members',namesHint:'Names separated by commas',
    create:'Create group',balances:'Balances',settle:'Record payment',from:'From',to:'To',
    payment:'Payment recorded',record:'Record payment',expenses:'Expenses',noGroups:'No groups yet.',
    noExpenses:'No expenses yet.',noBalances:'Everyone is settled up.',back:'Back',profile:'Profile',
    saveProfile:'Save profile',local:'This prototype saves data in this browser on this device.',
    saved:'Saved',invalid:'Please complete all required fields with valid values.',
    sampleTag:'Sample',paymentTitle:'Record a payment',delete:'Delete expense',
    deleteWarning:'Delete this expense? Balances will be recalculated.',confirmDelete:'Delete',
    noPayments:'No payments to record.',paymentNote:'Record a payment already made outside the app.',
    date:'Date',category:'Category',other:'Other',rent:'Rent',groceries:'Groceries',
    bills:'Bills',travel:'Travel',food:'Food',paymentLog:'Payment',details:'Expense details',
    chooseGroup:'Create a group before adding an expense.',view:'View',remove:'Delete',done:'Done'
  };
  const ml = {
    home:'ഹോം',groups:'ഗ്രൂപ്പുകൾ',activity:'പ്രവർത്തനങ്ങൾ',settings:'ക്രമീകരണങ്ങൾ',welcome:'Set Akkam-ലേക്ക് സ്വാഗതം',
    first:'നിങ്ങളുടെ മാതൃഭാഷ',choose:'നിങ്ങളുടെ മാതൃഭാഷ തിരഞ്ഞെടുക്കുക.',search:'ഭാഷ തിരയുക',
    name:'നിങ്ങളുടെ പേര്',nameHint:'പേര് നൽകുക',continue:'തുടരുക',sample:'ഉദാഹരണ ഗ്രൂപ്പ് ഉൾപ്പെടുത്തുക',
    tagline:'പങ്കിട്ട ചെലവുകൾ എളുപ്പത്തിൽ.',intro:'സുഹൃത്തുക്കളുമായുള്ള ചെലവുകൾ രേഖപ്പെടുത്തുക.',
    appLanguage:'ആപ്പിന്റെ ഭാഷ',translation:'ഇംഗ്ലീഷും മലയാളവും ലഭ്യമാണ്.',hello:'നമസ്കാരം',
    overview:'പങ്കിട്ട ചെലവുകളുടെ അവലോകനം',net:'നിങ്ങളുടെ ബാലൻസ്',owed:'നിങ്ങൾക്ക് ലഭിക്കാനുള്ളത്',owe:'നിങ്ങൾ നൽകാനുള്ളത്',
    settled:'എല്ലാം തീർന്നു',yourGroups:'നിങ്ങളുടെ ഗ്രൂപ്പുകൾ',recent:'അടുത്തകാല ചെലവുകൾ',all:'എല്ലാം കാണുക',
    add:'ചെലവ് ചേർക്കുക',newGroup:'ഗ്രൂപ്പ് സൃഷ്ടിക്കുക',members:'അംഗങ്ങൾ',paid:'നൽകിയത്',amount:'തുക',
    description:'വിവരണം',group:'ഗ്രൂപ്പ്',payer:'നൽകിയത്',split:'തുല്യമായി പങ്കിടുക',save:'ചെലവ് സൂക്ഷിക്കുക',
    per:'ഒരാൾക്ക്',select:'ഒരു അംഗത്തെയെങ്കിലും തിരഞ്ഞെടുക്കുക.',cancel:'റദ്ദാക്കുക',close:'അടയ്ക്കുക',
    groupName:'ഗ്രൂപ്പിന്റെ പേര്',currency:'കറൻസി',memberNames:'മറ്റ് അംഗങ്ങൾ',namesHint:'പേരുകൾ കോമ ഉപയോഗിച്ച് വേർതിരിക്കുക',
    create:'ഗ്രൂപ്പ് സൃഷ്ടിക്കുക',balances:'ബാലൻസുകൾ',settle:'പണമടച്ചത് രേഖപ്പെടുത്തുക',from:'ആരിൽ നിന്ന്',to:'ആർക്ക്',
    payment:'പണമടച്ചത് രേഖപ്പെടുത്തി',record:'രേഖപ്പെടുത്തുക',expenses:'ചെലവുകൾ',noGroups:'ഗ്രൂപ്പുകളില്ല.',
    noExpenses:'ചെലവുകളില്ല.',noBalances:'എല്ലാവരുടെയും ബാലൻസ് തീർന്നു.',back:'തിരികെ',profile:'പ്രൊഫൈൽ',
    saveProfile:'പ്രൊഫൈൽ സൂക്ഷിക്കുക',local:'ഈ മാതൃക വിവരങ്ങൾ ഈ ബ്രൗസറിൽ സൂക്ഷിക്കുന്നു.',
    saved:'സൂക്ഷിച്ചു',invalid:'ആവശ്യമായ വിവരങ്ങൾ ശരിയായി നൽകുക.',
    sampleTag:'ഉദാഹരണം',delete:'ചെലവ് നീക്കുക',deleteWarning:'ഈ ചെലവ് നീക്കണോ? ബാലൻസ് വീണ്ടും കണക്കാക്കും.',
    confirmDelete:'നീക്കുക',noPayments:'രേഖപ്പെടുത്താൻ പണമടയ്ക്കലുകളില്ല.',paymentNote:'പുറത്ത് നൽകിയ പണം രേഖപ്പെടുത്തുക.',
    date:'തീയതി',category:'വിഭാഗം',other:'മറ്റുള്ളവ',rent:'വാടക',groceries:'പലചരക്ക്',
    bills:'ബില്ലുകൾ',travel:'യാത്ര',food:'ഭക്ഷണം',paymentLog:'പണമടയ്ക്കൽ',details:'ചെലവിന്റെ വിവരങ്ങൾ',
    chooseGroup:'ആദ്യം ഒരു ഗ്രൂപ്പ് സൃഷ്ടിക്കുക.',view:'കാണുക',remove:'നീക്കുക',done:'പൂർത്തിയായി'
  };
  const paths = {
    home:'<path d="M3 10l9-7 9 7v11H3z"/>',
    groups:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0112 0v3M16 5a3 3 0 010 6m2 3a5 5 0 013 5v2"/>',
    activity:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    settings:'<circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
    plus:'<path d="M12 5v14M5 12h14"/>',check:'<path d="M5 12l4 4L19 6"/>',
    close:'<path d="M6 6l12 12M18 6L6 18"/>',next:'<path d="M9 5l7 7-7 7"/>',
    back:'<path d="M15 5l-7 7 7 7"/>',search:'<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6"/>',
    wallet:'<rect x="3" y="6" width="18" height="15" rx="3"/><path d="M4 7V5l13-3v4m4 7h-6v4h6"/>',
    transfer:'<path d="M3 8h17l-4-4m5 12H4l4 4"/>'
  };
  const icon = n => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${paths[n] || paths.activity}</svg>`;
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const uid = () => globalThis.crypto?.randomUUID?.() || Date.now().toString(36)+Math.random().toString(36).slice(2);
  const today = () => { const d = new Date(); return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); };
  const storageKey = 'set-akam-v1';
  let state = { profile:null, groups:[] };
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey) || 'null');
    if (raw && raw.profile && Array.isArray(raw.groups)) state = raw;
  } catch (_) {}
  let page = 'home', selectedGroup = '', modal = '', selectedLanguage = 'Malayalam', selectedCurrency = '', lastFocus = null, toastTimer;
  const t = k => (state.profile?.ui === 'ml' ? ml[k] : en[k]) || en[k] || k;
  const digits = c => ['KWD','OMR','BHD'].includes(c) ? 3 : 2;
  const money = (n,c) => c+' '+(Math.abs(n)/10**digits(c)).toLocaleString('en-US',{minimumFractionDigits:digits(c),maximumFractionDigits:digits(c)});
  const groupBy = id => state.groups.find(g => g.id === id);
  const member = (g,id) => g.members.find(m => m.id === id)?.name || '—';
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); return true; }
    catch (_) { toast('Browser storage is unavailable. Changes may be lost.'); return false; }
  }
  function toast(msg) {
    const el = document.querySelector('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
  }
  function brand() { return `<div class="brand"><span class="brand-mark"><svg class="brand-link" viewBox="0 0 1024 1024" aria-hidden="true"><g transform="translate(512 512) rotate(-38)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="66"><path d="M45 -96H-112a88 88 0 0 0 0 176H-8" stroke="#D9F5E7"/><path d="M-45 96h157a88 88 0 0 0 0-176H8" stroke="#fff"/></g></svg></span>Set Akkam</div>`; }
  function nav() {
    return ['home','groups','activity','settings'].map(n => `<button data-nav="${n}" class="${page===n || (page==='detail' && n==='groups')?'active':''}">${icon(n)}<span>${t(n)}</span></button>`).join('');
  }
  function groupRow(g) {
    return `<button class="row" data-group="${esc(g.id)}">${groupTile(g)}<span class="row-body"><div class="row-title">${esc(g.name)}</div><div class="row-sub">${g.members.length} ${t('members')} · ${esc(g.currency)} ${g.sample?' · '+t('sampleTag'):''}</div></span><span class="row-end">${icon('next')}</span></button>`;
  }
  function groupTile(g) {
    return g.picture && /^data:image\/(png|jpeg);base64,/.test(g.picture)
      ? `<span class="tile group-photo"><img src="${g.picture}" alt=""></span>`
      : `<span class="tile">${icon('home')}</span>`;
  }
  function expenseRows(items) {
    if (!items.length) return `<div class="empty">${t('noExpenses')}</div>`;
    return items.map(({g,e},i) => `<button class="row" data-expense="${esc(e.id)}" data-gid="${esc(g.id)}"><span class="tile ${['gold','blue','rose',''][i%4]}">${icon('activity')}</span><span class="row-body"><div class="row-title">${esc(e.description)}</div><div class="row-sub">${t('paid')} ${esc(member(g,e.payer))} · ${esc(g.name)}</div></span><span class="row-end">${money(e.amount,g.currency)}</span></button>`).join('');
  }
  function allExpenses(groups) {
    return groups.flatMap(g => g.expenses.map(e => ({g,e}))).sort((a,b) => b.e.date.localeCompare(a.e.date) || b.e.created-a.e.created);
  }
  function panel(title,body,action='') {
    return `<section class="panel"><div class="panel-head"><h2>${title}</h2>${action}</div><div class="rows">${body}</div></section>`;
  }
  function button(label,action,kind='',symbol='plus') {
    return `<button class="btn ${kind}" data-action="${action}">${symbol?icon(symbol):''}${label}</button>`;
  }
  function home() {
    const totals = {};
    for (const g of state.groups) totals[g.currency] = (totals[g.currency]||0)+(C.balances(g).me||0);
    const currencies = Object.keys(totals);
    if (!currencies.includes(selectedCurrency)) selectedCurrency = currencies[0] || 'AED';
    const n = totals[selectedCurrency] || 0;
    return `<div class="topbar"><div><p class="eyebrow">Set Akkam</p><h1>${t('hello')}, ${esc(state.profile?.name || '')}</h1><p class="muted">${t('overview')}</p></div>${button(t('add'),'add')}</div>
      <section class="hero"><div class="hero-content"><div class="hero-label">${t('net')}</div><div class="amount">${money(n,selectedCurrency)}</div><p class="hero-note">${t(n>0?'owed':n<0?'owe':'settled')}</p>
      ${currencies.length>1?`<div class="hero-currencies">${currencies.map(c=>`<button class="currency-chip ${c===selectedCurrency?'active':''}" data-currency="${c}">${c}</button>`).join('')}</div>`:''}</div></section>
      <div class="dashboard-grid">${panel(t('yourGroups'),state.groups.length?state.groups.map(groupRow).join(''):`<div class="empty"><p>${t('noGroups')}</p>${button(t('newGroup'),'group','secondary')}</div>`,`<button class="link-btn" data-nav="groups">${t('all')}</button>`)}
      ${panel(t('recent'),expenseRows(allExpenses(state.groups).slice(0,6)),`<button class="link-btn" data-nav="activity">${t('all')}</button>`)}</div>`;
  }
  function groupsPage() {
    return `<div class="topbar"><div><p class="eyebrow">Set Akkam</p><h1>${t('groups')}</h1></div>${button(t('newGroup'),'group')}</div>`+
      panel(t('yourGroups'),state.groups.length?state.groups.map(groupRow).join(''):`<div class="empty">${t('noGroups')}</div>`);
  }
  function detailPage(g) {
    if (!g) { page='groups'; return groupsPage(); }
    const b = C.balances(g);
    const rows = g.members.map(m => `<button class="row" data-edit-member="${esc(m.id)}"><span class="tile">${esc(m.name.slice(0,1).toUpperCase())}</span><span class="row-body"><div class="row-title">${esc(m.name)}</div><div class="row-sub">${esc(m.role || (m.id==='me'?'Owner':'Member'))} · Settings</div></span><span class="row-end ${b[m.id]>0?'balance-positive':b[m.id]<0?'balance-negative':''}">${b[m.id]>0?'+':b[m.id]<0?'−':''}${money(b[m.id],g.currency)}</span></button>`).join('');
    const payments = g.settlements.map(s=>`<div class="row"><span class="tile">${icon('transfer')}</span><span class="row-body"><div class="row-title">${esc(member(g,s.from))} → ${esc(member(g,s.to))}</div><div class="row-sub">${t('paymentLog')} · ${esc(s.date)}</div></span><span class="row-end">${money(s.amount,g.currency)}</span></div>`).join('');
    return `<button class="back" data-nav="groups">${icon('back')}${t('back')}</button><div class="topbar"><div><p class="eyebrow">${t('group')} · ${esc(g.currency)}</p><h1>${esc(g.name)}</h1><p class="muted">${g.members.length} ${t('members')}</p></div>
      <div class="actions">${button('Group settings','group-settings','ghost','settings')}${button(t('settle'),'settle','secondary','transfer')}${button(t('add'),'add')}</div></div>
      <div class="dashboard-grid">${panel('Members',rows,`<button class="link-btn" data-action="add-member">+ Add member</button>`)}<div class="stack">${panel(t('expenses'),expenseRows(allExpenses([g])))}${payments?panel(t('paymentLog'),payments):''}</div></div>`;
  }
  function settingsPage() {
    return `<div class="topbar"><div><p class="eyebrow">Set Akkam</p><h1>${t('settings')}</h1></div></div>
      <section class="panel"><div class="panel-head"><h2>${t('profile')}</h2></div><form class="settings-form" data-form="settings">
      <label class="field">${t('name')}<input name="name" required maxlength="60" value="${esc(state.profile.name)}"></label>
      <label class="field">${t('first')}<select name="language">${languages.map(([a,b])=>`<option value="${a}" ${a===state.profile.language?'selected':''}>${a} · ${b}</option>`).join('')}</select></label>
      <label class="field">${t('appLanguage')}<select name="ui"><option value="en" ${state.profile.ui==='en'?'selected':''}>English</option><option value="ml" ${state.profile.ui==='ml'?'selected':''}>മലയാളം</option></select><small>${t('translation')}</small></label>
      <button class="btn" type="submit">${t('saveProfile')}</button><p class="notice">${t('local')}</p></form></section>
      <section class="panel settings-form"><h2>Account settings</h2><p class="muted">${esc(A.read()?.contact || '')}</p>
      <div class="actions"><button class="btn secondary" data-action="account">Edit account</button><button class="btn ghost" data-action="logout">Sign out</button></div></section>
      <p class="notice">Developed by #.z revolutionary</p>`;
  }
  function render() {
    document.documentElement.lang = state.profile?.ui === 'ml'?'ml':'en';
    const content = page==='home'?home():page==='groups'?groupsPage():page==='detail'?detailPage(groupBy(selectedGroup)):page==='activity'?
      `<div class="topbar"><div><p class="eyebrow">Set Akkam</p><h1>${t('activity')}</h1></div>${button(t('add'),'add')}</div>`+panel(t('expenses'),expenseRows(allExpenses(state.groups))):settingsPage();
    document.querySelector('#app').innerHTML = `<div class="shell"><aside class="sidebar">${brand()}<nav class="nav">${nav()}</nav>
      <div class="sidebar-bottom"><span class="tile">${esc(state.profile?.name?.slice(0,1) || 'S')}</span><div><strong>${esc(state.profile?.name || '')}</strong><small>${esc(state.profile?.language || '')}</small></div></div></aside>
      <header class="mobile-brand">${brand()}<button class="close" data-nav="settings" aria-label="${t('settings')}">${icon('settings')}</button></header>
      <main class="main">${content}</main><nav class="mobile-nav">${nav()}</nav></div>`;
  }
  function openDialog(kind,body,heading,wide=false) {
    if (!modal) lastFocus = document.activeElement;
    modal = kind;
    document.querySelector('#dialog-root').innerHTML = `<div class="overlay"><section role="dialog" aria-modal="true" aria-label="${esc(heading)}" class="dialog ${wide?'onboard':''}">${body}</section></div>`;
    document.body.style.overflow='hidden';
    document.querySelector('#app').inert = true;
    requestAnimationFrame(()=>document.querySelector('#dialog-root input, #dialog-root button, #dialog-root select')?.focus());
  }
  function closeDialog() {
    if(!A.signedIn())return;
    modal=''; document.querySelector('#dialog-root').innerHTML=''; document.body.style.overflow='';
    document.querySelector('#app').inert=false; lastFocus?.focus?.();
  }
  function dialogForm(kind,title,fields,submit) {
    openDialog(kind,`<div class="dialog-header"><h2>${title}</h2><button class="close" data-action="close" aria-label="${t('close')}">${icon('close')}</button></div>
      <form class="dialog-body" data-form="${kind}">${fields}<p class="form-error" role="alert"></p><button type="submit" class="btn full">${submit}</button></form>`,title);
  }
  function languageOptions(query='') {
    return languages.filter(a=>a.join(' ').toLowerCase().includes(query.toLowerCase())).map(([a,b])=>
      `<button type="button" class="language-option ${a===selectedLanguage?'selected':''}" data-language="${a}" aria-pressed="${a===selectedLanguage}"><span>${a}<small>${b}</small></span>${a===selectedLanguage?icon('check'):''}</button>`).join('');
  }
  function onboarding() {
    openDialog('onboard',`<div class="welcome-art"><div>${brand()}</div><div class="art-rings"><i></i><i></i><i></i>${icon('groups')}</div>
      <div><h2>Shared expenses,<br>made simple.</h2><p>Keep track of shared bills with your friends and roommates.</p></div></div>
      <form class="onboard-form" data-form="onboard"><p class="eyebrow">Set Akkam</p><h2>${state.profile?'Set up your account':'Create your account'}</h2><p class="muted">Sign up on this device to get started.</p>
      <label class="field">Your name<input name="name" required maxlength="60" placeholder="Enter your name"></label>
      <label class="field">Email or mobile number<input name="contact" required autocomplete="username" placeholder="you@example.com or +971…"></label>
      <label class="field">Password<input name="password" type="password" required minlength="8" autocomplete="new-password"></label>
      <p class="field">Your first language</p>
      <p class="muted">Choose your native language.</p>
      <label class="field"><input id="language-search" aria-label="Search languages" placeholder="Search languages"></label>
      <div class="language-list">${languageOptions()}</div>
      ${state.profile?'':`<label class="checkline"><input type="checkbox" name="sample" checked> Include a sample group to explore</label>`}
      <p class="notice">English and Malayalam app interfaces are available in Settings.</p>
      <p class="form-error" role="alert"></p><button type="submit" class="btn full">Sign up</button>
      ${state.profile?'':'<button type="button" class="link-btn" data-action="login">Already registered? Sign in</button>'}</form>`,'Welcome to Set Akkam',true);
    if(state.profile) {
      document.querySelector('[data-form="onboard"] [name="name"]').value=state.profile.name;
      selectedLanguage=state.profile.language;
      document.querySelector('.language-list').innerHTML=languageOptions();
    }
  }
  function groupForm() {
    dialogForm('group',t('newGroup'),`<label class="field">${t('groupName')}<input name="name" maxlength="60" required placeholder="Dubai Flat"></label>
      <label class="field">${t('currency')}<select name="currency">${['AED','SAR','QAR','KWD','OMR','BHD','INR','USD','EUR','GBP'].map(c=>`<option>${c}</option>`).join('')}</select></label>
      <p class="muted">Add members with an email or mobile number after creating the group.</p>`,t('create'));
  }
  function memberPicker(g) {
    return g.members.map(m=>`<button type="button" class="member-chip selected" data-member="${esc(m.id)}" aria-pressed="true">${esc(m.name)}</button>`).join('');
  }
  function expenseForm() {
    if (!state.groups.length) { toast(t('chooseGroup')); groupForm(); return; }
    const g = groupBy(selectedGroup) || state.groups[0];
    dialogForm('expense',t('add'),`<label class="field">${t('group')}<select name="gid" id="expense-group">${state.groups.map(x=>`<option value="${esc(x.id)}" ${x.id===g.id?'selected':''}>${esc(x.name)} · ${esc(x.currency)}</option>`).join('')}</select></label>
      <label class="field">${t('amount')} (${esc(g.currency)})<input name="amount" inputmode="decimal" required placeholder="0.00" id="amount-input"></label>
      <label class="field">${t('description')}<input name="description" required maxlength="80" placeholder="${t('groceries')}"></label>
      <label class="field">${t('category')}<select name="category">${['groceries','rent','bills','travel','food','other'].map(k=>`<option value="${k}">${t(k)}</option>`).join('')}</select></label>
      <label class="field">${t('payer')}<select name="payer" id="payer">${g.members.map(m=>`<option value="${esc(m.id)}">${esc(m.name)}</option>`).join('')}</select></label>
      <label class="field">${t('date')}<input type="date" name="date" value="${today()}" required></label>
      <p class="field">${t('split')}</p><div id="participants" class="member-picker">${memberPicker(g)}</div><div class="split-preview" id="preview">—</div>`,t('save'));
  }
  function updatePreview() {
    const f = document.querySelector('[data-form="expense"]'); if (!f) return;
    const g=groupBy(f.elements.gid.value), n=C.parseAmount(f.elements.amount.value,digits(g?.currency));
    const count=f.querySelectorAll('[data-member].selected').length;
    document.querySelector('#preview').textContent = !count?t('select'):n && g?`${money(Math.floor(n/count),g.currency)}${n%count?' – '+money(Math.ceil(n/count),g.currency):''} ${t('per')}`:'—';
  }
  function settleForm() {
    const g=groupBy(selectedGroup); if (!g) return;
    const transfers=C.transfers(g);
    if (!transfers.length) { toast(t('noPayments')); return; }
    dialogForm('settle',t('settle'),`<p class="muted">${t('paymentNote')}</p><label class="field">${t('paymentLog')}<select name="transfer">${transfers.map((s,i)=>`<option value="${i}">${esc(member(g,s.from))} → ${esc(member(g,s.to))} · ${money(s.amount,g.currency)}</option>`).join('')}</select></label>`,t('record'));
  }
  function accountDialog(mode) {
    const login=mode==='login', recover=mode==='recover', edit=mode==='account';
    const title=login?'Sign in':recover?'Forgot password?':'Account settings';
    const current=A.read();
    openDialog(mode,`<div class="dialog-header"><h2>${title}</h2>${edit?`<button class="close" data-action="close" aria-label="Close">${icon('close')}</button>`:''}</div>
      <form class="dialog-body" data-auth="${mode}">
      <label class="field">Email or mobile number<input name="contact" required value="${esc(edit?current?.contact||'':'')}" autocomplete="username"></label>
      ${recover?'<label class="field">Saved recovery key<input name="recovery" required></label>':''}
      <label class="field">${recover||edit?'New password':'Password'}<input name="password" type="password" required minlength="${login?1:8}" autocomplete="${login?'current-password':'new-password'}"></label>
      ${edit?'<label class="field">Current password<input name="current" type="password" required autocomplete="current-password"></label>':''}
      ${recover?'<p class="notice">Use the recovery key shown when you created this local account.</p>':''}
      <p class="form-error" role="alert"></p><button class="btn full" type="submit">${login?'Sign in':recover?'Reset password':'Save account'}</button>
      ${login?'<button type="button" class="link-btn" data-action="recover">Forgot password?</button>':''}
      ${recover?'<button type="button" class="link-btn" data-action="login">Back to sign in</button>':''}</form>`,title);
  }
  function showRecovery(key) {
    openDialog('recovery-key',`<div class="dialog-header"><h2>Save your recovery key</h2></div>
      <div class="dialog-body"><p>Keep this key somewhere safe. You will need it to reset your password on this device.</p>
      <p class="split-preview" style="overflow-wrap:anywhere;font-family:monospace;user-select:all">${esc(key)}</p>
      <button class="btn full" data-action="close">I saved it</button></div>`,'Save your recovery key');
  }
  function groupSettings() {
    const g=groupBy(selectedGroup); if(!g)return;
    dialogForm('group-settings','Group settings',`<label class="field">Group name<input name="name" required maxlength="60" value="${esc(g.name)}"></label>
      <label class="field">Group picture<input name="picture" type="file" accept="image/png,image/jpeg"></label>
      <label class="checkline"><input type="checkbox" name="removePicture"> Remove current picture</label>`, 'Save settings');
    document.querySelector('[data-form="group-settings"]').insertAdjacentHTML('beforeend','<button type="button" class="btn danger full" style="margin-top:12px" data-action="delete-group">Delete group</button>');
  }
  function memberForm(id) {
    const g=groupBy(selectedGroup), m=g?.members.find(x=>x.id===id);
    if(!g)return;
    dialogForm(m?'edit-member':'add-member',m?'Member settings':'Add member',
      `<label class="field">Name<input name="name" required maxlength="60" value="${esc(m?.name||'')}"></label>
      <label class="field">Email or mobile number<input name="contact" ${m?.id==='me'?'readonly':'required'} value="${esc(m?.contact||(m?.id==='me'?A.read()?.contact:'')||'')}" placeholder="you@example.com or +971…"></label>
      <label class="field">Display preference<select name="role">${['Member','Coordinator','Guest'].map(r=>`<option ${(m?.role||'Member')===r?'selected':''}>${r}</option>`).join('')}</select></label>
      <label class="checkline"><input type="checkbox" name="reminders" ${m?.reminders?'checked':''}> Mark for payment reminders</label>
      <p class="notice">Preferences are stored locally. No messages are sent.</p>`, 'Save member');
    if(m && m.id!=='me') document.querySelector('[data-form="edit-member"]').insertAdjacentHTML('beforeend','<button type="button" class="btn danger full" style="margin-top:12px" data-action="remove-member">Remove member</button>');
  }
  function confirmRemoval(type) {
    const g=groupBy(selectedGroup); if(!g)return;
    const isGroup=type==='delete-group';
    if(!isGroup) {
      const id=window.editingMember;
      if(g.expenses.some(e=>e.payer===id||e.participants.includes(id)) || g.settlements.some(s=>s.from===id||s.to===id)) {
        toast('This member has expense or payment records and cannot be removed.');return;
      }
    }
    dialogForm(type,isGroup?'Delete group?':'Remove member?',
      `<p>${isGroup?'This permanently removes the group and its local records.':'This removes the member from this group.'}</p>`,isGroup?'Delete group':'Remove member');
  }
  function readPicture(file) {
    return new Promise((resolve,reject)=>{
      if(!file || !['image/png','image/jpeg'].includes(file.type) || file.size>10000000){reject(Error('Choose a PNG or JPEG under 10 MB.'));return;}
      const url=URL.createObjectURL(file), img=new Image();
      img.onload=()=>{
        try {
          const scale=Math.min(1,320/Math.max(img.width,img.height));
          const canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
          canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
          resolve(canvas.toDataURL('image/jpeg',.8));
        } catch(e){reject(e);} finally {URL.revokeObjectURL(url);}
      };
      img.onerror=()=>{URL.revokeObjectURL(url);reject(Error('Unable to read image.'));}; img.src=url;
    });
  }
  document.addEventListener('submit',async ev=>{
    const f=ev.target, kind=f.dataset.auth || f.dataset.form;
    const custom=['onboard','group-settings','add-member','edit-member','delete-group','remove-member'];
    if(!f.dataset.auth && !custom.includes(kind))return;
    ev.preventDefault();ev.stopImmediatePropagation();
    const d=new FormData(f), err=f.querySelector('.form-error');
    const fail=msg=>{if(err)err.textContent=msg;else toast(msg);};
    const submit=f.querySelector('[type="submit"]'); if(submit)submit.disabled=true;
    try {
      if(kind==='onboard') {
        const name=String(d.get('name')||'').trim(), contact=A.contact(d.get('contact')), pass=String(d.get('password')||'');
        if(!name||!contact||pass.length<8){fail('Enter a valid email or international mobile number and a password of at least 8 characters.');return;}
        const key=await A.create(contact,pass);
        if(!state.profile) {
          state.profile={name,language:selectedLanguage,ui:selectedLanguage==='Malayalam'?'ml':'en'};
          if(d.has('sample'))state.groups.push(sampleGroup(name));
        } else {state.profile.name=name; for(const g of state.groups){const me=g.members.find(m=>m.id==='me');if(me)me.name=name;}}
        persist();render();showRecovery(key);return;
      }
      if(f.dataset.auth) {
        const contact=A.contact(d.get('contact')), pass=String(d.get('password')||'');
        if(!contact || (kind!=='login' && pass.length<8)){fail('Enter a valid contact and password.');return;}
        if(kind==='login') {
          if(!await A.verify(contact,pass)){fail('Incorrect email, mobile number or password.');return;}
          A.signIn(A.read());
        } else if(kind==='recover') {
          if(!await A.verify(contact,String(d.get('recovery')).trim().toUpperCase(),true)){fail('Contact or recovery key is incorrect.');return;}
          await A.reset(pass);
        } else if(kind==='account') {
          if(!await A.verify(A.read().contact,String(d.get('current')))){fail('Current password is incorrect.');return;}
          await A.update(contact,pass);
        }
        closeDialog();render();toast('Saved');return;
      }
      const g=groupBy(selectedGroup);if(!g)return;
      if(kind==='group-settings') {
        const name=String(d.get('name')||'').trim(), file=d.get('picture');
        if(!name){fail('Enter a group name.');return;}
        let picture=g.picture;
        if(d.has('removePicture'))picture=null;
        if(file?.size)picture=await readPicture(file);
        g.name=name;g.picture=picture;
      } else if(kind==='add-member'||kind==='edit-member') {
        const name=String(d.get('name')||'').trim(), contact=A.contact(d.get('contact'));
        const id=kind==='edit-member'?window.editingMember:null;
        if(!name||!contact || g.members.some(m=>m.id!==id && (m.contact===contact || m.name.toLowerCase()===name.toLowerCase()))) {
          fail('Enter a unique name and valid email or international mobile number.');return;
        }
        const m=id?g.members.find(x=>x.id===id):{id:uid()};
        if(!m)return;
        Object.assign(m,{name,contact,role:d.get('role'),reminders:d.has('reminders')});
        if(!id)g.members.push(m);
        if(id==='me')state.profile.name=name;
      } else if(kind==='delete-group') {state.groups=state.groups.filter(x=>x.id!==g.id);page='groups';selectedGroup='';}
      else if(kind==='remove-member') {g.members=g.members.filter(x=>x.id!==window.editingMember);}
      persist();closeDialog();render();toast('Saved');
    } catch(e){fail(e.message||'Unable to save.');}
    finally {if(submit)submit.disabled=false;}
  },true);
  function sampleGroup(name) {
    const members=[{id:'me',name},{id:'r',name:'Rahul'},{id:'m',name:'Meera'},{id:'s',name:'Sameer'}];
    const ids=members.map(m=>m.id), date=today();
    return {id:uid(),name:'Dubai Flat',currency:'AED',sample:true,members,settlements:[],expenses:[
      {id:uid(),description:'Rent',amount:400000,payer:'r',participants:ids,date,created:1,category:'rent'},
      {id:uid(),description:'Groceries',amount:24000,payer:'me',participants:ids,date,created:2,category:'groceries'},
      {id:uid(),description:'Shared bills',amount:156000,payer:'me',participants:ids,date,created:3,category:'bills'}
    ]};
  }
  function error(form) { form.querySelector('.form-error').textContent=t('invalid'); }
  document.addEventListener('click',ev=>{
    const el=ev.target.closest('button'); if (!el) return;
    if (el.dataset.nav) { if(modal) closeDialog(); page=el.dataset.nav; render(); return; }
    if (el.dataset.group) { selectedGroup=el.dataset.group; page='detail'; render(); return; }
    if (el.dataset.currency) { selectedCurrency=el.dataset.currency; render(); return; }
    if (el.dataset.editMember) {window.editingMember=el.dataset.editMember;memberForm(window.editingMember);return;}
    if (el.dataset.language) {
      selectedLanguage=el.dataset.language;
      document.querySelector('.language-list').innerHTML=languageOptions(document.querySelector('#language-search').value); return;
    }
    if (el.dataset.member) { el.classList.toggle('selected'); el.setAttribute('aria-pressed',el.classList.contains('selected')); updatePreview(); return; }
    if (el.dataset.expense) {
      const g=groupBy(el.dataset.gid), e=g?.expenses.find(x=>x.id===el.dataset.expense); if(!e)return;
      dialogForm('delete',t('details'),`<p><strong>${esc(e.description)}</strong> · ${money(e.amount,g.currency)}</p><p class="muted">${t('paid')} ${esc(member(g,e.payer))} · ${esc(e.date)}</p>
        <p>${t('deleteWarning')}</p><input type="hidden" name="gid" value="${esc(g.id)}"><input type="hidden" name="eid" value="${esc(e.id)}">`,t('confirmDelete')); return;
    }
    switch(el.dataset.action) {
      case 'close': closeDialog(); break;
      case 'add': expenseForm(); break;
      case 'group': groupForm(); break;
      case 'settle': settleForm(); break;
      case 'group-settings': groupSettings(); break;
      case 'add-member': memberForm(); break;
      case 'delete-group': case 'remove-member': confirmRemoval(el.dataset.action); break;
      case 'login': accountDialog('login'); break;
      case 'recover': accountDialog('recover'); break;
      case 'account': accountDialog('account'); break;
      case 'logout': A.signOut(); accountDialog('login'); break;
    }
  });
  document.addEventListener('input',ev=>{
    if (ev.target.id==='language-search') document.querySelector('.language-list').innerHTML=languageOptions(ev.target.value);
    if (ev.target.id==='amount-input') updatePreview();
  });
  document.addEventListener('change',ev=>{
    if (ev.target.id==='expense-group') {
      const g=groupBy(ev.target.value); if(!g)return;
      document.querySelector('#payer').innerHTML=g.members.map(m=>`<option value="${esc(m.id)}">${esc(m.name)}</option>`).join('');
      document.querySelector('#participants').innerHTML=memberPicker(g);
      document.querySelector('#amount-input').closest('label').childNodes[0].textContent=t('amount')+' ('+g.currency+')';
      updatePreview();
    }
  });
  document.addEventListener('submit',ev=>{
    const f=ev.target, kind=f.dataset.form; if(!kind)return;
    ev.preventDefault(); const d=new FormData(f);
    const name=String(d.get('name')||'').trim();
    if (kind==='onboard' || kind==='settings') {
      if(!name) { error(f); return; }
      if(kind==='onboard') {
        state.profile={name,language:selectedLanguage,ui:selectedLanguage==='Malayalam'?'ml':'en'};
        if(d.has('sample')) state.groups.push(sampleGroup(name));
      } else {
        state.profile={name,language:d.get('language'),ui:d.get('ui')};
        for(const g of state.groups) { const me=g.members.find(m=>m.id==='me'); if(me)me.name=name; }
      }
    } else if(kind==='group') {
      if(!name) { error(f); return; }
      const g={id:uid(),name,currency:d.get('currency'),members:[{id:'me',name:state.profile.name,contact:A.read()?.contact}],expenses:[],settlements:[]};
      state.groups.push(g); selectedGroup=g.id; page='detail';
    } else if(kind==='expense') {
      const g=groupBy(d.get('gid')), amount=C.parseAmount(d.get('amount'),digits(g?.currency)), description=String(d.get('description')||'').trim();
      const participants=[...f.querySelectorAll('[data-member].selected')].map(b=>b.dataset.member);
      if(!g || !amount || !description || !participants.length || !d.get('date')) { error(f); return; }
      g.expenses.push({id:uid(),amount,description,payer:d.get('payer'),participants,date:d.get('date'),category:d.get('category'),created:Date.now()});
    } else if(kind==='settle') {
      const g=groupBy(selectedGroup), s=g && C.transfers(g)[Number(d.get('transfer'))];
      if(!s) { error(f); return; }
      g.settlements.push({...s,id:uid(),date:today()});
    } else if(kind==='delete') {
      const g=groupBy(d.get('gid')); if(!g)return;
      g.expenses=g.expenses.filter(e=>e.id!==d.get('eid'));
    }
    const ok=persist(); if(modal) closeDialog(); render(); if(ok)toast(t(kind==='settle'?'payment':'saved'));
  });
  document.addEventListener('keydown',ev=>{
    if(!modal)return;
    if(ev.key==='Escape' && modal!=='onboard') closeDialog();
    if(ev.key==='Tab') {
      const els=[...document.querySelectorAll('#dialog-root button, #dialog-root input:not([type=hidden]), #dialog-root select, #dialog-root textarea')].filter(e=>!e.disabled);
      if(!els.length)return;
      if(ev.shiftKey && document.activeElement===els[0]) {ev.preventDefault();els.at(-1).focus();}
      else if(!ev.shiftKey && document.activeElement===els.at(-1)) {ev.preventDefault();els[0].focus();}
    }
  });
  render();
  if(!A.read()) onboarding();
  else if(!A.signedIn()) accountDialog('login');
})();
