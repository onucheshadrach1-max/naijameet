var CATS={match:{name:"Match making",desc:"Meet people looking for a serious relationship and a real connection.",hue:150},
          hook:{name:"Hookup",desc:"Meet adults who want something casual, with honesty and respect from the start.",hue:40}};
var NG_STATES={
  "Lagos":["Ikeja","Lekki","Victoria Island","Ikoyi","Yaba","Surulere","Ajah","Maryland","Festac","Ikorodu","Badagry","Epe","Magodo","Gbagada","Agbara","Ojodu","Mushin","Oshodi","Agege","Isolo","Shomolu","Ojota","Abule Egba","Alimosho","Ojo","Mile 12"],
  "FCT Abuja":["Garki","Wuse","Maitama","Asokoro","Gwarinpa","Lugbe","Kubwa","Jabi","Utako","Katampe","Life Camp","Kado","Dutse","Gudu","Kubwa Extension","Lokogoma","Karmo","Jahi","Kubwa Phase 2"],
  "Rivers":["Port Harcourt","Obio-Akpor","Eleme","Bonny","Oyigbo","Ikwerre","Okrika","Opobo-Nkoro","Andoni","Degema","Emohua","Etche","Gokana","Khana","Ogba-Egbema-Ndoni","Ogu-Bolo","Tai"],
  "Oyo":["Ibadan","Ogbomosho","Oyo","Iseyin","Ikire","Saki","Eruwa","Okeho","Iwo","Olorunsogo"],
  "Kano":["Kano Municipal","Nassarawa","Fagge","Tarauni","Ungogo","Gwale","Dala","Kumbotso","Rano","Gaya","Bichi","Bagwai","Rimin Gado","Kiru","Sumaila"],
  "Kaduna":["Kaduna North","Kaduna South","Zaria","Kafanchan","Jema’a","Soba","Kachia","Birnin Gwari","Chikun","Giwa","Igabi","Ikara","Kubau","Kudan","Lere","Makarfi","Sabon Gari","Sanga","Soba"],
  "Anambra":["Awka","Onitsha","Nnewi","Ekwulobia","Oba","Aguata","Ogidi","Ihiala","Otuocha","Umunze","Nnobi","Uli","Nkpor","Obosi","Oraifite"],
  "Enugu":["Enugu North","Enugu South","Enugu East","Nsukka","Awgu","Udi","Ezeagu","Igbo-Etiti","Igbo-Eze North","Igbo-Eze South","Isi-Uzo","Nkanu East","Nkanu West","Oji River","Uzo-Uwani"],
  "Delta":["Asaba","Warri","Sapele","Ughelli","Agbor","Effurun","Oghara","Ozoro","Kwale","Abraka","Oleh","Burutu","Patani","Uvwie","Oshimili","Aniocha","Ika","Isoko","Ndokwa"],
  "Edo":["Benin City","Ekpoma","Auchi","Uromi","Igarra","Irrua","Oredo","Esan Central","Esan North-East","Esan South-East","Egor","Ikpoba-Okha"],
  "Ogun":["Abeokuta","Sagamu","Ijebu Ode","Ota","Shagamu","Ijebu Igbo","Ilaro","Odogbolu","Ijebu North","Yewa South","Ewekoro","Ijebu East","Remo North","Ogun Waterside"],
  "Ondo":["Akure","Ondo","Owo","Ikare","Okitipupa","Ile-Oluji","Irele","Ifon","Idanre","Odigbo","Ese-Odo","Ilaje","Akoko North-East","Akoko North-West","Akoko South-East","Akoko South-West"],
  "Osun":["Osogbo","Ile-Ife","Ilesa","Ede","Ikirun","Iwo","Ogbomoso","Ejigbo","Gbongan","Ife North","Ife South","Ife East","Ife Central","Ede North","Ede South"],
  "Ekiti":["Ado-Ekiti","Ikere-Ekiti","Ikole-Ekiti","Oye-Ekiti","Ise-Ekiti","Efon-Alaaye","Ilejemeje","Gbonyin","Emure-Ekiti","Ido-Osi","Moba","Omuo-Ekiti","Irepodun/Ifelodun"],
  "Kwara":["Ilorin","Offa","Jebba","Omu-Aran","Kaiama","Lafiagi","Patigi","Irepodun","Ekiti Kwara","Asa","Baruten","Edu","Moro","Ifelodun","Kaiama"],
  "Imo":["Owerri","Orlu","Okigwe","Oguta","Mbaitoli","Ahiazu Mbaise","Ezinihitte Mbaise","Ideato North","Ideato South","Ngor Okpala","Njaba","Nwangele","Oru East","Oru West","Ohaji/Egbema","Isiala Mbano","Isu","Obowo","Onuimo","Orsu","Owerri North","Owerri West","Owerri Municipal"],
  "Abia":["Umuahia","Aba","Ohafia","Arochukwu","Bende","Isuikwuato","Isiala Ngwa North","Isiala Ngwa South","Obi Ngwa","Ukwa East","Ukwa West","Umu Nneochi"],
  "Akwa Ibom":["Uyo","Eket","Ikot Ekpene","Oron","Abak","Etinan","Essien Udim","Ibesikpo Asutan","Ibiono-Ibom","Ikono","Ini","Itu","Mbo","Mkpat-Enin","Nsit-Atai","Nsit-Ibom","Nsit-Ubium","Obot Akara","Okobo","Onna","Oruk Anam","Udung-Uko","Ukanafun","Uruan","Urue-Offong/Oruko","Udung-Uko"],
  "Cross River":["Calabar","Ikom","Ogoja","Obudu","Bekwarra","Boki","Biase","Akpabuyo","Bakassi","Abi","Akamkpa","Etung","Yala","Obubra","Odukpani"],
  "Plateau":["Jos","Bukuru","Langtang","Pankshin","Mangu","Barkin Ladi","Bassa","Riyom","Shendam","Wase","Kanam","Qua’an Pan"],
  "Benue":["Makurdi","Gboko","Otukpo","Vandeikya","Katsina-Ala","Oju","Guma","Buruku","Tarka","Konshisha","Ukum","Gwer East","Gwer West"],
  "Kogi":["Lokoja","Okene","Kabba","Idah","Ankpa","Dekina","Bassa","Ajaokuta","Ofu","Olamaboro","Ogori/Magongo","Yagba East","Yagba West"],
  "Nasarawa":["Lafia","Keffi","Mararaba","Akwanga","Doma","Kokona","Nasarawa","Toto","Wamba"],
  "Niger":["Minna","Suleja","Bida","Kontagora","Lapai","Zungeru","Borgu","Rafi","Shiroro","Chanchaga","Edati","Gbako","Katcha","Lavun","Mashegu","Mokwa","Paikoro","Rafi","Rijau","Shiroro","Suleja","Tafa"],
  "Borno":["Maiduguri","Biu","Damaturu","Gwoza","Kaga","Monguno","Ngala","Dikwa","Bama","Kwaya Kusar","Askira/Uba","Hawul","Jere","Kukawa","Abadam"],
  "Adamawa":["Yola","Mubi","Jimeta","Ganye","Gombi","Hong","Numan","Shelleng","Song","Toungo","Maiha","Fufore","Lamurde","Madagali"],
  "Bauchi":["Bauchi","Azare","Misau","Ningi","Jama’are","Toro","Katagum","Dambam","Darazo","Gamawa","Shira","Alkaleri","Bogoro","Dass","Kirfi","Zaki"],
  "Gombe":["Gombe","Kumo","Billiri","Kaltungo","Akko","Balanga","Dukku","Kwami","Nafada","Yamaltu/Deba"],
  "Taraba":["Jalingo","Wukari","Sardauna","Takum","Bali","Gashaka","Ibi","Kumi","Lau","Ardo Kola","Donga","Kurmi","Ussa","Zing"],
  "Yobe":["Damaturu","Potiskum","Gashua","Bade","Bursari","Fika","Fune","Geidam","Gujba","Jakusko","Karasuwa","Machina","Nangere","Nguru","Tarmuwa","Yunusari","Yusufari"],
  "Sokoto":["Sokoto","Gusau","Tambuwal","Wurno","Yabo","Binji","Bodinga","Dange Shuni","Gada","Goronyo","Gudu","Gwadabawa","Illela","Isa","Kebbe","Kware","Rabah","Sabon Birni"],
  "Kebbi":["Birnin Kebbi","Argungu","Zuru","Yauri","Gwandu","Jega","Sakaba","Shanga","Aliero","Arewa Dandi","Bagudo","Dandi","Fakai","Kalgo","Ngaski","Sakaba","Shanga","Wasagu/Danko"],
  "Zamfara":["Gusau","Kaura Namoda","Anka","Bakura","Bungudu","Gummi","Maradun","Maru","Shinkafi","Talata Mafara","Tsafe","Zurmi"],
  "Katsina":["Katsina","Funtua","Daura","Dutsin-Ma","Jibia","Kaita","Kankara","Kankia","Malumfashi","Bakori","Dandume","Danja","Dutsi","Ingawa","Kurfi","Rimi","Sabuwa","Safana","Sandamu","Zango"],
  "Jigawa":["Dutse","Hadejia","Ringim","Kazaure","Gumel","Birnin Kudu","Garki","Kiri Kasama","Miga","Babura","Gwaram","Kafin Hausa","Maigatari","Roni","Sule Tankarkar","Taura","Yankwashi"],
  "Bayelsa":["Yenagoa","Brass","Ogbia","Nembe","Sagbama","Southern Ijaw","Ekeremor","Kolokuma/Opokuma","Nembe","Ogbia"],
  "Ebonyi":["Abakaliki","Afikpo","Ikwo","Ishielu","Ezza","Ezza South","Ohaukwu","Onicha","Izzi","Afikpo North","Ebonyi"],
  "Diaspora / Outside Nigeria":["London","Manchester","Birmingham","Houston","Atlanta","New York","Toronto","Calgary","Dublin","Johannesburg","Dubai","Other"]
};
var EDU_OPTS=["Secondary school","OND / NCE","HND / Bachelor's","Master's","PhD / Doctorate","Trade / Vocational"];
var REL_OPTS=["Christian","Muslim","Traditional","Spiritual","Agnostic / Atheist","Other"];
var HABIT_OPTS=["Never","Socially","Regularly"];
var GOAL_OPTS=["Marriage","Long-term relationship","Dating to see where it goes","Casual / Fun","New friends"];
var TRIBE_OPTS=["Yoruba","Igbo","Hausa","Fulani","Ijaw","Ibibio / Efik","Tiv","Edo / Esan","Urhobo / Isoko","Nupe","Kanuri","Igala","Idoma","Ebira","Gbagyi","Itsekiri","Ogoni","Berom","Other"];
var LANG_OPTS=["English","Pidgin","Yoruba","Igbo","Hausa","Fulfulde","Ibibio / Efik","Tiv","Edo","Urhobo","Ijaw","Kanuri","French"];

