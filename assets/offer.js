// Make Offer delivery via Web3Forms (public access key) to owner's Gmail.
document.addEventListener('submit',function(e){
 var f=e.target;
 if(!f||!f.action||f.action.indexOf('formsubmit')===-1)return;
 e.preventDefault();
 var data=new FormData(f);
 var payload={access_key:'14a159ea-7f55-406c-813b-c74e316369dc',from_name:'2ools.site',subject:data.get('_subject')||'Domain offer via 2ools.site'};
 data.forEach(function(v,k){if(v&&k.charAt(0)!=='_')payload[k]=v;});
 var btn=f.querySelector('[type=submit]');if(btn)btn.disabled=true;
 fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(payload)})
 .then(function(r){return r.json();})
 .then(function(j){
  var box=document.createElement('div');
  box.style.cssText='margin-top:12px;padding:14px;border:1px solid #f97316;border-radius:12px;background:rgba(249,115,22,.08);font-size:14px;line-height:1.6';
  box.textContent=j&&j.success?'Offer sent successfully. Thank you!':'Sending failed. Please use WhatsApp or email below.';
  f.appendChild(box);if(btn)btn.disabled=false;
 })
 .catch(function(){if(btn)btn.disabled=false;alert('Sending failed. Please contact us via WhatsApp or email.');});
});
