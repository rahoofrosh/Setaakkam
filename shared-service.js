const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const random=n=>crypto.randomBytes(n).toString('hex');
const dataFile=process.env.SETTAKKAM_DATA || path.join(__dirname,'shared-data.json');
let db={groups:{}};
if(fs.existsSync(dataFile)) db=JSON.parse(fs.readFileSync(dataFile,'utf8'));
db.usedInvites ||= [];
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
