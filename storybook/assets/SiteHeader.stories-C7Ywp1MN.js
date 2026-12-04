import{j as m}from"./iframe-C8yoE2kc.js";import{S as p,s as d}from"./SiteHeader-D35c75FZ.js";const u={title:"Движок/Общие/Шапка сайта/SiteHeader v6",component:p,parameters:{layout:"fullscreen",docs:{description:{component:`Ширина — как на страницах лабы при окне 1440: 1440 − поля 2×32 = 1376
v6: меню аватара — «Профиль» и «Отображение» (строка матчей, скрывать счёт); строка — медленнее, значок игры, время по центру (лаба ticker-2 v18, 168-1 / 169-2)`}}},decorators:[i=>m.jsx("div",{style:{width:1376,margin:"0 32px"},children:m.jsx(i,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes","profile",""],description:"Раздел, где стоит страница: матч — «Матчи», турнир — «Турниры»"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар; гость — «Войти»"},unread:{control:{type:"number",min:0,max:99},description:"Непрочитанное — числом на углу аватара"},avatar:{description:"Картинка аватара (путь в базе лабы)"},onNavigate:{description:"Нажали раздел"},onHome:{description:"Нажали лого"},onSearch:{description:"Нажали поиск"},onLogin:{description:"Нажали «Войти»"},onProfile:{description:"Нажали «Профиль» в меню аватара"}}},e={args:{active:"matches",viewer:"in"}},r={args:{active:"matches",viewer:"guest"}},a={name:"Страница матча",args:{active:"matches"}},s={name:"Страница турнира",args:{active:"tournaments"}},n={name:"Непрочитанное · 2",args:{active:"matches",unread:2}},t={name:"Без бегущей строки",args:{active:"matches",ticker:!1}},o={name:"Страница профиля · меню аватара",args:{active:"profile",unread:2},parameters:{docs:{description:{story:"Нажми аватар: «Профиль» выделен, с числом непрочитанного"}}}},c={name:"Скрывать счёт",render:i=>(d({ticker:!0,spoil:!0}),m.jsx(p,{...i})),args:{active:"matches"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'in'
  }
}`,...e.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    active: 'matches',
    viewer: 'guest'
  }
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Страница матча',
  args: {
    active: 'matches'
  }
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Страница турнира',
  args: {
    active: 'tournaments'
  }
}`,...s.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'Непрочитанное · 2',
  args: {
    active: 'matches',
    unread: 2
  }
}`,...n.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Без бегущей строки',
  args: {
    active: 'matches',
    ticker: false
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Страница профиля · меню аватара',
  args: {
    active: 'profile',
    unread: 2
  },
  parameters: {
    docs: {
      description: {
        story: 'Нажми аватар: «Профиль» выделен, с числом непрочитанного'
      }
    }
  }
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  name: 'Скрывать счёт',
  render: a => {
    setHeaderPrefs({
      ticker: true,
      spoil: true
    });
    return <SiteHeader {...a} />;
  },
  args: {
    active: 'matches'
  }
}`,...c.parameters?.docs?.source}}};const l=["Вошёл","Гость","Матч","Турнир","Непрочитанное","БезСтроки","Профиль","СкрытСчёт"],h=Object.freeze(Object.defineProperty({__proto__:null,__namedExportsOrder:l,default:u,БезСтроки:t,Вошёл:e,Гость:r,Матч:a,Непрочитанное:n,Профиль:o,СкрытСчёт:c,Турнир:s},Symbol.toStringTag,{value:"Module"}));export{h as _};
