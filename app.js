const ageScreen=document.getElementById("age-screen");
const enterButton=document.getElementById("enter-button");
const leaveButton=document.getElementById("leave-button");
try{if(sessionStorage.getItem("velvet_age_confirmed")==="yes")ageScreen.hidden=true;}catch(error){}
enterButton.addEventListener("click",()=>{try{sessionStorage.setItem("velvet_age_confirmed","yes");}catch(error){}ageScreen.hidden=true;});
leaveButton.addEventListener("click",()=>{document.body.innerHTML='<main style="min-height:100vh;display:grid;place-content:center;text-align:center;padding:24px;background:#171316;color:#eee8df;font-family:Arial,sans-serif"><h1 style="font-family:Georgia,serif">Acesso terminado.</h1><p>Obrigado pela visita.</p></main>';});
document.getElementById("year").textContent=new Date().getFullYear();
const filters=[...document.querySelectorAll(".filter")];
const cards=[...document.querySelectorAll(".collection-card")];
const search=document.getElementById("collection-search");
const empty=document.getElementById("empty-state");
let activeFilter="all";
function updateCollections(){const term=search.value.trim().toLocaleLowerCase("pt");let visible=0;cards.forEach(card=>{const category=card.dataset.category;const words=card.dataset.search.toLocaleLowerCase("pt");const show=(activeFilter==="all"||category===activeFilter)&&(!term||words.includes(term));card.hidden=!show;if(show)visible++;});empty.hidden=visible!==0;}
filters.forEach(button=>button.addEventListener("click",()=>{activeFilter=button.dataset.filter;filters.forEach(item=>{const selected=item===button;item.classList.toggle("active",selected);item.setAttribute("aria-pressed",String(selected));});updateCollections();}));
search.addEventListener("input",updateCollections);
