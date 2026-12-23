const KEY='kanadi_demo_applications';
function openModal(id){document.getElementById(id).classList.add('show')}
function closeModal(id){document.getElementById(id).classList.remove('show')}
function getApps(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){return []}}
document.getElementById('studentForm').addEventListener('submit',e=>{
 e.preventDefault();const data=Object.fromEntries(new FormData(e.target).entries());data.id='KAN-'+Date.now();data.status='Pending review';data.submittedAt=new Date().toLocaleString();
 const apps=getApps();apps.push(data);localStorage.setItem(KEY,JSON.stringify(apps));
 document.getElementById('registerMessage').innerHTML='<div class="notice success">Application saved in this browser demo. Reference: <b>'+data.id+'</b>. This is not yet submitted to the school server.</div>';e.target.reset();
});
document.getElementById('loginForm').addEventListener('submit',e=>{
 e.preventDefault();const d=Object.fromEntries(new FormData(e.target).entries());
 if(d.username==='admin'&&d.password==='demo123'){closeModal('loginModal');openModal('adminModal');showAdmin('applications')}
 else document.getElementById('loginMessage').innerHTML='<div class="notice">Demo currently supports the administrator preview only.</div>';
});
function showAdmin(section){
 const el=document.getElementById('adminContent');
 if(section==='applications'){const apps=getApps();el.innerHTML='<h3>Student Applications ('+apps.length+')</h3>'+(apps.length?'<div style="overflow:auto"><table><thead><tr><th>Reference</th><th>Student</th><th>Class</th><th>Guardian</th><th>Status</th></tr></thead><tbody>'+apps.map(a=>'<tr><td>'+a.id+'</td><td>'+escapeHtml(a.name)+'</td><td>'+escapeHtml(a.level)+'</td><td>'+escapeHtml(a.guardian)+'</td><td>'+a.status+'</td></tr>').join('')+'</tbody></table></div>':'<p>No applications submitted in this browser yet.</p>')}
 if(section==='content')el.innerHTML='<h3>Website Content Management</h3><p>In the live system, authorised administrators will edit homepage text, school news, gallery photos, subjects, A-Level combinations, hostel information and farm updates here.</p><div class="notice">Next development step: connect these editable fields to the PHP/MySQL database.</div>';
 if(section==='payments')el.innerHTML='<h3>Food Payments</h3><p>Payment records, balances, receipts and reconciliation will be managed here after a secure payment provider is connected.</p><div class="notice">No real payments are accepted by this prototype.</div>';
 if(section==='settings')el.innerHTML='<h3>School Settings</h3><p>Update official contact details, school logo, location, admission settings and user permissions in the production system.</p>';
}
function escapeHtml(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
