import{j as i}from"./iframe-BuqdXFGr.js";import{R as o,c as n}from"./Razbor-BQh0Ao1M.js";import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./Icon-BECIacMn.js";import"./HeroIcon-Ol4BtIKh.js";import"./Position-DStoSSUc.js";import"./TeamLogo-xztU2-ki.js";import"./EntityTag-EOjaHD-F.js";import"./gold-DgFad3K0.js";import"./index-Bzw9eapr.js";import"./clock-Dc4XjKUt.js";import"./teams-G1L-NJU2.js";import"./format-foynSphd.js";import"./SidePanel-BkwVxrUt.js";const R={title:"Движок/Матч/Карта/Разбор/Razbor v1",parameters:{layout:"centered"},argTypes:{state:{control:"select",options:["live","post"],description:"Состояние матча"},map:{control:"number",description:"Карта во вкладке; null — текущая"},pick:{control:"object",description:"Что открыто: [{ kind, id }] — последнее на экране"}},render:a=>i.jsx("div",{style:{width:360,height:760,display:"flex"},children:i.jsx(o,{state:a.state,map:a.map,initial:a.pick,children:i.jsx(n,{})})})},r={args:{state:"live",map:2,pick:[{kind:"player",id:321580662}]}},e={args:{state:"live",map:2,pick:[{kind:"team",id:9572001}]}},t={args:{state:"live",map:2,pick:[{kind:"player",id:321580662},{kind:"hero",id:"phantom_lancer"}]}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
