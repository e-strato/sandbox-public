import{j as t}from"./iframe-C8yoE2kc.js";import{t as n}from"./data-BlHCS3Yg.js";import{T as c}from"./ToursTable-yhvLfsEs.js";const i={title:"Движок/Турниры/Таблица/ToursTable v2",component:c,parameters:{layout:"padded",docs:{description:{component:"Таблица турниров — даты, турнир тегом, стадия, участники, место, призовые; фильтр. На странице «Список турниров» — прошедшие (bare, без фильтра). Данные — снимок базы."}}},decorators:[a=>t.jsx("div",{style:{width:1376},children:t.jsx(a,{})})],args:{rows:n()},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}}},r={name:"Все турниры · с фильтром"},e={name:"Прошедшие · как на странице",args:{rows:n().filter(a=>a.state==="done"),title:"Прошедшие турниры",filter:!1,bare:!0}},s={args:{status:"loading"}},o={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Все турниры · с фильтром'
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Прошедшие · как на странице',
  args: {
    rows: tourRows().filter(t => t.state === 'done'),
    title: 'Прошедшие турниры',
    filter: false,
    bare: true
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...o.parameters?.docs?.source}}};const d=["ВсеТурниры","Прошедшие","Загрузка","Ошибка"],u=Object.freeze(Object.defineProperty({__proto__:null,__namedExportsOrder:d,default:i,ВсеТурниры:r,Загрузка:s,Ошибка:o,Прошедшие:e},Symbol.toStringTag,{value:"Module"}));export{u as _};
