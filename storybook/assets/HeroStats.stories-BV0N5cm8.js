import{j as n}from"./iframe-C8yoE2kc.js";import{t as i}from"./storyArgs-BF4EJ3hv.js";import{H as c}from"./HeroStats-3eg07Kzj.js";import"./preload-helper-PPVm8Dsz.js";import"./WidgetStatus-BhpeZ3vU.js";import"./index-Bzw9eapr.js";import"./Button-Bex7tuFz.js";import"./Icon-OSeELqSD.js";import"./EmptyState-DJaFESow.js";import"./Skeleton-COi9246t.js";import"./HeroIcon-DRVoHGTj.js";import"./db-C0JPCiI4.js";import"./Position-DxmT__gs.js";import"./Widget-KioV8Ymp.js";import"./heroes-B2nRBXZG.js";import"./state-CEC3NBVu.js";const{tour:m,status:d,onRetry:u}=i,R={title:"Сайт/Турнир/Статистика героев/HeroStats v2",tags:["deprecated"],component:c,parameters:{layout:"fullscreen",docs:{description:{component:"⚠️ Устарело (дирижёр 17.11) → Ядро/Таблица/DataTable v4 (пример «Статистика героев»). Не использовать в новых страницах."}}},decorators:[p=>n.jsx("div",{style:{padding:20},children:n.jsx("div",{style:{width:1016},children:n.jsx(p,{})})})],argTypes:{tour:m,status:d,onRetry:u,sort:{control:"select",options:["n","p","pv","pwr","pt","r","rv","rwr","d","dv","dwr","b","bt","pb","pbt"],description:"Колонка сортировки при открытии: n — герой, p* — пики, r* — Radiant, d* — Dire, b* — баны, pb* — пик + бан (по умолчанию pb)"},dir:{control:"inline-radio",options:[-1,1],description:"Направление: −1 — по убыванию (по умолчанию), 1 — по возрастанию"}}},r={name:"Universe Ep. 7",args:{tour:"ep7"}},e={name:"TI 2026",args:{tour:"ti"}},s={name:"Сортировка: пики",args:{tour:"ep7",sort:"p"}},t={name:"Сортировка: герой А–Я",args:{tour:"ep7",sort:"n",dir:1}},o={args:{tour:"ti",status:"loading"}},a={args:{tour:"ti",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7',
  args: {
    tour: 'ep7'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026',
  args: {
    tour: 'ti'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка: пики',
  args: {
    tour: 'ep7',
    sort: 'p'
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Сортировка: герой А–Я',
  args: {
    tour: 'ep7',
    sort: 'n',
    dir: 1
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'loading'
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'error'
  }
}`,...a.parameters?.docs?.source}}};const D=["Universe","TI","ПоПикам","ПоИмени","Загрузка","Ошибка"];export{e as TI,r as Universe,D as __namedExportsOrder,R as default,o as Загрузка,a as Ошибка,t as ПоИмени,s as ПоПикам};
