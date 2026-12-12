import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{t as n}from"./react-Q1GcV6wX.js";import{t as r}from"./jsx-runtime-DeHZSEgm.js";import{n as i,t as a}from"./Button-CAsGQYWC.js";import{n as o,t as s}from"./SubConceptModal-C6VWZwSL.js";import{n as c,t as l}from"./subConceptsFixtures-pFYcLxVh.js";var u,d,f,p,m,h,g;function _(){return(_=t((()=>{u=e(n(),1),i(),o(),l(),d=r(),f={title:`components/Concept/SubConceptModal`,component:s},p=e=>{let[t,n]=(0,u.useState)(!1);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{onClick:()=>n(!0),children:`Open Modal`}),(0,d.jsx)(s,{showModal:t,toggleShowModal:n,...e})]})},m=p.bind({}),m.args={initialContents:{parentId:1,parentLabel:`Variables`},buttonText:`Create`,onSubmitAction:e=>{console.log(`Submit was clicked with data: `,e),window.alert(`Submit was clicked with data: `+JSON.stringify(e))}},h=p.bind({}),h.args={initialContents:c.severalSubConcepts[0],buttonText:`Update`,modalTitle:`Update SubConcept`,onSubmitAction:e=>{console.log(`Submit was clicked with data: `,e),window.alert(`Submit was clicked with data: `+JSON.stringify(e))}},g=[`Create`,`Update`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`args => {
  const [modal, setModalState] = useState(false);
  return <>
      <Button onClick={() => setModalState(true)}>Open Modal</Button>
      <SubConceptModal showModal={modal} toggleShowModal={setModalState} {...args} />
    </>;
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`args => {
  const [modal, setModalState] = useState(false);
  return <>
      <Button onClick={() => setModalState(true)}>Open Modal</Button>
      <SubConceptModal showModal={modal} toggleShowModal={setModalState} {...args} />
    </>;
}`,...h.parameters?.docs?.source}}}})))()}_();export{m as Create,h as Update,g as __namedExportsOrder,f as default};