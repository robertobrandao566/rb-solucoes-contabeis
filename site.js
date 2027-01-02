{
  const WA='https://wa.me/5585988716021?text=', $=id=>document.getElementById(id);
  $('ano').textContent=new Date().getFullYear();
  const zap=raiz=>raiz.querySelectorAll('a[data-z]').forEach(a=>{
    a.href=WA+encodeURIComponent('Olá! Vim pelo site da RB Soluções Contábeis. '+a.dataset.z); a.target='_blank'; a.rel='noopener';
  });

  zap(document);

  const menu=document.querySelector('.menu');
  if(menu){
    menu.addEventListener('click',e=>{if(e.target.closest('a'))menu.open=false});
    document.addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false});
    document.addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false});
  }

  if($('agenda')){
  /* Dias sem expediente bancário: fim de semana, feriados nacionais, Carnaval, Sexta-feira Santa, Corpus Christi e 31/12 */
  const soma=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);
  const pascoa=a=>{const b=a%19,c=Math.floor(a/100),e=a%100,f=Math.floor(c/4),g=c%4,h=Math.floor((c+8)/25),i=Math.floor((c-h+1)/3),j=(19*b+c-f-i+15)%30,k=Math.floor(e/4),l=e%4,m=(32+2*g+2*k-j-l)%7,n=Math.floor((b+11*j+22*m)/451),o=j+m-7*n+114;return new Date(a,Math.floor(o/31)-1,o%31+1)};
  const fixos=['1-1','4-21','5-1','9-7','10-12','11-2','11-15','11-20','12-25','12-31'];
  const util=d=>{
    if(d.getDay()%6===0||fixos.includes((d.getMonth()+1)+'-'+d.getDate()))return false;
    const p=pascoa(d.getFullYear());
    return ![-48,-47,-2,60].some(n=>soma(p,n).getTime()===d.getTime());
  };
  const ajusta=(d,passo)=>{while(passo&&!util(d))d=soma(d,passo);return d};
  const agora=new Date(), hoje=new Date(agora.getFullYear(),agora.getMonth(),agora.getDate());
  const A=hoje.getFullYear(), M=hoje.getMonth();
  const proximo=f=>{for(let k=0;k<3;k++){const d=f(k);if(d>=hoje)return d}};
  const mensal=(dia,passo)=>proximo(k=>ajusta(new Date(A,M+k,dia),passo));
  const anual=(mes,dia)=>proximo(k=>new Date(A+k,mes,dia));
  const itens=[
    ['INSS do autônomo','Quem recolhe por conta própria',mensal(15,1)],
    ['DAS (MEI e Simples)','Referente ao mês anterior',mensal(20,1)],
    ['FGTS Digital','Para quem tem empregado',mensal(20,-1)],
    ['Carnê-leão','Recebimentos de pessoa física no mês anterior',proximo(k=>ajusta(new Date(A,M+k+1,0),-1))],
    ['DEFIS','Declaração anual da empresa do Simples',anual(2,31)],
    ['DASN-SIMEI','Declaração anual do MEI',anual(4,31)]
  ].sort((a,b)=>a[2]-b[2]).slice(0,6);
  const mes=['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'], z=n=>String(n).padStart(2,'0');
  $('agenda').innerHTML=itens.map(([n,o,d])=>'<li><time datetime="'+d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate())+'">'+d.getDate()+' '+mes[d.getMonth()]+'</time>'+n+'</li>').join('');
  }

  /* Calculadoras: tudo no aparelho de quem usa */
  const num=t=>{t=String(t).replace(/[^\d.,]/g,'');if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(t))t=t.replace(/\./g,'');return t===''||isNaN(t)?null:+t};
  const rs=v=>v.toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:v%1?2:0,minimumFractionDigits:v%1?2:0});
  const pc=v=>(v*100).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%';
  const milhar=e=>{const v=num(e.target.value);if(v!==null)e.target.value=v.toLocaleString('pt-BR',{maximumFractionDigits:2})};
  if($('m-val')){
    const H=new Date(), ano=H.getFullYear(), cheio=ano<2027?81000:ano===2027?110000:140000; /* LC 238/2026 */
    const nomes=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
    $('m-ano').textContent=ano;
    $('m-ini').innerHTML='<option value="0">Antes de '+ano+'</option>'+nomes.slice(0,H.getMonth()+1).map((n,i)=>'<option value="'+i+'">'+n[0].toUpperCase()+n.slice(1)+' de '+ano+'</option>').join('');
    const mei=()=>{
      const lim=Math.round(cheio/12*(12-$('m-ini').value)), v=num($('m-val').value), r=$('m-res');
      if(v===null){r.innerHTML='<strong>'+rs(lim)+'</strong><p>é o seu limite em '+ano+'. Digite quanto já faturou.</p>';return}
      const p=v/lim, falta=lim-v, meses=12-H.getMonth();
      r.innerHTML='<strong>'+(falta>=0?rs(falta):rs(-falta))+'</strong><p>'+(falta>=0?'ainda cabem no ano, de um limite de '+rs(lim)+(meses>1?'. Dá '+rs(Math.round(falta/meses))+' por mês até dezembro':'')+'.':'acima do limite de '+rs(lim)+(p<=1.2?'. Até 20% acima, a mudança para microempresa vale a partir de janeiro.':'. Acima de 20%, a mudança vale desde o começo do ano ou da abertura. Fale com a gente logo.'))+'</p><div class="ba"><i class="'+(p>1?'r':p>=.8?'a':'')+'" style="width:'+Math.min(100,p*100)+'%"></i></div><p>'+pc(p)+' do limite usado</p>';
    };
    $('m-val').addEventListener('input',mei);$('m-ini').addEventListener('change',mei);$('m-val').addEventListener('change',milhar);mei();
  }
  if($('r-fat')){
    const F=[180000,360000,720000,1800000,3600000,4800000];
    const A6=[2027,2028].includes(new Date().getFullYear())?.1:0; /* LC 214/2025: a 6ª faixa cai 0,1 ponto em 2027 e 2028 */
    const T={III:[[6,0],[11.2,9360],[13.5,17640],[16,35640],[21,125640],[33-A6,648000]],V:[[15.5,0],[18,4500],[19.5,9900],[20.5,17100],[23,62100],[30.5-A6,540000]]};
    const aliq=(a,f)=>{const [n,d]=T[a][F.findIndex(x=>f<=x)];return (f*n/100-d)/f};
    const fr=()=>{
      const f=num($('r-fat').value), g=num($('r-fol').value), r=$('r-res');
      if(!f||g===null){r.innerHTML='<strong>28%</strong><p>é o mínimo de folha sobre o faturamento para usar o Anexo III, que tem imposto menor.</p>';return}
      if(f>4800000){r.innerHTML='<p>Acima de R$ 4,8 milhões por ano a empresa não fica no Simples Nacional.</p>';return}
      const x=g/f, min=Math.round(f*28)/100, ok=g>=min;
      r.innerHTML='<strong>'+pc(x)+'</strong><p>'+(ok?'Você está no <b>Anexo III</b>, com alíquota de cerca de <b>'+pc(aliq('III',f))+'</b>. No Anexo V seria '+pc(aliq('V',f))+'.':'Você está no <b>Anexo V</b>, com alíquota de cerca de <b>'+pc(aliq('V',f))+'</b>. Para ir ao Anexo III ('+pc(aliq('III',f))+'), faltam '+rs(Math.ceil(min-g))+' de folha em 12 meses. Antes de mudar o pró-labore, é preciso somar o INSS e o IR dele.')+'</p>';
    };
    ['r-fat','r-fol'].forEach(k=>{$(k).addEventListener('input',fr);$(k).addEventListener('change',milhar)});fr();
  }

  /* Formulário: monta a mensagem, sem guardar nada */
  if($('cf')){
    const campos=['f-nome','f-ativ','f-sit','f-msg'], v=id=>$(id).value.trim();
    const montar=()=>{
      const l=['Olá! Vim pelo site da RB Soluções Contábeis.'];
      if(v('f-nome'))l.push('Nome: '+v('f-nome'));
      if(v('f-ativ'))l.push('O que faço: '+v('f-ativ'));
      l.push('Situação: '+v('f-sit'));
      if(v('f-msg'))l.push('Preciso de: '+v('f-msg'));
      $('f-send').href=WA+encodeURIComponent(l.join('\n'));
    };
    campos.forEach(id=>{$(id).addEventListener('input',montar);$(id).addEventListener('change',montar)});
    $('cf').addEventListener('submit',e=>e.preventDefault());
    montar();
  }
}
