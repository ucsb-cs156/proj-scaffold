import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{c as t,s as n}from"./cookieStore-COJBJ18J.js";import{n as r,t as i}from"./http-D5NmnvVT.js";import{t as a}from"./jsx-runtime-DeHZSEgm.js";import{a as o,d as s,i as c,o as l,r as u,s as d,t as f,u as p}from"./useBackend-h3f_bvU-.js";import{n as m,t as h}from"./Button-CAsGQYWC.js";import{n as g,t as _}from"./Form-DrtB8diy.js";import{n as v,r as y}from"./index.esm-CVYSneCJ.js";async function b(e){try{return(await l.get(e)).data}catch(e){if(e.status===404)return null;throw e}}function x({title:e,endpoint:t,testIdPrefix:n}){let{data:r}=s({queryKey:[t],queryFn:()=>b(t),retry:!1}),{register:i,handleSubmit:a,reset:c,formState:{errors:l}}=y(),d=u(e=>({url:t,method:`POST`,params:{token:e.token,expiresAt:e.expiresAt||void 0}}),{onSuccess:()=>{o(`${e} saved`),c()},onError:t=>{let n=t.response?.data?.message??`Error saving ${e}`;o.error(n)}},[t]);return(0,S.jsxs)(`div`,{"data-testid":`${n}-section`,children:[(0,S.jsx)(`h2`,{children:e}),r?(0,S.jsxs)(`p`,{"data-testid":`${n}-status`,children:[`PAT: ******`,r.lastFour,`, expires:`,` `,r.expiresAt??`not specified`]}):(0,S.jsx)(`p`,{"data-testid":`${n}-status`,children:`No PAT set`}),(0,S.jsxs)(_,{onSubmit:a(e=>d.mutate(e)),children:[(0,S.jsxs)(_.Group,{className:`mb-2`,children:[(0,S.jsx)(_.Label,{htmlFor:`${n}-token`,children:e}),(0,S.jsx)(_.Control,{"data-testid":`${n}-token`,id:`${n}-token`,type:`text`,isInvalid:!!l.token,...i(`token`,{required:!0})}),(0,S.jsx)(_.Control.Feedback,{type:`invalid`,children:l.token&&`A ${e} is required.`})]}),(0,S.jsxs)(_.Group,{className:`mb-2`,children:[(0,S.jsx)(_.Label,{htmlFor:`${n}-expiresAt`,children:`Expiration Date (optional)`}),(0,S.jsx)(_.Control,{"data-testid":`${n}-expiresAt`,id:`${n}-expiresAt`,type:`date`,...i(`expiresAt`)})]}),(0,S.jsx)(h,{type:`submit`,"data-testid":`${n}-submit`,children:`Set PAT`})]})]})}var S;function C(){return(C=e((()=>{p(),d(),m(),g(),v(),c(),f(),S=a(),x.__docgenInfo={description:`One "enter your personal access token" section of the profile page: shows
metadata about the stored token (never the token itself) and a form to set
or replace it. Used once per platform (GitHub, PrairieLearn).`,methods:[],displayName:`PatSection`,props:{title:{required:!0,tsType:{name:`string`},description:``},endpoint:{required:!0,tsType:{name:`string`},description:``},testIdPrefix:{required:!0,tsType:{name:`string`},description:``}}}})))()}var w,T,E,D,O;function k(){return(k=e((()=>{r(),t(),C(),w={title:`components/Profile/PatSection`,component:x,tags:[`autodocs`],args:{title:`GitHub PAT`,endpoint:`/api/pat/github`,testIdPrefix:`PatSection`}},T={parameters:{msw:[i.get(`/api/pat/github`,()=>n.json({type:`EntityNotFoundException`,message:`not found`},{status:404}))]}},E={parameters:{msw:[i.get(`/api/pat/github`,()=>n.json({id:7,userId:1,platform:`GITHUB`,lastFour:`3f2a`,expiresAt:`2026-12-31`}))]}},D={args:{title:`PrairieLearn PAT`,endpoint:`/api/pat/pl`},parameters:{msw:[i.get(`/api/pat/pl`,()=>n.json({type:`EntityNotFoundException`,message:`not found`},{status:404}))]}},O=[`NoPatSet`,`PatOnFile`,`PrairieLearn`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    msw: [http.get("/api/pat/github", () => HttpResponse.json({
      type: "EntityNotFoundException",
      message: "not found"
    }, {
      status: 404
    }))]
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    msw: [http.get("/api/pat/github", () => HttpResponse.json({
      id: 7,
      userId: 1,
      platform: "GITHUB",
      lastFour: "3f2a",
      expiresAt: "2026-12-31"
    }))]
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    title: "PrairieLearn PAT",
    endpoint: "/api/pat/pl"
  },
  parameters: {
    msw: [http.get("/api/pat/pl", () => HttpResponse.json({
      type: "EntityNotFoundException",
      message: "not found"
    }, {
      status: 404
    }))]
  }
}`,...D.parameters?.docs?.source}}}})))()}k();export{T as NoPatSet,E as PatOnFile,D as PrairieLearn,O as __namedExportsOrder,w as default};