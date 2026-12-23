"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const BN_DIGITS="০১২৩৪৫৬৭৮৯";
let lang=localStorage.getItem("bj-lang")||"bn";
const num=(v,dec=0)=>{if(v==null||isNaN(v))return "—";let s=Number(v).toLocaleString("en-US",{minimumFractionDigits:dec,maximumFractionDigits:dec});return lang==="bn"?s.replace(/[0-9]/g,d=>BN_DIGITS[d]):s;};
const pct=v=>v==null?"—":num(Math.round(v*100))+"%";
const money=v=>v==null?"—":"$"+num(v);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl=u=>{if(!u)return null;let s=String(u).trim();if(!/^https?:\/\//i.test(s))s="https://"+s;try{const x=new URL(s);return(x.protocol==="http:"||x.protocol==="https:")?x.href:null;}catch{return null;}};

const COUNTRIES=[
 {code:"US",en:"United States",bn:"যুক্তরাষ্ট্র",hipo:null},
 {code:"CA",en:"Canada",bn:"কানাডা",hipo:"Canada"},
 {code:"GB",en:"United Kingdom",bn:"যুক্তরাজ্য",hipo:"United Kingdom"},
 {code:"AU",en:"Australia",bn:"অস্ট্রেলিয়া",hipo:"Australia"},
 {code:"DE",en:"Germany",bn:"জার্মানি",hipo:"Germany"},
 {code:"HU",en:"Hungary",bn:"হাঙ্গেরি",hipo:"Hungary"},
 {code:"IT",en:"Italy",bn:"ইতালি",hipo:"Italy"},
 {code:"IN",en:"India",bn:"ভারত",hipo:"India"},
 {code:"NL",en:"Netherlands",bn:"নেদারল্যান্ডস",hipo:"Netherlands"},
 {code:"SE",en:"Sweden",bn:"সুইডেন",hipo:"Sweden"},
 {code:"FI",en:"Finland",bn:"ফিনল্যান্ড",hipo:"Finland"},
 {code:"JP",en:"Japan",bn:"জাপান",hipo:"Japan"},
 {code:"KR",en:"South Korea",bn:"দক্ষিণ কোরিয়া",hipo:"Korea, Republic of"},
 {code:"FR",en:"France",bn:"ফ্রান্স",hipo:"France"},
 {code:"ES",en:"Spain",bn:"স্পেন",hipo:"Spain"},
 {code:"IE",en:"Ireland",bn:"আয়ারল্যান্ড",hipo:"Ireland"},
 {code:"NZ",en:"New Zealand",bn:"নিউজিল্যান্ড",hipo:"New Zealand"},
 {code:"MY",en:"Malaysia",bn:"মালয়েশিয়া",hipo:"Malaysia"}
];
const SUBJECTS=[
 ["any","যেকোনো সাবজেক্ট","Any subject"],["computer","কম্পিউটার সায়েন্স / আইটি","Computer Science / IT"],
 ["engineering","ইঞ্জিনিয়ারিং","Engineering"],["business_marketing","ব্যবসা / মার্কেটিং","Business / Marketing"],
 ["health","স্বাস্থ্য / চিকিৎসা","Health / Medicine"],["education","শিক্ষা","Education"],
 ["biological","জীববিজ্ঞান","Biological Sciences"],["mathematics","গণিত / পরিসংখ্যান","Mathematics / Statistics"],
 ["physical_science","ভৌত বিজ্ঞান","Physical Sciences"],["social_science","সমাজবিজ্ঞান","Social Sciences"],
 ["english","ইংরেজি / সাহিত্য","English / Literature"],["psychology","মনোবিজ্ঞান","Psychology"],
 ["visual_performing","চারুকলা / পারফর্মিং আর্টস","Visual / Performing Arts"],["architecture","স্থাপত্য","Architecture"],
 ["agriculture","কৃষি","Agriculture"],["communication","যোগাযোগ / মিডিয়া","Communication / Media"],
 ["legal","আইন","Law / Legal Studies"],["public_administration_social_service","জনপ্রশাসন / সমাজসেবা","Public Administration / Social Service"]
];
const TESTS={none:{bn:"এখনো কোনো পরীক্ষা দিইনি",en:"I have not taken a test yet"},
 ielts:{name:"IELTS",min:0,max:9,step:0.5},toefl:{name:"TOEFL iBT",min:0,max:120,step:1},
 duolingo:{name:"Duolingo",min:10,max:160,step:5},pte:{name:"PTE Academic",min:10,max:90,step:1}};
const T={
 bn:{brand:"বিদেশ যাত্রা",heroTitle:"তোমার প্রোফাইল দাও, বিশ্ববিদ্যালয় খুঁজে নাও",
  heroSub:"এসএসসি ও এইচএসসি জিপিএ, ইংরেজি পরীক্ষার স্কোর, সাবজেক্ট আর বাজেট দিলে কোন বিশ্ববিদ্যালয় তোমার জন্য কতটা মানানসই, তা সাজিয়ে দেখানো হবে।",
  formTitle:"প্রোফাইল ম্যাচ",level:"পড়ার স্তর",bachelor:"ব্যাচেলর (এইচএসসির পর)",master:"মাস্টার্স (স্নাতক শেষের পর)",
  sscGpa:"এসএসসি জিপিএ (৫.০০-এর মধ্যে)",hscGpa:"এইচএসসি জিপিএ (৫.০০-এর মধ্যে)",cgpa:"স্নাতকের সিজিপিএ (৪.০০-এর মধ্যে)",
  intake:"ইনটেক (পছন্দ)",subject:"সাবজেক্ট / মেজর",country:"দেশ",engTest:"ইংরেজি পরীক্ষা",
  budget:"টিউশন বাজেট (USD/বছর)",findBtn:"ম্যাচিং বিশ্ববিদ্যালয় দেখো",searchTitle:"নাম দিয়ে খুঁজো",searchBtn:"খুঁজো",
  searchPh:"বিশ্ববিদ্যালয়ের নাম লেখো",sourcesTitle:"তথ্যের উৎস",
  verifyNote:"আবেদনের আগে প্রতিটি তথ্য বিশ্ববিদ্যালয়ের অফিসিয়াল ওয়েবসাইটে যাচাই করে নাও। যেখানে যাচাই করা তথ্য নেই, সেখানে তা স্পষ্ট লেখা আছে।",
  footerNote:"বাংলাদেশি শিক্ষার্থীদের জন্য বিশ্ববিদ্যালয় খোঁজা",shortlist:"শর্টলিস্ট",
  statUs:"যুক্তরাষ্ট্রের বিশ্ববিদ্যালয়",statCountries:"দেশের তালিকা",statSubject:"সাবজেক্ট",
  anyIntake:"যেকোনো ইনটেক",fall:"ফল (সেপ্টেম্বর)",spring:"স্প্রিং (জানুয়ারি)",summer:"সামার (মে)",
  noLimit:"সীমা নেই",upTo:"পর্যন্ত",allCountries:"সব দেশ",countriesSelected:"টি দেশ বাছাই করা",
  dropSearch:"খুঁজো…",scoreOf:(n,a,b)=>`${n} স্কোর (${a}–${b})`,
  errGpa:"জিপিএ ঠিকমতো দাও — এসএসসি ও এইচএসসি ০ থেকে ৫.০০-এর মধ্যে।",
  errCgpa:"সিজিপিএ ঠিকমতো দাও — ০ থেকে ৪.০০-এর মধ্যে।",
  errScore:(n,a,b)=>`${n} স্কোর ${a} থেকে ${b}-এর মধ্যে হতে হবে।`,
  results:"ফলাফল",found:n=>`${n}টি বিশ্ববিদ্যালয় পাওয়া গেছে`,
  resultsNote:"ম্যাচ স্কোর তোমার প্রোফাইল, বাজেট ও সাবজেক্ট অনুযায়ী সাজানো। টিউশন ও অন্যান্য তথ্যের উৎস: U.S. Department of Education, College Scorecard।",
  matchScore:"ম্যাচ স্কোর",tuition:"টিউশন (USD/বছর)",acceptance:"ভর্তির হার",gradRate:"গ্র্যাজুয়েশন হার",
  intl:"আন্তর্জাতিক শিক্ষার্থী",netPrice:"গড় নেট খরচ",retention:"ধরে-রাখার হার",students:"শিক্ষার্থী",
  sat:"গড় SAT",details:"বিস্তারিত",official:"অফিসিয়াল ওয়েবসাইট",save:"সেভ করো",saved:"সেভ করা",
  compare:"তুলনা",inCompare:"তুলনায় আছে",loadMore:"আরও দেখাও",
  unverified:"IELTS / আবেদন ফি / ডেডলাইন: যাচাই হয়নি — অফিসিয়াল ওয়েবসাইটে দেখে নাও।",
  dirNote:"এই দেশের ক্ষেত্রে শুধু বিশ্ববিদ্যালয়ের নাম ও অফিসিয়াল ওয়েবসাইট দেখানো হচ্ছে; টিউশন/IELTS যাচাই হয়নি।",
  dirSource:"উৎস: Hipolabs Universities API",
  capital:"রাজধানী",region:"অঞ্চল",income:"আয়ের স্তর",holidays:"আসন্ন সরকারি ছুটি",
  countrySource:"উৎস: World Bank ও Nager.Date",
  weather:"শহরের এখনকার আবহাওয়া",feels:"অনুভূত তাপমাত্রা",humidity:"আর্দ্রতা",wind:"বাতাস",localTime:"স্থানীয় সময়",
  weatherSource:"উৎস: Open-Meteo",map:"মানচিত্রে দেখো",
  compareTitle:"তুলনা",compareBtn:"তুলনা দেখো",clear:"মুছে ফেলো",selected:n=>`${n}টি বাছাই করা`,
  shortlistTitle:"তোমার শর্টলিস্ট",emptyShortlist:"এখনো কিছু সেভ করোনি। কার্ডে “সেভ করো” চাপলেই এখানে আসবে।",
  remove:"সরাও",noResults:"কোনো বিশ্ববিদ্যালয় পাওয়া যায়নি। নামটা আবার দেখে চেষ্টা করো।",
  loading:"লোড হচ্ছে…",loadFail:"তথ্য লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করো।",
  sources:["যুক্তরাষ্ট্রের বিশ্ববিদ্যালয়, টিউশন, ভর্তির হার, গ্র্যাজুয়েশন হার — U.S. Department of Education, College Scorecard (অফিসিয়াল ডেটাসেট)।",
   "অন্যান্য দেশের বিশ্ববিদ্যালয়ের তালিকা ও অফিসিয়াল ওয়েবসাইট — Hipolabs Universities API।",
   "দেশের রাজধানী, অঞ্চল, আয়ের স্তর — World Bank API। সরকারি ছুটি — Nager.Date API।",
   "শহরের আবহাওয়া ও স্থানীয় সময় — Open-Meteo API।",
   "সব API-ই ফ্রি ও চাবি-ছাড়া (keyless); এই ওয়েবসাইটে কোনো API key বা গোপন তথ্য নেই।"]},
 en:{brand:"BideshJatra",heroTitle:"Give your profile, find your university",
  heroSub:"Enter your SSC and HSC GPA, English test score, subject and budget to see which universities fit you best, ranked for you.",
  formTitle:"Profile match",level:"Study level",bachelor:"Bachelor's (after HSC)",master:"Master's (after graduation)",
  sscGpa:"SSC GPA (out of 5.00)",hscGpa:"HSC GPA (out of 5.00)",cgpa:"Bachelor's CGPA (out of 4.00)",
  intake:"Intake (preference)",subject:"Subject / major",country:"Country",engTest:"English test",
  budget:"Tuition budget (USD/year)",findBtn:"Show matching universities",searchTitle:"Search by name",searchBtn:"Search",
  searchPh:"Type a university name",sourcesTitle:"Data sources",
  verifyNote:"Verify every detail on the university's official website before applying. Where information is unverified, it is clearly labeled.",
  footerNote:"University search for Bangladeshi students",shortlist:"Shortlist",
  statUs:"US universities",statCountries:"Countries listed",statSubject:"Subjects",
  anyIntake:"Any intake",fall:"Fall (September)",spring:"Spring (January)",summer:"Summer (May)",
  noLimit:"No limit",upTo:"up to",allCountries:"All countries",countriesSelected:"countries selected",
  dropSearch:"Search…",scoreOf:(n,a,b)=>`${n} score (${a}–${b})`,
  errGpa:"Enter valid GPAs — SSC and HSC between 0 and 5.00.",
  errCgpa:"Enter a valid CGPA — between 0 and 4.00.",
  errScore:(n,a,b)=>`${n} score must be between ${a} and ${b}.`,
  results:"Results",found:n=>`${n} universities found`,
  resultsNote:"Match scores are ranked by your profile, budget and subject. Tuition and other data source: U.S. Department of Education, College Scorecard.",
  matchScore:"Match score",tuition:"Tuition (USD/year)",acceptance:"Acceptance rate",gradRate:"Graduation rate",
  intl:"International students",netPrice:"Average net price",retention:"Retention rate",students:"Students",
  sat:"Average SAT",details:"Details",official:"Official website",save:"Save",saved:"Saved",
  compare:"Compare",inCompare:"In compare",loadMore:"Load more",
  unverified:"IELTS / application fee / deadline: unverified — check the official website.",
  dirNote:"For this country only university names and official websites are shown; tuition/IELTS are unverified.",
  dirSource:"Source: Hipolabs Universities API",
  capital:"Capital",region:"Region",income:"Income level",holidays:"Upcoming public holidays",
  countrySource:"Source: World Bank and Nager.Date",
  weather:"Current city weather",feels:"Feels like",humidity:"Humidity",wind:"Wind",localTime:"Local time",
  weatherSource:"Source: Open-Meteo",map:"View on map",
  compareTitle:"Compare",compareBtn:"View compare",clear:"Clear",selected:n=>`${n} selected`,
  shortlistTitle:"Your shortlist",emptyShortlist:"Nothing saved yet. Tap “Save” on a card and it will appear here.",
  remove:"Remove",noResults:"No university found. Check the name and try again.",
  loading:"Loading…",loadFail:"Could not load data. Check your connection and try again.",
  sources:["US universities, tuition, acceptance and graduation rates — U.S. Department of Education, College Scorecard (official dataset).",
   "University lists and official websites for other countries — Hipolabs Universities API.",
   "Country capital, region and income level — World Bank API. Public holidays — Nager.Date API.",
   "City weather and local time — Open-Meteo API.",
   "Every API used is free and keyless; this website contains no API key or secret."]}
};
const t=()=>T[lang];
const countryName=c=>lang==="bn"?c.bn:c.en;
const subjectName=s=>lang==="bn"?s[1]:s[2];

let usData=null, selectedSubject="any", selectedCountries=new Set(), compareList=[];
let shortlist=JSON.parse(localStorage.getItem("bj-shortlist")||"[]");
let currentResults=[], shownCount=0, lastProfile=null;
const dirCache={};

function applyLang(){
  document.documentElement.lang=lang;
  document.title=lang==="bn"?"বিদেশ যাত্রা — BideshJatra":"BideshJatra — University Finder";
  $$("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(t()[k])el.textContent=t()[k];});
  $("#langBn").classList.toggle("active",lang==="bn");
  $("#langEn").classList.toggle("active",lang==="en");
  $("#uniSearch").placeholder=t().searchPh;
  $("#sscGpa").placeholder=num(4.50,2);$("#hscGpa").placeholder=num(4.50,2);$("#cgpa").placeholder=num(3.50,2);
  buildSelects();updateSubjectBtn();updateCountryBtn();renderStats();renderShortlistBtn();renderSources();updateScoreField();renderCompareTray();
  if(currentResults.length)renderResults(false);
}
function renderStats(){
  const us=usData?usData.length:1855;
  $("#stats").innerHTML=[[num(us),t().statUs],[num(COUNTRIES.length),t().statCountries],[num(SUBJECTS.length-1),t().statSubject]]
    .map(([v,l])=>`<div class="stat"><b>${v}</b><span>${esc(l)}</span></div>`).join("");
}
function buildSelects(){
  const intake=$("#intake"),iv=intake.value||"any";
  intake.innerHTML=[["any",t().anyIntake],["fall",t().fall],["spring",t().spring],["summer",t().summer]]
    .map(([v,l])=>`<option value="${v}">${esc(l)}</option>`).join("");intake.value=iv;
  const test=$("#testSelect"),tv=test.value||"none";
  test.innerHTML=Object.entries(TESTS).map(([v,x])=>`<option value="${v}">${esc(x.name||x[lang])}</option>`).join("");test.value=tv;
  const budget=$("#budget"),bv=budget.value||"0";
  budget.innerHTML=[0,10000,15000,20000,25000,30000,40000,50000].map(v=>
    `<option value="${v}">${v===0?esc(t().noLimit):"$"+num(v)+" "+esc(t().upTo)}</option>`).join("");budget.value=bv;
}
function renderSources(){$("#sourcesList").innerHTML=t().sources.map(s=>`<li>${esc(s)}</li>`).join("");}
function renderShortlistBtn(){$("#shortlistBtn").textContent=`${t().shortlist} (${num(shortlist.length)})`;}

function setupDropdown(dropId,itemsFn,onPick){
  const drop=$(dropId),panel=drop.querySelector(".drop-panel"),search=drop.querySelector(".drop-search"),list=drop.querySelector(".drop-list");
  search.placeholder=t().dropSearch;
  const render=()=>{
    const q=search.value.trim().toLowerCase();
    list.innerHTML=itemsFn().filter(i=>!q||i.label.toLowerCase().includes(q)||i.alt.toLowerCase().includes(q))
      .map(i=>`<button type="button" class="drop-item" data-v="${esc(i.value)}"><span>${esc(i.label)}</span>${i.checked?'<span class="tick">✓</span>':""}</button>`).join("");
    list.querySelectorAll(".drop-item").forEach(b=>b.onclick=()=>{onPick(b.dataset.v);render();});
  };
  drop.querySelector(".drop-btn").onclick=e=>{e.stopPropagation();
    $$(".drop-panel").forEach(p=>{if(p!==panel)p.classList.add("hidden");});
    panel.classList.toggle("hidden");search.placeholder=t().dropSearch;render();
    if(!panel.classList.contains("hidden"))search.focus();};
  let deb;search.oninput=()=>{clearTimeout(deb);deb=setTimeout(render,120);};
  panel.onclick=e=>e.stopPropagation();
}
document.addEventListener("click",()=>$$(".drop-panel").forEach(p=>p.classList.add("hidden")));

function updateSubjectBtn(){
  const s=SUBJECTS.find(x=>x[0]===selectedSubject);
  $("#subjectBtn").innerHTML=`<span>${esc(subjectName(s))}</span>`;
}
function updateCountryBtn(){
  const label=selectedCountries.size===0?t().allCountries
    :selectedCountries.size===1?countryName(COUNTRIES.find(c=>c.code===[...selectedCountries][0]))
    :`${num(selectedCountries.size)} ${t().countriesSelected}`;
  $("#countryBtn").innerHTML=`<span>${esc(label)}</span>`;
  $("#countryChips").innerHTML=[...selectedCountries].map(code=>{
    const c=COUNTRIES.find(x=>x.code===code);
    return `<span class="chip">${esc(countryName(c))}<button type="button" data-code="${code}" aria-label="Remove">✕</button></span>`;}).join("");
  $$("#countryChips button").forEach(b=>b.onclick=()=>{selectedCountries.delete(b.dataset.code);updateCountryBtn();});
}
setupDropdown("#subjectDrop",()=>SUBJECTS.map(s=>({value:s[0],label:subjectName(s),alt:s[1]+" "+s[2],checked:s[0]===selectedSubject})),
  v=>{selectedSubject=v;updateSubjectBtn();$("#subjectDrop .drop-panel").classList.add("hidden");});
setupDropdown("#countryDrop",()=>[{value:"ALL",label:t().allCountries,alt:"all countries সব দেশ",checked:selectedCountries.size===0},
  ...COUNTRIES.map(c=>({value:c.code,label:countryName(c),alt:c.en+" "+c.bn,checked:selectedCountries.has(c.code)}))],
  v=>{if(v==="ALL")selectedCountries.clear();else selectedCountries.has(v)?selectedCountries.delete(v):selectedCountries.add(v);updateCountryBtn();});

function updateScoreField(){
  const v=$("#testSelect").value,field=$("#scoreField");
  if(v==="none"){field.classList.add("hidden");return;}
  const x=TESTS[v];field.classList.remove("hidden");
  $("#scoreLabel").textContent=t().scoreOf(x.name,num(x.min),num(x.max));
  $("#testScore").placeholder=num(v==="ielts"?6.5:v==="toefl"?80:v==="duolingo"?110:58,v==="ielts"?1:0);
}
$("#testSelect").addEventListener("change",updateScoreField);
$$('input[name="level"]').forEach(r=>r.addEventListener("change",()=>{
  const master=document.querySelector('input[name="level"]:checked').value==="master";
  $("#sscField").classList.toggle("hidden",master);
  $("#hscField").classList.toggle("hidden",master);
  $("#cgpaField").classList.toggle("hidden",!master);
}));
const parseNum=s=>{const v=parseFloat(String(s).replace(/[০-৯]/g,d=>BN_DIGITS.indexOf(d)).replace(/,/g,""));return isNaN(v)?null:v;};

async function loadUs(){
  if(usData)return usData;
  const parts=await Promise.all(Array.from({length:12},(_,i)=>fetch(`data/us-${i}.json`).then(r=>{if(!r.ok)throw new Error("us");return r.json();})));
  usData=parts.flat();renderStats();return usData;
}
function matchScore(u,p){
  let score=50;
  if(p.budget>0&&u.t){score+=u.t<=p.budget?22:-Math.min(30,(u.t-p.budget)/1200);}
  else if(u.t){score+=u.t<15000?12:u.t<25000?6:0;}
  const gpaRatio=p.level==="master"?p.cgpa/4:((p.ssc+p.hsc)/2)/5;
  if(u.ar!=null){const fit=1-Math.abs((1-u.ar)-gpaRatio);score+=fit*16;}
  if(p.subject!=="any"){const share=u.p?.[p.subject]||0;score+=Math.min(14,share*90);}
  if(u.intl)score+=Math.min(6,u.intl*60);
  if(u.gr)score+=u.gr*6;
  return Math.max(1,Math.min(99,Math.round(score)));
}
function uniCard(u,rank){
  const url=safeUrl(u.u),saved=shortlist.some(x=>x.n===u.n),inCmp=compareList.some(x=>x.n===u.n);
  return `<article class="uni-card">
    <div class="rank-chip${rank<=3?" top":""}">${num(rank)}</div>
    <div class="uni-main">
      <div class="uni-name">${esc(u.n)}</div>
      <div class="uni-loc">${esc(u.c||"")}${u.s?", "+esc(u.s):""} · ${esc(countryName(COUNTRIES[0]))}</div>
      ${u.score!=null?`<div class="match-line">${esc(t().matchScore)}: ${num(u.score)}</div>`:""}
      <div class="uni-grid">
        <div class="cell"><span>${esc(t().tuition)}</span><b>${money(u.t)}</b></div>
        <div class="cell"><span>${esc(t().acceptance)}</span><b>${pct(u.ar)}</b></div>
        <div class="cell"><span>${esc(t().gradRate)}</span><b>${pct(u.gr)}</b></div>
        <div class="cell"><span>${esc(t().intl)}</span><b>${pct(u.intl)}</b></div>
      </div>
      <div class="card-actions">
        <button class="ghost-btn" data-act="details" data-n="${esc(u.n)}">${esc(t().details)}</button>
        ${url?`<a class="ghost-btn" href="${url}" target="_blank" rel="noopener">${esc(t().official)}</a>`:""}
        <button class="ghost-btn${saved?" saved":""}" data-act="save" data-n="${esc(u.n)}">${esc(saved?t().saved:t().save)}</button>
        <button class="ghost-btn" data-act="compare" data-n="${esc(u.n)}">${esc(inCmp?t().inCompare:t().compare)}</button>
      </div>
    </div></article>`;
}
function bindCardActions(root){
  root.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>{
    const u=(usData||[]).find(x=>x.n===b.dataset.n)||shortlist.find(x=>x.n===b.dataset.n);
    if(!u)return;
    if(b.dataset.act==="details")openDetail(u);
    if(b.dataset.act==="save")toggleSave(u);
    if(b.dataset.act==="compare")toggleCompare(u);
  });
}
function renderResults(reset=true){
  const wrap=$("#results");
  $("#resultsSection").classList.remove("hidden");
  $("#resultsTitle").textContent=`${t().results} — ${t().found(num(currentResults.length))}`;
  $("#resultsNote").textContent=t().resultsNote;
  if(reset)shownCount=0;
  shownCount=Math.min(currentResults.length,shownCount+20);
  wrap.innerHTML=currentResults.slice(0,shownCount).map((u,i)=>uniCard(u,i+1)).join("")
    ||`<div class="card">${esc(t().noResults)}</div>`;
  bindCardActions(wrap);
  const more=$("#loadMore");
  more.classList.toggle("hidden",shownCount>=currentResults.length);
  more.textContent=t().loadMore;
}
$("#loadMore").onclick=()=>renderResults(false);

async function renderDirectory(code,container){
  const c=COUNTRIES.find(x=>x.code===code);if(!c||!c.hipo)return;
  const sec=document.createElement("div");
  sec.innerHTML=`<h3 class="group-title">${esc(countryName(c))}</h3><p class="note">${esc(t().loading)}</p>`;
  container.appendChild(sec);
  try{
    if(!dirCache[code]){
      const r=await fetch("https://universities.hipolabs.com/search?country="+encodeURIComponent(c.hipo));
      if(!r.ok)throw new Error("hipo");
      dirCache[code]=await r.json();
    }
    const list=dirCache[code];
    let shown=5;
    const draw=()=>{
      sec.innerHTML=`<h3 class="group-title">${esc(countryName(c))} — ${esc(t().found(num(list.length)))}</h3>
        <p class="note">${esc(t().dirNote)} ${esc(t().dirSource)}</p>
        <div class="country-strip" data-strip></div>`+
        list.slice(0,shown).map((u,i)=>{
          const url=safeUrl(u.web_pages?.[0]);
          return `<div class="dir-row"><div class="rank-chip">${num(i+1)}</div>
            <div class="dir-main"><div class="uni-name">${esc(u.name)}</div>
            <div class="uni-loc">${esc(u["state-province"]||countryName(c))}</div></div>
            <div class="dir-actions">${url?`<a class="ghost-btn" href="${url}" target="_blank" rel="noopener">${esc(t().official)}</a>`:""}</div></div>`;}).join("")+
        (shown<list.length?`<button class="ghost-btn wide" data-more>${esc(t().loadMore)}</button>`:"");
      const mb=sec.querySelector("[data-more]");
      if(mb)mb.onclick=()=>{shown+=20;draw();};
      fillCountryStrip(code,sec.querySelector("[data-strip]"));
    };
    draw();
  }catch{sec.innerHTML=`<h3 class="group-title">${esc(countryName(c))}</h3><p class="note">${esc(t().loadFail)}</p>`;}
}
async function countryFacts(code){
  const [wb,hol]=await Promise.allSettled([
    fetch(`https://api.worldbank.org/v2/country/${code}?format=json`).then(r=>r.json()),
    fetch(`https://date.nager.at/api/v3/NextPublicHolidays/${code}`).then(r=>r.json())
  ]);
  const info=wb.status==="fulfilled"?wb.value?.[1]?.[0]:null;
  const holidays=hol.status==="fulfilled"&&Array.isArray(hol.value)?hol.value.slice(0,4):[];
  if(!info&&!holidays.length)return null;
  return {capital:info?.capitalCity,region:info?.region?.value,income:info?.incomeLevel?.value,holidays};
}
const REGION_BN={"North America":"উত্তর আমেরিকা","Europe & Central Asia":"ইউরোপ ও মধ্য এশিয়া","East Asia & Pacific":"পূর্ব এশিয়া ও প্রশান্ত মহাসাগরীয় অঞ্চল","South Asia":"দক্ষিণ এশিয়া","Latin America & Caribbean":"লাতিন আমেরিকা ও ক্যারিবীয় অঞ্চল"};
const INCOME_BN={"High income":"উচ্চ আয়","Upper middle income":"উচ্চ-মধ্যম আয়","Lower middle income":"নিম্ন-মধ্যম আয়","Low income":"নিম্ন আয়"};
const locVal=(v,map)=>lang==="bn"?(map[v]||v):v;
function factsHtml(f){
  if(!f)return "";
  const rows=[];
  if(f.capital)rows.push(`<p><b>${esc(t().capital)}:</b> ${esc(f.capital)}</p>`);
  if(f.region)rows.push(`<p><b>${esc(t().region)}:</b> ${esc(locVal(f.region,REGION_BN))}</p>`);
  if(f.income)rows.push(`<p><b>${esc(t().income)}:</b> ${esc(locVal(f.income,INCOME_BN))}</p>`);
  if(f.holidays?.length)rows.push(`<p><b>${esc(t().holidays)}:</b> ${f.holidays.map(h=>esc(h.localName||h.name)).join(" · ")}</p>`);
  return rows.join("")+`<p class="source-tag">${esc(t().countrySource)}</p>`;
}
async function fillCountryStrip(code,el){
  if(!el)return;
  try{const f=await countryFacts(code);if(f)el.innerHTML=factsHtml(f);else el.remove();}
  catch{el.remove();}
}

$("#matchForm").addEventListener("submit",async e=>{
  e.preventDefault();
  const err=$("#formError");err.classList.add("hidden");
  const level=document.querySelector('input[name="level"]:checked').value;
  const p={level,subject:selectedSubject,budget:parseInt($("#budget").value,10)||0};
  if(level==="master"){
    p.cgpa=parseNum($("#cgpa").value);
    if(p.cgpa==null||p.cgpa<0||p.cgpa>4){err.textContent=t().errCgpa;err.classList.remove("hidden");return;}
  }else{
    p.ssc=parseNum($("#sscGpa").value);p.hsc=parseNum($("#hscGpa").value);
    if(p.ssc==null||p.hsc==null||p.ssc<0||p.ssc>5||p.hsc<0||p.hsc>5){err.textContent=t().errGpa;err.classList.remove("hidden");return;}
  }
  const test=$("#testSelect").value;
  if(test!=="none"){
    const x=TESTS[test],score=parseNum($("#testScore").value);
    if(score==null||score<x.min||score>x.max){err.textContent=t().errScore(x.name,num(x.min),num(x.max));err.classList.remove("hidden");return;}
    p.test=test;p.testScore=score;
  }
  lastProfile=p;
  const codes=selectedCountries.size?[...selectedCountries]:COUNTRIES.map(c=>c.code);
  const wrap=$("#results");$("#resultsSection").classList.remove("hidden");
  wrap.innerHTML=`<div class="card">${esc(t().loading)}</div>`;
  $("#resultsSection").scrollIntoView({behavior:"smooth"});
  try{
    let html="";
    if(codes.includes("US")){
      const data=await loadUs();
      let list=data.filter(u=>level==="bachelor"||u.grad);
      if(p.budget>0)list=list.filter(u=>u.t&&u.t<=p.budget);
      if(p.subject!=="any")list=list.filter(u=>(u.p?.[p.subject]||0)>0);
      currentResults=list.map(u=>({...u,score:matchScore(u,p)})).sort((a,b)=>b.score-a.score);
      renderResults(true);
    }else{
      currentResults=[];shownCount=0;
      $("#resultsTitle").textContent=t().results;$("#resultsNote").textContent="";
      wrap.innerHTML="";$("#loadMore").classList.add("hidden");
    }
    const dirWrap=document.createElement("div");dirWrap.id="dirWrap";
    wrap.appendChild(dirWrap);
    for(const code of codes.filter(c=>c!=="US"))await renderDirectory(code,dirWrap);
  }catch{wrap.innerHTML=`<div class="card">${esc(t().loadFail)}</div>`;}
});

let searchDeb;
async function doSearch(){
  const q=$("#uniSearch").value.trim().toLowerCase();if(!q)return;
  const wrap=$("#results");$("#resultsSection").classList.remove("hidden");
  wrap.innerHTML=`<div class="card">${esc(t().loading)}</div>`;
  $("#resultsSection").scrollIntoView({behavior:"smooth"});
  try{
    const data=await loadUs();
    currentResults=data.filter(u=>u.n.toLowerCase().includes(q)).slice(0,60).map(u=>({...u,score:null}));
    renderResults(true);
    $("#resultsNote").textContent=t().resultsNote;
  }catch{wrap.innerHTML=`<div class="card">${esc(t().loadFail)}</div>`;}
}
$("#uniSearchBtn").onclick=doSearch;
$("#uniSearch").addEventListener("input",()=>{clearTimeout(searchDeb);searchDeb=setTimeout(()=>{if($("#uniSearch").value.trim().length>=3)doSearch();},450);});
$("#uniSearch").addEventListener("keydown",e=>{if(e.key==="Enter")doSearch();});

function toggleSave(u){
  const i=shortlist.findIndex(x=>x.n===u.n);
  if(i>=0)shortlist.splice(i,1);else shortlist.push(u);
  localStorage.setItem("bj-shortlist",JSON.stringify(shortlist));
  renderShortlistBtn();if(currentResults.length)renderResults(false);
}
function toggleCompare(u){
  const i=compareList.findIndex(x=>x.n===u.n);
  if(i>=0)compareList.splice(i,1);else if(compareList.length<3)compareList.push(u);
  renderCompareTray();if(currentResults.length)renderResults(false);
}
function renderCompareTray(){
  const tray=$("#compareTray");
  if(!compareList.length){tray.classList.add("hidden");return;}
  tray.classList.remove("hidden");
  tray.innerHTML=`<span>${esc(t().selected(num(compareList.length)))}</span>
    <button id="cmpOpen">${esc(t().compareBtn)}</button>
    <button id="cmpClear" class="clear">${esc(t().clear)}</button>`;
  $("#cmpClear").onclick=()=>{compareList=[];renderCompareTray();if(currentResults.length)renderResults(false);};
  $("#cmpOpen").onclick=openCompare;
}
function openModal(html){$("#modalBody").innerHTML=html;$("#modalWrap").classList.remove("hidden");}
function closeModal(){$("#modalWrap").classList.add("hidden");}
$("#modalClose").onclick=closeModal;
$("#modalWrap").addEventListener("click",e=>{if(e.target.id==="modalWrap")closeModal();});

async function openDetail(u){
  const url=safeUrl(u.u);
  const cells=[[t().tuition,money(u.t)],[t().netPrice,money(u.np)],[t().acceptance,pct(u.ar)],
    [t().gradRate,pct(u.gr)],[t().retention,pct(u.rt)],[t().intl,pct(u.intl)],
    [t().students,u.sz?num(u.sz):"—"],[t().sat,u.sat?num(u.sat):"—"]];
  openModal(`<h3>${esc(u.n)}</h3>
    <p class="note">${esc(u.c||"")}${u.s?", "+esc(u.s):""} · ${esc(countryName(COUNTRIES[0]))}</p>
    <div class="detail-grid">${cells.map(([l,v])=>`<div class="cell"><span>${esc(l)}</span><b>${esc(v)}</b></div>`).join("")}</div>
    <div class="info-box"><p>${esc(t().unverified)}</p>
    ${url?`<p><a href="${url}" target="_blank" rel="noopener">${esc(t().official)}</a></p>`:""}
    <p class="source-tag">${esc(t().resultsNote)}</p></div>
    <div class="info-box" id="weatherBox"><h4>${esc(t().weather)}</h4><p>${esc(t().loading)}</p></div>
    <div class="info-box" id="countryBox"><h4>${esc(countryName(COUNTRIES[0]))}</h4><p>${esc(t().loading)}</p></div>`);
  fillWeather(u);fillCountryStrip("US",$("#countryBox"));
}
async function fillWeather(u){
  const box=$("#weatherBox");if(!box||!u.c)return;
  try{
    const g=await fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&name="+encodeURIComponent(u.c)).then(r=>r.json());
    const place=g.results?.[0];if(!place)throw new Error("geo");
    const w=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m&timezone=auto`).then(r=>r.json());
    const c=w.current;if(!c)throw new Error("wx");
    const time=new Date(c.time).toLocaleString(lang==="bn"?"bn-BD":"en-US",{hour:"numeric",minute:"2-digit"});
    box.innerHTML=`<h4>${esc(t().weather)} — ${esc(u.c)}</h4>
      <p><b>${num(Math.round(c.temperature_2m))}°C</b> · ${esc(t().feels)} ${num(Math.round(c.apparent_temperature))}°C</p>
      <p>${esc(t().humidity)}: ${num(c.relative_humidity_2m)}% · ${esc(t().wind)}: ${num(Math.round(c.wind_speed_10m))} km/h</p>
      <p>${esc(t().localTime)}: ${esc(time)} (${esc(w.timezone||"")})</p>
      <p><a href="https://www.openstreetmap.org/?mlat=${place.latitude}&mlon=${place.longitude}#map=11/${place.latitude}/${place.longitude}" target="_blank" rel="noopener">${esc(t().map)}</a></p>
      <p class="source-tag">${esc(t().weatherSource)}</p>`;
  }catch{box.remove();}
}
function openCompare(){
  const rows=[[t().tuition,u=>money(u.t)],[t().netPrice,u=>money(u.np)],[t().acceptance,u=>pct(u.ar)],
    [t().gradRate,u=>pct(u.gr)],[t().retention,u=>pct(u.rt)],[t().intl,u=>pct(u.intl)],
    [t().students,u=>u.sz?num(u.sz):"—"],[t().sat,u=>u.sat?num(u.sat):"—"]];
  openModal(`<h3>${esc(t().compareTitle)}</h3>
    <div style="overflow:auto"><table class="compare">
    <tr><th></th>${compareList.map(u=>`<th>${esc(u.n)}<br><span class="source-tag">${esc(u.c||"")}, ${esc(u.s||"")}</span></th>`).join("")}</tr>
    ${rows.map(([l,f])=>`<tr><th>${esc(l)}</th>${compareList.map(u=>`<td>${esc(f(u))}</td>`).join("")}</tr>`).join("")}
    </table></div><p class="note">${esc(t().unverified)}</p>`);
}
$("#shortlistBtn").onclick=()=>{
  openModal(`<h3>${esc(t().shortlistTitle)}</h3>`+(shortlist.length
    ?shortlist.map((u,i)=>uniCard(u,i+1)).join("")
    :`<p class="note">${esc(t().emptyShortlist)}</p>`));
  bindCardActions($("#modalBody"));
};
$("#langBn").onclick=()=>{lang="bn";localStorage.setItem("bj-lang",lang);applyLang();};
$("#langEn").onclick=()=>{lang="en";localStorage.setItem("bj-lang",lang);applyLang();};

applyLang();
loadUs().catch(()=>{});
