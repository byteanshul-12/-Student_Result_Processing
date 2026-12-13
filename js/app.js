const KEY='gradeglow_students_v1';
const $=id=>document.getElementById(id);
const subjectFields=['maths','english','physics','chemistry','computer'];
const subjectNames=['Mathematics','English','Physics','Chemistry','Computer Science'];
let students=loadStudents(),toastTimer;

function loadStudents(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch{return []}}
function saveStudents(){localStorage.setItem(KEY,JSON.stringify(students))}
function calc(s){
  const marks=[s.maths,s.english,s.physics,s.chemistry,s.computer].map(Number);
  const total=marks.reduce((a,b)=>a+b,0),percentage=total/5;
  let grade=percentage>=90?'A+':percentage>=80?'A':percentage>=70?'B':percentage>=60?'C':percentage>=40?'D':'F';
  return {...s,total,percentage,grade,status:marks.some(m=>m<40)?'FAIL':'PASS'};
}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function initials(n){return n.trim().split(/\\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()}
function badge(status){return `<span class="status ${status==='PASS'?'pass':'fail'}">${status}</span>`}
function studentCell(s){return `<div class="student-name"><span class="student-initial">${esc(initials(s.name))}</span><b>${esc(s.name)}</b></div>`}
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2600)}
function animateCount(id,value){const el=$(id),start=performance.now(),duration=550;function tick(now){let p=Math.min((now-start)/duration,1);el.textContent=Math.round(value*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}
function render(){
  const data=students.map(calc),passed=data.filter(s=>s.status==='PASS').length,failed=data.length-passed,avg=data.length?data.reduce((a,s)=>a+s.percentage,0)/data.length:0,rate=data.length?Math.round(passed/data.length*100):0;
  animateCount('totalCount',data.length);animateCount('passCount',passed);animateCount('failCount',failed);animateCount('average',avg);
  $('passRate').textContent=rate+'%';$('legendPass').textContent=passed;$('legendFail').textContent=failed;
  $('donut').style.background=`conic-gradient(#27b99a 0 ${rate*3.6}deg,#f2a46f ${rate*3.6}deg 360deg)`;
  const recent=[...data].reverse().slice(0,5);
  $('recentBody').innerHTML=recent.length?recent.map(s=>`<tr><td>${studentCell(s)}</td><td>${esc(s.roll)}</td><td>${s.percentage.toFixed(1)}%</td><td class="grade">${s.grade}</td><td>${badge(s.status)}</td></tr>`).join(''):'<tr><td colspan="5" class="empty">No students yet. Add your first student!</td></tr>';
  renderStudents();renderResults();renderReports();
}
function renderStudents(){
  const q=($('searchBox')?.value||'').toLowerCase(),list=students.map(calc).filter(s=>s.name.toLowerCase().includes(q)||s.roll.toLowerCase().includes(q));
  $('recordCount').textContent=list.length+' records';
  $('studentsBody').innerHTML=list.length?list.map(s=>`<tr><td>${studentCell(s)}</td><td>${esc(s.roll)}</td><td>${esc(s.semester)}</td><td>${s.total}/500</td><td>${s.percentage.toFixed(1)}%</td><td class="grade">${s.grade}</td><td>${badge(s.status)}</td><td><button class="action-btn" data-edit="${s.id}">Edit</button><button class="action-btn delete" data-delete="${s.id}">Delete</button></td></tr>`).join(''):'<tr><td colspan="8" class="empty">No matching student records.</td></tr>';
}
function renderResults(){
  const data=students.map(calc);
  $('resultsBody').innerHTML=data.length?data.map(s=>`<tr><td>${studentCell(s)}</td><td>${s.maths}</td><td>${s.english}</td><td>${s.physics}</td><td>${s.chemistry}</td><td>${s.computer}</td><td class="grade">${s.grade}</td><td>${badge(s.status)}</td></tr>`).join(''):'<tr><td colspan="8" class="empty">No results available.</td></tr>';
}
function renderReports(){
  const q=($('reportSearch')?.value||'').toLowerCase(),list=students.map(calc).filter(s=>s.name.toLowerCase().includes(q)||s.roll.toLowerCase().includes(q));
  $('reportGrid').innerHTML=list.length?list.map(s=>`<div class="report-tile"><span class="student-initial">${esc(initials(s.name))}</span><h4>${esc(s.name)}</h4><p>${esc(s.roll)} · ${esc(s.semester)}</p><b class="grade">${s.percentage.toFixed(1)}% · ${s.grade}</b><p>${badge(s.status)}</p><button class="btn btn-primary" data-report="${s.id}">Open report →</button></div>`).join(''):'<p class="empty">No students found.</p>';
}
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active-page'));
  $(name+'Page').classList.add('active-page');
  document.querySelectorAll('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  $('pageName').textContent=name==='report'?'Report card':name[0].toUpperCase()+name.slice(1);
  $('sidebar').classList.remove('open');
  if(name==='students')renderStudents();if(name==='report')renderReports();
}
function openForm(s=null){
  $('studentForm').reset();$('editId').value=s?.id||'';
  $('modalTitle').textContent=s?'Edit student':'Add a student';
  $('saveBtn').textContent=s?'Update student →':'Save student →';
  if(s){$('name').value=s.name;$('roll').value=s.roll;$('semester').value=s.semester;subjectFields.forEach(f=>$(f).value=s[f])}
  $('studentModal').classList.remove('hidden');
}
function closeModals(){document.querySelectorAll('.modal-overlay').forEach(m=>m.classList.add('hidden'))}
function openReport(s){
  const c=calc(s),rows=subjectNames.map((n,i)=>`<tr><td>${n}</td><td>${[s.maths,s.english,s.physics,s.chemistry,s.computer][i]}</td><td>100</td></tr>`).join('');
  $('reportContent').innerHTML=`<div class="report-paper"><div class="report-school"><h3>STUDENT RESULT PROCESSING SYSTEM</h3><p>ACADEMIC REPORT CARD</p></div><div class="report-meta"><div><span>Student name:</span> <b>${esc(s.name)}</b></div><div><span>Student ID:</span> <b>${s.id}</b></div><div><span>Roll number:</span> <b>${esc(s.roll)}</b></div><div><span>Semester:</span> <b>${esc(s.semester)}</b></div></div><table><thead><tr><th>SUBJECT</th><th>MARKS</th><th>MAXIMUM</th></tr></thead><tbody>${rows}</tbody></table><div class="report-summary"><div class="summary"><small>TOTAL MARKS</small><b>${c.total}/500</b></div><div class="summary"><small>PERCENTAGE</small><b>${c.percentage.toFixed(1)}%</b></div><div class="summary"><small>GRADE</small><b>${c.grade}</b></div></div><p style="font-size:10px;margin-top:16px"><b>Result:</b> ${badge(c.status)}</p></div>`;
  $('reportModal').classList.remove('hidden');
}
document.addEventListener('click',e=>{
  const nav=e.target.closest('[data-page]');if(nav){showPage(nav.dataset.page);return}
  const go=e.target.closest('[data-go]');if(go){showPage(go.dataset.go);return}
  if(e.target.closest('[data-open-form]')){openForm();return}
  if(e.target.closest('[data-close]')){closeModals();return}
  const edit=e.target.closest('[data-edit]');if(edit){openForm(students.find(s=>s.id===Number(edit.dataset.edit)));return}
  const del=e.target.closest('[data-delete]');if(del){const s=students.find(s=>s.id===Number(del.dataset.delete));if(s&&confirm('Delete '+s.name+'?')){students=students.filter(x=>x.id!==s.id);saveStudents();render();toast('Student deleted successfully.')}return}
  const rep=e.target.closest('[data-report]');if(rep){const s=students.find(s=>s.id===Number(rep.dataset.report));if(s)openReport(s)}
});
$('studentForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('name').value.trim(),roll=$('roll').value.trim(),semester=$('semester').value.trim(),id=Number($('editId').value)||null;
  const marks=subjectFields.map(f=>Number($(f).value));
  if(!name||!roll||!semester){toast('Please fill in all student details.');return}
  if(marks.some(m=>!Number.isFinite(m)||m<0||m>100)){toast('Every subject mark must be between 0 and 100.');return}
  if(students.some(s=>s.roll.toLowerCase()===roll.toLowerCase()&&s.id!==id)){toast('This roll number already exists.');return}
  const record={id:id||Date.now(),name,roll,semester};subjectFields.forEach((f,i)=>record[f]=marks[i]);
  if(id){students=students.map(s=>s.id===id?record:s)}else{students.push(record)}
  saveStudents();closeModals();render();toast(id?'Student updated!':'Student added successfully!');
});
$('searchBox').addEventListener('input',renderStudents);$('reportSearch').addEventListener('input',renderReports);
$('menuToggle').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
$('themeBtn').addEventListener('click',()=>{document.body.classList.toggle('dark');localStorage.setItem('gradeglow_dark',document.body.classList.contains('dark')?'1':'0')});
if(localStorage.getItem('gradeglow_dark')==='1')document.body.classList.add('dark');
$('printBtn').addEventListener('click',()=>window.print());
$('today').textContent=new Intl.DateTimeFormat('en-IN',{weekday:'short',day:'numeric',month:'short'}).format(new Date());
$('datePill').textContent=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'long',year:'numeric'}).format(new Date());
render();
