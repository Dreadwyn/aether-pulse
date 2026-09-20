# Кастомизация Aether Pulse

## 1. Тексты и цены
Открой `src/data/siteConfig.ts` — там бренд, SEO, hero, фичи, тарифы, отзывы, FAQ, CTA и футер.

## 2. Ссылки
Блок `links` в том же файле. Для продакшена замени `#cta` на реальные URL регистрации / демо.

## 3. Цвета и шрифты
- Глобальные стили: `src/app/globals.css`
- Tailwind: `tailwind.config.ts`
- Шрифты подключаются в `src/app/layout.tsx`

## 4. Секции
Компоненты в `src/components/sections/`. Порядок — в `src/app/page.tsx`.

## 5. Сборка
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # статическая папка out/
```

Для деплоя на GitHub Pages:
```bash
npm run build:pages
```
Залей содержимое `out/` на ветку `gh-pages`.

## 6. Свой домен
Убери basePath (не задавай `NEXT_PUBLIC_BASE_PATH`) и выставь `seo.url` в `siteConfig.ts`.
