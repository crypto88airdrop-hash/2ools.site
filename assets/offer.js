// Make Offer delivery without FormSubmit (its domain stopped resolving).
// Builds a prefilled WhatsApp message + email draft from the form fields.
document.addEventListener('submit',function(e){
 var f=e.target;
 if(!f||!f.action||f.action.indexOf('formsubmit')===-1)return;
 e.preventDefault();
 var data=new FormData(f);var lines=[];
 data.forEach(function(v,k){if(v&&k.charAt(0)!=='_')lines.push(k+': '+v);});
 var subject=data.get('_subject')||'Domain offer via 2ools.site';
 var body=lines.join('\n');
 var wa='https://wa.me/962787459845?text='+encodeURIComponent(subject+'\n'+body);
 var mail='mailto:xraredomain@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
 var box=document.createElement('div');
 box.style.cssText='margin-top:12px;padding:14px;border:1px solid #f97316;border-radius:12px;background:rgba(249,115,22,.08);color:inherit;font-size:14px;line-height:1.6';
 box.innerHTML='<strong>Almost done — send your offer:</strong><br><a href="'+wa+'" target="_blank" rel="noopener" style="color:#f97316;font-weight:700">Send via WhatsApp</a> &nbsp;|&nbsp; <a href="'+mail+'" style="color:#f97316;font-weight:700">Send via Email</a>';
 f.appendChild(box);
 window.open(wa,'_blank');
});
