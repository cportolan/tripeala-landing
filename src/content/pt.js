// Textos em português (Brasil). Edite aqui e rode `node src/build.js`.
// O que está entre [colchetes] são dados a completar antes de publicar.

module.exports = {
  lang: 'pt',
  htmlLang: 'pt-BR',
  label: 'Português',
  paths: { home: 'pt/', terms: 'pt/termos/', privacy: 'pt/privacidade/', deletion: 'pt/excluir-conta/', invite: 'invite/pt/' },

  invite: {
    title: "Você recebeu um convite de viagem no Tripeala",
    description: "Abra o convite para ver o roteiro, as reservas e os gastos da viagem, tudo no mesmo lugar.",
    lead: "Alguém adicionou você ao grupo de viagem. Ao entrar, vocês veem as mesmas viagens, reservas e gastos.",
    have: "Já tem o app?",
    open: "Abrir o convite",
    missing: "Ainda não tem?",
    steps: ["Baixe o Tripeala no Google Play. É grátis.", "Volte à mensagem e toque no link de novo.", "Crie sua conta ou entre, e adicionamos você ao grupo."],
    store: "Baixe no",
    testing: "O Tripeala está em fase de teste. Se o Google Play não mostrar o app, peça a quem convidou você para incluir você como testador.",
    ios: "Por enquanto o Tripeala está disponível só no Android. Guarde este link e abra em um celular Android.",
    desktop: "Abra este link no seu celular para entrar no grupo.",
    broken: "Falta uma parte deste link. Peça a quem convidou você para enviar de novo.",
    expiry: "O convite vence em 7 dias."
  },

  ui: {
    nav: { features: 'Recursos', plans: 'Planos', privacy: 'Privacidade' },
    footer: { terms: 'Termos e condições', privacy: 'Política de privacidade', deletion: 'Excluir minha conta', contact: 'Contato', rights: 'Todos os direitos reservados.' },
    langSwitch: 'Idioma',
    draftBanner: 'Rascunho a ser revisado por um profissional. Não é aconselhamento jurídico e deve ser adaptado antes de publicar o app.',
    updated: 'Última atualização',
    toc: 'Conteúdo',
    back: 'Voltar ao início'
  },

  home: {
    seoTitle: 'tripeala · App para organizar viagens e gastos',
    title: 'tripeala · Sua viagem, em um só lugar',
    description: 'O app para organizar suas viagens: roteiro dia a dia, gastos em qualquer moeda, checklist e seu mapa do mundo. Funciona sem sinal. Em breve no Android e iOS.',
    nav: { how: 'Como funciona', themes: 'Temas', plans: 'Planos', faq: 'Perguntas', cta: 'Baixar' },
    h1: 'Sua viagem, em um <em>só lugar.</em>',
    lead: 'Roteiro, reservas, gastos na moeda em que você pagou e um mapa com tudo o que você conheceu. Para viajar sozinho, a dois ou com amigos.',
    getOn: 'Disponível no',
    soonOn: 'Em breve no',
    soon: 'Ainda não está nas lojas. Siga a gente e avisamos no dia do lançamento.',
    perks: ['Grátis para começar', 'Funciona sem sinal', 'Español, português, English'],
    floatOffline: ['Sem sinal?', 'Fica salvo e sincroniza depois.'],
    floatBudget: ['Você pode gastar', 'USD 132', 'por dia'],
    ticker: ['Roteiro dia a dia', 'Gastos em BRL, USD, EUR ou ARS', 'Funciona sem sinal', 'Checklist compartilhado', 'Seu mapa do mundo', 'Gastos em grupo, se quiser', 'Lembretes de voos e check-in', 'Exporte em PDF'],
    howKicker: 'Como funciona',
    howTitle: 'A viagem toda, da ideia à volta.',
    steps: [
      { label: 'Roteiro', title: 'A viagem toda, dia a dia.', text: 'Voos, hotéis, carros e passeios no lugar certo, com o horário local de cada destino e o que falta pagar.', shot: 'viaje_atardecer' },
      { label: 'Gastos', title: 'Um gasto. Três toques.', text: 'Valor, categoria e pronto. Na moeda em que você pagou, mesmo sem sinal.', shot: 'cargargasto_atardecer' },
      { label: 'Orçamento', title: 'O dinheiro vai dar?', text: 'Veja quanto já gastou e quanto pode gastar por dia para chegar bem ao fim da viagem.', shot: 'gastos_atardecer' },
      { label: 'Checklist', title: 'Para não esquecer nada.', text: 'Monte a lista do que levar e fazer antes de sair, e compartilhe com quem viaja com você.', shot: 'checklist_atardecer' },
      { label: 'Estatísticas', title: 'Quanto, em quê e quando.', text: 'Gasto por categoria, por pessoa e por dia, para saber para onde foi o dinheiro (e planejar melhor a próxima).', shot: 'estadisticas_atardecer' }
    ],
    featKicker: 'Feito para viajar de verdade',
    featTitle: 'Os detalhes que fazem a diferença.',
    features: [
      { icon: 'offline', title: 'Funciona sem sinal', text: 'Registre tudo no avião, na estrada ou no meio da montanha. Sincroniza quando a conexão voltar.' },
      { icon: 'fx', title: 'Qualquer moeda', text: 'Guardamos o valor que você pagou e mostramos o equivalente na moeda da viagem, com a cotação do dia.' },
      { icon: 'group', title: 'Em grupo, se quiser', text: 'A dois ou em dez. Dividir gastos é opcional: se vocês viajam juntos e não dividem, não precisa.' },
      { icon: 'bell', title: 'Lembretes', text: 'Voos, check-in e pagamentos pendentes, com avisos que você escolhe.' },
      { icon: 'pdf', title: 'Tudo em PDF', text: 'Roteiro, gastos e checklist em um PDF para imprimir ou compartilhar.' },
      { icon: 'lang', title: 'Três idiomas', text: 'Português, espanhol e inglês. Usa o idioma e a moeda do seu celular.' }
    ],
    mapKicker: 'Meu mapa',
    mapTitle: 'Pinte o mundo.',
    mapText: 'Cada país que você visita fica pintado no seu globo, só de registrar suas viagens. Gire e veja tudo o que já percorreu.',
    mapLevels: [['Visitados', 'Os países das viagens que você já fez.'], ['Planejados', 'Os das suas próximas viagens.'], ['Por descobrir', 'Tudo o que ainda falta.']],
    themesKicker: 'Temas',
    themesTitle: 'Do seu jeito.',
    themesText: 'Cinco temas para o app ficar com a sua cara. Toque em um e veja como muda.',
    themes: ['Entardecer', 'Oceano', 'Selva', 'Lavanda', 'Noite'],
    plansKicker: 'Planos',
    plansTitle: 'Comece grátis. Cresça quando o grupo crescer.',
    plansSub: 'Sem sinal, checklist e lembretes estão em todos os planos.',
    perMonth: '/mês',
    popular: 'O mais escolhido',
    plans: [
      { name: 'Mochila', tag: 'Grátis', price: '0', items: ['2 viagens ativas', 'Grupo de até 2 pessoas', 'Mapa de países e PDF do roteiro', 'Sem sinal, checklist e lembretes'] },
      { name: 'Valija', tag: 'Básico', price: '5', featured: true, items: ['Viagens ativas ilimitadas', 'Grupos de até 6 pessoas', 'Divisão por valores exatos e estatísticas globais', 'Todos os temas e PDF de gastos'] },
      { name: 'Trotamundos', tag: 'Completo', price: '15', items: ['Tudo do plano Valija', 'Grupos de até 12 pessoas', 'Modelos ilimitados e 10 GB de anexos', '“Seu ano viajando”, o resumo do seu ano'] }
    ],
    plansNote: 'Preços de referência em dólares. Cada loja cobra na sua moeda local. A assinatura renova automaticamente e pode ser cancelada quando quiser no Google Play ou na App Store.',
    faqKicker: 'Perguntas',
    faqTitle: 'O que mais nos perguntam.',
    faq: [
      ['É grátis?', 'Sim. O plano Mochila é grátis para sempre e dá conta de uma viagem a dois. Se quiser mais viagens, mais pessoas ou mais funções, há planos pagos.'],
      ['Funciona sem sinal?', 'Sim. Tudo o que você registra fica salvo primeiro no celular e sincroniza quando a conexão voltar.'],
      ['Quais moedas posso usar?', 'Real, dólar, euro, peso argentino e outras. Guardamos o valor original e mostramos o equivalente na moeda da viagem. É só um registro: não conectamos suas contas bancárias.'],
      ['Posso usar com meu grupo?', 'Sim. Você convida quem viaja com você e todos veem a mesma viagem. Dividir gastos é opcional.'],
      ['Em quais idiomas e celulares?', 'Em português, espanhol e inglês, para Android e iOS.'],
      ['Quando sai?', 'Em breve. Siga a gente nas redes e avisamos no dia em que estiver nas lojas.'],
      ['E os meus dados?', 'São seus. Você pode excluir sua conta quando quiser. Contamos tudo na política de privacidade.']
    ],
    socialKicker: 'Siga a gente',
    socialTitle: 'Dicas, destinos e novidades do lançamento.',
    socialText: 'Publicamos ideias para viajar melhor e avisamos primeiro quando o app sair.',
    socialSoon: 'Em breve',
    ctaTitle: 'Para onde você vai?',
    ctaText: 'tripeala chega em breve ao Android e iOS.',
    contactText: 'Dúvidas? Escreva para'
  },

  terms: {
    title: 'Termos e condições',
    description: 'Termos e condições de uso do app Tripeala.',
    intro: 'Estes termos regulam o uso do aplicativo Tripeala (o “App”) e deste site. Ao criar uma conta ou usar o App, você aceita estes termos. Se não concordar, não use o App.',
    sections: [
      ['Quem somos', `<p>O App é desenvolvido e oferecido por <strong>Tripeala</strong>, um projeto independente com sede na República Argentina (“Tripeala” ou “nós”), que aparece como desenvolvedor no Google Play e na App Store. Você pode nos contatar em <a href="mailto:{{email}}">{{email}}</a>.</p>`],
      ['O serviço', `<p>Tripeala é uma ferramenta para planejar e organizar viagens: criar viagens, guardar reservas e anexos, registrar gastos (com ou sem internet), dividir contas entre viajantes se você quiser, montar listas de bagagem, receber lembretes e marcar em um mapa os lugares que você visitou, planeja ou quer conhecer.</p><p>O App não vende passagens nem reservas, não processa pagamentos entre viajantes e não está vinculado a bancos ou carteiras digitais. Tudo o que é registrado no App é informativo e inserido pelo usuário.</p>`],
      ['Sua conta', `<ul><li>Você pode criar uma conta com e-mail e senha, com Google ou com Apple.</li><li>Você precisa ter pelo menos 13 anos. Se tiver menos de 18, precisa da autorização dos pais ou responsável.</li><li>Você é responsável por manter a confidencialidade do seu acesso e pelas informações que registra. Avise-nos se notar uso não autorizado.</li><li>Você pode excluir sua conta a qualquer momento pelo App ou seguindo os passos em <a href="{{deletionUrl}}">Excluir minha conta</a>.</li></ul>`],
      ['Grupos de viagem', `<p>Você pode convidar outras pessoas para o seu grupo. Os membros de um grupo veem e podem editar as viagens, reservas, gastos, listas e lugares desse grupo conforme o seu papel. Antes de convidar alguém, lembre que essa pessoa verá essas informações. O proprietário do grupo pode remover membros, e a assinatura paga de um grupo beneficia todos os seus membros dentro desse grupo.</p>`],
      ['Planos e assinaturas', `<ul><li>O App tem um plano gratuito e planos pagos com assinatura mensal ou anual. Os recursos e limites de cada plano são mostrados no App antes do pagamento.</li><li>Os pagamentos são processados exclusivamente pelo Google Play ou pela App Store, com a conta da loja que você usa. Não recebemos nem guardamos os dados do seu cartão.</li><li><strong>A assinatura é renovada automaticamente</strong> ao final de cada período, a menos que você a cancele pelo menos 24 horas antes da renovação nas configurações de assinaturas da sua loja.</li><li>Se houver um teste grátis, ao final dele o plano escolhido será cobrado, a menos que você cancele antes.</li><li>Os reembolsos seguem as políticas do Google Play ou da Apple. Isso não limita os direitos garantidos pelo Código de Defesa do Consumidor ou pela lei do seu país, incluindo o direito de arrependimento quando aplicável.</li><li>Podemos alterar preços ou recursos dos planos com aviso prévio. As mudanças de preço valem a partir da renovação seguinte e a loja pode pedir que você as aceite.</li><li>Se você mudar para um plano inferior, não apagamos seus dados: o que ultrapassar os limites do plano gratuito fica somente para leitura.</li></ul>`],
      ['Cotações e cálculos', `<p>O App mostra conversões entre moedas usando cotações de fontes públicas de terceiros (por exemplo, DolarAPI). Elas são indicativas, podem ter atrasos ou erros e não constituem aconselhamento financeiro. Totais, saldos e divisões de gastos dependem dos dados inseridos pelos usuários.</p>`],
      ['Uso aceitável', `<p>Você não pode usar o App para atividades ilegais, para enviar conteúdo que viole direitos de terceiros, que seja ofensivo ou que contenha software malicioso, nem para tentar acessar dados de outras pessoas, sobrecarregar ou violar nossos sistemas, ou copiar ou revender o serviço.</p>`],
      ['Seu conteúdo', `<p>O que você registra no App (viagens, gastos, notas, anexos, fotos de perfil) é seu. Você nos concede uma licença limitada, não exclusiva e gratuita para armazená-lo, processá-lo e exibi-lo apenas para prestar o serviço a você e aos membros dos seus grupos. O tratamento dos seus dados pessoais é explicado na <a href="{{privacyUrl}}">Política de privacidade</a>.</p>`],
      ['Propriedade intelectual', `<p>O App, seu design, marca, logo e código pertencem a nós ou são usados sob licença. Estes termos não lhe dão nenhum direito sobre eles, exceto o de usar o App de forma pessoal e não comercial.</p><p>Os dados de lugares da busca de destinos são do <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap</a> e de seus colaboradores, e estão disponíveis sob a licença Open Database License (ODbL).</p>`],
      ['Disponibilidade', `<p>Fazemos o possível para que o App funcione continuamente, mas pode haver interrupções, erros ou manutenções. As alterações feitas sem internet ficam salvas no seu celular até serem sincronizadas: se você apagar o App ou perder o celular antes de sincronizar, essas alterações podem ser perdidas. Recomendamos exportar em PDF as informações importantes das suas viagens.</p>`],
      ['Responsabilidade', `<p>Na medida permitida pela lei, o App é oferecido “no estado em que se encontra”. Não somos responsáveis por reservas, pagamentos ou serviços contratados com terceiros, por decisões tomadas com base em cotações ou cálculos do App, nem por perdas indiretas. Nada disso limita os direitos garantidos pelas leis de defesa do consumidor aplicáveis.</p>`],
      ['Suspensão e encerramento', `<p>Você pode deixar de usar o App e excluir sua conta quando quiser. Podemos suspender ou encerrar contas que violem estes termos, avisando quando possível. Excluir a conta não cancela automaticamente uma assinatura feita na loja: cancele-a também no Google Play ou na App Store.</p>`],
      ['Termos adicionais para iOS', `<p>Se você baixar o App na App Store: estes termos são entre você e nós, não com a Apple. A Apple não é responsável pelo App nem pelo seu conteúdo, não tem obrigação de prestar manutenção ou suporte e não responde por reclamações relacionadas ao App (incluindo reclamações sobre o produto, conformidade legal ou propriedade intelectual). Se o App não cumprir alguma garantia aplicável, você pode avisar a Apple, que poderá reembolsar o valor pago, se houver. A Apple e suas subsidiárias são terceiros beneficiários destes termos e podem exigir seu cumprimento. Você declara que não está em um país sujeito a embargo dos Estados Unidos nem em listas de pessoas restritas. Também se aplicam os <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" rel="noopener">termos de uso da Apple</a>.</p>`],
      ['Alterações nestes termos', `<p>Podemos atualizar estes termos. Se a mudança for importante, avisaremos no App ou por e-mail antes que entre em vigor. Se você continuar usando o App depois disso, entende-se que aceita a nova versão.</p>`],
      ['Lei aplicável', `<p>Estes termos são regidos pelas leis da República Argentina. Se você for consumidor, pode apresentar reclamações nos tribunais e órgãos de defesa do consumidor do seu domicílio e mantém os direitos garantidos pela lei do seu país de residência.</p>`],
      ['Contato', `<p>Para dúvidas sobre estes termos: <a href="mailto:{{email}}">{{email}}</a>.</p>`]
    ]
  },

  privacy: {
    title: 'Política de privacidade',
    description: 'Como o app Tripeala coleta, usa, compartilha e protege seus dados.',
    intro: 'Esta política explica quais dados o app Tripeala (o “App”) coleta, para que os usamos, com quem os compartilhamos e quais são os seus direitos. Escrevemos em linguagem simples: se algo não ficar claro, escreva para nós.',
    summaryTitle: 'Resumo',
    summary: ['Não vendemos seus dados nem mostramos publicidade.', 'Não acessamos a localização GPS do seu celular: o mapa é montado com os destinos que você registra.', 'Não vemos os dados do seu cartão: os pagamentos são processados pelo Google Play ou pela App Store.', 'Você pode exportar suas viagens em PDF e excluir sua conta e seus dados quando quiser.'],
    sections: [
      ['Controlador dos dados', `<p><strong>Tripeala</strong>, projeto independente com sede na República Argentina e desenvolvedor do App no Google Play e na App Store, é o controlador dos seus dados. Contato: <a href="mailto:{{email}}">{{email}}</a>.</p>`],
      ['Quais dados coletamos', `<div class="tbl"><table><thead><tr><th>Tipo</th><th>Dados</th><th>Origem</th></tr></thead><tbody>
<tr><td>Conta</td><td>Nome, e-mail, senha (armazenada criptografada) ou identificador do Google ou da Apple. Se você usar “Ocultar meu e-mail” da Apple, recebemos um endereço de encaminhamento.</td><td>Você, Google ou Apple</td></tr>
<tr><td>Perfil</td><td>Nome de exibição, foto ou avatar opcional, idioma, moeda padrão, país de residência, tema e preferências de notificações.</td><td>Você e as configurações regionais do celular</td></tr>
<tr><td>Viagens e reservas</td><td>Destinos, datas, viajantes, reservas, códigos de reserva, notas, roteiros e listas de bagagem.</td><td>Você e seu grupo</td></tr>
<tr><td>Gastos</td><td>Valor, moeda, categoria, data, descrição, quem pagou, como é dividido e tipo de meio de pagamento (por exemplo, dinheiro ou cartão). Não pedimos números de cartão nem dados bancários.</td><td>Você e seu grupo</td></tr>
<tr><td>Lugares do mapa</td><td>Países e cidades dos destinos que você registra nas suas viagens.</td><td>Você e seu grupo</td></tr>
<tr><td>Anexos</td><td>Arquivos que você envia, como vouchers, tickets ou confirmações.</td><td>Você e seu grupo</td></tr>
<tr><td>Assinatura</td><td>Plano atual, datas de início e renovação, loja e identificador da compra. Não recebemos dados de cartões.</td><td>Google Play, App Store e RevenueCat</td></tr>
<tr><td>Dados técnicos</td><td>Token para notificações push, modelo e sistema operacional do celular, versão do App, idioma e região, e registros de erros.</td><td>Seu celular</td></tr>
</tbody></table></div>
<p>O que você registra também fica salvo no seu celular para o App funcionar sem internet, e é apagado se você desinstalar o App ou sair da conta. Se você ativar o desbloqueio por digital ou rosto ao abrir o App (em Perfil → Segurança), a verificação é feita pelo seu celular, que também permite usar o PIN ou padrão dele: o App só sabe se deu certo, e nunca recebemos nem guardamos seus dados biométricos.</p>
<p>O App não acessa sua localização precisa, contatos, microfone nem câmera. Das suas fotos e arquivos, só recebe os que você escolhe enviar.</p>`],
      ['Para que os usamos', `<ul><li>Criar e manter sua conta e fazer login.</li><li>Oferecer os recursos do App: guardar e sincronizar suas viagens, calcular totais, conversões e saldos, mostrar seu mapa e suas estatísticas e gerar PDFs.</li><li>Compartilhar as informações com os membros dos grupos aos quais você pertence.</li><li>Enviar as notificações e lembretes que você ativou.</li><li>Gerenciar sua assinatura e os limites do seu plano.</li><li>Responder dúvidas, prestar suporte e enviar avisos importantes sobre o serviço.</li><li>Manter a segurança, prevenir abusos e corrigir erros.</li></ul><p>Não usamos seus dados para publicidade nem para criar perfis comerciais, e não os vendemos.</p>`],
      ['Base legal', `<p>Tratamos seus dados porque são necessários para prestar o serviço que você solicitou (execução de contrato), com o seu consentimento (por exemplo, para notificações, que você pode desativar), para cumprir obrigações legais e por nosso legítimo interesse em manter o App seguro e funcionando.</p>`],
      ['Com quem compartilhamos', `<p>Apenas com os membros dos seus grupos de viagem e com fornecedores que nos ajudam a operar o App, que tratam os dados em nosso nome e com obrigações de confidencialidade:</p><ul><li><strong>Supabase</strong>: banco de dados, autenticação e armazenamento de arquivos.</li><li><strong>Google</strong> e <strong>Apple</strong>: login, se você escolher usá-los, e processamento de pagamentos em suas lojas.</li><li><strong>RevenueCat</strong>: gestão do status das assinaturas.</li><li><strong>Expo</strong> (e os serviços de notificações do Google e da Apple): envio de notificações push e de atualizações do App. Para saber se há uma atualização, o App informa a sua versão, o sistema operacional e um identificador de instalação aleatório.</li></ul><p><strong>Busca de destinos.</strong> Quando você busca um destino, seu celular consulta diretamente o Nominatim, o buscador do OpenStreetMap, operado pela OpenStreetMap Foundation de forma independente. Ele recebe o texto que você digitou, o idioma do App e dados técnicos da conexão, como seu endereço IP. Não enviamos seu nome, seu e-mail nem os dados das suas viagens. Recomendamos não digitar dados pessoais nessa busca. Você pode ler a <a href="https://osmfoundation.org/wiki/Privacy_Policy" rel="noopener">política de privacidade deles</a> (em inglês).</p><p>Para as cotações, consultamos serviços públicos (por exemplo, DolarAPI) sem enviar dados pessoais. Também podemos compartilhar dados se a lei ou uma autoridade competente exigir.</p>`],
      ['Transferências internacionais', `<p>Alguns fornecedores armazenam dados em servidores fora do seu país (por exemplo, nos Estados Unidos ou na União Europeia). Nesses casos, exigimos medidas de proteção adequadas, como cláusulas contratuais, conforme a legislação aplicável.</p>`],
      ['Por quanto tempo os guardamos', `<p>Enquanto sua conta estiver ativa. Se você excluir sua conta, apagamos seus dados pessoais em até 30 dias, exceto o que precisarmos manter por obrigação legal (por exemplo, registros de faturamento), guardado apenas pelo tempo exigido. As cópias de segurança são apagadas em seus ciclos normais, de até 30 dias adicionais.</p><p>Se você fazia parte de um grupo com outras pessoas, as viagens e os gastos compartilhados que continuam necessários para elas são mantidos sem o seu nome (por exemplo, como “Ex-membro”).</p>`],
      ['Segurança', `<p>Usamos conexões criptografadas (HTTPS), senhas armazenadas com hash, regras de acesso por usuário e grupo no banco de dados e acesso restrito aos sistemas. Nenhum sistema é totalmente seguro: se detectarmos um incidente que afete seus dados, avisaremos conforme exigido pela lei.</p>`],
      ['Seus direitos', `<p>Você pode acessar seus dados, corrigi-los, atualizá-los, pedir sua exclusão, opor-se a certos usos e pedir uma cópia em formato portável. No App você pode corrigir seus dados, excluir sua conta e baixar em PDF o roteiro e o checklist de cada viagem (e também os gastos, com os planos Valija e Trotamundos). O PDF é um resumo para ler ou compartilhar: se quiser uma cópia completa dos seus dados, peça de graça, com qualquer plano. Para isso e para o restante, escreva para <a href="mailto:{{email}}">{{email}}</a> e responderemos dentro dos prazos legais.</p><p>Se você mora no Brasil, tem os direitos previstos na LGPD (Lei 13.709/2018), incluindo o de peticionar à Autoridade Nacional de Proteção de Dados (ANPD). Se mora na Argentina (Lei 25.326), na União Europeia (RGPD) ou na Califórnia (CCPA), tem também os direitos dessas normas, incluindo o de reclamar à autoridade do seu país.</p>`],
      ['Excluir sua conta', `<p>Você pode excluir sua conta e seus dados no App em <strong>Perfil → Segurança → Excluir conta</strong>, ou seguindo os passos em <a href="{{deletionUrl}}">Excluir minha conta</a> mesmo que não tenha mais o App instalado.</p>`],
      ['Menores de idade', `<p>O App não é destinado a menores de 13 anos e não coletamos seus dados intencionalmente. Se você é pai, mãe ou responsável e acredita que um menor nos forneceu dados, escreva para nós e os excluiremos.</p>`],
      ['Alterações nesta política', `<p>Se mudarmos esta política de forma importante, avisaremos no App ou por e-mail antes que a mudança seja aplicada. A data da última atualização aparece acima.</p>`],
      ['Contato', `<p>Para qualquer dúvida sobre privacidade: <a href="mailto:{{email}}">{{email}}</a>.</p>`]
    ]
  },

  deletion: {
    title: 'Excluir sua conta do Tripeala',
    description: 'Como solicitar a exclusão da sua conta do Tripeala e dos dados associados.',
    intro: 'Você pode excluir sua conta do Tripeala e seus dados a qualquer momento, pelo App ou por esta página, mesmo que não o tenha mais instalado.',
    appTitle: 'Pelo App',
    appSteps: ['Abra o Tripeala e faça login.', 'Vá em <strong>Perfil → Segurança</strong>.', 'Toque em <strong>Excluir conta</strong> (fica no final) e confirme digitando a palavra pedida.', 'Se você for o único proprietário de um grupo com outros membros, primeiro precisará transferir a propriedade para outro membro.'],
    webTitle: 'Sem o App',
    webText: 'Escreva do e-mail com o qual você se cadastrou para <a href="mailto:{{email}}?subject=Excluir%20minha%20conta%20do%20Tripeala">{{email}}</a> com o assunto “Excluir minha conta”. Para proteger sua conta, pediremos que você confirme a solicitação por esse e-mail. Se você se cadastrou com a Apple usando “Ocultar meu e-mail”, informe o endereço de encaminhamento que aparece nas configurações do seu Apple ID.',
    whatTitle: 'O que é excluído e o que é mantido',
    what: ['São excluídos sua conta, seu perfil, suas viagens pessoais, gastos, lugares marcados, listas, anexos e preferências.', 'As viagens e gastos de grupos com outras pessoas são mantidos para elas sem o seu nome (você aparece como “Ex-membro”).', 'Os registros que a lei nos obriga a guardar (por exemplo, de faturamento) são mantidos apenas pelo tempo exigido.', 'A exclusão é concluída em até 30 dias; as cópias de segurança são apagadas em seus ciclos normais.'],
    subTitle: 'Importante: sua assinatura',
    subText: 'Excluir a conta não cancela uma assinatura feita no Google Play ou na App Store. Cancele-a na loja para que não seja renovada: no Android, Google Play → Pagamentos e assinaturas → Assinaturas; no iPhone, Ajustes → seu nome → Assinaturas.'
  }
};