var PEOPLE=[
{n:"Amara",a:26,state:"Lagos",c:"Lekki",origin:"Anambra",tribe:"Igbo",langs:["English","Pidgin","Igbo"],rel:"Christian",goal:"Long-term relationship",cat:"match",tpl:3,hue:150,b:"Sunday jollof judge. Looking for someone who texts back and plans the next date.",prompts:[{q:"Best jollof debate",a:"Smoky party firewood jollof beats everything else, no debate."}]},
{n:"Tunde",a:29,state:"FCT Abuja",c:"Gwarinpa",origin:"Oyo",tribe:"Yoruba",langs:["English","Pidgin","Yoruba"],rel:"Christian",goal:"Marriage",cat:"match",tpl:2,hue:200,b:"Software engineer, church on Sundays, football on weekends. Ready for something real.",prompts:[{q:"My ideal weekend",a:"Saturday morning 5-a-side, suya in the evening, and a quiet Sunday."}]},
{n:"Efe",a:27,state:"Rivers",c:"Port Harcourt",origin:"Delta",tribe:"Urhobo / Isoko",langs:["English","Pidgin"],rel:"Christian",goal:"Long-term relationship",cat:"match",tpl:1,hue:100,b:"Teacher who loves books and road trips. Kind, funny and patient is the goal.",prompts:[{q:"My love language",a:"Quality time and thoughtful check-in texts during a busy day."}]},
{n:"Zainab",a:25,state:"Kano",c:"Kano Municipal",origin:"Kano",tribe:"Hausa",langs:["English","Hausa","Pidgin"],rel:"Muslim",goal:"Marriage",cat:"match",tpl:3,hue:170,b:"Fashion designer. I want a partner I can build a life and a business with.",prompts:[{q:"My biggest green flag",a:"Someone who respects family and keeps their word."}]},
{n:"Ngozi",a:28,state:"Anambra",c:"Onitsha",origin:"Imo",tribe:"Igbo",langs:["English","Igbo","Pidgin"],rel:"Christian",goal:"Marriage",cat:"match",tpl:2,hue:130,b:"Nurse with a big family and bigger dreams. Looking for loyalty and good conversation.",prompts:[{q:"What I'm looking for",a:"A kind, emotionally mature partner ready to build together."}]},
{n:"Femi",a:31,state:"Oyo",c:"Ibadan",origin:"Osun",tribe:"Yoruba",langs:["English","Yoruba","Pidgin"],rel:"Christian",goal:"Marriage",cat:"match",tpl:1,hue:220,b:"Civil engineer. Weekends are for family lunch, long drives and good music.",prompts:[{q:"My ideal weekend",a:"Amala at a proper spot in Ibadan followed by a road trip."}]},
{n:"Halima",a:27,state:"Kaduna",c:"Kaduna North",origin:"Kaduna",tribe:"Fulani",langs:["English","Hausa","Fulfulde"],rel:"Muslim",goal:"Long-term relationship",cat:"match",tpl:3,hue:185,b:"Pharmacist who bakes when stressed. I want someone calm, honest and ambitious.",prompts:[{q:"Unpopular opinion",a:"Tea at night hits better than coffee in the morning."}]},
{n:"Segun",a:30,state:"Lagos",c:"Ikeja",origin:"Ogun",tribe:"Yoruba",langs:["English","Pidgin","Yoruba"],rel:"Christian",goal:"Long-term relationship",cat:"match",tpl:2,hue:70,b:"Runs a small logistics business. Looking for a partner to grow with.",prompts:[{q:"My biggest green flag",a:"Consistency. Showing up even when Lagos traffic tries to stop you."}]},
{n:"Kemi",a:28,state:"Lagos",c:"Victoria Island",origin:"Ekiti",tribe:"Yoruba",langs:["English","Pidgin","Yoruba"],goal:"Casual / Fun",cat:"hook",tpl:2,hue:330,b:"Work hard, play harder. Keeping it casual and drama-free.",prompts:[{q:"My ideal weekend",a:"Beach house afternoon and good afrobeats at night."}]},
{n:"Chidi",a:30,state:"Enugu",c:"Enugu North",origin:"Enugu",tribe:"Igbo",langs:["English","Igbo","Pidgin"],goal:"Casual / Fun",cat:"hook",tpl:3,hue:30,b:"Good music, good food, no pressure. Honest about what I want.",prompts:[{q:"Best jollof debate",a:"Asun + spicy jollof at 11pm is undefeated."}]},
{n:"Ife",a:26,state:"Oyo",c:"Ibadan",origin:"Ondo",tribe:"Yoruba",langs:["English","Pidgin","Yoruba"],goal:"Dating to see where it goes",cat:"hook",tpl:1,hue:280,b:"Fun first. Respect and clear communication always.",prompts:[{q:"Change my mind",a:"Spontaneous late-night shawarma runs are the best dates."}]},
{n:"Bayo",a:31,state:"FCT Abuja",c:"Wuse",origin:"Kwara",tribe:"Yoruba",langs:["English","Pidgin","Yoruba"],goal:"Casual / Fun",cat:"hook",tpl:2,hue:10,b:"Busy with work, free on weekends. Looking for good vibes only.",prompts:[{q:"My ideal weekend",a:"Good lounge in Wuse 2, zero stress, great company."}]},
{n:"Tolu",a:27,state:"Lagos",c:"Yaba",origin:"Lagos",tribe:"Yoruba",langs:["English","Pidgin","Yoruba"],goal:"Dating to see where it goes",cat:"hook",tpl:3,hue:300,b:"Photographer, night owl, always up for a new spot. No games, just honesty.",prompts:[{q:"Unpopular opinion",a:"Mainland nightlife has way better energy than the Island."}]},
{n:"Sade",a:29,state:"FCT Abuja",c:"Maitama",origin:"Edo",tribe:"Edo / Esan",langs:["English","Pidgin","Edo"],goal:"Casual / Fun",cat:"hook",tpl:1,hue:350,b:"Event planner who knows every good lounge. Keeping things light and fun.",prompts:[{q:"My love language",a:"Good banter and knowing the best spots in town."}]},
{n:"Obinna",a:28,state:"Imo",c:"Owerri",origin:"Imo",tribe:"Igbo",langs:["English","Igbo","Pidgin"],goal:"Casual / Fun",cat:"hook",tpl:2,hue:50,b:"Gym in the morning, jollof in the evening. Clear about what I want.",prompts:[{q:"My ideal weekend",a:"Morning workout, fresh palm wine, and good music."}]},
{n:"Yetunde",a:26,state:"Ogun",c:"Abeokuta",origin:"Ogun",tribe:"Yoruba",langs:["English","Yoruba","Pidgin"],goal:"Dating to see where it goes",cat:"hook",tpl:3,hue:320,b:"Student and part-time DJ. Easygoing, respectful, and I read the room.",prompts:[{q:"Change my mind",a:"A good playlist tells you everything you need to know about someone."}]}
];
var PERSONALITY=["Playful","Clingy","Chill","Flirty","Romantic","Adventurous","Funny","Introvert","Ambitious","Caring","Spontaneous","Homebody"];
var INTENT=["Sugar mommy","Sugar daddy","Sex partner","Friends with benefits","Casual dates"];
var REPORT_REASONS=["Fake profile or scam","Harassment or abuse","Asking for money","Inappropriate photos","Seems under 18","Other"];
var STAGS={Amara:["Romantic","Caring","Funny"],Tunde:["Ambitious","Chill"],Efe:["Homebody","Romantic"],Zainab:["Ambitious","Playful"],Ngozi:["Caring","Homebody"],Femi:["Chill","Adventurous"],Halima:["Ambitious","Caring"],Segun:["Ambitious","Funny"],Kemi:["Playful","Flirty","Casual dates"],Chidi:["Chill","Friends with benefits"],Ife:["Playful","Spontaneous"],Bayo:["Chill","Casual dates"],Tolu:["Adventurous","Flirty"],Sade:["Playful","Casual dates"],Obinna:["Funny","Friends with benefits"],Yetunde:["Spontaneous","Flirty"]};
var SGEN={Amara:"female",Tunde:"male",Efe:"male",Zainab:"female",Ngozi:"female",Femi:"male",Halima:"female",Segun:"male",Kemi:"female",Chidi:"male",Ife:"female",Bayo:"male",Tolu:"male",Sade:"female",Obinna:"male",Yetunde:"female"};
PEOPLE.forEach(function(p){p.tags=STAGS[p.n]||[];p.gender=SGEN[p.n]});
function opposite(g){return g==="male"?"female":g==="female"?"male":""}
var S={user:null,me:null,cat:null,matches:[],matchedAt:{},chats:{},people:{},swiped:[],queue:null,likes:0,viewsCount:0,premium:false,limit:5,plans:{},superLikes:0,unread:{},theirRead:{},superIn:0,superSenders:[],canUndo:false,boostUntil:0,refCode:"",refCount:0,prefs:{notify:true,showActive:true,incognito:false}},D=null,mode="login";
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function toast(t){var x=$("#toast");x.textContent=t;x.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){x.hidden=true},3200)}
async function api(path,method,body){
  try{var r=await fetch(path,{method:method||"GET",credentials:"same-origin",headers:{"Content-Type":"application/json"},body:body?JSON.stringify(body):undefined});
    var j=await r.json().catch(function(){return{}});j.status=r.status;return j}
  catch(e){return{status:0,error:"Can’t reach the server. Check your connection."}}
}

/* ---------- Super Like animated spotlight popup ---------- */
var slPopupOpen=false;
function seenSuperKey(){return "nm_seen_sl_"+(S.user||"guest")}
function getSeenSupers(){
  try{return JSON.parse(localStorage.getItem(seenSuperKey())||"{}")}catch(e){return{}}
}
function markSuperSeen(pid){
  try{
    var map=getSeenSupers();
    map[pid]=Date.now();
    localStorage.setItem(seenSuperKey(),JSON.stringify(map));
  }catch(e){}
}
function checkSuperPopups(){
  if(!S.user||!S.me||slPopupOpen)return;
  var list=S.superSenders||[];
  if(!list.length)return;
  var seen=getSeenSupers();
  var nextOne=list.filter(function(p){return p&&p.pid&&!seen[p.pid]})[0];
  if(nextOne)showSuperLikePopup(nextOne);
}
function showSuperLikePopup(p){
  slPopupOpen=true;
  markSuperSeen(p.pid);
  var loc=esc(p.c)+(p.state&&p.state!==p.c?", "+esc(p.state):"");
  var noteHTML=p.note&&p.note.comment?'<div class="prompt" style="text-align:left;margin:10px 0"><span>💬 Replied to your prompt</span><p>“'+esc(p.note.comment)+'”</p></div>':'';
  var o=document.createElement("div");
  o.className="pop sl-pop";
  o.setAttribute("role","dialog");
  o.setAttribute("aria-modal","true");
  o.innerHTML=
    '<div class="box sl-box">'+
      '<div class="sl-stars" aria-hidden="true"><span>⭐</span><span>✨</span><span>⭐</span></div>'+
      '<div class="sl-ribbon">⭐ SUPER LIKE!</div>'+
      '<p class="sl-sub"><b>'+esc(p.n)+'</b> used a Super Like to stand out to you!</p>'+
      '<article class="pcard sl-pcard">'+
        banner(p.tpl,p.imgs,false,p.hue)+
        '<div class="pinfo" style="text-align:left">'+
          '<h3>'+esc(p.n)+' <small>'+p.a+'</small>'+vb(p)+'</h3>'+
          '<div class="c">'+loc+onlineHTML(p)+'</div>'+
          commonHTML(p)+
          noteHTML+
          (p.b?'<p>'+esc(p.b)+'</p>':'')+
          detailsHTML(p)+
          promptsHTML(p,false)+
          tagsHTML(p)+
          '<span class="badge">'+CATS[p.cat].name+'</span>'+
        '</div>'+
      '</article>'+
      '<div class="acts" style="margin-top:14px">'+
        '<button type="button" class="btn ghost" id="slPass">Pass</button>'+
        '<button type="button" class="btn sl" id="slLikeBack">⭐ Like back</button>'+
      '</div>'+
      '<button type="button" class="lnk" id="slLater" style="margin-top:10px;display:inline-block">View later</button>'+
    '</div>';
  document.body.appendChild(o);

  function closePopup(checkNext){
    o.classList.add("sl-closing");
    setTimeout(function(){
      o.remove();
      slPopupOpen=false;
      if(checkNext)checkSuperPopups();
    },220);
  }

  o.querySelector("#slLater").onclick=function(){closePopup(true)};
  o.onclick=function(e){if(e.target===o)closePopup(true)};

  async function respond(like){
    var b1=o.querySelector("#slPass"),b2=o.querySelector("#slLikeBack");
    b1.disabled=true;b2.disabled=true;
    var r=await api("/api/like","POST",{pid:p.pid,cat:p.cat,like:like});
    if(r.status!==200){
      toast(r.error||"Something went wrong");
      b1.disabled=false;b2.disabled=false;
      return;
    }
    S.superSenders=(S.superSenders||[]).filter(function(x){return x.pid!==p.pid});
    S.likes=Math.max(0,S.likes-1);
    S.superIn=Math.max(0,S.superIn-1);
    if(S.queue&&S.queue.list)S.queue.list=S.queue.list.filter(function(x){return(x.pid||x.n)!==p.pid});
    count();
    if(r.match){
      if(S.matches.indexOf(p.pid)<0)S.matches.push(p.pid);
      S.matchedAt[p.pid]=Date.now();
      S.chats[p.pid]=S.chats[p.pid]||[];
      S.unread[p.pid]=0;
      S.people[p.pid]=p;
      toast("⭐ It’s a match with "+p.n+"!");
      closePopup(false);
      location.hash="#chat/"+encodeURIComponent(p.pid);
      return;
    }
    closePopup(true);
    if(location.hash==="#likes")likes();
  }
  o.querySelector("#slPass").onclick=function(){respond(false)};
  o.querySelector("#slLikeBack").onclick=function(){respond(true)};
}

function applySync(j){
  S.matches=j.matches;S.matchedAt=j.matchedAt||{};S.chats=j.chats;S.people=j.people||{};S.swiped=j.swiped||[];
  S.likes=j.likes||0;S.viewsCount=j.viewsCount||0;S.premium=j.premium;S.transfer=j.transfer;
  S.plans=j.plans||{};S.superLikes=j.superLikes||0;S.unread=j.unread||{};S.theirRead=j.theirRead||{};
  S.superIn=j.superIn||0;S.superSenders=j.superSenders||[];
  S.canUndo=!!j.canUndo;S.boostUntil=j.boostUntil||0;S.refCode=j.refCode||"";S.refCount=j.refCount||0;
}
function apply(u){S.user=u.email;S.me=u.profile;S.emailVerified=u.emailVerified;S.verify=u.verify;S.limit=u.limit;S.prefs=u.prefs||S.prefs;S.bankOn=u.bankOn;S.bank=u.bank;applySync(u);if(!S.cat&&S.me)S.cat=S.me.cat;authNav();startLive();setTimeout(checkSuperPopups,350)}

var poll=null,evtSrc=null,typingUntil={};
function stopLive(){
  clearInterval(poll);poll=null;
  if(evtSrc){try{evtSrc.close()}catch(e){}evtSrc=null}
  typingUntil={};
}
function totalUnread(){return Object.keys(S.unread).reduce(function(n,k){return n+(S.unread[k]||0)},0)}
function notifyBrowser(title,body){try{if("Notification" in window&&Notification.permission==="granted"&&document.hidden)new Notification(title,{body:body})}catch(e){}}
function startLive(){
  if(!poll)poll=setInterval(poll1,15000);
  if(evtSrc||!("EventSource" in window))return;
  try{
    evtSrc=new EventSource("/api/events");
    evtSrc.addEventListener("sync",function(){poll1()});
    evtSrc.addEventListener("read",function(e){
      try{
        var d=JSON.parse(e.data);
        S.theirRead[d.by]=d.count;
        if(location.hash==="#chat/"+encodeURIComponent(d.by))paint(d.by);
      }catch(err){}
    });
    evtSrc.addEventListener("typing",function(e){
      try{
        var d=JSON.parse(e.data);
        typingUntil[d.from]=d.typing?Date.now()+4000:0;
        if(location.hash==="#chat/"+encodeURIComponent(d.from))updateTypingUI(d.from);
      }catch(err){}
    });
  }catch(e){}
}
function updateTypingUI(pid){
  var el=$("#typInd");if(!el)return;
  var active=(typingUntil[pid]||0)>Date.now();
  el.hidden=!active;
  if(active){
    clearTimeout(updateTypingUI.t);
    updateTypingUI.t=setTimeout(function(){updateTypingUI(pid)},1200);
  }
}
async function poll1(){
  if(!S.user)return;
  var j=await api("/api/sync");if(j.status!==200)return;
  var before=S.matches.length,bl=S.likes,bs=S.superIn,bu=totalUnread(),sig=JSON.stringify(S.chats)+JSON.stringify(S.matches)+JSON.stringify(S.theirRead);
  applySync(j);
  var h=location.hash,inChat=h.indexOf("#chat/")===0?decodeURIComponent(h.slice(6)):null;
  if(inChat&&S.unread[inChat]){S.unread[inChat]=0;api("/api/read","POST",{pid:inChat})}
  count();
  checkSuperPopups();
  var msg=null;
  if(S.matches.length>before)msg=["New match!","You have a new match on NaijaMeet."];
  else if(S.superIn>bs)msg=["⭐ Super Like!","Someone Super Liked you."];
  else if(S.likes>bl)msg=["New like","Someone new liked you."];
  else if(totalUnread()>bu)msg=["New message","You have a new message on NaijaMeet."];
  if(msg){
    if(S.superIn<=bs)toast(msg[1]);
    notifyBrowser(msg[0],msg[1]);
  }
  if(JSON.stringify(S.chats)+JSON.stringify(S.matches)+JSON.stringify(S.theirRead)===sig)return;
  if(inChat)paint(inChat);else if(h==="#matches")matches();
}
function authNav(){var a=$("#auth");a.textContent=S.user?"Log out":"Log in";a.href=S.user?"#logout":"#login";a.dataset.v=S.user?"logout":"login"}
function pics(p){var n=p.tpl===1?1:p.tpl===2?2:3,o=[];for(var i=1;i<=n;i++)o.push("photos/"+p.n.toLowerCase()+"-"+i+".jpg");return o}
function av(p,st){var src=p.imgs?p.imgs.filter(Boolean)[0]:"photos/"+p.n.toLowerCase()+"-1.jpg";return '<div class="av pat" style="--h:'+p.hue+';'+(st||"")+'">'+esc(p.n[0])+(src?'<img src="'+src+'" alt="" onerror="this.remove()">':'')+'</div>'}
function find(id){return PEOPLE.filter(function(x){return x.n===id})[0]||S.people[id]}
function used(n){return(S.chats[n]||[]).filter(function(m){return m.f==="me"}).length}

