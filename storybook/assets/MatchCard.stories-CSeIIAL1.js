import{j as c}from"./iframe-C8yoE2kc.js";import{a as d}from"./data-DjsObWy1.js";import{M as i,a as p}from"./MatchCard-BQYuDTpE.js";const m=e=>d().find(e)??d()[0],u={title:"Движок/Расписание/Карточка матча/MatchCard v2",component:i,parameters:{layout:"padded"},decorators:[e=>c.jsx("div",{style:{width:1376},children:c.jsx(e,{})})]},r={args:{m:m(e=>e.state==="live")}},s={args:{m:m(e=>e.state==="soon")}},a={name:"Скоро · напомнить включено",args:{m:m(e=>e.state==="soon"),reminded:!0}},t={name:"Ждёт соперника",args:{m:m(e=>e.state==="tba")}},o={args:{m:m(e=>e.state==="done")}},n={render:()=>c.jsx(p,{})};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'live')
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'soon')
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Скоро · напомнить включено',
  args: {
    m: first(m => m.state === 'soon'),
    reminded: true
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Ждёт соперника',
  args: {
    m: first(m => m.state === 'tba')
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'done')
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <MatchCardSkeleton />
}`,...n.parameters?.docs?.source}}};const l=["Live","Скоро","Напоминание","Ждёт","Итог","Загрузка"],S=Object.freeze(Object.defineProperty({__proto__:null,Live:r,__namedExportsOrder:l,default:u,Ждёт:t,Загрузка:n,Итог:o,Напоминание:a,Скоро:s},Symbol.toStringTag,{value:"Module"}));export{S as _};
