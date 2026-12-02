import{j as a}from"./iframe-BuqdXFGr.js";import{t as m}from"./storyArgs-B3QtPRWS.js";import{B as n}from"./Bracket-C5pqlk8Q.js";import{D as i}from"./cases-demo-BuTDRWXa.js";import"./preload-helper-PPVm8Dsz.js";import"./WidgetStatus-CYGICLU0.js";import"./index-Bzw9eapr.js";import"./Button-C8h0oOqT.js";import"./Icon-BECIacMn.js";import"./EmptyState-BBY94RLX.js";import"./Skeleton-Drc7yNSI.js";import"./Widget-B-BPWkMf.js";import"./format-foynSphd.js";import"./db-C0JPCiI4.js";import"./state-CEC3NBVu.js";import"./tour-D2y84aCP.js";import"./TableTools-BAFuO0Lh.js";import"./Popover-Cfvm2Fat.js";import"./index-R-4v4Hhn.js";import"./EntityTag-EOjaHD-F.js";const{tour:p}=m,A={title:"Движок/Турнир/Сетка плей-офф/Bracket v5",component:n,parameters:{layout:"fullscreen",docs:{description:{component:"Сетка плей-офф v2 — буквы матчей и «откуда упала» (лаба bracket v9, дирижёр 18.11). Double elimination на 8 команд, из единой базы (голосовое 16.11, 26-12). Universe Ep. 7 — сыгран целиком, TI 2026 — идёт: полуфинал ВС в эфире, дальше пар ещё нет."}}},decorators:[s=>a.jsx("div",{style:{padding:20},children:a.jsx("div",{style:{width:"100%",maxWidth:1016},children:a.jsx(s,{})})})],argTypes:{tour:p}},r={name:"TI 2026 · идёт",args:{tour:"ti"}},e={name:"Карточка — ссылка на матч",args:{tour:"ti",matchHref:s=>"#match-"+s.letter}},t={name:"TI 2026 · команда снялась (тех. победа)",args:{tour:"ti",cases:i.tiPlayoffOut}},o={name:"Universe Ep. 7 · сыгран",args:{tour:"ep7"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · идёт',
  args: {
    tour: 'ti'
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Карточка — ссылка на матч',
  args: {
    tour: 'ti',
    matchHref: m => '#match-' + m.letter
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · команда снялась (тех. победа)',
  args: {
    tour: 'ti',
    cases: DEMO_CASES.tiPlayoffOut
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · сыгран',
  args: {
    tour: 'ep7'
  }
}`,...o.parameters?.docs?.source}}};const B=["TI","Ссылки","Снялась","Universe"];export{r as TI,o as Universe,B as __namedExportsOrder,A as default,t as Снялась,e as Ссылки};
