import{j as a}from"./iframe-C8yoE2kc.js";import{t as i}from"./storyArgs-BF4EJ3hv.js";import{H as u}from"./HeroStats-CGI0PinF.js";const{tour:m,status:p,onRetry:d}=i,g={title:"Движок/Турнир/Статистика героев/HeroStats v4",component:u,parameters:{layout:"fullscreen",docs:{description:{component:"Движок v2 — процент первым и подсвечен, «Пикрейт», порядок: пикрейт, пики, баны, Radiant, Dire (созвон 20.11, 90-29). На общей таблице (сайт пока на старой — Сайт/Турнир) (Ядро/Таблица/Правила)."}}},decorators:[(c,n)=>a.jsx("div",{style:{padding:n.args.narrow?0:20},children:a.jsx("div",{style:{width:"100%",maxWidth:n.args.narrow?390:1016},children:a.jsx(c,{})})})],argTypes:{tour:m,status:p,onRetry:d,narrow:{control:"boolean",description:"Телефон"}}},r={name:"Universe Ep. 7",args:{tour:"ep7"}},e={name:"TI 2026",args:{tour:"ti"}},s={name:"TI 2026 · телефон",args:{tour:"ti",narrow:!0}},o={args:{tour:"ti",status:"loading"}},t={args:{tour:"ti",status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7',
  args: {
    tour: 'ep7'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026',
  args: {
    tour: 'ti'
  }
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · телефон',
  args: {
    tour: 'ti',
    narrow: true
  }
}`,...s.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'loading'
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    tour: 'ti',
    status: 'error'
  }
}`,...t.parameters?.docs?.source}}};const l=["Universe","TI","Телефон","Загрузка","Ошибка"],T=Object.freeze(Object.defineProperty({__proto__:null,TI:e,Universe:r,__namedExportsOrder:l,default:g,Загрузка:o,Ошибка:t,Телефон:s},Symbol.toStringTag,{value:"Module"}));export{T as _};
