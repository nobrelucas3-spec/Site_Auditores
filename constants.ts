import { NewsCategory, NewsItem, ServiceLink, PartnerLink } from './types';
import { Announcement } from './types/announcement';

export const BOARD_MEMBERS = [
  { name: 'Roubier Muniz de Souza', role: 'Presidente', image: '/diretoria/roubier_muniz.png' },
  { name: 'Nelson Barreto Coutinho Bezerra de Menezes', role: 'Vice-Presidente', image: '/logo.png' },
  { name: 'Lucas Nobre de Almeida', role: 'Diretor Administrativo-Financeiro', image: '/diretoria/lucas_nobre.jpg' },
  { name: 'Talita Hermógenes Fernandes', role: 'Diretora para Assuntos Técnicos e Jurídicos', image: '/logo.png' },
];

export const FISCAL_COUNCIL_ASSOCIATION = [
  'Camila Cômodo Ferrari Sabino',
  'Eliana Maria de Paula',
  'Francisco José Gominho Rosa'
];

export const FISCAL_COUNCIL_SYNDICATE = [
  'Camila Cômodo Ferrari Sabino',
  'Eliana Maria de Paula',
  'Francisco José Gominho Rosa',
  'Adolfo Luiz Souza de Sá',
  'José Ricardo Borges de Oliveira'
];

