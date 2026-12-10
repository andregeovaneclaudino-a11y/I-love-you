// Função executada quando o usuário clica no botão "Descubra o que é"
function revelarSurpresa() {
  // Busca o botão pelo ID e define display = "none" para escondê-lo
  document.getElementById("btnSurpresa").style.display = "none";

  // Busca a área da surpresa pelo ID e muda display para "flex" para torná-la visível
  document.getElementById("conteudoSurpresa").style.display = "flex";

  // Chama a função que inicia a animação do coração no canvas
  iniciarAnimacao();
}

// Função principal que prepara e executa a animação do coração
function iniciarAnimacao() {
  const canvas = document.getElementById('heartCanvas'); // Obtém a referência do elemento <canvas>
  const ctx = canvas.getContext('2d'); // Obtém o contexto 2D ("caneta/pincel") para desenhar no canvas
  const texto = document.getElementById('texto'); // Obtém a referência da div da mensagem final

  let t = 0; // Variável de controle do ângulo paramétrico (começa em 0 radianos)
  const pontos = []; // Array que armazenará todos os pontos (x, y) já calculados do coração

  // Calcula um ponto (x, y) do contorno do coração para um dado ângulo
  function getHeartPoint(angle) {
    // Fórmula paramétrica clássica de coração para o eixo X
    const x = 16 * Math.pow(Math.sin(angle), 3);

    // Fórmula paramétrica para o eixo Y (sinal negativo inverte o eixo, pois no canvas Y cresce para baixo)
    const y = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));

    // Retorna as coordenadas já centralizadas no canvas e ampliadas por 10
    return {
      x: canvas.width / 2 + x * 10,
      y: canvas.height / 2 + y * 10
    };
  }

  // Função por quadro de animação que desenha o coração progressivamente
  function desenhar() {
    // Verifica se ainda não completou uma volta completa (2 * PI radianos ≈ 6,283)
    if (t <= Math.PI * 2) {
      const ponto = getHeartPoint(t); // Calcula o ponto correspondente ao ângulo atual "t"
      pontos.push(ponto); // Adiciona o novo ponto ao final do array "pontos"

      // Limpa toda a área do canvas antes de redesenhar o traço atualizado
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Configurações visuais do traçado
      ctx.strokeStyle = '#ff2a2a'; // Cor vermelha da linha
      ctx.lineWidth = 4; // Espessura da linha em pixels
      ctx.shadowBlur = 20; // Intensidade do desfoque da sombra/brilho
      ctx.shadowColor = '#ff0000'; // Cor vermelha do brilho
      ctx.lineCap = 'round'; // Arredonda as extremidades da linha
      ctx.lineJoin = 'round'; // Arredonda os cantos onde os segmentos se encontram

      ctx.beginPath(); // Inicia um novo caminho de desenho

      // Percorre todos os pontos acumulados até agora para conectar o traço
      for (let i = 0; i < pontos.length; i++) {
        if (i === 0) {
          ctx.moveTo(pontos[i].x, pontos[i].y); // Move o pincel para o ponto inicial sem desenhar
        } else {
          ctx.lineTo(pontos[i].x, pontos[i].y); // Desenha uma linha do ponto anterior até o ponto atual
        }
      }

      ctx.stroke(); // Renderiza (pinta) o caminho configurado na tela

      t += 0.04; // Incrementa o ângulo para avançar o desenho no próximo quadro
      requestAnimationFrame(desenhar); // Agenda a próxima execução de desenhar() no próximo ciclo de atualização da tela
    } else {
      // Quando t ultrapassa 2 * PI, o coração terminou: adiciona a classe "visivel" para revelar o texto
      texto.classList.add('visivel');
    }
  }

  desenhar(); // Executa a função desenhar() pela primeira vez para iniciar a animação
}