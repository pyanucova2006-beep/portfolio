const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const form=document.getElementById('booking-form'),status=document.getElementById('form-status');
form.addEventListener('submit',e=>{e.preventDefault();const name=form.elements.name.value.trim(),email=form.elements.email.value.trim(),message=form.elements.message.value.trim();
const emailOK=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)&&email.includes('@');
if(name.length<2){show('Укажите имя (минимум 2 символа).',true);return;}
if(!emailOK){show('Проверьте email: нужен корректный адрес с символом @.',true);return;}
if(message.length<8){show('Добавьте немного подробностей в сообщение.',true);return;}
show('Поля заполнены корректно. Для отправки подключите рабочий адрес студии.',false,true);
});
function show(t,error,ok=false){status.textContent=t;status.classList.toggle('error',error);status.classList.toggle('success',ok);}
