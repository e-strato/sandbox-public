import{j as o}from"./iframe-C8yoE2kc.js";import{p as t}from"./data-LAofeNXi.js";import{P as a}from"./PlayerActivity-DhqDhsHx.js";const n={title:"Движок/Игрок/Активность/PlayerActivity v1",component:a,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница игрока движка (концепт) — «Активность». Стоит на странице игрока v1."}}},decorators:[s=>o.jsx("div",{className:"eng-surface",style:{padding:20,width:320},children:o.jsx(s,{})})]},e={name:"Про · Yatoro",render:()=>o.jsx(a,{p:t("pro")})},r={name:"Паблик · Rasmus_=",render:()=>o.jsx(a,{p:t("pub")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Про · Yatoro',
  render: () => <PlayerActivity p={player('pro')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Паблик · Rasmus_=',
  render: () => <PlayerActivity p={player('pub')} />
}`,...r.parameters?.docs?.source}}};const c=["Pro","Pub"],d=Object.freeze(Object.defineProperty({__proto__:null,Pro:e,Pub:r,__namedExportsOrder:c,default:n},Symbol.toStringTag,{value:"Module"}));export{d as _};
