import{j as o}from"./iframe-C8yoE2kc.js";import{p as t,o as n}from"./data-DeUMH2KC.js";import{P as s}from"./ProfilePredictions-Dlts6q5c.js";const i={title:"Движок/Профиль/Прогнозы/ProfilePredictions v1",component:s,tags:["concept"],parameters:{layout:"fullscreen",docs:{description:{component:"Профиль пользователя движка (концепт) — «Прогнозы». Стоит на странице профиля v1."}}},decorators:[r=>o.jsx("div",{className:"eng-surface",style:{padding:20,width:1040},children:o.jsx(r,{})})]},e={render:()=>{const r=t("month");return o.jsx(s,{p:{...r,series:[...n(),...r.series]}})}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  render: () => {
    const p = profile("month");
    return <ProfilePredictions p={{
      ...p,
      series: [...openSeries(), ...p.series]
    }} />;
  }
}`,...e.parameters?.docs?.source}}};const p=["Месяц"],l=Object.freeze(Object.defineProperty({__proto__:null,__namedExportsOrder:p,default:i,Месяц:e},Symbol.toStringTag,{value:"Module"}));export{l as _};
