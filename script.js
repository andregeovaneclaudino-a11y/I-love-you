// Função chamada ao clicar no botão
function revelarSurpresa() {
  // Esconde o botão
  document.getElementById("btnSurpresa").style.display = "none";
  // Mostra a área onde ficam o coração e a mensagem
  document.getElementById("conteudoSurpresa").style.display = "flex";
  // Inicia o desenho animado do coração
  iniciarAnimacao();
}

function iniciarAnimacao() {
  // Pega o elemento canvas e prepara o pincel 2D (ctx)
  const canvas = document.getElementById('heartCanvas');
  const ctx = canvas.getContext('2d');
  const texto = document.getElementById('texto');

  let t = 0; // Controla o ângulo atual do desenho (de 0 até 2π)
  const pontos = []; // Guarda todos os pontos já calculados do contorno

  // Fórmula matemática que calcula cada coordenada (x, y) no formato de coração
  function getHeartPoint(angle) {
    const x = 16 * Math.pow(Math.sin(angle), 3);
    const y = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
    return {
      x: canvas.width / 2 + x * 10,  // Centraliza na horizontal e ajusta o tamanho (* 10)
      y: canvas.height / 2 + y * 10  // Centraliza na vertical e ajusta o tamanho (* 10)
    };
  }

  // Função que desenha quadro a quadro na tela
  function desenhar() {
    // Continua desenhando enquanto não completar a volta inteira (2 * PI)
    if (t <= Math.PI * 2) {
      const ponto = getHeartPoint(t);
      pontos.push(ponto); // Salva o novo ponto na lista

      // Limpa o quadro anterior antes de redesenhar
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Configura a cor, espessura e brilho neon da linha
      ctx.strokeStyle = '#ff2a2a';
      ctx.lineWidth = 4;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#ff0000';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Liga todos os pontos salvos até o momento formando a linha
      ctx.beginPath();
      for (let i = 0; i < pontos.length; i++) {
        if (i === 0) {
          ctx.moveTo(pontos[i].x, pontos[i].y); // Posiciona no primeiro ponto
        } else {
          ctx.lineTo(pontos[i].x, pontos[i].y); // Traça linha até o próximo ponto
        }
      }
      ctx.stroke(); // Pinta a linha na tela

      t += 0.04; // Avança um pouco o ângulo para o próximo quadro
      requestAnimationFrame(desenhar); // Chama o próximo quadro suavemente
    } else {
      // Quando termina de desenhar o coração, revela o texto
      texto.classList.add('visivel');
    }
  }

  // Dá o primeiro passo para iniciar o loop de animação
  desenhar();
}