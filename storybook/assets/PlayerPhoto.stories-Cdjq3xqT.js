import{j as e}from"./iframe-C8yoE2kc.js";import{D as d,i as y}from"./db-C0JPCiI4.js";import"./preload-helper-PPVm8Dsz.js";function p({player:i,size:s=40,radius:l=8,pos:t,crop:m="top",className:o}){const c=d().player(i),u=y(c?.photo),n=e.jsx("img",{className:"player-photo__img",src:u,alt:"",style:{width:s,height:s,borderRadius:l,objectPosition:m==="top"?"center top":"center"}});return t==null?e.jsx("span",{className:["player-photo",o].filter(Boolean).join(" "),children:n}):e.jsxs("span",{className:["player-photo",o].filter(Boolean).join(" "),children:[n,e.jsx("i",{className:"player-photo__pos",children:t})]})}p.__docgenInfo={description:"Фото игрока из единой базы (DB.player → photo): квадрат с подложкой; с позицией — номер в уголке (лаба «Составы», w-stats .wst-pa).",methods:[],displayName:"PlayerPhoto",props:{player:{required:!0,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"id, ник или Steam id игрока — как в базе"},size:{required:!1,tsType:{name:"number"},description:"сторона квадрата, px",defaultValue:{value:"40",computed:!1}},radius:{required:!1,tsType:{name:"number"},description:"скругление, px",defaultValue:{value:"8",computed:!1}},pos:{required:!1,tsType:{name:"number"},description:"позиция 1–5 — номер в уголке снизу слева"},crop:{required:!1,tsType:{name:"union",raw:"'top' | 'center'",elements:[{name:"literal",value:"'top'"},{name:"literal",value:"'center'"}]},description:"кадрирование: top — по верху (лицо, как в «Составах»), center — по центру",defaultValue:{value:"'top'",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""}}};const x={title:"Ядро/Атомы/Фото игрока/PlayerPhoto v1",component:p},r={name:"С позицией",args:{player:"saksa",size:40,radius:8,pos:5}},a={args:{player:"gpk",size:72,radius:12}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'С позицией',
  args: {
    player: 'saksa',
    size: 40,
    radius: 8,
    pos: 5
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    player: 'gpk',
    size: 72,
    radius: 12
  }
}`,...a.parameters?.docs?.source}}};const j=["СПозицией","Крупное"];export{j as __namedExportsOrder,x as default,a as Крупное,r as СПозицией};
