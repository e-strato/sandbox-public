import{j as s}from"./iframe-C8yoE2kc.js";import{i}from"./db-C0JPCiI4.js";import"./preload-helper-PPVm8Dsz.js";function a({src:t,letter:o,className:n}){return s.jsx("span",{className:"avatar"+(n?" "+n:""),children:t?s.jsx("img",{src:t,alt:""}):o})}a.__docgenInfo={description:"Аватар пользователя — круг 32: картинка или буква.",methods:[],displayName:"Avatar",props:{src:{required:!1,tsType:{name:"string"},description:"Адрес картинки (герой Доты и т. п.); нет — буква"},letter:{required:!1,tsType:{name:"string"},description:"Буква без картинки"},className:{required:!1,tsType:{name:"string"},description:""}}};const d={title:"Ядро/Атомы/Аватар/Avatar v1",component:a},e={render:()=>s.jsx(a,{src:i("gs-match/img/heroes/snapfire.png")})},r={args:{letter:"G"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => <Avatar src={img('gs-match/img/heroes/snapfire.png')} />
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    letter: 'G'
  }
}`,...r.parameters?.docs?.source}}};const g=["Картинка","Буква"];export{g as __namedExportsOrder,d as default,r as Буква,e as Картинка};
