import { session } from "electron";
import { err, ok } from "../../shared/core/result";
export class AuroraAuthClient {
  baseUrl: string;
  logger: any;
  csrf: string | null;
  constructor({ baseUrl, logger }: { baseUrl?: string; logger?: any }) { this.baseUrl=String(baseUrl||"http://127.0.0.1:3000").replace(/\/+$/,""); this.logger=logger; this.csrf=null; }
  async syncCookies(response) {
    const list=typeof response.headers.getSetCookie==="function"?response.headers.getSetCookie():[];
    for(const raw of list){
      const parts=raw.split(";"),first=parts.shift()||"",eq=first.indexOf("="); if(eq<=0)continue;
      const name=first.slice(0,eq).trim(),value=first.slice(eq+1).trim(),attrs={};
      for(const part of parts){const at=part.indexOf("="),key=(at<0?part:part.slice(0,at)).trim().toLowerCase();attrs[key]=at<0?true:part.slice(at+1).trim();}
      if(attrs["max-age"]==="0"){await session.defaultSession.cookies.remove(this.baseUrl,name).catch(()=>{});continue;}
      const cookie: Parameters<typeof session.defaultSession.cookies.set>[0]={url:this.baseUrl,name,value,path:typeof attrs.path==="string"?attrs.path:"/",secure:attrs.secure===true,httpOnly:attrs.httponly===true,sameSite:String(attrs.samesite||"strict").toLowerCase()==="strict"?"strict":"lax"};
      if(typeof attrs["max-age"]==="string")cookie.expirationDate=Date.now()/1000+Number(attrs["max-age"]);
      else if(typeof attrs.expires==="string"&&Number.isFinite(Date.parse(attrs.expires)))cookie.expirationDate=Date.parse(attrs.expires)/1000;
      try{await session.defaultSession.cookies.set(cookie);}catch(cause){this.logger?.warn("Aurora cookie storage failed",{name,error:String(cause)});}
    }
  }
  async raw(method,path,body){
    const url=new URL(path.startsWith("/")?path:"/"+path,this.baseUrl).toString();
    try{
      const stored=await session.defaultSession.cookies.get({url}),cookieHeader=stored.map(x=>x.name+"="+x.value).join("; "),csrfCookie=stored.find(x=>x.name==="aurora.csrf");
      if(csrfCookie)this.csrf=csrfCookie.value;
      const headers={Accept:"application/json"};if(cookieHeader)headers.Cookie=cookieHeader;if(body!==undefined)headers["Content-Type"]="application/json";
      if(method!=="GET"&&method!=="HEAD"&&this.csrf)headers["x-maj-csrf"]=this.csrf;
      const response=await fetch(url,{method,headers,body:body===undefined?undefined:JSON.stringify(body),redirect:"follow"});
      await this.syncCookies(response);
      const text=await response.text();let data: any = {};if(text){try{data=JSON.parse(text);}catch{data={message:text.slice(0,500)};}}
      if(!response.ok)return err({code:typeof data.code==="string"?data.code:"HTTP_ERROR",message:typeof data.message==="string"?data.message:"Aurora API error ("+response.status+")",status:response.status,body:data});
      if(typeof data.csrf==="string")this.csrf=data.csrf;return ok(data);
    }catch(cause){return err({code:"NETWORK_ERROR",message:cause instanceof Error?cause.message:String(cause),status:0});}
  }
  async ensureCsrf(){const r=await this.raw("GET","/api/session");if(r.ok&&typeof r.value.csrf==="string")this.csrf=r.value.csrf;return r;}
  async send(method,path,body){if(method!=="GET"&&method!=="HEAD"&&!this.csrf){const boot=await this.ensureCsrf();if(!boot.ok)return boot;}return this.raw(method,path,body);}
  getSession(){return this.send("GET","/api/session");}
  async clearCookies(){const items=await session.defaultSession.cookies.get({url:this.baseUrl});for(const item of items)await session.defaultSession.cookies.remove(this.baseUrl,item.name).catch(()=>{});this.csrf=null;}
}
