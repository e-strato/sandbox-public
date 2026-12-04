import{r as k,j as a}from"./iframe-C8yoE2kc.js";import{c as ue,s as he}from"./storyArgs-Dip-X86f.js";import{H as _e}from"./HeroIcon-DRVoHGTj.js";import{K as ve}from"./Kda-CkIutQEE.js";import{E as te}from"./EntityTag-BpNmFEj7.js";import{k as fe}from"./format-foynSphd.js";import{m as xe,M as Z}from"./gold-DgFad3K0.js";import{E as ge}from"./lanes-DYuKr0MP.js";import{t as ke,n as je}from"./refs-jDo2IhOK.js";import{t as Ne,s as be,F as ye,f as Me,L as we,k as re}from"./teams-G1L-NJU2.js";import{u as Se,P as Le,r as Ee,l as Te,b as Ce,c as Ae}from"./Razbor-CzKRTe2M.js";import{u as Oe}from"./clock-B_fiizRU.js";import{O as Pe}from"./MapTeams-cw6udVPu.js";import{t,l as Re}from"./index-Bzw9eapr.js";/* empty css                 */import"./preload-helper-PPVm8Dsz.js";import"./db-C0JPCiI4.js";import"./Position-DxmT__gs.js";import"./Avatar-BQVUWaC5.js";import"./Icon-OSeELqSD.js";import"./TeamLogo-L4j4y3Zv.js";import"./SidePanel-Cu1q7JEk.js";const ze=()=>a.jsx("svg",{className:"mt9__skull",viewBox:"0 0 24 24","aria-hidden":"true",children:a.jsx("path",{fill:"currentColor",d:"M12 2C7 2 3.5 5.4 3.5 10c0 2.6 1.2 4.6 3 5.8V19a1 1 0 0 0 1 1h1.5v-2h1.5v2h3v-2h1.5v2H16.5a1 1 0 0 0 1-1v-3.2c1.8-1.2 3-3.2 3-5.8C20.5 5.4 17 2 12 2Zm-3.5 7.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4Zm7 0a2 2 0 1 1 0 4 2 2 0 0 1 0-4ZM12 13.5l1.2 2.2h-2.4L12 13.5Z"})});function B({state:r,moment:p=null,now:j,map:z,case:c="none"}){const n=c==="nodata"?r==="live12"?"live12":"live":r,N=xe(n,z),l=N.map,F=N.map!==Z[n].map,oe=Oe(n,j??(c==="nodata"?Z[n].t:null)),$=F?N.t:oe,o=n==="pre0"||n==="draft"||n==="pre",D=n==="pre0"||n==="draft",q=N.done,b=(n==="live"||n==="live12")&&!F&&c!=="nodata",u=!o&&p!=null&&p<$?p:null,v=u??$,[me,le]=k.useState(()=>typeof matchMedia<"u"&&matchMedia("(max-width: 799px)").matches);k.useEffect(()=>{const e=matchMedia("(max-width: 799px)"),s=()=>le(e.matches);return e.addEventListener("change",s),()=>e.removeEventListener("change",s)},[]);const ie=e=>e?"radiant":"dire",G=e=>o?ge[e].map(s=>({key:s.nick,hero:n==="pre"?s.hero:null,pos:null,nick:s.nick,title:t("match:teams.heroUnknown"),kda:null,lane:null,slot:!0})):l.players.filter(s=>ie(s.radiant)===e).sort((s,i)=>s.pos-i.pos).map(s=>({key:s.steam,hero:s.hero,pos:s.pos,nick:je(s.steam,s.hero),kda:re(l,s.steam,v,q&&u==null),lane:we[e][s.pos],slot:!1})),y=o?{radiant:0,dire:0}:Ne(l,v),I=Math.abs(y.radiant-y.dire),U=I<50?null:y.radiant>y.dire?"radiant":"dire",K=o?{radiant:0,dire:0}:be(l,v),X=e=>q&&u!=null&&e.kda?{...e,kda:{...e.kda,a:re(l,e.key,l.duration,!0).a}}:e,J=e=>o||q&&u==null?0:Ce(l.deaths,e,v),ce=(e,s,i)=>b&&u==null&&typeof e=="number"&&!J(e)&&Ae(v,i)===s,V=U?"+"+fe(I):"",[pe,de]=k.useState(0);k.useEffect(()=>{b&&V&&de(e=>e+1)},[V,b]);const H=Se(),Q=H?.stack[0],W=e=>s=>{!H||o||(s.preventDefault(),s.stopPropagation(),H.open(e))},Y=e=>{const s=e==="radiant"?l.radiant:l.dire,i=ke(s),m=ye[s]??"";return a.jsx("span",{className:`map-teams__tm map-teams__tm--${e}`+(o?"":" rz-tap"),title:o?i.name:t("match:marks.openRazbor",{name:i.name}),onClickCapture:W({kind:"team",id:s}),children:a.jsxs("span",{className:"map-teams__tn",children:[a.jsx("span",{className:"mt9__tl",children:a.jsx(te,{kind:"team",id:s,label:a.jsx("b",{children:i.name})})}),a.jsxs("small",{children:[a.jsx("span",{className:"map-teams__side"+(D?" is-wait":""),children:D?t("match:teams.preDraft"):e==="radiant"?"Radiant":"Dire"}),m&&a.jsx("span",{className:"map-teams__form",title:Me(m),children:[...m].map((_,f)=>a.jsx("i",{className:_==="w"?"is-w":"is-l"},f))})]})]})})},ee=(e,s,i)=>{const m=!e.slot&&typeof e.hero=="number"&&J(e.hero)||void 0,_=e.pos?Le[s][e.pos]:null,f=e.slot?Ee(e.nick):null;return a.jsxs("div",{className:"mtm__h mt9__h"+(m!=null?" is-dead9":"")+(e.slot?"":" rz-tap")+(Q?.kind==="player"&&Q.id===e.key?" is-picked":""),title:e.title,onClickCapture:e.slot?void 0:W({kind:"player",id:e.key}),children:[a.jsxs("span",{className:"mt9__ic"+(_?" is-"+_:"")+(m!=null?" is-resp":""),title:m!=null?t("match:marks.respawnTip",{s:m}):_?t(`match:marks.check.${_}`):void 0,children:[a.jsx(_e,{hero:e.hero,look:"icon",pos:m??e.pos,size:me?24:34,title:e.slot?"":void 0}),m!=null&&a.jsx(ze,{}),ce(e.hero,i,s)&&a.jsx("b",{className:"mt9__ult",title:t("match:marks.ultReady"),children:"U"})]}),a.jsxs("span",{className:"mtm__hx mt9__hx",children:[e.slot?a.jsx("span",{className:"map-teams__n",children:e.nick}):a.jsx(te,{kind:"player",id:e.nick,size:"s"}),f?a.jsxs("span",{className:"mt9__rt num",children:[a.jsx("span",{title:t("match:marks.mmr"),children:f.mmr.toLocaleString(Re())}),a.jsxs("span",{title:t("match:marks.valveRank"),children:["#",f.valve]})]}):a.jsx(ve,{className:"map-teams__k",...e.kda??{}}),e.lane&&a.jsxs("span",{className:"mt9__ln num",style:{color:Te(e.lane.pct)},title:t("match:marks.laneTip"),children:[t(`match:marks.lane.${e.lane.line}`)," ",e.lane.pct,"%"]})]})]},e.key)},d="radiant",h="dire",ae=e=>a.jsx("b",{className:"mtm__n mt9__n num"+(K[e]>K[e===d?h:d]?" is-more":""),children:o?"—":K[e]},"k"+e),se=e=>{const s=U===e;return a.jsxs("b",{className:"mt9__adv mt9__adv--"+e+" num"+(s?" is-lead":""),children:[s&&b&&a.jsx("i",{className:"mt9__pulse"},pe),a.jsx("span",{className:"mt9__av",children:o?"—":s?a.jsx(Pe,{text:V,value:I}):""})]},"a"+e)};return c!=="none"&&c!=="nodata"?null:a.jsxs("div",{className:["map-teams mtm mt9 no-ava",u!=null&&"is-at",D&&"is-nodata"].filter(Boolean).join(" "),children:[a.jsxs("div",{className:"mtm__hd mt9__hd",children:[a.jsx("div",{className:"mtm__tm mtm__tm--radiant",children:Y(d)}),a.jsx("div",{className:"mtm__tm mtm__tm--dire",children:Y(h)})]}),a.jsxs("div",{className:"mtm__cols",children:[a.jsx("span",{className:"mtm__lb mtm__lb--hr"}),a.jsx("span",{className:"mtm__lb",children:t("match:marks.gold")}),a.jsx("span",{className:"mtm__lb",children:t("match:marks.kills")}),a.jsx("span",{className:"mtm__lb",children:t("match:marks.kills")}),a.jsx("span",{className:"mtm__lb",children:t("match:marks.gold")})]}),a.jsxs("div",{className:"mtm__row",children:[G(d).map(X).map((e,s)=>ee(e,d,s)),se(d),ae(d),ae(h),se(h),G(h).map(X).map((e,s)=>ee(e,h,s)).reverse()]})]})}B.__docgenInfo={description:"",methods:[],displayName:"MapTeams",props:{state:{required:!0,tsType:{name:"MatchState"},description:""},moment:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"момент наведения на график — секунда игры; null — «сейчас»",defaultValue:{value:"null",computed:!1}},now:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"«сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{required:!1,tsType:{name:"union",raw:"number | null",elements:[{name:"number"},{name:"null"}]},description:"номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная карта — её итог"},case:{required:!1,tsType:{name:"MatchCase"},description:"особый случай: nodata — идущая карта без хода времени и без «LIVE»; announce · offline · delayed · cancel — блока нет",defaultValue:{value:"'none'",computed:!1}}}};const De=r=>a.jsx("div",{style:{width:1016,padding:"24px 0 0",margin:24,background:"var(--w-bg)"},children:a.jsx(r,{})}),oa={title:"Движок/Матч/Карта/Команды/MapTeams v1",component:B,decorators:[De],parameters:{layout:"fullscreen"},argTypes:{state:he(void 0,"select"),moment:{control:"number",description:"Момент наведения на график — секунда игры; null — «сейчас»"},now:{control:"number",description:"«Сейчас» — секунда игры; не задано — блок считает сам (live идёт ×6)"},map:{control:"number",description:"Номер карты серии 1…N (как вкладка шапки); не задан — карта состояния. Сыгранная — её итог"},case:ue}},M={name:"До матча",args:{state:"pre0"}},w={args:{state:"draft"}},S={name:"Пики готовы",args:{state:"pre"}},L={name:"Первые 12′",args:{state:"live12"}},E={args:{state:"live"}},T={args:{state:"post"}};function ne(r){const p=Z[r.state].t,[j,z]=k.useState(r.moment??null);return a.jsxs("div",{children:[a.jsx("input",{type:"range","aria-label":"Момент наведения, секунда игры",min:0,max:p,value:j??p,onChange:c=>z(+c.target.value>=p?null:+c.target.value),style:{width:"100%",marginBottom:24}}),a.jsx(B,{...r,moment:j})]})}const C={name:"Момент наведения",args:{state:"live",moment:843,now:2010},render:r=>a.jsx(ne,{...r})},A={name:"Момент наведения · после",args:{state:"post",moment:1500},render:r=>a.jsx(ne,{...r})},x={name:"Live · Map 1",args:{state:"live",map:1}},O={name:"Live · Map 2",args:{state:"live",map:2}},P={name:"После · Map 1",args:{state:"post",map:1}},g={name:"Нет данных",args:{state:"live",case:"nodata"}},R={name:"Нет данных · Первые 12′",args:{state:"live12",case:"nodata"}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'До матча',
  args: {
    state: 'pre0'
  }
}`,...M.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'draft'
  }
}`,...w.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Пики готовы',
  args: {
    state: 'pre'
  }
}`,...S.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Первые 12′',
  args: {
    state: 'live12'
  }
}`,...L.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'live'
  }
}`,...E.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    state: 'post'
  }
}`,...T.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения',
  args: {
    state: 'live',
    moment: 843,
    now: 2010
  },
  render: a => <Наведение {...a} />
}`,...C.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  name: 'Момент наведения · после',
  args: {
    state: 'post',
    moment: 1500
  },
  render: a => <Наведение {...a} />
}`,...A.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 1',
  args: {
    state: 'live',
    map: 1
  }
}`,...x.parameters?.docs?.source},description:{story:"Выбор карты во вкладках шапки: сыгранная карта — её итог",...x.parameters?.docs?.description}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  name: 'Live · Map 2',
  args: {
    state: 'live',
    map: 2
  }
}`,...O.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'После · Map 1',
  args: {
    state: 'post',
    map: 1
  }
}`,...P.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных',
  args: {
    state: 'live',
    case: 'nodata'
  }
}`,...g.parameters?.docs?.source},description:{story:`Особые случаи. Блок виден только при «Нет данных» — идущая карта, время стоит, без «LIVE» (в лабе — при любом шаге хода матча).
 Анонс, «Нет данных и трансляции», перенос, отмена — вкладки карты нет, блока нет (null).`,...g.parameters?.docs?.description}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  name: 'Нет данных · Первые 12′',
  args: {
    state: 'live12',
    case: 'nodata'
  }
}`,...R.parameters?.docs?.source}}};const ma=["ДоМатча","Драфт","ПикиГотовы","Первые12","Live","После","Момент","МоментПосле","LiveMap1","LiveMap2","ПослеMap1","НетДанных","НетДанных12"];export{E as Live,x as LiveMap1,O as LiveMap2,ma as __namedExportsOrder,oa as default,M as ДоМатча,w as Драфт,C as Момент,A as МоментПосле,g as НетДанных,R as НетДанных12,L as Первые12,S as ПикиГотовы,T as После,P as ПослеMap1};
