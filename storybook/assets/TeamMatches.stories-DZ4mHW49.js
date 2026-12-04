import{j as r}from"./iframe-C8yoE2kc.js";import{t as s}from"./data-dho3xomJ.js";import{T as a}from"./TeamMatches-3jtT5xze.js";const i={title:"Движок/Команда/Последние матчи/TeamMatches v1",component:a,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница команды движка (концепт) — «Последние матчи». Стоит на странице команды v1. Команды — TI 2026 из базы."}}},decorators:[o=>r.jsx("div",{className:"eng-surface",style:{padding:20,width:320},children:r.jsx(o,{})})]},e={name:"Team Spirit · идёт матч",render:()=>r.jsx(a,{t:s("team-spirit")})},t={name:"Team Liquid",render:()=>r.jsx(a,{t:s("team-liquid")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Team Spirit · идёт матч',
  render: () => <TeamMatches t={team('team-spirit')} />
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Team Liquid',
  render: () => <TeamMatches t={team('team-liquid')} />
}`,...t.parameters?.docs?.source}}};const m=["Spirit","Liquid"],p=Object.freeze(Object.defineProperty({__proto__:null,Liquid:t,Spirit:e,__namedExportsOrder:m,default:i},Symbol.toStringTag,{value:"Module"}));export{p as _};
