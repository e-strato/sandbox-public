import{j as e}from"./iframe-C8yoE2kc.js";import{P as x}from"./PosIcon-DuvrZ9-q.js";import{E as i}from"./EntityTag-BpNmFEj7.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./Avatar-BQVUWaC5.js";import"./db-C0JPCiI4.js";import"./Icon-OSeELqSD.js";const S={title:"Ядро/Атомы/Тег/EntityTag v3",component:i,parameters:{layout:"padded",docs:{description:{component:"Тег сущности — лаба entity-tags v15 (дирижёр 20.11). Плашка — при наведении: наведите на тег."}}},decorators:[s=>e.jsx("div",{style:{font:"var(--type-body-1)",color:"var(--c-text)"},children:e.jsx(s,{})})],argTypes:{kind:{control:"inline-radio",options:["team","player","tour","hero"]},size:{control:"inline-radio",options:["s","m","l"]}}},g=[["team","team-spirit","Новая команда"],["player","yatoro","Новичок"],["tour","ti-2026","Квалификация"],["hero","lina","Новый герой"]],m=["s","m","l"],k={display:"grid",gridTemplateColumns:"90px repeat(4, max-content)",gap:"14px 28px",alignItems:"center"},p={font:"var(--type-caption-1)",color:"var(--c-text-3)"},a={args:{kind:"team",id:"team-spirit",size:"m"}},n={name:"Все виды и размеры",render:()=>e.jsxs("div",{style:k,children:[e.jsx("span",{}),m.map(s=>e.jsxs("span",{style:p,children:[s.toUpperCase()," · ",s==="s"?16:s==="m"?18:22]},s)),e.jsx("span",{style:p,children:"Нет картинки"}),g.map(([s,c,y])=>[e.jsx("span",{style:p,children:{team:"Команда",player:"Игрок",tour:"Турнир",hero:"Герой"}[s]},s),...m.map(l=>e.jsx("span",{children:e.jsx(i,{kind:s,id:c,size:l})},s+l)),e.jsx("span",{children:e.jsx(i,{kind:s,id:y})},s+"n")])]})},t={name:"Справа — по месту",render:()=>e.jsxs("div",{style:{display:"flex",gap:24},children:[e.jsx(i,{kind:"team",id:"team-spirit",end:"#1"}),e.jsx(i,{kind:"team",id:"parivision",end:"4–1"}),e.jsx(i,{kind:"player",id:"yatoro",end:e.jsx(x,{pos:1})}),e.jsx(i,{kind:"tour",id:"ti-2026",label:"TI 2026",end:"Плей-офф"})]})},r={name:"Тише и без ссылки",render:()=>e.jsxs("div",{style:{display:"flex",gap:24},children:[e.jsx(i,{kind:"team",id:"parivision",muted:!0}),e.jsx(i,{kind:"tour",id:"ti-2026",plain:!0}),e.jsx("span",{style:p,children:"тише — проиграла · без ссылки — своя страница, тег внутри карточки-ссылки"})]})},d={name:"В тексте",render:()=>e.jsxs("p",{style:{maxWidth:620,font:"var(--type-body-2)",margin:0},children:[e.jsx(i,{kind:"team",id:"team-spirit",size:"s",inline:!0})," обыграла ",e.jsx(i,{kind:"team",id:"parivision",size:"s",inline:!0})," 2:1 в плей-офф ",e.jsx(i,{kind:"tour",id:"ti-2026",size:"s",inline:!0}),". Лучшим стал ",e.jsx(i,{kind:"player",id:"yatoro",size:"s",inline:!0})," на ",e.jsx(i,{kind:"hero",id:"lina",size:"s",inline:!0}),"."]})},o={name:"Только картинка · только имя",render:()=>e.jsxs("div",{style:{display:"flex",gap:"var(--space-24)",alignItems:"center"},children:[e.jsx(i,{kind:"hero",id:"lina",size:"s",label:""}),e.jsx(i,{kind:"team",id:"team-spirit",size:"s",label:""}),e.jsx(i,{kind:"player",id:"yatoro",size:"s",noPic:!0}),e.jsx(i,{kind:"player",id:"yatoro",size:"m",noPic:!0})]})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'team',
    id: 'team-spirit',
    size: 'm'
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Все виды и размеры',
  render: () => <div style={grid}>
      <span />{SIZES.map(z => <span key={z} style={cap}>{z.toUpperCase()} · {z === 's' ? 16 : z === 'm' ? 18 : 22}</span>)}<span style={cap}>Нет картинки</span>
      {KINDS.map(([k, id, none]) => [<span key={k} style={cap}>{{
        team: 'Команда',
        player: 'Игрок',
        tour: 'Турнир',
        hero: 'Герой'
      }[k]}</span>, ...SIZES.map(z => <span key={k + z}><EntityTag kind={k} id={id} size={z} /></span>), <span key={k + 'n'}><EntityTag kind={k} id={none} /></span>])}
    </div>
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Справа — по месту',
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}><EntityTag kind="team" id="team-spirit" end="#1" /><EntityTag kind="team" id="parivision" end="4–1" /><EntityTag kind="player" id="yatoro" end={<PosIcon pos={1} />} /><EntityTag kind="tour" id="ti-2026" label="TI 2026" end="Плей-офф" /></div>
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Тише и без ссылки',
  render: () => <div style={{
    display: 'flex',
    gap: 24
  }}><EntityTag kind="team" id="parivision" muted /><EntityTag kind="tour" id="ti-2026" plain /><span style={cap}>тише — проиграла · без ссылки — своя страница, тег внутри карточки-ссылки</span></div>
}`,...r.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  name: 'В тексте',
  render: () => <p style={{
    maxWidth: 620,
    font: 'var(--type-body-2)',
    margin: 0
  }}><EntityTag kind="team" id="team-spirit" size="s" inline /> обыграла <EntityTag kind="team" id="parivision" size="s" inline /> 2:1 в плей-офф <EntityTag kind="tour" id="ti-2026" size="s" inline />. Лучшим стал <EntityTag kind="player" id="yatoro" size="s" inline /> на <EntityTag kind="hero" id="lina" size="s" inline />.</p>
}`,...d.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Только картинка · только имя',
  render: () => <div style={{
    display: 'flex',
    gap: 'var(--space-24)',
    alignItems: 'center'
  }}><EntityTag kind="hero" id="lina" size="s" label="" /><EntityTag kind="team" id="team-spirit" size="s" label="" /><EntityTag kind="player" id="yatoro" size="s" noPic /><EntityTag kind="player" id="yatoro" size="m" noPic /></div>
}`,...o.parameters?.docs?.source}}};const I=["Команда","ВсеВиды","Справа","Состояния","ВТексте","ТолькоКартинкаИлиИмя"];export{I as __namedExportsOrder,S as default,d as ВТексте,n as ВсеВиды,a as Команда,r as Состояния,t as Справа,o as ТолькоКартинкаИлиИмя};
