const note=document.getElementById('design-notice');let timer;
function notify(text){note.querySelector('span').textContent=text;note.hidden=false;clearTimeout(timer);timer=setTimeout(()=>note.hidden=true,7000)}
note.querySelector('button').addEventListener('click',()=>note.hidden=true);
document.querySelectorAll('[data-section]').forEach(b=>b.addEventListener('click',()=>{const map={'О нас':'#start','Услуги':'#program','Для кого':'#start','Контакты':'#contacts'};document.querySelector(map[b.dataset.section]).scrollIntoView({behavior:'smooth'})}));
document.querySelectorAll('[data-social]').forEach(b=>b.addEventListener('click',()=>notify(`Ссылка ${b.dataset.social} не предоставлена. В концепции показано место для канала.`)));
const branchList=document.querySelector('.branch-list');
function updateBranchViewport(){
 const rows=[...branchList.querySelectorAll('.branch-row:not([hidden])')].slice(0,3);
 if(rows.length){const height=rows.reduce((sum,row)=>sum+row.getBoundingClientRect().height,0);branchList.style.setProperty('--branches-visible-height',Math.ceil(height)+'px')}
}
window.addEventListener('resize',()=>requestAnimationFrame(updateBranchViewport));
document.fonts.ready.then(updateBranchViewport);
const regionButtons=[...document.querySelectorAll('[data-filter]')];function filterRegion(region){document.querySelectorAll('[data-region]').forEach(row=>row.hidden=row.dataset.region!==region);regionButtons.forEach(b=>{b.classList.toggle('active',b.dataset.filter===region);b.setAttribute('aria-pressed',String(b.dataset.filter===region))});updateBranchViewport()}regionButtons.forEach(b=>b.addEventListener('click',()=>filterRegion(b.dataset.filter)));filterRegion('city');
document.querySelectorAll('.choose-branch').forEach(b=>b.addEventListener('click',()=>{document.getElementById('branch-select').value=b.dataset.branch;document.getElementById('enroll').scrollIntoView({behavior:'smooth'})}));
document.querySelectorAll('[data-intent]').forEach(a=>a.addEventListener('click',()=>{document.getElementById('trial-form').dataset.intent=a.dataset.intent}));
const form=document.getElementById('trial-form');form.addEventListener('submit',event=>{event.preventDefault();const phone=form.elements.phone;const digits=phone.value.replace(/\D/g,'');if(digits.length<10||digits.length>15){phone.setCustomValidity('Укажите номер телефона целиком.');phone.reportValidity();return}phone.setCustomValidity('');document.getElementById('submission-dialog').showModal()});form.elements.phone.addEventListener('input',()=>form.elements.phone.setCustomValidity(''));
const dialog=document.getElementById('photo-dialog');document.querySelectorAll('.photo-open').forEach(b=>b.addEventListener('click',()=>{dialog.querySelector('img').src=b.dataset.src;dialog.querySelector('img').alt=b.dataset.caption;dialog.querySelector('p').textContent=b.dataset.caption;dialog.showModal()}));dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});document.addEventListener('keydown',event=>{if(event.key==='Escape'){note.hidden=true}});
const slideFiles=[['training-8114.jpg','Девочки на занятии по художественной гимнастике'],['training-8112.jpg','Групповая тренировка с мячами'],['training-8114.jpg','Упражнение стоя'],['training-8117.jpg','Групповая растяжка'],['training-8127.jpg','Помощь в упражнении']];let current=0;const dots=[...document.querySelectorAll('[data-slide]')],heroPhoto=document.getElementById('gallery-photo'),media=matchMedia('(max-width:720px)');function selectSlide(i){current=i;const [file,alt]=i===0&&media.matches?['training-8112.jpg','Групповая тренировка с мячами']:slideFiles[i];heroPhoto.src='../assets/'+file;heroPhoto.alt=alt;heroPhoto.classList.toggle('is-reference',i===0);dots.forEach((b,k)=>{b.classList.toggle('is-active',k===i);b.setAttribute('aria-pressed',String(k===i))});document.getElementById('gallery-status').textContent=`Фотография ${i+1} из 5: ${alt}`};dots.forEach((b,i)=>{b.addEventListener('click',()=>selectSlide(i));b.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+5)%5;selectSlide(n);dots[n].focus()}})});media.addEventListener('change',()=>selectSlide(current));selectSlide(0);

const submissionDialog=document.getElementById('submission-dialog');
submissionDialog.querySelectorAll('.submission-close,[data-close-submission]').forEach(button=>button.addEventListener('click',()=>submissionDialog.close()));
submissionDialog.addEventListener('click',event=>{if(event.target===submissionDialog){const r=submissionDialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)submissionDialog.close()}});

const revealObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');revealObserver.unobserve(entry.target)}})},{threshold:.08});
document.querySelectorAll('[data-reveal]').forEach(node=>revealObserver.observe(node));
const header=document.querySelector('.site-header');
window.addEventListener('scroll',()=>header.classList.toggle('is-scrolled',window.scrollY>25),{passive:true});
