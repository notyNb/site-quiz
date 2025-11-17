/* Quiz JS - atualizado: barra de progresso, relatório final e animações */

// Perguntas (expandidas) - você pode editar ou adicionar mais
const perguntas = [
  { pergunta: "O que é economia sustentável?", opcoes: [
      "Um modelo que prioriza apenas economia de dinheiro",
      "Um modelo que equilibra economia, meio ambiente e sociedade",
      "Um conjunto de regras sobre reciclagem"
    ], correta: 1 },
  { pergunta: "Qual lâmpada consome menos energia?", opcoes: ["Incandescente", "Fluorescente", "LED"], correta: 2 },
  { pergunta: "Qual prática reduz o consumo energético?", opcoes: [
      "Deixar aparelhos no modo stand-by",
      "Aproveitar luz natural",
      "Usar lâmpadas mais antigas"
    ], correta: 1 },
  { pergunta: "O selo Procel ajuda a identificar o quê?", opcoes: [
      "A cor do produto",
      "A eficiência energética do aparelho",
      "O preço mais barato"
    ], correta: 1 },
  { pergunta: "Trocar lâmpadas por LED traz qual benefício imediato?", opcoes: [
      "Redução de consumo e custo",
      "Aumento do consumo",
      "Mais manutenção"
    ], correta: 0 }
];

let indice = -1;
let pontos = 0;
let respostasUsuario = [];

// Cria/insere barra de progresso e estilo dinâmico (se ainda não existir)
(function injectProgressBarAndStyles(){
  const head = document.head || document.getElementsByTagName('head')[0];
  // CSS dinâmico para animações e barra
  const style = document.createElement('style');
  style.id = 'quiz-dynamic-styles';
  style.textContent = `
    .progress-wrap{width:100%;background:#e6f0e6;border-radius:10px;height:14px;overflow:hidden;margin:10px 0}
    .progress-bar{height:100%;width:0%;background:linear-gradient(90deg,#2e7d32,#66bb6a);transition:width 600ms ease}
    .opcao{background:#dfeee0;margin:10px 0;padding:12px;border-radius:8px;cursor:pointer;transition:transform 180ms ease, background 180ms}
    .opcao:hover{transform:translateY(-3px)}
    .opcao.selected{background:#c8e6c9;transform:scale(1.02)}
    .opcao.correct{box-shadow:0 6px 18px rgba(46,125,50,0.12);border:1px solid #2e7d32}
    .opcao.wrong{opacity:0.6;text-decoration:line-through}
    .fade-in{animation:fadeIn 360ms ease}
    @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
    .report-box{background:#fffbe6;padding:12px;border-radius:8px;margin-top:12px;border:1px solid #f0e68c}
  `;
  head.appendChild(style);

  // cria a barra de progresso no topo do quiz, se não existir
  const container = document.querySelector('.container');
  if(container && !document.getElementById('progressWrap')){
    const wrap = document.createElement('div');
    wrap.id = 'progressWrap';
    wrap.className = 'progress-wrap';
    wrap.innerHTML = '<div id="progressBar" class="progress-bar"></div>';
    container.insertBefore(wrap, container.firstChild.nextSibling);
  }
})();

function proximaPergunta() {
  indice++;
  const quiz = document.getElementById("quiz");
  const btn = document.getElementById("btn");
  const resultado = document.getElementById("resultado");

  // se já acabou
  if (indice >= perguntas.length) {
    quiz.innerHTML = "";
    btn.style.display = "none";
    resultado.innerHTML = `Você acertou ${pontos} de ${perguntas.length} perguntas!`;
    mostrarRelatorioFinal();
    return;
  }

  // mostra a pergunta
  const q = perguntas[indice];
  quiz.innerHTML = `<h2 class='fade-in'>${q.pergunta}</h2>`;
  q.opcoes.forEach((op, i) => {
    const opcao = document.createElement('div');
    opcao.className = 'opcao fade-in';
    opcao.tabIndex = 0;
    opcao.setAttribute('role','button');
    opcao.innerText = op;
    opcao.onclick = () => selecionarOpcao(i, opcao);
    opcao.onkeypress = (e) => { if(e.key === 'Enter') selecionarOpcao(i, opcao); };
    quiz.appendChild(opcao);
  });

  btn.innerText = "Próxima";
  atualizarBarraProgresso();
}

