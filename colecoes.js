document.getElementById("year").textContent=new Date().getFullYear();
const cards=[...document.querySelectorAll(".archive-card")];
const filters=[...document.querySelectorAll(".archive-filter")];
const search=document.getElementById("archive-search");
const empty=document.getElementById("archive-empty");
let selected="all";
function filterCards(){const q=search.value.trim().toLocaleLowerCase("pt");let count=0;cards.forEach(card=>{const visible=(selected==="all"||card.dataset.kind===selected)&&(!q||card.dataset.terms.includes(q)||card.querySelector("h2").textContent.toLocaleLowerCase("pt").includes(q));card.hidden=!visible;if(visible)count++;});empty.hidden=count!==0;}
filters.forEach(button=>button.addEventListener("click",()=>{selected=button.dataset.filter;filters.forEach(item=>{const active=item===button;item.classList.toggle("is-active",active);item.setAttribute("aria-pressed",String(active));});filterCards();}));
search.addEventListener("input",filterCards);
const details={
 "forma-luz":{kicker:"SÉRIE 01 · EDITORIAL",title:"Forma & Luz",description:"Uma série editorial sobre contraste, textura e construção de imagem. A seleção fotográfica será publicada depois de verificados os direitos de utilização e o consentimento de todas as pessoas representadas."},
 "presenca":{kicker:"SÉRIE 02 · RETRATOS",title:"Presença",description:"Retratos tratados com dignidade e intenção, valorizando identidade e expressão. Só serão aceitas imagens de adultos com autorização documentada para publicação."},
 "materia":{kicker:"SÉRIE 03 · ARTE VISUAL",title:"Matéria",description:"Uma exploração de formas, superfícies e linguagem abstrata. A coleção permanece em preparação enquanto a curadoria visual é organizada."}
};
const dialog=document.getElementById("detail-dialog");
const closeButtons=[...dialog.querySelectorAll("[data-close]")];
let lastTrigger=null;
document.querySelectorAll("[data-detail]").forEach(button=>button.addEventListener("click",()=>{const item=details[button.dataset.detail];if(!item)return;lastTrigger=button;document.getElementById("detail-kicker").textContent=item.kicker;document.getElementById("detail-title").textContent=item.title;document.getElementById("detail-description").textContent=item.description;dialog.hidden=false;document.body.style.overflow="hidden";dialog.querySelector(".detail-close").focus();}));
function closeDialog(){dialog.hidden=true;document.body.style.overflow="";if(lastTrigger)lastTrigger.focus();}
closeButtons.forEach(button=>button.addEventListener("click",closeDialog));
document.addEventListener("keydown",event=>{if(event.key==="Escape"&&!dialog.hidden)closeDialog();});
