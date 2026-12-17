(()=>{
 const toggle=document.querySelector('.mobile-nav-toggle');
 const menu=document.querySelector('.mobile-menu');
 if(toggle&&menu){toggle.addEventListener('click',()=>{const open=menu.hasAttribute('hidden');if(open){menu.removeAttribute('hidden');toggle.textContent='×'}else{menu.setAttribute('hidden','');toggle.textContent='☰'}toggle.setAttribute('aria-expanded',String(open))});}
 const form=document.querySelector('#inquiry-form');
 if(!form)return;
 const p=new URLSearchParams(location.search).get('product');
 const select=document.querySelector('#product');
 if(p&&[...select.options].some(o=>o.value===p))select.value=p;
 let prepared='';
 form.addEventListener('submit',ev=>{
  ev.preventDefault();const data=new FormData(form);
  const chosen=select.selectedOptions[0]?.textContent||'General inquiry';
  const name=String(data.get('name')||'').trim();const email=String(data.get('email')||'').trim();const context=String(data.get('context')||'').trim();
  if(!name||!email||!context||!select.value)return;
  prepared=`EDDYVERSE LABS — PILOT INQUIRY\n\nPRODUCT: ${chosen}\nNAME: ${name}\nEMAIL: ${email}\n\nPROBLEM / USE CASE:\n${context}\n\nRequested next step: discuss scope, constraints, acceptance criteria, and proposed pilot terms.\n\nNOTE: This inquiry was prepared locally in a static preview. It has NOT been sent.`;
  document.querySelector('#inquiry-output').value=prepared;
  document.querySelector('#inquiry-result').hidden=false;
  document.querySelector('#inquiry-result').scrollIntoView({behavior:'smooth',block:'center'});
 });
 document.querySelector('#copy-inquiry').addEventListener('click',async()=>{const b=document.querySelector('#copy-inquiry');try{await navigator.clipboard.writeText(prepared);b.textContent='Copied ✓'}catch(e){const t=document.querySelector('#inquiry-output');t.select();b.textContent='Select and copy text'}setTimeout(()=>b.textContent='Copy inquiry ↗',2300)});
 document.querySelector('#download-inquiry').addEventListener('click',()=>{const blob=new Blob([prepared],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='eddyverse-pilot-inquiry.txt';a.click();URL.revokeObjectURL(url)});
})();