export const PARTNERS: PartnerLink[] = [
  { 
    name: 'Wellhub (Antigo Gympass) via Clubs', 
    discount: 'Planos corporativos a partir de R$ 35,90', 
    category: 'Saúde e Bem-estar', 
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&q=80&w=600',
    link: 'https://docs.google.com/forms/d/1IVmD_b8Ocnweqz9iatppaZxoJik1ZXNoYSerLl8RRDY/viewform',
    description: `
      <p class="mb-2">Benefício exclusivo via parceria ANTC/Clubs para promoção da saúde e qualidade de vida.</p>
      <p class="mb-2"><strong>Como aderir:</strong></p>
      <ol class="list-decimal pl-4 space-y-1 mb-3">
        <li>Preencha o formulário de adesão oficial.</li>
        <li>Aguarde o contato da ANTC (prazo médio de 3 dias úteis).</li>
        <li>Siga as instruções enviadas por e-mail para ativar sua conta.</li>
      </ol>
      <p class="text-primary-700 font-bold mb-1">Dúvidas? (61) 2017-6600</p>
      <p class="text-xs text-gray-500 italic"><a href="https://wellhub.com/pt-br/search/" target="_blank" class="underline">Clique aqui para buscar academias</a></p>
    `
  },
  {
    name: 'Universidade Católica de Pernambuco',
    discount: 'Descontos especiais em graduação e pós',
    category: 'Educação',
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600',
    description: '<p>Condições exclusivas para associados e dependentes em cursos de graduação, especialização, mestrado e doutorado oferecidos pela Unicap.</p>'
  },
  {
    name: 'ACE-Clube Escola de Tênis Ltda',
    discount: 'Condições especiais para aulas e locações',
    category: 'Lazer e Esportes',
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=600',
    description: '<p>Descontos especiais na matrícula, aulas e aluguel de quadras para a prática esportiva.</p>'
  },
  {
    name: 'AABB – Associação Atlética Banco do Brasil',
    discount: 'Isenção na joia e descontos na mensalidade',
    category: 'Lazer e Esportes',
    image: 'https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&q=80&w=600',
    description: '<p>Acesso completo à infraestrutura de lazer, esportes e eventos da AABB Recife para o filiado e sua família com valor subsidiado.</p>'
  },
  {
    name: 'Fisco Saúde',
    discount: 'Condições exclusivas e taxa de adesão super reduzida',
    category: 'Saúde',
    image: '/news/convenio-fisco-saude.jpeg',
    description: `
      <p class="mb-2">Assistência médica hospitalar de excelência com ampla rede credenciada dos principais hospitais, clínicas e laboratórios de Pernambuco.</p>
      <p class="mb-2"><strong>Campanha Especial:</strong> Taxa de adesão super reduzida e condições especiais até 31 de dezembro de 2026 para associados e dependentes.</p>
      <p class="text-primary-700 font-bold mb-1">Telefone / WhatsApp: (81) 3126-7713</p>
      <p class="text-xs text-gray-500 italic">E-mail: cadastro@fiscosaudepe.com.br</p>
    `
  },
  {
    name: 'Uniodonto Recife',
    discount: 'Planos odontológicos empresariais',
    category: 'Saúde',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600',
    description: '<p>Ampla cobertura odontológica com rede credenciada de excelência e mensalidades com desconto direto para os associados.</p>'
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'entrevista-thaisse-craveiro-presidenta-antc',
    title: '“A independência do auditor é a garantia do cidadão de que o recurso público será bem aplicado”, afirma Thaisse Craveiro, presidente da ANTC',
    summary: 'Em entrevista à Associação dos Auditores de Controle Externo do TCE-PE, a dirigente nacional defende salvaguardas contra pressões políticas, exclusividade na instrução processual e destaca o pioneirismo de Pernambuco na luta associativa.',
    date: '2026-12-19T12:00:00',
    imageUrl: '/news/thaisse-craveiro-antc-capa.jpg',
    imagePosition: 'center',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/thaisse-craveiro-antc.jpg" alt="Thaisse Craveiro, presidente da ANTC, na Casa dos Auditores" class="w-full max-w-md mx-auto h-auto rounded-xl shadow-lg border border-gray-100 cursor-zoom-in" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Thaisse Craveiro, presidente da ANTC, durante visita à Casa dos Auditores.</p>
      </div>

      <p class="mb-4">A defesa das garantias e prerrogativas da carreira de auditor de controle externo é um dos pilares da atuação da Associação Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (ANTC). Em visita e diálogo com os auditores do Tribunal de Contas de Pernambuco (TCE-PE), a presidente da entidade, <strong class="text-slate-900">Thaisse Craveiro</strong>, abordou temas estratégicos que impactam diretamente o exercício da função pública e a sociedade.</p>

      <p class="mb-4">Entre os pontos centrais, Thaisse detalhou a atuação da ANTC na construção de um parâmetro nacional de governança para proteger o auditor contra interferências políticas, a relevância da instrução processual conduzida exclusivamente por servidores concursados e os novos desafios trazidos pela fiscalização do Comitê Gestor do IBS na Reforma Tributária.</p>

      <p class="mb-4">A dirigente também fez questão de ressaltar o papel histórico da Associação de Pernambuco como berço e referência para o associativismo nacional da categoria.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Confira a entrevista</h3>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Associação TCE-PE: Por que a fase de instrução processual nos Tribunais de Contas deve ser conduzida exclusivamente por auditores concursados?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> Somos uma instituição superior de auditoria e controle. Trabalhamos diretamente com os responsáveis pela administração da coisa pública que, ao prestarem contas, têm direito ao devido processo legal. No âmbito desse processo, precisamos assegurar que a condução seja feita por agentes legítimos. Os Tribunais de Contas exercem suas competências em três funções distintas: a de auditoria e instrução; a de Ministério Público de Contas (custos legis); e a de julgamento. A garantia do auditor concursado na fase de instrução resguarda tanto o gestor quanto a sociedade de que a produção de provas será conduzida por um agente legítimo, que ingressou por concurso público de nível superior, com independência funcional, sem vínculos político-partidários e com atribuições legais específicas para a coleta de evidências, instrução e emissão de conclusões técnicas.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">O que a ANTC tem feito para assegurar que o auditor trabalhe livre de pressões ou interferências políticas?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> A ANTC tem atuado na construção de um projeto mínimo nacional de governança, com mecanismos e salvaguardas institucionais que blindem essa atuação. Invariavelmente, o trabalho do auditor contraria fortes interesses políticos e econômicos. Por isso, precisamos de estruturas institucionais sólidas que protejam esse profissional, garantindo que ele conduza seus procedimentos e emita conclusões estritamente técnicas, sem sofrer interferências internas ou externas.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Por que os cargos de chefia e direção da área de fiscalização precisam ser ocupados privativamente por auditores de carreira?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> A lógica é simples: quem não possui competência legal para exercer determinada atribuição, muito menos possui legitimidade para coordená-la. O diretor ou coordenador da área de fiscalização é quem valida as matrizes, encerra a instrução e emite parecer sobre o posicionamento conclusivo da equipe. Portanto, a ocupação privativa por auditores de carreira é um requisito não apenas de legitimidade, mas de estrita regularidade e segurança jurídica. Quando você compromete a auditoria de controle externo, mata o controle social na raiz, exatamente onde ele nasce.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">A quem interessa fragilizar a independência técnica dos relatórios de auditoria?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> Essa é uma discussão que tem amadurecido nacionalmente sobre a importância de ambientes estruturados para o exercício das funções públicas. Ambientes fragilizados — sem salvaguardas institucionais e sem critérios robustos de governança — abrem espaço para desvirtuamentos e fissuras que não atendem ao interesse público. O que precisamos proteger, acima de tudo, é o patrimônio da sociedade.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Como o enfraquecimento da auditoria atinge diretamente o cidadão e os serviços públicos?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> Atinge frontalmente. Quando o Tribunal de Contas tem a sua auditoria comprometida, o controle morre na raiz. Abre-se margem para direcionamentos indevidos, perseguição de adversários, favorecimento de aliados ou foco em objetos de pouca relevância, enquanto grandes obras e áreas essenciais deixam de ser fiscalizadas. A sociedade muitas vezes confunde o Tribunal apenas com o órgão julgador, mas é o relatório do auditor que possui valor próprio, técnico e informativo, gerando insumos vitais para proteger os recursos públicos. Sem uma auditoria independente, o cidadão fica desprotegido.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Qual é o maior desafio atual na consolidação de um padrão nacional de atribuições para a carreira?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> O primeiro desafio é fazer a sociedade compreender que o auditor de controle externo é o guardião dos seus próprios interesses. O Estado arrecada tributos das famílias e essa receita precisa ser gerida com integridade. A sociedade será nossa maior aliada quando enxergar que o auditor é o olhar técnico e imparcial da população sobre os gastos públicos. O segundo desafio é enfrentar a ausência de interesse político em fortalecer a fiscalização, já que estruturas frágeis costumam ser mais convenientes para determinados grupos.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">O que muda no trabalho dos Tribunais de Contas com a fiscalização dos novos tributos da Reforma Tributária?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> Os Tribunais de Contas receberam uma competência de altíssima relevância e precisam fazer jus à confiança do legislador e da sociedade. A fiscalização do Comitê Gestor do IBS, expressamente confiada aos auditores de controle externo pela Lei Complementar nº 227, envolverá cifras na casa dos trilhões. Trata-se de um modelo econômico e tributário inédito, que causará forte impacto nas receitas municipais e estaduais e na repactuação de contratos públicos. Temos a responsabilidade de zelar pelo equilíbrio e pela higidez desse processo, garantindo que a transição ocorra sem sobressaltos ou descontinuidade das políticas públicas essenciais.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Como transformar a auditoria tradicional em uma fiscalização que realmente meça a entrega dos serviços públicos?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> O mandato constitucional dos Tribunais de Contas é amplo. O ponto central é escolher o instrumento de controle mais adequado para cada realidade: auditorias concomitantes, levantamentos, acompanhamentos ou asseguração da fidedignidade das contas públicas. Além disso, temos avançado nas avaliações de políticas públicas, processos robustos que permitem mensurar cientificamente se uma política governamental é, de fato, efetiva e se entrega resultados reais para a população.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Qual é o peso da atuação dos auditores do TCE-PE nas conquistas nacionais da categoria?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> A Associação dos Auditores de Pernambuco foi fundamental inclusive para a fundação da própria ANTC. Os colegas do TCE-PE já possuíam um histórico consolidado de organização em torno do interesse público e da carreira. A ANTC bebeu muito dessa fonte e dessa maturidade. Vários auditores pernambucanos são fundadores da nossa entidade nacional e continuam contribuindo com sua experiência para as novas gerações.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Você defende o compromisso de “entregar a carreira melhor do que a recebemos”. O que isso exige de cada auditor no cotidiano?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> Esse é um mantra que carregamos na ANTC e que vale para todo servidor público: temos uma responsabilidade geracional de aprimorar a instituição em benefício da sociedade. O associativismo nos leva a espaços onde a atuação funcional isolada não alcança, mas a força desse projeto depende de cada um. Como lembrava Francisco Gominho, ex-presidente da ANTC, ser auditor de controle externo é uma postura diária — na defesa da independência funcional, no rigor das conclusões e na ética profissional em cada fiscalização.</p>

      <p class="mt-8 mb-3"><strong class="text-primary-900">Que recado você deixa para os auditores do TCE-PE sobre a participação ativa na vida associativa?</strong></p>

      <p class="mb-4"><strong class="text-slate-900">Thaisse Craveiro:</strong> O recado é que esse projeto é estritamente coletivo. O fortalecimento do controle externo não pertence exclusivamente à ANTC ou à Associação de Pernambuco, mas a todos os auditores do Brasil. O corpo técnico do TCE-PE é extremamente qualificado e respeitado. É fundamental que os colegas participem dos debates, deem retaguarda às suas entidades e se posicionem ativamente. Para a ANTC, é motivo de imenso orgulho representar e caminhar ao lado dos auditores de controle externo de Pernambuco.</p>
    `
  },
  {
    id: 'encontro-tecnico-antc-instrucao-processual-tce-pe',
    title: 'Auditores de Controle Externo do TCE-PE debatem fase de instrução processual em encontro técnico com a ANTC',
    summary: 'Promovido pela Associação em parceria com a entidade nacional, o evento reuniu membros da carreira para discutir delimitação, validade e regularidade na instrução dos processos de contas.',
    date: '2026-12-15T12:00:00',
    imageUrl: '/news/encontro-tecnico-antc-instrucao-processual.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/encontro-tecnico-antc-instrucao-processual.jpg" alt="Encontro técnico sobre a fase de instrução processual na sede do TCE-PE" class="w-full h-auto rounded-xl shadow-lg border border-gray-100 cursor-zoom-in" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Encontro técnico na sede do TCE-PE.</p>
      </div>

      <p class="mb-4">Os Auditores de Controle Externo do Tribunal de Contas do Estado de Pernambuco (TCE-PE) participaram, na manhã da terça-feira (15/12), de um Encontro Técnico voltado ao aprofundamento jurídico e procedimental da atuação fiscalizatória. Realizado na Sala de Reunião do 3º andar do Edifício Nilo Coelho, na sede do Tribunal, o evento teve como tema central “Fase de Instrução no processo de controle externo: delimitação e pressupostos de validade e regularidade”.</p>

      <p class="mb-4">Promovida pela nossa Associação dos Auditores de Controle Externo do TCE-PE em parceria com a Associação Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (ANTC), a iniciativa buscou fortalecer o diálogo técnico entre os membros da carreira sobre os limites, critérios de validade e requisitos de regularidade que estruturam a instrução processual.</p>

      <p class="mb-4">Para o presidente da Associação, Roubier Muniz, promover espaços de qualificação técnica e integração com a entidade nacional é fundamental para assegurar a solidez do trabalho desempenhado pelos auditores pernambucanos:</p>

      <blockquote class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        "Quando fortalecemos o rigor técnico desde o início do processo, garantimos mais segurança jurídica para a atuação dos auditores e mais efetividade para as decisões do Tribunal. Essa parceria com a ANTC reafirma o compromisso da nossa Associação com a valorização e o aprimoramento contínuo da nossa carreira", destacou.
      </blockquote>

      <p class="mb-4">O debate foi conduzido por três lideranças nacionais da ANTC: a presidente da entidade, <strong class="text-slate-900">Thaisse Craveiro</strong>; o vice-presidente, <strong class="text-slate-900">Murillo Machado</strong>; e o presidente do Comitê Técnico de Direito Administrativo Sancionador (CTDAS), <strong class="text-slate-900">Ismar Viana</strong>.</p>
    `
  },
  {
    id: 'posse-novos-auditores-tce-pe-2026',
    title: 'Associação celebra reforço no quadro técnico com novos auditores',
    summary: 'Entidade acompanhou a solenidade de posse no TCE-PE, acolheu os novos servidores e reafirmou o compromisso permanente com a valorização e o fortalecimento da carreira.',
    date: '2026-11-04T12:00:00',
    imageUrl: '/news/posse-auditores-2026-turma.jpeg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/posse-auditores-2026-turma.jpeg" alt="Novos auditores empossados durante a solenidade de posse no TCE-PE" class="w-full h-auto rounded-xl shadow-lg border border-gray-100 cursor-zoom-in" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Novos auditores empossados durante a solenidade realizada no auditório do TCE-PE.</p>
      </div>

      <p class="mb-4">A Associação dos Auditores de Controle Externo do Tribunal de Contas de Pernambuco (AUD-PE) acompanhou, nesta quarta-feira (4), a solenidade de posse dos novos auditores de controle externo do TCE-PE. A entidade esteve presente para recepcionar os servidores recém-empossados, celebrando a renovação dos quadros técnicos e colocando a representação associativa à disposição dos colegas desde o primeiro dia de atuação.</p>

      <div class="my-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div class="md:col-span-5">
          <img src="/news/posse-auditores-2026-roubier.jpeg" alt="Presidente da Associação, Roubier Muniz, na solenidade de posse no TCE-PE" class="w-full h-72 md:h-80 object-cover object-top rounded-xl shadow-md border border-gray-100 cursor-zoom-in" />
          <p class="text-xs text-gray-500 mt-2 italic text-center">Roubier Muniz, presidente da Associação, durante a solenidade de posse.</p>
        </div>
        <div class="md:col-span-7">
          <p class="mb-4">O presidente da Associação, Roubier Muniz, deu as boas-vindas à nova turma e destacou o apoio da associação:</p>
          <blockquote class="p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
            "Este é um momento de celebrar a conquista de cada um e festejar a chegada de novos colegas que vêm somar à nossa missão. A nossa associação tem como compromisso central acolher esses profissionais, lutar pela valorização da carreira e garantir condições para que atuem com independência e excelência", ressaltou Roubier Muniz.
          </blockquote>
        </div>
      </div>

      <p class="mb-4">A emoção e a responsabilidade com o serviço público marcaram os depoimentos dos ingressantes. O auditor recém-empossado <strong class="text-slate-900">João Gustavo Elías</strong> celebrou o início da jornada:</p>

      <blockquote class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        "Estou muito feliz por estar tomando posse neste dia. Uma etapa muito importante na minha vida profissional e que eu vou levar para o resto da vida", destacou João Gustavo.
      </blockquote>

      <p class="mb-4">O compromisso social e o esforço da trajetória até a posse também foram pontuados pela auditora <strong class="text-slate-900">Laís Carvalho</strong>:</p>

      <blockquote class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        "Essa conquista representa anos de estudo. Não só minha, mas da minha família também. Estou muito feliz e espero contribuir para um serviço de transparência e comprometimento com as contas públicas de saúde do estado", afirmou Laís.
      </blockquote>

      <div class="my-8">
        <img src="/news/posse-auditores-2026-solenidade.jpeg" alt="Solenidade de posse dos candidatos aprovados no concurso público do TCE-PE" class="w-full h-auto rounded-xl shadow-lg border border-gray-100 cursor-zoom-in" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Momento solene da cerimônia de posse no Tribunal de Contas de Pernambuco.</p>
      </div>

      <p class="mb-4">Com a posse formalizada, a Associação dos Auditores de Controle Externo segue acompanhando a ambientação dos novos servidores, reafirmando sua atuação contínua pela valorização da categoria e pelo aprimoramento da fiscalização pública em Pernambuco.</p>
    `
  },
  {
    id: 'convenio-fisco-saude-beneficio-associados',
    title: 'Convênio com o Fisco Saúde para benefício dos associados',
    summary: 'Com condições exclusivas e campanha promocional de adesão até dezembro de 2026, nova parceria reforça o compromisso da entidade com o bem-estar e a assistência à saúde da categoria.',
    date: '2026-10-08',
    imageUrl: '/news/convenio-fisco-saude.jpeg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/convenio-fisco-saude.jpeg" alt="Assinatura do termo de convênio entre a Associação dos Auditores do TCE-PE e o Fisco Saúde" class="w-full h-auto rounded-xl shadow-lg border border-gray-100 cursor-pointer" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Representantes da Associação dos Auditores de Controle Externo do TCE-PE e da diretoria do Fisco Saúde durante a assinatura do termo de convênio.</p>
      </div>

      <p class="mb-4">A Associação dos Auditores de Controle Externo do Tribunal de Contas do Estado de Pernambuco (TCE-PE) formalizou a assinatura de um termo de convênio com o <strong class="text-slate-900">Fisco Saúde</strong>. A iniciativa visa oferecer aos auditores filiados acesso a uma das mais consolidadas operadoras de assistência à saúde voltadas ao serviço público no estado.</p>

      <p class="mb-4">O convênio assegura aos membros da categoria uma rede credenciada ampla e qualificada, composta pelos principais hospitais, clínicas especializadas e centros laboratoriais de Pernambuco, aliando atendimento humanizado, solidez institucional e cobertura assistencial completa.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Condições especiais de adesão</h3>
      <p class="mb-4">A parceria já tem início integrada a uma campanha promocional com <strong class="text-primary-800">taxa de adesão super reduzida</strong>, em condições especiais estendidas até <strong>31 de dezembro de 2026</strong>.</p>
      <p class="mb-4">A oportunidade permite tanto o ingresso de novos beneficiários quanto a inclusão de dependentes com facilidades administrativas e carências diferenciadas, conforme as normas regulamentares do plano.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Canais de Informação e atendimento</h3>
      <p class="mb-4">Os associados interessados em conhecer as tabelas de mensalidades, coberturas, regras de transição/portabilidade e efetivar sua adesão devem entrar em contato diretamente com o setor de cadastro do Fisco Saúde:</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 rounded-r-xl space-y-3">
        <div class="flex items-center gap-2 text-slate-800">
          <strong class="text-slate-900">Telefone / WhatsApp:</strong>
          <a href="https://wa.me/558131267713" target="_blank" rel="noopener noreferrer" class="text-primary-700 hover:text-primary-900 font-semibold underline">
            (81) 3126-7713
          </a>
        </div>
        <div class="flex items-center gap-2 text-slate-800">
          <strong class="text-slate-900">E-mail:</strong>
          <a href="mailto:cadastro@fiscosaudepe.com.br" class="text-primary-700 hover:text-primary-900 font-semibold underline">
            cadastro@fiscosaudepe.com.br
          </a>
        </div>
      </div>
    `
  },
  {
    id: 'auditores-tce-pe-apoiam-carta-de-curitiba-9-conacon',
    title: 'Auditores do TCE-PE apoiam a Carta de Curitiba e defendem 10 pilares para o fortalecimento do controle externo no 9º CONACON',
    summary: 'Comitiva pernambucana esteve engajada na aprovação do manifesto nacional que propõe diretrizes para aumentar a transparência, a independência técnica e a eficácia na fiscalização dos recursos públicos.',
    date: '2026-08-28',
    imageUrl: '/news/carta-de-curitiba-conacon.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/carta-de-curitiba-conacon.jpg" alt="Auditores do TCE-PE no 9º CONACON - Carta de Curitiba" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Comitiva dos Auditores de Controle Externo do TCE-PE durante o 9º CONACON em Curitiba (PR).</p>
      </div>

      <p class="mb-4">A comitiva de Auditores de Controle Externo do Tribunal de Contas do Estado de Pernambuco (TCE-PE) esteve presente no <strong class="text-slate-900">9º Congresso Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (CONACON)</strong>. O evento reuniu especialistas, gestores e auditores de todo o país entre os dias 18 e 21 de agosto, em Curitiba (PR), sob o tema <em>“Auditoria de Controle Externo que transforma: impacto social e simetria constitucional”</em>.</p>

      <p class="mb-4">O momento central do encontro foi o lançamento da <strong class="text-slate-900">Carta de Curitiba</strong>, manifesto oficial da categoria que estabelece diretrizes estratégicas para modernizar o controle público e conferir maior segurança jurídica às fiscalizações no Brasil.</p>

      <p class="mb-4">Para o presidente da Associação dos Auditores do TCE-PE, Roubier Muniz, o engajamento do corpo técnico pernambucano reafirma o compromisso do estado com o aprimoramento da gestão pública:</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “A presença dos nossos Auditores de Controle Externo no 9º CONACON demonstra a qualidade do corpo de auditores de Pernambuco e a contribuição direta do nosso estado na construção de um controle externo cada vez mais transformador para a sociedade pernambucana.”
        <p class="text-xs text-gray-500 font-bold not-italic mt-2">— Roubier Muniz, Presidente da Associação dos Auditores do TCE-PE</p>
      </div>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Os 10 Pilares da Carta de Curitiba</h3>
      <p class="mb-4">A Carta de Curitiba defende a aprovação da Lei Orgânica Nacional da Auditoria de Controle Externo (LOAUD) e do Código Nacional do Processo de Controle Externo pelo Congresso Nacional, fundamentando-se em dez pilares:</p>

      <ul class="list-disc list-inside space-y-3 mb-6 text-gray-700">
        <li><strong>Essencialidade da função:</strong> Reafirma a auditoria como pilar técnico indispensável dos Tribunais de Contas, alinhado a padrões internacionais (NBASP 50).</li>
        <li><strong>Simetria constitucional:</strong> Estabelece um padrão nacional mínimo de organização para a auditoria pública em todo o país.</li>
        <li><strong>Transparência e impacto social:</strong> Orienta a fiscalização para entregar resultados concretos e melhorias diretas ao cidadão.</li>
        <li><strong>Independência funcional:</strong> Assegura garantias para que o trabalho do auditor ocorra de forma imparcial e sem interferências externas.</li>
        <li><strong>Segregação de funções:</strong> Consolida a separação entre quem realiza a auditoria e quem julga as contas públicas.</li>
        <li><strong>Direção técnica:</strong> Determina que as chefias das unidades de auditoria sejam ocupadas exclusivamente por auditores de carreira.</li>
        <li><strong>Quadro próprio e permanente:</strong> Exige que a fiscalização seja exercida unicamente por servidores efetivos concursados.</li>
        <li><strong>Inteligência e combate à corrupção:</strong> Aplica tecnologia e análise de risco para identificar desvios de recursos e fraudes complexas.</li>
        <li><strong>Consensualismo institucional:</strong> Promove o diálogo técnico para resolver impasses em políticas públicas sem paralisar investimentos.</li>
        <li><strong>Aprovação da LOAUD:</strong> Mobiliza o Congresso pela criação de um marco legal nacional para o controle externo.</li>
      </ul>
    `
  },
  {
    id: 'tce-pe-no-9-conacon-curitiba-2026',
    title: 'Auditores do TCE-PE marcam presença no 9° CONACON com apresentações científicas',
    summary: 'Delegação pernambucana participou ativamente do maior encontro de Controle Externo do país, apresentando trabalhos científicos sobre governança de IA, TI Verde e políticas fiscais, além de debater o fortalecimento institucional da carreira.',
    date: '2026-08-20',
    imageUrl: '/news/tcepe-conacon2026.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/tcepe-conacon2026.jpg" alt="Delegação do TCE-PE no 9º CONACON em Curitiba" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Delegação dos Auditores de Controle Externo do TCE-PE durante a programação do 9º CONACON em Curitiba (PR).</p>
      </div>

      <p class="mb-4">Realizado entre os dias 18 e 21 de agosto de 2026, na Universidade Positivo e na Ópera de Arame em Curitiba (PR), o <strong class="text-slate-900">9º Congresso Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (CONACON)</strong> reuniu especialistas, gestores públicos e auditores de todo o país sob o tema <em>“Auditoria de Controle Externo que transforma: impacto social e simetria constitutional”</em>.</p>

      <p class="mb-4">A delegação dos Auditores de Controle Externo do Tribunal de Contas de Pernambuco (TCE-PE) marcou presença com papel de destaque em todas as fases do evento. A participação reforçou o compromisso da categoria com a qualificação técnica, a troca de experiências interinstitucionais e o aperfeiçoamento das práticas de fiscalização pública.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Apresentação de Artigos Científicos</h3>
      <p class="mb-4">Entre os 15 artigos selecionados nacionalmente para apresentação presencial no congresso, três estudos foram produzidos por auditores do TCE-PE, abordando temas de vanguarda no controle externo:</p>

      <ul class="list-disc list-inside space-y-3 mb-6 text-gray-700">
        <li><strong>TI Verde no Controle Externo:</strong> <em>“Grau de maturidade da TI Verde nos Tribunais de Contas do Brasil: uma análise multidimensional das práticas sustentáveis em TI”</em> — Autores: Ana Carolina Chaves Machado de Morais, Francisco José Almeida de Oliveira, Ricardo Jorge Veras Beltrão, Joas Tomaz de Aquino e Fagner José Coutinho de Melo.</li>
        <li><strong>Governança de Inteligência Artificial:</strong> <em>“Governança de IA e de TI Verde no setor público pernambucano: um diagnóstico a partir do iGovTI-TCE-PE 2025”</em> — Autores: Obed Leite Vieira, Vanessa Hirakawa Martins e Halmos Fernando do Nascimento.</li>
        <li><strong>Avaliação de Benefícios Fiscais:</strong> <em>“Políticas públicas de benefícios fiscais: uma avaliação da eficácia do Prodepe na geração de empregos”</em> — Autores: Violeta Morato Figueirêdo Régis de Carvalho, Lidyanne Costa de Araújo, Raquel Vasconcelos de Figueirôa Gonçalves, Diogo Jonathan Mattheus de Melo Santos e Ivan Orquiza.</li>
      </ul>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Fortalecimento Institucional</h3>
      <p class="mb-4">Além das exposições acadêmicas e técnicas, os auditores de Pernambuco participaram ativamente dos debates sobre a defesa das atribuições exclusivas da carreira, a simetria constitucional com o Tribunal de Contas da União (TCU) e a valorização das peças instrutórias formuladas pelo corpo técnico.</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “A presença marcante dos nossos Auditores de Controle Externo no 9º CONACON demonstra a solidez técnica da nossa base em Pernambuco e a contribuição direta do nosso estado para a construção de um controle externo cada vez mais transformador, técnico e cidadão”, destacou a diretoria da Associação.
      </div>
    `
  },
  {
    id: 'antc-14-anos-defesa-auditor-controle-externo',
    title: 'ANTC completa 14 anos na defesa intransigente do Auditor de Controle Externo',
    summary: 'Com foco permanente na valorização da carreira de Estado, garantia da independência técnica e padronização de prerrogativas, entidade nacional celebra mais um ano de lutas e conquistas.',
    date: '2026-08-12',
    imageUrl: '/news/antc-14-anos.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/antc-14-anos.jpg" alt="14 Anos da ANTC - Defesa do Auditor de Controle Externo" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">14 anos de fundação da ANTC na defesa da carreira e do controle externo brasileiro.</p>
      </div>

      <p class="mb-4">Neste ano, a Associação Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (ANTC) completa 14 anos de fundação. Muito além de uma data comemorativa, a efeméride marca uma trajetória de atuação firme e centralizada na figura do Auditor de Controle Externo — o agente estatal encarregado de instruir os processos e assegurar a correta aplicação dos recursos públicos em todo o país.</p>

      <p class="mb-4">Fundada com a missão de unificar os profissionais de todos os Tribunais de Contas do Brasil, a ANTC consolidou-se como a voz nacional na defesa da carreira. Sua atuação tem sido decisiva para garantir que o trabalho do auditor seja pautado exclusivamente por critérios técnicos, livre de ingerências políticas e respaldado pelas prerrogativas constitucionais inerentes ao cargo.</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “Para nós, da Associação dos Auditores de Controle Externo do Tribunal de Contas de Pernambuco, a existência de uma representação nacional forte é indispensável para resguardar as atribuições exclusivas do auditor frente aos constantes desafios institucionais.”
      </div>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Pilares de atuação focados no Auditor de Controle Externo</h3>
      <p class="mb-4">Ao longo desses 14 anos, as ações da ANTC se traduziram em avanços diretos para o cotidiano da categoria:</p>

      <ul class="list-disc list-inside space-y-3 mb-6 text-gray-700">
        <li><strong>Inviolabilidade do Trabalho Técnico:</strong> Defesa constante para que o relatório elaborado pelo auditor seja a peça instrutória soberana e técnica do processo de controle.</li>
        <li><strong>Padronização Nacional da Carreira:</strong> Combate ao desvio de finalidade e às tentativas de usurpação das funções exclusivas do Auditor de Controle Externo por cargos comissionados ou sem concurso específico.</li>
        <li><strong>Atuação no STF e Congresso Nacional:</strong> Representação jurídica e institucional ativa em ações diretas de inconstitucionalidade e projetos de lei que impactam diretamente o regime funcional, os direitos e o exercício profissional da classe.</li>
        <li><strong>Identidade da Categoria:</strong> Luta pelo reconhecimento e pela consolidação da denominação única de Auditor de Controle Externo no plano nacional, valorizando a especificidade do concurso público de provas e títulos.</li>
      </ul>

      <p class="mb-4">Celebrar os 14 anos da ANTC é valorizar a trajetória de cada Auditor e Auditora de Controle Externo que atua na linha de frente da fiscalização. A nossa associação reafirma seu apoio integral à ANTC na construção de uma carreira forte, respeitada e essencial para a integridade das instituições públicas.</p>

      <p class="mb-4 font-bold text-slate-800">Parabéns à ANTC e a todos os Auditores de Controle Externo do Brasil por mais este marco!</p>
    `
  },
  {
    id: 'certificacao-internacional-auditoria-financeira-tce-pe',
    title: 'Auditor de Controle Externo do TCE-PE alcança certificação internacional inédita em Auditoria Financeira',
    summary: 'Marcelo Victor Xavier é o primeiro servidor do Tribunal de Contas de Pernambuco a concluir o prestigiado programa PESA, promovido pela IDI/INTOSAI para alinhar a fiscalização aos padrões globais.',
    date: '2026-07-31',
    imageUrl: '/news/marcelo-victor-certificacao.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/marcelo-victor-certificacao.jpg" alt="Marcelo Victor Barbosa Xavier - Certificação Internacional em Auditoria Financeira" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Marcelo Victor Barbosa Xavier, auditor de controle externo do TCE-PE. Créditos: GEJO/TCE-PE</p>
      </div>

      <p class="mb-4">Em uma conquista inédita para o controle externo pernambucano, o Auditor de Controle Externo <strong class="text-slate-900">Marcelo Victor Barbosa Xavier</strong>, da Gerência de Fiscalização dos Poderes Estaduais (GFPE), obteve a certificação internacional em Auditoria Financeira. Com essa aprovação, ele torna-se o primeiro servidor do Tribunal de Contas de Pernambuco (TCE-PE) a concluir o rigoroso programa de qualificação global.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Aperfeiçoamento nos padrões globais da INTOSAI</h3>
      <p class="mb-4">O resultado é fruto da participação do auditor no <strong class="text-slate-900">Programa Continuado de Educação Profissional para Auditores de Entidades Fiscalizadoras Superiores</strong> (<em>PESA - Professional Education for SAI Auditors</em>). Desenvolvido pela Iniciativa de Desenvolvimento da INTOSAI (IDI), o PESA é uma plataforma educacional global destinada a capacitar e avaliar auditores do setor público com base nas Normas Internacionais das Entidades Fiscalizadoras Superiores (ISSAIs/IFPP), promovendo excelência, independência e transparência na gestão dos recursos públicos.</p>

      <p class="mb-4">A jornada de estudos e avaliação ocorreu em paralelo à rotina de fiscalização e auditorias financeiras conduzidas pelo servidor na GFPE, exigindo dedicação intensiva a metodologias avançadas de exame de demonstrações contábeis e conformidade financeira.</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “Além da barreira linguística, havia a responsabilidade de compreender quais mudanças institucionais seriam necessárias para que a certificação representasse não apenas um crescimento individual, mas também uma contribuição efetiva para o Tribunal”, enfatizou Marcelo.
      </div>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “Sou muito grato pela confiança depositada em mim quando fui indicado e espero retribuí-la ao disseminar todo o aprendizado que tive. Faço questão de reconhecer também o apoio dos colegas da GFPE durante toda essa trajetória, assim como o suporte do gerente Gilson Castelo Branco, que foi meu mentor ao longo do processo”, destacou o auditor.
      </div>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Legado e fortalecimento do Controle Externo</h3>
      <p class="mb-4">Mais do que uma conquista pessoal, a certificação internacional fortalece a capacidade analítica da fiscalização estadual. A experiência acumulada servirá de vetor para a disseminação de boas práticas de auditoria financeira no âmbito do TCE-PE, elevando os padrões de governança, auditabilidade e credibilidade na prestação de contas dos órgãos públicos em Pernambuco.</p>

      <div class="mt-8 pt-4 border-t border-gray-100 flex flex-col gap-1">
        <p class="text-xs text-gray-500 font-medium">Fonte: Comunicação da Associação, com informações do TCE-PE (GEJO), IRB Contas e IDI/INTOSAI.</p>
      </div>
    `
  },
  {
    id: 'auditoria-vacinacao-infantil-tce-pe',
    title: 'Auditoria de Controle Externo do TCE-PE impulsiona melhoria na vacinação infantil em Pernambuco',
    summary: 'Levantamento técnico avaliou os 184 municípios do estado, identificando que o número de cidades com desempenho satisfatório mais que dobrou nos últimos dois anos.',
    date: '2026-07-27',
    imageUrl: '/news/vacinacao-infantil-auditoria.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/vacinacao-infantil-auditoria.png" alt="Auditoria do TCE-PE impulsiona melhoria na vacinação infantil" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">A atuação dos Auditores de Controle Externo do Tribunal de Contas de Pernambuco (TCE-PE) segue sendo um motor de transformação nas políticas públicas do estado. Nesta quinta-feira (23), o Tribunal divulgou um novo diagnóstico sobre a gestão do Programa Nacional de Imunização (PNI) em Pernambuco, com foco na qualidade da vacinação infantil e na estrutura oferecida à população.</p>

      <p class="mb-4">O levantamento, realizado com dados consolidados do último ano, analisou a capacidade dos 184 municípios em operacionalizar a saúde básica. Segundo a auditora Eliana Maria de Paula, a fiscalização foca na ponta final do processo, onde o serviço chega efetivamente ao cidadão:</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “Fazer as vacinas chegarem ao braço da população é competência dos municípios. Para isso, eles devem estar capacitados e devem executar com qualidade o programa.”
      </div>

      <p class="mb-4">O trabalho utilizou o IFPNI (Índice de Fiscalização do PNI), ferramenta desenvolvida pelo TCE-PE em parceria com a UFPE, que estratifica as cidades em cinco níveis: Desejável, Satisfatório, Moderado, Grave e Crítico. Os números revelam que o monitoramento constante tem surtido efeito direto: o nível Satisfatório saltou de 23 para 49 municípios, e as situações Graves caíram de 71 para 57 cidades.</p>

      <p class="mb-6 font-bold text-slate-800">Para detalhar o papel da auditoria nesse processo, conversamos com Eliana Maria de Paula, Auditora de Controle Externo da Gerência de Fiscalização da Saúde (GSAU 2).</p>

      <hr class="my-8 border-slate-200" />

      <div class="space-y-6">
        <div class="bg-primary-50/50 p-6 rounded-xl border border-primary-100">
          <h3 class="text-lg font-bold text-primary-900 mb-3">Como o acompanhamento sistemático do TCE-PE contribuiu para que o número de municípios com desempenho satisfatório dobrasse?</h3>
          <p class="text-slate-700 leading-relaxed"><strong class="text-slate-900">Eliana Maria de Paula:</strong> O acompanhamento sistemático foi um fator que estimulou a melhoria. Em 2023, o TCE-PE realizou um diagnóstico abrangente e entregou a cada município um relatório individualizado com os achados da auditoria. Nos casos mais críticos, foram emitidos alertas. O retorno do Tribunal em 2024 e 2025 aos municípios com maiores problemas permitiu incentivar a implementação das melhorias recomendadas e verificar a evolução dos indicadores. Mais do que apontar problemas, proporcionamos aos gestores um diagnóstico objetivo para fortalecer a política pública.</p>
        </div>

        <div class="bg-primary-50/50 p-6 rounded-xl border border-primary-100">
          <h3 class="text-lg font-bold text-primary-900 mb-3">Além da análise de dados, como a presença física dos auditores foi determinante para identificar retrocessos nas equipes de saúde?</h3>
          <p class="text-slate-700 leading-relaxed"><strong class="text-slate-900">Eliana:</strong> A análise de dados avalia indicadores como cobertura vacinal, mas não explica as causas dos resultados. A fiscalização presencial teve papel decisivo. Nas unidades, verificamos diretamente as condições das salas, a conservação dos imunobiológicos e a capacitação das equipes. Identificamos problemas que dificilmente apareceriam apenas nos sistemas, como deficiência na estrutura física, alta rotatividade profissional e vínculos precários de trabalho. Essa combinação permitiu diagnósticos mais precisos para orientar as ações corretivas.</p>
        </div>

        <div class="bg-primary-50/50 p-6 rounded-xl border border-primary-100">
          <h3 class="text-lg font-bold text-primary-900 mb-3">Como este trabalho exemplifica a atuação do TCE-PE na garantia do alcance social, indo além da verificação formal de contas?</h3>
          <p class="text-slate-700 leading-relaxed"><strong class="text-slate-900">Eliana:</strong> Esse trabalho demonstra que o papel do Tribunal vai muito além da fiscalização da regularidade dos gastos. Buscamos avaliar se uma política essencial estava protegendo a população contra doenças imunopreveníveis. O IFPNI é um instrumento capaz de medir a qualidade da gestão e identificar desigualdades. A atuação do controle externo induz boas práticas e amplia as condições para que o cidadão tenha acesso a uma vacinação segura e de qualidade.</p>
        </div>
      </div>
    `
  },
  {
    id: 'fiscalizacao-preventiva-controle-externo-desperdicios',
    title: 'Fiscalização preventiva: como o controle externo contribui para evitar desperdícios e fortalecer a gestão pública',
    summary: 'Entenda como a evolução do controle externo para um modelo focado em prevenção e inteligência de dados ajuda a evitar prejuízos e aprimorar a administração pública.',
    date: '2026-06-29',
    imageUrl: '/news/fiscalizacao-preventiva-gestao.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/fiscalizacao-preventiva-gestao.png" alt="Fiscalização Preventiva" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">Durante muito tempo, a fiscalização pública foi associada apenas à identificação de irregularidades após a ocorrência de problemas administrativos. No entanto, o controle externo moderno evoluiu e passou a exercer também um importante papel preventivo na administração pública.</p>

      <p class="mb-4">Atualmente, a atuação dos Auditores de Controle Externo vai além da análise técnica de processos e contratos. O acompanhamento preventivo permite identificar riscos, inconsistências e fragilidades antes que elas resultem em prejuízos para a sociedade.</p>

      <p class="mb-6 font-bold text-slate-800">Essa mudança fortalece a eficiência da gestão pública e contribui diretamente para a melhor aplicação dos recursos públicos.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Áreas de Atuação</h3>
      <p class="mb-3">A fiscalização preventiva atua em diferentes áreas da administração, como:</p>
      <ul class="list-disc list-inside space-y-2 mb-6 text-gray-700">
        <li>Obras públicas;</li>
        <li>Contratos administrativos;</li>
        <li>Saúde pública;</li>
        <li>Educação;</li>
        <li>Infraestrutura;</li>
        <li>Gestão fiscal;</li>
        <li>Políticas públicas.</li>
      </ul>

      <h3 class="text-xl font-bold text-primary-900 mt-8 mb-4">Principais Contribuições</h3>
      <p class="mb-3">Ao acompanhar de forma técnica e estratégica a execução dessas atividades, o controle externo contribui para:</p>
      <ul class="list-disc list-inside space-y-2 mb-6 text-gray-700">
        <li>Prevenir desperdícios;</li>
        <li>Evitar falhas administrativas;</li>
        <li>Reduzir riscos de irregularidades;</li>
        <li>Fortalecer a transparência;</li>
        <li>Melhorar a eficiência da gestão pública.</li>
      </ul>

      <p class="mb-4">Além disso, o avanço da tecnologia e da inteligência de dados vem ampliando a capacidade de atuação preventiva dos órgãos de controle. Ferramentas digitais, monitoramento eletrônico e cruzamento de informações permitem identificar situações de risco com mais rapidez e precisão.</p>

      <p class="mb-4">Mais do que apontar problemas, o controle externo moderno busca colaborar para o aperfeiçoamento da administração pública e para o fortalecimento das instituições.</p>

      <p class="mb-4">A atuação preventiva também gera benefícios diretos para a sociedade. Quando os recursos públicos são melhor aplicados, aumenta-se a capacidade do poder público de oferecer serviços mais eficientes nas áreas de saúde, educação, infraestrutura e assistência social.</p>
    `
  },
  {
    id: 'auditoria-energia-tce-pe-economia',
    title: 'Auditoria do TCE-PE gera economia de R$ 27,8 milhões e destaca atuação dos Auditores de Controle Externo',
    summary: 'Fiscalização identificou falhas na gestão do consumo de energia elétrica e promoveu maior eficiência na aplicação dos recursos públicos.',
    date: '2026-06-03',
    imageUrl: '/news/energia-economia-auditoria.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/energia-economia-auditoria.png" alt="Auditoria de Energia Elétrica TCE-PE" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">Uma auditoria realizada pelo Tribunal de Contas de Pernambuco (TCE-PE) resultou em uma economia total de R$ 27,8 milhões nas despesas com energia elétrica de órgãos públicos estaduais e municipais. O resultado evidencia a importância do trabalho dos Auditores de Controle Externo na fiscalização dos gastos públicos e no aprimoramento da gestão.</p>

      <p class="mb-4">A ação, denominada “Energia sob Controle”, avaliou 601 prédios vinculados a 35 órgãos e entidades públicas. A auditoria identificou problemas como a contratação de demanda de energia acima do consumo real das unidades, além de outras falhas relacionadas à gestão do consumo energético.</p>

      <p class="mb-4">Do total economizado, R$ 26,05 milhões foram obtidos apenas com a correção da demanda contratada de energia, principal irregularidade encontrada pela fiscalização. Os demais R$ 1,75 milhão decorrem de outras medidas corretivas implementadas pelos órgãos após as recomendações técnicas do TCE-PE.</p>

      <p class="mb-4 font-bold text-slate-800">Além de apontar oportunidades de economia, a auditoria também contribuiu para orientar gestores e fortalecer práticas mais eficientes na administração pública. O resultado nos mostra como a atuação técnica dos Auditores de Controle Externo gera benefícios concretos para a sociedade, assegurando o uso mais racional dos recursos públicos.</p>
    `
  },
  {
    id: 'impacto-fiscalizacao-qualidade-servicos-publicos',
    title: 'O impacto da fiscalização na qualidade dos serviços públicos',
    summary: 'Como o controle externo contribui para evitar desperdícios e melhorar a vida da população',
    date: '2026-06-03',
    imageUrl: '/news/impacto-fiscalizacao-servicos.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/impacto-fiscalizacao-servicos.png" alt="O impacto da fiscalização na qualidade dos serviços públicos" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">A forma como o dinheiro público é utilizado impacta diretamente a vida da população. Serviços de saúde, educação, infraestrutura e segurança dependem de uma gestão eficiente e responsável dos recursos arrecadados por meio dos impostos.</p>

      <p class="mb-4">Nesse contexto, o Auditor de Controle Externo exerce um papel essencial: acompanhar, analisar e fiscalizar a aplicação desses recursos, garantindo que sejam utilizados de forma correta, transparente e em benefício da sociedade.</p>

      <p class="mb-4">A atuação do auditor vai muito além da simples análise de números. Trata-se de um trabalho técnico, que envolve a avaliação de contratos, acompanhamento de obras públicas, verificação da execução de políticas públicas e análise de dados e documentos. Tudo isso com o objetivo de identificar possíveis falhas, prevenir irregularidades e contribuir para o aprimoramento da gestão pública.</p>

      <p class="mb-4">Quando são encontradas inconsistências, o auditor atua de forma propositiva, apontando os problemas e recomendando soluções. Esse processo contribui diretamente para a correção de falhas e para a melhoria contínua dos serviços prestados à população.</p>

      <p class="mb-4">Outro aspecto fundamental é a independência na atuação. O Auditor de Controle Externo desempenha suas funções com base em critérios técnicos e legais, sem interferências externas, o que garante maior imparcialidade e confiabilidade no processo de fiscalização.</p>

      <p class="mb-4">Além disso, o ingresso na carreira ocorre por meio de concurso público, o que assegura igualdade de acesso, qualificação técnica e fortalecimento das instituições de controle.</p>

      <p class="mb-4">Ao longo dos anos, o trabalho dos auditores tem sido determinante para evitar desperdícios, melhorar a aplicação dos recursos públicos e promover uma gestão mais eficiente e transparente.</p>

      <p class="mb-4 font-bold text-slate-800">Valorizar o Auditor de Controle Externo é, portanto, valorizar o controle, a responsabilidade e o compromisso com o interesse público. É reconhecer que a fiscalização é um instrumento indispensável para garantir que o dinheiro da sociedade seja utilizado da melhor forma possível.</p>
    `
  },
  {
    id: 'papel-auditor-protecao-dinheiro-publico',
    title: 'O papel do Auditor de Controle Externo na proteção do dinheiro público',
    summary: 'Entenda como a atuação técnica e independente garante a correta aplicação dos recursos e contribui para uma gestão pública mais eficiente',
    date: '2026-05-25',
    imageUrl: '/news/protecao-dinheiro-publico.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/protecao-dinheiro-publico.png" alt="O papel do Auditor de Controle Externo na proteção do dinheiro público" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">A forma como o dinheiro público é utilizado impacta diretamente a vida da população. Serviços de saúde, educação, infraestrutura e segurança dependem de uma gestão eficiente e responsável dos recursos arrecadados por meio dos impostos.</p>

      <p class="mb-4">Nesse contexto, o Auditor de Controle Externo exerce um papel essencial: acompanhar, analisar e fiscalizar a aplicação desses recursos, garantindo que sejam utilizados de forma correta, transparente e em benefício da sociedade.</p>

      <p class="mb-4">A atuação do auditor vai muito além da simples análise de números. Trata-se de um trabalho técnico, que envolve a avaliação de contratos, acompanhamento de obras públicas, verificação da execução de políticas públicas e análise de dados e documentos. Tudo isso com o objetivo de identificar possíveis falhas, prevenir irregularidades e contribuir para o aprimoramento da gestão pública.</p>

      <p class="mb-4">Quando são encontradas inconsistências, o auditor atua de forma propositiva, apontando os problemas e recomendando soluções. Esse processo contribui diretamente para a correção de falhas e para a melhoria contínua dos serviços prestados à população.</p>

      <p class="mb-4">Outro aspecto fundamental é a independência na atuação. O Auditor de Controle Externo desempenha suas funções com base em critérios técnicos e legais, sem interferências externas, o que garante maior imparcialidade e confiabilidade no processo de fiscalização.</p>

      <p class="mb-4">Além disso, o ingresso na carreira ocorre por meio de concurso público, o que assegura igualdade de acesso, qualificação técnica e fortalecimento das instituições de controle.</p>

      <p class="mb-4">Ao longo dos anos, o trabalho dos auditores tem sido determinante para evitar desperdícios, melhorar a aplicação dos recursos públicos e promover uma gestão mais eficiente e transparente.</p>

      <p class="mb-4 font-bold text-slate-800">Valorizar o Auditor de Controle Externo é, portanto, valorizar o controle, a responsabilidade e o compromisso com o interesse público. É reconhecer que a fiscalização é um instrumento indispensável para garantir que o dinheiro da sociedade seja utilizado da melhor forma possível.</p>
    `
  },
  {
    id: 'seminario-residuos-solidos-recife',
    title: 'Seminário Internacional sobre Resíduos Sólidos reúne especialistas e gestores no Recife',
    summary: 'Evento debate soluções sustentáveis, economia circular e fortalecimento das políticas públicas ambientais em Pernambuco.',
    date: '2026-05-20',
    imageUrl: '/news/seminario-sustentabilidade-realizacao.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/seminario-sustentabilidade-realizacao.jpg" alt="Seminário Internacional sobre Resíduos Sólidos" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Conrado Lobo, diretor do DINFRA; Pedro Teixeira, auditor e palestrante; Paulo Henrique, auditor e organizador do evento e Roubier Muniz, presidente da Associação dos Auditores de PE.</p>
      </div>

      <p class="mb-4">Com organização do Tribunal de Contas de Pernambuco (TCE-PE), teve início, nesta terça-feira (20), o Seminário Internacional “Sustentabilidade na Gestão de Resíduos Sólidos: da Destinação à Transformação”, realizado no Auditório da Esmape, no Recife.</p>

      <p class="mb-4">O evento reúne especialistas, gestores públicos, representantes de instituições e membros da sociedade civil em dois dias de imersão voltados ao debate de soluções inovadoras para a sustentabilidade, a destinação correta dos resíduos sólidos e o fortalecimento das políticas públicas ambientais nos municípios pernambucanos.</p>

      <p class="mb-4">Ao longo da programação, estão sendo discutidos temas fundamentais como economia circular, reaproveitamento de resíduos, educação ambiental, fiscalização, controle e os desafios enfrentados pelas cidades na implementação de práticas modernas de gestão ambiental.</p>

      <p class="mb-4">Para o Auditor de Controle Externo do TCE-PE e gerente da GESF, Alfredo Montezuma, o seminário representa uma oportunidade de compartilhar experiências e soluções que já vêm sendo aplicadas com êxito.</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “O evento é muito importante para compartilhar o que de melhor tem sido feito no nosso estado, no Brasil e em Portugal em relação à gestão dos resíduos sólidos, tanto para garantir sustentabilidade financeira do seu manejo quanto para ampliação da vida útil dos aterros sanitários, com investimentos em coleta seletiva, aproveitamento dos resíduos, entre outros. Ou seja, para se promover a mais eficiente possível gestão dos resíduos sólidos”, destacou.
      </div>

      <p class="mb-4">O presidente da Associação, Roubier Muniz, também ressaltou a relevância da iniciativa para o fortalecimento institucional e profissional dos auditores.</p>

      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800 rounded-r-lg">
        “Um evento desta envergadura organizado pelos Auditores de Controle Externo do TCE-PE só demonstra a excelência profissional dos que constituem a base do Tribunal de Contas do Estado de Pernambuco”, afirmou.
      </div>

      <p class="mb-4">O seminário segue nesta quarta-feira (21), promovendo a troca de experiências nacionais e internacionais e fortalecendo o debate sobre o desenvolvimento responsável das cidades e a preservação ambiental.</p>
    `
  },
  {
    id: 'seminario-sustentabilidade-tcepe',
    title: 'TCE-PE promove Seminário Internacional sobre Sustentabilidade na Gestão de Resíduos Sólidos',
    summary: 'Evento reunirá especialistas e representantes públicos para discutir soluções sustentáveis e transformação ambiental em Pernambuco.',
    date: '2026-05-15',
    imageUrl: '/news/seminario-sustentabilidade.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: false,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/seminario-sustentabilidade.jpg" alt="Seminário Sustentabilidade TCE-PE" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">O Tribunal de Contas do Estado de Pernambuco (TCE-PE) promoverá, nos dias 20 e 21 de maio, no Auditório da Esmape, no Recife, o Seminário Internacional “Sustentabilidade na Gestão de Resíduos Sólidos: da Destinação à Transformação”.</p>

      <p class="mb-4">O evento contará com inscrições gratuitas e reunirá especialistas, gestores públicos, instituições e representantes da sociedade civil para debater soluções inovadoras voltadas à gestão sustentável dos resíduos sólidos.</p>

      <p class="mb-4">A iniciativa busca ampliar o debate sobre políticas públicas ambientais, reciclagem, destinação correta do lixo urbano, sustentabilidade e os desafios enfrentados pelos municípios na implementação de práticas modernas de gestão ambiental.</p>

      <p class="mb-4 font-bold text-slate-800 italic">O seminário reforça o compromisso do TCE-PE com a promoção de políticas públicas eficientes e sustentáveis, além de estimular a conscientização sobre a importância da preservação ambiental e do desenvolvimento responsável das cidades.</p>

      <p class="mb-4">O encontro também deverá abordar experiências nacionais e internacionais relacionadas à economia circular, reaproveitamento de resíduos, educação ambiental e mecanismos de fiscalização e controle voltados à área ambiental.</p>

      <p class="mb-4">O evento será realizado no Auditório da Esmape, no Recife, e as inscrições poderão ser feitas gratuitamente por meio da plataforma <span class="font-bold">Even3</span>.</p>
    `
  },
  {
    id: 'curso-saneamento-ibraop-tcepe',
    title: 'Auditores do TCE-PE encerram Curso Nacional de Auditoria para Serviços de Saneamento promovido pelo Ibraop',
    summary: 'Auditores Tiago Martins, Victor Pereira e Paulo Cavalcanti foram os responsáveis pelo encerramento do treinamento que reuniu 270 especialistas de todo o Brasil.',
    date: '2026-05-14',
    imageUrl: '/news/curso-saneamento-ibraop.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: false,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/curso-saneamento-ibraop.png" alt="Curso de Saneamento Ibraop" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">O Instituto Brasileiro de Auditoria de Obras Públicas (Ibraop) realizou, nos dias 27, 28 e 29 de abril, o <span class="font-bold">Curso de Procedimentos de Auditoria para Serviços de Saneamento</span>, reunindo 270 inscritos de differentes órgãos e instituições de todo o Brasil. Entre os participantes estavam auditores de controle externo dos Tribunais de Contas de todas as regiões do país, servidores de Ministérios Públicos e de Agências Reguladoras, servidores de controladorias municipais e estaduais, além de peritos de engenharia da Polícia Federal (DPF/MJSP), da Caixa Econômica Federal (CEF), da Fundação Nacional de Saúde (Funasa) e de Empresas de Saneamento.</p>

      <p class="mb-6">As aulas foram realizadas integralmente on-line, via plataforma Zoom, em parceria com o <span class="font-bold">Comitê de Meio Ambiente e Sustentabilidade do Instituto Rui Barbosa (IRB)</span> e a <span class="font-bold">Rede Integrar</span>. O treinamento detalhou os procedimentos do Ibraop sobre auditoria de serviços de Saneamento Básico, com o objetivo de preparar as equipes de fiscalização que acompanham o desempenho dos serviços de abastecimento de água e esgotamento sanitário no país, além de debater os temas de drenagem e resíduos sólidos urbanos.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-10 mb-4">Abertura: saneamento como direito fundamental</h3>
      <p class="mb-4">O coordenador do Comitê de Meio Ambiente e Sustentabilidade do IRB, o procurador de Contas Ruy Marcelo Alencar de Mendonça (MPC-AM), abriu o curso destacando seu caráter ao mesmo tempo técnico e social: <span class="italic text-slate-700">"Saneamento Básico é saúde pública, meio ambiente, dignidade humana e um direito fundamental das presentes e futuras gerações."</span> Ele também ressaltou o papel estratégico dos Tribunais de Contas e elogiou a iniciativa do Ibraop: <span class="italic text-slate-700">"Os procedimentos do Ibraop são de grande avanço institucional, pois oferecem padronização técnica, metodologia estruturada e abordagem que integra engenharia, regulação, governança e sustentabilidade, permitindo que a auditoria ultrapasse o contrato e alcance a oferta de serviços públicos de qualidade para a população."</span></p>

      <p class="mb-4">O coordenador da Rede Integrar, o auditor federal Manoel Moreira (TCU), enfatizou que os padrões de controle são universais e servem também para gestores públicos, e destacou o papel da rede em promover fiscalizações conjuntas: <span class="italic text-slate-700">"Conseguir recursos suficientes para universalizar o Saneamento Básico no Brasil até 2033 já é um grande desafio, mas o principal é fazer com que esses arranjos institucionais se tornem políticas públicas de qualidade para atender a população."</span></p>

      <p class="mb-6">A presidente do Ibraop, a auditora Adriana Portugal (TCDF), encerrou a abertura reforçando que os procedimentos de Saneamento Básico exigem análise meticulosa de planejamento, viabilidade e governança antes mesmo da fase de obras: <span class="italic font-bold text-slate-800">"Sabemos da nossa capacidade de fomentar a infraestrutura no Brasil e seguimos perseguindo o objetivo de fazer uma grande diferença nas vidas das pessoas."</span></p>

      <h3 class="text-xl font-bold text-primary-900 mt-10 mb-4">Programação e conteúdo das aulas</h3>
      <p class="mb-6">O curso seguiu um cronograma de três dias. No dia 27 de abril, foram apresentados os Procedimentos nº 100, 110 e 120/2024, pelos auditores Dener Alves de Souza (TCE-TO) e Lygia Wilken (TCE-ES). No dia 28, o auditor Omar da Silveira Neto (TCE-RS) e a consultora Valéria Cristina Gonzaga apresentaram o Procedimento nº 130/2024, sobre Contratação dos Serviços de Saneamento Básico.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">Auditores do TCE-PE fecham o curso com aula sobre Regulação</h3>

      <p class="mb-4">O encerramento do curso ficou a cargo de uma equipe pernambucana de peso. O <strong>PROC-IBR-SAN-140/2024</strong>, que trata da Regulação do Saneamento Básico, contou com a colaboração direta dos auditores <strong>Victor Pereira, Tiago Martins e Paulo Cavalcanti (TCE-PE)</strong> em sua elaboração. O documento aborda um dos temas mais críticos e atuais para o setor, especialmente diante dos desafios impostos pelo Novo Marco Legal do Saneamento (Lei nº 14.026/2020).</p>

      <p class="mb-4">No dia do evento, a apresentação da aula ficou sob a responsabilidade de <strong>Tiago Martins e Paulo Cavalcanti</strong>.</p>

      <p class="mb-4">Durante a apresentação, foram compartilhados casos práticos e os benefícios alcançados em auditorias da Gerência de Fiscalização de Saneamento, Meio Ambiente e Energia do TCE-PE (GSAM). A unidade monitora o cumprimento das metas de universalização do saneamento no Estado, instituídas pelo Novo Marco do Saneamento Básico, que prevê levar água potável a 99% da população e oferecer serviços de coleta e tratamento de esgoto a 90% das pessoas até 2033.</p>

      <div class="my-6 p-6 bg-blue-50 border-l-4 border-primary-500 rounded-r-lg">
        <p class="text-primary-900 font-medium leading-relaxed">O desafio em Pernambuco é concreto: o <strong>Painel de Saneamento elaborado pelo TCE-PE</strong> aponta que apenas 30,8% da população do Estado dispõem de serviços de coleta de esgoto, enquanto 83,56% têm acesso à água — índices abaixo das médias nacionais. Em relação às perdas na distribuição de água, os níveis em Pernambuco chegam a quase 50% de desperdício, número bem acima da média nacional de 38%.</p>
      </div>

      <h3 class="text-xl font-bold text-primary-900 mt-10 mb-4">Compromisso com a universalização</h3>
      <p class="mb-4">A presidente do Ibraop, Adriana Portugal, agradeceu a dedicação dos membros do grupo de trabalho de Saneamento Básico e concluiu: <span class="italic">"Foi um excelente treinamento. O Ibraop está empenhado em contribuir para que as auditorias se multipliquem e para que, juntos, consigamos efetivamente conquistar a universalização dos serviços de saneamento básico no país."</span></p>

      <p class="mb-6 text-sm text-gray-500">Todos os 270 profissionais inscritos com presença confirmada nos três dias já podem emitir seus certificados on-line, acessando a área restrita em eventos.ibraop.org.br.</p>

      <div class="mt-12 pt-6 border-t border-gray-100">
        <p class="text-sm text-gray-500 font-bold">📲 Acesse as apresentações do curso: <a href="https://www.ibraop.org.br/cursos/" target="_blank" class="text-primary-600 hover:underline">ibraop.org.br/cursos</a></p>
      </div>
    `
  },
  {
    id: 'pec-essencialidade-promulgada',
    title: 'PEC da Essencialidade é promulgada e consolida Tribunais de Contas como órgãos permanentes de Estado',
    summary: 'Medida aprovada no Senado reconhece papel essencial das cortes de contas no controle externo e reforça estabilidade institucional, transparência e responsabilidade na fiscalização dos recursos públicos no Brasil.',
    date: '2026-05-05',
    imageUrl: '/news/pec-essencialidade.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/pec-essencialidade.png" alt="Solenidade de promulgação da PEC da Essencialidade" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">A Associação dos Auditores de Controle Externo do Tribunal de Contas de Pernambuco destaca a promulgação da chamada <span class="italic font-bold">PEC da Essencialidade</span>, oficializada nesta terça-feira (5), em sessão solene no Senado Federal, em Brasília.</p>

      <p class="mb-4">A nova Emenda Constitucional reconhece de forma expressa os Tribunais de Contas como <span class="italic font-bold">órgãos permanentes e essenciais ao controle externo da administração pública</span>, consolidando seu papel no texto da Constituição Federal e reforçando sua condição de instituições de Estado, e não de governo. A medida também estabelece a impossibilidade de extinção dessas cortes, garantindo maior estabilidade institucional ao sistema de fiscalização do gasto público no país.</p>

      <p class="mb-4">A solenidade de promulgação foi conduzida pelo presidente do Senado, Davi Alcolumbre, e reuniu representantes da Associação dos Membros dos Tribunais de Contas do Brasil (Atricon), além de presidentes e integrantes dos 33 Tribunais de Contas brasileiros, marcando um momento histórico para o sistema de controle externo.</p>

      <p class="mb-4">A PEC da Essencialidade é resultado da tramitação conjunta da PEC 302/2017, de autoria do deputado Moses Rodrigues, e da PEC 39/2022, apresentada pelo senador Eunício de Oliveira, unificadas em 2025 para reforçar o papel constitucional das cortes de contas. O texto altera dispositivos da Constituição Federal, com destaque for o artigo 75, que organiza o sistema de controle externo no país.</p>

      <p class="mb-4">Para representantes do sistema de controle, a mudança representa um avanço institucional relevante. A medida reforça o entendimento de que os Tribunais de Contas são pilares fundamentais da fiscalização dos recursos públicos, contribuindo para a transparência, o controle e a boa governança do Estado brasileiro.</p>

      <p class="mb-4">Segundo avaliações de lideranças do setor, o reconhecimento constitucional explícito fortalece a autonomia e a estabilidade das cortes de contas, além de reafirmar sua função essencial no equilíbrio institucional da República.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-10 mb-4">Marco institucional e novos compromissos</h3>
      <p class="mb-4">Embora represente um avanço histórico, a PEC da Essencialidade também traz consigo uma responsabilidade ampliada para o sistema de controle externo. O reconhecimento constitucional exige, segundo especialistas, uma atuação cada vez mais alinhada ao modelo previsto na Carta Magna, com fortalecimento da governança interna, aprimoramento da organização institucional e preservação da atuação técnica qualificada.</p>

      <p class="mb-4">A essência da mudança vai além do reconhecimento formal: trata-se de um chamado à evolução contínua, à eficiência e ao fortalecimento da confiança social nas instituições de controle.</p>

      <h3 class="text-xl font-bold text-primary-900 mt-10 mb-4">Compromisso com o futuro do controle externo</h3>
      <p class="mb-4">Para a Associação dos Auditores de Controle Externo do Tribunal de Contas de Pernambuco, a promulgação da PEC da Essencialidade representa um marco relevante para toda a sociedade brasileira, ao reforçar o papel dos Tribunais de Contas na proteção do interesse público e na fiscalização dos recursos do Estado.</p>
    `
  },
  {
    id: 'conacon-2026-artigos-cientificos',
    title: '9ª CONACON abre submissão de artigos científicos para Auditores de Controle Externo',
    summary: 'Auditores de Controle Externo poderão enviar pesquisas, auditorias e experiências profissionais para apresentação no Congresso, que será realizado em agosto, em Curitiba.',
    date: '2026-05-08',
    imageUrl: '/news/conacon-submissao.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: false,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/conacon-submissao.png" alt="9ª CONACON - Submissão de Artigos" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">Auditores de Controle Externo de todo o país já podem submeter artigos científicos para a 9ª edição do Congresso Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (CONACON), promovido pela Associação Nacional dos Auditores de Controle Externo (ANTC).</p>

      <p class="mb-4">Marcado para acontecer entre os dias 18 e 21 de agosto de 2026, em Curitiba (PR), o Congresso terá como tema central “Auditoria de Controle Externo que transforma: impacto social e simetria constitucional”, destacando o papel estratégico da auditoria pública na melhoria dos serviços prestados à população e no fortalecimento das instituições de fiscalização.</p>

      <p class="mb-4">Poderão ser enviados artigos produzidos a partir de pesquisas, auditorias, estudos técnicos e experiências profissionais ligadas ao controle externo e à administração pública.</p>

      <p class="mb-4">Os trabalhos deverão abordar temas como governança pública, inovação tecnológica, auditoria baseada em dados, transparência, sustentabilidade, combate à corrupção, impacto social das políticas públicas e fortalecimento institucional das Cortes de Contas.</p>

      <p class="mb-4">Os artigos selecionados serão apresentados presencialmente durante a programação da CONACON e também publicados posteriormente em formato digital no site da ANTC.</p>

      <p class="mb-4 font-bold text-primary-900">As submissões seguem abertas até o dia 19 de junho de 2026, às 23h59, exclusivamente pelo e-mail: publicacoes@antcbrasil.org.br</p>

      <p class="mb-4">De acordo com o edital, os trabalhos devem seguir as normas da ABNT e não podem conter identificação de autoria no corpo do texto. Ao todo, até 15 artigos serão selecionados para apresentação durante o Congresso.</p>
    `
  },
  {
    id: 'tce-pe-pleno-dia-auditor',
    title: 'Pleno do TCE-PE registra Dia do Auditor de Controle Externo e destaca importância da carreira',
    summary: 'Presidente Carlos Neves e conselheiro Valdecir Pascoal exaltam o papel técnico da auditoria como "a alma do tribunal de contas".',
    date: '2026-04-29',
    imageUrl: '/news/pleno-tce-pe.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: false,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/pleno-tce-pe.jpg" alt="Sessão do Pleno TCE-PE" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Sessão do Pleno do TCE-PE registra Dia do Auditor. Créditos: GEJO/TCE-PE</p>
      </div>

      <p class="mb-4 text-lg font-medium text-slate-700">Nesta quarta-feira (29), o presidente do TCE-PE, conselheiro Carlos Neves, registrou na sessão do pleno o Dia do Auditor de Controle Externo, comemorado no último 27 de abril.</p>
      
      <p class="mb-4">A data foi idealizada em 2012 pela Associação Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (ANTC). Em Pernambuco, a data foi implementada por meio da Lei Estadual nº 16.241, de 2017.</p>
      
      <div class="my-6 p-6 bg-slate-50 border-l-4 border-primary-600 italic text-slate-800">
        “A carreira de auditor é importante para o controle externo, com atuação cada vez mais respeitada no âmbito dos Tribunais. Por consciência, no último dia 27, o conselheiro Valdecir Pascoal também recebeu a comenda José Patriota, e ele começou a sua carreira como auditor nesta casa”, destacou Neves.
      </div>

      <p class="mb-4">O conselheiro Valdecir Pascoal agradeceu o reconhecimento e ressaltou a natureza essencial do trabalho técnico:</p>

      <div class="my-6 p-6 bg-primary-50 rounded-xl border border-primary-100 text-primary-900 font-medium">
        “Parabenizo todos que fazem a auditoria do Tribunal. É a alma do tribunal de contas, integrante do controle externo, quem vai na ponta, buscar os achados, instruir os processos. É uma formação muito especializada. Sou muito honrado de ter iniciado minha carreira nos tribunais de contas como auditor”.
      </div>

      <p class="mb-6">O registro em sessão plenária reforça o reconhecimento institucional do Tribunal à categoria que compõe o braço técnico da fiscalização de recursos públicos em todo o estado de Pernambuco.</p>
      
      <div class="mt-12 pt-6 border-t border-gray-100 flex flex-col gap-2">
        <p class="text-xs text-gray-400">Imagem: Sessão do Pleno do TCE-PE - 29/04/2026</p>
        <p class="text-xs text-gray-500 font-bold">Direitos da Imagem: Gerência de Jornalismo (GEJO) / TCE-PE</p>
      </div>
    `
  },
  {
    id: 'imparcialidade-controle-externo',
    title: 'Imparcialidade no controle externo é condição essencial para a confiança da sociedade',
    summary: 'Debate sobre governança e independência funcional nos tribunais de contas ganha força diante de episódios recentes e reforça a importância do papel dos auditores.',
    date: '2026-04-30',
    imageUrl: '/news/imparcialidade-controle.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: false,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <div class="mb-8">
        <img src="/news/imparcialidade-controle.jpg" alt="Imparcialidade no Controle Externo" class="w-full h-auto rounded-xl shadow-lg border border-gray-100" />
      </div>

      <p class="mb-4">Tem sido cada vez mais frequente a invocação da autonomia institucional como elemento central para o pleno exercício das funções estatais, especialmente no âmbito do controle externo. Esse argumento, muitas vezes, também é utilizado como base para a definição de prerrogativas e estruturas de carreira no setor público. No entanto, impõe-se uma reflexão necessária: a autonomia, por si só, tem sido suficiente para garantir a independência funcional no exercício dessas atribuições?</p>
      
      <p class="mb-4">Nas últimas semanas, episódios envolvendo o Tribunal de Contas do Estado do Paraná trouxeram esse debate novamente à tona. As situações relatadas evidenciam a necessidade de fortalecimento de mecanismos de governança capazes de assegurar o funcionamento regular e imparcial dos tribunais de contas em todo o país.</p>
      
      <p class="mb-4">O tema se torna ainda mais sensível ao ser debatido no contexto do Dia do Auditor de Controle Externo, celebrado em 27 de abril. Embora a data seja tradicionalmente voltada ao reconhecimento da importância desses profissionais, o momento atual impõe uma reflexão mais profunda sobre os desafios enfrentados na preservação da integridade institucional.</p>
      
      <p class="mb-4">De acordo com a Associação Nacional dos Auditores de Controle Externo dos Tribunais de Contas (ANTC), a nomeação de um servidor comissionado para coordenar um órgão de Auditoria e Instrução no Tribunal de Contas do Paraná contraria dispositivos legais vigentes, além de entendimento consolidado pelo Supremo Tribunal Federal.</p>
      
      <p class="mb-4">A medida também se distancia de parâmetros estabelecidos pelo Marco de Medição de Desempenho dos Tribunais de Contas (MMD-TC), ferramenta nacional voltada à avaliação e ao aprimoramento dessas instituições. Situações dessa natureza não se limitam a casos isolados. Seus efeitos ultrapassam o episódio específico e impactam a percepção pública sobre a credibilidade dos tribunais de contas.</p>
      
      <p class="mb-4 font-bold text-slate-800 italic">Isso ocorre mesmo diante do fato de que a grande maioria dos profissionais que integram essas instituições atua com qualificação, compromisso e dedicação ao interesse público.</p>

      <p class="mb-4">Diante desse cenário, evidencia-se uma dupla responsabilidade. De um lado, é fundamental reconhecer e valorizar o trabalho daqueles que, diariamente, sustentam a confiança da sociedade no controle externo. De outro, é indispensável garantir que essa confiança não seja comprometida por práticas que se afastem da legalidade e dos princípios que regem a administração pública.</p>
      
      <p class="mb-4">A proteção da confiança pública exige mais do que manifestações institucionais. Requer a adoção de medidas concretas que assegurem a correta interpretação e aplicação das normas que estruturam os tribunais de contas, bem como o fortalecimento de mecanismos efetivos de governança.</p>
      
      <p class="mb-4">Mais do que responder a críticas, é necessário incorporá-las como parte de um processo contínuo de aperfeiçoamento institucional. A solidez de uma instituição não se mede apenas por suas competências constitucionais, mas pela sua capacidade de exercê-las com independência, legitimidade e compromisso com o interesse público.</p>
      
      <p class="mb-6 font-bold">Em última instância, é a adequada estruturação e o funcionamento regular dos tribunais de contas que determinam o nível de confiança da sociedade no controle exercido pelo Estado. Preservar essa confiança é, portanto, um dever permanente e inegociável.</p>
    `
  },
  {
    id: 'conacon-2026',
    title: 'Vem aí o 9º CONACON in Curitiba! Manifeste seu interesse em participar',
    summary: 'A Associação convoca os auditores a manifestarem interesse em participar do maior evento de Controle Externo do Brasil. Preencha o formulário para facilitar nossa articulação institucional.',
    content: '',
    date: '2026-04-28',
    imageUrl: '/news/conacon2026.png',
    category: NewsCategory.EVENTOS,
    isHighlight: true,
    author: 'Diretoria',
    customLink: '/conacon'
  },
  {
    id: 'dia-do-auditor-integracao-2026',
    title: 'Auditores do Tribunal de Contas de Pernambuco celebram data com evento de integração',
    summary: 'Encontro destacou o papel dos auditores como fiscais da sociedade e reforçou a importância da independência do controle externo.',
    date: '2026-04-28',
    imageUrl: '/news/dia-do-auditor-2026.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    author: 'Diretoria',
    content: `
      <p class="mb-4">A Associação dos Auditores de Controle Externo do Tribunal de Contas de Pernambuco realizou, nesta segunda-feira (27), um encontro especial em comemoração ao Dia do Auditor de Controle Externo.</p>
      
      <div class="my-8">
        <img src="/news/dia-do-auditor-2026.jpg" alt="Encontro do Dia do Auditor" class="w-full h-auto rounded-lg shadow-md mb-2" />
        <p class="text-sm text-gray-500 text-center italic">Roubier Muniz, presidente da Associação dos Auditores de Controle Externo; Francisco Gominho, fundador da Associação e Lilian Santiago, diretora da Associação Nacional dos Auditores de Controle Externo dos Tribunais de Conta do Brasil.</p>
      </div>

      <p class="mb-4">O evento reuniu associados na Casa do Auditor, em Santo Amaro, em um momento de confraternização, integração e fortalecimento institucional da categoria.</p>
      
      <p class="mb-4">Durante o encontro, foi reforçado que a data vai além de uma celebração. Para o presidente da Associação, Roubier Muniz, o momento também é de resgate histórico e de reafirmação do propósito da profissão.</p>
      
      <p class="mb-4">“O 27 de abril nos remete a 1893, a um gesto que definiu o DNA da nossa profissão: a defesa da independência do controle externo. O controle externo não existe sem independência e essa deve ser sempre fiel ao interesse público”, destacou.</p>
      
      <p class="mb-4">O presidente também enfatizou o papel essencial dos auditores na sociedade.<br/>“Inspirados por esse legado, carregamos hoje o título que tanto nos orgulha: nós somos os fiscais da sociedade", afirmou.</p>
      
      <p class="mb-4">Ele ainda ressaltou que a atuação vai além dos números e relatórios.<br/>“Não estamos apenas lidando com processos fiscais. Estamos defendendo o patrimônio público e garantindo que o imposto pago com tanto esforço pelo cidadão se transforme em serviços de qualidade".</p>
      
      <p>Roubier Muniz também destacou os desafios da profissão e a importância da responsabilidade no exercício da função. Por fim, reforçou o valor da categoria e o orgulho da instituição.<br/>“O Tribunal de Contas só é a instituição forte e respeitada que é hoje porque tem, em sua base, os Auditores de Controle Externo”, concluiu.</p>
    `,
    hideCoverInArticle: true
  },
  {
    id: 'valorizacao-carreira-negociacao-2026',
    title: 'Associação dos Auditores reforça atuação e acompanha negociações pela valorização da carreira no TCE-PE',
    summary: 'Entidade segue em diálogo com a gestão do Tribunal e atenta às etapas institucionais necessárias para o avanço das tratativas',
    date: '2026-04-12',
    imageUrl: '/news/valorizacao_carreira_reuniao.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    author: 'Diretoria',
    content: `
      <p class="mb-4">A Associação dos Auditores do Tribunal de Contas do Estado de Pernambuco (TCE-PE) segue atuando de forma permanente nas tratativas com a Alta Gestão do Tribunal, com foco na valorização da carreira de Auditor de Controle Externo.</p>
      
      <p class="mb-4">As discussões vêm sendo conduzidas com base em critérios técnicos, evidenciando a viabilidade de avanços dentro da realidade orçamentária da instituição. Apesar de um cenário fiscal positivo, fatores externos ainda influenciam o andamento das negociações, exigindo diálogo contínuo e atuação estratégica.</p>
      
      <p class="mb-4">O processo também envolve etapas institucionais que dependem de apreciação no âmbito legislativo, o que reforça a importância de acompanhamento atento e atuação articulada ao longo de todo o ciclo.</p>
      
      <p class="mb-4">Dessa forma, a Associação mantém sua atuação firme e responsável, representando os interesses da categoria e contribuindo de forma propositiva para o avanço das discussões.</p>
      
      <p class="mb-4">A entidade também segue atenta aos desafios enfrentados pela carreira, especialmente no que diz respeito à sua valorização e ao fortalecimento institucional, aspectos fundamentais para a manutenção da qualidade e da eficiência do controle externo.</p>
      
      <p>A Associação dos Auditores do TCE-PE reafirma seu compromisso com a defesa dos seus associados e continuará acompanhando de perto cada etapa das negociações.</p>
    `
  },
  {
    id: 'nota-repudio-tce-pr-2026',
    title: 'Auditores de Pernambuco apoiam posicionamento da ANTC em defesa da legalidade no TCE-PR',
    summary: 'Nomeação fora da carreira acende alerta sobre riscos à legalidade e à credibilidade do controle externo no país.',
    date: '2026-04-08',
    imageUrl: '/news/tce_pr_repudio.jpg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    hideCoverInArticle: true,
    author: 'Auditores TCE-PE',
    content: `
      <p class="mb-4">Nomeação fora da carreira acende alerta sobre riscos à legalidade e à credibilidade do controle externo no país.</p>
      
      <p class="mb-4">O caso envolve a designação de servidor comissionado, não integrante da carreira de Auditor de Controle Externo, para o exercício de funções típicas de auditoria e fiscalização - atividades que, conforme entendimento consolidado do Supremo Tribunal Federal, especialmente no julgamento da ADI 6655, são de atribuição exclusiva de auditores de carreira.</p>
      
      <p class="mb-4">A ocupação dessas funções por agentes estranhos à carreira viola parâmetros constitucionais, legais e jurisprudenciais que estruturam o controle externo no Brasil. Tais garantias são essenciais para assegurar a independência, a imparcialidade e a qualificação técnica necessárias ao adequado exercício da atividade fiscalizatória.</p>
      
      <p class="mb-4">Dessa forma, considera-se legítima e necessária a atuação da ANTC ao se posicionar publicamente sobre o caso, diante da relevância institucional do tema e dos impactos potenciais sobre a credibilidade do Sistema Tribunais de Contas.</p>
      
      <p class="mb-4">Reforça-se que o respeito à Constituição, à legislação vigente e à jurisprudência consolidada deve prevalecer sobre quaisquer interpretações administrativas ou normas internas que venham a flexibilizar essas garantias.</p>
      
      <p class="mb-4">Por fim, há confiança nas providências adotadas junto ao Ministério Público do Estado do Paraná para o restabelecimento da legalidade, reafirmando o compromisso com a defesa das prerrogativas dos Auditores de Controle Externo e com a integridade do controle externo brasileiro.</p>
      
      <p class="mb-4 mt-6">Veja a nota na íntegra: <a href="https://www.antcbrasil.org.br/images/2026/04/Nota_Publica_Parana_ANTC-CR_assinado_assinado_29_a_260408_070043_assinado_assinado_28129_assinado.pdf" target="_blank" class="text-primary-600 hover:text-primary-800 underline font-semibold">Descarregar PDF - Nota pública de repúdio à nomeação irregular no TCE-PR</a></p>
    `
  },
  {
    id: 'posse-tce-pe-2026',
    title: 'ANTC participa da posse da nova direção do TCE-PE e reforça agenda institucional em Recife',
    summary: 'Associação Nacional marcou presença na cerimônia de posse do conselheiro Carlos Neves como novo presidente do Tribunal de Contas de Pernambuco para o biênio 2026-2027.',
    date: '2026-01-20',
    imageUrl: '/news/posse 2026/WhatsApp_Image_2026-01-20_at_11.49.30.jpeg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: false,
    author: 'Comunicação ANTC',
    content: `
      <p class="mb-4">A Associação Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (ANTC) participou da solenidade de posse da nova mesa diretora do Tribunal de Contas do Estado de Pernambuco (TCE-PE), realizada no dia 20 de janeiro de 2026. O evento marcou o início da gestão do conselheiro Carlos Neves na presidência da Corte de Contas para o biênio 2026-2027.</p>
      
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-8">
        <img src="/news/posse/img1.jpg" alt="Posse TCE-PE" class="w-full h-auto rounded-lg shadow-md" />
        <img src="/news/posse/img2.jpg" alt="Autoridades na Posse" class="w-full h-auto rounded-lg shadow-md" />
      </div>

      <p class="mb-4">A representação da ANTC no evento reforçou o compromisso da entidade com o fortalecimento das instituições de controle externo em todo o país. A presença da associação nacional em agendas estaduais é fundamental para alinhar estratégias e defender as prerrogativas dos auditores de controle externo.</p>

      <div class="my-8">
         <img src="/news/posse/img3.jpg" alt="Auditores na Posse" class="w-full h-auto rounded-lg shadow-md mb-2" />
         <p class="text-sm text-gray-500 text-center italic">Representantes da classe e autoridades durante a cerimônia.</p>
      </div>

      <p class="mb-4">Durante a passagem por Recife, a liderança da ANTC também cumpriu agenda institucional, dialogando com representantes locais sobre temas de interesse da categoria e do sistema de controle externo.</p>
    `
  },
  {
    id: 'loaud-mg',
    title: 'ANTC apresenta LOAUD ao Conselheiro Presidente do TCE-MG',
    summary: 'ANTC apresenta minuta da Lei Orgânica Nacional da Auditoria de Controle Externo ao Conselheiro Presidente do TCE-MG, Durval Ângelo.',
    date: '2026-02-03',
    imageUrl: '/news/loaud/img1.jpeg',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: false,
    author: 'Comunicação ANTC',
    content: `
      <p class="mb-4">A Associação Nacional dos Auditores de Controle Externo dos Tribunais de Contas do Brasil (ANTC) apresentou a minuta da Lei Orgânica Nacional da Auditoria de Controle Externo (LOAUD) ao Conselheiro Presidente do Tribunal de Contas do Estado de Minas Gerais (TCE-MG), Durval Ângelo, e ao Vice-Presidente, Agostinho Patrus.</p>
      
      <div class="my-8">
        <img src="/news/loaud/img2.jpeg" alt="Reunião no TCE-MG" class="w-full h-auto rounded-lg shadow-md mb-2" />
        <p class="text-sm text-gray-500 text-center italic">Reunião entre representantes da ANTC, AudTCE-MG e a Presidência do TCE-MG.</p>
      </div>

      <p class="mb-4">O encontro contou com a presença da Presidente da ANTC, Thaisse Craveiro, e do Presidente da AudTCE-MG, Anderson Sampaio. O Presidente da ATRICON, Conselheiro Edilson Silva, também participou de parte da reunião, reforçando a importância de uma legislação que permita aos Tribunais de Contas operarem em simetria com o padrão do TCU.</p>

      <p class="mb-4">Durante a reunião, foram apresentados os pilares centrais da LOAUD: estabelecimento de um padrão mínimo para a atividade de auditoria de controle externo, promoção da transparência e eficácia nas fiscalizações, e o reconhecimento da Auditoria de Controle Externo como função essencial à democracia.</p>
      
      <p>Além disso, houve uma reunião com o Diretor-Geral do TCE-MG, o Auditor de Controle Externo Gustavo Vidigal, para aprofundar os fundamentos do projeto e garantir coerência institucional ao sistema de controle.</p>
    `
  },
  {
    id: 'novo-site-lancamento',
    title: 'Auditores do TCE-PE lançam novo portal com foco em transparência e serviços',
    summary: 'Nova plataforma digital oferece área exclusiva para filiados, prestação de contas em tempo real e acesso facilitado a notícias e atos normativos.',
    date: '2026-04-27',
    imageUrl: '/news/new_website_launch.png',
    category: NewsCategory.INSTITUCIONAL,
    isHighlight: true,
    author: 'Assessoria de Comunicação',
    content: `
      <p class="mb-4">A Associação dos Auditores do TCE-PE dá um passo importante na modernização de sua comunicação com o lançamento do seu novo portal institucional. A plataforma foi desenvolvida para aproximar ainda mais os associados da entidade e garantir total transparência nas ações da gestão.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">Principais Novidades</h3>

      <ul class="list-disc list-inside space-y-2 mb-6 text-gray-700">
        <li><strong>Área do Filiado:</strong> Espaço exclusivo com login seguro para atualização cadastral e acesso a documentos restritos.</li>
        <li><strong>Portal da Transparência:</strong> Prestação de contas detalhada, com gráficos interativos de receitas e despesas em tempo real.</li>
        <li><strong>Acervo Digital:</strong> Repositório organizado de fotos, vídeos e publicações técnicas.</li>
        <li><strong>Design Responsivo:</strong> Navegação otimizada para celulares e tablets.</li>
      </ul>

      <p class="mb-4">"O novo site reflete o compromisso da nossa diretoria com a inovação e a transparência. Queremos que cada auditor se sinta parte ativa da associação, tendo acesso fácil a todas as informações relevantes", destaca a presidência.</p>

      <div class="my-8 p-4 bg-blue-50 border-l-4 border-primary-500">
        <p class="italic text-primary-800">"A tecnologia é uma aliada fundamental para o fortalecimento institucional e para a prestação de contas à sociedade."</p>
      </div>

      <p>Navegue pelo menu e conheça todas as funcionalidades. A Área do Filiado já está ativa e pode ser acessada com seu email cadastrado.</p>
    `
  },
  {
    id: 'stf-tcu-consenso',
    title: 'STF ouve argumentos sobre alcance do controle externo em procedimentos consensuais',
    summary: 'Supremo Tribunal Federal realiza oitivas na ADPF 1183 para debater a constitucionalidade da resolução de conflitos pelo TCU.',
    date: '2026-02-13',
    imageUrl: '/news/stf_consensus.jpg',
    category: NewsCategory.NA_MIDIA,
    content: `
      <p class="mb-4">O Supremo Tribunal Federal (STF) realizou sessões para ouvir especialistas e partes interessadas sobre o alcance do controle externo em procedimentos consensuais. O debate ocorre no âmbito da Arguição de Descumprimento de Preceito Fundamental (ADPF) 1183, ajuizada pelo Partido Novo.</p>

      <p class="mb-4">A ação questiona a constitucionalidade da Instrução Normativa (IN) 91/2022 do Tribunal de Contas da União (TCU), que instituiu a Secretaria de Controle Externo de Solução Consensual e Prevenção de Conflitos (SecexConsenso). O partido argumenta que a norma expande indevidamente as atribuições da corte de contas, permitindo que o órgão participe da formulação de políticas públicas, uma competência do Executivo e Legislativo.</p>

      <p class="mb-4">Em contrapartida, o TCU e entidades como a Ordem dos Advogados do Brasil (OAB) defendem a iniciativa. Sustentam que a busca por soluções consensuais moderniza o controle externo, promove a eficiência administrativa e reduz a judicialização de grandes projetos de infraestrutura, mantendo-se dentro dos limites constitucionais.</p>
      <p class="mb-4">O relator da ação, ministro Edson Fachin, conduziu as oitivas que servirão de base para a futura decisão do plenário sobre o tema, que tem repercussão direta na atuação de todos os Tribunais de Contas do país.</p>

      <p class="text-sm text-gray-500 mt-4">Fonte: Notícias STF</p>
    `
  }
];

