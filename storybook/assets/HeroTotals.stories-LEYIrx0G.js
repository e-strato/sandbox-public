import{j as t}from"./iframe-C8yoE2kc.js";import{h as a}from"./data-DmV-zXFg.js";import{H as o}from"./HeroTotals-VAW7ixky.js";const n={title:"Движок/Герой/На турнире/HeroTotals v1",component:o,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница героя движка (концепт) — «На турнире». Стоит на странице героя v1. Герои — TI 2026 из базы."}}},decorators:[s=>t.jsx("div",{className:"eng-surface hp",style:{padding:20,width:320},children:t.jsx(s,{})})]},r={name:"Earth Spirit",render:()=>t.jsx(o,{h:a("earth_spirit")})},e={name:"Treant Protector · банят чаще всех",render:()=>t.jsx(o,{h:a("treant")})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Earth Spirit',
  render: () => <HeroTotals h={hero('earth_spirit')} />
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Treant Protector · банят чаще всех',
  render: () => <HeroTotals h={hero('treant')} />
}`,...e.parameters?.docs?.source}}};const c=["EarthSpirit","Treant"],d=Object.freeze(Object.defineProperty({__proto__:null,EarthSpirit:r,Treant:e,__namedExportsOrder:c,default:n},Symbol.toStringTag,{value:"Module"}));export{d as _};
