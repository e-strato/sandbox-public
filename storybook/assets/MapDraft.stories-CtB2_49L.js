import{j as o}from"./iframe-C8yoE2kc.js";import{M as c}from"./MapDraft-DbGZA26X.js";const p={title:"Движок/Матч/Драфт/MapDraft v1",component:c,parameters:{layout:"fullscreen",docs:{description:{component:"Драфт карты движка v1 — лаба match-draft v9 «Стандартный драфт» (30.11). На странице встаёт на место графика (MapTab, проп Draft)."}}},decorators:[n=>o.jsx("div",{style:{width:1016,background:"var(--c-surface)"},children:o.jsx(n,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre"],description:"Драфт — идёт; «Пики готовы» — итог"},step:{control:{type:"number",min:-1,max:24},description:"Ход, на котором драфт стоит (−1 — до драфта, 24 — готов); пусто — идёт сам"}}},e={name:"Идёт сам",args:{state:"draft"}},r={name:"До драфта",args:{state:"draft",step:-1}},a={name:"Середина · ход 18",args:{state:"draft",step:17}},t={name:"Драфт готов",args:{state:"draft",step:24}},s={name:"Пики готовы",args:{state:"pre"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Идёт сам',
  args: {
    state: 'draft'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'До драфта',
  args: {
    state: 'draft',
    step: -1
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Середина · ход 18',
  args: {
    state: 'draft',
    step: 17
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Драфт готов',
  args: {
    state: 'draft',
    step: 24
  }
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...s.parameters?.docs?.source}}};const m=["Идёт","ДоДрафта","Середина","Готов","ПикиГотовы"],u=Object.freeze(Object.defineProperty({__proto__:null,__namedExportsOrder:m,default:p,Готов:t,ДоДрафта:r,Идёт:e,ПикиГотовы:s,Середина:a},Symbol.toStringTag,{value:"Module"}));export{u as _};
