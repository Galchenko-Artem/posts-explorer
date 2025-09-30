# posts-explorer

Стек: Next.js (pages), TypeScript, Axios, React Query, Tailwind.

## Запуск
npm i
npm run dev
# http://localhost:3000

## Прод
npm run build
npm start

## Архитектура
- src/lib/axios.ts — axios-инстанс (JSONPlaceholder).
- React Query провайдер в _app.tsx; ключи и staleTime в queryClient.ts.
- / — список постов (useQuery).
- /posts/[id] — SSR: getServerSideProps префетчит пост, dehydrate.
- /search — локальный поиск по title, фильтрация массива.

## Тесты
npm test

### Подходы и архитектура
- Роутер: Next.js pages, детали поста через SSR (`getServerSideProps`) с предзагрузкой в React Query и гидратацией.
- Данные: Axios-инстанс (`/lib/axios.ts`), кэширование React Query (ключи `posts`, `post(id)`, `staleTime=60s`).
- Главная: список постов с превью body (100 символов), переход на детали.
- Детали: SSR + клиентская валидация кэша.
- Поиск: локальная фильтрация массива по `title` (без дополнительных запросов).
- Стили: Tailwind v4 через `@tailwindcss/postcss`.
- Тесты: Jest + React Testing Library (пример на компонент, можно расширять MSW).