function banner(tpl,imgs,edit,hue){
  var n=tpl===1?1:tpl===2?2:3,h='<div class="banner t'+tpl+'">';
  for(var i=0;i<n;i++){
    var im=imgs&&imgs[i];
    if(edit)h+='<button type="button" class="slot'+(im?' has':'')+'" data-i="'+i+'"'+(im?' style="background-image:url('+im+')"':'')+' aria-label="Add or change photo '+(i+1)+'">'+(im?'':'+ Add photo')+'</button>';
    else h+='<div class="slot pat" style="--h:'+((hue||150)+i*25)+'">'+(im?'<img src="'+im+'" alt="" loading="lazy" onerror="this.remove()">':'')+'</div>';
  }
  return h+'</div>';
}
function resize(file,cb){
  var r=new FileReader();
  r.onload=function(){var im=new Image();im.onload=function(){
    var m=900,k=Math.min(1,m/Math.max(im.width,im.height)),c=document.createElement("canvas");
    c.width=im.width*k;c.height=im.height*k;c.getContext("2d").drawImage(im,0,0,c.width,c.height);cb(c.toDataURL("image/jpeg",.78))};
    im.onerror=function(){toast("That file isn’t an image")};im.src=r.result};
  r.readAsDataURL(file);
}

/* ---------- Interactive Face-Alignment Cropper ---------- */
function slotAspectRatio(tpl,idx){
  if(tpl===1)return 4/3;
  if(tpl===2)return 3/4;
  return idx===0?3/4:4/3;
}
function cropImageModal(file,tpl,idx,cb){
  var r=new FileReader();
  r.onload=function(){
    var im=new Image();
    im.onload=function(){
      var ratio=slotAspectRatio(tpl,idx);
      var frameW=ratio>=1?280:225;
      var frameH=Math.round(frameW/ratio);
      var rot=0,zoom=1,panX=0,panY=0;

      var o=modal(
        '<h2>Align &amp; crop photo</h2>'+
        '<p>Drag to center your face inside the frame, and use the slider to zoom.</p>'+
        '<div class="crop-stage">'+
          '<div class="crop-vp" id="cropVp" style="width:'+frameW+'px;height:'+frameH+'px">'+
            '<canvas id="cropCv" width="'+frameW+'" height="'+frameH+'"></canvas>'+
            '<div class="crop-guide" aria-hidden="true"><div class="crop-oval"></div></div>'+
          '</div>'+
        '</div>'+
        '<div class="crop-ctrls">'+
          '<label for="cropZm">Zoom</label>'+
          '<input type="range" id="cropZm" min="1" max="3" step="0.02" value="1">'+
          '<button type="button" class="btn ghost crop-rot" id="cropRot" title="Rotate 90°">↻ Rotate</button>'+
        '</div>'+
        '<div class="acts" style="margin-top:14px">'+
          '<button type="button" class="btn ghost" id="cropNo">Cancel</button>'+
          '<button type="button" class="btn gold" id="cropOk">Use photo</button>'+
        '</div>'
      );

      var vp=o.querySelector("#cropVp");
      var cv=o.querySelector("#cropCv");
      var ctx=cv.getContext("2d");
      var zmInp=o.querySelector("#cropZm");

      function rotatedDims(){
        var odd=(rot%180)!==0;
        return {w:odd?im.height:im.width,h:odd?im.width:im.height};
      }
      function clampPan(){
        var d=rotatedDims();
        var baseScale=Math.max(frameW/d.w,frameH/d.h);
        var drawW=d.w*baseScale*zoom;
        var drawH=d.h*baseScale*zoom;
        var maxX=Math.max(0,(drawW-frameW)/2);
        var maxY=Math.max(0,(drawH-frameH)/2);
        panX=Math.max(-maxX,Math.min(maxX,panX));
        panY=Math.max(-maxY,Math.min(maxY,panY));
      }
      function render(targetCtx,outW,outH){
        clampPan();
        var d=rotatedDims();
        var scaleFactor=outW/frameW;
        var baseScale=Math.max(outW/d.w,outH/d.h);
        var s=baseScale*zoom;
        targetCtx.clearRect(0,0,outW,outH);
        targetCtx.fillStyle="#0C2A1D";
        targetCtx.fillRect(0,0,outW,outH);
        targetCtx.save();
        targetCtx.translate(outW/2+panX*scaleFactor,outH/2+panY*scaleFactor);
        targetCtx.rotate((rot*Math.PI)/180);
        targetCtx.scale(s,s);
        targetCtx.drawImage(im,-im.width/2,-im.height/2);
        targetCtx.restore();
      }

      render(ctx,frameW,frameH);

      var dragging=false,sx=0,sy=0;
      vp.addEventListener("pointerdown",function(e){
        dragging=true;sx=e.clientX;sy=e.clientY;
        vp.setPointerCapture(e.pointerId);
      });
      vp.addEventListener("pointermove",function(e){
        if(!dragging)return;
        panX+=e.clientX-sx;
        panY+=e.clientY-sy;
        sx=e.clientX;sy=e.clientY;
        render(ctx,frameW,frameH);
      });
      function endDrag(e){
        if(!dragging)return;
        dragging=false;
        try{vp.releasePointerCapture(e.pointerId)}catch(err){}
      }
      vp.addEventListener("pointerup",endDrag);
      vp.addEventListener("pointercancel",endDrag);

      vp.addEventListener("wheel",function(e){
        e.preventDefault();
        zoom=Math.max(1,Math.min(3,zoom-(e.deltaY*0.0015)));
        zmInp.value=zoom.toFixed(2);
        render(ctx,frameW,frameH);
      },{passive:false});

      zmInp.oninput=function(){
        zoom=+zmInp.value;
        render(ctx,frameW,frameH);
      };
      o.querySelector("#cropRot").onclick=function(){
        rot=(rot+90)%360;
        panX=0;panY=0;
        render(ctx,frameW,frameH);
      };
      o.querySelector("#cropNo").onclick=function(){o.remove()};
      o.querySelector("#cropOk").onclick=function(){
        var maxSide=900;
        var outW=ratio>=1?maxSide:Math.round(maxSide*ratio);
        var outH=ratio>=1?Math.round(maxSide/ratio):maxSide;
        var outCv=document.createElement("canvas");
        outCv.width=outW;outCv.height=outH;
        render(outCv.getContext("2d"),outW,outH);
        var dataUrl=outCv.toDataURL("image/jpeg",0.82);
        o.remove();
        cb(dataUrl);
      };
    };
    im.onerror=function(){toast("That file isn’t an image")};
    im.src=r.result;
  };
  r.readAsDataURL(file);
}

/* feedback button */
function initFeedback(){
  var btn=$("#fbBtn");if(!btn)return;
  btn.onclick=function(){
    var o=modal('<h2>Send feedback</h2><p>Spotted a bug, confusing button, or have an idea? Let us know.</p>'+
      '<textarea id="fbt" maxlength="1000" placeholder="What happened or what could be better?" style="margin-top:10px"></textarea>'+
      (!S.user?'<input type="text" id="fbe" placeholder="Your email (optional)" style="margin-top:8px">':'')+
      '<p class="err" id="fberr" role="alert"></p>'+
      '<button class="btn" id="fbsend" style="width:100%">Send feedback</button>'+
      '<button class="btn ghost" id="fbno" style="width:100%;margin-top:10px">Cancel</button>');
    $("#fbno").onclick=function(){o.remove()};
    $("#fbsend").onclick=async function(){
      var txt=$("#fbt").value.trim();
      if(txt.length<3)return $("#fberr").textContent="Please write a short note first.";
      this.disabled=true;
      var r=await api("/api/feedback","POST",{text:txt,page:location.hash||"#home",email:$("#fbe")?$("#fbe").value:""});
      this.disabled=false;
      if(r.status!==200)return $("#fberr").textContent=r.error||"Couldn’t send feedback";
      o.remove();toast("Feedback sent! Thank you.");
    };
  };
}

