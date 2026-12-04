import{j as f,r as x}from"./iframe-C8yoE2kc.js";import{c as y,s as j}from"./storyArgs-Dip-X86f.js";import{s as E}from"./WidgetStatus-BhpeZ3vU.js";import{S as b}from"./series-DgtK2VOb.js";import{H as h}from"./Header-DIDQF8e9.js";function T(e){const[_,L]=x.useState(e.value??b[e.state].cur);return f.jsx(h,{...e,value:_,onChange:L},e.state+(e.case??""))}const A={title:"Движок/Матч/Шапка матча/Header v4",component:T,argTypes:{state:j(),case:y,value:{control:{type:"number",min:0,max:3},description:"Открытая вкладка: 0 — «Статистика», 1…N — карта. Нет — как в лабе при входе"},onChange:{description:"Выбрали вкладку"},onShare:{description:"Нажали «Поделиться»"},...E},decorators:[e=>f.jsx("div",{style:{width:1040},children:f.jsx(e,{})})]},a={name:"До матча",args:{state:"pre0"}},s={args:{state:"draft"}},r={name:"Пики готовы",args:{state:"pre"}},t={name:"Первые 12′",args:{state:"live12"}},n={args:{state:"live"}},o={args:{state:"post"}},c={name:"Выбрана Статистика",args:{state:"live",value:0}},m={name:"Анонс · До матча",args:{state:"pre0",case:"announce"}},p={name:"Перенос · До матча",args:{state:"pre0",case:"delayed"}},i={name:"Отмена · До матча",args:{state:"pre0",case:"cancel"}},d={name:"Нет данных · Live",args:{state:"live",case:"nodata"}},u={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}},l={name:"Нет данных и трансляции · Live",args:{state:"live",case:"offline"}},g={name:"Нет данных и трансляции · Первые 12′",args:{state:"live12",case:"offline"}},v={args:{state:"live",status:"loading"}},S={args:{state:"live",status:"error"}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...s.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...r.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Выбрана Статистика',
  args: {
    state: 'live',
    value: 0
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Анонс · До матча',
  args: {
    state: 'pre0',
    case: 'announce'
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Перенос · До матча',
  args: {
    state: 'pre0',
    case: 'delayed'
  }
}`,...p.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Отмена · До матча',
  args: {
    state: 'pre0',
    case: 'cancel'
  }
}`,...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Live',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...u.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных и трансляции · Live',
  args: {
    state: 'live',
    case: 'offline'
  }
}`,...l.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных и трансляции · Первые 12′',
  args: {
    state: 'live12',
    case: 'offline'
  }
}`,...g.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    status: 'loading'
  }
}`,...v.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live',
    status: 'error'
  }
}`,...S.parameters?.docs?.source}}};const H=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","ВыбранаСтатистика","Анонс","Перенос","Отмена","НетДанныхLive","НетДанных12","БезТрансляцииLive","БезТрансляции12","Загрузка","Ошибка"],B=Object.freeze(Object.defineProperty({__proto__:null,Live:n,__namedExportsOrder:H,default:A,Анонс:m,БезТрансляции12:g,БезТрансляцииLive:l,ВыбранаСтатистика:c,ДоМатча:a,Драфт:s,Загрузка:v,НетДанных12:u,НетДанныхLive:d,Отмена:i,Ошибка:S,Первые12:t,Перенос:p,ПикиГотовы:r,После:o},Symbol.toStringTag,{value:"Module"}));export{B as _};
