(function() {
  // ============================================
  // SISTEMA DE NOTIFICAÇÕES (TOAST)
  // ============================================
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container') || (() => {
      const div = document.createElement('div');
      div.id = 'toast-container';
      div.className = 'toast-container';
      document.body.appendChild(div);
      return div;
    })();
    
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const titles = { error: '❌ Erro', warning: '⚠️ Atenção', success: '✅ Sucesso', info: 'ℹ️ Informação' };
    toast.innerHTML = `<div class="toast-title">${titles[type] || 'Info'}</div><div class="toast-message">${message}</div>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }

  // ============================================
  // FAQ (Ajuda e Documentação)
  // ============================================
  const faqData = [
    { q: "Como faço uma pergunta ao Agente SB100?", a: "Digite sua pergunta no campo de texto na parte inferior da tela e pressione Enter ou clique no botão de envio. Você também pode usar os cards de sugestão para começar." },
    { q: "O Agente SB100 pode analisar meus dados?", a: "Sim! O SB100 pode analisar dados estatísticos, realizar testes de hipótese, calcular correlações e gerar insights. Basta descrever seus dados ou fazer upload de um arquivo (CSV/Excel)." },
    { q: "O que fazer se a resposta demorar ou falhar?", a: "Verifique sua conexão com a internet. Se o problema persistir, tente reformular sua pergunta ou clique em 'Novo chat' para reiniciar a conversa." },
    { q: "Como salvar minhas conversas?", a: "Todas as conversas são salvas automaticamente no seu navegador. Você pode acessá-las pelo histórico na barra lateral esquerda." },
    { q: "O SB100 lida com artigos científicos?", a: "Sim! Posso resumir artigos, revisar literatura, sugerir metodologias e até ajudar com formatação de referências (ABNT/APA)." },
    { q: "Posso usar o SB100 offline?", a: "No momento, o SB100 requer conexão com a internet para processar as perguntas através da nossa IA." }
  ];

  function openFAQ() {
    const modal = document.getElementById('faq-modal');
    if (!modal) return;
    const body = modal.querySelector('.modal-body');
    body.innerHTML = `
      <h4>📚 Perguntas Frequentes</h4>
      ${faqData.map((item, idx) => `
        <div class="faq-item">
          <div class="faq-question" data-idx="${idx}">
            ❓ ${item.q}
            <span>▼</span>
          </div>
          <div class="faq-answer" id="faq-ans-${idx}">${item.a}</div>
        </div>
      `).join('')}
      <h4>📖 Documentação Rápida</h4>
      <p><strong>Comandos úteis:</strong></p>
      <ul>
        <li><code>analisar meus dados</code> - Inicia análise estatística</li>
        <li><code>revisar literatura</code> - Busca artigos e referências</li>
        <li><code>gerar hipóteses</code> - Sugere hipóteses científicas</li>
        <li><code>testes estatísticos</code> - Recomenda testes apropriados</li>
        <li><code>escrever metodologia</code> - Gera template de metodologia</li>
        <li><code>resumir artigo</code> - Resume artigos científicos</li>
      </ul>
      <h4>🔧 Suporte</h4>
      <p>Em caso de problemas, entre em contato: <strong>suporte@sb100.agr.br</strong></p>
    `;
    modal.classList.add('active');
    
    document.querySelectorAll('.faq-question').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = btn.dataset.idx;
        const answer = document.getElementById(`faq-ans-${idx}`);
        answer.classList.toggle('show');
        btn.querySelector('span').textContent = answer.classList.contains('show') ? '▲' : '▼';
      });
    });
  }

  function openDocumentation() {
    const modal = document.getElementById('faq-modal');
    if (!modal) return;
    const body = modal.querySelector('.modal-body');
    body.innerHTML = `
      <h4>📖 Guia do Usuário - Agente SB100</h4>
      <p>O <strong>Agente SB100</strong> é um assistente científico alimentado por IA, projetado para auxiliar pesquisadores, estudantes e profissionais na análise de dados, revisão de literatura e escrita científica.</p>
      
      <h4>🎯 Funcionalidades Principais</h4>
      <ul>
        <li><strong>Análise de Dados:</strong> Estatísticas descritivas, correlações, testes de hipótese</li>
        <li><strong>Revisão de Literatura:</strong> Resumos de artigos, sugestões de referências</li>
        <li><strong>Geração de Hipóteses:</strong> Hipóteses científicas baseadas no contexto</li>
        <li><strong>Metodologia:</strong> Templates estruturados para seções metodológicas</li>
        <li><strong>Estatística:</strong> Recomendações de testes e interpretação de resultados</li>
      </ul>
      
      <h4>⌨️ Atalhos de Teclado</h4>
      <ul>
        <li><kbd>Enter</kbd> - Enviar mensagem</li>
        <li><kbd>Shift</kbd> + <kbd>Enter</kbd> - Nova linha no campo de texto</li>
      </ul>
      
      <h4>🔄 Como Recuperar Erros</h4>
      <p>Se ocorrer um erro:</p>
      <ol>
        <li>Verifique sua conexão com a internet</li>
        <li>Tente reformular sua pergunta de forma mais clara</li>
        <li>Clique em "Novo chat" para reiniciar a conversa</li>
        <li>Recarregue a página se o problema persistir</li>
      </ol>
      
      <h4>📞 Contato e Suporte</h4>
      <p>Email: suporte@sb100.agr.br<br>Chat interno: disponível para usuários do plano Pro</p>
    `;
    modal.classList.add('active');
  }

  // ============================================
  // TOUR GUIADO
  // ============================================
  let tourActive = false;
  let tourStep = 0;
  const tourSteps = [
    { target: '#main-input', title: '💬 Campo de Pergunta', content: 'Digite sua pergunta científica aqui. Pressione Enter para enviar.', placement: 'top' },
    { target: '.cards-grid', title: '🎯 Sugestões Rápidas', content: 'Clique em qualquer card para iniciar uma análise pré-definida.', placement: 'bottom' },
    { target: '.chips-row', title: '🔧 Ações Comuns', content: 'Acesse funcionalidades como escrever metodologia ou resumir artigos.', placement: 'bottom' },
    { target: '.new-chat', title: '➕ Nova Conversa', content: 'Inicie uma nova conversa a qualquer momento.', placement: 'right' },
    { target: '.hist-scroll', title: '📜 Histórico', content: 'Suas conversas são salvas automaticamente. Clique para retomar.', placement: 'right' },
    { target: '.help-btn', title: '❓ Ajuda', content: 'Acesse o FAQ, documentação e reinicie o tour a qualquer momento.', placement: 'bottom' }
  ];

  function startTour() {
    if (tourActive) endTour();
    tourActive = true;
    tourStep = 0;
    showTourStep();
    showToast('🎓 Tour guiado iniciado! Siga as instruções para conhecer o SB100.', 'info');
  }

  function showTourStep() {
    if (!tourActive || tourStep >= tourSteps.length) {
      endTour();
      return;
    }
    removeTourStep();
    const step = tourSteps[tourStep];
    const target = document.querySelector(step.target);
    if (!target) {
      tourStep++;
      showTourStep();
      return;
    }
    const rect = target.getBoundingClientRect();
    const tooltip = document.createElement('div');
    tooltip.className = 'tour-step';
    tooltip.setAttribute('data-placement', step.placement);
    tooltip.innerHTML = `
      <h4>${step.title}</h4>
      <p>${step.content}</p>
      <div class="tour-buttons">
        <button class="tour-skip">Pular</button>
        <button class="tour-next">${tourStep === tourSteps.length - 1 ? 'Concluir' : 'Próximo →'}</button>
      </div>
    `;
    let top, left;
    if (step.placement === 'top') {
      top = rect.top - 100;
      left = rect.left + rect.width / 2 - 140;
    } else if (step.placement === 'bottom') {
      top = rect.bottom + 16;
      left = rect.left + rect.width / 2 - 140;
    } else if (step.placement === 'right') {
      top = rect.top + rect.height / 2 - 60;
      left = rect.right + 16;
    } else {
      top = rect.bottom + 16;
      left = rect.left;
    }
    tooltip.style.top = `${top}px`;
    tooltip.style.left = `${left}px`;
    document.body.appendChild(tooltip);
    
    tooltip.querySelector('.tour-next').onclick = () => {
      tourStep++;
      showTourStep();
    };
    tooltip.querySelector('.tour-skip').onclick = () => endTour();
  }

  function removeTourStep() {
    const existing = document.querySelector('.tour-step');
    if (existing) existing.remove();
  }

  function endTour() {
    tourActive = false;
    removeTourStep();
    showToast('✅ Tour finalizado! Sempre disponível no botão de ajuda.', 'success');
  }

  // ============================================
  // SIMULAÇÃO DE PESQUISA COM IA E TRATAMENTO DE ERROS
  // ============================================
  let historicoMensagens = [];
  let conversaAtualId = Date.now();
  let conversasSalvas = [];

  function carregarConversas() {
    const salvas = localStorage.getItem('sb100_conversas_v2');
    if (salvas) conversasSalvas = JSON.parse(salvas);
  }
  function salvarConversas() { localStorage.setItem('sb100_conversas_v2', JSON.stringify(conversasSalvas)); }

  function salvarMensagem(role, content) {
    historicoMensagens.push({ id: Date.now(), role, content, timestamp: new Date().toISOString() });
    const conversaExistente = conversasSalvas.find(c => c.id === conversaAtualId);
    if (conversaExistente) {
      conversaExistente.mensagens = [...historicoMensagens];
      conversaExistente.titulo = historicoMensagens[0]?.content.substring(0, 30) || 'Nova conversa';
      conversaExistente.ultimaAtualizacao = Date.now();
    } else {
      conversasSalvas.unshift({ id: conversaAtualId, titulo: historicoMensagens[0]?.content.substring(0, 30) || 'Nova conversa', mensagens: [...historicoMensagens], ultimaAtualizacao: Date.now() });
    }
    salvarConversas();
    atualizarListaHistorico();
  }

  function novaConversa() {
    historicoMensagens = [];
    conversaAtualId = Date.now();
    renderizarMensagens();
    document.querySelectorAll('.hist-item').forEach(i => i.classList.remove('active'));
    const hero = document.querySelector('.hero');
    if (hero) hero.style.display = 'flex';
    const chatContainer = document.querySelector('.chat-container');
    if (chatContainer) chatContainer.innerHTML = '';
    showToast('✨ Nova conversa iniciada!', 'success');
  }

  function atualizarListaHistorico() {
    const histScroll = document.querySelector('.hist-scroll');
    if (!histScroll) return;
    histScroll.innerHTML = conversasSalvas.slice(0, 10).map(conv => `
      <div class="hist-item ${conv.id === conversaAtualId ? 'active' : ''}" data-id="${conv.id}">
        <span class="hist-title">${conv.titulo}</span>
        <span class="hist-time">${formatarTempo(conv.ultimaAtualizacao)}</span>
      </div>
    `).join('');
    document.querySelectorAll('.hist-item').forEach(item => {
      item.addEventListener('click', () => { const id = parseInt(item.dataset.id); carregarConversa(id); closeSidebar(); });
    });
  }

  function formatarTempo(timestamp) {
    const diff = Date.now() - timestamp;
    const horas = Math.floor(diff / (1000 * 60 * 60));
    if (horas < 1) return 'agora';
    if (horas < 24) return `${horas}h`;
    return `${Math.floor(horas / 24)}d`;
  }

  function carregarConversa(id) {
    const conversa = conversasSalvas.find(c => c.id === id);
    if (conversa) {
      conversaAtualId = id;
      historicoMensagens = [...conversa.mensagens];
      renderizarMensagens();
      document.querySelectorAll('.hist-item').forEach(i => i.classList.remove('active'));
      const activeItem = document.querySelector(`.hist-item[data-id="${id}"]`);
      if (activeItem) activeItem.classList.add('active');
      const hero = document.querySelector('.hero');
      if (hero && historicoMensagens.length > 0) hero.style.display = 'none';
      else if (hero) hero.style.display = 'flex';
    }
  }

  const respostasSimuladas = {
    'analisar meus dados': `📊 **Análise Exploratória concluída!**\n\n**Estatísticas Descritivas:**\n- Média: 42.7 (± 8.3)\n- Mediana: 41.2\n- Desvio padrão: 12.4\n\n**Correlações:**\n- r = 0.78 (p < 0.01)\n\n**Recomendação:** Aplique regressão linear múltipla.`,
    'revisar literatura': `📚 **Revisão de Literatura**\n\nArtigos relevantes (2024-2025):\n1. Silva et al. - Machine Learning em Agricultura\n2. Costa & Oliveira - Métodos Estatísticos Avançados\n\nDeseja o resumo de algum?`,
    'gerar hipóteses': `💡 **Hipóteses Científicas**\n\n**H1:** A variável X tem efeito significativo sobre Y.\n**H2:** Existe interação entre A e B.\n**Tamanho de efeito esperado:** d = 0.6`,
    'testes estatísticos': `📈 **Testes Recomendados**\n\n- 2 grupos independentes → t-test\n- 3+ grupos → ANOVA com post-hoc Tukey\n- Correlação → Pearson (normal) ou Spearman`,
    'escrever metodologia': `📋 **Template de Metodologia**\n\n**Delineamento:** Estudo experimental\n**Amostra:** n = 30 participantes\n**Análise:** ANOVA com α = 0.05`,
    'resumir artigo': `📄 **Resumo do Artigo**\n\n**Objetivo:** Investigar relação entre variáveis.\n**Resultados:** Efeito significativo (p < 0.05).\n**Conclusão:** Resultados corroboram hipóteses.`,
    'default': `🔬 **Agente SB100**\n\nSua pergunta: "{{pergunta}}"\n\nPosso ajudar com análise de dados, revisão de literatura, estatística e metodologia. Poderia fornecer mais detalhes?`
  };

  async function obterRespostaIA(pergunta) {
    return new Promise((resolve, reject) => {
      // Simulação de falha de rede (5% de chance para demonstrar tratamento de erro)
      if (Math.random() < 0.05) {
        reject(new Error('Falha na comunicação com o servidor. Verifique sua conexão.'));
        return;
      }
      setTimeout(() => {
        const perguntaLower = pergunta.toLowerCase();
        let resposta = respostasSimuladas.default.replace('{{pergunta}}', pergunta.substring(0, 50));
        for (const [key, value] of Object.entries(respostasSimuladas)) {
          if (key !== 'default' && perguntaLower.includes(key)) {
            resposta = value;
            break;
          }
        }
        resolve(resposta + '\n\n---\n🔬 *Gerado pelo Agente SB100*');
      }, 1500 + Math.random() * 1000);
    });
  }

  function renderizarMensagens() {
    const chatContainer = document.querySelector('.chat-container');
    const hero = document.querySelector('.hero');
    if (!chatContainer) return;
    if (historicoMensagens.length === 0) {
      if (hero) hero.style.display = 'flex';
      chatContainer.innerHTML = '';
      return;
    }
    if (hero) hero.style.display = 'none';
    chatContainer.innerHTML = historicoMensagens.map(msg => `
      <div class="message ${msg.role}">
        <div class="message-avatar">${msg.role === 'user' ? '👤' : '🤖'}</div>
        <div class="message-content">${formatarMensagem(msg.content)}${msg.role === 'assistant' ? '<div class="csat-container" data-msg-id="' + msg.id + '"><div class="csat-emoji" data-value="1">😡</div><div class="csat-emoji" data-value="2">🙁</div><div class="csat-emoji" data-value="3">😐</div><div class="csat-emoji" data-value="4">🙂</div><div class="csat-emoji" data-value="5">😊</div></div>' : ''}</div>
      </div>
    `).join('');
    attachCSATEvents();
    const content = document.querySelector('.content');
    if (content) content.scrollTop = content.scrollHeight;
  }

  function formatarMensagem(content) {
    return content.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`(.*?)`/g, '<code>$1</code>').replace(/\n/g, '<br>');
  }

  function attachCSATEvents() {
    document.querySelectorAll('.csat-emoji').forEach(emoji => {
      emoji.addEventListener('click', (e) => {
        e.stopPropagation();
        const container = emoji.closest('.csat-container');
        container.querySelectorAll('.csat-emoji').forEach(e => e.classList.remove('selected'));
        emoji.classList.add('selected');
        const value = emoji.dataset.value;
        const values = { 1: 'Muito insatisfeito', 2: 'Insatisfeito', 3: 'Neutro', 4: 'Satisfeito', 5: 'Muito satisfeito' };
        showToast(`📊 Obrigado pelo feedback! Você avaliou como: ${values[value]}`, 'success');
      });
    });
  }

  function mostrarDigitando() {
    const chatContainer = document.querySelector('.chat-container');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant typing';
    typingDiv.id = 'typing-indicator';
    typingDiv.innerHTML = `<div class="message-avatar">🤖</div><div class="message-content"><div class="typing-indicator"><span></span><span></span><span></span></div></div>`;
    chatContainer.appendChild(typingDiv);
    const content = document.querySelector('.content');
    if (content) content.scrollTop = content.scrollHeight;
  }

  function removerDigitando() { const typing = document.getElementById('typing-indicator'); if (typing) typing.remove(); }

  function validarInput(texto) {
    if (!texto.trim()) {
      showToast('❌ Por favor, digite uma pergunta antes de enviar.', 'warning');
      const inputWrap = document.getElementById('inputWrap');
      inputWrap.classList.add('error');
      setTimeout(() => inputWrap.classList.remove('error'), 500);
      return false;
    }
    if (texto.trim().length < 3) {
      showToast('❌ Sua pergunta é muito curta. Tente ser mais específico.', 'warning');
      return false;
    }
    return true;
  }

  async function enviarMensagem(texto) {
    if (!validarInput(texto)) return;
    salvarMensagem('user', texto);
    renderizarMensagens();
    const textarea = document.getElementById('main-input');
    if (textarea) {
      textarea.value = '';
      textarea.style.height = 'auto';
      const sendBtn = document.getElementById('sendBtn');
      if (sendBtn) sendBtn.classList.remove('active');
    }
    mostrarDigitando();
    try {
      const resposta = await obterRespostaIA(texto);
      removerDigitando();
      salvarMensagem('assistant', resposta);
      renderizarMensagens();
      showToast('✅ Resposta recebida com sucesso!', 'success');
    } catch (error) {
      removerDigitando();
      const erroMsg = `❌ **Erro na comunicação**\n\n${error.message}\n\n**Como resolver:**\n1. Verifique sua conexão com a internet\n2. Tente novamente em alguns segundos\n3. Se o problema persistir, recarregue a página`;
      salvarMensagem('assistant', erroMsg);
      renderizarMensagens();
      showToast(error.message, 'error');
    }
  }

  // ============================================
  // ÍCONES E INICIALIZAÇÃO
  // ============================================
  const Icons = {
    Wave: () => '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
    Plus: () => '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M12 5v14M5 12h14"/></svg>',
    Settings: () => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    Bell: () => '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    User: () => '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    Paperclip: () => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48"/></svg>',
    Chart: () => '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h6"/><path d="M15 6h6v6"/><path d="M21 3L10 14"/></svg>',
    Book: () => '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    Bulb: () => '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.4 1.2 4.5 3 5.7V17h8v-2.3c1.8-1.3 3-3.4 3-5.7a7 7 0 0 0-7-7z"/></svg>',
    Sigma: () => '<svg class="icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 5H6l6 7-6 7h12"/></svg>',
    Pen: () => '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 3l4 4-7 7-4-4 7-7zM4 20l4-4M3 21l1-1"/></svg>',
    Document: () => '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg>',
    More: () => '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>',
    Lock: () => '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    Menu: () => '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    Send: () => '<svg width="15" height="15" viewBox="0 0 16 16" fill="none"><path d="M2 14L14 8L2 2V7L10 8L2 9V14Z" fill="currentColor"/></svg>',
    Star: () => '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    Help: () => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    FAQ: () => '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>'
  };

  const root = document.getElementById('root');
  const appHtml = `
    <div class="app">
      <div class="overlay" id="overlay"></div>
      <div class="modal-overlay" id="faq-modal"><div class="modal"><div class="modal-header"><h3>📚 Central de Ajuda</h3><button class="modal-close" onclick="document.getElementById('faq-modal').classList.remove('active')">✕</button></div><div class="modal-body"></div></div></div>
      <aside class="sidebar" id="sidebar">
        <div class="brand-wrap"><img class="brand-logo-img" src="logo.png" alt="Logo SB100" onerror="this.src='https://placehold.co/44x52/172019/7ed444?text=SB'"><div class="brand-texts"><div class="brand-agente">Agente</div><div class="brand-sb100"><span class="sb">SB</span><span class="num">100</span></div><div class="brand-sub">Assistente Científico</div></div></div>
        <button class="new-chat" id="newChatBtn">${Icons.Plus()} Novo chat</button>
        <div class="sec-label">Histórico</div>
        <div class="hist-scroll"></div>
        <div class="sidebar-user"><div class="u-avatar">GT</div><div><div class="u-name">Gianni Tan</div><div class="u-plan">Plano Pro</div></div><button class="u-gear" id="gearBtn">${Icons.Settings()}</button></div>
      </aside>
      <main class="main">
        <header class="topbar">
          <div class="topbar-l"><button class="menu-btn" id="menuBtn">${Icons.Menu()}</button><div class="online-badge"><div class="online-dot"></div>Online</div></div>
          <div class="topbar-r"><button class="help-btn" id="helpBtn">${Icons.Help()} <span>Ajuda</span></button><button class="faq-btn" id="faqBtn">${Icons.FAQ()} <span>FAQ</span></button><button class="t-btn" id="bellBtn">${Icons.Bell()}</button><div class="t-avatar" id="avatarBtn">${Icons.User()}</div></div>
        </header>
        <div class="content"><div class="inner"><div class="hero"><div class="hero-left"><div class="hi">${Icons.Wave()} Olá, Gianni!</div><h1 class="headline">Como posso ajudar na sua <em>pesquisa</em> hoje?</h1><p class="sub">Agente SB100 é seu assistente científico com inteligência artificial avançada.</p></div><div class="hero-orb"><img src="logo.png" alt="Logo SB" style="width:60px;height:70px;object-fit:contain;" onerror="this.src='https://placehold.co/60x70/1f7a3a/FFFFFF?text=SB'"></div></div><div class="chat-container"></div><div class="sug-label">Sugestões para começar</div><div class="cards-grid"><button class="sug-card" data-label="analisar meus dados"><div class="card-icon">${Icons.Chart()}</div><div class="card-label">Analisar meus dados</div></button><button class="sug-card" data-label="revisar literatura"><div class="card-icon">${Icons.Book()}</div><div class="card-label">Revisar literatura</div></button><button class="sug-card" data-label="gerar hipóteses"><div class="card-icon">${Icons.Bulb()}</div><div class="card-label">Gerar hipóteses</div></button><button class="sug-card" data-label="testes estatísticos"><div class="card-icon">${Icons.Sigma()}</div><div class="card-label">Testes estatísticos</div></button></div><div class="chips-row"><button class="chip" data-label="escrever metodologia">${Icons.Pen()} Escrever metodologia</button><button class="chip" data-label="resumir artigo">${Icons.Document()} Resumir artigo</button><button class="chip" data-label="outras perguntas">${Icons.More()} Outras perguntas</button></div><div class="input-wrap" id="inputWrap"><div class="input-row"><button class="attach-btn" id="attachBtn">${Icons.Paperclip()}</button><div class="input-col"><textarea id="main-input" rows="1" placeholder="Digite sua pergunta científica..."></textarea></div><button class="send-btn" id="sendBtn">${Icons.Send()}</button></div><div class="hint-bar"><span>${Icons.Star()}</span> Ex: Analise esses dados estatísticos... <span style="margin-left:auto;">🔍 <kbd>Enter</kbd> para enviar</span></div></div><div class="foot">${Icons.Lock()} Seus dados estão protegidos e não são compartilhados com terceiros.</div></div></div>
      </main>
    </div>
  `;
  root.innerHTML = appHtml;

  // Inicialização
  carregarConversas();
  atualizarListaHistorico();

  // Eventos
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('overlay');
  const menuBtn = document.getElementById('menuBtn');
  const newChatBtn = document.getElementById('newChatBtn');
  const inputWrap = document.getElementById('inputWrap');
  const textarea = document.getElementById('main-input');
  const sendBtn = document.getElementById('sendBtn');
  const helpBtn = document.getElementById('helpBtn');
  const faqBtn = document.getElementById('faqBtn');

  function openSidebar() { sidebar.classList.add('open'); overlay.classList.add('visible'); }
  function closeSidebar() { sidebar.classList.remove('open'); overlay.classList.remove('visible'); }
  if (menuBtn) menuBtn.addEventListener('click', openSidebar);
  if (overlay) overlay.addEventListener('click', closeSidebar);
  if (newChatBtn) newChatBtn.addEventListener('click', () => { novaConversa(); closeSidebar(); });
  if (helpBtn) helpBtn.addEventListener('click', () => {
    const modal = document.getElementById('faq-modal');
    const modalClose = modal.querySelector('.modal-close');
    openDocumentation();
    modalClose.onclick = () => modal.classList.remove('active');
  });
  if (faqBtn) faqBtn.addEventListener('click', () => {
    const modal = document.getElementById('faq-modal');
    const modalClose = modal.querySelector('.modal-close');
    openFAQ();
    modalClose.onclick = () => modal.classList.remove('active');
  });
  if (textarea) {
    textarea.addEventListener('focus', () => inputWrap.classList.add('focused'));
    textarea.addEventListener('blur', () => inputWrap.classList.remove('focused'));
    textarea.addEventListener('input', () => {
      textarea.style.height = 'auto';
      textarea.style.height = textarea.scrollHeight + 'px';
      if (sendBtn) sendBtn.classList.toggle('active', textarea.value.trim().length > 0);
    });
    textarea.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        if (textarea.value.trim()) enviarMensagem(textarea.value);
      }
    });
  }
  if (sendBtn) sendBtn.addEventListener('click', () => { if (textarea && textarea.value.trim()) enviarMensagem(textarea.value); });
  document.querySelectorAll('.sug-card, .chip').forEach(el => {
    el.addEventListener('click', () => { const label = el.dataset.label; if (label && textarea) enviarMensagem(label); });
  });
  document.getElementById('gearBtn')?.addEventListener('click', () => showToast('⚙️ Configurações em desenvolvimento', 'info'));
  document.getElementById('bellBtn')?.addEventListener('click', () => showToast('🔔 Nenhuma notificação nova', 'info'));
  document.getElementById('avatarBtn')?.addEventListener('click', () => showToast('👤 Perfil: Gianni Tan (Plano Pro)', 'info'));
  document.getElementById('attachBtn')?.addEventListener('click', () => showToast('📎 Upload de arquivos em breve!', 'info'));

  // Iniciar tour automaticamente na primeira visita
  if (!localStorage.getItem('sb100_tour_completed')) {
    setTimeout(() => { startTour(); localStorage.setItem('sb100_tour_completed', 'true'); }, 1000);
  }
})();