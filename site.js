{
  const WA='https://wa.me/5585988716021?text=', $=id=>document.getElementById(id);
  $('ano').textContent=new Date().getFullYear();
  const zap=raiz=>raiz.querySelectorAll('a[data-z]').forEach(a=>{
    a.href=WA+encodeURIComponent('Olá, Roberto! Vim pelo seu site. '+a.dataset.z); a.target='_blank'; a.rel='noopener';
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

  /* Formulário: monta a mensagem, sem guardar nada */
  if($('cf')){
    const campos=['f-nome','f-ativ','f-sit','f-msg'], v=id=>$(id).value.trim();
    const montar=()=>{
      const l=['Olá, Roberto! Vim pelo seu site.'];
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
