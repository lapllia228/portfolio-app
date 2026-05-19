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


