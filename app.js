const whatsapp='https://wa.me/553194184748';
const contact=(service='')=>whatsapp+'?text='+encodeURIComponent(service?`Olá, Ester! Vim pelo site e gostaria de um orçamento para ${service}.`:'Olá, Ester! Vim pelo site e gostaria de saber mais sobre ensaios e coberturas.');
const photos={
'infantil-menino-oculos':['Menino de óculos e roupa preta sentado no chão do estúdio, sorrindo para a câmera',600,900],
'infantil-bebe-balanco':['Bebê de roupa verde de veludo sentado em um balanço de madeira no estúdio',900,600],
'infantil-recem-nascido':['Recém-nascido de touca dormindo enrolado em manta verde dentro de um aro de madeira',689,900],
'estudio-bebe-poltrona':['Bebê de macacão bege sentado em uma poltrona pequena, ao lado de um ursinho e uma luminária',720,900],
'aniversario-faiscas':['Mulher de blusa vinho sorrindo e segurando velas de faísca, com balões dourados e prateados ao fundo',643,900],
'aniversario-balao-40':['Mulher de vestido de paetês sorrindo entre balões prateados com o número 40, sob chuva de confete',900,720],
'aniversario-balao-30':['Mulher de roupa rosa sentada entre balões rosé, com o número 30 em balões acima dela',643,900],
'aniversario-infantil-confete':['Menino sentado no chão do estúdio com os braços para cima, em meio a confetes caindo',643,900],
'smash-banho-gargalhada':['Bebê de tiara de flores dando uma gargalhada dentro de uma banheira, em cenário de borboletas e flores',643,900],
'smash-bolo-verde':['Bebê de suspensório com o rosto sujo de glacê, segurando um bolo em forma de cupcake verde',600,900],
'smash-bolo-rosa':['Bebê com o rosto sujo de glacê sentado atrás de um bolo rosa decorado com flores',600,900],
'smash-vestido-poa':['Bebê de vestido vermelho de bolinhas sorrindo ao lado de um bolo, em cenário com balões vermelhos e dourados',600,900],
'familia-bebe-colo':['Casal abraçado sorrindo, com o bebê no colo da mãe, em ensaio de família no estúdio',720,900],
'familia-trio':['Mãe, pai e filho de roupas pretas abraçados e sorrindo em retrato de família no estúdio',900,720],
'familia-deitados':['Pai, mãe e filha deitados no chão do estúdio, um apoiado no outro, sorrindo',643,900],
'familia-abraco':['Mãe abraçando o filho por trás, os dois de olhos fechados e sorrindo',643,900],
'familia-casal-bebe':['Pai segurando o bebê sorridente enquanto a mãe olha para os dois',720,900],
'eventos-menina-bolo':['Menina de óculos com as mãos abertas perto do rosto, sorrindo ao lado do bolo de aniversário',900,600],
'eventos-familia-festa':['Pais erguendo a filha de vestido lilás diante da mesa decorada da festa de 1 ano',600,900],
'eventos-aniversario-adulto':['Mulher de vestido rosa batendo palmas ao lado do bolo de aniversário, com uma criança ao seu lado',600,900],
'eventos-casal-mesa':['Casal sorrindo de mãos dadas atrás da mesa do bolo, em salão com janelas e plantas',900,600],
'eventos-cha-revelacao':['Casal se abraçando entre faíscas e confete rosa em um chá revelação',900,720],
'eventos-bolhas':['Menina de blusa amarela fazendo bolhas de sabão em festa ao ar livre',900,600],
'externo-jardim':['Mulher de vestido branco entre folhagens, em ensaio ao ar livre com luz natural',720,900],
'externo-girassois':['Mulher de costas segurando girassóis, olhando por cima do ombro em ensaio ao ar livre',643,900],
'externo-balanco':['Menina de tiara de flores amarelas sentada em um balanço, sob o sol',600,900],
'externo-banco':['Mulher de vestido rosa deitada em um banco de madeira no parque, entre árvores',900,720],
'externo-menina-chapeu':['Menina de chapéu e roupa clara posando sob um túnel de folhagens, em ensaio ao ar livre',1000,1400],
'gestante-sorriso':['Gestante de top branco sorrindo com as mãos sobre a barriga, encostada em uma parede clara',600,900],
'gestante-penumbra':['Gestante de perfil em luz baixa, com as mãos na barriga, em retrato de estúdio',643,900],
'gestante-ar-livre':['Gestante de vestido preto sorrindo com a mão na barriga, entre árvores e luz do sol',720,900],
'gestante-vestido-vermelho':['Gestante de vestido vermelho longo abraçada pelo companheiro em ensaio de estúdio',720,900],
'gestante-revelacao':['Casal sorrindo de camisetas manchadas de tinta azul, com as mãos sobre a barriga da gestante',720,900],
'casal-estudio':['Casal abraçado de testas encostadas e olhos fechados em ensaio de estúdio',643,900],
'casal-abraco':['Casal abraçado e sorrindo em ensaio de estúdio com fundo claro',643,900],
'casal-parque':['Casal se beijando encostado em uma árvore, à beira de um lago no parque',643,900],
'casal-preto-branco':['Retrato em preto e branco de casal com os rostos próximos e as mãos entrelaçadas',688,900],
'corporativo-retrato':['Mulher de óculos e blusa preta de braços cruzados, sorrindo em retrato profissional',643,900],
'corporativo-blazer-branco':['Mulher de blazer branco sorrindo em retrato profissional com fundo cinza',720,900],
'corporativo-engenharia':['Homem de blazer azul segurando capacete e projeto enrolado, em retrato profissional',643,900],
'corporativo-escritorio':['Mulher de blazer verde sentada à mesa com notebook, em retrato profissional',643,900],
'batizado-agua':['Padre derramando água sobre a cabeça do bebê na pia batismal, com a mãe ao lado',600,900],
'batizado-familia':['Mãe sorrindo enquanto segura o bebê durante o batizado, com padre e família em volta',900,600],
'batizado-igreja':['Família e padrinhos reunidos em volta da pia batismal durante a cerimônia na igreja',900,575],
'batizado-padrinhos':['Padre derramando água na cabeça do bebê, acompanhado pela mãe e pela madrinha',680,900],
'estudio-menina-sentada':['Menina de cabelos longos e conjunto xadrez sentada no estúdio, com a mão no rosto',643,900],
'estudio-retrato-feminino':['Mulher de roupa bege posando em estúdio com fundo claro e balões prateados',643,900],
'hero-bebe-festa-1-ano':['Bebê de suspensório engatinhando e sorrindo no chão da festa de 1 ano, com decoração de selva ao fundo',933,1400],
'festa-menina-vestido-azul':['Menina de vestido azul de princesa sorrindo diante da mesa decorada da sua festa',600,900],
'festa-abraco-mae-filha':['Mãe abraçando a filha de vestido lilás durante a festa de aniversário',592,900],
'festa-menina-fantasia':['Menina fantasiada de princesa na festa infantil, em cenário colorido de floresta',600,900],
'festa-bebe-mesa-bolo':['Bebê de suspensório sorrindo no chão da festa de 1 ano, diante da mesa decorada com tema de selva',600,900],
'festa-menina-baloes-rosa':['Menina de vestido pink sorrindo entre balões rosa na festa de aniversário',600,900],
'aniversario-infantil-balao-10':['Menina de roupa verde sentada entre balões dourados com o número 10',643,900],
'aniversario-infantil-balao-5':['Menino fantasiado de super-herói ao lado de um balão prateado com o número 5',643,900],
'revelacao-familia-barriga':['Casal e filha de camisetas manchadas de tinta rosa, com as mãos na barriga da mãe, no chá revelação',600,900],
'revelacao-confete-azul':['Casal sorrindo abraçado sob confete azul no chá revelação',720,900],
'revelacao-confete-rosa':['Família celebrando com confete rosa e letras de bebê no chá revelação',643,900],
'mesversario-bebe-nuvens':['Bebê deitado em cenário azul de céu e nuvens, segurando o cordão de balões, ao lado do número 2',900,600],
'mesversario-bebe-boia':['Bebê sorrindo deitado em uma boia de tubarão sobre fundo de piscina',900,600],
'mesversario-menina-baloes':['Menina de roupa azul sentada entre almofadas e balões coloridos em ensaio temático',720,900],
'smash-bolo-cupcake-rosa':['Bebê de vestido rosa com o rosto sujo de glacê ao lado de um bolo cupcake, em cenário de balões rosa e dourados',643,900],
'smash-fazendinha':['Bebê com glacê nas mãos e no rosto, sentado em cenário de fazendinha',600,900],
'hero-menina-confete':['Menina de cabelos longos soprando confete prateado em direção à câmera, em ensaio de estúdio',1000,1400],
natal:['Mulher com câmera fotográfica em cenário de Natal, entre árvores decoradas',196,262]
};
const src=name=>`assets/${name}.${name==='natal'?'webp':'jpg'}`;
const items=[
{title:'Chá revelação',type:'Cobertura da surpresa',filter:'primeiro-ano',image:'revelacao-familia-barriga',photos:['revelacao-familia-barriga','revelacao-confete-azul','revelacao-confete-rosa','eventos-cha-revelacao'],description:'O momento de descobrir junto com a família. Informe a data, o local e a proposta do chá para consultar a cobertura.'},
{title:'Gestante',type:'A espera de uma nova vida',filter:'primeiro-ano',image:'gestante-sorriso',photos:['gestante-sorriso','gestante-penumbra','gestante-ar-livre','gestante-vestido-vermelho','gestante-revelacao'],description:'Uma nova fase merece ser lembrada. Converse sobre as opções de ensaio gestante em estúdio ou ao ar livre e sobre o pacote Doce Espera.'},
{title:'Mêsversário',type:'Um registro a cada mês',filter:'primeiro-ano',image:'infantil-recem-nascido',photos:['infantil-recem-nascido','mesversario-bebe-nuvens','infantil-bebe-balanco','mesversario-bebe-boia','estudio-bebe-poltrona'],description:'Do 1º ao 12º mês, um ensaio para cada fase do primeiro ano. Pergunte sobre o pacote Meu Primeiro Ano e os cenários disponíveis.'},
{title:'Smash the Cake',type:'O primeiro bolo',filter:'primeiro-ano',image:'smash-banho-gargalhada',photos:['smash-banho-gargalhada','smash-bolo-verde','smash-bolo-rosa','smash-vestido-poa','smash-bolo-cupcake-rosa','smash-fazendinha'],description:'Uma experiência para registrar as descobertas do primeiro aniversário com leveza e paciência. Consulte cenários, referências e o que está incluído na produção.'},
{title:'Batizado',type:'Fé, família & novos começos',filter:'festas',image:'batizado-agua',photos:['batizado-agua','batizado-familia','batizado-igreja','batizado-padrinhos'],description:'Um momento de fé e encontro em família. Informe a data, o local e os detalhes do batizado para consultar a cobertura.'},
{title:'Festa infantil',type:'Cobertura completa da festa',filter:'festas',image:'festa-menina-vestido-azul',photos:['festa-menina-vestido-azul','eventos-familia-festa','festa-abraco-mae-filha','festa-menina-fantasia','festa-bebe-mesa-bolo','festa-menina-baloes-rosa','eventos-menina-bolo','eventos-bolhas'],description:'Da decoração aos abraços, a festa inteira registrada com atenção às crianças e à família. Conte a data, o local e o tema para receber uma proposta.'},
{title:'Aniversário infantil',type:'Ensaio de aniversário no estúdio',filter:'ensaios',image:'aniversario-infantil-balao-10',photos:['aniversario-infantil-balao-10','aniversario-infantil-balao-5','aniversario-infantil-confete','hero-menina-confete'],description:'Um ensaio para celebrar cada novo ano, do primeiro aos 15. Vamos conversar sobre cenário, tema e roupas.'},
{title:'Ensaio infantil',type:'Infância & descobertas',filter:'ensaios',image:'infantil-menino-oculos',photos:['infantil-menino-oculos','estudio-menina-sentada','mesversario-menina-baloes','externo-balanco','externo-menina-chapeu'],description:'Retratos, sorrisos e descobertas para guardar as fases da infância, em estúdio ou ao ar livre, no tempo de cada criança.'},
{title:'Família',type:'Quem faz parte da sua vida',filter:'ensaios',image:'familia-bebe-colo',photos:['familia-bebe-colo','familia-casal-bebe','familia-trio','familia-deitados','familia-abraco'],description:'Fotografias para guardar a história da sua família. Combine antecipadamente quem será fotografado e se o ensaio será em estúdio ou ao ar livre.'},
{title:'Aniversário adulto',type:'Ensaios e festas',extra:true,image:'aniversario-faiscas',photos:['aniversario-faiscas','aniversario-balao-40','aniversario-balao-30','eventos-aniversario-adulto','eventos-casal-mesa'],description:'Ensaios de aniversário no estúdio e cobertura de festas para adultos. Conte a data e a proposta para receber um orçamento.'},
{title:'Casal',type:'Histórias a dois',extra:true,image:'casal-estudio',photos:['casal-estudio','casal-abraco','casal-parque','casal-preto-branco'],description:'Um registro da história que vocês vivem juntos, em estúdio ou ao ar livre.'},
{title:'Ao ar livre',type:'Luz natural',extra:true,image:'externo-jardim',photos:['externo-jardim','externo-girassois','externo-banco'],description:'Um ensaio fora do estúdio, com a luz natural e o cenário fazendo parte da história.'},
{title:'Corporativo',type:'Imagem profissional',extra:true,image:'corporativo-retrato',photos:['corporativo-retrato','corporativo-blazer-branco','corporativo-engenharia','corporativo-escritorio'],description:'Fotografia para a sua apresentação profissional. Conte como pretende usar as imagens e solicite um orçamento.'},
{title:'Natal',type:'Ensaio de fim de ano',extra:true,image:'natal',photos:['natal'],description:'Fotografias para guardar uma época especial do ano. Consulte cenários, datas e disponibilidade dos ensaios de Natal.'}
];
const grid=document.querySelector('#portfolio-grid');
function card(item,target){const b=document.createElement('article');b.className='portfolio-card';b.innerHTML=`<div class="card-photo ${item.image?'':'typographic'}">${item.image?`<img src="${src(item.image)}" alt="${photos[item.image][0]}" width="${photos[item.image][1]}" height="${photos[item.image][2]}" loading="lazy">`:`<span class="symbol" aria-hidden="true">${item.symbol}</span><strong>${item.title}</strong><small>CONHEÇA AS POSSIBILIDADES</small>`}</div><div class="card-caption"><h3><button type="button" class="card-open" aria-haspopup="dialog">${item.title}</button></h3><span aria-hidden="true">↗</span></div><p class="card-type">${item.type}</p>`;b.querySelector('.card-open').addEventListener('click',()=>openGallery(item));target.append(b);}
function render(filter='todos'){grid.innerHTML='';items.filter(i=>!i.extra&&(filter==='todos'||i.filter===filter)).forEach(i=>card(i,grid));}
const extraGrid=document.querySelector('#secondary-grid');if(extraGrid)items.filter(i=>i.extra).forEach(i=>card(i,extraGrid));
const dialog=document.querySelector('#gallery');let lastFocus;
function openGallery(item){lastFocus=document.activeElement;document.querySelector('#gallery-title').textContent=item.title;document.querySelector('#gallery-description').textContent=item.description;const box=document.querySelector('#gallery-images');box.innerHTML='';item.photos.forEach(name=>{const img=document.createElement('img');img.src=src(name);img.alt=photos[name][0];img.width=photos[name][1];img.height=photos[name][2];img.loading='lazy';box.append(img)});if(!item.photos.length){const p=document.createElement('p');p.textContent='Peça uma seleção de referências pelo WhatsApp.';box.append(p)}document.querySelector('#gallery-contact').href=contact(item.title.toLowerCase());dialog.showModal();document.body.classList.add('modal-open');}
function closeGallery(){dialog.close();}
document.querySelector('.close-dialog').addEventListener('click',closeGallery);dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');lastFocus?.focus()});dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeGallery()}});
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render(b.dataset.filter)}));
document.querySelectorAll('.wa').forEach(a=>{a.href=contact(a.dataset.service);a.target='_blank';a.rel='noopener noreferrer'});
const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#menu-principal');function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');menu.textContent=open?'×':'☰'}menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
['festa-menina-vestido-azul','smash-banho-gargalhada','gestante-sorriso','mesversario-bebe-nuvens','batizado-familia','festa-abraco-mae-filha','aniversario-infantil-balao-10','revelacao-confete-azul','familia-casal-bebe'].forEach((name,i)=>{const a=document.createElement('a');a.href='https://www.instagram.com/tetyalves_g/';a.target='_blank';a.rel='noopener noreferrer';a.setAttribute('aria-label',`Ver o Instagram de Ester Alves, @tetyalves_g, foto ${i+1}`);a.innerHTML=`<img src="${src(name)}" alt="${photos[name][0]}" width="${photos[name][1]}" height="${photos[name][2]}" loading="lazy">`;document.querySelector('#instagram-grid').append(a)});
document.querySelector('#year').textContent=new Date().getFullYear();render();