/* pages */
function home(){
  $("#app").innerHTML='<section class="hero pat" style="--h:150"><div class="veil"></div><h1>Meet your person, the Naija way.</h1>'+
  '<p>NaijaMeet is a dating and connection platform built for Nigerians across all 36 states, the FCT, and the diaspora. Build a customizable photo banner, share your personality prompts and background, and connect with people who match your pace and intentions.</p></section>'+
  '<section class="about">'+
  '<div><h3>Your profile, your look</h3><p>Design a 1-, 2-, or 3-photo banner with face cropping, prompts, tags, and details like state of origin, tribe, and languages spoken.</p></div>'+
  '<div><h3>Clear intentions &amp; filters</h3><p>Pick Match making or Hookup, then filter by age, state, city, origin, tribe, language, or photo verification status.</p></div>'+
  '<div><h3>Safety &amp; real connection</h3><p>Selfie verification, scam &amp; contact-sharing shields, blocking/reporting, Safe Date check-ins, and Super Likes or Boosts to stand out.</p></div>'+
  '</section>'+
  '<section class="steps"><h2>How NaijaMeet works</h2><div class="steps-grid">'+
  '<div class="step"><span class="step-num">1</span><h3>Create &amp; verify</h3><p>Sign up, build your profile with cropped photos and prompts, and optionally submit a selfie for a Verified badge.</p></div>'+
  '<div class="step"><span class="step-num">2</span><h3>Browse &amp; connect</h3><p>Explore profiles in your chosen category, reply directly to prompts, or use a Super Like or Boost for extra visibility.</p></div>'+
  '<div class="step"><span class="step-num">3</span><h3>Chat &amp; plan dates</h3><p>Message your matches with live typing and read receipts, use date-spot ideas, and share a Safe Date check-in before meeting.</p></div>'+
  '</div></section>'+
  '<h2 class="ask">What are you interested in?</h2><div class="cats">'+
  Object.keys(CATS).map(function(k){var c=CATS[k];return '<button class="cat pat" style="--h:'+c.hue+'" data-k="'+k+'"><div class="veil"></div><h3>'+c.name+'</h3><p>'+c.desc+'</p><span class="go">Choose '+c.name+'</span></button>'}).join("")+
  '</div><p class="note">NaijaMeet is strictly for adults 18+. You can switch category or filters at any time from the Discover page.</p>';
  document.querySelectorAll(".cat").forEach(function(b){b.onclick=function(){S.cat=b.dataset.k;location.hash=!S.user?"#login":S.me?"#discover":"#profile"}});
}
function vb(p){return p.verified?' <span class="vb" title="Photo verified">✓ Verified</span>':''}
function resetState(){stopLive();slPopupOpen=false;S={user:null,me:null,cat:null,matches:[],matchedAt:{},chats:{},people:{},swiped:[],queue:null,likes:0,viewsCount:0,premium:false,limit:5,plans:{},superLikes:0,unread:{},theirRead:{},superIn:0,superSenders:[],canUndo:false,boostUntil:0,refCode:"",refCount:0,prefs:{notify:true,showActive:true,incognito:false}};D=null;authNav()}
function forgotPage(){
  $("#app").innerHTML='<form class="panel" id="ff" style="max-width:440px;margin:0 auto"><h2>Reset your password</h2><p class="sub">Enter your email and we’ll send you a link to choose a new password.</p><label class="f" for="em">Email</label><input type="text" id="em" inputmode="email" autocomplete="email"><p class="err" id="err" role="alert"></p><button class="btn" id="sb" style="width:100%">Send reset link</button><p class="hint" style="text-align:center"><a href="#login">Back to log in</a></p></form>';
  $("#ff").onsubmit=async function(e){
    e.preventDefault();var b=$("#sb");b.disabled=true;
    var r=await api("/api/forgot","POST",{email:$("#em").value});b.disabled=false;
    if(r.status!==200)return $("#err").textContent=r.error||"Something went wrong";
    $("#app").innerHTML='<div class="panel" style="max-width:440px;margin:0 auto"><h2>Check your email</h2><p class="sub">If that email has an account, a reset link is on its way. It works for 1 hour.</p><a class="btn" href="#login" style="text-decoration:none;display:inline-block">Back to log in</a></div>';
  };
}
function resetPage(token){
  $("#app").innerHTML='<form class="panel" id="rf" style="max-width:440px;margin:0 auto"><h2>Choose a new password</h2><label class="f" for="pw">New password</label><input type="password" id="pw" autocomplete="new-password"><p class="hint">At least 8 characters.</p><p class="err" id="err" role="alert"></p><button class="btn" id="sb" style="width:100%">Save new password</button></form>';
  $("#rf").onsubmit=async function(e){
    e.preventDefault();var b=$("#sb");b.disabled=true;
    var r=await api("/api/reset","POST",{token:token,password:$("#pw").value});b.disabled=false;
    if(r.status!==200)return $("#err").textContent=r.error||"Something went wrong";
    resetState();mode="login";toast("Password changed. Please log in.");location.hash="#login";
  };
}
function verifyPage(){
  $("#app").innerHTML='<div class="panel" style="max-width:480px;margin:0 auto"><h2>Confirm your email</h2><p class="sub">We sent a link to <b>'+esc(S.user)+'</b>. Open it to start matching. Check your spam folder too.</p><button class="btn" id="rs">Send the link again</button> <button class="btn ghost" id="rc">I’ve confirmed it</button></div>';
  $("#rs").onclick=async function(){var r=await api("/api/resend-verify","POST");toast(r.status===200?"Email sent. Check your inbox.":(r.error||"Couldn’t send"))};
  $("#rc").onclick=async function(){var r=await api("/api/me");if(r.user){apply(r.user);if(S.emailVerified){toast("Email confirmed!");route()}else toast("Not confirmed yet. Open the link in the email.")}};
}
function reportModal(p,done){
  var o=modal('<h2>Report '+esc(p.n)+'</h2><p>Tell us what’s wrong. We’ll review it, and you won’t see this person again.</p><label class="f" for="rr" style="text-align:left">Reason</label><select id="rr" style="width:100%;padding:11px 14px;border-radius:12px;border:1.5px solid var(--line);background:var(--bg);color:var(--ink)">'+REPORT_REASONS.map(function(r){return '<option>'+r+'</option>'}).join("")+'</select><label class="f" for="rd" style="text-align:left">Details (optional)</label><textarea id="rd" maxlength="300"></textarea><p class="err" id="pe" role="alert"></p><button class="btn" id="rsend" style="width:100%">Send report</button><button class="btn ghost" id="rno" style="width:100%;margin-top:10px">Cancel</button>');
  $("#rno").onclick=function(){o.remove()};
  $("#rsend").onclick=async function(){
    this.disabled=true;
    var r=await api("/api/report","POST",{pid:p.pid,reason:$("#rr").value,details:$("#rd").value});
    this.disabled=false;
    if(r.status!==200)return $("#pe").textContent=r.error||"Couldn’t send the report";
    o.remove();toast("Thanks. We’ll review it.");done();
  };
}
function drawExtras(){
  if(!S.me)return;
  var a=$("#app"),x=$("#xtra");
  if(!x){x=document.createElement("div");x.id="xtra";a.appendChild(x)}
  var v=S.verify||{status:"none"},msg={verified:"You’re verified. Your profile shows a Verified badge.",pending:"We’re checking your selfie. This usually takes about a day.",rejected:"We couldn’t match your selfie to your photos. Try again in good light, with your face clear and your profile photos showing the same person.",none:"Get a Verified badge so people know you’re real."}[v.status];
  var invLink=location.origin+"/#invite/"+encodeURIComponent(S.refCode||"");

  x.innerHTML=
   '<div class="panel" style="margin-top:18px"><h2 style="font-size:24px">🚀 Invite friends, get free Boosts</h2>'+
   '<p class="sub">Share your invite link. When a friend creates their profile, you <b>both</b> get a free 30-minute Boost! ('+(S.refCount||0)+' joined so far)</p>'+
   '<div class="row"><input type="text" id="invUrl" readonly value="'+esc(invLink)+'"><button type="button" class="btn gold" id="cpInv" style="flex:none">Copy link</button></div></div>'+

   '<div class="panel" style="margin-top:18px"><h2 style="font-size:24px">Photo verification'+(v.status==="verified"?' <span class="vb">✓ Verified</span>':'')+'</h2><p class="sub">'+msg+'</p>'+
   (v.status==="none"||v.status==="rejected"?'<p>Take a selfie showing <b>'+esc(v.pose||"")+'</b>.</p><input type="file" id="sf2" accept="image/*" capture="user" hidden><button class="btn" id="sfb">Take or upload selfie</button><p class="err" id="sfe" role="alert"></p>':'')+'</div>'+

   '<div class="panel" style="margin-top:18px"><h2 style="font-size:24px">Security &amp; sessions</h2><p class="sub">Change your password and automatically log out of all other phones and browsers.</p>'+
   '<label class="f" for="cpw">Current password</label><input type="password" id="cpw" autocomplete="current-password">'+
   '<label class="f" for="npw">New password</label><input type="password" id="npw" autocomplete="new-password">'+
   '<p class="err" id="pwerr" role="alert"></p><button type="button" class="btn" id="pwbtn">Change password &amp; log out everywhere</button></div>'+

   '<div class="panel" style="margin-top:18px"><h2 style="font-size:24px">Notifications &amp; privacy</h2>'+
   '<label class="chk"><input type="checkbox" id="pn"> Email me about new matches, messages and Super Likes</label>'+
   '<label class="chk"><input type="checkbox" id="pa"> Show when I’m online</label>'+
   '<label class="chk"><input type="checkbox" id="pi"> 🕵️ Incognito mode <span class="badge" style="margin-left:4px">Premium</span> — hide my profile in Discover except to people I like first</label>'+
   (("Notification" in window&&Notification.permission==="default")?'<button class="btn ghost" id="bn" style="margin-top:10px">Turn on browser alerts</button>':'')+'</div>'+

   '<div class="panel" style="margin-top:18px"><h2 style="font-size:24px">Delete my account</h2><p class="sub">This removes your profile, photos, likes, matches and chats for good.</p><button class="btn ghost" id="dl">Delete my account</button></div>';

  $("#cpInv").onclick=function(){
    var inp=$("#invUrl");inp.select();
    if(navigator.clipboard)navigator.clipboard.writeText(inp.value).then(function(){toast("Invite link copied!")});
    else{document.execCommand("copy");toast("Invite link copied!")}
  };

  $("#pwbtn").onclick=async function(){
    var cur=$("#cpw").value,nxt=$("#npw").value,err=$("#pwerr");
    err.textContent="";
    if(!cur||nxt.length<8)return err.textContent="Enter your current password and a new password (8+ chars).";
    this.disabled=true;
    var r=await api("/api/password","POST",{current:cur,next:nxt});
    this.disabled=false;
    if(r.status!==200)return err.textContent=r.error||"Couldn’t change password";
    $("#cpw").value="";$("#npw").value="";
    toast("Password updated. All other sessions logged out.");
  };

  var pn=$("#pn"),pa=$("#pa"),pi=$("#pi"),bn=$("#bn");
  pn.checked=S.prefs.notify!==false;pa.checked=S.prefs.showActive!==false;pi.checked=!!S.prefs.incognito;
  pn.onchange=async function(){var r=await api("/api/prefs","POST",{notify:pn.checked});if(r.prefs)S.prefs=r.prefs};
  pa.onchange=async function(){var r=await api("/api/prefs","POST",{showActive:pa.checked});if(r.prefs)S.prefs=r.prefs};
  pi.onchange=async function(){
    if(pi.checked&&!S.premium){
      pi.checked=false;
      toast("Incognito mode is a Premium feature");
      return paywall();
    }
    var r=await api("/api/prefs","POST",{incognito:pi.checked});
    if(r.prefs){S.prefs=r.prefs;toast(pi.checked?"Incognito mode is ON":"Incognito mode is OFF")}
    else{pi.checked=!!S.prefs.incognito;toast(r.error||"Couldn’t update Incognito mode")}
  };
  if(bn)bn.onclick=function(){Notification.requestPermission().then(function(p){toast(p==="granted"?"Alerts on. You’ll get them while NaijaMeet is open in your browser.":"Alerts are blocked in your browser settings.");drawExtras()})};
  var sb=$("#sfb");
  if(sb){sb.onclick=function(){$("#sf2").click()};
    $("#sf2").onchange=function(){var f=this.files[0];if(!f)return;this.value="";sb.disabled=true;
      resize(f,async function(d){var r=await api("/api/verify/selfie","POST",{photo:d});
        if(r.user){S.verify=r.user.verify;drawExtras();toast("Selfie sent. We’ll review it soon.")}else{sb.disabled=false;$("#sfe").textContent=r.error||"Couldn’t send your selfie"}})}}
  $("#dl").onclick=function(){
    var o=modal('<h2>Delete account?</h2><p>This can’t be undone. Enter your password to confirm.</p><input type="password" id="dpw" autocomplete="current-password"><p class="err" id="pe" role="alert"></p><button class="btn" id="dgo" style="width:100%;background:var(--rose)">Delete everything</button><button class="btn ghost" id="dno" style="width:100%;margin-top:10px">Keep my account</button>');
    $("#dno").onclick=function(){o.remove()};
    $("#dgo").onclick=async function(){
      var r=await api("/api/account/delete","POST",{password:$("#dpw").value});
      if(r.status!==200)return $("#pe").textContent=r.error||"Couldn’t delete your account";
      o.remove();resetState();toast("Your account was deleted");location.hash="#home";
    };
  };
}
function authPage(){
  var su=mode==="signup";
  var refSaved=sessionStorage.getItem("nm_ref")||"";
  $("#app").innerHTML='<form class="panel" id="af" style="max-width:440px;margin:0 auto"><h2>'+(su?"Create your account":"Welcome back")+'</h2><p class="sub">'+(su?"Join NaijaMeet to build your profile and start matching.":"Log in to continue.")+'</p>'+
  '<label class="f" for="em">Email</label><input type="text" id="em" inputmode="email" autocomplete="email">'+
  '<label class="f" for="pw">Password</label><input type="password" id="pw" autocomplete="'+(su?"new-password":"current-password")+'">'+
  (su?'<label class="f" for="rf">Invite code (optional)</label><input type="text" id="rf" maxlength="16" placeholder="e.g. NM-XXXX" value="'+esc(refSaved)+'">'+
      '<label style="display:flex;gap:8px;align-items:center;margin-top:14px"><input type="checkbox" id="ad"> I am 18 or older</label><label style="display:flex;gap:8px;align-items:center;margin-top:10px"><input type="checkbox" id="tm"> <span>I agree to the <a href="/terms" target="_blank" rel="noopener">Terms</a> and <a href="/privacy" target="_blank" rel="noopener">Privacy Policy</a></span></label>':'')+
  '<p class="err" id="err" role="alert"></p><button class="btn" id="sb" style="width:100%">'+(su?"Sign up":"Log in")+'</button>'+
  (su?'':'<p class="hint" style="text-align:center;margin-bottom:0"><button type="button" class="lnk" id="fg">Forgot your password?</button></p>')+'<p class="hint" style="text-align:center"><button type="button" class="lnk" id="sw">'+(su?"I already have an account":"Create an account")+'</button></p></form>';
  $("#sw").onclick=function(){mode=su?"login":"signup";authPage()};
  var fg=$("#fg");if(fg)fg.onclick=function(){location.hash="#forgot"};
  $("#af").onsubmit=async function(e){
    e.preventDefault();var b=$("#sb");b.disabled=true;
    var r=await api("/api/"+mode,"POST",{email:$("#em").value,password:$("#pw").value,ref:su?$("#rf").value:undefined,adult:su?$("#ad").checked:undefined,terms:su?$("#tm").checked:undefined});
    b.disabled=false;
    if(!r.user)return $("#err").textContent=r.error||"Something went wrong";
    sessionStorage.removeItem("nm_ref");
    apply(r.user);location.hash=S.me?"#discover":"#profile";
  };
}
function fillCities(stSel,ctSel,chosenCity){
  var st=stSel.value,cities=NG_STATES[st]||[];
  ctSel.innerHTML=(cities.length?cities.map(function(c){return '<option value="'+esc(c)+'"'+(c===chosenCity?' selected':'')+'>'+esc(c)+'</option>'}).join(""):'<option value="">Select state first</option>');
  if(chosenCity&&cities.indexOf(chosenCity)<0&&st){
    var opt=document.createElement("option");opt.value=chosenCity;opt.textContent=chosenCity;opt.selected=true;ctSel.appendChild(opt);
  }
}
function profile(){
  if(!D)D=S.me?JSON.parse(JSON.stringify(S.me)):{n:"",a:"",state:"Lagos",c:"Lekki",b:"",cat:S.cat||"match",tpl:1,imgs:[],tags:[],prompts:[],gender:"",height:"",edu:"",rel:"",smoke:"",drink:"",goal:"",origin:"",tribe:"",langs:[]};
  D.gender=D.gender||"";
  if(!D.state&&D.c){
    Object.keys(NG_STATES).forEach(function(st){if(NG_STATES[st].indexOf(D.c)>-1)D.state=st});
    if(!D.state)D.state="Lagos";
  }
  var a=$("#app");
  a.innerHTML='<div class="panel"><h2>'+(S.me?'Edit your profile':'Create your profile')+'</h2><p class="sub">Pick a banner template, then tap each box to add and crop any photo so your face is centered. Other members in your category will see your profile.</p>'+
  '<div class="grid2"><div><label class="f">Your banner</label><div id="bn"></div><p class="hint">Tap a box to add, crop, or change a photo.</p>'+
  '<input type="file" id="fi" accept="image/*" hidden><label class="f">Banner template</label><div class="tpls">'+
  [1,2,3].map(function(t){return '<button type="button" class="tpl t'+t+'" data-t="'+t+'" aria-label="Template '+t+'" aria-pressed="'+(D.tpl===t)+'">'+'<i></i>'.repeat(t===1?1:t===2?2:3)+'</button>'}).join("")+'</div>'+

  '<label class="f" style="margin-top:18px">Culture &amp; background <span style="font-weight:400;color:var(--muted)">(optional)</span></label>'+
  '<div class="row"><div><label class="f" for="og">State of origin</label><select id="og" class="sel"><option value="">Prefer not to say</option>'+Object.keys(NG_STATES).map(function(st){return '<option value="'+esc(st)+'"'+(D.origin===st?' selected':'')+'>'+esc(st)+'</option>'}).join("")+'</select></div>'+
  '<div><label class="f" for="tr">Tribe / Ethnic group</label><select id="tr" class="sel"><option value="">Prefer not to say</option>'+TRIBE_OPTS.map(function(x){return '<option'+(D.tribe===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div></div>'+
  '<label class="f">Languages spoken <span style="font-weight:400;color:var(--muted)">(up to 5)</span></label><div class="tgs" id="lgs"></div>'+

  '<label class="f" style="margin-top:18px">More about you <span style="font-weight:400;color:var(--muted)">(optional)</span></label>'+
  '<div class="row"><div><label class="f" for="ht">Height (cm)</label><input type="number" id="ht" min="120" max="230" placeholder="e.g. 175"></div>'+
  '<div><label class="f" for="gl">Looking for</label><select id="gl" class="sel"><option value="">Prefer not to say</option>'+GOAL_OPTS.map(function(x){return '<option'+(D.goal===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div></div>'+
  '<div class="row"><div><label class="f" for="ed">Education</label><select id="ed" class="sel"><option value="">Prefer not to say</option>'+EDU_OPTS.map(function(x){return '<option'+(D.edu===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div>'+
  '<div><label class="f" for="rl">Religion</label><select id="rl" class="sel"><option value="">Prefer not to say</option>'+REL_OPTS.map(function(x){return '<option'+(D.rel===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div></div>'+
  '<div class="row"><div><label class="f" for="sm">Smoking</label><select id="sm" class="sel"><option value="">Prefer not to say</option>'+HABIT_OPTS.map(function(x){return '<option'+(D.smoke===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div>'+
  '<div><label class="f" for="dr">Drinking</label><select id="dr" class="sel"><option value="">Prefer not to say</option>'+HABIT_OPTS.map(function(x){return '<option'+(D.drink===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div></div>'+
  '</div>'+

  '<div><label class="f">I am</label><div class="opts" id="gn"></div><p class="hint" id="gh"></p><div class="row"><div><label class="f" for="nm">First name</label><input type="text" id="nm" maxlength="20"></div><div style="max-width:90px"><label class="f" for="ag">Age</label><input type="number" id="ag" min="18" max="99"></div></div>'+
  '<div class="row"><div><label class="f" for="st">Current State / Region</label><select id="st" class="sel">'+Object.keys(NG_STATES).map(function(st){return '<option value="'+esc(st)+'"'+(D.state===st?' selected':'')+'>'+esc(st)+'</option>'}).join("")+'</select></div>'+
  '<div><label class="f" for="ct">City / Area</label><select id="ct" class="sel"></select></div></div>'+
  '<label class="f" for="bi">About you</label><textarea id="bi" maxlength="200"></textarea>'+
  '<label class="f">What are you interested in?</label><div class="opts">'+
  Object.keys(CATS).map(function(k){return '<button type="button" class="opt" data-k="'+k+'" aria-pressed="'+(D.cat===k)+'">'+CATS[k].name+'</button>'}).join("")+'</div><label class="f">Your tags <span style="font-weight:400;color:var(--muted)">(pick up to 5)</span></label><div class="tgs" id="tg"></div><label class="f" style="margin-top:16px">Profile prompts <span style="font-weight:400;color:var(--muted)">(up to 3)</span></label><div id="pqs"></div></div></div>'+
  '<p class="err" id="err" role="alert"></p><button class="btn gold" id="sv">Save profile</button></div>';

  $("#nm").value=D.n;$("#ag").value=D.a;$("#bi").value=D.b;$("#ht").value=D.height||"";
  var stSel=$("#st"),ctSel=$("#ct");
  fillCities(stSel,ctSel,D.c);
  stSel.onchange=function(){fillCities(stSel,ctSel,"")};

  drawBanner();drawTags();drawLangs();drawGender();drawPrompts();drawExtras();
  document.querySelectorAll(".tpl").forEach(function(b){b.onclick=function(){grab();D.tpl=+b.dataset.t;profile()}});
  document.querySelectorAll(".opt[data-k]").forEach(function(b){b.onclick=function(){grab();D.cat=b.dataset.k;if(D.cat!=="hook")D.tags=(D.tags||[]).filter(function(t){return INTENT.indexOf(t)<0});profile()}});
  $("#fi").onchange=function(){
    var f=this.files[0],i=+this.dataset.i;
    this.value="";
    if(!f)return;
    cropImageModal(f,D.tpl,i,function(d){D.imgs[i]=d;drawBanner()});
  };
  $("#sv").onclick=async function(){
    grab();
    if(!D.gender)return $("#err").textContent="Choose whether you are male or female.";
    this.disabled=true;
    var r=await api("/api/profile","PUT",D);
    this.disabled=false;
    if(!r.user)return $("#err").textContent=r.error||"Couldn’t save your profile";
    apply(r.user);S.cat=S.me.cat;D=null;location.hash="#discover";
  };
}
var PROMPT_QS=["My ideal weekend","Best jollof debate","My love language","What I'm looking for","Unpopular opinion","My biggest green flag","My biggest red flag","Change my mind"];
function savePrompts(){D.prompts=[];document.querySelectorAll(".pqa").forEach(function(r){var q=r.querySelector(".pq").value,a=r.querySelector(".pa").value;if(q||a)D.prompts.push({q:q,a:a})})}
function drawPrompts(){
  D.prompts=D.prompts||[];
  var box=$("#pqs");if(!box)return;
  var rows=D.prompts.slice(),last=rows[rows.length-1];if(rows.length<3&&(!last||(last.q&&last.a)))rows.push({q:"",a:""});
  box.innerHTML=rows.map(function(pr){return '<div class="pqa"><select class="pq">'+
    '<option value="">Choose a prompt…</option>'+PROMPT_QS.map(function(q){return '<option'+(pr.q===q?' selected':'')+'>'+q+'</option>'}).join("")+'</select>'+
    '<input type="text" class="pa" placeholder="Your answer" maxlength="120" value="'+esc(pr.a||"")+'"></div>'}).join("");
  box.querySelectorAll(".pq").forEach(function(el){el.onchange=function(){savePrompts();drawPrompts()}});
  box.querySelectorAll(".pa").forEach(function(el){el.oninput=savePrompts;el.onchange=function(){savePrompts();drawPrompts()}});
}
function drawGender(){
  var locked=!!(S.me&&S.me.gender),g=$("#gn");
  if(!g)return;
  g.innerHTML=["male","female"].map(function(x){return '<button type="button" class="opt" data-g="'+x+'" aria-pressed="'+(D.gender===x)+'"'+(locked?' disabled':'')+'>'+(x==="male"?"Male":"Female")+'</button>'}).join("");
  $("#gh").textContent=locked?"This can’t be changed once saved.":D.gender?"You’ll see "+(D.gender==="male"?"women":"men")+". This can’t be changed once saved.":"Choose one. Men see women and women see men.";
  g.querySelectorAll(".opt").forEach(function(b){b.onclick=function(){if(locked)return;D.gender=b.dataset.g;drawGender()}});
}
function drawTags(){
  D.tags=D.tags||[];
  var g=$("#tg"),all=PERSONALITY.concat(D.cat==="hook"?INTENT:[]);
  g.innerHTML=all.map(function(t){return '<button type="button" class="tg" aria-pressed="'+(D.tags.indexOf(t)>-1)+'">'+t+'</button>'}).join("");
  g.querySelectorAll(".tg").forEach(function(b){b.onclick=function(){
    var i=D.tags.indexOf(b.textContent);
    if(i>-1)D.tags.splice(i,1);else if(D.tags.length>=5)return toast("You can pick up to 5 tags");else D.tags.push(b.textContent);
    drawTags()}});
}
function drawLangs(){
  D.langs=D.langs||[];
  var g=$("#lgs");if(!g)return;
  g.innerHTML=LANG_OPTS.map(function(t){return '<button type="button" class="tg" aria-pressed="'+(D.langs.indexOf(t)>-1)+'">'+esc(t)+'</button>'}).join("");
  g.querySelectorAll(".tg").forEach(function(b){b.onclick=function(){
    var i=D.langs.indexOf(b.textContent);
    if(i>-1)D.langs.splice(i,1);else if(D.langs.length>=5)return toast("You can pick up to 5 languages");else D.langs.push(b.textContent);
    drawLangs()}});
}
function grab(){
  D.n=$("#nm").value;D.a=$("#ag").value;D.state=$("#st").value;D.c=$("#ct").value;D.b=$("#bi").value;
  D.height=$("#ht").value;D.goal=$("#gl").value;D.edu=$("#ed").value;D.rel=$("#rl").value;D.smoke=$("#sm").value;D.drink=$("#dr").value;
  D.origin=$("#og").value;D.tribe=$("#tr").value;
  savePrompts();
}
function drawBanner(){
  var b=$("#bn");b.innerHTML=banner(D.tpl,D.imgs,true);
  b.querySelectorAll(".slot").forEach(function(s){s.onclick=function(){var f=$("#fi");f.dataset.i=s.dataset.i;f.click()}});
}
function pillsHTML(k){return '<div class="pills">'+Object.keys(CATS).map(function(c){return '<button class="opt" data-k="'+c+'" aria-pressed="'+(c===k)+'">'+CATS[c].name+'</button>'}).join("")+'</div>'}
function bindPills(){document.querySelectorAll(".pills .opt").forEach(function(b){b.onclick=function(){S.cat=b.dataset.k;S.queue=null;discover()}})}

var FILTER_DEF={minAge:18,maxAge:60,state:"",city:"",origin:"",tribe:"",lang:"",verified:false},FILTERS=Object.assign({},FILTER_DEF);
function filtersActive(){return FILTERS.minAge!==FILTER_DEF.minAge||FILTERS.maxAge!==FILTER_DEF.maxAge||FILTERS.state!==""||FILTERS.city!==""||FILTERS.origin!==""||FILTERS.tribe!==""||FILTERS.lang!==""||FILTERS.verified}
function filterBar(){
  var cities=FILTERS.state?(NG_STATES[FILTERS.state]||[]):[];
  return '<div class="fbar"><button type="button" class="fbtn" id="fopen">⚙ Filters'+(filtersActive()?' <span class="fdot"></span>':'')+'</button></div>'+
  '<div class="fpanel" id="fp" hidden><div class="frow"><label>Age <b id="fal">'+FILTERS.minAge+'</b>–<b id="fah">'+FILTERS.maxAge+'</b></label><input type="range" id="fan" min="18" max="80" value="'+FILTERS.minAge+'"><input type="range" id="fax" min="18" max="80" value="'+FILTERS.maxAge+'"></div>'+
  '<div class="frow"><label for="fst">State</label><select id="fst" class="sel" style="flex:1"><option value="">All Nigeria &amp; Diaspora</option>'+Object.keys(NG_STATES).map(function(st){return '<option value="'+esc(st)+'"'+(FILTERS.state===st?' selected':'')+'>'+esc(st)+'</option>'}).join("")+'</select></div>'+
  '<div class="frow"><label for="fct">City</label><select id="fct" class="sel" style="flex:1"><option value="">All cities</option>'+cities.map(function(c){return '<option value="'+esc(c)+'"'+(FILTERS.city===c?' selected':'')+'>'+esc(c)+'</option>'}).join("")+'</select></div>'+
  '<div class="frow"><label for="fog">Origin</label><select id="fog" class="sel" style="flex:1"><option value="">Any state of origin</option>'+Object.keys(NG_STATES).map(function(st){return '<option value="'+esc(st)+'"'+(FILTERS.origin===st?' selected':'')+'>'+esc(st)+'</option>'}).join("")+'</select></div>'+
  '<div class="frow"><label for="ftr">Tribe</label><select id="ftr" class="sel" style="flex:1"><option value="">Any tribe / ethnic group</option>'+TRIBE_OPTS.map(function(x){return '<option value="'+esc(x)+'"'+(FILTERS.tribe===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div>'+
  '<div class="frow"><label for="flg">Language</label><select id="flg" class="sel" style="flex:1"><option value="">Any language</option>'+LANG_OPTS.map(function(x){return '<option value="'+esc(x)+'"'+(FILTERS.lang===x?' selected':'')+'>'+esc(x)+'</option>'}).join("")+'</select></div>'+
  '<label class="chk" style="margin:2px 0"><input type="checkbox" id="fvr"'+(FILTERS.verified?' checked':'')+'> Only show verified members</label>'+
  '<div class="frow"><button class="btn" id="fap">Apply</button><button class="btn ghost" id="frs">Reset</button></div></div>';
}
function bindFilters(){
  var btn=$("#fopen");if(!btn)return;var fp=$("#fp"),fn=$("#fan"),fx=$("#fax"),fst=$("#fst"),fct=$("#fct");
  btn.onclick=function(){fp.hidden=!fp.hidden};
  fn.oninput=function(){if(+fn.value>+fx.value)fx.value=fn.value;$("#fal").textContent=fn.value;$("#fah").textContent=fx.value};
  fx.oninput=function(){if(+fx.value<+fn.value)fn.value=fx.value;$("#fal").textContent=fn.value;$("#fah").textContent=fx.value};
  fst.onchange=function(){
    var list=NG_STATES[fst.value]||[];
    fct.innerHTML='<option value="">All cities</option>'+list.map(function(c){return '<option value="'+esc(c)+'">'+esc(c)+'</option>'}).join("");
  };
  $("#fap").onclick=function(){FILTERS.minAge=+fn.value;FILTERS.maxAge=+fx.value;FILTERS.state=fst.value;FILTERS.city=fct.value;FILTERS.origin=$("#fog").value;FILTERS.tribe=$("#ftr").value;FILTERS.lang=$("#flg").value;FILTERS.verified=$("#fvr").checked;S.queue=null;discover()};
  $("#frs").onclick=function(){FILTERS=Object.assign({},FILTER_DEF);S.queue=null;discover()};
}
function commonHTML(p){
  if(!S.me)return "";
  var shared=[];
  (p.tags||[]).forEach(function(t){if((S.me.tags||[]).indexOf(t)>-1)shared.push(t)});
  (p.langs||[]).forEach(function(l){if((S.me.langs||[]).indexOf(l)>-1)shared.push(l)});
  if(p.rel&&S.me.rel&&p.rel===S.me.rel)shared.push(p.rel);
  if(p.goal&&S.me.goal&&p.goal===S.me.goal)shared.push(p.goal);
  if(p.tribe&&S.me.tribe&&p.tribe===S.me.tribe)shared.push(p.tribe);
  else if(p.origin&&S.me.origin&&p.origin===S.me.origin)shared.push("From "+p.origin);
  if(!shared.length)return "";
  var preview=shared.slice(0,3).map(esc).join(", ")+(shared.length>3?"…":"");
  return '<div class="common-pill">✨ '+shared.length+' '+(shared.length===1?'thing':'things')+' in common · '+preview+'</div>';
}
function detailsHTML(p){
  var bits=[];
  if(p.origin||p.tribe)bits.push("🌍 "+esc([p.tribe,p.origin].filter(Boolean).join(" · ")));
  if(p.langs&&p.langs.length)bits.push("🗣️ "+p.langs.map(esc).join(", "));
  if(p.height)bits.push("📏 "+p.height+" cm");
  if(p.goal)bits.push("🎯 "+esc(p.goal));
  if(p.edu)bits.push("🎓 "+esc(p.edu));
  if(p.rel)bits.push("🙏 "+esc(p.rel));
  if(p.smoke)bits.push("🚬 "+esc(p.smoke));
  if(p.drink)bits.push("🍷 "+esc(p.drink));
  return bits.length?'<div class="tags">'+bits.map(function(b){return '<span class="tag">'+b+'</span>'}).join("")+'</div>':'';
}
function promptsHTML(p,interactive){
  if(!p.prompts||!p.prompts.length)return '';
  return '<div class="prompts">'+p.prompts.map(function(pr,idx){
    return '<div class="prompt'+(interactive?' clickable':'')+'"'+(interactive?' data-pidx="'+idx+'" role="button" tabindex="0" title="Reply to this prompt"':'')+'>'+
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span>'+esc(pr.q)+'</span>'+(interactive?'<span class="prompt-reply-tag">💬 Reply</span>':'')+'</div>'+
      '<p>'+esc(pr.a)+'</p></div>';
  }).join("")+'</div>';
}
function tagsHTML(p){return p.tags&&p.tags.length?'<div class="tags">'+p.tags.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join("")+'</div>':''}
function onlineHTML(p){return p.online==="online"?'<span class="onl">🟢 Online now</span>':p.online==="recently"?'<span class="onl">🟡 Active recently</span>':''}

function promptReplyModal(k,p,pr){
  var o=modal('<h2>Reply to '+esc(p.n)+'</h2>'+
    '<div class="prompt" style="text-align:left;margin:10px 0"><span>'+esc(pr.q)+'</span><p>'+esc(pr.a)+'</p></div>'+
    '<textarea id="prMsg" maxlength="200" placeholder="Write a fun reply to start the conversation…"></textarea>'+
    '<p class="err" id="prErr" role="alert"></p>'+
    '<button class="btn" id="prSend" style="width:100%">Send reply &amp; Like</button>'+
    (p.pid&&S.superLikes>0?'<button class="btn sl" id="prSuper" style="width:100%;margin-top:8px">⭐ Send reply &amp; Super Like ('+S.superLikes+')</button>':'')+
    '<button class="btn ghost" id="prNo" style="width:100%;margin-top:8px">Cancel</button>');
  $("#prNo").onclick=function(){o.remove()};
  $("#prMsg").focus();
  async function submitReply(isSuper){
    var txt=$("#prMsg").value.trim();
    if(!txt)return $("#prErr").textContent="Write a short reply first.";
    $("#prSend").disabled=true;
    if($("#prSuper"))$("#prSuper").disabled=true;
    var quote=pr.q+": "+pr.a;
    var ok=await next(k,p,true,isSuper,{comment:txt,promptQuote:quote});
    if(ok)o.remove();
    else{
      $("#prSend").disabled=false;
      if($("#prSuper"))$("#prSuper").disabled=false;
    }
  }
  $("#prSend").onclick=function(){submitReply(false)};
  if($("#prSuper"))$("#prSuper").onclick=function(){submitReply(true)};
}

async function discover(){
  var k=S.cat||S.me.cat,a=$("#app");
  if(!S.queue||S.queue.k!==k){
    a.innerHTML=pillsHTML(k)+filterBar()+'<div class="empty"><p>Finding people for you…</p></div>';bindPills();bindFilters();
    var qStr="?cat="+k+"&minAge="+FILTERS.minAge+"&maxAge="+(FILTERS.maxAge>=60?99:FILTERS.maxAge)
      +(FILTERS.state?"&state="+encodeURIComponent(FILTERS.state):"")
      +(FILTERS.city?"&city="+encodeURIComponent(FILTERS.city):"")
      +(FILTERS.origin?"&origin="+encodeURIComponent(FILTERS.origin):"")
      +(FILTERS.tribe?"&tribe="+encodeURIComponent(FILTERS.tribe):"")
      +(FILTERS.lang?"&lang="+encodeURIComponent(FILTERS.lang):"")
      +(FILTERS.verified?"&verified=1":"");
    var r=await api("/api/discover"+qStr);
    if(location.hash!=="#discover")return;
    var samples=FILTERS.verified?[]:PEOPLE.filter(function(p){
      return p.cat===k&&p.gender===opposite(S.me.gender)&&S.swiped.indexOf(p.n)<0
        &&p.a>=FILTERS.minAge&&(FILTERS.maxAge>=60||p.a<=FILTERS.maxAge)
        &&(!FILTERS.state||p.state===FILTERS.state)
        &&(!FILTERS.city||p.c===FILTERS.city)
        &&(!FILTERS.origin||p.origin===FILTERS.origin)
        &&(!FILTERS.tribe||p.tribe===FILTERS.tribe)
        &&(!FILTERS.lang||(p.langs||[]).indexOf(FILTERS.lang)>-1)
    });
    S.queue={k:k,list:(r.items||[]).concat(samples)};
  }
  var list=S.queue.list,boost=S.boostUntil>Date.now()?'<p class="hint" style="text-align:center">🚀 Your Boost is on for about '+Math.ceil((S.boostUntil-Date.now())/60000)+' more minutes</p>':'';
  if(!list.length){
    a.innerHTML=pillsHTML(k)+filterBar()+boost+'<div class="empty"><h2>No one found</h2><p>'+(filtersActive()?"Try wider filters, or check ":"Check ")+'again soon, or look at the profiles you skipped.</p><button class="btn" id="re">Check again</button> <button class="btn ghost" id="rs">See skipped profiles again</button></div>';
    bindPills();bindFilters();
    $("#re").onclick = function () {
      S.queue = null;
      discover();
    };
    $("#rs").onclick = function () {
      skippedProfilesModal(k);
    };
    return;
  }
  var p=list[0];
  if(p.pid)api("/api/view","POST",{pid:p.pid});
  var loc=esc(p.c)+(p.state&&p.state!==p.c?", "+esc(p.state):"");
  a.innerHTML=pillsHTML(k)+filterBar()+boost+'<div class="stage">'+
  '<article class="pcard">'+banner(p.tpl,p.imgs||pics(p),false,p.hue)+'<div class="pinfo"><h3>'+esc(p.n)+' <small>'+p.a+'</small>'+vb(p)+(p.boosted?'<span class="bbadge">🚀 Boosted</span>':'')+'</h3>'+
  '<div class="c">'+loc+onlineHTML(p)+'</div>'+commonHTML(p)+'<p>'+esc(p.b||"")+'</p>'+detailsHTML(p)+promptsHTML(p,true)+tagsHTML(p)+'<span class="badge">'+CATS[p.cat].name+'</span></div></article>'+
  '<div class="acts"><button class="btn ghost" id="ps">Pass</button>'+(p.pid?'<button class="btn sl" id="sl">⭐ Super'+(S.superLikes?' ('+S.superLikes+')':'')+'</button>':'')+'<button class="btn" id="lk">Like</button></div>'+
  '<p class="hint" style="text-align:center">'+(S.canUndo?'<button type="button" class="lnk" id="ud">↩ Undo last pass</button> · ':'')+(p.pid?'<button type="button" class="lnk" id="rp">Report this profile</button>':'')+'</p></div>';
  bindPills();bindFilters();
  a.querySelectorAll(".prompt.clickable").forEach(function(el){
    var open=function(){var pr=p.prompts[+el.dataset.pidx];if(pr)promptReplyModal(k,p,pr)};
    el.onclick=open;
    el.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open()}};
  });
  $("#ps").onclick=function(){next(k,p,false)};$("#lk").onclick=function(){next(k,p,true)};
  var sl=$("#sl");if(sl)sl.onclick=function(){if(S.superLikes>0)next(k,p,true,true);else{toast("You have no Super Likes yet");premiumPlans()}};
  var rp=$("#rp");if(rp)rp.onclick=function(){reportModal(p,function(){S.queue.list.shift();discover()})};
  var ud=$("#ud");if(ud)ud.onclick=async function(){var r=await api("/api/undo","POST");if(r.ok){S.canUndo=false;S.queue=null;discover()}else toast(r.error||"Nothing to undo")};
}
async function next(k,p,like,isSuper,extra){
  var id=p.pid||p.n;
  document.querySelectorAll(".acts .btn").forEach(function(b){b.disabled=true});
  var payload=Object.assign({pid:id,cat:k,like:like,super:!!isSuper},extra||{});
  var r=await api("/api/like","POST",payload);
  if(r.status===402){toast(r.error||"No Super Likes left");premiumPlans();discover();return false}
  if(r.status!==200){toast(r.error||"Something went wrong");if(r.status!==422){S.queue=null;discover()}else document.querySelectorAll(".acts .btn").forEach(function(b){b.disabled=false});return false}
  S.queue.list.shift();S.canUndo=!!p.pid&&!like;
  if(!p.pid)S.swiped.push(p.n);
  if(isSuper)S.superLikes=Math.max(0,S.superLikes-1);
  if(r.match){
    S.matches.push(id);S.matchedAt[id]=Date.now();S.chats[id]=[];S.unread[id]=0;if(p.pid)S.people[id]=p;
    toast("It’s a match with "+p.n+"!");
    if(extra&&extra.comment){
      var me=await api("/api/sync");if(me.status===200)applySync(me);
      count();
      location.hash="#chat/"+encodeURIComponent(id);
      return true;
    }
  }
  else if(isSuper)toast("⭐ Super Like sent to "+p.n);
  else if(extra&&extra.comment)toast("Reply & Like sent to "+p.n+"!");
  discover();count();
  return true;
}
async function skippedProfilesModal(k) {
  var o = modal('<h2>Skipped profiles</h2><p>Profiles you passed on earlier. Like any of them now or bring all skipped profiles back to Discover.</p><div id="skList"><p class="hint">Loading skipped profiles…</p></div><button type="button" class="btn ghost" id="skClose" style="width:100%;margin-top:12px">Close</button>');
  $("#skClose").onclick = function () { o.remove(); };

  var r = await api("/api/skipped");
  var box = o.querySelector("#skList");
  if (!box) return;
  if (r.status !== 200) {
    box.innerHTML = '<p class="err">' + esc(r.error || "Couldn’t load skipped profiles") + '</p>';
    return;
  }

  var items = r.items || [];
  if (!items.length) {
    box.innerHTML = '<div class="empty" style="padding:20px 8px"><h3>No skipped real profiles</h3><p>Any real member you pass on in Discover will appear here.</p></div>';
    return;
  }

  box.innerHTML = '<div class="plist">' + items.map(function (p, idx) {
    var loc = esc(p.c || "") + (p.state && p.state !== p.c ? ", " + esc(p.state) : "");
    return '<div class="pitem" data-sk="' + idx + '" style="flex-direction:column;align-items:stretch;gap:8px">' +
      '<div style="display:flex;gap:10px;align-items:center">' +
        av(p, "width:46px;height:46px;font-size:18px") +
        '<div style="min-width:0;flex:1">' +
          '<b>' + esc(p.n) + ', ' + p.a + '</b>' + vb(p) +
          '<div class="pv">' + loc + (p.cat && CATS[p.cat] ? ' · ' + esc(CATS[p.cat].name) : '') + '</div>' +
        '</div>' +
      '</div>' +
      (p.b ? '<p style="margin:0;font-size:13px;color:var(--muted)">' + esc(p.b) + '</p>' : '') +
      '<div class="acts" style="margin-top:4px">' +
        '<button type="button" class="btn" data-act="like">Like</button>' +
        (S.superLikes > 0 ? '<button type="button" class="btn sl" data-act="super">⭐ Super (' + S.superLikes + ')</button>' : '') +
        '<button type="button" class="btn ghost" data-act="requeue">Show all skipped again</button>' +
      '</div>' +
    '</div>';
  }).join("") + '</div>';

  box.querySelectorAll("[data-sk]").forEach(function (card) {
    var p = items[+card.dataset.sk];
    card.querySelectorAll("[data-act]").forEach(function (btn) {
      btn.onclick = async function () {
        var act = btn.dataset.act;
        var allBtns = card.querySelectorAll("button");
        allBtns.forEach(function (b) { b.disabled = true; });

        if (act === "requeue") {
          var resetRes = await api("/api/reset-seen", "POST", { includeReal: true });
          if (resetRes.status !== 200) {
            toast(resetRes.error || "Couldn’t restore skipped profiles");
            allBtns.forEach(function (b) { b.disabled = false; });
            return;
          }
          S.swiped = S.swiped.filter(function (name) { return S.matches.indexOf(name) > -1; });
          S.queue = null;
          o.remove();
          toast("Skipped profiles are back in Discover!");
          discover();
          return;
        }

        var isSuper = act === "super";
        var res = await api("/api/like", "POST", { pid: p.pid, cat: p.cat || k, like: true, super: isSuper });
        if (res.status !== 200) {
          toast(res.error || "Something went wrong");
          allBtns.forEach(function (b) { b.disabled = false; });
          return;
        }
        if (isSuper) S.superLikes = Math.max(0, S.superLikes - 1);
        card.remove();
        count();
        if (res.match) {
          if (S.matches.indexOf(p.pid) < 0) S.matches.push(p.pid);
          S.matchedAt[p.pid] = Date.now();
          S.chats[p.pid] = S.chats[p.pid] || [];
          S.unread[p.pid] = 0;
          S.people[p.pid] = p;
          o.remove();
          toast("It’s a match with " + p.n + "!");
          location.hash = "#chat/" + encodeURIComponent(p.pid);
          return;
        }
        toast(isSuper ? ("⭐ Super Like sent to " + p.n) : ("Liked " + p.n + "!"));
        if (!box.querySelector("[data-sk]")) {
          box.innerHTML = '<div class="empty" style="padding:20px 8px"><h3>All done!</h3><p>You’ve reviewed your skipped real profiles.</p></div>';
        }
      };
    });
  });
}
async function likes(){
  var a=$("#app");
  a.innerHTML='<div class="empty"><p>Loading…</p></div>';
  var res=await Promise.all([api("/api/likes"),api("/api/views")]);
  if(location.hash!=="#likes")return;
  var r=res[0],vr=res[1];
  var items=r.items||[],vitems=vr.items||[];
  S.likes=items.length;S.viewsCount=vitems.length;count();

  var html="";
  if(!items.length){
    html+='<div class="empty" style="padding:30px 10px"><h2>No new likes yet</h2><p>When someone likes you, they show up here so you can look at their profile and like them back.</p><a class="btn" href="#discover" style="text-decoration:none;display:inline-block">Go to Discover</a></div>';
  }else if(r.locked){
    html+='<h2 class="ask" style="margin-top:8px">'+items.length+' '+(items.length===1?"person likes":"people like")+' you</h2><p class="sub" style="text-align:center;color:var(--muted)">Go Premium to see who they are and like them back right here.</p><div class="likes">'+
    items.map(function(it){return '<article class="pcard lcard"><div class="banner t1"><div class="slot pat lockslot" style="--h:150"></div></div><div class="pinfo"><h3>Someone'+(it.super?' <span class="bbadge">⭐ Super Like</span>':'')+'</h3><div class="c">Hidden until you go Premium</div></div></article>'}).join("")+
    '</div><div style="text-align:center;margin-top:18px"><button class="btn gold" id="ul">See who likes you</button></div>';
  }else{
    html+='<h2 class="ask" style="margin-top:8px">People who like you</h2><div class="likes">'+items.map(function(p,i){
      var noteHTML=p.note&&p.note.comment?'<div class="prompt" style="margin-bottom:10px"><span>💬 Replied to your prompt</span><p>“'+esc(p.note.comment)+'”</p></div>':'';
      return '<article class="pcard lcard" data-i="'+i+'">'+banner(p.tpl,p.imgs,false,p.hue)+'<div class="pinfo"><h3>'+esc(p.n)+' <small>'+p.a+'</small>'+vb(p)+(p.super?'<span class="bbadge">⭐ Super Like</span>':'')+'</h3><div class="c">'+esc(p.c)+onlineHTML(p)+'</div>'+noteHTML+'<p>'+esc(p.b||"")+'</p>'+detailsHTML(p)+promptsHTML(p,false)+tagsHTML(p)+'<span class="badge">'+CATS[p.cat].name+'</span></div>'+
      '<div class="acts"><button class="btn ghost" data-a="pass">Pass</button><button class="btn" data-a="like">Like back</button></div><p class="hint" style="text-align:center;margin:0 0 14px"><button type="button" class="lnk" data-r="1">Report</button></p></article>'}).join("")+'</div>';
  }

  /* Who viewed you section */
  html+='<hr style="border:0;border-top:1px solid var(--line);margin:36px 0 24px">';
  if(!vitems.length){
    html+='<div class="empty" style="padding:20px 10px"><h3>No profile views yet</h3><p>When members check out your card in Discover, they’ll show up here.</p></div>';
  }else if(vr.locked){
    html+='<h2 class="ask" style="margin-top:0">👀 '+vitems.length+' '+(vitems.length===1?"person viewed":"people viewed")+' your profile</h2><p class="sub" style="text-align:center;color:var(--muted)">Upgrade to Premium to see who checked you out.</p><div class="likes">'+
    vitems.slice(0,4).map(function(){return '<article class="pcard lcard"><div class="banner t1"><div class="slot pat lockslot" style="--h:200"></div></div><div class="pinfo"><h3>Secret admirer</h3><div class="c">Hidden until you go Premium</div></div></article>'}).join("")+
    '</div><div style="text-align:center;margin-top:18px"><button class="btn gold" id="uv">Unlock profile views</button></div>';
  }else{
    html+='<h2 class="ask" style="margin-top:0">👀 Who viewed your profile</h2><div class="likes">'+vitems.map(function(p,i){
      return '<article class="pcard vcard" data-i="'+i+'">'+banner(p.tpl,p.imgs,false,p.hue)+'<div class="pinfo"><h3>'+esc(p.n)+' <small>'+p.a+'</small>'+vb(p)+'</h3><div class="c">'+esc(p.c)+onlineHTML(p)+'</div><p>'+esc(p.b||"")+'</p>'+detailsHTML(p)+promptsHTML(p,false)+tagsHTML(p)+'</div>'+
      '<div class="acts">'+(p.likedBack?'<span class="badge">Liked ✓</span>':'<button class="btn" data-vlike="1">Like</button>')+'</div></article>'}).join("")+'</div>';
  }

  a.innerHTML=html;
  if($("#ul"))$("#ul").onclick=paywall;
  if($("#uv"))$("#uv").onclick=paywall;

  a.querySelectorAll(".lcard[data-i]").forEach(function(el){
    var p=items[+el.dataset.i];
    el.querySelector("[data-r]").onclick=function(){reportModal(p,function(){el.remove();S.likes=Math.max(0,S.likes-1);count();if(!a.querySelector(".lcard"))likes()})};
    el.querySelectorAll("[data-a]").forEach(function(b){b.onclick=async function(){
      var btns=el.querySelectorAll("button");btns.forEach(function(x){x.disabled=true});
      var r=await api("/api/like","POST",{pid:p.pid,cat:p.cat,like:b.dataset.a==="like"});
      if(r.status!==200){toast(r.error||"Something went wrong");btns.forEach(function(x){x.disabled=false});return}
      el.remove();S.likes=Math.max(0,S.likes-1);count();
      if(r.match){S.matches.push(p.pid);S.matchedAt[p.pid]=Date.now();S.chats[p.pid]=[];S.unread[p.pid]=0;S.people[p.pid]=p;toast("It’s a match with "+p.n+"!")}
      if(!a.querySelector(".lcard"))likes();
    }});
  });

  a.querySelectorAll(".vcard[data-i]").forEach(function(el){
    var p=vitems[+el.dataset.i],lb=el.querySelector("[data-vlike]");
    if(lb)lb.onclick=async function(){
      lb.disabled=true;
      var r=await api("/api/like","POST",{pid:p.pid,cat:p.cat,like:true});
      if(r.status!==200){toast(r.error||"Something went wrong");lb.disabled=false;return}
      lb.outerHTML='<span class="badge">Liked ✓</span>';
      if(r.match){S.matches.push(p.pid);S.matchedAt[p.pid]=Date.now();S.chats[p.pid]=[];S.unread[p.pid]=0;S.people[p.pid]=p;toast("It’s a match with "+p.n+"!")}
    };
  });
}
function lastActivity(id){
  var m=S.chats[id]||[];
  if(m.length){
    var last=m[m.length-1];
    if(last&&last.at)return last.at;
  }
  if(S.matchedAt&&S.matchedAt[id])return S.matchedAt[id];
  var idx=S.matches.indexOf(id);
  return idx>=0?(idx+1):0;
}
function matches(){
  var a=$("#app"),ids=S.matches.filter(find).sort(function(x,y){
    var ax=lastActivity(x),ay=lastActivity(y);
    if(ay!==ax)return ay-ax;
    return S.matches.indexOf(y)-S.matches.indexOf(x);
  });
  if(!ids.length){a.innerHTML='<div class="empty"><h2>No matches yet</h2><p>Like a few profiles. When someone likes you back they will show up here.</p><a class="btn" href="#discover" style="text-decoration:none;display:inline-block">Go to Discover</a></div>';return}
  var bar=S.premium?'<div class="prem ok">Premium active. Unlimited chat, profile views &amp; contact sharing.</div>':'<div class="prem"><span>Free plan: '+S.limit+' messages per chat, no contact sharing</span><button class="btn gold" id="gp">Go Premium</button></div>';
  var t=S.transfer;
  if(t&&t.status==="submitted")bar+='<div class="prem"><span>Your bank transfer ('+esc(t.code)+', '+esc((S.plans[t.plan]||{}).label||"")+') is waiting for confirmation</span></div>';
  if(!S.premium&&t&&t.status==="rejected")bar+='<div class="prem"><span>We couldn’t confirm your last transfer. You can try again.</span></div>';
  a.innerHTML=bar+'<p class="hint" style="text-align:center"><button type="button" class="lnk" id="gx">🚀 Boost · ⭐ Super Likes · Premium plans</button></p><div class="list">'+ids.map(function(id){var p=find(id),m=S.chats[id]||[],l=m.length?m[m.length-1].t:"Say hello to "+p.n,un=S.unread[id]||0;
    return '<a class="item" href="#chat/'+encodeURIComponent(id)+'">'+av(p)+'<div style="min-width:0;flex:1"><b>'+esc(p.n)+', '+p.a+'</b>'+vb(p)+onlineHTML(p)+'<div class="pv'+(un?' unr':'')+'">'+esc(l)+'</div></div>'+(un?'<span class="ub">'+un+'</span>':'')+'</a>'}).join("")+'</div>';
  var g=$("#gp");if(g)g.onclick=paywall;$("#gx").onclick=paywall;
}
var replyingTo = null;

function safeDateModal(p){
  var meName=(S.me&&S.me.n)||"Me";
  var o=modal('<h2>🛡️ Safe Date Check-In</h2><p>Going on a first meetup with <b>'+esc(p.n)+'</b>? Fill this in to share your plans with a trusted friend.</p>'+
    '<label class="f" for="sdVenue" style="text-align:left">Where are you meeting?</label><input type="text" id="sdVenue" maxlength="80" placeholder="e.g. Art Cafe, Victoria Island">'+
    '<label class="f" for="sdTime" style="text-align:left">Date &amp; time</label><input type="text" id="sdTime" maxlength="60" placeholder="e.g. Friday at 7:00 PM">'+
    '<label class="f" for="sdFriend" style="text-align:left">Friend’s name (optional)</label><input type="text" id="sdFriend" maxlength="40" placeholder="e.g. Tobi">'+
    '<div class="safedate-box" id="sdPreview"></div>'+
    '<button class="btn" id="sdShare" style="width:100%">Share with friend</button>'+
    '<button class="btn ghost" id="sdCopy" style="width:100%;margin-top:8px">Copy check-in note</button>'+
    '<button class="btn ghost" id="sdClose" style="width:100%;margin-top:8px">Close</button>');
  function buildNote(){
    var v=$("#sdVenue").value.trim()||"(Venue not entered yet)";
    var tm=$("#sdTime").value.trim()||"(Time not entered yet)";
    var fr=$("#sdFriend").value.trim();
    return "🛡️ NaijaMeet Safe Date Check-In\n"+
      (fr?"Hi "+fr+", ":"Hi, ")+meName+" here — letting you know I’m meeting someone from NaijaMeet.\n"+
      "• Match: "+p.n+", "+p.a+" ("+(p.c||"Nigeria")+(p.verified?" · Photo Verified":"")+")\n"+
      "• Place: "+v+"\n"+
      "• When: "+tm+"\n"+
      "I’ll check back in with you once I’m home safe!";
  }
  function refresh(){$("#sdPreview").textContent=buildNote()}
  refresh();
  ["#sdVenue","#sdTime","#sdFriend"].forEach(function(sel){$(sel).oninput=refresh});
  $("#sdClose").onclick=function(){o.remove()};
  $("#sdCopy").onclick=function(){
    var txt=buildNote();
    if(navigator.clipboard)navigator.clipboard.writeText(txt).then(function(){toast("Check-in note copied!")});
    else toast("Select and copy the note above");
  };
  $("#sdShare").onclick=function(){
    var txt=buildNote();
    if(navigator.share){
      navigator.share({title:"NaijaMeet Safe Date Check-In",text:txt}).catch(function(){});
    }else if(navigator.clipboard){
      navigator.clipboard.writeText(txt).then(function(){toast("Check-in note copied! Paste it to your friend.")});
    }
  };
}

function chat(pid){
  var p=find(pid),a=$("#app");
  if(!p||S.matches.indexOf(pid)<0){location.hash="#matches";return}
  S.chats[pid]=S.chats[pid]||[];
  replyingTo = null;
  a.innerHTML='<div class="chat"><div class="ch"><a href="#matches" class="back" aria-label="Back to matches">←</a>'+av(p,"width:40px;height:40px;font-size:18px")+'<div style="flex:1;min-width:0"><b>'+esc(p.n)+', '+p.a+'</b>'+vb(p)+'<div class="pv">'+esc(p.c)+' · '+CATS[p.cat].name+onlineHTML(p)+'</div></div><button type="button" class="lnk" id="bl">Block</button><button type="button" class="lnk" id="rpt">Report</button></div>'+
  '<div class="chat-tools"><button type="button" class="fbtn" id="aiSpot">📍 Suggest a date spot</button><button type="button" class="fbtn" id="safeDt">🛡️ Safe Date</button><span class="typing-ind" id="typInd" hidden>'+esc(p.n)+' is typing…</span></div>'+
  '<div class="msgs" id="ms" aria-live="polite"></div><div id="ft"></div></div>';
  $("#bl").onclick=async function(){
    if(!confirm("Block "+p.n+"? You won’t see each other again or be able to message."))return;
    var r=await api("/api/block","POST",{pid:pid});
    if(r.ok){S.matches=S.matches.filter(function(x){return x!==pid});delete S.matchedAt[pid];toast(p.n+" is blocked");location.hash="#matches"}else toast(r.error||"Couldn’t block");
  };
  var rt=$("#rpt");
  if(pid.indexOf("u_")!==0)rt.hidden=true;else rt.onclick=function(){reportModal({n:p.n,pid:pid},function(){S.matches=S.matches.filter(function(x){return x!==pid});delete S.matchedAt[pid];location.hash="#matches"})};
  $("#safeDt").onclick=function(){safeDateModal(p)};
  $("#aiSpot").onclick=async function(){
    var btn=this;btn.disabled=true;btn.textContent="Finding a spot…";
    var r=await api("/api/ai/datespot","POST",{pid:pid});
    btn.disabled=false;btn.textContent="📍 Suggest a date spot";
    if(r.suggestion&&$("#mi")){$("#mi").value=r.suggestion;$("#mi").focus()}
    else toast(r.error||"Couldn’t suggest a spot right now");
  };
  paint(pid);foot(pid);updateTypingUI(pid);
  if(pid.indexOf("u_")===0&&S.unread[pid]){S.unread[pid]=0;count();api("/api/read","POST",{pid:pid})}
}

function formatTime(ms){
  if(!ms)return "";
  var d=new Date(ms);
  var h=d.getHours(),m=d.getMinutes();
  return (h<10?"0"+h:h)+":"+(m<10?"0"+m:m);
}

function paint(pid){
  var m=S.chats[pid]||[],b=$("#ms"),p=find(pid);if(!b||!p)return;
  if(m.length){
    var meTotal=0,lastMeIdx=-1;
    m.forEach(function(x,i){if(x.f==="me"){meTotal++;lastMeIdx=i}});
    var seenCount=(S.theirRead&&S.theirRead[pid])||0;
    var isReal=pid.indexOf("u_")===0;
    b.innerHTML=m.map(function(x, idx){
      var timeStr = formatTime(x.at);
      var seenTag = "";
      if(isReal&&idx===lastMeIdx&&meTotal>0){
        seenTag = seenCount>=meTotal ? ' · <span class="msg-seen">✓✓ Seen</span>' : ' · <span>✓ Sent</span>';
      }
      var replyBox = x.replyTo ? '<div class="msg-reply-quote"><span>'+esc(x.replyTo)+'</span></div>' : '';
      var scamBox = x.f==="them"&&x.warn ? '<div class="msg-scam-warn">⚠️ Safety Shield: '+esc(x.warn)+'. Never send money, airtime, or bank details to someone you haven’t met in person.</div>' : '';
      return '<div class="m '+x.f+'" data-idx="'+idx+'" data-text="'+esc(x.t)+'">'+replyBox+'<div>'+esc(x.t)+'</div>'+scamBox+'<div class="msg-time">'+timeStr+seenTag+'</div></div>';
    }).join("");

    b.querySelectorAll(".m").forEach(function(el){
      el.onclick = function(){
        replyingTo = el.dataset.text;
        var bar = $("#replyBar");
        if(bar) {
          bar.hidden = false;
          bar.querySelector("span").textContent = "Replying to: " + replyingTo;
        }
        var inp = $("#mi");
        if(inp) inp.focus();
      };
    });
  }else{
    b.innerHTML='<div style="margin:auto;text-align:center;max-width:300px"><p class="pv" style="white-space:normal;margin-bottom:12px">You matched with '+esc(p.n)+'. Break the ice!</p>'+
      '<button type="button" class="btn ghost" id="aiOp">✨ Suggest a first message</button></div>';
    var op=$("#aiOp");
    if(op)op.onclick=async function(){
      op.disabled=true;op.textContent="Thinking…";
      var r=await api("/api/ai/opener","POST",{pid:pid});
      op.disabled=false;op.textContent="✨ Suggest a first message";
      if(r.suggestion&&$("#mi")){$("#mi").value=r.suggestion;$("#mi").focus()}
      else toast(r.error||"Couldn’t generate a suggestion");
    };
  }
  b.scrollTop=b.scrollHeight;
}

function foot(pid){
  var ft=$("#ft"),u=used(pid),p=find(pid);if(!ft||!p)return;
  if(!S.premium&&u>=S.limit){
    ft.innerHTML='<div class="lock"><p>You’ve used your '+S.limit+' free messages with '+esc(p.n)+'. Go Premium to keep talking and share contact details.</p><button class="btn gold" id="up">Unlock unlimited chat</button></div>';
    $("#up").onclick=paywall;return}
  var left=S.limit-u;
  ft.innerHTML='<p class="warn" id="wn" role="alert" hidden></p>'+
    '<div id="replyBar" style="padding:6px 12px;background:var(--bg);border-left:4px solid var(--g);font-size:13px;display:flex;justify-content:space-between;align-items:center;margin:0 12px 4px;border-radius:4px" '+(!replyingTo?'hidden':'')+'>'+
    '<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">Replying to: '+esc(replyingTo||'')+'</span>'+
    '<button type="button" id="cancelReply" style="background:none;border:0;cursor:pointer;font-weight:bold;font-size:14px;">&times;</button></div>'+
    '<form class="send" id="sf"><input type="text" id="mi" maxlength="300" autocomplete="off" aria-label="Message" placeholder="Write a message"><button class="btn">Send</button></form><p class="cnt">'+(S.premium?"Premium: unlimited messages and contact sharing":left+" free message"+(left===1?"":"s")+" left · Contact details and links need Premium")+'</p>';

  if($("#cancelReply")) {
    $("#cancelReply").onclick = function(){
      replyingTo = null;
      $("#replyBar").hidden = true;
    };
  }

  var lastTyp=0;
  $("#mi").oninput=function(){
    if(pid.indexOf("u_")!==0)return;
    var now=Date.now();
    if(now-lastTyp>2500){lastTyp=now;api("/api/typing","POST",{pid:pid,typing:true})}
  };
  $("#mi").focus();
  $("#sf").onsubmit=async function(e){
    e.preventDefault();
    var inp=$("#mi"),btn=this.querySelector("button"),v=inp.value.trim(),wn=$("#wn"),here="#chat/"+encodeURIComponent(pid);if(!v)return;
    wn.hidden=true;btn.disabled=true;btn.textContent="Sending…";
    if(pid.indexOf("u_")===0)api("/api/typing","POST",{pid:pid,typing:false});
    var r=await api("/api/chat/"+encodeURIComponent(pid),"POST",{text:v, replyTo: replyingTo});
    if(location.hash!==here)return;
    replyingTo = null;
    if(r.chat){
      var full=r.chat;
      if(r.sample){S.chats[pid]=full.slice(0,-1);paint(pid);foot(pid);setTimeout(function(){S.chats[pid]=full;if(location.hash===here)paint(pid)},1100)}
      else{S.chats[pid]=full;paint(pid);foot(pid)}
      return}
    btn.disabled=false;btn.textContent="Send";
    if(r.status===402){var me=await api("/api/me");if(me.user)apply(me.user);foot(pid);return paywall()}
    if(r.status===422){wn.innerHTML=esc("Message not sent: "+r.reason+". Sharing contact details is a Premium feature.")+' <button type="button" class="lnk" id="wu">Unlock with Premium</button>';wn.hidden=false;$("#wu").onclick=paywall;inp.focus();return}
    toast(r.error||"Message failed");
  };
}

function modal(html){
  var o=document.createElement("div");o.className="pop";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");
  o.innerHTML='<div class="box">'+html+'</div>';document.body.appendChild(o);return o;
}
function premiumPlans(){
  var pl=S.plans||{},keys=["once","monthly","boost","super"].filter(function(k){return pl[k]});
  var desc={once:"Unlimited chat, see who likes & viewed you, Incognito mode, and contact sharing. Yours for good.",monthly:"Unlimited chat, see who likes & viewed you, Incognito mode, and contact sharing for 30 days.",boost:"Your profile shows first in Discover for 30 minutes.",super:"Stand out: they’re told right away that you Super Liked them."};
  var pend=S.transfer&&S.transfer.status==="submitted"?'<p class="hint">You have a transfer waiting for confirmation ('+esc(S.transfer.code)+'). You can start another one.</p>':'';
  var o=modal('<h2>Premium &amp; extras</h2><p>Pay by bank transfer. We switch it on as soon as we confirm your payment.</p>'+pend+'<div class="plist">'+
    keys.map(function(k){return '<div class="pitem"><div><b>'+esc(pl[k].label)+'</b><p>'+desc[k]+'</p></div><button class="btn'+(k==="once"?" gold":"")+'" data-plan="'+k+'">₦'+pl[k].price.toLocaleString()+'</button></div>'}).join("")+
    '</div><button class="btn ghost" id="no" style="width:100%;margin-top:12px">Close</button>');
  o.querySelectorAll("[data-plan]").forEach(function(b){b.onclick=function(){o.remove();transfer(b.dataset.plan)}});
  $("#no").onclick=function(){o.remove()};
}
function paywall(){ premiumPlans(); }
async function transfer(plan){
  var r=await api("/api/transfer/start","POST",{plan:plan||'once'});
  if(!r.transfer)return toast(r.error||"Couldn’t start the transfer");
  var t=S.transfer=r.transfer,b=S.bank,proof=null;
  var o=modal('<h2>Pay by bank transfer</h2><p class="sub">'+esc((S.plans[t.plan]||{}).label||"")+'</p><p>Send exactly <b>₦'+t.amount.toLocaleString()+'</b> to:</p><div class="bank">'+
    '<div><span>Bank</span><b>'+esc(b.name)+'</b></div><div><span>Account number</span><b>'+esc(b.account)+'</b></div><div><span>Account name</span><b>'+esc(b.accountName)+'</b></div><div><span>Narration</span><b>'+esc(t.code)+'</b></div></div>'+
    '<p class="hint">Put the narration code in your transfer so we can match your payment.</p>'+
    '<label class="f" for="sn" style="text-align:left">Name on the account you sent from</label><input type="text" id="sn" maxlength="60" autocomplete="name">'+
    '<input type="file" id="pf" accept="image/*" hidden><button class="btn ghost" id="pb" style="width:100%;margin-top:10px">Add payment screenshot (optional)</button>'+
    '<p class="err" id="pe" role="alert"></p><button class="btn gold" id="sd" style="width:100%">I’ve sent the money</button><button class="btn ghost" id="no" style="width:100%;margin-top:10px">Close</button>');
  $("#no").onclick=function(){o.remove()};
  $("#pb").onclick=function(){$("#pf").click()};
  $("#pf").onchange=function(){var f=this.files[0];if(!f)return;resize(f,function(d){proof=d;$("#pb").textContent="Screenshot added ✓"})};
  $("#sd").onclick=async function(){
    var nm=$("#sn").value.trim();if(nm.length<2)return $("#pe").textContent="Enter the name on the account you sent from.";
    this.disabled=true;
    var x=await api("/api/transfer/submit","POST",{sender:nm,proof:proof});
    this.disabled=false;
    if(!x.transfer)return $("#pe").textContent=x.error||"Couldn’t send your notice";
    S.transfer=x.transfer;o.remove();toast("Thanks! We’ll confirm your payment shortly.");route();
  };
}
function count(){var c=$("#cnt"),l=$("#lcnt"),u=totalUnread();c.textContent=u;c.hidden=!u;l.textContent=S.likes;l.hidden=!S.likes}
async function route(){
  var h=location.hash.slice(1).split("/"),v=h[0];
  if(v==="invite"&&h[1]){
    sessionStorage.setItem("nm_ref",decodeURIComponent(h[1]).toUpperCase());
    if(!S.user){mode="signup";location.hash="#login";return}
    v="home";
  }
  if(["home","discover","likes","matches","profile","chat","login","logout","forgot","reset"].indexOf(v)<0)v="home";
  if(v==="logout"){await api("/api/logout","POST");resetState();location.hash="#home";return}
  if(v==="login"&&S.user){location.hash=S.me?"#discover":"#profile";return}
  if(["discover","likes","matches","profile","chat"].indexOf(v)>-1){
    if(!S.user){mode="login";location.hash="#login";return}
    if(!S.me&&v!=="profile"){toast("Create your profile first");location.hash="#profile";return}
    if(S.me&&!S.me.gender&&v!=="profile"){toast("Please choose whether you are male or female to continue");location.hash="#profile";return}
  }
  if(S.user&&S.emailVerified===false&&["discover","likes","matches","chat"].indexOf(v)>-1){verifyPage();return}
  var nv=v==="chat"?"matches":v;
  document.querySelectorAll("nav a").forEach(function(l){l.dataset.v===nv?l.setAttribute("aria-current","page"):l.removeAttribute("aria-current")});
  if(v!=="profile")D=null;
  if(v==="discover")S.queue=null;
  if(v==="matches"){var fr=await api("/api/me");if(fr.user)apply(fr.user)}
  count();
  if(v==="chat")chat(decodeURIComponent(h[1]||""));else({home:home,discover:discover,likes:likes,matches:matches,profile:profile,login:authPage,forgot:forgotPage,reset:function(){resetPage(decodeURIComponent(h[1]||""))}})[v]();
  window.scrollTo(0,0);
}
async function boot(){
  if("serviceWorker" in navigator)navigator.serviceWorker.register("/sw.js").catch(function(){});
  initFeedback();
  var r=await api("/api/me");if(r.user)apply(r.user);else authNav();
  var q=new URLSearchParams(location.search);
  if(q.has("paid")){toast(q.get("paid")==="1"?"Premium unlocked. Welcome!":"Payment wasn’t completed.");history.replaceState(null,"",location.pathname+location.hash)}
  if(q.has("verified")){toast(q.get("verified")==="1"?"Email confirmed. Welcome!":"That confirmation link has expired. Log in and ask for a new one.");history.replaceState(null,"",location.pathname+location.hash)}
  window.addEventListener("hashchange",route);route();
}
boot();