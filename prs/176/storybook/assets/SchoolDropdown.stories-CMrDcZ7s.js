import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{c as t,s as n}from"./cookieStore-COJBJ18J.js";import{n as r,t as i}from"./http-D5NmnvVT.js";import{t as a}from"./jsx-runtime-DeHZSEgm.js";import{F as o,P as s}from"./mutation-DCVg0IG0.js";import{a as c,i as l}from"./iframe-BWXTKMoA.js";import{n as u,r as d}from"./index.esm-CVYSneCJ.js";import{n as f,r as p,t as m}from"./schoolFixtures-B05D0DxP.js";import{n as h,t as g}from"./SchoolTypeahead-D7ZgbUkT.js";var _,v,y,b,x,S,C;function w(){return(w=e((()=>{h(),c(),o(),m(),r(),t(),u(),_=a(),v=({children:e})=>{let t=new l;return(0,_.jsx)(s,{client:t,children:e})},y={title:`components/Courses/SchoolTypeahead`,component:g},b=e=>{let{control:t}=d({defaultValues:{school:e.initialData}});return(0,_.jsx)(v,{children:(0,_.jsx)(g,{control:t,rules:{},testid:`school-typeahead`})})},x=b.bind({}),x.parameters={msw:[i.get(`/api/systemInfo/schools`,()=>n.json(p,{status:200}))]},S=b.bind({}),S.args={initialData:f.ucsb},S.parameters={msw:[i.get(`/api/systemInfo/schools`,()=>n.json(p,{status:200}))]},C=[`Default`,`WithInitialData`],x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`args => {
  const {
    control
  } = useForm({
    defaultValues: {
      school: args.initialData
    }
  });
  return <QueryWrapper>
      <SchoolTypeahead control={control} rules={{}} testid="school-typeahead" />
    </QueryWrapper>;
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`args => {
  const {
    control
  } = useForm({
    defaultValues: {
      school: args.initialData
    }
  });
  return <QueryWrapper>
      <SchoolTypeahead control={control} rules={{}} testid="school-typeahead" />
    </QueryWrapper>;
}`,...S.parameters?.docs?.source}}}})))()}w();export{x as Default,S as WithInitialData,C as __namedExportsOrder,y as default};