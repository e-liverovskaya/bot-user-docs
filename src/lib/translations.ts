export type Translations = Record<string, string> & { displayName: string }

const en: Translations = {
  displayName: 'English',
}

const ru: Translations = {
  displayName: 'Русский',

  'Ask AI(AI chat button)': 'Спросить ИИ',
  'Back to Home(404 page)': 'На главную',
  'Choose a language(language switcher)': 'Выберите язык',
  'Choose a language(language switcher)(aria-label)': 'Выберите язык',
  'Close Search(search dialog)(aria-label)': 'Закрыть поиск',
  'Close Sidebar(aria-label)': 'Закрыть боковую панель',
  'Close Sidebar(sidebar)(aria-label)': 'Закрыть боковую панель',
  'Collapse Sidebar(sidebar)(aria-label)': 'Свернуть боковую панель',
  'Copied Text(code block)(aria-label)': 'Скопировано',
  'Copy Anchor Link(heading anchor)(aria-label)': 'Скопировать ссылку на раздел',
  'Copy Markdown(page actions)': 'Скопировать Markdown',
  'Copy Text(code block)(aria-label)': 'Скопировать',
  'Dark(theme switcher)(aria-label)': 'Тёмная тема',
  'Edit on GitHub(edit page)': 'Редактировать на GitHub',
  'Hide Sidebar(sidebar)': 'Скрыть панель',
  'Last updated on(page footer)': 'Обновлено',
  'Layout Tab(layout tab trigger)': 'Раздел',
  'Light(theme switcher)(aria-label)': 'Светлая тема',
  'Next Page(pagination)': 'Следующая страница',
  'No Headings(table of contents)': 'Заголовков нет',
  'No results found(search dialog)': 'Ничего не найдено',
  'On this page(table of contents)': 'На этой странице',
  'Open Search(search trigger)(aria-label)': 'Открыть поиск',
  'Open Sidebar(sidebar)(aria-label)': 'Открыть боковую панель',
  'Open in ChatGPT(page actions)': 'Открыть в ChatGPT',
  'Open in Claude(page actions)': 'Открыть в Claude',
  'Open in Cursor(page actions)': 'Открыть в Cursor',
  'Open in GitHub(page actions)': 'Открыть на GitHub',
  'Open in Scira AI(page actions)': 'Открыть в Scira AI',
  'Open(page actions)': 'Открыть',
  'Page Not Found(404 page)': 'Страница не найдена',
  'Previous Page(pagination)': 'Предыдущая страница',
  'Read {url}, I want to ask questions about it.(page actions)':
    'Прочитай {url} — я хочу задать вопросы по этому материалу.',
  'Search(search dialog)': 'Поиск',
  'Search(search trigger)': 'Поиск',
  'Show Sidebar(sidebar)': 'Показать панель',
  'System(theme switcher)(aria-label)': 'Системная тема',
  'Table of Contents(inline table of contents)': 'Содержание',
  'The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.(404 page)':
    'Страница могла быть удалена, переименована или временно недоступна.',
  'Toggle Menu(mobile menu)(aria-label)': 'Меню',
  'Toggle Theme(theme switcher)(aria-label)': 'Сменить тему',
  'View as Markdown(page actions)': 'Открыть как Markdown',

  'Page navigation(aria-label)': 'Навигация по страницам',
  'Scroll to top(table of contents)': 'Наверх',
  'Switch to {language}(aria-label)': 'Переключить на {language}',
  'Toggle theme(aria-label)': 'Сменить тему',
}

export const TRANSLATIONS = { en, ru } as const
