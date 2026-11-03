import{o as e}from"./rolldown-runtime-DLMaRju-.js";import{n as t,t as n}from"./react-C49Qu-3M.js";import{t as r}from"./circle-check-big-CMsSSU9Z.js";import{t as i}from"./fingerprint-pattern-CnPaVyOt.js";import{t as a}from"./createLucideIcon-C2kAQOAV.js";import{c as o,r as s,s as c}from"./Loader-UAZqxsnw-LJ5w4Tjd.js";import{n as l,t as u}from"./TodoList-DnyULl18-rFDoXGs0.js";import{f as d,s as f}from"./errors-BQ3N-RVt-CZPAWCgC.js";import{$ as p,i as m}from"./privy-context-CGYR5ey7-ETFNHPIq.js";import{n as h}from"./modal-context-BPfZIWOm-Cp5ihOqX.js";import{i as g}from"./useWallets-G4slvEFn-CjekSQid.js";import{t as _}from"./ScreenLayout--i2oHiBU-BPQIMbyr.js";var v=a(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),y=t(),b=e(n(),1),x=({passkeys:e,name:t,isLoading:n,errorReason:a,success:o,expanded:s,onLinkPasskey:c,onUnlinkPasskey:l,onExpand:u,onBack:d,onClose:f})=>o?(0,y.jsx)(_,{title:`Passkeys updated`,icon:r,iconVariant:`success`,primaryCta:{label:`Done`,onClick:f},onClose:f,watermark:!0}):s?(0,y.jsx)(_,{icon:i,title:`Your passkeys`,onBack:d,onClose:f,watermark:!0,children:(0,y.jsx)(E,{passkeys:e,expanded:s,onUnlink:l,onExpand:u})}):(0,y.jsxs)(_,{icon:i,title:`Set up passkey verification`,subtitle:`Verify with passkey`,primaryCta:{label:`Add new passkey`,onClick:c,loading:n},onClose:f,watermark:!0,helpText:a||void 0,children:[e.length===0?(0,y.jsx)(D,{}):(0,y.jsx)(S,{children:(0,y.jsx)(E,{passkeys:e,expanded:s,onUnlink:l,onExpand:u})}),t?(0,y.jsxs)(C,{children:[(0,y.jsx)(w,{children:`New Passkey Name`}),(0,y.jsx)(T,{children:t})]}):null]}),S=o.div`
  margin-bottom: 0.75rem;
`,C=o.div`
  margin-top: 0.25rem;
`,w=o.div`
  color: var(--privy-color-foreground-2);
  font-size: 0.75rem;
  font-weight: 500;
  line-height: 1rem;
  margin-bottom: 0.25rem;
`,T=o.div`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  line-height: 1.25rem;
`,E=({passkeys:e,expanded:t,onUnlink:n,onExpand:r})=>{let[i,a]=(0,b.useState)([]),o=t?e.length:2;return(0,y.jsxs)(`div`,{children:[(0,y.jsx)(N,{children:`Your passkeys`}),(0,y.jsxs)(M,{children:[e.slice(0,o).map((e=>{return(0,y.jsxs)(I,{children:[(0,y.jsxs)(`div`,{children:[(0,y.jsx)(P,{children:(t=e,t.authenticatorName?t.createdWithBrowser?`${t.authenticatorName} on ${t.createdWithBrowser}`:t.authenticatorName:t.createdWithBrowser?t.createdWithOs?`${t.createdWithBrowser} on ${t.createdWithOs}`:`${t.createdWithBrowser}`:`Unknown device`)}),(0,y.jsxs)(F,{children:[`Last used:`,` `,(e.latestVerifiedAt??e.firstVerifiedAt)?.toLocaleString()??`N/A`]})]}),(0,y.jsx)(R,{disabled:i.includes(e.credentialId),onClick:()=>(async e=>{a((t=>t.concat([e]))),await n(e),a((t=>t.filter((t=>t!==e))))})(e.credentialId),children:i.includes(e.credentialId)?(0,y.jsx)(s,{}):(0,y.jsx)(v,{size:16})})]},e.credentialId);var t})),e.length>2&&!t&&(0,y.jsx)(j,{onClick:r,children:`View all`})]})]})},D=()=>(0,y.jsxs)(u,{style:{color:`var(--privy-color-foreground)`},children:[(0,y.jsx)(l,{children:`Verify with Touch ID, Face ID, PIN, or hardware key`}),(0,y.jsx)(l,{children:`Takes seconds to set up and use`}),(0,y.jsx)(l,{children:`Use your passkey to verify transactions and login to your account`})]}),O={component:()=>{let{user:e}=m(),{unlink:t}=g(),{linkWithPasskey:n,closePrivyModal:r}=p(),{data:i}=h(),a=e?.linkedAccounts.filter((e=>e.type===`passkey`)),[o,s]=(0,b.useState)(!1),[c,l]=(0,b.useState)(``),[u,_]=(0,b.useState)(!1),[v,S]=(0,b.useState)(!1);return(0,b.useEffect)((()=>{a.length===0&&S(!1)}),[a.length]),(0,y.jsx)(x,{passkeys:a,name:i?.passkeyAuthModalData?.name,isLoading:o,errorReason:c,success:u,expanded:v,onLinkPasskey:()=>{s(!0),n({name:i?.passkeyAuthModalData?.name}).then((()=>_(!0))).catch((e=>{if(e instanceof d){if(e.privyErrorCode===f.CANNOT_LINK_MORE_OF_TYPE)return void l(`Cannot link more passkeys to account.`);if(e.privyErrorCode===f.PASSKEY_NOT_ALLOWED)return void l(`Passkey request timed out or rejected by user.`)}l(`Unknown error occurred.`)})).finally((()=>{s(!1)}))},onUnlinkPasskey:async e=>(s(!0),await t({credentialId:e}).then((()=>_(!0))).catch((e=>{e instanceof d&&e.privyErrorCode===f.MISSING_MFA_CREDENTIALS?l(`Cannot unlink a passkey enrolled in MFA`):l(`Unknown error occurred.`)})).finally((()=>{s(!1)}))),onExpand:()=>S(!0),onBack:()=>S(!1),onClose:()=>r()})}},k=o.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 180px;
  height: 90px;
  border-radius: 50%;
  svg + svg {
    margin-left: 12px;
  }
  > svg {
    z-index: 2;
    color: var(--privy-color-accent) !important;
    stroke: var(--privy-color-accent) !important;
    fill: var(--privy-color-accent) !important;
  }
