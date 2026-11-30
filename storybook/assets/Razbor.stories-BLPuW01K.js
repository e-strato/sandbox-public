import{j as i}from"./iframe-DlOTT7ss.js";import{R as o,c as n}from"./Razbor-CA9QpJBw.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./Icon-BabHLFDd.js";import"./HeroIcon-aQMS4JMq.js";import"./Position-BRHVAZNN.js";import"./TeamLogo-Cjvj3cIX.js";import"./EntityTag-upRNCu6Z.js";import"./gold-CRSqAFv6.js";import"./index-BP7_22us.js";import"./clock-CJJq4uc9.js";import"./teams-CSK0Vlu4.js";import"./format-foynSphd.js";import"./SidePanel-F4aWh6j8.js";const R={title:"Движок/Матч/Карта/Разбор/Razbor v1",parameters:{layout:"centered"},argTypes:{state:{control:"select",options:["live","post"],description:"Состояние матча"},map:{control:"number",description:"Карта во вкладке; null — текущая"},pick:{control:"object",description:"Что открыто: [{ kind, id }] — последнее на экране"}},render:a=>i.jsx("div",{style:{width:360,height:760,display:"flex"},children:i.jsx(o,{state:a.state,map:a.map,initial:a.pick,children:i.jsx(n,{})})})},r={args:{state:"live",map:2,pick:[{kind:"player",id:321580662}]}},e={args:{state:"live",map:2,pick:[{kind:"team",id:9572001}]}},t={args:{state:"live",map:2,pick:[{kind:"player",id:321580662},{kind:"hero",id:"phantom_lancer"}]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'player',
      id: 321580662
    }]
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    map: 2,
    pick: [{
      kind: 'team',
      id: 9572001
    }]
  }
}`,...e.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const f=["Игрок","Команда","Герой"];export{f as __namedExportsOrder,R as default,t as Герой,r as Игрок,e as Команда};
