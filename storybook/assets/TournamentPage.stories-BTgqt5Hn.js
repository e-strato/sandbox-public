import{t as h}from"./storyArgs-BiPsi_La.js";import{r as m,j as e}from"./iframe-DlOTT7ss.js";import{N as v}from"./News-it_wOLlS.js";import"./NewsRow-C9nUqyLQ.js";import"./NewsMore-xR8q0YiU.js";import"./NewsPill-BBmp6mgp.js";import"./index-BP7_22us.js";import{S as x}from"./SiteHeader-DEnhwP-P.js";import{F as T}from"./Format-1w3LmlAh.js";import{G as w}from"./GroupStage-DktbDpHe.js";import{T as j}from"./TourHeader-SuQtog6x.js";import{H as E}from"./HeroStats-B-3qFs16.js";import{P as _}from"./Participants-D3_YlE1x.js";import{P as y}from"./Positions-CnrmAcGs.js";import{T as I}from"./state-13-6MXCF.js";import"./WidgetStatus-BSDC_Xpk.js";import"./Button-D6msvyv2.js";import"./Icon-BabHLFDd.js";import"./EmptyState-DMH-hs6d.js";import"./Skeleton-CgidvkaV.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-B5-IpBn-.js";import"./Segment-Cblb2MmP.js";import"./WidgetDock-kmccw0Kl.js";import"./db-C0JPCiI4.js";import"./data-BvTKVj3Y.js";import"./Mention-EOs4gn5n.js";import"./TierTag-ZcftEToL.js";import"./Avatar-CkxsTZec.js";import"./SearchField-DvAj28z7.js";import"./data-B5aUfp6p.js";import"./Wallet-dq2lpRwC.js";import"./Points-CJSfCCT-.js";import"./tour-CpBzosfT.js";import"./format-foynSphd.js";import"./HeroIcon-aQMS4JMq.js";import"./Position-BRHVAZNN.js";import"./heroes-CfrkqY4M.js";import"./Flag-CDaeo3Kx.js";import"./teams-CPE0wjd3.js";import"./PosIcon-CLQrzgFd.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
 главная колонка — групповой этап, участники, игроки по позициям, статистика героев; справа (340, прилипает) — формат и новости турнира.`,methods:[],displayName:"TournamentPage",props:{tour:{required:!0,tsType:{name:"TourKey"},description:""},who:{required:!0,tsType:{name:"Who"},description:""},viewer:{required:!1,tsType:{name:"Viewer"},description:"",defaultValue:{value:"'in'",computed:!1}}}};const{tour:U,who:N}=h,ge={title:"Сайт/Страницы/Турнир",component:l,parameters:{layout:"fullscreen",viewport:{defaultViewport:"d1440"},docs:{description:{component:"Страница турнира целиком. Состояния — как в песочнице: «Турнир» × «Кто смотрит». Окно — 1440."}}},argTypes:{tour:U,who:N,viewer:{control:"inline-radio",options:["in","guest"],description:"Зритель в шапке сайта: in — вошёл · guest — гость"}}},o={name:"Universe Ep. 7 · Зритель",args:{tour:"ep7",who:"fan"}},s={name:"Universe Ep. 7 · Редактор",args:{tour:"ep7",who:"ed"}},i={name:"TI 2026 · Зритель",args:{tour:"ti",who:"fan"}},a={name:"TI 2026 · Редактор",args:{tour:"ti",who:"ed"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · Зритель',
  args: {
    tour: 'ep7',
    who: 'fan'
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · Редактор',
  args: {
    tour: 'ep7',
    who: 'ed'
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · Зритель',
  args: {
    tour: 'ti',
    who: 'fan'
  }
}`,...i.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · Редактор',
  args: {
    tour: 'ti',
    who: 'ed'
  }
}`,...a.parameters?.docs?.source}}};const he=["Universe","UniverseEd","TI","TIEd"];export{i as TI,a as TIEd,o as Universe,s as UniverseEd,he as __namedExportsOrder,ge as default};
