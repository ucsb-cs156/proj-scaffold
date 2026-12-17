import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{t as n}from"./react-Q1GcV6wX.js";import{c as r,s as i}from"./cookieStore-COJBJ18J.js";import{n as a,t as o}from"./http-D5NmnvVT.js";import{t as s}from"./jsx-runtime-DeHZSEgm.js";import{F as c,P as l}from"./mutation-DCVg0IG0.js";import{a as u,i as d}from"./iframe-BWXTKMoA.js";import{n as f,t as p}from"./Button-CAsGQYWC.js";import{r as m,t as h}from"./schoolFixtures-B05D0DxP.js";import{n as g,t as _}from"./coursesFixtures-BzciWsWn.js";import{n as v,t as y}from"./CourseModal-qIbhNtZT.js";var b,x,S,C,w,T,E,D;function O(){return(O=t((()=>{b=e(n(),1),g(),v(),f(),u(),c(),a(),r(),h(),x=s(),S={title:`components/Courses/CourseModal`,component:y},C=({children:e})=>{let t=new d;return(0,x.jsx)(l,{client:t,children:e})},w=e=>{let[t,n]=(0,b.useState)(!1);return(0,x.jsxs)(C,{children:[(0,x.jsx)(p,{onClick:()=>n(!0),children:`Open Modal`}),(0,x.jsx)(y,{showModal:t,toggleShowModal:n,...e})]})},T=w.bind({}),T.args={buttonText:`Create`,onSubmitAction:e=>{console.log(`Submit was clicked with data: `,e),window.alert(`Submit was clicked with data: `+JSON.stringify(e))}},T.parameters={msw:[o.get(`/api/systemInfo/schools`,()=>i.json(m,{status:200}))]},E=w.bind({}),E.args={initialContents:_.severalCourses[0],buttonText:`Update`,onSubmitAction:e=>{console.log(`Submit was clicked with data: `,e),window.alert(`Submit was clicked with data: `+JSON.stringify(e))}},E.parameters={msw:[o.get(`/api/systemInfo/schools`,()=>i.json(m,{status:200}))]},D=[`Create`,`Update`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`args => {
  const [modal, setModalState] = useState(false);
  return <QueryWrapper>
      <Button onClick={() => setModalState(true)}>Open Modal</Button>
      <CourseModal showModal={modal} toggleShowModal={setModalState} {...args} />
    </QueryWrapper>;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`args => {
  const [modal, setModalState] = useState(false);
  return <QueryWrapper>
      <Button onClick={() => setModalState(true)}>Open Modal</Button>
      <CourseModal showModal={modal} toggleShowModal={setModalState} {...args} />
    </QueryWrapper>;
}`,...E.parameters?.docs?.source}}}})))()}O();export{T as Create,E as Update,D as __namedExportsOrder,S as default};