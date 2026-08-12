// Dados fake das noticias
const noticias = [
  {
    tag: "Inscrições", 
    titulo: "Processo Seletivo RAITEC 2026.2 - Inscrições Abertas!", 
    desc: "Vem fazer parte do RAITEC e trabalhar com projetos reais.",
    imagem: "src/imagens/processo-seletivo.png"
  },
  {
    tag: "Feira das Profissões", 
    titulo: "RAITEC marca presença na Feira das Profissões da UFC 2026", 
    desc: "Nossa participação na feira das profissões foi um sucesso!",
    imagem: "src/imagens/feira-2025.png" 
  },
  {
    tag: "Robótica", 
    titulo: "Equipe RAITEC promove competição de robôs seguidores de linha", 
    desc: "Após meses de dedicação em 2 de outubro aconteceu o DTEC (Desafio Tecnologico)",
    imagem: "src/imagens/robo-vencedor.png"
  },
  {
    tag: "Oficina", 
    titulo: "Oficina: Monte o seu Robô Seguidor de Linha", 
    desc: "Aprenda do zero a montar e programar seu próprio robô.",
    imagem: "src/imagens/oficina-robo.png"
  },
]

// Preenche a lista de noticias
const lista = document.getElementById('lista-noticias');
noticias.forEach(n => {
  lista.innerHTML += `
    <div class="item-noticia">
      <img src="${n.imagem}" alt="${n.titulo}">
      <div class="info">
        <span class="tag">${n.tag}</span>
        <h3>${n.titulo}</h3>
        <p>${n.desc}</p>
      </div>
    </div>
  `
});

/// Pega a primeira como principal, as 2 seguintes como destaque
const noticiaPrincipal = noticias[0];
const destaques = noticias.slice(1, 3);

// Preenche a noticia principal
document.querySelector('.noticia-principal img').src = noticiaPrincipal.imagem;
document.querySelector('.noticia-principal h2').textContent = noticiaPrincipal.titulo;
document.querySelector('.noticia-principal p').textContent = noticiaPrincipal.desc;
document.querySelector('.noticia-principal .tag').textContent = noticiaPrincipal.tag;

// Preenche os 2 destaques
document.querySelectorAll('.noticia-destaque').forEach((el, i) => {
  el.querySelector('img').src = destaques[i].imagem;
  el.querySelector('h3').textContent = destaques[i].titulo;
  el.querySelector('.tag').textContent = destaques[i].tag;
});


// Preenche a sidebar "Viu Isso?" na pagina da noticia
const sidebar = document.getElementById('sidebar-lista');
if(sidebar){
  const outrasNoticias = [
    {titulo: "RAITEC vence hackathon da UFC", imagem: "imagens/hackathon.jpg"},
    {titulo: "Novo laboratório de IA é inaugurado", imagem: "imagens/lab-ia.jpg"},
    {titulo: "Alunos do RAITEC publicam artigo científico", imagem: "imagens/artigo.jpg"},
    {titulo: "Parceria com empresas de tecnologia", imagem: "imagens/parceria.jpg"},
  ]
  
  outrasNoticias.forEach(n => {
    sidebar.innerHTML += `
      <li>
        <a href="#">
          <img src="${n.imagem}" alt="${n.titulo}">
          <span>${n.titulo}</span>
        </a>
      </li>
    `
  });
}