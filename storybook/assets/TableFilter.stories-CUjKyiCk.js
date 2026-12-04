import{j as e,r as n}from"./iframe-C8yoE2kc.js";import{S as u,a as p}from"./Spec-OPL_JoNx.js";import{p as x,a as S}from"./players-BaRhShh2.js";import{u as j,T as h}from"./TableFilter-DOCQrkm2.js";import"./preload-helper-PPVm8Dsz.js";/* empty css              */import"./db-C0JPCiI4.js";import"./PosIcon-DuvrZ9-q.js";import"./index-Bzw9eapr.js";import"./TeamLogo-L4j4y3Zv.js";import"./Avatar-BQVUWaC5.js";import"./Icon-OSeELqSD.js";import"./Button-Bex7tuFz.js";import"./Segment-D94BMpeR.js";import"./Popover-CGMYR6HU.js";import"./index-D4BJv-4g.js";function a({open:r,narrow:i,preset:c}){const d=n.useMemo(()=>x(),[]),m=n.useMemo(()=>S(d),[d]),l=j(m,d,{open:r,value:c?{pos:["1","2"]}:void 0});return e.jsx(h,{f:l,narrow:i})}const k={title:"Ядро/Фильтр таблицы/TableFilter v2",parameters:{layout:"fullscreen"}},o={name:"Кнопка",decorators:[r=>e.jsx("div",{style:{padding:20,width:760},children:e.jsx(r,{})})],render:()=>e.jsxs(u,{cols:2,children:[e.jsx(p,{name:"Ничего не выбрано",code:"count: 0",rule:"В шапке виджета справа: значок + «Фильтр», рамкой.",children:e.jsx(a,{})}),e.jsx(p,{name:"Выбрано",code:"count: 1",rule:"Число выбранных полей — кружком поверх угла кнопки, как уведомление в iOS; ширина кнопки не меняется. Пилюль под шапкой нет.",children:e.jsx(a,{preset:!0})})]})},t={name:"Открыт · компьютер",decorators:[r=>e.jsx("div",{style:{padding:"20px 20px 420px 420px"},children:e.jsx(r,{})})],render:()=>e.jsx(a,{open:!0,preset:!0})},s={name:"Открыт · телефон",decorators:[r=>e.jsx("div",{style:{width:390,height:760,padding:12},children:e.jsx(r,{})})],render:()=>e.jsx(a,{open:!0,narrow:!0,preset:!0})};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Кнопка',
  decorators: [St => <div style={{
    padding: 20,
    width: 760
  }}><St /></div>],
  render: () => <SpecGrid cols={2}>
      <SpecCard name="Ничего не выбрано" code="count: 0" rule="В шапке виджета справа: значок + «Фильтр», рамкой."><Demo /></SpecCard>
      <SpecCard name="Выбрано" code="count: 1" rule="Число выбранных полей — кружком поверх угла кнопки, как уведомление в iOS; ширина кнопки не меняется. Пилюль под шапкой нет."><Demo preset /></SpecCard>
    </SpecGrid>
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Открыт · компьютер',
  decorators: [St => <div style={{
    padding: '20px 20px 420px 420px'
  }}><St /></div>],
  render: () => <Demo open preset />
}`,...t.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Открыт · телефон',
  decorators: [St => <div style={{
    width: 390,
    height: 760,
    padding: 12
  }}><St /></div>],
  render: () => <Demo open narrow preset />
}`,...s.parameters?.docs?.source}}};const q=["Кнопка","Попап","Шторка"];export{q as __namedExportsOrder,k as default,o as Кнопка,t as Попап,s as Шторка};
