import{t as h}from"./storyArgs-BF4EJ3hv.js";import{r as m,j as e}from"./iframe-C8yoE2kc.js";import{N as v}from"./News-CmIuidIm.js";import"./NewsRow-M4-QnhWT.js";import"./NewsMore-CG2iGSms.js";import"./NewsPill-DVcfeGy7.js";import"./index-Bzw9eapr.js";import{S as x}from"./SiteHeader-Bow5e9C-.js";import{F as T}from"./Format-BoOMC1-B.js";import{G as w}from"./GroupStage-DToAd8X_.js";import{T as j}from"./TourHeader-C_QxvM70.js";import{H as E}from"./HeroStats-3eg07Kzj.js";import{P as _}from"./Participants-Cow-sNe-.js";import{P as y}from"./Positions-CZFpS5r-.js";import{T as I}from"./state-CEC3NBVu.js";import"./WidgetStatus-BhpeZ3vU.js";import"./Button-Bex7tuFz.js";import"./Icon-OSeELqSD.js";import"./EmptyState-DJaFESow.js";import"./Skeleton-COi9246t.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-KioV8Ymp.js";import"./Segment-D94BMpeR.js";import"./WidgetDock-DQdkpaxG.js";import"./db-C0JPCiI4.js";import"./data-Ci0nZWky.js";import"./EntityTag-BpNmFEj7.js";import"./Avatar-BQVUWaC5.js";import"./TierTag-nuGU6gJV.js";import"./SearchField-Bk7hOc84.js";import"./data-BBGomvQF.js";import"./Wallet-C5jSzJVl.js";import"./Points-B-6WNibQ.js";import"./tour-D2y84aCP.js";import"./format-foynSphd.js";import"./HeroIcon-DRVoHGTj.js";import"./Position-DxmT__gs.js";import"./heroes-B2nRBXZG.js";import"./Flag-BLiVEaW8.js";import"./teams-Cv1vkDPB.js";import"./PosIcon-DuvrZ9-q.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
