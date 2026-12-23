'use strict';
const weeks=[
{title:'Observation & planning',summary:'Begin by familiarising yourself with Vedayapalem, Nellore. Map common water sources, inspect storage practices, discuss supply issues with households and prepare a questionnaire for the next stage. Record actual observations rather than assuming the water is unsafe.',rows:[
['Introduce the project to residents and explain its purpose.','Practice communicating project objectives.'],
['Identify public taps, borewells and shared storage facilities.','Understand the local water supply system.'],
['Inspect hygiene around tanks, taps and drainage.','Identify environmental contamination risks.'],
['Discuss availability and supply schedules with residents.','Build listening and interviewing skills.'],
['Record observations on clarity and odour, summarise them and review the notes with the faculty guide.','Understand the limitations of visual assessment and practise systematic reporting.']]},
{title:'Household survey',summary:'Collect information on household sources, treatment, storage and awareness of waterborne illness. Organise responses and identify topics for community education. Replace the reference survey data with verified results from Vedayapalem, Nellore.',reference:'Example reference figures only: 24 households; 62% using untreated borewell water; 38% using filtered or boiled water; about 70% aware of waterborne disease. These are not verified local statistics.',rows:[
['Prepare a questionnaire about water sources and treatment.','Develop survey design skills.'],
['Start household interviews.','Improve respectful interpersonal communication.'],
['Continue collecting responses from additional households.','Understand differences in everyday water use.'],
['Complete the targeted survey sample and check missing answers.','Develop consistent data collection methods.'],
['Group and analyse responses, then share preliminary findings with the guide and community.','Practise interpreting information and communicating findings clearly.']]},
{title:'Awareness programs',summary:'Use verified survey observations to plan education sessions, simple leaflets and posters. Share guidance on treatment and safe storage, and introduce the awareness website as a resource for residents.',rows:[
['Create leaflets and posters about drinking-water safety.','Design clear and accessible awareness materials.'],
['Discuss safe treatment techniques with community members.','Practise presenting health information.'],
['Explain the relationship between unsafe water and illness.','Understand water safety and community health.'],
['Share educational leaflets with interested households.','Build community engagement skills.'],
['Request feedback on water habits, document the sessions and prepare a weekly review.','Learn to capture responses and summarise activities.']]},
{title:'Follow-up & health interaction',summary:'Follow up with participating households to evaluate whether awareness activities have changed practices. Speak with local health personnel where possible, review water-storage hygiene and discuss municipal supply challenges.',rows:[
['Revisit participating households to review any changes.','Assess behaviour using observations, not assumptions.'],
['Review cleanliness around shared water storage points.','Understand the role of regular maintenance.'],
['Consult a local health worker about waterborne illnesses.','Connect hygiene education to health services.'],
['Ask residents about service and supply experiences.','Strengthen structured interviewing.'],
['Record concerns and improvement ideas, then summarise verified findings in the weekly report.','Practise documentation and evaluation.']]},
{title:'Technical plant visit',summary:'Where permission is available, arrange a visit to a water treatment facility in Nellore. Study the stages of municipal treatment, quality testing and water distribution. Document only the processes and tests actually observed.',rows:[
['Arrange or conduct an authorised visit to a water treatment facility.','Explore municipal water treatment processes.'],
['Learn about quality checks for pH, turbidity and microorganisms.','Understand why laboratory testing matters.'],
['Discuss supply, distribution and maintenance with authorised staff.','Understand how water reaches homes.'],
['Prepare technical notes and diagrams of observed processes.','Improve technical documentation skills.'],
['Review community water points, organise verified visit findings and seek clarification where needed.','Connect treatment and consumer supply observations with technical learning.']]},
{title:'Data analysis & report preparation',summary:'Review field observations, survey responses, awareness records and follow-up findings. Analyse verified results, prepare charts and begin drafting the project report.',rows:[
['Review the weekly logs and survey responses.','Strengthen analysis and summarisation.'],
['Discuss findings and limitations with the faculty guide.','Learn to validate project claims.'],
['Create charts from confirmed data.','Practise accurate data visualisation.'],
['Identify evidence-based recommendations from the survey and observations.','Develop practical recommendations.'],
['Prepare the initial report draft and organise supporting evidence.','Improve technical writing.']]},
{title:'Community feedback & documentation',summary:'Review the draft findings, collect any remaining community feedback and organise supporting records. Confirm that the evidence, photographs and recommendations accurately reflect the project activities.',rows:[
['Check the completeness of household survey and field records.','Develop evidence review skills.'],
['Seek feedback from interested residents about the awareness resources.','Practise community consultation.'],
['Review and refine recommendations with the faculty guide.','Connect feedback to practical actions.'],
['Organise the activity logs, photographs and relevant references.','Improve project documentation skills.'],
['Revise the draft report using verified feedback and evidence.','Strengthen critical review and report writing.']]},
{title:'Final review & presentation',summary:'Complete the project report, review the final documentation and prepare a clear presentation of verified outcomes, limitations and recommendations. Check the work with the faculty guide before submission.',rows:[
['Review the complete report and the weekly activity logs.','Develop quality assurance skills.'],
['Check the dates, survey figures, charts and references for accuracy.','Practise verifying project evidence.'],
['Prepare a presentation of verified findings and recommendations.','Build presentation and summarisation skills.'],
['Discuss the final report and presentation with the faculty guide.','Learn to incorporate constructive feedback.'],
['Finalise the report and record the next steps for community awareness.','Complete the project review cycle.']]}
];
// Permanent project photos supplied by the owner, grouped by week.
const publishedPhotos={
  0:[
    {src:'week-1-team.webp',name:'Project team outside a water facility',date:'19 October 2026'},
    {src:'week-1-filtration-equipment.webp',name:'Water filtration equipment',date:'19 October 2026'}
  ],
  1:[
    {src:'week-2-household-interview.webp',name:'Household interview and survey notes',date:'21 November 2026'},
    {src:'week-2-resident-questionnaire.webp',name:'Questionnaire discussion with a resident',date:null}
  ],
  2:[
    {src:'week-3-resident-discussion.webp',name:'Discussion with a resident',date:'21 November 2026'},
    {src:'week-3-household-notes.webp',name:'Recording notes during a household visit',date:null}
  ],
  3:[
    {src:'week-4-project-group.webp',name:'Project group photograph',date:null},
    {src:'week-4-water-storage-dispenser.webp',name:'Water storage tank and dispensing equipment',date:'19 October 2026'}
  ],
  4:[
    {src:'week-5-water-delivery.webp',name:'Water tanker delivery vehicle',date:'21 November 2026'},
    {src:'week-5-water-delivery-interview.webp',name:'Discussion near a water delivery vehicle',date:'21 November 2026'}
  ]
};
const MAX_PHOTOS_PER_WEEK=2;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
let activeWeek=0, renderId=0, photoURLs=[], fullURL=null;
const projectStart=new Date('2026-06-01T00:00:00Z');
const weekdayNames=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
function weekDate(week,day){const d=new Date(projectStart);d.setUTCDate(d.getUTCDate()+week*7+day);return d;}
function formatDate(d){return String(d.getUTCDate()).padStart(2,'0')+'-'+String(d.getUTCMonth()+1).padStart(2,'0')+'-'+d.getUTCFullYear();}
function dateFor(week,day){const d=weekDate(week,day);return weekdayNames[d.getUTCDay()]+', '+formatDate(d);}
function weekDuration(week){return formatDate(weekDate(week,0))+' to '+formatDate(weekDate(week,6));}
const nav=$('#nav'), menu=$('.menu-toggle'), panel=$('#week-panel'), tabs=$('#week-tabs');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
function route(){
 let hash=location.hash||'#home',report=hash.startsWith('#reports');
 $('#main-site').hidden=report;$('#reports-view').hidden=!report;
 if(report){const match=hash.match(/^#reports(?:-week-([1-8]))?$/); const idx=match?.[1]?Number(match[1])-1:0;renderWeek(idx);window.scrollTo({top:0,behavior:'instant'});}
 else if(hash==='#home'){window.scrollTo({top:0,behavior:'instant'});}
 else{const target=document.getElementById(hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'auto'}));}
 $$('#nav a').forEach(a=>a.classList.toggle('active',!report&&a.getAttribute('href')===hash));
}
window.addEventListener('hashchange',route);
for(let i=0;i<weeks.length;i++){
 const button=document.createElement('button');button.type='button';button.textContent='Week '+(i+1);button.role='tab';button.id='tab-'+i;button.setAttribute('aria-controls','week-panel');
 button.addEventListener('click',()=>{if(activeWeek===i){renderWeek(i);return;} history.replaceState(null,'','#reports-week-'+(i+1));renderWeek(i);});
 button.addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;e.preventDefault();let next=e.key==='Home'?0:e.key==='End'?weeks.length-1:(i+(e.key==='ArrowRight'?1:weeks.length-1))%weeks.length;tabs.children[next].focus();tabs.children[next].click()})
 tabs.append(button)
}
function renderWeek(index){
 activeWeek=index;const week=weeks[index], id=++renderId;
 photoURLs.forEach(URL.revokeObjectURL);photoURLs=[];
 [...tabs.children].forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;});
 panel.setAttribute('aria-labelledby','tab-'+index);
 panel.innerHTML='<h2>'+week.title+' (Week '+(index+1)+')</h2><p class="subtle">Week dates: '+weekDuration(index)+' · Activities: Monday to Friday</p><h3>Weekly report summary</h3><p>'+week.summary+'</p>'+(week.reference?'<p class="draft-note">'+week.reference+'</p>':'')+'<h3>Activity log details</h3><div class="table-wrap"><table class="activity-table"><thead><tr><th scope="col">Day &amp; date</th><th scope="col">Daily activity plan</th><th scope="col">Learning objective</th></tr></thead><tbody>'+week.rows.map((r,i)=>'<tr><td>'+dateFor(index,i)+'</td><td>'+r[0]+'</td><td>'+r[1]+'</td></tr>').join('')+'</tbody></table></div><div class="photo-heading"><h3>Project photos</h3><button class="button outline" type="button" id="add-photos">Add photos</button></div><p class="photo-help">'+(publishedPhotos[index]?.length?'Supporting photos supplied for this week. Where visible, the original capture dates are outside the scheduled project period. Select a photo to view it at full size. Each week contains at most two photos.':'Add up to two photos for this week; they are stored on this browser and can be viewed at full size.')+'</p><div class="photo-grid" id="photo-grid"></div><input type="file" accept="image/*" multiple class="photo-picker" id="photo-picker" aria-label="Choose project photos"><p class="photo-status" id="photo-status" role="status"></p>';
 const picker=$('#photo-picker');
 $('#add-photos').addEventListener('click',()=>picker.click());
 picker.addEventListener('change',async()=>{
  const files=[...picker.files];picker.value='';if(!files.length)return;
  const status=$('#photo-status'), addButton=$('#add-photos');addButton.disabled=true;
  try{
    const local=await getPhotos(index);
    let remaining=Math.max(0,MAX_PHOTOS_PER_WEEK-(publishedPhotos[index]?.length||0)-local.length),count=0;
    for(const file of files){
      if(!remaining)break;
      if(!file.type.startsWith('image/')||file.size>15*1024*1024)continue;
      await addPhoto(index,file);count++;remaining--;
    }
    if(renderId===id){
      await renderPhotos(index,id);
      status.textContent=count?count+' photo'+(count===1?'':'s')+' added to this week. Maximum two photos per week.':remaining?'No supported photos were added. Choose an image smaller than 15 MB.':'This week already contains two photos.';
    }
  }catch(err){if(renderId===id){status.textContent='The photos could not be saved in this browser. Please try again.';await renderPhotos(index,id);}}
 });
 renderPhotos(index,id);
}
const dbPromise=new Promise((resolve,reject)=>{let request;try{request=indexedDB.open('safewater-vedhyapallem',1)}catch(e){reject(e);return}request.onupgradeneeded=()=>{const db=request.result;const store=db.createObjectStore('photos',{keyPath:'id',autoIncrement:true});store.createIndex('week','week');};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);});
dbPromise.catch(()=>{});
async function getPhotos(week){const db=await dbPromise;return new Promise((res,rej)=>{const request=db.transaction('photos').objectStore('photos').index('week').getAll(week);request.onsuccess=()=>res(request.result);request.onerror=()=>rej(request.error);})}
async function addPhoto(week,file){const db=await dbPromise;return new Promise((res,rej)=>{const tx=db.transaction('photos','readwrite');tx.objectStore('photos').add({week,blob:file,name:file.name,created:Date.now()});tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error);})}
async function deletePhoto(id){const db=await dbPromise;return new Promise((res,rej)=>{const tx=db.transaction('photos','readwrite');tx.objectStore('photos').delete(id);tx.oncomplete=res;tx.onerror=()=>rej(tx.error);})}
async function renderPhotos(week,id){
 let photos=[];try{photos=await getPhotos(week)}catch(e){if(renderId===id)$('#photo-status').textContent='Browser storage is unavailable.'}
 if(id!==renderId)return;
 const grid=$('#photo-grid');grid.replaceChildren();photoURLs.forEach(URL.revokeObjectURL);photoURLs=[];
 const published=(publishedPhotos[week]||[]).slice(0,MAX_PHOTOS_PER_WEEK);
 const visibleLocal=photos.slice(0,Math.max(0,MAX_PHOTOS_PER_WEEK-published.length));
 $('#add-photos').disabled=published.length+visibleLocal.length>=MAX_PHOTOS_PER_WEEK;
 for(const photo of published){
  const figure=document.createElement('figure');figure.className='published-photo';
  const button=document.createElement('button');button.type='button';button.className='published-photo-button';button.setAttribute('aria-label','View '+photo.name);
  const image=document.createElement('img');image.src=photo.src;image.alt=photo.name;image.loading='lazy';
  const caption=document.createElement('figcaption');const title=document.createElement('strong');title.textContent=photo.name;const date=document.createElement('span');date.textContent=photo.date?'Captured '+photo.date:'Capture date not shown';caption.append(title,date);
  button.append(image);button.addEventListener('click',()=>{if(fullURL){URL.revokeObjectURL(fullURL);fullURL=null}$('#full-photo').src=photo.src;$('#full-photo').alt=photo.name;$('#photo-title').textContent=photo.name+' — '+(photo.date?'captured '+photo.date:'capture date not shown');$('#photo-dialog').showModal();});
  figure.append(button,caption);grid.append(figure);
 }

 for(const photo of visibleLocal){
  const url=URL.createObjectURL(photo.blob);photoURLs.push(url);
  const card=document.createElement('div');card.className='photo-slot filled';
  const image=document.createElement('img');image.src=url;image.alt=photo.name;image.tabIndex=0;image.setAttribute('role','button');image.setAttribute('aria-label','View '+photo.name);
  const show=()=>{if(fullURL)URL.revokeObjectURL(fullURL);fullURL=URL.createObjectURL(photo.blob);$('#full-photo').src=fullURL;$('#photo-title').textContent=photo.name;$('#photo-dialog').showModal();};
  image.addEventListener('click',show);image.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show();}});
  const remove=document.createElement('button');remove.type='button';remove.className='remove-photo';remove.textContent='Remove';remove.setAttribute('aria-label','Remove '+photo.name);
  remove.addEventListener('click',async()=>{try{await deletePhoto(photo.id);await renderPhotos(week,id);if(renderId===id)$('#photo-status').textContent='Photo removed.';}catch(e){$('#photo-status').textContent='Unable to remove the photo.';}});
  card.append(image,remove);grid.append(card);
 }
 const slots=Math.max(0,MAX_PHOTOS_PER_WEEK-visibleLocal.length-published.length);
 for(let i=0;i<slots;i++){
  const card=document.createElement('div');card.className='photo-slot';const button=document.createElement('button');button.type='button';button.className='photo-label';button.innerHTML='<span class="plus" aria-hidden="true">+</span><p>Add project photo</p>';button.setAttribute('aria-label','Add project photo '+(visibleLocal.length+published.length+i+1));button.addEventListener('click',()=>$('#photo-picker').click());card.append(button);grid.append(card);
 }
}
const dialog=$('#photo-dialog');$('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>{if(fullURL){URL.revokeObjectURL(fullURL);fullURL=null}$('#full-photo').removeAttribute('src')});
$('#feedback-form').addEventListener('submit',e=>{
 e.preventDefault();const form=e.currentTarget, data=new FormData(form), message=String(data.get('message')).trim(),status=$('#feedback-status');
 if(!message){status.textContent='Please enter your details or suggestion.';return}
 try{const items=JSON.parse(localStorage.getItem('safewater-feedback')||'[]');items.push({name:String(data.get('name')).trim(),topic:data.get('topic'),message,created:new Date().toISOString()});localStorage.setItem('safewater-feedback',JSON.stringify(items));form.reset();status.textContent='Thank you. Your feedback has been saved on this device.'}
 catch(error){status.textContent='Feedback could not be saved on this device. Please try again.';}
});
route();
