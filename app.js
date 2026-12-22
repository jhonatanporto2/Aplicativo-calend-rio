const M=['Janeiro','Fevereiro','Março','Abril','Maio','Junho','Julho','Agosto','Setembro','Outubro','Novembro','Dezembro'];
const base=Date.UTC(2026,11,22);
const num=(a,m,d)=>Math.round((Date.UTC(a,m,d)-base)/864e5);
const trabalha=(a,m,d)=>Math.abs(num(a,m,d))%2===0;
const $=id=>document.getElementById(id);
const n=new Date();
let a=n.getFullYear(),m=n.getMonth();

const FOTOS={
w:[['1000608047.jpg','Uniforme no corpo, missão aceita',30],['1000608058.jpg','Modo agente secreto: ativado',40],['1000608064.jpg','O chefe de olho em você. O chefe: você',40],['1000608044.jpg','Cara de quem ouviu o despertador',35],['1000608061.jpg','Joinha no espelho: bora!',30]],
f:[['1000608053.jpg','Meta do dia: nível gato',55],['1000608038.jpg','Soneca em qualquer lugar é talento',40],['1000608050.jpg','Sua assistente de folga aprova',50],['1000608055.jpg','Shape de folga: cuide do corpo',35],['1000608041.jpg','Só abrindo um olho hoje',50]]};

const FRASES={
w:['Cada turno feito é um passo para o que você quer.','Disciplina hoje, tranquilidade amanhã.','Faça o simples bem feito.','Seu esforço constrói sua história.','Um plantão de cada vez.','Quem se dedica deixa marca.','Comece com calma e termine com orgulho.','Hoje é dia de mostrar do que você é capaz.','Constância vence pressa.','Trabalhe com atenção e volte com a cabeça erguida.','Todo dia é chance de aprender algo.','Sua presença faz diferença na equipe.','Coragem, a folga já é amanhã.','Respeito se conquista nos detalhes.','Força, foco e bom humor.','O que você planta hoje, colhe depois.','Você já venceu dias difíceis antes.'],
f:['Descansar também é produtivo.','Hoje o tempo é seu.','Recarregue sem culpa.','A vida acontece também fora do trabalho.','Pausa boa é força para o próximo turno.','Faça algo que te faça sorrir.','Você trabalhou, agora aproveite.','Devagar também é um bom ritmo.','Um dia leve vale ouro.','Cuide de quem cuida de tudo: você.','Junte boas memórias hoje.','Folga é investimento em você.','Respire fundo e desacelere.','Esteja presente com quem você gosta.','Pequenos prazeres contam muito.','Seu corpo agradece o descanso.','Hoje, a prioridade é ficar bem.']};

const DICAS={
w:['Separe uniforme e crachá antes de sair.','Leve uma garrafa de água e beba aos poucos.','Faça uma refeição reforçada antes do turno.','Chegue alguns minutos mais cedo.','Alongue pernas e costas nas pausas.','Se algo te estressar, respire antes de responder.','Use calçado confortável.','Deixe o celular carregado.','Leve um lanche simples, como uma fruta.','Ao chegar em casa, desligue do trabalho e durma bem.','Cumprimente a equipe: o clima melhora.'],
f:['Durma um pouco mais, mas não troque o dia pela noite.','Pegue um pouco de sol pela manhã.','Faça uma caminhada ou um treino leve.','Ligue para alguém querido.','Resolva uma pendência pequena e curta o resto.','Brinque com os bichos de casa.','Deixe tudo pronto para o turno de amanhã.','Reserve uma hora longe das telas.','Prepare uma comida que você gosta.','Confira suas contas e planeje o mês.','Veja um filme sem pressa.','Hidrate-se mesmo em casa.','Durma cedo para começar bem amanhã.']};

function info(a,m,d){
  const k=trabalha(a,m,d)?'w':'f',i=Math.floor((num(a,m,d)+1000)/2);
  const pick=l=>l[i%l.length];
  return{k,foto:pick(FOTOS[k]),frase:pick(FRASES[k]),dica:pick(DICAS[k])};
}
function abrir(a,m,d){
  const x=info(a,m,d);
  $('foto').src=x.foto[0];
  $('foto').style.objectPosition='50% '+x.foto[2]+'%';
  $('dt').textContent=`${d} de ${M[m].toLowerCase()} de ${a}`;
  $('tp').textContent=x.k==='w'?'Dia de trabalho':'Dia de folga';
  $('tp').className='tag '+x.k;
  $('leg').textContent=x.foto[1];
  $('fr').textContent=x.frase;
  $('co').textContent='Conselho: '+x.dica;
  if(d===17)$('co').textContent+=x.k==='w'?' ❤️ Hoje é mais um mês de namoro! Mande uma mensagem carinhosa antes do turno e combinem de comemorar na próxima folga.':' ❤️ Hoje é mais um mês de namoro! Aproveite a folga para preparar uma surpresa e passar um tempo com ela.';
  $('dlg').showModal();
}
function desenhar(){
  if(a<2026){a=2026;m=0}
  if(a>2027){a=2027;m=11}
  const h=new Date();
  const hi=info(h.getFullYear(),h.getMonth(),h.getDate());
  $('hoje').className=hi.k;
  $('hoje').innerHTML=`<img src="${hi.foto[0]}" alt=""><span><small>Hoje, ${h.getDate()} de ${M[h.getMonth()].toLowerCase()}</small>${hi.k==='w'?'Dia de trabalho':'Dia de folga'}<small>Toque para ver a frase do dia</small></span>`;
  $('ant').disabled=a===2026&&m===0;
  $('prox').disabled=a===2027&&m===11;
  $('mes').textContent=`${M[m]} de ${a}`;
  let s=['Dom','Seg','Ter','Qua','Qui','Sex','Sáb'].map(x=>`<b>${x}</b>`).join('');
  s+='<span></span>'.repeat(new Date(a,m,1).getDay());
  const total=new Date(a,m+1,0).getDate();
  let t=0;
  for(let d=1;d<=total;d++){
    const x=trabalha(a,m,d);
    if(x)t++;
    const hj=a===h.getFullYear()&&m===h.getMonth()&&d===h.getDate();
    s+=`<button data-d="${d}" class="d ${x?'w':'f'}${hj?' t':''}">${d}<small>${x?'Trab.':'Folga'}</small>${d===17?'<small>❤️</small>':''}</button>`;
  }
  $('cal').innerHTML=s;
  $('res').textContent=`${t} dias de trabalho e ${total-t} de folga neste mês`;
}
function mover(p){
  const x=new Date(a,m+p,1);
  a=x.getFullYear();m=x.getMonth();
  desenhar();
}
$('fechar').onclick=()=>$('dlg').close();
$('dlg').onclick=e=>{if(e.target===$('dlg'))$('dlg').close()};
$('cal').onclick=e=>{const b=e.target.closest('button[data-d]');if(b)abrir(a,m,+b.dataset.d)};
$('hoje').onclick=()=>{const h=new Date();if(h.getFullYear()>=2026&&h.getFullYear()<=2027)abrir(h.getFullYear(),h.getMonth(),h.getDate())};
$('ant').onclick=()=>mover(-1);
$('prox').onclick=()=>mover(1);
$('ir').onclick=()=>{const h=new Date();a=h.getFullYear();m=h.getMonth();desenhar()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)desenhar()});
desenhar();
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');