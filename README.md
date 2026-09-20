# Aether Pulse

Премиальный коммерческий лендинг SaaS: **AI-аналитика + оркестрация задач**.  
Стек: Next.js 14 (App Router, TypeScript), Tailwind CSS, Framer Motion, Lucide.

**Демо:** https://dreadwyn.github.io/aether-pulse/

## Быстрый старт

```bash
npm install
npm run dev
```

Открой http://localhost:3000

Сборка статики:

```bash
npm run build
```

Артефакт — папка `out/` (готова к любому static hosting).

## Что менять покупателю

Все тексты, цены, SEO и ссылки — в одном файле:

`src/data/siteConfig.ts`

Подробнее: [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md)

## Структура

```
src/app/                 — layout, страница, стили
src/components/layout/   — Header, Footer
src/components/sections/ — Hero … CTA
src/components/ui/       — UI-кит
src/data/siteConfig.ts   — контент продукта
```

## Лицензия

См. [LICENSE](LICENSE) — одна конечная сборка (сайт) на одну покупку. Перепродажа шаблона запрещена.

## Автор

NB.Dev · https://dreadwyn.github.io/Site/
