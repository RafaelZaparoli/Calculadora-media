

  
 // Função para calcular a média de 3 notas
 function calcularMedia(n1, n2, n3) {
    return (n1 + n2 + n3) / 3;
  }

  // Lista de alunos
  let turma = [
    {
      nome: "Rafael",
      notas: [7, 6, 8]
    },
    {
      nome: "Ana",
      notas: [5, 4, 6]
    },
    {
      nome: "Carlos",
      notas: [9, 10, 9]
    }
  ];

  // Função para mostrar o boletim
  function mostrarBoletim(alunos) {
    for (let i = 0; i < alunos.length; i++) {
      let aluno = alunos[i];
      let media = calcularMedia(aluno.notas[0], aluno.notas[1], aluno.notas[2]);

      console.log("Aluno:", aluno.nome);
      console.log("Notas:", aluno.notas.join(", "));
      console.log("Média:", media.toFixed(2));

      if (media >= 6) {
        console.log("Situação: Aprovado ✅\n");
      } else {
        console.log("Situação: Reprovado ❌\n");
      }
    }
  }

  // Chamada da função
  mostrarBoletim(turma);