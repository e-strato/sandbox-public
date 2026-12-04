import{j as t}from"./iframe-C8yoE2kc.js";import{M as e}from"./gold-DgFad3K0.js";import{E as n}from"./EventLog-DmcnZ05B.js";const m={title:"Движок/Матч/Карта/Лог событий/EventLog v4",component:n,parameters:{layout:"padded",docs:{description:{component:"Лог событий карты слева от графика — время, значок, что случилось; наведение — момент на графике. Как на странице матча движка (Live, 1440)."}}},decorators:[s=>t.jsx("div",{style:{width:340,height:520,background:"var(--w-bg)"},children:t.jsx(s,{})})],args:{map:e.live.map,now:e.live.t,moment:null}},o={name:"Live · 33′"},r={name:"Первые 12′",args:{map:e.live12.map,now:e.live12.t}},a={name:"После карты",args:{map:e.post.map,now:e.post.t}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Live · 33′'
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    map: MAP_OF_STATE.live12.map,
    now: MAP_OF_STATE.live12.t
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'После карты',
  args: {
    map: MAP_OF_STATE.post.map,
    now: MAP_OF_STATE.post.t
  }
}`,...a.parameters?.docs?.source}}};const p=["Live","Первые12","После"],l=Object.freeze(Object.defineProperty({__proto__:null,Live:o,__namedExportsOrder:p,default:m,Первые12:r,После:a},Symbol.toStringTag,{value:"Module"}));export{l as _};
