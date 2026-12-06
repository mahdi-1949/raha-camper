'use strict';
const $=(s,root=document)=>root.querySelector(s);
const $$=(s,root=document)=>[...root.querySelectorAll(s)];
const menu = $('.menu-toggle');
$$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{ $('.project-grid').dataset.activeFilter = button.dataset.filter; $$('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});$$('.project-card').forEach(card=>{card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter})}));
let step=0;let summaryText='';const config=$('#config-dialog');const form=$('#config-form');const fa=n=>n.toLocaleString('fa-IR');
function openDialog(dialog){dialog.showModal();document.body.style.overflow='hidden';dialog.scrollTop=0}
function closeDialog(dialog){dialog.close()}
$$('dialog').forEach(dialog=>{ $('.dialog-close',dialog).addEventListener('click',()=>closeDialog(dialog));dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.style.overflow=''});dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeDialog(dialog)}})});
function renderStep(){ $$('.config-step').forEach(el=>{el.hidden=Number(el.dataset.step)!==step});$$('.progress>span').forEach((el,i)=>el.classList.toggle('active',i<=step));$('#config-back').hidden=step===0;$('#config-next').hidden=step===2;$('#config-next').textContent=step===1?'مشاهده طرح اولیه':'ادامه طراحی';$('#step-counter').textContent=`گام ${fa(step+1)} از ۳`;$('.copy-message').textContent='';if(step===2)renderSummary()}
function startConfig(){step=0;renderStep();openDialog(config)}
$$('[data-config]').forEach(button=>button.addEventListener('click',startConfig));
$('#config-next').addEventListener('click',()=>{if(step<2){step++;renderStep();config.scrollTop=0;$('.config-step:not([hidden])').setAttribute('tabindex','-1');$('.config-step:not([hidden])').focus({preventScroll:true})}});
$('#config-back').addEventListener('click',()=>{if(step>0){step--;renderStep();config.scrollTop=0}});
form.addEventListener('submit',e=>e.preventDefault());
function renderSummary(){const data=new FormData(form);const rows=[['سبک سفر',data.get('travel')],['تعداد همسفر',data.get('travelers')],['خودرو',data.get('vehicle').trim()||'هنوز انتخاب نشده'],['اولویت امکانات',data.getAll('features').join('، ')||'در مرحله بررسی']];if(data.get('notes').trim())rows.push(['ایده‌های شما',data.get('notes').trim()]);const container=$('#config-summary');container.replaceChildren();rows.forEach(([label,value])=>{const row=document.createElement('div');row.className='summary-row';const title=document.createElement('span');title.textContent=label;const text=document.createElement('b');text.textContent=value;row.append(title,text);container.append(row)});summaryText='طرح اولیه کمپر من | رَها کمپر\n\n'+rows.map(([k,v])=>k+': '+v).join('\n\n')+'\n\nاین خلاصه، ترجیحات اولیه است. امکان اجرا، هزینه و زمان نیازمند بررسی سازنده است.'}
$('#download-summary').addEventListener('click',()=>{const blob=new Blob(['\ufeff'+summaryText],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='raha-camper-plan.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);$('.copy-message').textContent='فایل خلاصه طرح برای دریافت آماده شد.'});
$('#copy-summary').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(summaryText);$('.copy-message').textContent='خلاصه طرح کپی شد.'}catch{const content=$('#config-summary');const range=document.createRange();range.selectNodeContents(content);window.getSelection().removeAllRanges();window.getSelection().addRange(range);$('.copy-message').textContent='متن انتخاب شد. برای کپی از Ctrl+C استفاده کنید.'}});
const projects=[{title:'اُفُق / HORIZON',image:'assets/adventure.jpg',alt:'ون کمپر در مسیر کوهستانی',text:'ایده‌ای برای کسانی که مقصدشان کمی دورتر است. فضای کارآمد برای تجهیزات سفر، استراحت و توقف در دل طبیعت، با اولویت استقلال و استفاده هوشمند از فضا.',features:['بررسی ظرفیت سیستم انرژی برای سفرهای طولانی','جانمایی محفظه تجهیزات طبیعت‌گردی','انتخاب متریال متناسب با شرایط سفر'],travel:'طبیعت‌گردی و ماجراجویی'},{title:'آشیان / NEST',image:'assets/interior.jpg',alt:'آشپزخانه و فضای داخلی گرم کمپر',text:'یک خانه کوچک برای روزهای بلند جاده. تمرکز این ایده بر آرامش فضای داخلی، دسترسی راحت به آشپزخانه و تفکیک فضای استراحت از فعالیت‌های روزمره است.',features:['اولویت آسایش و نظم در فضای زندگی','بررسی چیدمان تخت و فضای نشیمن','ترکیب بافت چوب و نورپردازی گرم'],travel:'سفر طولانی و زندگی در کمپر'},{title:'رَهوار / ROAM',image:'assets/interior.jpg',alt:'ون کمپر در جنگل',text:'برای فرارهای کوتاه و خاطره‌های بلند. ایده‌ای با چیدمان منعطف که سفر آخر هفته، حمل وسایل و استفاده روزمره را کنار هم قرار می‌دهد.',features:['تمرکز بر تجهیزات ضروری سفر','استفاده چندمنظوره از فضای داخلی','بررسی چیدمان مناسب سفرهای کوتاه'],travel:'آخر هفته و سفر کوتاه'}];let selectedProject=0;
$$('[data-project]').forEach(card=>card.addEventListener('click',()=>{selectedProject=Number(card.dataset.project);const p=projects[selectedProject];$('#project-detail-title').textContent=p.title;$('#project-detail-text').textContent=p.text;$('#project-detail-image').src=p.image;$('#project-detail-image').alt=p.alt;const list=$('#project-detail-features');list.replaceChildren();p.features.forEach(value=>{const li=document.createElement('li');li.textContent=value;list.append(li)});openDialog($('#project-dialog'))}));
$('#project-start').addEventListener('click',()=>{closeDialog($('#project-dialog'));const value=projects[selectedProject].travel;$$('[name=travel]').forEach(radio=>{radio.checked=radio.value===value});startConfig()});

