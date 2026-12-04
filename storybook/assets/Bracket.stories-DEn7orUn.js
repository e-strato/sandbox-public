import{j as o}from"./iframe-C8yoE2kc.js";import{t as n}from"./storyArgs-BF4EJ3hv.js";import{B as c}from"./Bracket-OjNaGQ3X.js";import{D as m}from"./cases-demo-BuTDRWXa.js";const{tour:i}=n,p={title:"Движок/Турнир/Сетка плей-офф/Bracket v5",component:c,parameters:{layout:"fullscreen",docs:{description:{component:"Сетка плей-офф v2 — буквы матчей и «откуда упала» (лаба bracket v9, дирижёр 18.11). Double elimination на 8 команд, из единой базы (голосовое 16.11, 26-12). Universe Ep. 7 — сыгран целиком, TI 2026 — идёт: полуфинал ВС в эфире, дальше пар ещё нет."}}},decorators:[s=>o.jsx("div",{style:{padding:20},children:o.jsx("div",{style:{width:"100%",maxWidth:1016},children:o.jsx(s,{})})})],argTypes:{tour:i}},e={name:"TI 2026 · идёт",args:{tour:"ti"}},r={name:"Карточка — ссылка на матч",args:{tour:"ti",matchHref:s=>"#match-"+s.letter}},t={name:"TI 2026 · команда снялась (тех. победа)",args:{tour:"ti",cases:m.tiPlayoffOut}},a={name:"Universe Ep. 7 · сыгран",args:{tour:"ep7"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · идёт',
  args: {
    tour: 'ti'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Карточка — ссылка на матч',
  args: {
    tour: 'ti',
    matchHref: m => '#match-' + m.letter
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · команда снялась (тех. победа)',
  args: {
    tour: 'ti',
    cases: DEMO_CASES.tiPlayoffOut
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · сыгран',
  args: {
    tour: 'ep7'
  }
}`,...a.parameters?.docs?.source}}};const u=["TI","Ссылки","Снялась","Universe"],_=Object.freeze(Object.defineProperty({__proto__:null,TI:e,Universe:a,__namedExportsOrder:u,default:p,Снялась:t,Ссылки:r},Symbol.toStringTag,{value:"Module"}));export{_};
