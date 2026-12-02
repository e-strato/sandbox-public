import{j as e}from"./iframe-BuqdXFGr.js";import{S as i}from"./SidePanel-BkwVxrUt.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-BECIacMn.js";import"./index-Bzw9eapr.js";const h={title:"Движок/Общие/Сайдбар/SidePanel v1",component:i,parameters:{layout:"centered",docs:{description:{component:"Сайдбар v1 — оболочка: шапка, прокрутка внутри, кнопка на страницу. Ширина — как правая колонка страницы (360), высота — 640."}}},decorators:[s=>e.jsx("div",{style:{width:360,height:640,display:"flex"},children:e.jsx(s,{})})],argTypes:{title:{control:"text",description:"Название — крупно в шапке"},sub:{control:"text",description:"Подпись под названием (одна строка)"},onBack:{description:"Есть куда вернуться — кнопка «назад»"},onClose:{description:"× и Esc"},cta:{control:"object",description:"Кнопка внизу: { href, label }; без href — «… — пока нет»"},out:{control:"boolean",description:"Уезжает (закрытие)"}},args:{onClose:()=>{}}},o=()=>e.jsx(e.Fragment,{children:Array.from({length:6},(s,c)=>e.jsx("div",{style:{height:72,borderRadius:10,background:"color-mix(in srgb, var(--c-text) 6%, transparent)"}},c))}),r={args:{title:"Yatoro",sub:"Team Spirit · Radiant",cta:{href:"#",label:"Страница игрока"},children:e.jsx(o,{})}},a={name:"С «назад»",args:{title:"Phantom Lancer",sub:"Этот матч — Yatoro",onBack:()=>{},cta:{href:"#",label:"Страница героя"},children:e.jsx(o,{})}},t={name:"Страницы нет",args:{title:"PARIVISION",sub:"Dire · Map 2",cta:{label:"Страница команды"},children:e.jsx(o,{})}},n={name:"Без кнопки (день)",args:{title:"21 августа, сегодня",sub:"5 турниров",children:e.jsx(o,{})}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Yatoro',
    sub: 'Team Spirit · Radiant',
    cta: {
      href: '#',
      label: 'Страница игрока'
    },
    children: <Body />
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'С «назад»',
  args: {
    title: 'Phantom Lancer',
    sub: 'Этот матч — Yatoro',
    onBack: () => {},
    cta: {
      href: '#',
      label: 'Страница героя'
    },
    children: <Body />
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Страницы нет',
  args: {
    title: 'PARIVISION',
    sub: 'Dire · Map 2',
    cta: {
      label: 'Страница команды'
    },
    children: <Body />
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Без кнопки (день)',
  args: {
    title: '21 августа, сегодня',
    sub: '5 турниров',
    children: <Body />
  }
}`,...n.parameters?.docs?.source}}};const b=["Обычный","СНазад","БезСтраницы","БезКнопки"];export{b as __namedExportsOrder,h as default,n as БезКнопки,t as БезСтраницы,r as Обычный,a as СНазад};
