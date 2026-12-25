const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const code = name => fs.readFileSync(require("node:path").join(__dirname, name), "utf8");
const ctx = vm.createContext({URL});
vm.runInContext(code("url.js"), ctx);
const good = "https://www.instagram.com/example/reel/FakeCode_01/?x=1";
assert.equal(ctx.reelUrl(good), good);
assert.equal(ctx.reelUrl("https://www.instagram.com/reels/DemoCode_02/"), "https://www.instagram.com/reels/DemoCode_02/");
for (const bad of ["https://www.instagram.com/reels/", "https://www.instagram.com/example/reels/", "https://instagram.com/reels/audio/123456", "https://instagram.com.evil.example/reel/abc123", "javascript:alert(1)", "https://evil.example/reel/abc123", "https://instagram.com:444/reel/abc123"]) assert.equal(ctx.reelUrl(bad), null, bad);
let listener, created, replied;
ctx.importScripts = () => {};
ctx.chrome = {runtime:{getURL:p=>"chrome-extension://test/"+p,onMessage:{addListener:fn=>listener=fn}}, tabs:{create:async x=>{created=x}}};
vm.runInContext(code("background.js"),ctx);
(async () => {
  const sender = {url:"https://www.instagram.com/example/reels/",frameId:0,tab:{id:1,windowId:2}};
  assert.equal(listener({type:"queueReel",url:good},{...sender,url:"https://evil.example/"},()=>{}),undefined);
  assert.equal(listener({type:"queueReel",url:good},sender,v=>replied=v),true);
  await Promise.resolve();
  assert.equal(created.active,false); assert.equal(created.openerTabId,1);
  assert.equal(decodeURIComponent(created.url.split("#")[1]),good);
  assert.equal(replied.ok,true);

  let handler, sent, alerts=0;
  class Element {matches(){return false;}}
  class HTMLAnchorElement extends Element {constructor(href){super();this.href=href;} hasAttribute(){return true;}}
  ctx.Element=Element; ctx.HTMLAnchorElement=HTMLAnchorElement;
  ctx.window={addEventListener:(name,fn)=>{assert.equal(name,"auxclick");handler=fn;}};
  ctx.alert=()=>alerts++;
  ctx.chrome.runtime.id="test";
  ctx.chrome.runtime.sendMessage=async message=>{sent=message;return {ok:true};};
  vm.runInContext(code("content.js"),ctx);
  const event=(overrides={})=>({isTrusted:true,button:1,composedPath:()=>[new HTMLAnchorElement(good)], preventDefault(){this.prevented=true;},stopImmediatePropagation(){this.stopped=true;},...overrides});
  for (const e of [event({button:0}),event({button:2}),event({isTrusted:false}),event({ctrlKey:true}),event({shiftKey:true}),event({composedPath:()=>[new HTMLAnchorElement("https://www.instagram.com/example/")]}),event({composedPath:()=>[Object.assign(new Element(),{matches:()=>true}),new HTMLAnchorElement(good)]})]) {await handler(e);assert.equal(e.prevented,undefined);}
  const middle=event();await handler(middle);
  assert.equal(middle.prevented,true);assert.equal(middle.stopped,true);assert.equal(sent.url,good);
  ctx.chrome.runtime.sendMessage=()=>{throw Error("context invalidated");};
  await handler(event());assert.equal(alerts,1);

  let onVisibility, onActive, target, active=false, navigations=0;
  ctx.document={visibilityState:"hidden",getElementById:()=>({}),addEventListener:(event,fn)=>onVisibility=fn};
  ctx.location={hash:"#"+encodeURIComponent(good),replace:v=>{target=v;navigations++;}};
  ctx.chrome.tabs.getCurrent=async()=>({active});
  ctx.chrome.tabs.onActivated={addListener:fn=>onActive=fn};
  vm.runInContext(code("waiting.js"),ctx);
  await onActive(); assert.equal(target,undefined);
  ctx.document.visibilityState="visible";
  let resolveFirst;
  ctx.chrome.tabs.getCurrent=()=>new Promise(resolve=>resolveFirst=resolve);
  const first=onVisibility();
  ctx.chrome.tabs.getCurrent=async()=>({active:true});
  await onActive();
  resolveFirst({active:false});await first;
  assert.equal(target,good);assert.equal(navigations,1);
  await onActive();assert.equal(navigations,1);
  console.log("OK: URL validation, sender checks, middle-click handling, message failures, deferred navigation and activation race");
})().catch(err=>{console.error(err);process.exitCode=1;});