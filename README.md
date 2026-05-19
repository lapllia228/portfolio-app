# Portfolio App

Angular 21 · TypeScript · SCSS · GitHub Pages

## Запуск

```bash
npm install
npm start   # → http://localhost:4200
```

**Демо PIN для входу як Автор: `2025`**  
(Кнопка Login у навбарі → введи PIN → з'являться кнопки Edit/Delete на картках та Add у галереї)

## Структура

```
src/app/
├── core/
│   ├── models/   project.model.ts
│   └── services/ storage, theme, auth, project
├── layout/       nav.component (navbar + login modal)
└── pages/
    ├── home/     герой, code-card, stats
    ├── projects/ галерея + картки + форма (CRUD)
    └── about/    стек, таймлайн, контакти
```

## Деплой на GitHub Pages

1. Завантаж на GitHub у репо з назвою `portfolio-app`
2. Settings → Pages → Source: `gh-pages` branch
3. Push в `main` — GitHub Actions задеплоїть автоматично

Або вручну: `npm run deploy`

> Якщо назва репо інша — зміни `--base-href` у `package.json` → `build:prod`
