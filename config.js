/* ==========================================================================
   CONFIG.JS — TEXTOS E VALORES PADRÃO DO JOGO
   ==========================================================================

   Este é o arquivo para mudar TEXTOS e PADRÕES sem mexer no resto do código.
   (As perguntas ficam em outro arquivo: perguntas.js)

   COMO EDITAR COM SEGURANÇA
   - Mude só o que está ENTRE ASPAS "assim" ou os NÚMEROS.
   - Não apague vírgulas, chaves { } nem colchetes [ ].
   - Salve o arquivo com a codificação UTF-8 (para os acentos funcionarem).
   - Depois de salvar, recarregue a página no navegador (tecla F5).

   ========================================================================== */

var CONFIG = {

  /* ------------------------------------------------------------------------
     NÍVEIS
     - "nome": como o nível aparece na tela.
     - "publico": frase curta embaixo do nome, na tela inicial.
     - "opcoes": quantas opções de resposta as perguntas desse nível têm.
       (NÃO mude "opcoes" sem mudar também as perguntas e as plaquinhas.)
     ------------------------------------------------------------------------ */
  niveis: {
    infantil:      { nome: "Infantil",      publico: "Educação Infantil", opcoes: 2 },
    intermediario: { nome: "Intermediário", publico: "Anos iniciais",     opcoes: 3 },
    adulto:        { nome: "Adulto",        publico: "Jovens e adultos",  opcoes: 4 }
  },

  /* ------------------------------------------------------------------------
     TEMAS DA ROLETA
     - "chave": nome curto usado no arquivo perguntas.js (não mude).
     - "nome": como o tema aparece na roleta e na tela.
     - "cor": cor da fatia na roleta (cores vivas, estilo "elétrico").
       Os nomes e ícones são desenhados em branco com contorno escuro, então
       ficam legíveis em qualquer cor.
     ------------------------------------------------------------------------ */
  temas: [
    { chave: "inundacoes",    nome: "Inundações",            cor: "#0096ff" },
    { chave: "deslizamentos", nome: "Deslizamentos",         cor: "#ff6d00" },
    { chave: "estiagem",      nome: "Estiagem",              cor: "#ffc300" },
    { chave: "vendaval",      nome: "Vendaval e Granizo",    cor: "#8f00ff" },
    { chave: "mapas",         nome: "Mapas e Satélites",     cor: "#00c9a7" },
    { chave: "mochila",       nome: "Mochila de Emergência", cor: "#ff1f8f" }
  ],

  /* ------------------------------------------------------------------------
     EVENTO ESPECIAL (RODADA DE ALERTA)
     - "tipos": os desastres que podem cair numa rodada de alerta. O jogo
       sorteia um deles (nunca o mesmo duas vezes seguidas). Cada um tem:
         "chave": não mude (liga o texto ao desenho da tela de alerta);
         "nome": aparece na faixa do topo durante a rodada;
         "titulo" e "subtitulo": frases grandes da tela de alerta.
       Para tirar um desastre do sorteio, apague a linha dele.
     - "faixa": texto da faixa no topo durante a pergunta de alerta.
     - "regras": a regra especial de cada nível, igual para todos os
       desastres. A professora lê em voz alta e aplica no mapa impresso.
       ESTE É O ÚNICO LUGAR ONDE AS REGRAS FICAM.
     ------------------------------------------------------------------------ */
  evento: {
    tipos: [
      { chave: "inundacao",    nome: "Inundação",    titulo: "ALERTA! A INUNDAÇÃO CHEGOU!",     subtitulo: "Hora de agir com calma!" },
      { chave: "temporal",     nome: "Temporal",     titulo: "ALERTA! VEM AÍ UM TEMPORAL!",     subtitulo: "Longe das árvores e da rede elétrica!" },
      { chave: "deslizamento", nome: "Deslizamento", titulo: "ALERTA! DESLIZAMENTO!",          subtitulo: "Saia da encosta e vá para lugar seguro!" },
      { chave: "tornado",      nome: "Tornado",      titulo: "ALERTA! TORNADO À VISTA!",        subtitulo: "Abrigue-se no cômodo mais seguro!" },
      { chave: "estiagem",     nome: "Estiagem",     titulo: "ALERTA! A ESTIAGEM CHEGOU!",      subtitulo: "Hora de economizar água!" }
    ],
    faixa: "RODADA DE ALERTA",
    regras: {
      infantil:      "Quem acertar anda o dobro de casas.",
      intermediario: "Quem acertar anda o dobro de casas.",
      adulto:        "Quem acertar anda o dobro de casas."
    },

    // Regras fixas do sorteio do alerta (números de rodada):
    nuncaAntesDaRodada: 3,   // rodadas 1 e 2 nunca têm alerta
    garantidoNaRodada: 6     // se não houve alerta até aqui, esta rodada tem alerta
  },

  /* ------------------------------------------------------------------------
     EQUIPES E MATERIAL PARA IMPRIMIR (plaquinhas.html e mapa.html)
     - "nome": como a equipe aparece nas plaquinhas e na trilha do mapa.
     - "cor": cor da borda das plaquinhas e das casas da trilha.
     - "textoClaro": true se o nome fica melhor em letra branca sobre a cor.
     - "casasNaTrilha": quantas casas cada equipe tem no mapa (sem contar
       o INÍCIO). A última casa é a CHEGADA, no topo do morro.
     ------------------------------------------------------------------------ */
  equipes: [
    { nome: "Vermelha", cor: "#d62828", textoClaro: true  },
    { nome: "Azul",     cor: "#1f5fd1", textoClaro: true  },
    { nome: "Verde",    cor: "#2a9440", textoClaro: true  },
    { nome: "Amarela",  cor: "#f4c20d", textoClaro: false }
  ],
  casasNaTrilha: 10,

  /* ------------------------------------------------------------------------
     CRÉDITOS (botão "Créditos" no canto de baixo da tela inicial)
     - "autor": nome completo de quem criou o jogo.
     - "curso" e "instituicao": aparecem embaixo do nome.
     - "email": endereço para sugestões de melhoria.
     Deixe "" em qualquer um (menos o autor) para ele não aparecer.
     ------------------------------------------------------------------------ */
  creditos: {
    autor: "Thomas Augusto Klotz",
    curso: "Tecnologia em Geoprocessamento",
    instituicao: "Universidade Federal de Santa Maria (UFSM)",
    email: "takklotz@hotmail.com"
  },

  /* ------------------------------------------------------------------------
     VALORES PADRÃO DAS CONFIGURAÇÕES
     A professora pode mudar estes valores na tela "Configurações".
     O que ela escolher fica salvo no navegador. O botão "Restaurar padrões"
     volta para os valores daqui.
     ------------------------------------------------------------------------ */
  padroes: {
    eventoLigado: true,
    eventoModo: "chance",     // "chance" (sorteio a cada rodada) ou "intervalo" (a cada N rodadas)
    eventoChance: 20,         // em %, usado no modo "chance"
    eventoIntervalo: 5,       // usado no modo "intervalo"
    contagemLigada: true,     // contagem "3, 2, 1, LEVANTEM!" antes de revelar
    somLigado: true
  }
};