`,A=c`
  && {
    width: 100%;
    font-size: 0.875rem;
    line-height: 1rem;

    /* Tablet and Up */
    @media (min-width: 440px) {
      font-size: 14px;
    }

    display: flex;
    gap: 12px;
    justify-content: center;

    padding: 6px 8px;
    background-color: var(--privy-color-background);
    transition: background-color 200ms ease;
    color: var(--privy-color-accent) !important;

    :focus {
      outline: none;
      box-shadow: none;
    }
  }
`,j=o.button`
  ${A}
`,M=o.div`
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  padding: 0.5rem 0 0;
  flex-grow: 1;
  width: 100%;
`,N=o.div`
  line-height: 20px;
  height: 20px;
  font-size: 1em;
  font-weight: 450;
  display: flex;
  justify-content: flex-start;
  width: 100%;
`,P=o.div`
  font-size: 1em;
  line-height: 1.3em;
  font-weight: 500;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`,F=o.div`
  font-size: 0.875rem;
  line-height: 1rem;
  color: var(--privy-color-foreground-2);
  padding: 0.2em 0;
`,I=o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1em;
  gap: 10px;
  font-size: 0.875rem;
  line-height: 1rem;
  text-align: left;
  border-radius: 8px;
  border: 1px solid var(--privy-color-border-default) !important;
  width: 100%;
  height: 5em;
`,L=c`
  :focus,
  :hover,
  :active {
    outline: none;
  }
  display: flex;
  width: 2em;
  height: 2em;
  justify-content: center;
  align-items: center;
  svg {
    color: var(--privy-color-error);
  }
  svg:hover {
    color: var(--privy-color-foreground-3);
  }
`,R=o.button`
  ${L}
`;export{x as i,j as n,k as r,O as t};