const megaTrigger = $('.mega-trigger');
const megaPanel = $('#mega-panel');

function setMegaOpen(open) {
  megaPanel.hidden = !open;
  megaTrigger.setAttribute('aria-expanded', String(open));
}

megaTrigger.addEventListener('click', () => setMegaOpen(megaPanel.hidden));

document.addEventListener('click', (event) => {
  if (!event.target.closest('.mega-wrap')) setMegaOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !megaPanel.hidden) {
    setMegaOpen(false);
    megaTrigger.focus();
  }
});

const desktopMenu = window.matchMedia('(min-width: 761px)');
desktopMenu.addEventListener('change', () => setMegaOpen(false));

$$('a', megaPanel).forEach((link) => {
  link.addEventListener('click', () => {
    if (link.dataset.megaFilter) {
      $(`[data-filter="${link.dataset.megaFilter}"]`).click();
    }
    const section = link.hash.startsWith('#') && link.pathname === location.pathname ? $(link.hash) : null;
    if (!section) return;
    section.setAttribute('tabindex', '-1');
    section.focus({preventScroll: true});
    setMegaOpen(false);
  });
});

$('[data-config]', megaPanel).addEventListener('click', () => {
  setMegaOpen(false);
  config.addEventListener('close', () => {
    if (desktopMenu.matches) megaTrigger.focus();
  }, {once: true});
});

const mobileMenu = $('#mobile-menu');

menu.addEventListener('click', () => {
  openDialog(mobileMenu);
  menu.setAttribute('aria-expanded', 'true');
});

mobileMenu.addEventListener('close', () => {
  menu.setAttribute('aria-expanded', 'false');
});

$$('nav a', mobileMenu).forEach((link) => {
  link.addEventListener('click', () => {
    closeDialog(mobileMenu);
    const section = link.hash.startsWith('#') && link.pathname === location.pathname ? $(link.hash) : null;
    if (!section) return;
    section.setAttribute('tabindex', '-1');
    section.focus({preventScroll: true});
  });
});

$('.mobile-menu-cta').addEventListener('click', () => {
  closeDialog(mobileMenu);
  startConfig();
  config.addEventListener('close', () => {
    if (!desktopMenu.matches) menu.focus();
  }, {once: true});
});

desktopMenu.addEventListener('change', () => {
  if (desktopMenu.matches && mobileMenu.open) closeDialog(mobileMenu);
});

const shareSummary = $('#share-summary');
if (typeof navigator.share === 'function') {
  shareSummary.hidden = false;
  shareSummary.addEventListener('click', async () => {
    try {
      await navigator.share({title: 'خلاصه طرح کمپر من', text: summaryText});
    } catch (error) {
      if (error.name !== 'AbortError') {
        $('.copy-message').textContent = 'اشتراک‌گذاری انجام نشد. می‌توانید متن را کپی کنید.';
      }
    }
  });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const sectionMotion = [
  '.section-heading', '.project-grid', '.story-copy', '.story-visual',
  '.services-grid', '.process-grid', '.faq-section > div', '.desktop-footer', '.mobile-footer'
].join(', ');
const runningReveals = new Set();

if ('IntersectionObserver' in window && typeof Element.prototype.animate === 'function') {
  const reveals = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      reveals.unobserve(entry.target);
      if (reducedMotion.matches || entry.target.contains(document.activeElement)) continue;

      const reveal = entry.target.animate(
        [{opacity: 0.62, transform: 'translateY(16px)'}, {opacity: 1, transform: 'translateY(0)'}],
        {duration: 520, easing: 'cubic-bezier(.22, 1, .36, 1)'}
      );
      runningReveals.add(reveal);
      reveal.finished.then(() => runningReveals.delete(reveal), () => runningReveals.delete(reveal));
    }
  }, {threshold: 0.06});

  $$(sectionMotion).forEach((section) => reveals.observe(section));
  reducedMotion.addEventListener('change', ({matches}) => {
    if (matches) runningReveals.forEach((reveal) => reveal.cancel());
  });
}

const galleryStyle = new URLSearchParams(location.search).get('style');
if (galleryStyle === 'adventure' || galleryStyle === 'comfort') {
  $(`[data-filter="${galleryStyle}"]`)?.click();
}