export const MOCK_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'abono-permanencia-tese',
    title: 'Ação Judicial: Abono de Permanência no 13º e Férias',
    date: '2026-05-15',
    severity: 'important',
    summary: 'Associação ingressa com ação para inclusão do Abono de Permanência na base de cálculo da Gratificação Natalina e Adicional de Férias.',
    content: `
      <div class="space-y-6">
        <div class="bg-indigo-50 p-4 rounded-lg border-l-4 border-indigo-500 mb-6">
          <p class="text-indigo-800 text-sm font-medium leading-relaxed">
            Informamos que, a pedido da Associação, o escritório <strong>Franceschini e Moraes Advogados</strong> está atuando em ação judicial que discute tese de grande relevância e impacto financeiro direto para os servidores que percebem o <strong>Abono de Permanência</strong>.
          </p>
        </div>

        <section>
          <h3 class="text-lg font-bold text-slate-900 mb-3">Do que se trata a tese?</h3>
          <p class="text-slate-700 leading-relaxed">
            A ação busca o reconhecimento do direito à inclusão do Abono de Permanência na base de cálculo de dois importantes benefícios:
          </p>
          <ul class="list-disc pl-5 mt-3 space-y-2 text-slate-700">
            <li><strong>Gratificação Natalina:</strong> Referente ao 13º salário.</li>
            <li><strong>Adicional Constitucional de Férias:</strong> Correspondente ao 1/3 de férias.</li>
          </ul>
        </section>

        <section class="bg-slate-50 p-4 rounded-xl border border-slate-100">
          <h3 class="text-lg font-bold text-slate-900 mb-2">Impacto Financeiro</h3>
          <p class="text-slate-700 text-sm">
            A procedência da tese garante não apenas a correção dos pagamentos futuros, mas também o recebimento das <strong>diferenças retroativas dos últimos cinco anos</strong> para cada servidor beneficiado.
          </p>
        </section>

        <section>
          <h3 class="text-lg font-bold text-slate-900 mb-3">Fundamentos Jurídicos</h3>
          <p class="text-slate-700 text-sm leading-relaxed">
            A tese se apoia no <strong>art. 40, § 19 da Constituição Federal</strong>, que confere natureza remuneratória ao Abono de Permanência, entendimento já consolidado pelo STJ e pelo TJPE. Os artigos 7º (incisos VIII e XVII) e 39 (§ 3º) da CF asseguram que tais benefícios sejam calculados sobre a remuneração integral.
          </p>
        </section>

        <section class="border-t border-slate-200 pt-6">
          <h3 class="text-lg font-bold text-slate-900 mb-4">Como Aderir ou Participar</h3>
          <p class="text-slate-700 mb-4">Os associados interessados deverão encaminhar ao escritório a documentação necessária:</p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600">• CNH Digital em PDF</div>
            <div class="p-3 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600">• Comprovante de Residência Atualizado</div>
            <div class="p-3 bg-white border border-slate-200 rounded-lg text-xs font-bold text-slate-600 md:col-span-2">• Últimos 12 Contracheques</div>
          </div>
        </section>

        <div class="bg-amber-50 p-5 rounded-xl border border-amber-200 mt-6">
          <h4 class="font-bold text-amber-900 text-sm mb-2">Contatos Jurídicos</h4>
          <p class="text-amber-800 text-sm">Escritório <strong>Franceschini e Moraes Advogados</strong></p>
          <p class="text-amber-800 text-sm font-bold mt-2">WhatsApp: (83) 99666-9046</p>
          <p class="text-amber-800 text-xs mt-1">E-mail: felipe@franceschini.adv.br</p>
          <p class="text-amber-700 text-[10px] mt-4 italic font-medium leading-tight">
            * Toda a documentação deve ser encaminhada diretamente ao escritório pelos canais acima indicados.
          </p>
        </div>
      </div>
    `
  }
];

