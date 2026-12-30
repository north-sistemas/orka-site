/* Planos e recursos da ORKA. Usado no comparativo (/compare) e no resultado do questionário. Mudar preço, nome ou recurso é aqui. */
(function () {
  // Planos: mudar preço ou nome é aqui.
  var PLANOS = [
    { id: "essencial", nome: "Essencial", pra: "Para organizar a produção.", mensal: 99, botao: "Testar grátis" },
    { id: "pro", nome: "Pro", pra: "Controle de toda a operação.", mensal: 197, botao: "Testar grátis" },
    { id: "enterprise", nome: "Enterprise", pra: "Tudo, com a marca da sua empresa.", mensal: 299, botao: "Testar grátis", alvo: true, selo: "Melhor escolha" },
    { id: "exclusive", nome: "Exclusive", pra: "A ORKA feita sob medida para você.", mensal: 907, botao: "Falar com a ORKA", premium: true, selo: "Sob medida", nota: "Implantação presencial inclusa" }
  ];
  // Recursos: [nome, dica, essencial, pro, enterprise, exclusive, "breve"]. true = tem, false = não tem, texto = o que vale. "breve" no fim = ainda vai ser lançado.
  var BR = '<span class="breve">em breve</span>';
  var RECURSOS = [
    ["Produção", [
      ["Pedidos e etapas da produção", "Cada pedido com etapa, prazo e quem está com ele", true, true, true, true],
      ["Código de barras em todas as etapas", "Bipou, a etapa muda na hora", true, true, true, true],
      ["Acompanhamento do pedido para o cliente", "Um link só do pedido: o cliente vê a peça na impressão, na fundição, no acabamento e pronta, e a cada bipe a equipe manda o aviso no WhatsApp com um toque", false, "Etapa atual", "Linha do tempo e frases suas", "Linha do tempo e frases suas"],
      ["App da bancada no celular", "", true, true, true, true],
      ["App da ORKA na loja do iPhone e do Android", "Instala pela App Store e pela Google Play, com aviso no celular", true, true, true, true, "breve"],
      ["Widget com o progresso do dia", "Na tela do celular: quantos pedidos saíram e quantos faltam", false, true, true, true, "breve"],
      ["Distribuição de tarefas", "", true, true, true, true],
      ["Avisar problema na bancada", "Falta material, ferramenta com problema ou dúvida na peça: a gestão recebe na hora", true, true, true, true],
      ["Destaques da equipe", "Os prêmios do mês da bancada: mais peças, mais caprichoso, mão mais rápida e uns de brincadeira", true, true, true, true],
      ["Código de barras na ficha", "Toda ficha sai com o código do pedido, pronta para o leitor", true, true, true, true],
      ["Revisão de qualidade", "", false, true, true, true],
      ["Controle de peso e material", "", false, true, true, true],
      ["Estoque de material", "Contagem, aviso quando acabar e lista de compras por e-mail", false, true, true, true],
      ["Calendário de pedidos", "", true, true, true, true]
    ]],
    ["Gestão", [
      ["Painel do gestor completo", "Números, gráficos e alertas em tempo real", false, true, true, true],
      ["Alertas de pedidos atrasados e parados", "", false, true, true, true],
      ["Resumo do dia às 18h no celular", "", false, true, true, true],
      ["Modo TV para a fábrica", "", false, true, true, true],
      ["Tela dividida", "Duas telas lado a lado", false, true, true, true],
      ["Início do seu jeito", "Escolha os cards: meta do mês, destaque do mês, pedidos por etapa, o que vence hoje, e arraste na ordem que quiser", false, true, true, true],
      ["Ocorrências de cada pedido", "Quem mexeu e tudo que aconteceu, em ordem, com filtro por pessoa", true, true, true, true],
      ["Prioridade e ações em vários pedidos", "Estrela de prioridade, menu de opções em cada pedido e barra para agir em vários de uma vez", true, true, true, true],
      ["Metas e desempenho das vendedoras", "", false, true, true, true],
      ["Relatórios em PDF e planilha", "", "Básicos", true, true, true],
      ["Relatório por data prevista", "Os pedidos de cada dia de prazo, com a etapa em que estão", true, true, true, true],
      ["Recados da equipe", "Conversa com uma pessoa ou com um grupo, dentro da ORKA", true, true, true, true],
      ["Pastas e arquivos da empresa", "PDF, imagem e planilha guardados na ORKA, com pastas e permissão por pessoa", "1 GB", "2 GB", "3 GB", "5 GB", "breve"],
      ["Análise de vendas", "Ranking de produtos com curva ABC e de vendedores, comparado com o período anterior", false, true, true, true],
      ["Análise completa", "Mês a mês contra o ano anterior, temporadas e vendas por canal", false, false, true, true],
      ["Relatório de perda de metal", "Quanto ouro e prata caíram entre as pesagens, em qual etapa e com quem, e o balanço da oficina", false, false, true, true],
      ["Previsão de produção", "Peças e pedidos dos próximos meses, se a bancada dá conta e quanto metal separar", false, false, true, true],
      ["Previsão de vendas", "Quanto deve vender, em faixa, com a taxa de acerto na tela", false, false, false, true],
      ["Relatórios montados para a sua operação", "", false, false, false, true, "breve"],
      ["Visão de todas as unidades juntas", "Compare as fábricas no mesmo painel", false, false, false, true, "breve"]
    ]],
    ["Metal, ourives e mostruário", [
      ["Cotação do ouro e da prata todo dia", "Cada liga com o teor e o seu preço do grama, a margem que sobra e aviso quando o grama sobe", false, false, false, true],
      ["Custo do metal de cada pedido", "Peso final mais a perda do caminho, pela cotação do dia", false, false, false, true],
      ["Compra de metal planejada", "Até quando pedir e quanto, pelo saldo, pelo consumo e pelo prazo do fornecedor", false, false, false, true],
      ["Fechamento dos ourives", "Por peça ou por grama, com a perda acima da tolerância descontada", false, false, false, true],
      ["Ourives terceirizados", "Peso que saiu, peso que voltou, prazo e quanto pagar", false, false, false, true],
      ["Mostruário e consignado", "Maletas com os representantes, vendas, devoluções e acerto com comissão", false, false, false, true],
      ["Certificado da peça com QR code", "Emitido sozinho quando a peça fica pronta, com cartão e folha da embalagem: o cliente vê a sua marca, o metal, o teor, o peso e o caminho da peça", false, false, false, true],
      ["Orki analista", "Respostas prontas sobre a fábrica, com recomendação, e o resumo da semana", false, false, false, true],
      ["Fábrica 3D", "A bancada como uma fabriquinha com a placa da sua empresa: um boneco por pessoa, as fichas em cada mesa, quem avisou um problema e cada peça que fica pronta. Você decora com plantas, LED e quadros", false, false, false, true]
    ]],
    ["Pedidos", [
      ["Cadastro de pedidos na ORKA", "Sem precisar de outro sistema", true, true, true, true],
      ["Cadastro de clientes", "CPF ou CNPJ, contato, endereço e histórico de pedidos", true, true, true, true],
      ["Aviso no WhatsApp para o cliente", "Um clique abre a conversa com a mensagem pronta", true, true, true, true],
      ["Aviso automático no WhatsApp", "Enviado pela API oficial, sem ninguém clicar", false, false, false, true, "breve"],
      ["Importação por planilha", "", true, true, true, true],
      ["Integração com Tiny (Olist)", "Pedidos, clientes e produtos chegam sozinhos. A ORKA só lê o Tiny", true, true, true, true],
      ["Conferência com o Tiny", "Mostra o que não chegou, o que foi cancelado e o valor diferente", false, true, true, true],
      ["Lojas virtuais e Mercado Livre", "Nuvemshop, Shopify, WooCommerce, Tray, Irroba e Mercado Livre", false, true, true, true, "breve"],
      ["Integração com Bling", "Os pedidos do Bling chegam sozinhos, igual ao Tiny", false, true, true, true, "breve"],
      ["Shopee, Amazon, Magalu e TikTok Shop direto", "Assim que cada um aprovar a ORKA como parceira. Até lá, entram pelo Tiny", false, true, true, true, "breve"],
      ["Frete e etiquetas pelo Melhor Envio", "Cota o frete e imprime a etiqueta do pedido pronto", false, true, true, true, "breve"],
      ["API e webhooks", "Para ligar a ORKA a outros sistemas da sua empresa", false, false, true, true],
      ["Ficha técnica com baixa do material", "O material de cada peça sai do estoque sozinho", false, true, true, true],
      ["Cadastro pelo CEP e pelo CNPJ", "Endereço e dados da Receita preenchidos sozinhos", true, true, true, true],
      ["Integrações sob medida", "", false, false, false, true, "breve"]
    ]],
    ["Sua marca", [
      ["Logo e cores da sua empresa", "As cores do sistema saem da sua logo", false, false, true, true],
      ["Nome do sistema definido por você", "A marca ORKA sai das telas, fica só um selo discreto", false, false, true, true],
      ["Ficha de impressão com a sua logo", "", false, false, true, true],
      ["Endereço próprio", "sistema.suaempresa.com.br, configurado no seu domínio", false, false, true, true, "breve"],
      ["Temas e cores de pedras para cada pessoa", "Inclui menu embaixo (vidro líquido no Mac) e o painel Espectro", true, true, true, true],
      ["Entrada com a sua marca", "Ao entrar no dia, a logo da ORKA se abre na marca da sua empresa", false, false, true, true]
    ]],
    ["Equipe e segurança", [
      ["Pessoas usando", "Precisa de mais? Pessoa extra por R$ 19 no Essencial e no Pro (até 5) e R$ 15 no Enterprise (até 20)", "Até 5", "Até 15", "Até 40", "Ilimitado"],
      ["Unidades (fábricas)", "Mais de uma unidade chega em breve", "1", "1", "Até 5", "Quantas precisar", "breve"],
      ["Permissões por pessoa", "Cada um vê só as telas dele", true, true, true, true],
      ["Login com app autenticador", "", true, true, true, true],
      ["Entrar com a conta do Google", "", true, true, true, true, "breve"],
      ["Várias empresas na mesma conta", "Troca de empresa sem sair, para quem cuida de mais de um negócio", false, false, true, true, "breve"],
      ["Várias contas no mesmo navegador", "Uma por aba, cada uma com o seu tema", true, true, true, true],
      ["Histórico de quem fez o quê", "", "30 dias", "1 ano", "Completo", "Completo"]
    ]],
    ["Atendimento", [
      ["Suporte", "", "E-mail", "WhatsApp", "WhatsApp prioritário", "Gerente de conta só seu"],
      ["Tempo de resposta", "Em horário comercial", "Até 2 dias úteis", "No mesmo dia", "Até 4 horas", "Até 2 horas"],
      ["Implantação", "Presencial só na região de Franca (SP). No resto do Brasil, por chamada de vídeo", "Guiada por vídeo", "Online", "Online, acompanhada", "Presencial ou online, acompanhada"],
      ["Treinamento da equipe", "", false, "1 sessão", "Ilimitado", "Ilimitado"],
      ["Reunião de resultados", "Os números da fábrica revisados com você", false, false, "A cada 3 meses", "Todo mês"],
      ["Telas feitas sob medida", "Pensadas para o jeito da sua fábrica", false, false, false, true],
      ["Acesso antecipado aos recursos novos", "", false, false, true, true]
    ]]
  ];
  window.ORKA_PLANOS = { planos: PLANOS, recursos: RECURSOS, BR: BR };
})();
