import{j as m}from"./iframe-C8yoE2kc.js";import{D as l,i as u}from"./db-C0JPCiI4.js";import"./preload-helper-PPVm8Dsz.js";function c({team:n,size:e=16,className:p,alt:d}){const t=l().team(n),o=u(t?.logo),i=["team-logo",p].filter(Boolean).join(" ");return o?m.jsx("img",{className:i,src:o,alt:d??t?.name??"",width:e,height:e}):m.jsx("span",{className:i+" team-logo--empty",style:{width:e,height:e},children:(t?.tag??String(n)).slice(0,3)})}c.__docgenInfo={description:"Лого команды — из единой базы (DB.team).",methods:[],displayName:"TeamLogo",props:{team:{required:!0,tsType:{name:"union",raw:"string | number",elements:[{name:"string"},{name:"number"}]},description:"id, имя или тег команды — как в базе"},size:{required:!1,tsType:{name:"number"},description:"",defaultValue:{value:"16",computed:!1}},className:{required:!1,tsType:{name:"string"},description:""},alt:{required:!1,tsType:{name:"string"},description:'Подпись картинки. Имя команды рядом текстом — передай "" (картинка-украшение, скринридер не читает имя дважды). По умолчанию — имя команды'}}};const T={title:"Ядро/Атомы/Лого команды/TeamLogo v1",component:c},r={args:{team:"Team Spirit",size:32}},s={args:{team:"PARIVISION",size:16}},a={name:"Нет в базе",args:{team:"XYZ",size:24}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    team: 'Team Spirit',
    size: 32
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    team: 'PARIVISION',
    size: 16
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Нет в базе',
  args: {
    team: 'XYZ',
    size: 24
  }
}`,...a.parameters?.docs?.source}}};const h=["Spirit","Мелкое","НетЛого"];export{r as Spirit,h as __namedExportsOrder,T as default,s as Мелкое,a as НетЛого};
