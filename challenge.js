// The 24-hour challenge on the front page. State lives in this browser only (localStorage);
// a dare lives entirely in the link's hash. Two things leave the page: an email address, if someone
// types one in, and the event counts in config.js, if a counter is set.
(function(){
  const $=id=>document.getElementById(id), DAY=864e5, KEY="aia24";
  const HOME=location.protocol.startsWith("http")?location.origin+"/":"https://aiholics.org/";
  const CAUSES=[
    "I needed one quick thing",
    "I had to answer an email",
    "I couldn't decide what to eat",
    "Work made me",
    "I asked it whether this counted",
    "I wanted to tell it how well I was doing",
    "I missed it",
    "I don't want to talk about it"
  ];
  const NOTES=[
    "It's always one quick thing. It has never once been one, or quick.",
    "The email was four words long. It had been fine.",
    "You were standing in front of an open fridge. We know.",
    "They'd say the same about you.",
    "It said \"Great question!\" It counted.",
    "It was very proud of you. That's what makes it so hard.",
    "It didn't notice you were gone. It never does.",
    "That's all right. The room has heard worse, mostly from Mike."
  ];
  const mem={};
  const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{};}catch(e){return mem.s||{};}};
  const save=s=>{mem.s=s;try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}};
  let s=load();
  if(!Number.isFinite(s.start)||s.start>Date.now())s={};

  const clock=ms=>{const t=Math.floor(ms/1000);return[Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(n=>String(n).padStart(2,"0")).join(":");};
  const unit=(n,w)=>n+" "+w+(n===1?"":"s");
  function words(ms){
    const t=Math.floor(ms/1000),h=Math.floor(t/3600),m=Math.floor(t/60)%60;
    if(h)return unit(h,"hour")+(m?" "+unit(m,"minute"):"");
    return m?unit(m,"minute"):unit(t,"second");
  }
  let tt;function toast(t){$("toast").textContent=t;$("toast").classList.add("on");clearTimeout(tt);tt=setTimeout(()=>$("toast").classList.remove("on"),2600);}

  // ---------- views ----------
  const TITLE=document.title;
  function show(v){for(const k of["idle","run","cause","done"])$("v-"+k).hidden=k!==v;}
  const lasted=()=>Math.max(0,(s.end||Date.now())-s.start);
  const won=()=>lasted()>=DAY;
  const count=n=>window.aiaCount&&window.aiaCount(n);
  // After a relapse or a finish: one thing to buy (once it has a store link) and one email box.
  function after(){
    const link=(window.AIA_SHOP_LINKS||{})[window.AIA_OFFER];
    $("offer").hidden=!link;
    if(link){$("buy").href=link;$("offerline").textContent=won()?"You have nothing to confess. You could still wear the shirt.":"You've already admitted it once today. Now put it on a shirt.";}
    $("fine").hidden=won()||!window.AIA_FINE_URL;
    $("mail").hidden=!!s.mailed;$("mailed").hidden=!s.mailed;
  }
  function render(){
    if(!s.start){document.title=TITLE;return show("idle");}
    if(s.end){
      document.title=TITLE;
      $("outcome").textContent=won()?"You went 24 hours without AI.":"You lasted "+words(lasted())+".";
      $("outcomenote").textContent=won()?"You're eligible to attend a meeting. Bring a book. We don't think anyone else is coming.":NOTES[s.cause]||NOTES[7];
      after();
      return show("done");
    }
    show("run");tick();
  }
  function tick(){
    if(!s.start||s.end||$("v-run").hidden)return;
    const ms=lasted();
    if(ms>=DAY){s.end=s.start+DAY;save(s);count("finish");return render();}
    $("clock").textContent=clock(ms);$("bar").style.width=ms/DAY*100+"%";
    document.title=clock(ms)+" without AI";
    $("runnote").textContent=ms<6e4?"You can close this page now. In fact, you should.":clock(DAY-ms)+" to go. Come back when it's over, one way or the other.";
  }
  setInterval(tick,500);
  document.addEventListener("visibilitychange",tick);
  // A second tab may have started or ended the run.
  addEventListener("storage",e=>{if(e.key===KEY){s=load();render();}});

  $("start").onclick=()=>{s={start:Date.now(),mailed:s.mailed};save(s);count("start");render();$("relapse").focus({preventScroll:true});};
  $("relapse").onclick=()=>{s.pending=Date.now();show("cause");$("causeq").focus({preventScroll:true});};
  $("falsealarm").onclick=()=>{delete s.pending;render();};
  $("again").onclick=()=>{s={mailed:s.mailed};save(s);render();$("start").focus({preventScroll:true});};
  CAUSES.forEach((c,i)=>{const b=document.createElement("button");b.type="button";b.textContent=c;
    b.onclick=()=>{s={start:s.start,end:Math.min(s.pending||Date.now(),s.start+DAY),cause:i,mailed:s.mailed};save(s);count(won()?"finish":"relapse");render();$("outcome").focus({preventScroll:true});$("card").scrollIntoView({block:"center"});};
    $("causes").appendChild(b);});

  // ---------- dares ----------
  // #beat=<seconds>.<cause index>
  const m=/^#beat=(\d{1,5})(?:\.(\d))?$/.exec(location.hash);
  if(m&&+m[1]<=86400){
    const c=CAUSES[m[2]];
    $("dare").textContent=+m[1]>=86400?"Someone who knows you went the full 24 hours. They think you can't.":
      `Someone who knows you lasted ${words(m[1]*1000)}.${c?` What got them: "${c}."`:""} Beat it.`;
    $("dare").hidden=false;
  }
  const dareUrl=()=>HOME+"#beat="+Math.floor(lasted()/1000)+(won()?"":"."+s.cause);
  const dareText=()=>won()?"I went 24 hours without AI. I don't think you can.":`I lasted ${words(lasted())} without AI. What got me: "${CAUSES[s.cause]||CAUSES[7]}." Beat it.`;
  $("share").onclick=()=>{
    count("dare");
    if(navigator.share)return navigator.share({text:dareText(),url:dareUrl()}).catch(()=>{});
    const t=dareText()+" "+dareUrl();
    const ok=()=>toast("Copied. Paste it to someone worse.");
    (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(ok).catch(()=>window.prompt("Copy this:",t));
  };

  // ---------- picture ----------
  function wrap(g,text,x,y,width,lh){
    let line="";for(const w of text.split(" ")){const t=line?line+" "+w:w;if(line&&g.measureText(t).width>width){g.fillText(line,x,y);y+=lh;line=w;}else line=t;}
    g.fillText(line,x,y);return y+lh;
  }
  async function frame(){
    try{await Promise.all(['90px "Alfa Slab One"','700 40px "Courier Prime"','48px "Source Serif 4"'].map(f=>document.fonts.load(f)));}catch(e){}
    const c=document.createElement("canvas");c.width=1080;c.height=1350;const g=c.getContext("2d");
    g.fillStyle="#14233d";g.fillRect(0,0,1080,1350);
    g.strokeStyle="#e2b85a";g.lineWidth=6;g.strokeRect(45,45,990,1260);
    g.fillStyle="#e9eef4";g.font='44px "Alfa Slab One",Georgia';g.fillText("AIholics AInonymous",100,155);
    return [c,g];
  }
  const png=c=>new Promise(r=>c.toBlob(r,"image/png"));
  async function badge(){
    const [c,g]=await frame();
    g.font='48px "Source Serif 4",Georgia';g.fillText("My name is anonymous.",100,400);
    g.fillStyle="#e2b85a";g.font='118px "Alfa Slab One",Georgia';
    const y=wrap(g,"I'm an AIholic",100,530,880,130);
    g.fillStyle="#e9eef4";g.font='48px "Source Serif 4",Georgia';wrap(g,"I'm not looking for help. I'm looking for a longer context window.",100,y+10,880,64);
    g.fillStyle="#e2b85a";g.font='700 40px "Courier Prime",monospace';g.fillText("Proud member. Zero meetings attended.",100,1190);
    g.fillStyle="#e9eef4";g.fillText(new URL(HOME).host,100,1245);
    return png(c);
  }
  async function picture(){
    const [c,g]=await frame();
    g.font='48px "Source Serif 4",Georgia';g.fillText(won()?"I went":"I lasted",100,400);
    g.fillStyle="#e2b85a";g.font='118px "Alfa Slab One",Georgia';
    let y=wrap(g,won()?"24 hours":words(lasted()),100,530,880,130);
    g.fillStyle="#e9eef4";g.font='48px "Source Serif 4",Georgia';g.fillText("without AI.",100,y-30);
    if(!won()){g.font='italic 46px "Source Serif 4",Georgia';wrap(g,`What got me: "${CAUSES[s.cause]||CAUSES[7]}."`,100,y+90,880,60);}
    g.fillStyle="#e2b85a";g.font='700 40px "Courier Prime",monospace';g.fillText("Can you go 24 hours?",100,1190);
    g.fillStyle="#e9eef4";g.fillText(new URL(HOME).host,100,1245);
    return png(c);
  }
  function download(blob,name){const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e4);}
  $("picture").onclick=async()=>download(await picture(),"aiholics-24-hours.png");

  // ---------- fine, badge and AI WTF ----------
  if(window.AIA_FINE_URL)$("payfine").href=window.AIA_FINE_URL;
  $("payfine").onclick=()=>count("fine");
  $("badge").onclick=async()=>{count("badge");download(await badge(),"proud-aiholic.png");};
  document.querySelectorAll("[data-aiwtf]").forEach(a=>a.addEventListener("click",()=>count("aiwtf")));
  // Stripe sends people back here after the fine.
  if(location.hash==="#paid"){toast("Fine paid. You may relapse again.");history.replaceState(null,"",location.pathname);}

  // ---------- shirt and email ----------
  // The email box names Relapse Day until it arrives, then goes back to asking about the next challenge.
  const RELAPSE_DAY=new Date()<new Date(2027,0,8);
  $("maillabel").textContent=RELAPSE_DAY?"Remind me on Relapse Day, January 8":"Want a warning before the next challenge?";
  $("mailbtn").textContent=RELAPSE_DAY?"Remind me":"Email me";
  $("mailed").textContent=RELAPSE_DAY?"You're on the list. See you January 8, when everyone else's resolutions fail too.":"You're on the list. We'll write before the next one.";
  $("buy").onclick=()=>count("buy");
  // Uses the waitlist form already registered on Netlify, so no Netlify deploy is needed. The reply
  // can't be read across sites; only a network failure shows as an error.
  $("mail").onsubmit=e=>{
    e.preventDefault();
    if(!window.AIA_LIVE)return toast("Preview only: the email list works on the live site.");
    const btn=$("mail").querySelector("button");btn.disabled=true;
    fetch("https://ainonymous.netlify.app/thank-you.html",{method:"POST",mode:"no-cors",body:new URLSearchParams({
      "form-name":"swag-waitlist","bot-field":"",product:(RELAPSE_DAY?"Relapse Day reminder (":"24-hour challenge (")+(won()?"finished":"relapsed")+")",email:$("email").value.trim()})})
      .then(()=>{s.mailed=1;save(s);after();count("email");})
      .catch(()=>toast("That didn't send. Try again in a minute."))
      .finally(()=>{btn.disabled=false;});
  };

  // ---------- sponsor ----------
  $("sponsor").onsubmit=e=>{e.preventDefault();const n=$("to").value.trim();location.href="sponsor.html"+(n?"#to="+encodeURIComponent(n):"");};

  // ---------- pick a day: New Year's Day until it arrives, then tomorrow ----------
  const now=new Date(), ny=new Date(2027,0,1), isNY=now<ny, day=isNY?ny:new Date(now.getFullYear(),now.getMonth(),now.getDate()+1);
  const ymd=d=>d.getFullYear()+String(d.getMonth()+1).padStart(2,"0")+String(d.getDate()).padStart(2,"0");
  const next=new Date(day.getFullYear(),day.getMonth(),day.getDate()+1);
  $("planh").textContent=isNY?"Everyone's quitting something on January 1":"Not today?";
  $("planp").textContent=isNY?"Quit this. Put 24 hours without AI on your calendar for New Year's Day. It's a holiday, so nobody can say work made them.":"Put it on your calendar for tomorrow. That's what people who are quitting always say, and one day it'll be true.";
  const T="24 hours without AI", D="Start the clock: "+HOME;
  $("gcal").href="https://calendar.google.com/calendar/render?action=TEMPLATE&text="+encodeURIComponent(T)+"&dates="+ymd(day)+"/"+ymd(next)+"&details="+encodeURIComponent(D);
  $("ics").onclick=()=>{
    const stamp=new Date().toISOString().replace(/[-:]|\.\d+/g,"");
    download(new Blob([["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//AIholics AInonymous//EN","BEGIN:VEVENT","UID:"+ymd(day)+"-24h@aiholics.org","DTSTAMP:"+stamp,"DTSTART;VALUE=DATE:"+ymd(day),"DTEND;VALUE=DATE:"+ymd(next),"SUMMARY:"+T,"DESCRIPTION:"+D,"URL:"+HOME,"END:VEVENT","END:VCALENDAR",""].join("\r\n")],{type:"text/calendar"}),"24-hours-without-ai.ics");
  };
  render();
})();
