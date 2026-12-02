import{j as o}from"./iframe-BuqdXFGr.js";import{M as p}from"./MapDraft-C4oymiAR.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./TeamLogo-xztU2-ki.js";import"./HeroIcon-Ol4BtIKh.js";import"./Position-DStoSSUc.js";import"./RoleIcon-C9k8-uTO.js";import"./PosIcon-D76pmw8Y.js";import"./index-Bzw9eapr.js";import"./gold-DgFad3K0.js";import"./refs-jDo2IhOK.js";import"./draft-3n0CFRLM.js";const M={title:"Движок/Матч/Драфт/MapDraft v1",component:p,parameters:{layout:"fullscreen",docs:{description:{component:"Драфт карты движка v1 — лаба match-draft v9 «Стандартный драфт» (30.11). На странице встаёт на место графика (MapTab, проп Draft)."}}},decorators:[n=>o.jsx("div",{style:{width:1016,background:"var(--c-surface)"},children:o.jsx(n,{})})],argTypes:{state:{control:"inline-radio",options:["draft","pre"],description:"Драфт — идёт; «Пики готовы» — итог"},step:{control:{type:"number",min:-1,max:24},description:"Ход, на котором драфт стоит (−1 — до драфта, 24 — готов); пусто — идёт сам"}}},r={name:"Идёт сам",args:{state:"draft"}},a={name:"До драфта",args:{state:"draft",step:-1}},e={name:"Середина · ход 18",args:{state:"draft",step:17}},t={name:"Драфт готов",args:{state:"draft",step:24}},s={name:"Пики готовы",args:{state:"pre"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Идёт сам',
  args: {
    state: 'draft'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'До драфта',
  args: {
    state: 'draft',
    step: -1
  }
}`,...a.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Середина · ход 18',
  args: {
    state: 'draft',
    step: 17
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const b=["Идёт","ДоДрафта","Середина","Готов","ПикиГотовы"];export{b as __namedExportsOrder,M as default,t as Готов,a as ДоДрафта,r as Идёт,s as ПикиГотовы,e as Середина};
