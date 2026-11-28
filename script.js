function revelarSurpresa() {
  document.getElementById("btnSurpresa").style.display = "none";
  document.getElementById("conteudoSurpresa").style.display = "flex";
  iniciarAnimacao();
}

function iniciarAnimacao() {
  const canvas = document.getElementById('heartCanvas');
  const ctx = canvas.getContext('2d');
  const texto = document.getElementById('texto');

  let t = 0;
  const pontos = [];

  function getHeartPoint(angle) {
    const x = 16 * Math.pow(Math.sin(angle), 3);
    const y = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle));
    return {
      x: canvas.width / 2 + x * 10,
      y: canvas.height / 2 + y * 10
    };
  }

  function desenhar() {
    if (t <= Math.PI * 2) {
      const ponto = getHeartPoint(t);
      pontos.push(ponto);

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = '#ff2a2a';
      ctx.lineWidth = 4;
      ctx.shadowBlur = 20;
      ctx.shadowColor = '#ff0000';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      ctx.beginPath();
      for (let i = 0; i < pontos.length; i++) {
        if (i === 0) {
          ctx.moveTo(pontos[i].x, pontos[i].y);
        } else {
          ctx.lineTo(pontos[i].x, pontos[i].y);
        }
      }
      ctx.stroke();

      t += 0.04;
      requestAnimationFrame(desenhar);
    } else {
      texto.classList.add('visivel');
    }
  }

  desenhar();
}