import{v as S,s as b,M as l}from"./storyArgs-Dip-X86f.js";import{s as v}from"./WidgetStatus-BhpeZ3vU.js";import{M as y}from"./Mvp-C7L1LZ28.js";const _={title:"Движок/Матч/MVP матча/Mvp v3",component:y,parameters:{layout:"padded",docs:{description:{component:"Живой: наклон за мышью, сегмент «Матч · Турнир»"}}},args:{state:"post",viewer:"in",tab:0},argTypes:{state:{...b(),description:"Состояние матча: виджет есть только после матча (post), в остальных — нет"},viewer:S,tab:{control:{type:"inline-radio"},options:[0,1],description:"Открытый вид сегмента: 0 — «Матч», 1 — «Турнир»"},...v}},r={name:"После матча · «Матч»"},s={name:"«Турнир» — в твоём составе",args:{tab:1}},a={name:"Гость · «Матч»",args:{viewer:"guest"}},o={name:"Гость · «Турнир» — взять в фэнтези",args:{viewer:"guest",tab:1}},e=g=>({name:"Матч: "+l[g].label+(l[g].value==="post"?"":" — виджета нет"),args:{state:l[g].value}}),t=e(0),c=e(1),n=e(2),p=e(3),m=e(4),u=e(5),d={args:{status:"loading"}},i={args:{status:"error"}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'После матча · «Матч»'
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: '«Турнир» — в твоём составе',
  args: {
    tab: 1
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Гость · «Матч»',
  args: {
    viewer: 'guest'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Гость · «Турнир» — взять в фэнтези',
  args: {
    viewer: 'guest',
    tab: 1
  }
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"byState(0)",...t.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"byState(1)",...c.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"byState(2)",...n.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"byState(3)",...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:"byState(4)",...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:"byState(5)",...u.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'loading'
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'error'
  }
}`,...i.parameters?.docs?.source}}};const w=["Матч","Турнир","Гость","ГостьТурнир","ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Загрузка","Ошибка"],A=Object.freeze(Object.defineProperty({__proto__:null,Live:m,__namedExportsOrder:w,default:_,Гость:a,ГостьТурнир:o,ДоМатча:t,Драфт:c,Загрузка:d,Матч:r,Ошибка:i,Первые12:p,ПикиГотовы:n,После:u,Турнир:s},Symbol.toStringTag,{value:"Module"}));export{A as _};
