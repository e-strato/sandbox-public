import{j as o}from"./iframe-C8yoE2kc.js";import{E as n}from"./EnginePredictions-BFtwObsD.js";const c={title:"Движок/Матч/Прогнозы/v10",component:n,args:{state:"live",stream:!0,start:2},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}},decorators:[t=>o.jsx("div",{style:{width:320},children:o.jsx(t,{})})],parameters:{docs:{description:{component:"Прогнозы движка v10 — лаба predictions-one v27 (дирижёр 20.11). Ответьте на оба — виджет сам перейдёт на «Мои ответы»; новый придёт через 15 с."}}}},r={name:"Live · один прогноз за раз"},e={name:"Пять в очереди",args:{start:5}},s={args:{status:"loading"}},a={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Live · один прогноз за раз'
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Пять в очереди',
  args: {
    start: 5
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...a.parameters?.docs?.source}}};const i=["Live","Много","Загрузка","Ошибка"],p=Object.freeze(Object.defineProperty({__proto__:null,Live:r,__namedExportsOrder:i,default:c,Загрузка:s,Много:e,Ошибка:a},Symbol.toStringTag,{value:"Module"}));export{p as _};
