import{j as m}from"./iframe-DlOTT7ss.js";import{S as p,s as d}from"./SiteHeader-BBQpaTt5.js";import"./preload-helper-PPVm8Dsz.js";import"./Avatar-CkxsTZec.js";import"./Button-D6msvyv2.js";import"./Icon-BabHLFDd.js";import"./Flag-CDaeo3Kx.js";import"./Popover-DJWvDWo2.js";import"./index-CI-K5e1B.js";import"./Switch-XaZWEz_k.js";import"./index-BP7_22us.js";import"./SearchField-DvAj28z7.js";import"./db-C0JPCiI4.js";import"./data-B5aUfp6p.js";import"./mark-white-DDnwkuNo.js";/* empty css                   *//* empty css                   *//* empty css                   *//* empty css                   */import"./TeamLogo-Cjvj3cIX.js";import"./GameIcon-BqB6lcxO.js";import"./data-CM2THB-P.js";import"./format-foynSphd.js";/* empty css                   */const A={title:"Движок/Общие/Шапка сайта/SiteHeader v6",component:p,parameters:{layout:"fullscreen",docs:{description:{component:`Ширина — как на страницах лабы при окне 1440: 1440 − поля 2×32 = 1376
v6: меню аватара — «Профиль» и «Отображение» (строка матчей, скрывать счёт); строка — медленнее, значок игры, время по центру (лаба ticker-2 v18, 168-1 / 169-2)`}}},decorators:[c=>m.jsx("div",{style:{width:1376,margin:"0 32px"},children:m.jsx(c,{})})],argTypes:{active:{control:"inline-radio",options:["matches","tournaments","teams","players","heroes","profile",""],description:"Раздел, где стоит страница: матч — «Матчи», турнир — «Турниры»"},viewer:{control:"inline-radio",options:["in","guest"],description:"Вошёл — аватар; гость — «Войти»"},unread:{control:{type:"number",min:0,max:99},description:"Непрочитанное — числом на углу аватара"},avatar:{description:"Картинка аватара (путь в базе лабы)"},onNavigate:{description:"Нажали раздел"},onHome:{description:"Нажали лого"},onSearch:{description:"Нажали поиск"},onLogin:{description:"Нажали «Войти»"},onProfile:{description:"Нажали «Профиль» в меню аватара"}}},e={args:{active:"matches",viewer:"in"}},r={args:{active:"matches",viewer:"guest"}},a={name:"Страница матча",args:{active:"matches"}},s={name:"Страница турнира",args:{active:"tournaments"}},t={name:"Непрочитанное · 2",args:{active:"matches",unread:2}},o={name:"Без бегущей строки",args:{active:"matches",ticker:!1}},n={name:"Страница профиля · меню аватара",args:{active:"profile",unread:2},parameters:{docs:{description:{story:"Нажми аватар: «Профиль» выделен, с числом непрочитанного"}}}},i={name:"Скрывать счёт",render:c=>(d({ticker:!0,spoil:!0}),m.jsx(p,{...c})),args:{active:"matches"}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Непрочитанное · 2',
  args: {
    active: 'matches',
    unread: 2
  }
}`,...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Без бегущей строки',
  args: {
    active: 'matches',
    ticker: false
  }
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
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
}`,...i.parameters?.docs?.source}}};const B=["Вошёл","Гость","Матч","Турнир","Непрочитанное","БезСтроки","Профиль","СкрытСчёт"];export{B as __namedExportsOrder,A as default,o as БезСтроки,e as Вошёл,r as Гость,a as Матч,t as Непрочитанное,n as Профиль,i as СкрытСчёт,s as Турнир};
