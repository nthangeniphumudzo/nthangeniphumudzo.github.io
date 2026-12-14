import { API_URL, SITE_URL } from "../constants";

/**
 * The first thing in <head>: one tiny "arrive" beacon, sent before fonts, pictures or the site's code load. The full
 * tracker (lib/behaviour.ts) sends "pageview" once the page has loaded, with the same visit id, so the admin can count
 * visitors who left while the page was still loading. Same rules as the tracker: only on qwilo.co.za, never for
 * browsers that ask not to be tracked or for automated ones, and only once the page is on screen (apps that load links
 * in the background are not counted). Anonymous: a random id for this tab, the screen size class, the phone system and
 * the in-app browser, nothing else.
 */
export const ARRIVE_SCRIPT = `try{(function(){
var n=navigator,d=document,ua=n.userAgent||"";
if(location.origin!==${JSON.stringify(SITE_URL)}||n.webdriver||n.globalPrivacyControl||n.doNotTrack==="1")return;
var id;try{id=sessionStorage.getItem("qwilo-behaviour-id");if(!id||!/^[a-z0-9]{8,32}$/.test(id)){var b=new Uint8Array(12);crypto.getRandomValues(b);id=Array.prototype.map.call(b,function(x){return(x%36).toString(36)}).join("");sessionStorage.setItem("qwilo-behaviour-id",id)}}catch(e){return}
var w=innerWidth,os=/android/i.test(ua)?"android":/iphone|ipad|ipod/i.test(ua)||(/macintosh/i.test(ua)&&n.maxTouchPoints>1)?"ios":"other";
var app=/tiktok|musical_ly|bytedancewebview/i.test(ua)?"tiktok":/instagram/i.test(ua)?"instagram":/fban|fbav|fb_iab/i.test(ua)?"facebook":/snapchat/i.test(ua)?"snapchat":/linkedinapp/i.test(ua)?"linkedin":/twitter/i.test(ua)?"x":null;
var p=location.pathname.toLowerCase().replace(/[^a-z0-9/_-]/g,"").replace(/\\/+$/,"").slice(0,100);if(p.charAt(0)!=="/")p="/"+p;
var theme="dark";try{var t=localStorage.getItem("qwilo-theme");theme=t==="light"||t==="dark"?t:matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}catch(e){}
var body=JSON.stringify({sessionId:id,path:p,ctx:{device:w<768?"mobile":w<1024?"tablet":"desktop",os:os,inApp:app,ref:null,theme:theme},events:[{type:"arrive"}]});
var sent=false;function send(){if(sent||d.visibilityState!=="visible")return;sent=true;var u=${JSON.stringify(`${API_URL}/website-behaviour/events`)};try{if(n.sendBeacon&&n.sendBeacon(u,body))return}catch(e){}fetch(u,{method:"POST",body:body,keepalive:true,credentials:"omit",headers:{"Content-Type":"text/plain"}}).catch(function(){})}
send();if(!sent)d.addEventListener("visibilitychange",send);
})()}catch(e){}`;
