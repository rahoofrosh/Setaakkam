// Local prototype credentials. Real multi-device identity requires a server.
globalThis.SetAkamAuth = (() => {
  const key='set-akam-auth-v1', session='set-akam-session-v1';
  const enc=new TextEncoder();
  const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
  const bytes=s=>Uint8Array.from(s.match(/.{2}/g)||[],x=>parseInt(x,16));
  const random=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
  function contact(value) {
    const s=String(value||'').trim().toLowerCase();
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length<=254) return s;
    const p=s.replace(/[ ()-]/g,'');
    return /^\+[1-9]\d{7,14}$/.test(p)?p:null;
  }
  async function derive(secret,salt) {
    const material=await crypto.subtle.importKey('raw',enc.encode(secret),'PBKDF2',false,['deriveBits']);
    return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:bytes(salt),iterations:210000,hash:'SHA-256'},material,256));
  }
  function read() { try{return JSON.parse(localStorage.getItem(key)||'null');}catch{return null;} }
  function write(a) { localStorage.setItem(key,JSON.stringify(a)); }
  async function create(identifier,password) {
    const salt=random(16), recovery=random(16).toUpperCase().match(/.{4}/g).join('-');
    const a={id:random(16),contact:identifier,salt,password:await derive(password,salt),recovery:await derive(recovery,salt)};
    write(a); signIn(a); return recovery;
  }
  function signIn(a) { sessionStorage.setItem(session,a.id); }
  function signedIn() { const a=read();return !!a && sessionStorage.getItem(session)===a.id; }
  function signOut() { sessionStorage.removeItem(session); }
  async function verify(identifier,secret,recovery=false) {
    const a=read();
    if(!a || a.contact!==identifier) return false;
    return (await derive(secret,a.salt))===(recovery?a.recovery:a.password);
  }
  async function reset(password) { const a=read();a.password=await derive(password,a.salt);write(a);signIn(a); }
  async function update(identifier,password) {
    const a=read();
    if(identifier) a.contact=identifier;
    if(password) a.password=await derive(password,a.salt);
    write(a);
  }
  return {contact,read,create,verify,reset,update,signedIn,signIn,signOut};
})();