function selecionarOpcao(i, elemento){
  // evita múltiplos cliques
  if(elemento.classList.contains('selected')) return;
  // marca a seleção visualmente
  const opcoes = Array.from(document.querySelectorAll('.opcao'));
  opcoes.forEach(o=>o.classList.remove('selected'));
  elemento.classList.add('selected');

  // registra resposta do usuário
  respostasUsuario[indice] = i;

  // checa resposta e mostra feedback rápido
  const correta = perguntas[indice].correta;
  if(i === correta){
    pontos++;
    elemento.classList.add('correct');
  } else {
    elemento.classList.add('wrong');
    // destaca a correta
    const opcoesEls = document.querySelectorAll('.opcao');
    if(opcoesEls[correta]) opcoesEls[correta].classList.add('correct');
  }

  // animação breve antes de passar
  setTimeout(()=>{
    proximaPergunta();
  }, 900);
}

function atualizarBarraProgresso(){
  const prog = document.getElementById('progressBar');
  const percent = Math.round((indice+1) / perguntas.length * 100);
  if(prog) prog.style.width = percent + '%';
}

function mostrarRelatorioFinal(){
  const container = document.querySelector('.container');
  const box = document.createElement('div');
  box.className = 'report-box';
  const acertos = pontos;
  const total = perguntas.length;
  // resumo das respostas
  let detalhe = `<strong>Relatório Final</strong><br>Total: ${acertos}/${total} acertos<br><br>`;
  detalhe += '<ol>';
  perguntas.forEach((p, idx) => {
    const resp = respostasUsuario[idx] !== undefined ? p.opcoes[respostasUsuario[idx]] : 'Sem resposta';
    const certo = p.opcoes[p.correta];
    detalhe += `<li><strong>${p.pergunta}</strong><br>Resposta: ${resp} — Correta: ${certo}</li>`;
  });
  detalhe += '</ol>';
  box.innerHTML = detalhe;
  container.appendChild(box);

  // botão para exportar relatório
  const btnExport = document.createElement('button');
  btnExport.innerText = 'Exportar relatório (TXT)';
  btnExport.style.marginTop = '10px';
  btnExport.onclick = exportarRelatorio;
  container.appendChild(btnExport);

  // sugestão de ações locais de economia sustentável
  const sugest = document.createElement('div');
  sugest.style.marginTop='12px';
  sugest.innerHTML = '<em>Sugestões:</em> Trocar lâmpadas para LED; aproveitar iluminação natural; desconectar aparelhos em stand-by; verificar selo Procel ao substituir eletrodomésticos.';
  container.appendChild(sugest);
}

function exportarRelatorio(){
  const timestamp = new Date().toLocaleString('pt-BR');
  let text = `Relatório do Quiz - Economia Sustentável
Data: ${timestamp}

`;
  text += `Pontuação: ${pontos} / ${perguntas.length}

Detalhes:
`;
  perguntas.forEach((p, idx) =>{
    const resp = respostasUsuario[idx] !== undefined ? p.opcoes[respostasUsuario[idx]] : 'Sem resposta';
    const certo = p.opcoes[p.correta];
    text += `${idx+1}. ${p.pergunta}
   Resposta: ${resp}
   Correta: ${certo}

`;
  });

  const blob = new Blob([text], {type: 'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'relatorio_quiz_economia_sustentavel.txt';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

// inicia ao carregar
window.addEventListener('load', ()=>{
  const btn = document.getElementById('btn');
  btn.addEventListener('click', ()=>{
    // se botão diz 'Começar' e indice ainda -1, inicia
    if(indice === -1){
      proximaPergunta();
    }
  });
});
