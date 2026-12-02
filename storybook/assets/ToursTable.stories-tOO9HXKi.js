import{j as a}from"./iframe-BuqdXFGr.js";import{t as m}from"./data-BlHCS3Yg.js";import{T as i}from"./ToursTable-D8Fk7SjG.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./index-Bzw9eapr.js";import"./ToursTable-eKqrl3Zv.js";import"./Button-C8h0oOqT.js";import"./Icon-BECIacMn.js";import"./Widget-B-BPWkMf.js";import"./TableFilter-DfiX36mN.js";import"./Segment-DhE1sfbV.js";import"./Popover-Cfvm2Fat.js";import"./index-R-4v4Hhn.js";import"./demo-9_m2PU-l.js";import"./Skeleton-Drc7yNSI.js";import"./WidgetStatus-CYGICLU0.js";import"./EmptyState-BBY94RLX.js";import"./Table-D2tK3fwi.js";/* empty css              */import"./Cell-DAH9qvVM.js";import"./EntityTag-EOjaHD-F.js";import"./Flag-CvRctnzP.js";import"./HeroIcon-Ol4BtIKh.js";import"./Position-DStoSSUc.js";import"./PlayerPhoto-Beaplpz5.js";import"./PosIcon-D76pmw8Y.js";import"./TeamLogo-xztU2-ki.js";import"./Tooltip-CwsYhy3J.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-D2q99W90.js";import"./Row--DeRgIm9.js";import"./TierTag-BTsEpkzH.js";const L={title:"Движок/Турниры/Таблица/ToursTable v2",component:i,parameters:{layout:"padded",docs:{description:{component:"Таблица турниров — даты, турнир тегом, стадия, участники, место, призовые; фильтр. На странице «Список турниров» — прошедшие (bare, без фильтра). Данные — снимок базы."}}},decorators:[s=>a.jsx("div",{style:{width:1376},children:a.jsx(s,{})})],args:{rows:m()},argTypes:{status:{control:"inline-radio",options:["ready","loading","error"]}}},r={name:"Все турниры · с фильтром"},o={name:"Прошедшие · как на странице",args:{rows:m().filter(s=>s.state==="done"),title:"Прошедшие турниры",filter:!1,bare:!0}},t={args:{status:"loading"}},e={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
