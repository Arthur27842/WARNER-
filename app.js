/* Warner Barbearia — front-end. Dados em CFG/SERVICES/PRODUCTS: na etapa de backend, trocar por fetch() à API. */
const CFG={api:'',agenda:'/api',/* URL do backend de pedidos/estoque (etapa 2) */wa:'5522981362541',ig:'warnerjunior_barber',maps:'https://maps.app.goo.gl/whyjXZuYzm1DNeDRA'};
const SERVICES=[['Corte disfarçado (tesoura ou máquina)',35],['Corte máquina (1 pente)',23],['Corte navalhado',40],['Barba',32],['Corte infantil',40],['Sobrancelhas',15],['Pezinho de barba ou cabelo',15],['Cera quente (nariz ou orelhas)',15]];
const COMBOS=[['Cabelo + barba',60],['Cabelo + barba + sobrancelhas',70],['Cabelo + sobrancelhas',45],['Cabelo + pigmentação',50],['Barba + pigmentação',48],['Barba + sobrancelhas',42],['Corte + luzes',80],['Corte + relaxamento',80],['Corte + platinado',120]];
const P=(k,n)=>Array.from({length:n},(_,i)=>k+'-'+(i+1)),A=f=>'assets/'+f+'.jpg';
const IMG={'Corte disfarçado (tesoura ou máquina)':P('srv-disfarcado',3),'Barba + pigmentação':P('srv-barba-pig',2),'Corte + platinado':P('srv-platinado',2)};
const CATS={'Produtos Capilares':['Pomadas','Gel Cola','Tônico Capilar'],'Vestuário':[],'Acessórios':[]};
/* price/sizes/stock: null até o dono informar (backend) */
const PRODUCTS=[
{id:'pomada-black',sub:'Pomadas',name:'Pomada Monster Black',desc:'Cera modeladora Black. Anti frizz, brilho e definição.',img:'assets/pomada-monster-black.jpg',price:30,stock:null,real:1},
{id:'pomada-caramelo',sub:'Pomadas',name:'Pomada Monster Matte Caramelo',desc:'Cera modeladora Matte Caramelo. Anti frizz, brilho e definição.',img:'assets/pomada-monster-matte-caramelo.jpg',price:30,stock:null,real:1},
{id:'gel-01',sub:'Gel Cola',name:'Gel Cola 300 g',desc:'Gel Cola premium de fixação extra forte, 300 g. Não deixa resíduos e é sem álcool.',img:'assets/gel-cola-300g.jpg',price:20,stock:null,real:1},
{id:'tonic-01',sub:'Tônico Capilar',name:'Tônico Capilar Power Minoxi Advanced 15%',desc:'Solução tópica conforme identificação da embalagem. Consulte o rótulo e orientação profissional antes do uso.',img:'assets/tonico-power-minoxi.jpg',price:30,stock:null,real:1}
];
const $=s=>document.querySelector(s),brl=n=>'R$ '+n.toFixed(2).replace('.',','),wa=t=>`https://wa.me/${CFG.wa}?text=${encodeURIComponent(t)}`;
const catOf=s=>Object.keys(CATS).find(c=>CATS[c].includes(s));

