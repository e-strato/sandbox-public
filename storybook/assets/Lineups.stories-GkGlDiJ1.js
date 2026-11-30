import{j as n}from"./iframe-DlOTT7ss.js";import{s as c}from"./storyArgs-DRdiFJgq.js";import{L as m}from"./Lineups-p9nEcWFp.js";import"./preload-helper-PPVm8Dsz.js";import"./TeamLogo-Cjvj3cIX.js";import"./db-C0JPCiI4.js";import"./PlayerPhoto-DyEE2JGw.js";import"./heroImg-BLVE_N0p.js";import"./stats-CwD8J-3w.js";import"./format-foynSphd.js";import"./gold-CRSqAFv6.js";import"./index-BP7_22us.js";import"./refs-jDo2IhOK.js";const h={title:"Сайт/Матч/Статистика/Составы/Lineups v1",component:m,parameters:{layout:"fullscreen",docs:{description:{component:"«Составы» — во всех состояниях: до матча, идёт, после — свои команды"}}},argTypes:{state:c(),data:{control:!1,description:"Данные блока; нет — по состоянию (statsLineups)"}},decorators:[p=>n.jsx("div",{style:{width:1040,background:"var(--w-bg)"},children:n.jsx(p,{})})]},r={name:"До матча",args:{state:"pre0"}},e={args:{state:"draft"}},s={name:"Пики готовы",args:{state:"pre"}},a={name:"Первые 12′",args:{state:"live12"}},t={args:{state:"live"}},o={args:{state:"post"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...o.parameters?.docs?.source}}};const w=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После"];export{t as Live,w as __namedExportsOrder,h as default,r as ДоМатча,e as Драфт,a as Первые12,s as ПикиГотовы,o as После};
