import type { Dictionary } from './en'

export const ja: Dictionary = {
  meta: { title: '{name} · Comic Universe プラグイン' },
  header: { plugin: 'プラグイン', getApp: 'アプリを入手', language: '言語' },
  hero: { badge: 'Comic Universe プラグイン', contentFrom: 'コンテンツ提供：{source}' },
  add: {
    title: 'アプリに追加',
    lead: 'Comic Universe がインストールされていれば、このボタンでアプリが開き、確認画面が表示されます。',
    button: 'Comic Universe に追加',
    nothingOpened: '何も開きませんか？先に{install}か、下のアドレスをアプリに貼り付けてください。',
    install: 'Comic Universe をインストールする',
    byHand: '手動で追加する',
    steps: [
      'Comic Universe でメニューを開き、「プラグイン」を選びます。',
      'アドレスを貼り付けて「追加」を押します。',
      'アプリにプラグインの内容が表示されます。確認してから追加します。'
    ],
    copy: 'コピー',
    copied: 'コピーしました'
  },
  builtIn: {
    title: 'アプリに組み込み済み',
    body: 'このプラグインは Comic Universe に含まれているため、追加する必要はありません。ログインすればすべての端末ですぐに使えます。',
    badge: '組み込み'
  },
  does: {
    title: 'できること',
    metadataTitle: 'タイトルと表紙',
    metadataBody: '{types}の検索、あらすじ、表紙。',
    contentTitle: '読める章',
    contentBody: '章の一覧とページを、アプリのリーダーで開きます。',
    languages: '言語',
    contentTypes: { comic: 'コミック', manga: 'マンガ' }
  },
  dev: {
    title: '開発者向け',
    lead: 'アプリは {api} 以下のこれらのエンドポイントを呼び出します。',
    reference: 'API リファレンス',
    endpoints: {
      metadata: 'このプラグインの情報',
      search: 'タイトルを検索',
      getList: '検索前に表示するタイトル',
      getDetails: 'タイトルのあらすじと表紙',
      getChapters: 'タイトルの章',
      getPages: '章のページ'
    }
  },
  footer: {
    tagline: 'Comic Universe 用のプラグインです。{source} とは提携していません。',
    website: 'Comic Universe',
    plugins: 'プラグイン',
    contentPolicy: 'コンテンツポリシー',
    source: 'ソースコード'
  },
  notFound: { title: 'ページが見つかりません', back: 'プラグインに戻る' }
}
