import{r as c,j as n}from"./iframe-BuqdXFGr.js";import{S as a}from"./Switch-BQE8ZXBP.js";import"./preload-helper-PPVm8Dsz.js";const i={title:"Ядро/Атомы/Переключатель/Switch v1",component:a,argTypes:{checked:{description:"Включён"},onChange:{description:"Переключили"},label:{description:"Подпись для скринридера"}},parameters:{docs:{description:{component:"Переключатель как в iOS (лаба ticker-2 v13, 30.11): меню аватара — «Строка матчей», «Скрывать счёт»"}}}},e={args:{checked:!1,label:"Строка матчей"}},r={args:{checked:!0,label:"Строка матчей"}},s={name:"Нажми",render:()=>{const[t,o]=c.useState(!1);return n.jsx(a,{checked:t,onChange:o,label:"Строка матчей"})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    checked: false,
    label: 'Строка матчей'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    checked: true,
    label: 'Строка матчей'
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Нажми',
  render: () => {
    const [on, set] = useState(false);
    return <Switch checked={on} onChange={set} label="Строка матчей" />;
  }
}`,...s.parameters?.docs?.source}}};const l=["Выключен","Включён","Живой"];export{l as __namedExportsOrder,i as default,r as Включён,e as Выключен,s as Живой};