export const SERVICES: ServiceLink[] = [
  {
    title: 'Área do Filiado',
    image: '/access/member_area.png',
    description: 'Atualize seus dados e acesse documentos exclusivos.',
    link: '/area-do-filiado'
  },
  {
    title: 'Associe-se',
    image: '/access/membership.png',
    description: 'Faça parte da associação e fortaleça a nossa carreira.',
    link: '/associe-se'
  },
  {
    title: 'Convênios',
    image: '/access/partners.png',
    description: 'Descontos em escolas, academias e serviços.',
    link: '/convenios'
  },
  {
    title: 'Prestação de Contas',
    image: '/access/accountability.png',
    description: 'Transparência total na gestão da associação. (Acesso Restrito)',
    link: '/area-do-filiado/financeiro'
  }
];

export const MOCK_AUDITS = [
  {
    id: 'tce-pe-economia-paulista-2024',
    title: 'Auditoria do TCE-PE gera economia de 30 milhões em licitação de Paulista',
    summary: 'Análise de edital feita pela GLIC levou a Prefeitura a economizar na compra de merenda escolar, reduzindo valor de R$39,2 mi para R$8,5 mi.',
    date: '2024-11-01',
    image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600',
    status: 'Concluída',
    content: `
      <p class="mb-4">Uma auditoria feita pelo Tribunal de Contas de Pernambuco (TCE-PE) levou a Prefeitura do Paulista a economizar mais de R$30 milhões na compra de merenda escolar para a rede municipal de ensino.</p>
      
      <p class="mb-4">O trabalho foi feito pela Gerência de Procedimentos Licitatórios (GLIC) do TCE-PE, que encontrou falhas no edital, como preços superestimados e quantidade de itens além do necessário.</p>
      
      <p class="mb-4">Ao ser informada das irregularidades, a prefeitura revogou o edital e iniciou uma série de reuniões com a equipe da GLIC para corrigir as inconsistências. A cooperação resultou na republicação do edital, com redução do valor do contrato de R$39,2 milhões para R$8,5 milhões. O município do Paulista está sob relatoria do conselheiro Marcos Loreto.</p>
      
      <h3 class="text-xl font-bold text-slate-800 mt-6 mb-3">SGI: Sistema de Gerenciamento de Indícios</h3>
      
      <p class="mb-4">A atuação em Paulista faz parte de um projeto-piloto do Tribunal de Contas para implementar o Sistema de Gerenciamento de Indícios (SGI) em licitações.</p>
      
      <div class="my-6 p-4 bg-gray-50 border-l-4 border-secondary-500 italic">
        "Temos trabalhado para intensificar nossa atuação preventiva e pedagógica, com o objetivo de impedir a concretização dos riscos que podem levar a danos futuros ao erário, além de capacitar os gestores para evitar que as irregularidades voltem a ocorrer em licitações futuras"
        <footer class="text-sm font-bold text-gray-600 mt-2">— Rafael Lira, chefe do Departamento de Controle Externo</footer>
      </div>
      
      <p class="mb-4">O SGI é uma ferramenta desenvolvida pelo TCE-PE para facilitar a comunicação com as unidades fiscalizadas e intensificar a atuação preventiva do controle externo. Em 2023 foi lançada a versão do sistema para fiscalizar folhas de pagamento.</p> 
      
      <p>Este ano, com previsão de lançamento até o fim do ano, o sistema vai ajudar a identificar indícios de irregularidades em editais de licitação, permitindo que os gestores façam os ajustes necessários antes que as falhas se concretizem, e sem a necessidade de abrir processos formais. A implantação será gradual, até alcançar todo o estado.</p>
      
      <p class="mt-8 text-sm text-gray-500">Fonte: Gerência de Jornalismo (GEJO), 01/11/2024</p>
    `
  }
];

