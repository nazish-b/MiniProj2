const data = {
 sponsors: [
  {id:1,name:"Green Horizons Foundation",email:"hello@greenhorizons.example",relation:"Iberian lynx",detail:"Organization",status:"Active",notes:"Supports habitat education."},
  {id:2,name:"Marta Silva",email:"marta@example.org",relation:"European hedgehog",detail:"Individual",status:"Active",notes:"Community supporter."},
  {id:3,name:"Wildlife Learning Group",email:"info@wildlearn.example",relation:"Red fox",detail:"Organization",status:"Pending review",notes:"Awaiting verification."}
 ],
 experts: [
  {id:1,name:"Dr. Elena García",email:"elena.garcia@example.org",relation:"Iberian lynx · Felidae",detail:"Conservation biologist",status:"Active",notes:"Research focus: habitat conservation."},
  {id:2,name:"Prof. Daniel Costa",email:"daniel.costa@example.org",relation:"European hedgehog · Erinaceidae",detail:"Wildlife ecologist",status:"Active",notes:"Research focus: urban ecology."},
  {id:3,name:"Dr. Amira Khan",email:"amira.khan@example.org",relation:"Amphibians",detail:"Zoologist",status:"Pending review",notes:"Credentials awaiting review."}
 ],
 animals:[], users:[], quizzes:[], questions:[]
};
let current = "sponsors";
const $ = id => document.getElementById(id);
const titles = {dashboard:"Dashboard",animals:"Animals",users:"Users",quizzes:"Quizzes",questions:"Questions",sponsors:"Sponsors",experts:"Scientific experts"};
const descriptions = {sponsors:"Manage people and organizations supporting Animalec species.",experts:"Manage scientific specialists and their areas of expertise."};
const relationNames = {sponsors:"Associated animal",experts:"Species / family of expertise"};
const detailNames = {sponsors:"Sponsor type",experts:"Professional role"};
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function render(){
 const list=data[current]||[];
 $("pageTitle").textContent=titles[current]||current;
 $("pageDescription").textContent=descriptions[current]||"This existing Animalec section is represented as a navigation placeholder in this extension prototype.";
 $("addBtn").style.display=["sponsors","experts"].includes(current)?"inline-block":"none";
 $("addBtn").textContent="＋ Add "+(current==="experts"?"expert":"sponsor");
 $("listTitle").textContent=(titles[current]||"Records")+" directory";
 $("totalCount").textContent=list.length;
 $("activeCount").textContent=list.filter(x=>x.status==="Active").length;
 $("reviewCount").textContent=list.filter(x=>x.status==="Pending review").length;
 $("helpText").textContent=current==="experts"?"Expert records document professional roles and areas of scientific knowledge. Verify qualifications before publishing an expert profile.": "Sponsor records connect supporters with the animals they help protect. Only collect contact details required for administration, and restrict access to authorized staff.";
 $("relationLabel").firstChild.textContent=relationNames[current]||"Related information";
 $("detailLabel").firstChild.textContent=detailNames[current]||"Category";
 const q=$("searchInput").value.toLowerCase();
 const filtered=list.filter(x=>Object.values(x).join(" ").toLowerCase().includes(q));
 $("recordRows").innerHTML=filtered.map(x=>`<tr><td><strong>${escapeHtml(x.name)}</strong><span class="subtext">${escapeHtml(x.email)}</span></td><td>${escapeHtml(x.relation)}</td><td>${escapeHtml(x.detail)}</td><td><span class="status ${x.status==="Pending review"?"pending":x.status==="Inactive"?"inactive":""}">${escapeHtml(x.status)}</span></td><td><div class="row-actions"><button class="text-button" data-edit="${x.id}">Edit</button><button class="text-button delete" data-delete="${x.id}">Delete</button></div></td></tr>`).join("")||'<tr><td colspan="5">No matching records.</td></tr>';
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.querySelectorAll("[data-view]").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();current=a.dataset.view;document.querySelectorAll("[data-view]").forEach(n=>n.classList.toggle("active",n===a));$("searchInput").value="";render()}));
$("searchInput").addEventListener("input",render);
function openForm(record=null){
 $("recordForm").reset();$("recordId").value=record?.id||"";
 $("dialogTitle").textContent=(record?"Edit ":"Add ")+(current==="experts"?"expert":"sponsor");
 $("nameField").value=record?.name||"";$("emailField").value=record?.email||"";
 $("relationField").value=record?.relation||"";$("detailField").value=record?.detail||"";
 $("statusField").value=record?.status||"Active";$("notesField").value=record?.notes||"";
 $("recordDialog").showModal();
}
$("addBtn").addEventListener("click",()=>openForm());
$("recordRows").addEventListener("click",e=>{
 const edit=e.target.closest("[data-edit]"), del=e.target.closest("[data-delete]");
 if(edit){const item=data[current].find(x=>x.id===Number(edit.dataset.edit));openForm(item)}
 if(del){const id=Number(del.dataset.delete);if(confirm("Delete this sample record?")){data[current]=data[current].filter(x=>x.id!==id);render();toast("Record deleted from prototype data.")}}
});
$("recordForm").addEventListener("submit",e=>{
 if(e.submitter?.value==="cancel")return;
 e.preventDefault();
 const id=Number($("recordId").value);
 const item={id:id||Date.now(),name:$("nameField").value.trim(),email:$("emailField").value.trim(),relation:$("relationField").value.trim(),detail:$("detailField").value.trim(),status:$("statusField").value,notes:$("notesField").value.trim()};
 if(id){data[current]=data[current].map(x=>x.id===id?item:x)}else{data[current].unshift(item)}
 $("recordDialog").close();render();toast(id?"Record updated.":"Record added.");
});
$("saveBtn").addEventListener("click",e=>{if(!$("recordForm").reportValidity())e.preventDefault()});
$("logoutBtn").addEventListener("click",()=>toast("Demo only: connect authentication in a production system."));
render();
