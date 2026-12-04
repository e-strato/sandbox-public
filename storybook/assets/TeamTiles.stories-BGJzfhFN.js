import{j as t}from"./iframe-C8yoE2kc.js";import{t as s}from"./data-dho3xomJ.js";import{T as a}from"./TeamTiles-dyf111Nq.js";const o={title:"Движок/Команда/Плитки/TeamTiles v1",component:a,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница команды движка (концепт) — «Плитки». Стоит на странице команды v1. Команды — TI 2026 из базы."}}},decorators:[i=>t.jsx("div",{className:"eng-surface",style:{padding:20,width:1040},children:t.jsx(i,{})})]},e={name:"Team Spirit · идёт матч",render:()=>t.jsx(a,{t:s("team-spirit")})},r={name:"Team Liquid",render:()=>t.jsx(a,{t:s("team-liquid")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Team Spirit · идёт матч',
  render: () => <TeamTiles t={team('team-spirit')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Team Liquid',
  render: () => <TeamTiles t={team('team-liquid')} />
}`,...r.parameters?.docs?.source}}};const m=["Spirit","Liquid"],p=Object.freeze(Object.defineProperty({__proto__:null,Liquid:r,Spirit:e,__namedExportsOrder:m,default:o},Symbol.toStringTag,{value:"Module"}));export{p as _};
