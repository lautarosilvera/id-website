import{o as e}from"./rolldown-runtime-DLMaRju-.js";import{n as t,t as n}from"./react-C49Qu-3M.js";import{t as r}from"./ShieldCheckIcon-D-pGPMcs.js";import{c as i,s as a}from"./Loader-UAZqxsnw-LJ5w4Tjd.js";import{$ as o,a as s,i as c}from"./privy-context-CGYR5ey7-ETFNHPIq.js";import{a as l}from"./ModalFooter-wxyiVBus-bNK4Vqab.js";import{a as u}from"./Layouts-BMRfo5hw-CfNK8BBF.js";import{a as d,h as f,i as p,p as m,s as h}from"./shared-DB6PJ3Cb-CpUDyOUc.js";import{S as g}from"./index-BbTBi4U5-BIQgYIko.js";import{p as _}from"./errors-BQ3N-RVt-CZPAWCgC.js";import{n as v}from"./modal-context-BPfZIWOm-Cp5ihOqX.js";import{t as y}from"./Screen-DmdSrbMD-C2MDREvE.js";var b=t(),x=e(n(),1),S={component:()=>{let[e,t]=(0,x.useState)(!0),{authenticated:n,user:i}=c(),{walletProxy:a,closePrivyModal:l,createAnalyticsEvent:S,client:E}=o(),{navigate:D,data:O,onUserCloseViaDialogOrKeybindRef:k}=v(),[A,j]=(0,x.useState)(void 0),[M,N]=(0,x.useState)(``),[P,F]=(0,x.useState)(!1),{entropyId:I,entropyIdVerifier:L,onCompleteNavigateTo:R,onSuccess:z,onFailure:B}=O.recoverWallet,V=(e=`User exited before their wallet could be recovered`)=>{l({shouldCallAuthOnSuccess:!1}),B(typeof e==`string`?new _(e):e)};return k.current=V,(0,x.useEffect)((()=>{if(!n)return V(`User must be authenticated and have a Privy wallet before it can be recovered`)}),[n]),(0,b.jsxs)(y,{children:[(0,b.jsx)(y.Header,{icon:r,title:`Enter your password`,subtitle:`Please provision your account on this new device. To continue, enter your recovery password.`,showClose:!0,onClose:V}),(0,b.jsx)(y.Body,{children:(0,b.jsx)(C,{children:(0,b.jsxs)(`div`,{children:[(0,b.jsxs)(p,{children:[(0,b.jsx)(d,{type:e?`password`:`text`,onChange:e=>(e=>{e&&j(e)})(e.target.value),disabled:P,style:{paddingRight:`2.3rem`}}),(0,b.jsx)(f,{style:{right:`0.75rem`},children:e?(0,b.jsx)(m,{onClick:()=>t(!1)}):(0,b.jsx)(h,{onClick:()=>t(!0)})})]}),!!M&&(0,b.jsx)(w,{children:M})]})})}),(0,b.jsxs)(y.Footer,{children:[(0,b.jsx)(y.HelpText,{children:(0,b.jsxs)(u,{children:[(0,b.jsx)(`h4`,{children:`Why is this necessary?`}),(0,b.jsx)(`p`,{children:`You previously set a password for this wallet. This helps ensure only you can access it`})]})}),(0,b.jsx)(y.Actions,{children:(0,b.jsx)(T,{loading:P||!a,disabled:!A,onClick:async()=>{F(!0);let e=await E.getAccessToken(),t=s(i,I);if(!e||!t||A===null)return V(`User must be authenticated and have a Privy wallet before it can be recovered`);try{S({eventName:`embedded_wallet_recovery_started`,payload:{walletAddress:t.address}}),await a?.recover({accessToken:e,entropyId:I,entropyIdVerifier:L,recoveryPassword:A}),N(``),R?D(R):l({shouldCallAuthOnSuccess:!1}),z?.(t),S({eventName:`embedded_wallet_recovery_completed`,payload:{walletAddress:t.address}})}catch(e){g(e)?N(`Invalid recovery password, please try again.`):N(`An error has occurred, please try again.`)}finally{F(!1)}},$hideAnimations:!I&&P,children:`Recover your account`})}),(0,b.jsx)(y.Watermark,{})]})]})}},C=i.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`,w=i.div`
  line-height: 20px;
  height: 20px;
  font-size: 13px;
  color: var(--privy-color-error);
  text-align: left;
  margin-top: 0.5rem;
`,T=i(l)`
  ${({$hideAnimations:e})=>e&&a`
      && {
        /* Remove animations because the recoverWallet task on the iframe partially
           blocks the renderer, so the animation stutters and doesn't look good */
        transition: none;
      }
    `}
`;export{S as PasswordRecoveryScreen,S as default};