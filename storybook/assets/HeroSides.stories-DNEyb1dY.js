import{j as t}from"./iframe-C8yoE2kc.js";import{h as a}from"./data-DmV-zXFg.js";import{H as o}from"./HeroSides-CAc3E6MN.js";const n={title:"Движок/Герой/Стороны/HeroSides v1",component:o,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница героя движка (концепт) — «Стороны». Стоит на странице героя v1. Герои — TI 2026 из базы."}}},decorators:[s=>t.jsx("div",{className:"eng-surface hp",style:{padding:20,width:320},children:t.jsx(s,{})})]},e={name:"Earth Spirit",render:()=>t.jsx(o,{h:a("earth_spirit")})},r={name:"Treant Protector · банят чаще всех",render:()=>t.jsx(o,{h:a("treant")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Earth Spirit',
  render: () => <HeroSides h={hero('earth_spirit')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Treant Protector · банят чаще всех',
  render: () => <HeroSides h={hero('treant')} />
}`,...r.parameters?.docs?.source}}};const i=["EarthSpirit","Treant"],m=Object.freeze(Object.defineProperty({__proto__:null,EarthSpirit:e,Treant:r,__namedExportsOrder:i,default:n},Symbol.toStringTag,{value:"Module"}));export{m as _};
