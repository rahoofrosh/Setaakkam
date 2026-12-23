const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const random=n=>crypto.randomBytes(n).toString('hex');
const dataFile=process.env.SETTAKKAM_DATA || path.join(__dirname,'shared-data.json');
let db={groups:{}};
if(fs.existsSync(dataFile)) db=JSON.parse(fs.readFileSync(dataFile,'utf8'));
function save(){
  fs.mkdirSync(path.dirname(dataFile),{recursive:true});
  fs.writeFileSync(dataFile+'.tmp',JSON.stringify(db),{mode:0o600});
  fs.renameSync(dataFile+'.tmp',dataFile);
}
const fail=(status,message)=>Object.assign(Error(message),{status});
const name=x=>typeof x==='string' && x.trim().length>0 && x.trim().length<=60;
const id=x=>typeof x==='string' && /^[a-zA-Z0-9_-]{1,100}$/.test(x);
const currencies=['AED','SAR','QAR','KWD','OMR','BHD','INR','USD','EUR','GBP'];
const amount=x=>Number.isSafeInteger(x)&&x>0&&x<=10000000000;
const image=x=>typeof x==='string'&&x.length<=2200000&&/^data:image\/(png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/.test(x);
function snapshot(g){return {id:g.id,name:g.name,currency:g.currency, members:g.members.map(({id,name,picture})=>({id,name,picture:picture||null})),events:g.events};}
function read(req){return new Promise((resolve,reject)=>{
  let size=0;const chunks=[];
  req.on('data',c=>{size+=c.length;if(size>2500000){reject(fail(413,'Request is too large.'));req.destroy();}else chunks.push(c);});
  req.on('end',()=>{try{resolve(JSON.parse(Buffer.concat(chunks).toString('utf8')||'{}'));}catch{reject(fail(400,'Invalid JSON.'));}});
  req.on('error',reject);
});}
function validateEvent(g,e,member){
  if(!e||!id(e.id))throw fail(400,'Invalid event.');
  const members=new Set(g.members.map(m=>m.id));
  const base={id:e.id,type:e.type,author:member.id,created:Date.now()};
  if(e.type==='message'){
    const text=typeof e.text==='string'?e.text.trim():'';
    if(text.length>4000||(!text&&!image(e.image))||(e.image&&!image(e.image)))throw fail(400,'Invalid message or image.');
    return {...base,text,image:e.image||null};
  }
  if(e.type==='expense'){
    const x=e.expense;
    if(!x||!id(x.id)||typeof x.description!=='string'||!x.description.trim()||x.description.length>80||!amount(x.amount)||!members.has(x.payer)||!Array.isArray(x.participants)||!x.participants.length||new Set(x.participants).size!==x.participants.length||!x.participants.every(p=>members.has(p))||!/^\d{4}-\d{2}-\d{2}$/.test(x.date))throw fail(400,'Invalid expense.');
    return {...base,expense:{id:x.id,description:x.description.trim(),amount:x.amount,payer:x.payer,participants:x.participants,date:x.date,category:String(x.category||'other').slice(0,30),created:Number(x.created)||Date.now()}};
  }
  if(e.type==='settlement'){
    const x=e.settlement;
    if(!x||!id(x.id)||!amount(x.amount)||!members.has(x.from)||!members.has(x.to)||x.from===x.to||!/^\d{4}-\d{2}-\d{2}$/.test(x.date))throw fail(400,'Invalid payment.');
    return {...base,settlement:{id:x.id,amount:x.amount,from:x.from,to:x.to,date:x.date}};
  }
  throw fail(400,'Unknown event type.');
}
const attempts=new Map();
async function handle(req,res){
  const url=new URL(req.url,'http://localhost');
  if(!url.pathname.startsWith('/api/shared/'))return false;
  const origin=req.headers.origin;
  const allowed=(process.env.SETTAKKAM_ORIGINS||'https://localhost,http://localhost,capacitor://localhost').split(',');
  let same=false;try{same=new URL(origin).host===req.headers.host;}catch{}
  if(origin&&!same&&!allowed.includes(origin)){res.writeHead(403);res.end();return true;}
  const headers={'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Vary':'Origin'};
  if(origin)headers['Access-Control-Allow-Origin']=origin;
  headers['Access-Control-Allow-Methods']='POST, OPTIONS';
  headers['Access-Control-Allow-Headers']='Content-Type, Authorization';
  const reply=(status,data)=>{res.writeHead(status,headers);res.end(JSON.stringify(data));};
  if(req.method==='OPTIONS'){res.writeHead(204,headers);res.end();return true;}
  try{
    if(req.method!=='POST')throw fail(405,'Use POST.');
    const body=await read(req),route=url.pathname.slice('/api/shared/'.length);
    if(route==='create'){
      if(!name(body.name)||!name(body.owner)||!currencies.includes(body.currency))throw fail(400,'Invalid group details.');
      if(body.picture!=null&&!image(body.picture))throw fail(400,'Invalid profile picture.');
      const owner={id:random(16),name:body.owner.trim(),picture:body.picture||null,token:random(32)};
      const members=[owner];
      const mapping={me:owner.id};
      if(Array.isArray(body.members))for(const m of body.members.slice(0,100)){
        if(m.id==='me')continue;
        if(!id(m.id)||!name(m.name)||mapping[m.id])throw fail(400,'Invalid member.');
        if(m.picture!=null&&!image(m.picture))throw fail(400,'Invalid member picture.');
        mapping[m.id]=m.id;members.push({id:m.id,name:m.name.trim(),picture:m.picture||null,token:null});
      }
      const g={id:random(16),code:random(6).toUpperCase(),name:body.name.trim(),currency:body.currency,members,events:[]};
      db.groups[g.id]=g;save();
      reply(201,{group:snapshot(g),code:g.code,token:owner.token,memberId:owner.id,mapping});
    }else if(route==='join'){
      const ip=req.socket.remoteAddress,now=Date.now(),a=attempts.get(ip)||{n:0,until:now+60000};
      if(a.until<now){a.n=0;a.until=now+60000;}a.n++;attempts.set(ip,a);
      if(a.n>30)throw fail(429,'Too many attempts. Try again later.');
      const g=Object.values(db.groups).find(x=>x.code===String(body.code||'').trim().toUpperCase());
      if(!g||!name(body.name))throw fail(404,'Invite code or name is invalid.');
      if(g.members.length>=101)throw fail(400,'Group is full.');
      if(body.picture!=null&&!image(body.picture))throw fail(400,'Invalid profile picture.');
      const member=g.members.find(m=>!m.token&&m.name.toLowerCase()===body.name.trim().toLowerCase())||{id:random(16)};
      Object.assign(member,{name:body.name.trim(),picture:body.picture||null,token:random(32)});
      if(!g.members.includes(member))g.members.push(member);
      save();
      reply(200,{group:snapshot(g),code:g.code,token:member.token,memberId:member.id});
    }else if(route==='sync'){
      const token=String(req.headers.authorization||'').replace(/^Bearer /,'');
      const g=Object.values(db.groups).find(x=>x.members.some(m=>m.token&&m.token===token));
      const member=g?.members.find(m=>m.token===token);
      if(!g||!member)throw fail(401,'Group access expired.');
      let profileChanged=false;
      if(body.profile){
        if(!name(body.profile.name)||body.profile.picture!=null&&!image(body.profile.picture))throw fail(400,'Invalid member profile.');
        const nextName=body.profile.name.trim(),nextPicture=body.profile.picture||null;
        profileChanged=member.name!==nextName||member.picture!==nextPicture;
        if(profileChanged){member.name=nextName;member.picture=nextPicture;}
      }
      const incoming=Array.isArray(body.events)?body.events:[];
      if(incoming.length>100)throw fail(400,'Too many events.');
      const added=[];
      for(const e of incoming)if(!g.events.some(x=>x.id===e.id)&&!added.some(x=>x.id===e.id))added.push(validateEvent(g,e,member));
      if(added.length)g.events.push(...added);
      if(added.length||profileChanged)save();
      reply(200,{group:snapshot(g)});
    }else throw fail(404,'Unknown endpoint.');
  }catch(e){if(!res.headersSent&&!res.destroyed)reply(e.status||500,{error:e.status?e.message:'Service error.'});}
  return true;
}
module.exports={handle};
