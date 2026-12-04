import{j as n}from"./iframe-C8yoE2kc.js";import"./demo-DOMSvQys.js";import{T as m}from"./CrossTable-Bvqtkl8G.js";import{p as l}from"./players-FvfYBmBi.js";import{T as p}from"./TableTools-qICSegp0.js";import"./preload-helper-PPVm8Dsz.js";import"./index-Bzw9eapr.js";import"./Button-Bex7tuFz.js";import"./Icon-OSeELqSD.js";import"./Skeleton-COi9246t.js";import"./WidgetStatus-BhpeZ3vU.js";import"./EmptyState-DJaFESow.js";import"./Table-27320F37.js";/* empty css              */import"./Cell-CdAd-Ckb.js";import"./EntityTag-BpNmFEj7.js";import"./Avatar-BQVUWaC5.js";import"./db-C0JPCiI4.js";import"./Flag-BLiVEaW8.js";import"./HeroIcon-DRVoHGTj.js";import"./Position-DxmT__gs.js";import"./PlayerPhoto-By5YEe8w.js";import"./PosIcon-DuvrZ9-q.js";import"./TeamLogo-L4j4y3Zv.js";import"./Tooltip-Dt-rqtcY.js";import"./index-D4BJv-4g.js";import"./format-foynSphd.js";/* empty css             */import"./HeadCell-T1o6qqio.js";import"./Row-DpSEsON2.js";import"./Widget-KioV8Ymp.js";import"./TableFilter-DOCQrkm2.js";import"./Segment-D94BMpeR.js";import"./Popover-CGMYR6HU.js";const i=[{key:"n",label:"Игрок",pin:!0,sort:e=>e.nick.toLowerCase(),cell:e=>({main:{t:"text",text:e.nick}})},{key:"maps",label:"Карты",group:"Игры",sort:e=>e.maps,cell:e=>({main:{t:"num",value:e.maps}})},{key:"wins",label:"Победы",group:"Игры",sort:e=>e.wins,cell:e=>({main:{t:"num",value:e.wins}})},{key:"kda",label:"KDA",group:"Бой",sort:e=>e.kda,cell:e=>({main:{t:"num",value:e.kda.toFixed(1),main:!0}})},{key:"k",label:"Убийства",group:"Бой",sort:e=>e.k,cell:e=>({main:{t:"num",value:e.k}})},{key:"gpm",label:"GPM",group:"Фарм",sort:e=>e.gpm,cell:e=>({main:{t:"num",value:e.gpm}})},{key:"xpm",label:"XPM",group:"Фарм",sort:e=>e.xpm,cell:e=>({main:{t:"num",value:e.xpm}})}],a={title:"Игроки",rows:[["Турнир","TI 2026"],["Игроков","80"]],note:"KDA — (убийства + помощь) / смерти"};function c({rows:e=80}){return n.jsx("div",{style:{padding:20,maxWidth:1040},children:n.jsx(m,{title:"Игроки",rows:l().slice(0,e),columns:i,rowKey:s=>s.id,def:{key:"kda",dir:-1},info:a})})}const z={title:"Ядро/Таблица/Общие правила/TableTools v1",component:c,parameters:{layout:"fullscreen"},argTypes:{rows:{control:{type:"number",min:1,max:80},description:"Строк в таблице: больше 10 — «Показать ещё»"}}},t={args:{rows:80}},o={name:"Короткая — без «Показать ещё»",args:{rows:8}},r={render:()=>n.jsx("div",{style:{padding:20,display:"flex",justifyContent:"flex-end",maxWidth:520,minHeight:360},children:n.jsx(p,{info:a,columns:i.filter(e=>!e.pin).map(e=>({key:e.key,label:e.label,group:e.group})),hidden:["wins"],dirty:!0,onResetAll:()=>{}})}),play:async({canvasElement:e})=>{e.querySelector(".tt-btn")?.click()}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    rows: 80
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Короткая — без «Показать ещё»',
  args: {
    rows: 8
  }
}`,...o.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    padding: 20,
    display: 'flex',
    justifyContent: 'flex-end',
    maxWidth: 520,
    minHeight: 360
  }}>
    <TableSettings info={INFO} columns={COLS.filter(c => !c.pin).map(c => ({
      key: c.key,
      label: c.label,
      group: c.group
    }))} hidden={['wins']} dirty onResetAll={() => {}} />
  </div>,
  play: async ({
    canvasElement
  }) => {
    (canvasElement.querySelector('.tt-btn') as HTMLButtonElement | null)?.click();
  }
}`,...r.parameters?.docs?.source},description:{story:"Шестерёнка открыта: сведения и колонки",...r.parameters?.docs?.description}}};const J=["Таблица","Короткая","Настройки"];export{J as __namedExportsOrder,z as default,o as Короткая,r as Настройки,t as Таблица};
