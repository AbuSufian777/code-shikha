const fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..");
const {LANGS,LESSONS,QUIZZES,runJS,esc,searchLessons}=require(path.join(root,"app.js"));
let pass=0,fail=0;
function ok(cond,name){if(cond){pass++;console.log("✓",name)}else{fail++;console.log("✗ FAIL",name)}}
// data completeness
ok(LANGS.length===5,"5 languages");
for(const l of LANGS){
  const ls=LESSONS.filter(x=>x.lang===l.id);
  ok(ls.length===8,l.id+" has 8 lessons ("+ls.length+")");
  const ids=["intro","variables","io","conditions","loops","functions","strings"];
  ok(ids.every(i=>ls.some(x=>x.id===i)),l.id+" core topics present");
  ok(ls.some(x=>x.id==="arrays"||x.id==="lists"),l.id+" arrays/lists present");
  ok(QUIZZES[l.id]&&QUIZZES[l.id].length===3,l.id+" quiz 3 questions");
  for(const q of QUIZZES[l.id])ok(q[1].length===3&&q[2]>=0&&q[2]<3,l.id+" quiz answer valid: "+q[0].slice(0,30));
}
ok(LESSONS.length===40,"40 lessons total");
for(const x of LESSONS){
  ok(x.code.length>10&&x.out.length>0&&x.lines.length>=2,x.lang+"/"+x.id+" code+output+lines");
  ok(/[\u0980-\u09FF]/.test(x.bn),x.lang+"/"+x.id+" Bangla title");
  ok(x.lines.every(a=>a.length===3&&/[\u0980-\u09FF]/.test(a[2])),x.lang+"/"+x.id+" every line English+Bangla");
}
// JS runner actually runs lesson code and matches expected output
for(const x of LESSONS.filter(v=>v.lang==="js")){
  const got=runJS(x.code);
  ok(got===x.out,"JS runner output matches: "+x.id+" => "+JSON.stringify(got));
}
ok(runJS('console.log(2+3)')==="5","runner arithmetic");
ok(runJS('throw new Error("boom")').startsWith("Error:"),"runner error handled");
ok(esc('<script>"x"</script>')==="&lt;script&gt;&quot;x&quot;&lt;/script&gt;","esc() escapes HTML");
// files + PWA
const files=["index.html","style.css","app.js","sw.js","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png"];
for(const f of files)ok(fs.existsSync(path.join(root,f)),"exists "+f);
const sw=fs.readFileSync(path.join(root,"sw.js"),"utf8");
for(const f of files.filter(f=>f!=="sw.js"))ok(sw.includes(f),"SW precaches "+f); // SW itself is managed by browser, not precached
const man=JSON.parse(fs.readFileSync(path.join(root,"manifest.webmanifest"),"utf8"));
ok(man.display==="standalone"&&man.icons.length>=3,"manifest installable");
const html=fs.readFileSync(path.join(root,"index.html"),"utf8");
ok(html.includes("manifest.webmanifest")&&html.includes("viewport"),"index links manifest + viewport");
// no external requests / no copied branding assets
const all=files.filter(f=>/\.(html|css|js|webmanifest|svg)$/.test(f)).map(f=>fs.readFileSync(path.join(root,f),"utf8")).join("\n");
ok(!/https?:\/\//.test(all.replace(/http:\/\/www\.w3\.org\/2000\/svg/g,"")),"no external URLs (offline, no CDN)");
ok(!/programiz/i.test(all),"no Programiz name/assets copied");
// size budget (app files, excluding tests/readme/previews)
const total=files.reduce((s,f)=>s+fs.statSync(path.join(root,f)).size,0);
ok(total<300*1024,"app size <300KB: "+(total/1024).toFixed(1)+"KB");
// v2 regressions
for(const x of LESSONS){
  const n=x.code.split("\n").filter(l=>l.trim()).length;
  ok(x.lines.length===n,x.lang+"/"+x.id+" EVERY code line explained ("+n+")");
}
ok(searchLessons("javascript").length===8,"search javascript = 8");
ok(searchLessons("java").length===8,"search java = 8 (not JavaScript)");
ok(searchLessons("C++").length===8,"search C++ = 8");
ok(searchLessons("লুপ").length===5,"search লুপ = 5");
ok(runJS('console.error("oops")')==="Error: oops","runner console.error");
ok(runJS('console.warn("w")')==="Warning: w","runner console.warn");
ok(runJS('let o={};o.self=o;console.log(o)')==="[object Object]","runner circular object safe");
const app=fs.readFileSync(path.join(root,"app.js"),"utf8");
ok(app.includes("new Worker")&&app.includes("2000"),"JS runs in worker with 2s limit");
ok(app.includes("hashchange"),"hash routing for browser Back");
ok(sw.includes("code-shikha-v2")&&sw.includes("network-first"),"SW v2 network-first updates");
ok(html.includes("clearSearch")&&html.includes("progressbar"),"search clear + progress aria");
console.log("\n"+pass+" passed, "+fail+" failed, app "+(total/1024).toFixed(1)+"KB");
process.exit(fail?1:0);
