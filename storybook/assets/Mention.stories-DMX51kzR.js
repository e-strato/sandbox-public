import{j as e}from"./iframe-BuqdXFGr.js";import{t as g}from"./index-Bzw9eapr.js";import{D as u}from"./db-C0JPCiI4.js";import"./preload-helper-PPVm8Dsz.js";const y=a=>a.preventDefault();function l({kind:a,label:m,img:r,photo:p,letter:c,href:d="#"}){return a==="team"?e.jsxs("span",{className:"mention mention--team"+(r?"":" mention--nl"),children:[r&&e.jsx("img",{src:r,alt:""}),m]}):e.jsxs("a",{className:"mention mention--player",href:d,title:g("common:mention.player"),onClick:y,children:[e.jsx("span",{className:"mention__av"+(p?" mention__av--ph":""),children:r?e.jsx("img",{src:r,alt:""}):e.jsx("b",{children:c??m[0]})}),m]})}l.__docgenInfo={description:"Упоминание в тексте (лаба widget-news v65–v68, «плашкой»): команда — лого 13 + название, игрок — квадратик 11 (герой / фото) + ник; плашка на строке текста, на базовой линии.",methods:[],displayName:"Mention",props:{kind:{required:!0,tsType:{name:"union",raw:"'team' | 'player'",elements:[{name:"literal",value:"'team'"},{name:"literal",value:"'player'"}]},description:"team — команда (лого) · player — игрок (герой / фото / буква), ссылка на страницу игрока"},label:{required:!0,tsType:{name:"string"},description:"Как написано в тексте"},img:{required:!1,tsType:{name:"string"},description:"Лого команды / герой / фото игрока; нет — у команды просто плашка, у игрока буква"},photo:{required:!1,tsType:{name:"boolean"},description:"Картинка — фото игрока (лицо сверху), а не герой"},letter:{required:!1,tsType:{name:"string"},description:"Буква без картинки (игрок)"},href:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:"'#'",computed:!1}}}};const k={title:"Ядро/Атомы/Упоминание/Mention v1",component:l,tags:["site-only"],decorators:[a=>e.jsxs("div",{style:{width:286,font:"500 14px/20px var(--font-sans)"},children:["Текст ",e.jsx(a,{})," дальше текст"]})]},n={args:{kind:"team",label:"Team Spirit"},render:a=>e.jsx(l,{...a,img:u().url("gs-match/img/teams/7119388.png")??void 0})},s={name:"Команда без лого",args:{kind:"team",label:"PlayTime"}},t={name:"Игрок — герой",args:{kind:"player",label:"Yatoro",img:"/sandbox-public/lab-files/gs-match/img/heroes/drow_ranger.png"}},o={name:"Игрок — фото",args:{kind:"player",label:"Miposhka",photo:!0,img:"/sandbox-public/lab-files/_db/img/players/miposhka.jpg"}},i={name:"Игрок — буква",args:{kind:"player",label:"Nix"}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    kind: 'team',
    label: 'Team Spirit'
  },
  render: a => <Mention {...a} img={DB().url('gs-match/img/teams/7119388.png') ?? undefined} />
}`,...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Команда без лого',
  args: {
    kind: 'team',
    label: 'PlayTime'
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Игрок — герой',
  args: {
    kind: 'player',
    label: 'Yatoro',
    img: '/sandbox-public/lab-files/gs-match/img/heroes/drow_ranger.png'
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Игрок — фото',
  args: {
    kind: 'player',
    label: 'Miposhka',
    photo: true,
    img: '/sandbox-public/lab-files/_db/img/players/miposhka.jpg'
  }
}`,...o.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Игрок — буква',
  args: {
    kind: 'player',
    label: 'Nix'
  }
}`,...i.parameters?.docs?.source}}};const j=["Команда","КомандаБезЛого","ИгрокГерой","ИгрокФото","ИгрокБуква"];export{j as __namedExportsOrder,k as default,i as ИгрокБуква,t as ИгрокГерой,o as ИгрокФото,n as Команда,s as КомандаБезЛого};
