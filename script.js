const verSenhaBtn = document.getElementById("VerSenha");
const senhaInput = document.getElementById("senha");
const logTarefas = document.getElementById("logTarefas");

verSenhaBtn.addEventListener("click", () => {
  if (senhaInput.type === "password") {
      senhaInput.type = "text";
          verSenhaBtn.textContent = "🙈";
            } else {
                senhaInput.type = "password";
                    verSenhaBtn.textContent = "👁️";
                      }
                      });

                      const form = document.getElementById("Enviar");
                      form.addEventListener("submit", async (e) => {
                        e.preventDefault();
                          const ra = document.getElementById("ra").value.trim();
                            const senha = senhaInput.value.trim();

                              if (!ra || !senha) {
                                  alert("Por favor, preencha todos os campos!");
                                      return;
                                        }

                                          // Desabilita inputs e botão
                                            document.getElementById("ra").disabled = true;
                                              senhaInput.disabled = true;
                                                const botaoLogar = document.getElementById("Logar");
                                                  botaoLogar.disabled = true;
                                                    logTarefas.innerHTML = ""; // limpa log

                                                      // Lista de tarefas automáticas
                                                        const tarefasAutomatizadas = [
                                                            "Carregando dados do usuário...",
                                                                "Verificando informações pessoais...",
                                                                    "Atualizando status das tarefas pendentes...",
                                                                        "Sincronizando agenda...",
                                                                            "Processando solicitações urgentes...",
                                                                                "Revisando relatórios de progresso...",
                                                                                    "Finalizando registros no sistema...",
                                                                                        "Executando backup automático...",
                                                                                            "Enviando notificações pendentes...",
                                                                                                "Concluindo todas as atividades..."
                                                                                                  ];

                                                                                                    // Função para simular execução de uma tarefa
                                                                                                      async function executarTarefa(tarefa) {
                                                                                                          const item = document.createElement("p");
                                                                                                              item.textContent = "⏳ " + tarefa;
                                                                                                                  item.style.opacity = 0;
                                                                                                                      logTarefas.appendChild(item);

                                                                                                                          // animação fade-in
                                                                                                                              setTimeout(() => item.style.opacity = 1, 100);
                                                                                                                                  item.scrollIntoView({ behavior: 'smooth' });

                                                                                                                                      // espera 1,5s simulando execução
                                                                                                                                          await new Promise(resolve => setTimeout(resolve, 1500));

                                                                                                                                              // marca tarefa como concluída
                                                                                                                                                  item.textContent = "✅ " + tarefa;
                                                                                                                                                      item.style.color = "#00ff00";
                                                                                                                                                        }

                                                                                                                                                          // Executa todas as tarefas sequencialmente
                                                                                                                                                            for (let tarefa of tarefasAutomatizadas) {
                                                                                                                                                                await executarTarefa(tarefa);
                                                                                                                                                                  }

                                                                                                                                                                    // Mensagem final
                                                                                                                                                                      const finalMsg = document.createElement("p");
                                                                                                                                                                        finalMsg.textContent = "🎉 Todas as atividades foram concluídas automaticamente!";
                                                                                                                                                                          finalMsg.style.color = "#00ff00";
                                                                                                                                                                            finalMsg.style.fontWeight = "bold";
                                                                                                                                                                              logTarefas.appendChild(finalMsg);
                                                                                                                                                                                finalMsg.scrollIntoView({ behavior: 'smooth' });

                                                                                                                                                                                  botaoLogar.textContent = "Atividades concluídas!";
                                                                                                                                                                                  });