import{j as n}from"./iframe-C8yoE2kc.js";import{R as s,a as i}from"./Razbor-CzKRTe2M.js";const o={title:"Движок/Матч/Карта/Разбор/Razbor v1",parameters:{layout:"centered"},argTypes:{state:{control:"select",options:["live","post"],description:"Состояние матча"},map:{control:"number",description:"Карта во вкладке; null — текущая"},pick:{control:"object",description:"Что открыто: [{ kind, id }] — последнее на экране"}},render:t=>n.jsx("div",{style:{width:360,height:760,display:"flex"},children:n.jsx(s,{state:t.state,map:t.map,initial:t.pick,children:n.jsx(i,{})})})},e={args:{state:"live",map:2,pick:[{kind:"player",id:321580662}]}},r={args:{state:"live",map:2,pick:[{kind:"team",id:9572001}]}},a={args:{state:"live",map:2,pick:[{kind:"player",id:321580662},{kind:"hero",id:"phantom_lancer"}]}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'player',
      id: 321580662
    }]
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'team',
      id: 9572001
    }]
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'player',
      id: 321580662
    }, {
      kind: 'hero',
      id: 'phantom_lancer'
    }]
  }
}`,...a.parameters?.docs?.source}}};const p=["Игрок","Команда","Герой"],l=Object.freeze(Object.defineProperty({__proto__:null,__namedExportsOrder:p,default:o,Герой:a,Игрок:e,Команда:r},Symbol.toStringTag,{value:"Module"}));export{l as _};
