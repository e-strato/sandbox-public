import{j as a}from"./iframe-DlOTT7ss.js";import{t as m}from"./data-DlSX121h.js";import{T as i}from"./ToursTable-BEmLFZq5.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./index-BP7_22us.js";import"./ToursTable-CMKGa1Ad.js";import"./Button-D6msvyv2.js";import"./Icon-BabHLFDd.js";import"./Widget-B5-IpBn-.js";import"./TableFilter-Bj-I8DuM.js";import"./Segment-Cblb2MmP.js";import"./Popover-DJWvDWo2.js";import"./index-CI-K5e1B.js";import"./demo-DreUkT19.js";import"./Skeleton-CgidvkaV.js";import"./WidgetStatus-BSDC_Xpk.js";import"./EmptyState-DMH-hs6d.js";import"./Table-rK-GttwS.js";/* empty css              */import"./Cell-ehiRE_kU.js";import"./EntityTag-upRNCu6Z.js";import"./Flag-CDaeo3Kx.js";import"./HeroIcon-aQMS4JMq.js";import"./Position-BRHVAZNN.js";import"./PlayerPhoto-DyEE2JGw.js";import"./PosIcon-CLQrzgFd.js";import"./TeamLogo-Cjvj3cIX.js";import"./Tooltip-CErrOUHa.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-DyW4qBVj.js";import"./Row-3Nt5Ntl4.js";import"./TierTag-ZcftEToL.js";const L={title:"Движок/Турниры/Таблица/ToursTable v2",component:i,parameters:{layout:"padded",docs:{description:{component:"Таблица турниров — даты, турнир тегом, стадия, участники, место, призовые; фильтр. На странице «Список турниров» — прошедшие (bare, без фильтра). Данные — снимок базы."}}},decorators:[s=>a.jsx("div",{style:{width:1376},children:a.jsx(s,{})})],args:{rows:m()},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}}},r={name:"Все турниры · с фильтром"},o={name:"Прошедшие · как на странице",args:{rows:m().filter(s=>s.state==="done"),title:"Прошедшие турниры",filter:!1,bare:!0}},t={args:{status:"loading"}},e={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Все турниры · с фильтром'
}`,...r.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Прошедшие · как на странице',
  args: {
    rows: tourRows().filter(t => t.state === 'done'),
    title: 'Прошедшие турниры',
    filter: false,
    bare: true
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...t.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...e.parameters?.docs?.source}}};const M=["ВсеТурниры","Прошедшие","Загрузка","Ошибка"];export{M as __namedExportsOrder,L as default,r as ВсеТурниры,t as Загрузка,e as Ошибка,o as Прошедшие};
