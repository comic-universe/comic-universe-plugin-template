import type { Dictionary } from './en'

export const pt: Dictionary = {
  meta: { title: '{name} · plugin do Comic Universe' },
  header: { plugin: 'Plugin', getApp: 'Baixar o app', language: 'Idioma' },
  hero: { badge: 'Plugin do Comic Universe', contentFrom: 'Conteúdo de {source}' },
  add: {
    title: 'Adicione ao app',
    lead: 'Com o Comic Universe instalado, este botão abre o app e pede sua confirmação.',
    button: 'Adicionar ao Comic Universe',
    nothingOpened: 'Nada abriu? {install} primeiro, ou cole o endereço abaixo no app.',
    install: 'Instale o Comic Universe',
    byHand: 'Ou adicione manualmente',
    steps: [
      'No Comic Universe, abra o menu e escolha Plugins.',
      'Cole o endereço e toque em Adicionar.',
      'O app mostra o que é este plugin. Confira e adicione.'
    ],
    copy: 'Copiar',
    copied: 'Copiado'
  },
  setup: {
    title: 'Configure o {name}',
    lead: 'Preencha o que o plugin precisa e adicione-o ao Comic Universe. Esta página não envia nem guarda nada: suas configurações vão no link que abre o app, que as guarda neste aparelho e as envia só para este plugin.',
    button: 'Adicionar ao Comic Universe',
    required: 'Obrigatório',
    show: 'Mostrar',
    hide: 'Ocultar',
    missing: 'Preencha os campos obrigatórios primeiro.',
    tooLong: 'Estas configurações são longas demais para o app.',
    replaces: 'Já adicionou? Isto substitui as configurações que ele tem neste aparelho.',
    otherDevices: 'As configurações ficam no aparelho em que você as adiciona. Para usar o plugin em outro aparelho, abra esta página nele.',
    start: 'Configurar e adicionar',
    startLead: 'Este plugin precisa de algumas configurações antes, como uma chave de API.',
    back: 'Voltar ao plugin'
  },
  builtIn: {
    title: 'Já vem no app',
    body: 'Este plugin já vem com o Comic Universe, então não há nada para adicionar. Ele fica ativo assim que você entra, em todos os aparelhos.',
    badge: 'Incluído'
  },
  does: {
    title: 'O que ele faz',
    metadataTitle: 'Títulos e capas',
    metadataBody: 'Busca, sinopses e capas de {types}.',
    contentTitle: 'Capítulos para ler',
    contentBody: 'Listas de capítulos e páginas, abertas no leitor do app.',
    languages: 'Idiomas',
    contentTypes: { comic: 'quadrinhos', manga: 'mangás' }
  },
  dev: {
    title: 'Para desenvolvedores',
    lead: 'O app chama estes endereços em {api}.',
    reference: 'Referência da API',
    endpoints: {
      metadata: 'O que é este plugin',
      search: 'Buscar títulos',
      getList: 'Títulos mostrados antes da busca',
      getDetails: 'Sinopse e capa de um título',
      getChapters: 'Capítulos de um título',
      getPages: 'Páginas de um capítulo',
      getFiles: 'Onde está o arquivo de um capítulo'
    }
  },
  footer: {
    tagline: 'Um plugin para o Comic Universe. Sem vínculo com {source}.',
    website: 'Comic Universe',
    plugins: 'Plugins',
    contentPolicy: 'Política de conteúdo',
    source: 'Código-fonte'
  },
  notFound: { title: 'Página não encontrada', back: 'Voltar ao plugin' }
}
