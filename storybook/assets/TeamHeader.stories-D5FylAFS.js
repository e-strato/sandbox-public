import{j as a}from"./iframe-C8yoE2kc.js";import{t as s}from"./data-dho3xomJ.js";import{T as t}from"./TeamHeader-B4g7DzM5.js";const i={title:"Движок/Команда/Шапка/TeamHeader v1",component:t,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница команды движка (концепт) — «Шапка». Стоит на странице команды v1. Команды — TI 2026 из базы."}}},decorators:[o=>a.jsx("div",{className:"eng-surface",style:{padding:20,width:1440},children:a.jsx(o,{})})]},e={name:"Team Spirit · идёт матч",render:()=>a.jsx(t,{t:s("team-spirit")})},r={name:"Team Liquid",render:()=>a.jsx(t,{t:s("team-liquid")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Team Spirit · идёт матч',
  render: () => <TeamHeader t={team('team-spirit')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Team Liquid',
  render: () => <TeamHeader t={team('team-liquid')} />
}`,...r.parameters?.docs?.source}}};const m=["Spirit","Liquid"],p=Object.freeze(Object.defineProperty({__proto__:null,Liquid:r,Spirit:e,__namedExportsOrder:m,default:i},Symbol.toStringTag,{value:"Module"}));export{p as _};
