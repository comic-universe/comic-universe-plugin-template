import type { Dictionary } from './en'

export const ru: Dictionary = {
  meta: { title: '{name} · плагин Comic Universe' },
  header: { plugin: 'Плагин', getApp: 'Скачать приложение', language: 'Язык' },
  hero: { badge: 'Плагин Comic Universe', contentFrom: 'Контент с {source}' },
  add: {
    title: 'Добавьте в приложение',
    lead: 'Если Comic Universe установлено, эта кнопка откроет его и попросит подтвердить.',
    button: 'Добавить в Comic Universe',
    nothingOpened: 'Ничего не открылось? Сначала {install} или вставьте адрес ниже в приложении.',
    install: 'установите Comic Universe',
    byHand: 'Или добавьте вручную',
    steps: [
      'В Comic Universe откройте меню и выберите «Плагины».',
      'Вставьте адрес и нажмите «Добавить».',
      'Приложение покажет, что это за плагин. Проверьте и добавьте его.'
    ],
    copy: 'Копировать',
    copied: 'Скопировано'
  },
  builtIn: {
    title: 'Уже в приложении',
    body: 'Этот плагин входит в Comic Universe, добавлять ничего не нужно. Он работает сразу после входа, на всех устройствах.',
    badge: 'Встроен'
  },
  does: {
    title: 'Что он делает',
    metadataTitle: 'Названия и обложки',
    metadataBody: 'Поиск, описания и обложки: {types}.',
    contentTitle: 'Главы для чтения',
    contentBody: 'Списки глав и страницы, которые открываются в читалке приложения.',
    languages: 'Языки',
    contentTypes: { comic: 'комиксы', manga: 'манга' }
  },
  dev: {
    title: 'Для разработчиков',
    lead: 'Приложение обращается к этим адресам в {api}.',
    reference: 'Справочник API',
    endpoints: {
      metadata: 'Что это за плагин',
      search: 'Поиск тайтлов',
      getList: 'Тайтлы до начала поиска',
      getDetails: 'Описание и обложка тайтла',
      getChapters: 'Главы тайтла',
      getPages: 'Страницы главы'
    }
  },
  footer: {
    tagline: 'Плагин для Comic Universe. Не связан с {source}.',
    website: 'Comic Universe',
    plugins: 'Плагины',
    contentPolicy: 'Правила контента',
    source: 'Исходный код'
  },
  notFound: { title: 'Страница не найдена', back: 'Вернуться к плагину' }
}
