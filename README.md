# Teacher Dashboard

Интерактивная веб-панель для мониторинга успеваемости учебной группы по курсу веб-разработки в колледже. Проект выполнен в формате учебного пет-проекта.

Приложение позволяет преподавателю отслеживать прогресс студентов, автоматически рассчитывать средний балл и вовремя замечать должников.

## Ссылки на документацию

* [Анализ целевой аудитории (ЦА)](./docs/audience-analysis.md)
* [Карта сайта](https://www.figma.com/design/t3DUiKid5Xk3miOhgKVYzP/dashboard-sitemap?node-id=0-1&t=25M7rAPdVH1nteb3-1)
* [Макет в Figma (Документация)](https://github.com/sx9ish/teacher-dashboard/blob/main/docs/layout-documentation.md)
* [Ссылка на макет в Figma](https://www.figma.com/design/7GncI4AHXUuCnfUbOSSZHu/Untitled?node-id=0-1&t=l4enSqEncEshXRlG-1)
* [Окна валидации](https://github.com/sx9ish/teacher-dashboard/blob/dev/docs/validation-modal.md)

## Основные функции

* Панель ключевых показателей (средний балл, процент сданных работ, количество должников).
* График сдачи лабораторных работ по темам курса.
* Таблица студентов с поиском, прогресс-баром и цветовой подсветкой зоны риска.

## Технологии

* HTML5, CSS3, JavaScript
* Библиотека Chart.js (для графиков)

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.