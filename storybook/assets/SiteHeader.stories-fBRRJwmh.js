import{S as t}from"./SiteHeader-CrGpDVrf.js";import"./iframe-DlOTT7ss.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-CkxsTZec.js";import"./Button-D6msvyv2.js";import"./Icon-BabHLFDd.js";import"./SearchField-DvAj28z7.js";import"./index-BP7_22us.js";import"./db-C0JPCiI4.js";import"./data-B5aUfp6p.js";/* empty css                   */const v={title:"Движок/Общие/Шапка сайта/SiteHeader v1",component:t,parameters:{layout:"fullscreen",docs:{description:{component:"Шапка движка — лого, «Матчи · Турниры», поиск, профиль (у гостя — «Войти»). Стоит на всех страницах движка."}}},args:{active:"matches",viewer:"in"},argTypes:{active:{control:"inline-radio",options:["matches","tournaments"]},viewer:{control:"inline-radio",options:["in","guest"]}}},e={name:"Матчи · вошёл"},r={name:"Турниры",args:{active:"tournaments"}},o={args:{viewer:"guest"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Матчи · вошёл'
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Турниры',
  args: {
    active: 'tournaments'
  }
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    viewer: 'guest'
  }
}`,...o.parameters?.docs?.source}}};const S=["Матчи","Турниры","Гость"];export{S as __namedExportsOrder,v as default,o as Гость,e as Матчи,r as Турниры};
