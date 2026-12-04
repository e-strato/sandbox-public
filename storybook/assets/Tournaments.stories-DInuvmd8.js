import{j as n}from"./iframe-C8yoE2kc.js";import{s as m}from"./WidgetStatus-BhpeZ3vU.js";import{T as c}from"./Tournaments-w2hztEVa.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./Button-Bex7tuFz.js";import"./Icon-OSeELqSD.js";import"./EmptyState-DJaFESow.js";import"./Skeleton-COi9246t.js";import"./Widget-KioV8Ymp.js";import"./TeamLogo-L4j4y3Zv.js";import"./Avatar-BQVUWaC5.js";import"./db-C0JPCiI4.js";import"./format-foynSphd.js";const w={title:"Сайт/Новости/Турниры/Tournaments v2",component:c,decorators:[p=>n.jsx("div",{style:{width:340,background:"var(--w-page)"},children:n.jsx(p,{})})],argTypes:{fluid:{description:"Растянуть на ширину колонки (по умолчанию да; нет — 320, как карточка виджета)"},open:{description:"Открыть сразу турнир по id базы (ti-2026); нет — список"},onArchive:{description:"Нажали «Архив ›» (в лабе ничего не делает)"},className:{description:"Доп. класс корня"},...m},parameters:{docs:{description:{component:"Колонка 340 на чёрном фоне страницы — как правая колонка новостей"}}}},s={},e={name:"Турнир открыт",args:{open:"ti-2026"}},a={name:"Турнир скоро",args:{open:"blast-slam-9"}},r={name:"Нет данных",args:{open:"epl-masters-3"}},o={args:{status:"loading"}},t={args:{status:"error"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Турнир открыт',
  args: {
    open: 'ti-2026'
  }
}`,...e.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Турнир скоро',
  args: {
    open: 'blast-slam-9'
  }
}`,...a.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    open: 'epl-masters-3'
  }
}`,...r.parameters?.docs?.source},description:{story:"В базе нет таблицы / сетки — «Нет данных» (в лабе пустая карточка)",...r.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...t.parameters?.docs?.source}}};const A=["Обычный","ТурнирОткрыт","Скоро","НетДанных","Загрузка","Ошибка"];export{A as __namedExportsOrder,w as default,o as Загрузка,r as НетДанных,s as Обычный,t as Ошибка,a as Скоро,e as ТурнирОткрыт};