/* ===== Cookies ===== */
const KEY='warner_consent',getC=()=>{try{const c=JSON.parse(localStorage.getItem(KEY));return c&&c.v===2?c:null}catch(e){return null}};
function applyC(c){/* Nenhum rastreador instalado. Carregar scripts de estatística/marketing somente aqui, se c.stats / c.marketing forem true. */}
function saveC(c){try{localStorage.setItem(KEY,JSON.stringify({prefs:!!c.prefs,stats:!!c.stats,marketing:!!c.marketing,v:2}))}catch(e){}$('#ck')?.remove();$('#cm').classList.remove('on');applyC(c)}
function initCookies(){
document.body.insertAdjacentHTML('beforeend',`<div id="cm"><div class="box"><h4 style="font:500 1.8rem 'Cormorant Garamond',serif">Preferências de cookies</h4>
<label><span>Necessários<small>Fundamentais para o funcionamento do site. Sempre ativos.</small></span><input type=checkbox checked disabled></label>
<label><span>Preferências<small>Armazenam escolhas do visitante.</small></span><input type=checkbox id=c1></label>
<label><span>Estatísticas<small>Ajudam a compreender a utilização do site.</small></span><input type=checkbox id=c2></label>
<label><span>Marketing<small>Publicidade, caso sejam implementados no futuro.</small></span><input type=checkbox id=c3></label>
<div class=row style="margin-top:18px"><button class="btn gold" id=cs>Salvar preferências</button><button class="btn line" id=cx>Fechar</button><button class="btn line" id=cr>Limpar escolha</button></div></div></div>`);
const c=getC();
if(c){$('#c1').checked=c.prefs;$('#c2').checked=c.stats;$('#c3').checked=c.marketing;applyC(c)}else
document.body.insertAdjacentHTML('beforeend',`<div id="ck" role="dialog" aria-label="Cookies"><h4>Sua privacidade importa!</h4><p>Utilizamos cookies para melhorar sua experiência, compreender como nosso site é utilizado e oferecer funcionalidades personalizadas.<br><a href="privacidade.html" style="color:var(--gold);text-decoration:underline">Política de Privacidade</a> · <a href="cookies.html" style="color:var(--gold);text-decoration:underline">Política de Cookies</a></p><div class=row><button class="btn gold" id=ka>Aceitar cookies</button><button class="btn line" id=kr>Rejeitar não essenciais</button><button class="btn line" id=kp>Personalizar</button></div></div>`);
const on=(i,f)=>$(i)&&$(i).addEventListener('click',f);
on('#ka',()=>saveC({prefs:1,stats:1,marketing:1}));on('#kr',()=>saveC({}));on('#kp',()=>$('#cm').classList.add('on'));
on('#cs',()=>saveC({prefs:$('#c1').checked,stats:$('#c2').checked,marketing:$('#c3').checked}));on('#cx',()=>$('#cm').classList.remove('on'));on('#cr',()=>{try{localStorage.removeItem(KEY)}catch(e){}location.reload()});
document.querySelectorAll('[data-ck]').forEach(b=>b.onclick=()=>$('#cm').classList.add('on'));}

