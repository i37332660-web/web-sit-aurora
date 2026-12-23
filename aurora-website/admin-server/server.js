require("dotenv").config();
const express=require("express"),session=require("express-session"),bcrypt=require("bcryptjs"),helmet=require("helmet"),{rateLimit}=require("express-rate-limit"),fs=require("fs"),path=require("path");
const app=express(),PORT=process.env.PORT||3000,ROOT=path.resolve(__dirname,".."),DATA=path.join(ROOT,"data","site-config.json");
if(!process.env.SESSION_SECRET||!process.env.ADMIN_PASSWORD_HASH)throw new Error("Set SESSION_SECRET and ADMIN_PASSWORD_HASH in .env");
app.disable("x-powered-by");app.set("trust proxy",1);
app.use(helmet({contentSecurityPolicy:false,crossOriginEmbedderPolicy:false}));
app.use(express.json({limit:"100kb"}));
app.use(session({name:"aurora.sid",secret:process.env.SESSION_SECRET,resave:false,saveUninitialized:false,cookie:{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"strict",maxAge:8*60*60*1000}}));
const defaults={siteName:"Aurora RP",tagline:"Твоя история. Твой мир. Aurora RP.",discordUrl:"",telegramUrl:"",tiktokUrl:"",launcherUrl:"",announcement:"",maintenance:false,news:[]};
function read(){try{return {...defaults,...JSON.parse(fs.readFileSync(DATA,"utf8"))}}catch{return {...defaults}}}
function write(v){fs.mkdirSync(path.dirname(DATA),{recursive:true});const tmp=DATA+".tmp";fs.writeFileSync(tmp,JSON.stringify(v,null,2));fs.renameSync(tmp,DATA)}
const cleanUrl=v=>{if(!v)return "";try{const u=new URL(v);return ["https:","http:"].includes(u.protocol)?u.toString():""}catch{return ""}};
const auth=(req,res,next)=>req.session?.admin===true?next():res.status(401).json({error:"Требуется вход администратора"});
const loginLimit=rateLimit({windowMs:15*60*1000,limit:8,standardHeaders:true,legacyHeaders:false,message:{error:"Слишком много попыток. Попробуйте позже."}});
app.get("/api/public-config",(req,res)=>{const c=read();res.set("Cache-Control","no-store");res.json({...c,maintenance:!!c.maintenance})});
app.post("/api/admin/login",loginLimit,async(req,res)=>{const {username,password}=req.body||{};const expected=process.env.ADMIN_USERNAME||"owner";if(typeof username!=="string"||typeof password!=="string"||username!==expected||!await bcrypt.compare(password,process.env.ADMIN_PASSWORD_HASH)){return res.status(401).json({error:"Неверный логин или пароль"})}req.session.regenerate(err=>{if(err)return res.status(500).json({error:"Не удалось создать сессию"});req.session.admin=true;res.json({ok:true})})});
app.get("/api/admin/session",auth,(req,res)=>res.json({ok:true}));
app.post("/api/admin/logout",auth,(req,res)=>req.session.destroy(()=>{res.clearCookie("aurora.sid");res.json({ok:true})}));
app.get("/api/admin/config",auth,(req,res)=>res.json(read()));
app.put("/api/admin/config",auth,(req,res)=>{const b=req.body||{},old=read();const next={...old,siteName:String(b.siteName||"Aurora RP").slice(0,80),tagline:String(b.tagline||"").slice(0,180),discordUrl:cleanUrl(b.discordUrl),telegramUrl:cleanUrl(b.telegramUrl),tiktokUrl:cleanUrl(b.tiktokUrl),launcherUrl:cleanUrl(b.launcherUrl),announcement:String(b.announcement||"").slice(0,1000),maintenance:b.maintenance===true,news:Array.isArray(b.news)?b.news.slice(0,30).map(n=>({title:String(n.title||"").slice(0,120),text:String(n.text||"").slice(0,1000)})):[]};write(next);res.json({ok:true})});
app.get("/aurora-control",(req,res)=>{res.set("X-Robots-Tag","noindex, nofollow, noarchive");res.sendFile(path.join(ROOT,"admin","index.html"))});
app.use(express.static(ROOT,{index:"index.html",dotfiles:"ignore",setHeaders(res,file){if(file.endsWith("site-config.json"))res.set("Cache-Control","no-store")}}));
app.listen(PORT,()=>console.log("Aurora RP site + admin listening on "+PORT));