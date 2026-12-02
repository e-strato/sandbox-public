import{t as h}from"./storyArgs-B3QtPRWS.js";import{r as m,j as e}from"./iframe-BuqdXFGr.js";import{N as v}from"./News-CT95LjP_.js";import"./NewsRow-Dfovdu2o.js";import"./NewsMore-BHXBo8AB.js";import"./NewsPill-BpZvQkax.js";import"./index-Bzw9eapr.js";import{S as x}from"./SiteHeader-BzCEr1b8.js";import{F as T}from"./Format-rXSgzzd1.js";import{G as w}from"./GroupStage-DZfFDf8C.js";import{T as j}from"./TourHeader-Bh72_5B8.js";import{H as E}from"./HeroStats-CkyEbjNV.js";import{P as _}from"./Participants-VSecdI9-.js";import{P as y}from"./Positions-woqOy9z4.js";import{T as I}from"./state-CEC3NBVu.js";import"./WidgetStatus-CYGICLU0.js";import"./Button-C8h0oOqT.js";import"./Icon-BECIacMn.js";import"./EmptyState-BBY94RLX.js";import"./Skeleton-Drc7yNSI.js";import"./preload-helper-PPVm8Dsz.js";import"./Widget-B-BPWkMf.js";import"./Segment-DhE1sfbV.js";import"./WidgetDock-4_K3yl0v.js";import"./db-C0JPCiI4.js";import"./data-Ci0nZWky.js";import"./EntityTag-EOjaHD-F.js";import"./TierTag-BTsEpkzH.js";import"./Avatar-CA47KQft.js";import"./SearchField-soGWW3uR.js";import"./data-BBGomvQF.js";import"./Wallet-tBBnD3Gk.js";import"./Points-BkojKWtP.js";import"./tour-D2y84aCP.js";import"./format-foynSphd.js";import"./HeroIcon-Ol4BtIKh.js";import"./Position-DStoSSUc.js";import"./heroes-B2nRBXZG.js";import"./Flag-CvRctnzP.js";import"./teams-Cv1vkDPB.js";import"./PosIcon-D76pmw8Y.js";function l({tour:r,who:f,viewer:g="in"}){const p=m.useRef(null),c=m.useRef(null);return m.useLayoutEffect(()=>{const t=()=>{const n=c.current,u=p.current;!n||!u||(n.style.top=Math.min(u.offsetHeight+20,innerHeight-n.offsetHeight-20)+"px")},d=new ResizeObserver(t);return d.observe(document.body),addEventListener("resize",t),t(),()=>{d.disconnect(),removeEventListener("resize",t)}},[]),e.jsxs("div",{className:"tpage",children:[e.jsx(x,{active:"tournaments",viewer:g}),e.jsx("div",{ref:p,children:e.jsx(j,{tour:r})}),e.jsxs("main",{className:"tpage__main",children:[e.jsxs("div",{className:"tpage__l",children:[e.jsx(w,{tour:r}),e.jsx(_,{tour:r,who:f}),e.jsx("div",{className:"tpage__pos",children:e.jsx(y,{tour:r})}),e.jsx(E,{tour:r})]}),e.jsxs("aside",{ref:c,className:"tpage__r",children:[e.jsx(T,{tour:r}),e.jsx(v,{tour:I[r],width:340})]})]})]})}l.__docgenInfo={description:`Страница турнира (лаба gs-tournament/v46-hs.html, компьютер 1440): шапка сайта; шапка турнира (прилипает);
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
