import{j as o}from"./iframe-C8yoE2kc.js";import{p as a}from"./data-LAofeNXi.js";import{P as s}from"./PlayerRoster-D7o6aUYE.js";const n={title:"Движок/Игрок/Состав/PlayerRoster v1",component:s,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница игрока движка (концепт) — «Состав». Стоит на странице игрока v1."}}},decorators:[t=>o.jsx("div",{className:"eng-surface",style:{padding:20,width:320},children:o.jsx(t,{})})]},e={name:"Про · Yatoro",render:()=>o.jsx(s,{p:a("pro")})},r={name:"Паблик · Rasmus_=",render:()=>o.jsx(s,{p:a("pub")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Про · Yatoro',
  render: () => <PlayerRoster p={player('pro')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Паблик · Rasmus_=',
  render: () => <PlayerRoster p={player('pub')} />
}`,...r.parameters?.docs?.source}}};const p=["Pro","Pub"],l=Object.freeze(Object.defineProperty({__proto__:null,Pro:e,Pub:r,__namedExportsOrder:p,default:n},Symbol.toStringTag,{value:"Module"}));export{l as _};
