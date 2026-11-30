import{j as c}from"./iframe-DlOTT7ss.js";import{a as i}from"./data-CM2THB-P.js";import{M as p,a as d}from"./MatchCard-Q9Yrtwl1.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BP7_22us.js";import"./db-C0JPCiI4.js";import"./Button-D6msvyv2.js";import"./Icon-BabHLFDd.js";import"./Skeleton-CgidvkaV.js";import"./Cell-ehiRE_kU.js";import"./EntityTag-upRNCu6Z.js";import"./Flag-CDaeo3Kx.js";import"./HeroIcon-aQMS4JMq.js";import"./Position-BRHVAZNN.js";import"./PlayerPhoto-DyEE2JGw.js";import"./PosIcon-CLQrzgFd.js";import"./TeamLogo-Cjvj3cIX.js";import"./Tooltip-CErrOUHa.js";import"./index-CI-K5e1B.js";import"./format-foynSphd.js";/* empty css             */const e=r=>i().find(r)??i()[0],z={title:"Движок/Расписание/Карточка матча/MatchCard v2",component:p,parameters:{layout:"padded"},decorators:[r=>c.jsx("div",{style:{width:1376},children:c.jsx(r,{})})]},s={args:{m:e(r=>r.state==="live")}},a={args:{m:e(r=>r.state==="soon")}},t={name:"Скоро · напомнить включено",args:{m:e(r=>r.state==="soon"),reminded:!0}},o={name:"Ждёт соперника",args:{m:e(r=>r.state==="tba")}},m={args:{m:e(r=>r.state==="done")}},n={render:()=>c.jsx(d,{})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'live')
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'soon')
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Скоро · напомнить включено',
  args: {
    m: first(m => m.state === 'soon'),
    reminded: true
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Ждёт соперника',
  args: {
    m: first(m => m.state === 'tba')
  }
}`,...o.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    m: first(m => m.state === 'done')
  }
}`,...m.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  render: () => <MatchCardSkeleton />
}`,...n.parameters?.docs?.source}}};const A=["Live","Скоро","Напоминание","Ждёт","Итог","Загрузка"];export{s as Live,A as __namedExportsOrder,z as default,o as Ждёт,n as Загрузка,m as Итог,t as Напоминание,a as Скоро};
