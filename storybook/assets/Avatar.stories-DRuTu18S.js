import{j as e}from"./iframe-C8yoE2kc.js";import{i as g}from"./db-C0JPCiI4.js";import{A as r}from"./Avatar-BQVUWaC5.js";import"./preload-helper-PPVm8Dsz.js";import"./Icon-OSeELqSD.js";const x={title:"Ядро/Атомы/Аватар/Avatar v2",component:r,argTypes:{kind:{control:"inline-radio",options:["team","tour","player","hero","user"],description:"Чья картинка — задаёт форму, подложку и заглушку"},size:{control:"number",description:"Сторона квадрата, px"},fallback:{control:"inline-radio",options:["text","icon"],description:"Без картинки: буквы или значок"}}},a={args:{kind:"team",id:"Team Spirit",size:32}},s={args:{kind:"tour",id:"ti-2026",size:32}},i={args:{kind:"player",id:"saksa",size:40}},n={args:{kind:"hero",id:"snapfire",size:32}},o={render:()=>e.jsx(r,{src:g("gs-match/img/heroes/snapfire.png")})},t={name:"Пользователь · буква",args:{letter:"G"}},d={name:"Нет в базе · команда (буквы)",args:{kind:"team",id:"XYZ",size:24}},c={name:"Нет в базе · турнир (буквы)",args:{kind:"tour",id:"Mad Dogs League",size:24}},m={name:"Нет в базе · игрок (значок)",args:{kind:"player",id:"nobody",size:24}},p={name:"Все виды рядом",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--space-12)",alignItems:"center"},children:[e.jsx(r,{kind:"team",id:"Team Spirit",size:32}),e.jsx(r,{kind:"tour",id:"ti-2026",size:32}),e.jsx(r,{kind:"player",id:"saksa",size:32}),e.jsx(r,{kind:"hero",id:"snapfire",size:32}),e.jsx(r,{letter:"G"}),e.jsx(r,{kind:"team",id:"XYZ",size:32}),e.jsx(r,{kind:"player",id:"nobody",size:32})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'team',
    id: 'Team Spirit',
    size: 32
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'tour',
    id: 'ti-2026',
    size: 32
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'player',
    id: 'saksa',
    size: 40
  }
}`,...i.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'hero',
    id: 'snapfire',
    size: 32
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar src={img('gs-match/img/heroes/snapfire.png')} />
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Пользователь · буква',
  args: {
    letter: 'G'
  }
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'Нет в базе · команда (буквы)',
  args: {
    kind: 'team',
    id: 'XYZ',
    size: 24
  }
}`,...d.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Нет в базе · турнир (буквы)',
  args: {
    kind: 'tour',
    id: 'Mad Dogs League',
    size: 24
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  name: 'Нет в базе · игрок (значок)',
  args: {
    kind: 'player',
    id: 'nobody',
    size: 24
  }
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  name: 'Все виды рядом',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--space-12)',
    alignItems: 'center'
  }}>
      <Avatar kind="team" id="Team Spirit" size={32} /><Avatar kind="tour" id="ti-2026" size={32} /><Avatar kind="player" id="saksa" size={32} />
      <Avatar kind="hero" id="snapfire" size={32} /><Avatar letter="G" /><Avatar kind="team" id="XYZ" size={32} /><Avatar kind="player" id="nobody" size={32} />
    </div>
}`,...p.parameters?.docs?.source}}};const v=["Команда","Турнир","Игрок","Герой","Пользователь","ПользовательБуква","НетКоманды","НетТурнира","НетИгрока","Все"];export{v as __namedExportsOrder,x as default,p as Все,n as Герой,i as Игрок,a as Команда,m as НетИгрока,d as НетКоманды,c as НетТурнира,o as Пользователь,t as ПользовательБуква,s as Турнир};
