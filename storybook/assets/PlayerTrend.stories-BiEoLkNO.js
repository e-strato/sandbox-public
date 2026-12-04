import{j as o}from"./iframe-C8yoE2kc.js";import{p as s}from"./data-LAofeNXi.js";import{P as a}from"./PlayerTrend-BEtniVoX.js";const n={title:"Движок/Игрок/Динамика/PlayerTrend v2",component:a,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Страница игрока движка (концепт) — «Динамика» v2: колонки снизу вверх — высота как сыграл, цвет исход; навёл — карточка карты с «Открыть матч» (лаба player-trend v11). Стоит на странице игрока v1."}}},decorators:[t=>o.jsx("div",{className:"eng-surface",style:{padding:20,width:1016},children:o.jsx(t,{})})]},e={name:"Про · Yatoro",render:()=>o.jsx(a,{p:s("pro")})},r={name:"Паблик · Rasmus_=",render:()=>o.jsx(a,{p:s("pub")})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Про · Yatoro',
  render: () => <PlayerTrend p={player('pro')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Паблик · Rasmus_=',
  render: () => <PlayerTrend p={player('pub')} />
}`,...r.parameters?.docs?.source}}};const p=["Pro","Pub"],l=Object.freeze(Object.defineProperty({__proto__:null,Pro:e,Pub:r,__namedExportsOrder:p,default:n},Symbol.toStringTag,{value:"Module"}));export{l as _};
