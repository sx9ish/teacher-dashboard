# Teacher Dashboard

Интерактивная веб-панель для мониторинга успеваемости учебной группы по курсу веб-разработки в колледже.

Приложение позволяет преподавателю отслеживать прогресс студентов, автоматически рассчитывать средний балл и вовремя замечать должников.

## Ссылки на документацию

* [Анализ целевой аудитории (ЦА)](./docs/audience-analysis.md)
* [Карта сайта (Figma)](https://www.figma.com/design/t3DUiKid5Xk3miOhgKVYzP/dashboard-sitemap?node-id=0-1&t=25M7rAPdVH1nteb3-1)
* [Макет в Figma (Документация)](https://github.com/sx9ish/teacher-dashboard/blob/main/docs/layout-documentation.md)
* [Окна валидации (Документация)](https://github.com/sx9ish/teacher-dashboard/blob/dev/docs/validation-modal.md)
* [Ссылка на Макет в Figma](https://www.figma.com/design/7GncI4AHXUuCnfUbOSSZHu/Untitled?node-id=0-1&t=l4enSqEncEshXRlG-1)
* [Презентация проекта](https://docs.google.com/presentation/d/1sDaaTqiSHNY2v-mqPByCtBfvTqN5hjzeO0JXd1KUQ7I/edit?slide=id.h6ae84087bb76559a_0_26#slide=id.h6ae84087bb76559a_0_26)

## Основные функции

* Панель ключевых показателей (средний балл, процент сданных работ, количество должников).
* Расписание занятий с указанием времени, предмета, группы и аудитории.
* Лента активности — последние события в учебной группе.
* Таблица студентов с поиском, прогресс-баром и цветовой подсветкой зоны риска.
* Журнал оценок с цветовой индикацией успеваемости по каждому студенту.

## Технологии

* **React** — библиотека для построения пользовательского интерфейса.
* **Vite** — быстрый сборщик проекта.
* **Tailwind CSS** — фреймворк для стилизации.
* **React Router** — маршрутизация между страницами.
* **Figma** — проектирование интерфейса.

## Структура проекта

```text
teacher-dashboard/
├── public/              # Статические файлы
├── src/
│   ├── assets/          # Ресурсы (фоны, иконки)
│   ├── App.jsx          # Главный компонент приложения
│   ├── main.jsx         # Точка входа
│   └── index.css        # Глобальные стили
├── package.json         # Зависимости проекта
└── tailwind.config.js   # Конфигурация Tailwind
