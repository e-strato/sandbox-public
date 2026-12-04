import{t as v}from"./storyArgs-BF4EJ3hv.js";import{r as T,j as t}from"./iframe-C8yoE2kc.js";import{D as x}from"./db-C0JPCiI4.js";import{t as u}from"./format-foynSphd.js";import{E as g}from"./EntityTag-BpNmFEj7.js";import{T as j}from"./state-CEC3NBVu.js";const k=s=>new Date(Date.parse(s)+3*36e5),y=s=>{const c=k(s);return`${String(c.getUTCHours()).padStart(2,"0")}:${String(c.getUTCMinutes()).padStart(2,"0")}`};function _({tour:s,matchHref:c}){const m=T.useMemo(()=>{const e=x().data.matches.filter(r=>r.tour===j[s]).sort((r,h)=>r.start.localeCompare(h.start)),l=e.filter(r=>r.state==="live"),a=e.filter(r=>r.state==="soon"),p=e.filter(r=>r.state==="done");return[...l,...a,...p.slice(-6).reverse()]},[s]);if(!m.length)return null;const f=e=>y(e.start),d=(e,l)=>{const a=c?.(e),p=a?"a":"span";return t.jsxs(p,{className:"tick__m"+(e.state==="live"?" is-live":""),...a?{href:a}:{},title:`${u(e.a)} — ${u(e.b)} · ${e.stage}`,children:[e.state==="live"?t.jsxs("b",{className:"tick__lv",children:[t.jsx("i",{}),e.live?e.live.replace("Карта","Map"):"LIVE"]}):t.jsx("span",{className:"tick__w num",children:f(e)}),t.jsx(g,{kind:"team",id:e.a,size:"s",plain:!0}),e.score&&e.state!=="soon"?t.jsx("b",{className:"tick__s tick__s--b num",children:`${e.score[0]}:${e.score[1]}`}):t.jsx("b",{className:"tick__s num",children:"—"}),t.jsx(g,{kind:"team",id:e.b,size:"s",plain:!0})]},l)};return t.jsx("nav",{className:"tick","aria-label":"Матчи турнира",style:{"--d":`${m.length*6}s`},children:t.jsxs("div",{className:"tick__in",children:[m.map(e=>d(e,e.id)),m.map(e=>d(e,e.id+"-2"))]})})}_.__docgenInfo={description:"",methods:[],displayName:"Ticker",props:{tour:{required:!0,tsType:{name:"TourKey"},description:""},matchHref:{required:!1,tsType:{name:"signature",type:"function",raw:"(m: StripMatch) => string | undefined",signature:{arguments:[{type:{name:"StripMatch"},name:"m"}],return:{name:"union",raw:"string | undefined",elements:[{name:"string"},{name:"undefined"}]}}},description:""}}};const{tour:b}=v,S={title:"Движок/Турнир/Бегущая строка/Ticker v2",component:_,parameters:{layout:"fullscreen",docs:{description:{component:"Бегущая строка матчей турнира — под верхним меню, во всю ширину, текстом (созвон 20.11, 85-24). Навёл — встала. Стоит на странице турнира v5."}}},argTypes:{tour:b}},n={name:"TI 2026 · идёт",args:{tour:"ti"}},i={name:"Universe Ep. 7 · прошёл",args:{tour:"ep7"}},o={name:"Матч — ссылка",args:{tour:"ti",matchHref:s=>"#"+s.id}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  name: 'TI 2026 · идёт',
  args: {
    tour: 'ti'
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  name: 'Universe Ep. 7 · прошёл',
  args: {
    tour: 'ep7'
  }
}`,...i.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Матч — ссылка',
  args: {
    tour: 'ti',
    matchHref: m => '#' + m.id
  }
}`,...o.parameters?.docs?.source}}};const N=["TI","Universe","Ссылки"],D=Object.freeze(Object.defineProperty({__proto__:null,TI:n,Universe:i,__namedExportsOrder:N,default:S,Ссылки:o},Symbol.toStringTag,{value:"Module"}));export{D as _};