export const MOCK_ARTICLES = [
  {
    id: 'analise-tecnica-contas-publicas-garantia-democracia',
    title: 'A análise técnica das contas públicas como garantia da democracia',
    author: 'Roubier Muniz de Sousa',
    date: '2026-11-23T12:00:00',
    summary: 'O julgamento das contas governamentais compete ao Parlamento, mas a qualidade da decisão democrática exige o rigor, a independência e a transparência da análise técnica dos Tribunais de Contas.',
    link: '/comunicacao/artigos/analise-tecnica-contas-publicas-garantia-democracia',
    image: '/news/constituicao-federal-controle-externo.jpg',
    imageUrl: '/news/constituicao-federal-controle-externo.jpg',
    hideCoverInArticle: true,
    category: 'Controle Externo & Opinião',
    isPublic: true,
    content: `
      <div class="mb-8">
        <img src="/news/constituicao-federal-controle-externo.jpg" alt="Constituição da República Federativa do Brasil" class="w-full h-auto rounded-xl shadow-lg border border-gray-100 cursor-zoom-in" />
        <p class="text-xs text-gray-500 mt-2 italic text-center">Constituição da República Federativa do Brasil — arts. 70, 71 e 75 estabelecem as bases do sistema de controle externo.</p>
      </div>

      <p class="mb-5">No desenho institucional do Estado Democrático de Direito, a fiscalização das contas públicas não é uma formalidade burocrática nem um entrave à atividade política. É uma garantia fundamental da sociedade, concebida para assegurar que os recursos arrecadados dos cidadãos sejam administrados com legalidade, transparência, responsabilidade e eficiência. Quando se relativiza a importância da análise técnica dos Tribunais de Contas, não se enfraquece apenas uma instituição: compromete-se a qualidade das decisões sobre o patrimônio público e o próprio direito da população de conhecer a real situação fiscal e administrativa do Estado.</p>

      <p class="mb-5">De tempos em tempos, ressurge uma interpretação equivocada sobre a natureza constitucional das Cortes de Contas, confundindo o conceito de órgão auxiliar com o de órgão subordinado. A Constituição Federal, em seus arts. 70, 71 e 75, estabelece as bases do sistema de controle externo, atribuindo ao Poder Legislativo seu exercício com o auxílio dos Tribunais de Contas. Essa relação, contudo, não estabelece subordinação hierárquica ou técnica. Ao contrário, pressupõe autonomia e independência para que as Cortes de Contas desempenhem sua missão constitucional com imparcialidade, rigor e fundamentação técnica, independentemente das conveniências políticas de ocasião.</p>

      <p class="mb-5">A análise das contas anuais de um governo está longe de ser uma simples conferência de planilhas contábeis. Por trás de cada processo de prestação de contas existe uma instrução técnica complexa e minuciosa, conduzida por Auditores de Controle Externo concursados e especializados em diferentes áreas do conhecimento. Esse trabalho examina o cumprimento dos limites estabelecidos pela Lei de Responsabilidade Fiscal, a aplicação dos percentuais constitucionais mínimos em áreas essenciais como Saúde e Educação, a gestão orçamentária e financeira, o endividamento público, a situação previdenciária, a renúncia de receitas e a efetividade das políticas públicas. Tudo isso deve ocorrer sob a observância do devido processo legal, assegurando aos gestores o contraditório e a ampla defesa antes da formação das conclusões técnicas.</p>

      <p class="mb-5">A recente tramitação, na Assembleia Legislativa de Pernambuco, de matérias relativas às contas governamentais antes da conclusão da apreciação técnica pelo Tribunal de Contas do Estado de Pernambuco suscita uma reflexão institucional que ultrapassa o episódio concreto: qual é o valor atribuído à análise especializada das contas públicas no processo democrático de responsabilização dos governantes? Não se questiona a competência constitucional do Parlamento para julgar as contas do Chefe do Executivo, mas a importância de que essa deliberação seja precedida, sempre que observados os parâmetros constitucionais aplicáveis, da manifestação técnica do órgão responsável por sua apreciação.</p>

      <p class="mb-5">Não há, nem deve haver, antagonismo entre o rigor da auditoria e a soberania do Parlamento. A Constituição atribui ao Poder Legislativo a competência para o julgamento político das contas do Chefe do Executivo, enquanto reserva ao Tribunal de Contas a função especializada de apreciá-las e emitir parecer prévio. É necessário reconhecer que esse parecer possui natureza opinativa e não vincula o julgamento parlamentar, que pode legitimamente dele divergir. Entretanto, a autonomia para decidir não deve ser confundida com a possibilidade de prescindir da análise técnica que confere profundidade, consistência e transparência ao processo decisório. A divergência é legítima; a qualidade da decisão democrática exige informação qualificada, evidências e fundamentação.</p>

      <p class="mb-5">O parecer prévio não é um documento destinado exclusivamente à relação institucional entre o Tribunal de Contas e a Assembleia Legislativa. É um instrumento de transparência e de accountability democrática, que oferece à sociedade elementos objetivos para compreender como os recursos públicos foram arrecadados, administrados e aplicados. Sua finalidade é qualificar o julgamento das contas, permitindo que parlamentares e cidadãos tenham acesso a uma avaliação independente, abrangente e tecnicamente fundamentada da gestão governamental.</p>

      <p class="mb-5">Nesse ecossistema de freios e contrapesos, a valorização e o respeito às prerrogativas dos Auditores de Controle Externo constituem condição essencial para a manutenção de uma estrutura estatal independente, qualificada e capaz de fiscalizar a aplicação dos recursos públicos. Como integrantes de uma carreira típica de Estado, os Auditores não servem a governos, partidos ou interesses circunstanciais: servem à Constituição, às instituições democráticas e à sociedade. A qualidade da fiscalização depende diretamente da capacidade técnica, da autonomia, da estrutura de trabalho e da valorização desses profissionais.</p>

      <p class="mb-5">A eventual naturalização de deliberações sobre contas públicas sem a devida consideração da instrução técnica produzida pelo órgão de controle pode criar precedentes institucionais preocupantes, enfraquecendo a cultura de responsabilidade fiscal, a transparência e a confiança da sociedade nas instituições. O fortalecimento do Estado Democrático de Direito exige maturidade institucional, diálogo permanente e respeito às competências constitucionais de cada Poder e órgão. Não se trata de estabelecer hierarquia entre instituições, mas de preservar a complementaridade de suas funções.</p>

      <p class="mb-8">A Associação dos Auditores do Tribunal de Contas do Estado de Pernambuco reafirma seu compromisso com a independência técnica, a valorização dos profissionais do controle externo e a defesa intransigente do interesse público. O julgamento das contas governamentais deve ser um exercício de responsabilidade democrática, sustentado por informações qualificadas, evidências verificáveis e transparência. Afinal, a competência para julgar é do Parlamento; a responsabilidade de oferecer uma análise técnica independente é do Tribunal de Contas. Respeitar essa distinção é fortalecer as instituições, proteger o patrimônio público e assegurar à sociedade o direito de conhecer, com profundidade e credibilidade, a gestão dos recursos que lhe pertencem.</p>

      <div class="mt-10 pt-6 border-t border-gray-200 flex items-center gap-4 bg-slate-50 p-5 rounded-xl">
        <img src="/diretoria/roubier_muniz.png" alt="Roubier Muniz de Sousa" class="w-16 h-16 rounded-full object-cover object-top border-2 border-primary-700 shrink-0" />
        <div>
          <p class="font-sans font-bold text-slate-900 text-base leading-snug m-0">Roubier Muniz de Sousa</p>
          <p class="font-sans text-sm text-gray-600 leading-snug mt-1 m-0">Presidente da Associação dos Auditores do Tribunal de Contas do Estado de Pernambuco</p>
        </div>
      </div>
    `
  },
  {
    id: 'teto-remuneratorio-pe',
    title: 'A Unificação do Teto Remuneratório em Pernambuco',
    author: 'Lucas Nobre - Auditor de Controle Externo',
    date: '2026-05-15',
    summary: 'Análise jurídica sobre a Emenda Constitucional 68/2025 e os debates sobre o teto único do funcionalismo público em Pernambuco.',
    link: '/comunicacao/artigos/teto-remuneratorio-pe',
    image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=800',
    category: 'Direito Constitucional',
    isPublic: true,
    content: `
      <p class="mb-4">O cenário jurídico e administrativo de Pernambuco vive um momento de profunda transformação com a recente promulgação da Emenda Constitucional nº 68, de 18 de dezembro de 2025. A medida, que busca unificar o teto remuneratório do funcionalismo público estadual tomando como referência o subsídio dos Desembargadores do Tribunal de Justiça (atualmente fixado em 90,25% do subsídio dos Ministros do Supremo Tribunal Federal), reacendeu debates sobre autonomia federativa, limites constitucionais e o impacto na valorização das carreiras de Estado.</p>

      <p class="mb-4">A unificação do teto, embora prevista no art. 37, XI, da Constituição Federal como uma faculdade dos Estados, enfrenta resistências políticas e jurídicas. Em Pernambuco, a controvérsia escalou até o Supremo Tribunal Federal, onde a governadora do Estado questionou a validade da emenda sob o argumento de vício de iniciativa legislativa e impacto orçamentário não planejado.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Iniciativa Legislativa e Autonomia</h3>
      <p class="mb-4">Um dos pontos centrais da discussão gira em torno de quem teria a competência para iniciar o processo de alteração do teto remuneratório. O governo estadual sustenta que a matéria é de iniciativa exclusiva do Chefe do Executivo, por envolver regime jurídico de servidores e gerar aumento de despesa pública.</p>

      <p class="mb-4">Entretanto, este argumento enfrenta uma barreira interpretativa sólida. O STF, em diversos precedentes, tem diferenciado a iniciativa legislativa para leis ordinárias da iniciativa para o exercício do poder constituinte derivado reformador. Como a própria Constituição Federal impõe a "emenda à constituição estadual" como o veículo para a fixação do teto único, condicionar esse poder à iniciativa exclusiva do governador anularia a autonomia do Poder Legislativo em sua função constituinte decorrente. A ANTC, em sua intervenção como <em>amicus curiae</em>, reforça que o teto remuneratório não é uma norma concessiva de aumento, mas sim uma norma de contenção, o que afasta a incidência da reserva de iniciativa voltada para a criação de despesas.</p>

      <div class="my-8 p-6 bg-slate-50 border-l-4 border-secondary-500 rounded-r-lg">
        <p class="text-slate-800 font-medium">O governo estadual alega que o impacto financeiro, estimado em aproximadamente <strong>R$ 7,9 milhões mensais</strong> (totalizando cerca de <strong>R$ 105,2 milhões anuais</strong>, segundo dados da Secretaria de Administração), comprometeria o equilíbrio das contas públicas e a Lei de Responsabilidade Fiscal.</p>
      </div>

      <p class="mb-4">Contudo, associações como o SindiFisco-PE argumentam que esse valor é ínfimo diante da arrecadação estadual e que a valorização das carreiras típicas de Estado, especialmente a Administração Tributária, é o caminho mais curto para o incremento da receita, tornando o investimento em pessoal autossustentável.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">A Simetria Institucional e o Papel do STF</h3>
      <p class="mb-4">A busca pelo teto único não é apenas uma questão de remuneração, mas de simetria institucional. Ao adotar o subsídio dos Desembargadores como limite, o Estado de Pernambuco alinharia sua estrutura de controle e fiscalização ao padrão já adotado em outros entes da federação que buscaram reduzir as disparidades entre as cúpulas dos Poderes e as carreiras essenciais à justiça e ao controle.</p>

      <div class="overflow-x-auto my-8">
        <table class="min-w-full bg-white border border-slate-200">
          <thead>
            <tr class="bg-slate-50">
              <th class="px-4 py-2 border text-left text-xs font-bold text-slate-500 uppercase">Estado</th>
              <th class="px-4 py-2 border text-left text-xs font-bold text-slate-500 uppercase">Modelo de Teto</th>
              <th class="px-4 py-2 border text-left text-xs font-bold text-slate-500 uppercase">Situação Jurídica</th>
            </tr>
          </thead>
          <tbody class="text-sm">
            <tr><td class="px-4 py-2 border">Mato Grosso</td><td class="px-4 py-2 border">Subsídio Desembargadores</td><td class="px-4 py-2 border text-green-600 font-medium">Vigente / Constitucional</td></tr>
            <tr><td class="px-4 py-2 border">Goiás</td><td class="px-4 py-2 border">Subsídio Desembargadores</td><td class="px-4 py-2 border text-amber-600 font-medium">Suspenso pelo STF</td></tr>
            <tr><td class="px-4 py-2 border">Santa Catarina</td><td class="px-4 py-2 border">Subsídio Desembargadores</td><td class="px-4 py-2 border text-green-600 font-medium">Vigente</td></tr>
          </tbody>
        </table>
      </div>

      <p class="mb-4">A decisão final do STF sobre o caso de Pernambuco será o divisor de águas. Se a corte mantiver a jurisprudência que prestigia a autonomia das Assembleias Legislativas para emendar a constituição estadual, consolidará um modelo de gestão pública que prioriza a valorização do servidor técnico e a independência das carreiras de controle.</p>

      <h3 class="text-xl font-bold text-slate-800 mt-8 mb-4">Conclusão</h3>
      <p class="mb-6">O debate sobre a Emenda Constitucional 68/2025 transcende os limites orçamentários. Trata-se de uma escolha sobre que tipo de Estado Pernambuco deseja ser: um ente que respeita a simetria entre as carreiras de Estado e as cúpulas dos poderes, ou um que mantém distorções históricas sob o manto da "iniciativa exclusiva". A valorização da Auditoria de Controle Externo e da Fiscalização Tributária é, antes de tudo, uma garantia para a própria sociedade de que o erário será gerido e fiscalizado por profissionais motivados e protegidos por garantias institucionais sólidas.</p>

      <div class="mt-12 bg-slate-50 p-6 rounded-xl border border-slate-200">
        <h4 class="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">Referências Bibliográficas</h4>
        <ul class="text-xs text-slate-600 space-y-3 list-decimal pl-4">
          <li><a href="https://legis.alepe.pe.gov.br/?ec682025" target="_blank" class="text-secondary-600 hover:underline">Emenda Constitucional nº 68/2025. Alepe Legis.</a></li>
          <li><a href="https://sindifiscope.org.br/sindifisco-esclarece-filiados-e-cobra-aplicacao-imediata-do-novo-teto-com-base-em-parecer-do-relator-da-alepe/" target="_blank" class="text-secondary-600 hover:underline">Sindifisco esclarece filiados e cobra aplicação imediata do novo teto.</a></li>
          <li><a href="https://noticias.stf.jus.br/postsnoticias/governadora-de-pernambuco-questiona-no-stf-emenda-sobre-teto-salarial-dos-servidores-estaduais/" target="_blank" class="text-secondary-600 hover:underline">Governadora de Pernambuco questiona no STF emenda sobre teto salarial.</a></li>
          <li><a href="https://www.jota.info/stf/do-supremo/adi-no-stf-contesta-emenda-da-alepe-sobre-teto-do-funcionalismo-publico-em-pernambuco" target="_blank" class="text-secondary-600 hover:underline">ADI no STF contesta emenda da ALEPE - JOTA.</a></li>
          <li><a href="https://sindifiscope.org.br/sindifisco-reforca-mobilizacao-pela-paridade-e-mantem-assembleia-permanente-apos-plenaria-com-mais-de-350-filiados/" target="_blank" class="text-secondary-600 hover:underline">Sindifisco reforça mobilização pela paridade.</a></li>
          <li><a href="https://www.cbnrecife.com/2026/02/19/governo-de-pernambuco-aciona-stf-para-barrar-emenda-que-aumenta-teto-salarial-de-servidores/" target="_blank" class="text-secondary-600 hover:underline">Governo de Pernambuco aciona STF (CBN).</a></li>
        </ul>
      </div>
    `
  },
  {
    id: 'inversao-hierarquica',
    title: 'A Inversão Hierárquica no Controle Externo',
    author: 'Lucas Nobre - ACE Obras',
    date: '2026-04-09',
    summary: 'Análise sobre a constitucionalidade da transposição de cargos e funções de chefia.',
    link: '/area-do-filiado/analise-tecnica/inversao-hierarquica',
    image: 'https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&q=80&w=800',
    isPublic: false
  },
  {
    id: 'calices-de-privilegio',
    title: 'Cálices de privilégio e copos de plástico: quando o macro ignora o ralo da execução',
    author: 'Rafael Barbosa Brito da Matta',
    date: '2026-04-14',
    summary: 'O Estado brasileiro pode ser perfeitamente compreendido através da metáfora da "hidráulica social". Imagine o erário, o recurso público...',
    link: '/comunicacao/artigos/calices-de-privilegio',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    isPublic: true
  }
];

export const PHOTO_ALBUMS = [
  {
    id: 'posse-auditores-2026',
    title: 'Posse dos Novos Auditores de Controle Externo 2026',
    description: 'Registros da solenidade de posse e acolhimento dos novos servidores no TCE-PE.',
    date: '2026/11/04',
    cover: '/news/posse-auditores-2026-turma.jpeg',
    photos: [
      '/news/posse-auditores-2026-turma.jpeg',
      '/news/posse-auditores-2026-roubier.jpeg',
      '/news/posse-auditores-2026-solenidade.jpeg'
    ]
  },
  {
    id: 'dia-do-auditor-2026',
    title: 'Dia do Auditor de Controle Externo 2026',
    description: 'Registros do encontro comemorativo realizado em Recife.',
    date: '2026/04/27',
    cover: '/gallery/dia-do-auditor-2026/foto1.jpg',
    photos: [
      '/gallery/dia-do-auditor-2026/foto1.jpg',
      '/gallery/dia-do-auditor-2026/foto2.jpg',
      '/gallery/dia-do-auditor-2026/foto3.jpg',
      '/gallery/dia-do-auditor-2026/foto4.jpg',
      '/gallery/dia-do-auditor-2026/foto5.jpg'
    ]
  }
];