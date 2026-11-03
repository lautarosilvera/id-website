import{o as e}from"./rolldown-runtime-DLMaRju-.js";import{n as t,t as n}from"./react-C49Qu-3M.js";import{r}from"./esm-n2lWo7kz.js";import{t as i}from"./createLucideIcon-C2kAQOAV.js";import{c as a}from"./Loader-UAZqxsnw-LJ5w4Tjd.js";import{jn as o,tr as s}from"./call-DfcZWt6E.js";import{k as c}from"./esm-qU6T2c70.js";import{t as l}from"./CopyToClipboard-i_OQSBJr-COccHdjb.js";import{r as u}from"./Layouts-BMRfo5hw-CfNK8BBF.js";import{n as d,t as f}from"./JsonTree-BHzNC-ic-CnIFXz22.js";import{a as p,l as m}from"./SolanaWalletConnector-DlyutzAs-CD7iz6gg.js";import{$ as h,i as g,j as _,r as v}from"./privy-context-CGYR5ey7-ETFNHPIq.js";import{n as y}from"./modal-context-BPfZIWOm-Cp5ihOqX.js";import{t as b}from"./ScreenLayout--i2oHiBU-BPQIMbyr.js";var x=i(`square-pen`,[[`path`,{d:`M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7`,key:`1m0v6g`}],[`path`,{d:`M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z`,key:`ohrbg2`}]]),S=t(),C=e(n(),1),w=a.img`
  && {
    height: ${e=>e.size===`sm`?`65px`:`140px`};
    width: ${e=>e.size===`sm`?`65px`:`140px`};
    border-radius: 16px;
    margin-bottom: 12px;
  }
`,T=e=>{if(!s(e))return e;try{let t=o(e);return t.includes(`�`)?e:t}catch{return e}},E=e=>{try{let t=r.decode(e),n=new TextDecoder().decode(t);return n.includes(`�`)?e:n}catch{return e}},D=e=>{let{types:t,primaryType:n,...r}=e.typedData;return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(M,{data:r}),(0,S.jsx)(l,{text:(i=e.typedData,JSON.stringify(i,null,2)),itemName:`full payload to clipboard`}),` `]});var i},O=({method:e,messageData:t,copy:n,iconUrl:r,isLoading:i,success:a,walletProxyIsLoading:o,errorMessage:s,isCancellable:c,onSign:l,onCancel:d,onClose:f})=>(0,S.jsx)(b,{title:n.title,subtitle:n.description,showClose:!0,onClose:f,icon:x,iconVariant:`subtle`,helpText:s?(0,S.jsx)(j,{children:s}):void 0,primaryCta:{label:n.buttonText,onClick:l,disabled:i||a||o,loading:i},secondaryCta:c?{label:`Not now`,onClick:d,disabled:i||a||o}:void 0,watermark:!0,children:(0,S.jsxs)(u,{children:[r?(0,S.jsx)(w,{style:{alignSelf:`center`},size:`sm`,src:r,alt:`app image`}):null,(0,S.jsxs)(A,{children:[e===`personal_sign`&&(0,S.jsx)(N,{children:T(t)}),e===`eth_signTypedData_v4`&&(0,S.jsx)(D,{typedData:t}),e===`solana_signMessage`&&(0,S.jsx)(N,{children:E(t)})]})]})}),k={component:()=>{let{authenticated:e}=g(),{initializeWalletProxy:t,closePrivyModal:n}=h(),{navigate:r,data:i,onUserCloseViaDialogOrKeybindRef:a}=y(),[o,s]=(0,C.useState)(!0),[l,u]=(0,C.useState)(``),[d,f]=(0,C.useState)(),[b,x]=(0,C.useState)(null),[w,T]=(0,C.useState)(!1);(0,C.useEffect)((()=>{e||r(`LandingScreen`)}),[e]),(0,C.useEffect)((()=>{t(_).then((e=>{s(!1),e||(u(`An error has occurred, please try again.`),f(new m(new p(l,c.E32603_DEFAULT_INTERNAL_ERROR.eipCode))))}))}),[]);let{method:E,data:D,confirmAndSign:k,onSuccess:A,onFailure:j,uiOptions:M}=i.signMessage,N={title:M?.title||`Sign message`,description:M?.description||`Signing this message will not cost you any fees.`,buttonText:M?.buttonText||`Sign and continue`},P=e=>{e?A(e):j(d||new m(new p(`The user rejected the request.`,c.E4001_USER_REJECTED_REQUEST.eipCode))),n({shouldCallAuthOnSuccess:!1}),setTimeout((()=>{x(null),u(``),f(void 0)}),200)};return a.current=()=>{P(b)},(0,S.jsx)(O,{method:E,messageData:D,copy:N,iconUrl:M?.iconUrl&&typeof M.iconUrl==`string`?M.iconUrl:void 0,isLoading:w,success:b!==null,walletProxyIsLoading:o,errorMessage:l,isCancellable:M?.isCancellable,onSign:async()=>{T(!0),u(``);try{let e=await k();x(e),T(!1),setTimeout((()=>{P(e)}),v)}catch(e){console.error(e),u(`An error has occurred, please try again.`),f(new m(new p(l,c.E32603_DEFAULT_INTERNAL_ERROR.eipCode))),T(!1)}},onCancel:()=>P(null),onClose:()=>P(b)})}},A=a.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
`,j=a.p`
  && {
    margin: 0;
    width: 100%;
    text-align: center;
    color: var(--privy-color-error-dark);
    font-size: 14px;
    line-height: 22px;
  }
`,M=a(f)`
  margin-top: 0;
`,N=a(d)`
  margin-top: 0;
`;export{k as SignRequestScreen,k as default,O as SignRequestView};