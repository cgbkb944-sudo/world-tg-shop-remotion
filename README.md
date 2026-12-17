# WORLD TG SHOP | Remotion Story Ad

Вертикальный рекламный ролик, 1080x1920, 30 fps, 58 секунд.

## Как получить MP4 с телефона

1. Открой вкладку **Actions** этого репозитория.
2. Выбери workflow **Render WORLD TG SHOP video**.
3. Нажми **Run workflow** и подтверди запуск.
4. Дождись зелёной отметки завершения.
5. Открой завершённый запуск, прокрути вниз до **Artifacts** и скачай `worldtgshop-story-mp4`.
6. Распакуй ZIP. Внутри будет `worldtgshop-story.mp4`.

GitHub Actions устанавливает зависимости и рендерит ролик автоматически. На телефоне ничего устанавливать не нужно.

## Локальный запуск

```bash
npm install
npm run studio
npm run render
```

Композиция: `WorldTGShopStory`.


Video rendering is triggered automatically when the main branch is updated.