/* ===== Página ===== */
function initSite(){
const mn=$('#mnav'),mt=$('.menu-t'),setM=o=>{mn.classList.toggle('open',o);document.body.style.overflow=o?'hidden':'';if(mt){mt.setAttribute('aria-expanded',o);mt.lastChild.textContent=o?'Fechar':'Menu';mt.firstChild.textContent=o?'✕':'☰'}};
document.querySelectorAll('.menu,.menu-t').forEach(b=>b.onclick=()=>setM(!mn.classList.contains('open')));mn.querySelectorAll('a').forEach(a=>a.onclick=()=>setM(false));addEventListener('keydown',e=>e.key=='Escape'&&setM(false));addEventListener('resize',()=>innerWidth>860&&setM(false));
let ly=0;addEventListener('scroll',()=>{const y=scrollY,t=$('.tabs');if(t)t.style.transform=y>ly&&y>240&&!$('#mnav.open')?'translateY(100%)':'';ly=y},{passive:true});
const th=n=>'<span class="th ph"><img src="assets/logo.png" alt="" onerror="this.remove()"></span>',li=l=>l.map(([n,p])=>{const[a,b]=n.split(' (');return `<li>${th(n)}<span>${a}${b?`<small>(${b}</small>`:''}</span><b class=price>${brl(p)}</b></li>`}).join('');
$('#svc').innerHTML=li(SERVICES);$('#cmb').innerHTML=li(COMBOS);const PR=Object.fromEntries([...SERVICES,...COMBOS]);
$('#show').innerHTML=Object.keys(IMG).map(n=>`<article class=sc><div class=ph3>${IMG[n].map(f=>`<img src="${A(f)}" alt="${n.split(' (')[0]}" loading=lazy>`).join('')}</div><div class=in><h3>${n.split(' (')[0]}</h3>${n.includes('(')?'<span class=mut>Tesoura ou máquina</span>':''}<b class=price>${brl(PR[n])}</b><button class="btn line" data-pick="${n}">Agendar este serviço</button></div></article>`).join('');
/* Agendamento: corte > dia > horário > barbeiro > WhatsApp */
const s={},ALL=[...SERVICES,...COMBOS],days=[],t0=new Date(),WD=['dom','seg','ter','qua','qui','sex','sáb'];
for(let i=0;days.length<12;i++){const d=new Date(t0.getFullYear(),t0.getMonth(),t0.getDate()+i);if(d.getDay()>1&&(i||t0.getHours()*60+t0.getMinutes()<18*60))days.push(d)}
/* Duração de cada serviço, em minutos. PROVISÓRIO: confirmar com o Warner. Mesma tabela em netlify/functions/_lib/schedule.mjs */
const DUR={'Corte disfarçado (tesoura ou máquina)':45,'Corte máquina (1 pente)':30,'Corte navalhado':45,'Barba':30,'Corte infantil':30,'Sobrancelhas':15,'Pezinho de barba ou cabelo':15,'Cera quente (nariz ou orelhas)':15,'Cabelo + barba':60,'Cabelo + barba + sobrancelhas':75,'Cabelo + sobrancelhas':60,'Cabelo + pigmentação':60,'Barba + pigmentação':45,'Barba + sobrancelhas':45,'Corte + luzes':90,'Corte + relaxamento':90,'Corte + platinado':120};
const OPEN='09:00',CLOSE='19:00',STEP=15,BIDS={'Warner':'warner','Matthias':'matthias'},pad=n=>String(n).padStart(2,'0'),toMin=t=>+t.slice(0,2)*60+ +t.slice(3),hhmm=m=>pad(Math.floor(m/60))+':'+pad(m%60),ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const AG={on:null,busy:{},key:null,raw:'',note:''},dur=()=>DUR[s.svc[0]]||30,isFree=(b,m,d)=>!(b||[]).some(([a,z])=>m<toMin(z)&&m+d>toMin(a)),barberFree=(n,m,d)=>isFree(AG.busy[BIDS[n]],m,d);
async function loadBusy(){const k=ymd(s.date);try{const r=await fetch(`${CFG.agenda}/agenda?data=${k}`,{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json(),raw=JSON.stringify(j.busy),ch=AG.key!=k||AG.raw!=raw;AG.on=true;AG.key=k;AG.raw=raw;AG.busy=j.busy;return ch}catch(e){AG.on=false;AG.busy={};AG.key=k;AG.raw='';return false}}
const slots=()=>{const d=dur(),n=new Date(),today=s.date.toDateString()==n.toDateString(),nm=n.getHours()*60+n.getMinutes(),out=[];for(let m=toMin(OPEN);m+d<=toMin(CLOSE);m+=STEP){if(today&&m<=nm+30)continue;out.push({t:hhmm(m),free:BARB.some(b=>barberFree(b.n,m,d))})}return out};
const MO=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];const fd=d=>`${WD[d.getDay()]}, ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;
const person='<svg width=70 height=70 viewBox="0 0 24 24" fill=none stroke="#b8975a" stroke-width=1.4><circle cx=12 cy=8 r=4 /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>';
const BARB=[{n:'Warner',img:'assets/warner.jpg'},{n:'Matthias',img:'assets/matthias.jpg'}];
let step=0;
function confirmBtn(){const b=$('#go'),er=$('#err');b.onclick=async()=>{b.disabled=true;er.textContent='';let rid='';
if(AG.on!==false){try{const r=await fetch(`${CFG.agenda}/reservar`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({servico:s.svc[0],data:ymd(s.date),hora:s.time,barbeiro:BIDS[s.b]})});
if(r.status==409){AG.key=null;AG.note='Esse horário acabou de ser reservado por outra pessoa. Escolha outro horário.';s.time=null;s.b=null;step=2;bk();return}
if(!r.ok){er.textContent='Não foi possível reservar agora. Tente novamente em instantes.';b.disabled=false;return}
rid=(await r.json()).id}catch(e){er.textContent='Sem conexão para reservar. Verifique a internet e tente novamente.';b.disabled=false;return}}
const u=wa(s.msg+(rid?'\n• Reserva: #'+rid:''));AG.key=null;if(rid)er.textContent='Horário reservado! Reserva #'+rid+'.';if(!window.open(u,'_blank'))location.href=u;b.disabled=false}}
function bk(){const T=['Escolha o corte','Escolha o dia','Escolha o horário','Escolha o barbeiro'];let h=`<div class=steps>${['Corte','Dia','Horário','Barbeiro','WhatsApp'].map((l,i)=>`<i class="${i<=step?'on':''}"><em>${l}</em></i>`).join('')}</div>`;
const ch=[[0,s.svc&&s.svc[0]],[1,s.date&&fd(s.date)],[2,s.time],[3,s.b]].filter(c=>c[1]&&c[0]<step);if(step)h+=`<button class=back>← Voltar</button>`+(ch.length?`<div class=chs>${ch.map(c=>`<button class=cp data-g=${c[0]}>${c[1]} ✎</button>`).join('')}</div>`:'');
if(step<4)h+=`<h3 style="margin-bottom:16px">${step+1}. ${T[step]}</h3>`;
if(step==0)h+=`<div class="opts l">${ALL.map(([n,p],i)=>`<button class=opt data-i=${i}>${th(n)}<span>${n}</span><small>${brl(p)}</small></button>`).join('')}</div>`;
if(step==1)h+=`<div class=opts>${days.map((d,i)=>`<button class="opt dt" data-i=${i}><small>${WD[d.getDay()]}</small><b>${d.getDate()}</b><small>${MO[d.getMonth()]}</small></button>`).join('')}</div>`;
if(step==2){if(AG.note)h+=`<p class=mut role=alert style="margin-bottom:12px">${AG.note}</p>`;if(AG.key!=ymd(s.date)){h+='<p class=mut>Carregando horários…</p>';loadBusy().then(()=>{if(step==2)bk()})}else{const sl=slots();h+=`<div class=opts style="grid-template-columns:repeat(auto-fill,minmax(90px,1fr))">${sl.map(x=>`<button class=opt data-t=${x.t}${x.free?'':' disabled aria-disabled=true title="Horário indisponível"'}>${x.t}</button>`).join('')}</div>`+(AG.on&&!sl.some(x=>x.free)?'<p class=mut style="margin-top:12px">Sem horários livres neste dia. Escolha outro dia.</p>':'')}}
if(step==3){const m0=toMin(s.time),d0=dur();h+=`<div class="opts b">${BARB.map((b,i)=>{const ok=barberFree(b.n,m0,d0);return `<button class=opt data-i=${i}${ok?'':' disabled aria-disabled=true'}><div class=bar ${b.img?`style="background-image:url(${b.img})"`:''}>${b.img?'':person}</div>${b.n}${ok?'':'<small>Indisponível neste horário</small>'}</button>`}).join('')}</div>`}
if(step==4){if(!(s.svc&&s.date&&s.time&&s.b)){step=[!s.svc,!s.date,!s.time,!s.b].indexOf(true);return bk()}const m=`Olá, Warner! Gostaria de solicitar um agendamento:
• Serviço: ${s.svc[0]} (${brl(s.svc[1])})
• Data: ${fd(s.date)}
• Horário: ${s.time}
• Barbeiro: ${s.b}
Aguardo a confirmação, obrigado!`;
h+=`<h3>5. Confira e envie</h3><div class=sum>${m}</div><p class=mut style="margin-bottom:14px">${AG.on?'Ao confirmar, o horário fica reservado e bloqueado para outras pessoas. A confirmação final vem do Warner no WhatsApp.':'Ao tocar no botão abriremos o WhatsApp com esta mensagem. O horário só está confirmado quando o Warner responder.'}</p><button class="btn gold" id=go>Confirmar e abrir o WhatsApp</button><p id=err class=mut role=alert style="margin-top:12px"></p>`;s.msg=m}
$('#bk').innerHTML=h;if(step==4)confirmBtn();
$('#bk').querySelectorAll('.cp').forEach(c=>c.onclick=()=>{step=+c.dataset.g;bk()});
$('#bk .back')&&($('#bk .back').onclick=()=>{step--;bk()});
$('#bk').querySelectorAll('.opt').forEach(o=>o.onclick=()=>{const d=o.dataset;if(step==0){s.svc=ALL[d.i];s.time=null;s.b=null}if(step==1){s.date=days[d.i];s.time=null;s.b=null}if(step==2){s.time=d.t;AG.note=''}if(step==3)s.b=BARB[d.i].n;step++;bk();if(step<4)$('#agendar').scrollIntoView()})}
bk();
setInterval(async()=>{if(document.hidden||!AG.on||!s.date||(step!=2&&step!=3))return;if(await loadBusy())bk()},10000);
document.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>{s.svc=ALL.find(x=>x[0]==b.dataset.pick);s.date=s.time=s.b=null;step=1;bk();$('#agendar').scrollIntoView()});
/* Barber Shopping: departamentos -> categoria -> subcategoria -> produtos */
const ART={'Produtos Capilares':'<path d="M84 20h32v22H84zM76 42h48v140H76z"/><path d="M76 90h48M76 140h48"/>','Vestuário':'<path d="M60 20 15 48l18 32 22-12v104h90V68l22 12 18-32-45-28c-8 14-22 20-40 20S68 34 60 20z"/>','Acessórios':'<circle cx=100 cy=100 r=44 /><path d="M100 70v32l22 12M82 20h36l6 36H76zM76 144h48l-6 36H82z"/>'};
const V={c:null,s:null},WM='<img class=wm src="assets/logo.png" alt="" onerror="this.remove()">';
const card=p=>`<article class="card prod" data-sku="${p.id}"><div class=ph>${p.tee?`<svg viewBox="0 0 200 200" width=80% role=img aria-label="${p.name}"><path d="M60 20 15 48l18 32 22-12v104h90V68l22 12 18-32-45-28c-8 14-22 20-40 20S68 34 60 20z" fill="${p.tee[0]}" stroke="#ffffff22"/><text x=100 y=118 text-anchor=middle font-family="Cormorant Garamond,serif" font-size=24 letter-spacing=3 fill="${p.tee[1]}">${p.tee[2]}</text></svg>`:p.img?`<img class=pi src="${p.img}" alt="${p.name}" loading=lazy>`:WM+'<span>Foto real em breve</span>'}${p.real?'':`<span class=tag>${p.pending?'Autenticidade em confirmação':p.tee?'Modelo ilustrativo':'Vitrine demonstrativa'}</span>`}</div><div class=in><small>${p.sub}</small><h3>${p.name}</h3><p>${p.desc}</p><div class=buy>${p.price?`<b class=price>${brl(p.price)}</b>`:'<span class=mut>Preço a confirmar</span>'}${p.stock!=null?`<span class="stk${p.stock?'':' out'}">${p.stock?'Restam '+p.stock:'Esgotado'}</span>`:''}</div><button class="btn ${p.real?'gold':'line'}" data-buy="${p.id}"${p.stock===0?' disabled':''}>${p.stock===0?'Esgotado':p.real?'Comprar':'Tenho interesse'}</button></div></article>`;
function shopView(go){const el=$('#shopview'),BUB='<i class="bub b1"></i><i class="bub b2"></i><i class="bub b3"></i><i class="bub b4"></i>';let h='';
const cr=`<nav class=crumb aria-label="Caminho"><button data-go=0>Barber Shopping</button> <i>/</i> <b>${V.c||''}</b></nav>`;
if(!V.c)h=`<p class=eye>Departamentos</p><div class="grid doors">${Object.entries(CATS).map(([c,l],i)=>`<button class=door data-c="${c}"><span class=n>0${i+1}</span><svg viewBox="0 0 200 200" aria-hidden="true">${ART[c]}</svg><h3>${c}</h3><span class=lst>${l.length?l.join(' · '):'Novidades chegando'}</span><em class=go>${l.length?'Entrar':'Em breve'}</em></button>`).join('')}</div>`;
else if(!CATS[V.c].length)h=cr+`<div class=soonbig><p class=eye>${V.c}</p><h2>Em <em>breve.</em></h2><p class=mut>Estamos preparando novidades. Volte em breve!</p><button class="btn line" data-go=0>Voltar à loja</button></div>`;
else h=cr+`<h3 class=vt>${V.c}</h3><div class="grid prods">${PRODUCTS.filter(p=>CATS[V.c].includes(p.sub)).map(p=>`<div class=pw>${card(p)}${BUB}</div>`).join('')}</div>`;
el.innerHTML=h;lettersIn(el);el.classList.remove('swap');void el.offsetWidth;el.classList.add('swap');if(go&&el.scrollIntoView)el.scrollIntoView({block:'start'})}
$('#shopview').onclick=e=>{const t=e.target.closest('[data-c],[data-s],[data-go],[data-buy]');if(!t)return;const d=t.dataset;
if(d.buy)return openOrder(d.buy);if(d.c){V.c=d.c;V.s=null}else if(d.s)V.s=d.s;else if(+d.go==0){V.c=V.s=null}else V.s=null;shopView(1)};
shopView();
document.querySelectorAll('[data-wa]').forEach(a=>a.href=wa(a.dataset.wa));
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')),{threshold:.1});
document.querySelectorAll('section .wrap').forEach(e=>{e.classList.add('rv');io.observe(e)})}

/* Pedido da Barber Shopping: formulário -> WhatsApp -> baixa de estoque (backend) */
function registrarPedido(o){/* Backend (etapa 2): POST CFG.api+'/pedidos' dá baixa no estoque. Sem API, nada é descontado. */if(!CFG.api)return;try{fetch(CFG.api+'/pedidos',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o),keepalive:true})}catch(e){}}
function openOrder(id){
const q=s=>ov.querySelector(s),ov=document.createElement('div');ov.className='ord';const oid='ped-'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const opts=PRODUCTS.map(x=>`<option value="${x.id}"${x.id==id?' selected':''}>${x.name}${x.price?' — '+brl(x.price):' (modelo ilustrativo)'}</option>`).join('');
const p0=PRODUCTS.find(x=>x.id==id);
ov.innerHTML=`<form class=box novalidate><h3>${p0.real?'Finalizar pedido':'Tenho interesse'}</h3><p class=mut>Preencha os dados e enviaremos o pedido ao Warner pelo WhatsApp.</p>
<label>Nome<input name=n autocomplete=name required></label><label>Endereço<input name=e autocomplete=street-address placeholder="Rua, número, bairro" required></label><label>Complemento<input name=c autocomplete=address-line2 placeholder="Apto, bloco, casa, ponto de referência"></label><label>Número (telefone / WhatsApp)<input name=t type=tel inputmode=tel autocomplete=tel placeholder="(22) 90000-0000" required></label>
<label>Produto que irá comprar<select name=p>${opts}</select></label><label>Quantidade<input name=q type=number min=1 value=1 inputmode=numeric></label><p class=err role=alert></p>
<div class=row><button class="btn gold">Enviar pedido pelo WhatsApp</button><button type=button class="btn line" data-x>Cancelar</button></div></form>`;
document.body.appendChild(ov);const f=q('form'),g=n=>f.querySelector('[name='+n+']');g('n').focus();
const close=()=>ov.remove();q('[data-x]').onclick=close;ov.onclick=e=>{if(e.target==ov)close()};
f.onsubmit=e=>{e.preventDefault();if(f.dataset.sent)return;const p=PRODUCTS.find(x=>x.id==g('p').value),n=g('n').value.trim(),ad=g('e').value.trim(),co=g('c').value.trim(),t=g('t').value.trim(),qt=Math.floor(+g('q').value),err=m=>{q('.err').textContent=m};
if(n.length<2)return err('Informe seu nome.');if(ad.length<8)return err('Informe o endereço completo (rua, número e bairro).');if(t.replace(/\D/g,'').length<10)return err('Informe o telefone com DDD.');if(!(qt>=1))return err('Quantidade inválida.');
if(p.stock!=null&&qt>p.stock)return err(p.stock?'Só restam '+p.stock+' unidade(s).':'Produto esgotado.');
const m=`Olá, Warner! ${p.real?'Quero comprar':'Tenho interesse em'} na Barber Shopping:\n• Produto: ${p.name}${p.price?' ('+brl(p.price)+')':''} x${qt}\n• Nome: ${n}\n• Endereço: ${ad}\n• Complemento: ${co||'não informado'}\n• Número: ${t}\n${p.real?'Aguardo a confirmação do pedido e as instruções de pagamento.':'Pode me passar valores, tamanhos e disponibilidade?'}`;
f.dataset.sent=1;if(p.real)registrarPedido({id:oid,criadoEm:new Date().toISOString(),cliente:{nome:n,endereco:ad,complemento:co,telefone:t},itens:[{sku:p.id,produto:p.name,qtd:qt,preco:p.price}]});
window.open(wa(m),'_blank');
f.innerHTML=`<h3>Quase pronto!</h3><p class=mut>Abrimos o WhatsApp com a mensagem pronta. O pedido só vale depois que o Warner confirmar.</p><div class=sum>${m}</div><div class=row><a class="btn gold" href="${wa(m)}" target="_blank" rel="noopener">Abrir WhatsApp de novo</a><button type=button class="btn line" data-x>Fechar</button></div>`;q('[data-x]').onclick=close}}
/* ampliar fotos de certificados */
document.addEventListener('click',e=>{const f=e.target.closest('figure[data-zoom]');if(!f)return;const i=f.querySelector('img'),z=document.createElement('div');z.className='zoom';z.innerHTML=`<img src="${f.dataset.full||i.src}" alt="${i.alt}"><button class="btn gold" aria-label="Fechar">Fechar</button>`;z.onclick=()=>z.remove();document.body.appendChild(z)});

/* efeitos suaves: letras que entram, toque com ondinha e barra de progresso */
const RM=()=>window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
function lettersIn(root){if(!root||RM())return;const sel='.hero h1,.vt,.door h3,.soonbig h2';(root.matches&&root.matches(sel)?[root]:[...root.querySelectorAll(sel)]).forEach(el=>{if(el.dataset.ls)return;el.dataset.ls=1;el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType==3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(tok=>{if(!tok)return;if(/^\s+$/.test(tok)){f.appendChild(document.createTextNode(' '));return}const w=document.createElement('span');w.className='w';w.setAttribute('aria-hidden','true');[...tok].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.style.setProperty('--i',i++);s.textContent=ch;w.appendChild(s)});f.appendChild(w)});c.replaceWith(f)}else if(c.nodeType==1&&c.tagName!='BR')walk(c)})};walk(el)})}
document.addEventListener('pointerdown',e=>{if(RM())return;const t=e.target.closest&&e.target.closest('.btn,.opt,.chip,.door,.prod,.tabs a,.tabs button,.cc');if(!t||t.disabled)return;const r=t.getBoundingClientRect(),s=Math.max(r.width,r.height)*2,x=document.createElement('span');x.className='rp';x.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;t.appendChild(x);x.addEventListener('animationend',()=>x.remove())},{passive:true});
function initFx(){lettersIn(document.querySelector('.hero h1'));const sp=document.getElementById('sp');if(sp)addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;sp.style.transform='scaleX('+(m>0?Math.min(1,scrollY/m):0)+')'},{passive:true})}
document.addEventListener('DOMContentLoaded',()=>{initCookies();$('#bk')&&initSite();initFx()});
