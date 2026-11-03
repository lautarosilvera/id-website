import{o as e}from"./rolldown-runtime-DLMaRju-.js";import{n as t,t as n}from"./react-C49Qu-3M.js";import{t as r}from"./ChevronDownIcon-PxG8J1ub.js";import{c as i}from"./Loader-UAZqxsnw-LJ5w4Tjd.js";import{R as a,h as o}from"./esm-qU6T2c70.js";import{a as s,i as c,n as l,t as u,u as d}from"./ModalFooter-wxyiVBus-bNK4Vqab.js";import{a as f,i as p,n as m,r as h,t as g}from"./Value-DTgR824E-B6exX2Sr.js";import{t as _}from"./ErrorMessage-D8VaAP5m-CKwL1mYE.js";import{t as v}from"./LabelXs-oqZNqbm_-B3Ezk-ej.js";import{t as ee}from"./Subtitle-CV-2yKE4-B8d4nOD-.js";import{t as te}from"./Title-BnzYV3Is-DQwjq32i.js";import{t as y}from"./Address-BWcW3kMM-gYWg78EQ.js";import{t as b}from"./WalletInfoCard-CCfjdRyS-svW9qzAP.js";import{$ as x,D as ne}from"./privy-context-CGYR5ey7-ETFNHPIq.js";import{t as re}from"./useActiveWallet-D7SCMMU3-X799Jo-t.js";import{t as S}from"./LoadingSkeleton-BMsgO5PV-LgDRmN17.js";import{mn as C}from"./call-DfcZWt6E.js";import{t as w}from"./shared-FM0rljBt-D7J5CXI6.js";import{n as T,t as E}from"./Checkbox-D1EDeo41-CxEDeUSF.js";import{t as D}from"./ErrorBanner-BcpGRt0h-DJYsuHO2.js";import{t as O}from"./WarningBanner-ZZqCEtZK-CT_IuQ0T.js";import{t as k}from"./ExclamationCircleIcon-DCJOVe_9.js";var A=e(n());function j({title:e,titleId:t,...n},r){return A.createElement(`svg`,Object.assign({xmlns:`http://www.w3.org/2000/svg`,fill:`none`,viewBox:`0 0 24 24`,strokeWidth:1.5,stroke:`currentColor`,"aria-hidden":`true`,"data-slot":`icon`,ref:r,"aria-labelledby":t},n),e?A.createElement(`title`,{id:t},e):null,A.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3`}))}var ie=A.forwardRef(j);function M({title:e,titleId:t,...n},r){return A.createElement(`svg`,Object.assign({xmlns:`http://www.w3.org/2000/svg`,fill:`none`,viewBox:`0 0 24 24`,strokeWidth:1.5,stroke:`currentColor`,"aria-hidden":`true`,"data-slot":`icon`,ref:r,"aria-labelledby":t},n),e?A.createElement(`title`,{id:t},e):null,A.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z`}))}var ae=A.forwardRef(M),N=t();function P({title:e,titleId:t,...n},r){return A.createElement(`svg`,Object.assign({xmlns:`http://www.w3.org/2000/svg`,fill:`none`,viewBox:`0 0 24 24`,strokeWidth:1.5,stroke:`currentColor`,"aria-hidden":`true`,"data-slot":`icon`,ref:r,"aria-labelledby":t},n),e?A.createElement(`title`,{id:t},e):null,A.createElement(`path`,{strokeLinecap:`round`,strokeLinejoin:`round`,d:`M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5A3.375 3.375 0 0 0 6.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0 0 15 2.25h-1.5a2.251 2.251 0 0 0-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 0 0-9-9Z`}))}var F=A.forwardRef(P),oe=i(g)`
  cursor: pointer;
  display: inline-flex;
  gap: 8px;
  align-items: center;
  color: var(--privy-color-accent);
  svg {
    fill: var(--privy-color-accent);
  }
`,I=({iconUrl:e,value:t,symbol:n,usdValue:r,nftName:i,nftCount:a,decimals:o,$isLoading:s})=>{if(s)return(0,N.jsx)(L,{$isLoading:s});let c=t&&r&&o?function(e,t,n){let r=parseFloat(e),i=parseFloat(n);if(r===0||i===0||Number.isNaN(r)||Number.isNaN(i))return e;let a=Math.ceil(-Math.log10(.01/(i/r))),o=10**(a=Math.max(a=Math.min(a,t),1)),s=+(Math.floor(r*o)/o).toFixed(a).replace(/\.?0+$/,``);return Intl.NumberFormat(void 0,{maximumFractionDigits:t}).format(s)}(t,o,r):t;return(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(L,{$isLoading:s,children:[e&&(0,N.jsx)(z,{src:e,alt:`Token icon`}),a&&a>1?a+`x`:void 0,` `,i,c,` `,n]}),r&&(0,N.jsxs)(R,{$isLoading:s,children:[`$`,r]})]})},L=i.span`
  color: var(--privy-color-foreground);
  font-size: 0.875rem;
  font-weight: 500;
  line-height: 1.375rem;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  /**
   * @NOTE This is a code smell anti-pattern for styling components.
   * We are mixing JSX definitions with styled-components CSS definitions.
   * This is not ideal and should be refactored in the future to separate concerns.
   * This is also hard to read, as it makes it difficult to understand the structure
   * of the component and its styles by viewing the JSX.
   */

  ${S}
`,R=i.span`
  color: var(--privy-color-foreground-2);
  font-size: 12px;
  font-weight: 400;
  line-height: 18px;
  word-break: break-all;
  text-align: right;
  display: flex;
  justify-content: flex-end;

  ${S}
`,z=i.img`
  height: 14px;
  width: 14px;
  margin-right: 4px;
  object-fit: contain;
`,se=e=>{let{chain:t,transactionDetails:n,isTokenContractInfoLoading:r,symbol:i}=e,{action:a,functionName:o}=n;return(0,N.jsx)(w,{children:(0,N.jsxs)(f,{children:[a!==`transaction`&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Action`}),(0,N.jsx)(m,{children:o})]}),o===`mint`&&`args`in n&&n.args.filter((e=>e)).map(((e,n)=>(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Param ${n}`}),(0,N.jsx)(m,{children:typeof e==`string`&&C(e)?(0,N.jsx)(y,{address:e,url:t?.blockExplorers?.default?.url,showCopyIcon:!1}):e?.toString()})]},n))),o===`setApprovalForAll`&&n.operator&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Operator`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:n.operator,url:t?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),o===`setApprovalForAll`&&n.approved!==void 0&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Set approval to`}),(0,N.jsx)(m,{children:n.approved?`true`:`false`})]}),o===`transfer`||o===`transferWithMemo`||o===`transferFrom`||o===`safeTransferFrom`||o===`approve`?(0,N.jsxs)(N.Fragment,{children:[`formattedAmount`in n&&n.formattedAmount&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount`}),(0,N.jsxs)(m,{$isLoading:r,children:[n.formattedAmount,` `,i]})]}),`tokenId`in n&&n.tokenId&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token ID`}),(0,N.jsx)(m,{children:n.tokenId.toString()})]})]}):null,o===`safeBatchTransferFrom`&&(0,N.jsxs)(N.Fragment,{children:[`amounts`in n&&n.amounts&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amounts`}),(0,N.jsx)(m,{children:n.amounts.join(`, `)})]}),`tokenIds`in n&&n.tokenIds&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token IDs`}),(0,N.jsx)(m,{children:n.tokenIds.join(`, `)})]})]}),o===`approve`&&n.spender&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Spender`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:n.spender,url:t?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),(o===`transferFrom`||o===`safeTransferFrom`||o===`safeBatchTransferFrom`)&&n.transferFrom&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Transferring from`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:n.transferFrom,url:t?.blockExplorers?.default?.url,showCopyIcon:!1})})]}),(o===`transferFrom`||o===`safeTransferFrom`||o===`safeBatchTransferFrom`)&&n.transferTo&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Transferring to`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:n.transferTo,url:t?.blockExplorers?.default?.url,showCopyIcon:!1})})]})]})})},ce=({variant:e,setPreventMaliciousTransaction:t,colorScheme:n=`light`,preventMaliciousTransaction:r})=>e===`warn`?(0,N.jsx)(B,{children:(0,N.jsxs)(O,{theme:n,children:[(0,N.jsx)(`span`,{style:{fontWeight:`500`},children:`Warning: Suspicious transaction`}),(0,N.jsx)(`br`,{}),`This has been flagged as a potentially deceptive request. Approving could put your assets or funds at risk.`]})}):e===`error`?(0,N.jsx)(N.Fragment,{children:(0,N.jsxs)(B,{children:[(0,N.jsx)(D,{theme:n,children:(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`strong`,{children:`This is a malicious transaction`}),(0,N.jsx)(`br`,{}),`This transaction transfers tokens to a known malicious address. Proceeding may result in the loss of valuable assets.`]})}),(0,N.jsxs)(V,{children:[(0,N.jsx)(E,{color:`var(--privy-color-error)`,checked:!r,readOnly:!0,onClick:()=>t(!r)}),(0,N.jsx)(`span`,{children:`I understand and want to proceed anyways.`})]})]})}):null,B=i.div`
  margin-top: 1.5rem;
`,V=i.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
`,le=({transactionIndex:e,maxIndex:t})=>typeof e!=`number`||t===0?``:` (${e+1} / ${t+1})`,H=({img:e,submitError:t,prepareError:n,onClose:i,action:a,title:o,subtitle:l,to:v,tokenAddress:b,network:x,missingFunds:S,fee:C,from:w,cta:T,disabled:E,chain:D,isSubmitting:O,isPreparing:k,isTokenPriceLoading:j,isTokenContractInfoLoading:M,isSponsored:P,symbol:F,balance:L,onClick:R,transactionDetails:z,transactionIndex:B,maxIndex:V,onBack:H,chainName:U,validation:G,hasScanDetails:K,setIsScanDetailsOpen:me,preventMaliciousTransaction:he,setPreventMaliciousTransaction:ge,tokensSent:q,tokensReceived:J,isScanning:_e,isCancellable:Y,functionName:ve})=>{let{showTransactionDetails:X,setShowTransactionDetails:Z,hasMoreDetails:Q,isErc20Ish:ye}=(e=>{let[t,n]=(0,A.useState)(!1),r=!0,i=!1;return(!e||e.isErc20Ish||e.action===`transaction`)&&(r=!1),r&&(i=Object.entries(e||{}).some((([e,t])=>t&&![`action`,`isErc20Ish`,`isNFTIsh`].includes(e)))),{showTransactionDetails:t,setShowTransactionDetails:n,hasMoreDetails:r&&i,isErc20Ish:e?.isErc20Ish}})(z),$=ne(),be=ye&&M||k||j||_e;return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(c,{onClose:i,backFn:H}),e&&(0,N.jsx)(de,{children:e}),(0,N.jsxs)(te,{style:{marginTop:e?`1.5rem`:0},children:[o,(0,N.jsx)(le,{maxIndex:V,transactionIndex:B})]}),(0,N.jsx)(ee,{children:l}),(0,N.jsxs)(f,{style:{marginTop:`2rem`},children:[(!!q[0]||be)&&(0,N.jsxs)(p,{children:[J.length>0?(0,N.jsx)(g,{children:`Send`}):(0,N.jsx)(g,{children:a===`approve`?`Approval amount`:`Amount`}),(0,N.jsx)(`div`,{className:`flex flex-col`,children:q.map(((e,t)=>(0,N.jsx)(I,{iconUrl:e.iconUrl,value:ve===`setApprovalForAll`?`All`:e.value,usdValue:e.usdValue,symbol:e.symbol,nftName:e.nftName,nftCount:e.nftCount,decimals:e.decimals},t)))})]}),J.length>0&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Receive`}),(0,N.jsx)(`div`,{className:`flex flex-col`,children:J.map(((e,t)=>(0,N.jsx)(I,{iconUrl:e.iconUrl,value:e.value,usdValue:e.usdValue,symbol:e.symbol,nftName:e.nftName,nftCount:e.nftCount,decimals:e.decimals},t)))})]}),z&&`spender`in z&&z?.spender?(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Spender`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:z.spender,url:D?.blockExplorers?.default?.url})})]}):null,v&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`To`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:v,url:D?.blockExplorers?.default?.url,showCopyIcon:!0})})]}),b&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token address`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:b,url:D?.blockExplorers?.default?.url})})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Network`}),(0,N.jsx)(m,{children:x})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Estimated fee`}),(0,N.jsx)(m,{$isLoading:k||j||P===void 0,children:P?(0,N.jsxs)(fe,{children:[(0,N.jsxs)(pe,{children:[`Sponsored by `,$.name]}),(0,N.jsx)(ae,{height:16,width:16})]}):C})]}),Q&&!K&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(p,{className:`cursor-pointer`,onClick:()=>Z(!X),children:(0,N.jsxs)(h,{className:`flex items-center gap-x-1`,children:[`Details`,` `,(0,N.jsx)(r,{style:{width:`0.75rem`,marginLeft:`0.25rem`,transform:X?`rotate(180deg)`:void 0}})]})}),X&&z&&(0,N.jsx)(se,{action:a,chain:D,transactionDetails:z,isTokenContractInfoLoading:M,symbol:F})]}),K&&(0,N.jsx)(p,{children:(0,N.jsxs)(oe,{onClick:()=>me(!0),children:[(0,N.jsx)(`span`,{className:`text-color-primary`,children:`Details`}),(0,N.jsx)(ie,{height:`14px`,width:`14px`,strokeWidth:`2`})]})})]}),(0,N.jsx)(re,{}),t?(0,N.jsx)(_,{style:{marginTop:`2rem`},children:t.message}):n&&B===0?(0,N.jsx)(_,{style:{marginTop:`2rem`},children:n.shortMessage??ue}):null,(0,N.jsx)(ce,{variant:G,preventMaliciousTransaction:he,setPreventMaliciousTransaction:ge}),(0,N.jsx)(W,{$useSmallMargins:!(!n&&!t&&G!==`warn`&&G!==`error`),address:w,balance:L,errMsg:k||n||t||!S?void 0:`Add funds on ${D?.name??U} to complete transaction.`}),(0,N.jsx)(s,{style:{marginTop:`1rem`},loading:O,disabled:E||k,onClick:R,children:T}),Y&&(0,N.jsx)(d,{style:{marginTop:`1rem`},onClick:i,isSubmitting:!1,children:`Not now`}),(0,N.jsx)(u,{})]})},U=({img:e,title:t,subtitle:n,cta:i,instructions:a,network:l,blockExplorerUrl:d,isMissingFunds:h,submitError:b,parseError:x,total:S,swap:C,transactingWalletAddress:w,fee:T,balance:E,disabled:D,isSubmitting:O,isPreparing:k,isTokenPriceLoading:j,onClick:ie,onClose:M,onBack:P,isSponsored:F})=>{let I=k||j,[L,R]=(0,A.useState)(!1),z=ne();return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(c,{onClose:M,backFn:P}),e&&(0,N.jsx)(de,{children:e}),(0,N.jsx)(te,{style:{marginTop:e?`1.5rem`:0},children:t}),(0,N.jsx)(ee,{children:n}),(0,N.jsxs)(f,{style:{marginTop:`2rem`,marginBottom:`.5rem`},children:[(S||I)&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount`}),(0,N.jsx)(m,{$isLoading:I,children:S})]}),C&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Swap`}),(0,N.jsx)(m,{children:C})]}),l&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Network`}),(0,N.jsx)(m,{children:l})]}),(T||I||F!==void 0)&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Estimated fee`}),(0,N.jsx)(m,{$isLoading:I,children:F&&!I?(0,N.jsxs)(fe,{children:[(0,N.jsxs)(pe,{children:[`Sponsored by `,z.name]}),(0,N.jsx)(ae,{height:16,width:16})]}):T})]})]}),(0,N.jsx)(p,{children:(0,N.jsxs)(oe,{onClick:()=>R((e=>!e)),children:[(0,N.jsx)(`span`,{children:`Advanced`}),(0,N.jsx)(r,{height:`16px`,width:`16px`,strokeWidth:`2`,style:{transition:`all 300ms`,transform:L?`rotate(180deg)`:void 0}})]})}),L&&(0,N.jsx)(N.Fragment,{children:a.map(((e,t)=>e.type===`sol-transfer`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsxs)(v,{children:[`Transfer `,e.withSeed?`with seed`:``]})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount`}),(0,N.jsxs)(m,{children:[o({amount:e.value,decimals:e.token.decimals}),` `,e.token.symbol]})]}),!!e.toAccount&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Destination`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.toAccount,url:d})})]})]},t):e.type===`spl-transfer`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsxs)(v,{children:[`Transfer `,e.token.symbol]})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount`}),(0,N.jsx)(m,{children:e.value.toString()})]}),!!e.fromAta&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Source`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.fromAta,url:d})})]}),!!e.toAta&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Destination`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.toAta,url:d})})]}),!!e.token.address&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.token.address,url:d})})]})]},t):e.type===`ata-creation`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsx)(v,{children:`Create token account`})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Program ID`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.program,url:d})})]}),!!e.owner&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Owner`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.owner,url:d})})]})]},t):e.type===`create-account`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsxs)(v,{children:[`Create account `,e.withSeed?`with seed`:``]})}),!!e.account&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Account`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.account,url:d})})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount`}),(0,N.jsxs)(m,{children:[o({amount:e.value,decimals:9}),` SOL`]})]})]},t):e.type===`spl-init-account`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsx)(v,{children:`Initialize token account`})}),!!e.account&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Account`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.account,url:d})})]}),!!e.mint&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Mint`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mint,url:d})})]}),!!e.owner&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Owner`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.owner,url:d})})]})]},t):e.type===`spl-close-account`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsx)(v,{children:`Close token account`})}),!!e.source&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Source`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.source,url:d})})]}),!!e.destination&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Destination`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.destination,url:d})})]}),!!e.owner&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Owner`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.owner,url:d})})]})]},t):e.type===`spl-sync-native`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsx)(v,{children:`Sync native`})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Program ID`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.program,url:d})})]})]},t):e.type===`raydium-swap-base-input`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsxs)(v,{children:[`Raydium swap`,` `,e.tokenIn&&e.tokenOut?`${e.tokenIn.symbol} → ${e.tokenOut.symbol}`:``]})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount in`}),(0,N.jsx)(m,{children:e.amountIn.toString()})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Minimum amount out`}),(0,N.jsx)(m,{children:e.minimumAmountOut.toString()})]}),e.mintIn&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token in`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintIn,url:d})})]}),e.mintOut&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token out`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintOut,url:d})})]})]},t):e.type===`raydium-swap-base-output`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsxs)(v,{children:[`Raydium swap`,` `,e.tokenIn&&e.tokenOut?`${e.tokenIn.symbol} → ${e.tokenOut.symbol}`:``]})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Max amount in`}),(0,N.jsx)(m,{children:e.maxAmountIn.toString()})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount out`}),(0,N.jsx)(m,{children:e.amountOut.toString()})]}),e.mintIn&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token in`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintIn,url:d})})]}),e.mintOut&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token out`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintOut,url:d})})]})]},t):e.type===`jupiter-swap-shared-accounts-route`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsxs)(v,{children:[`Jupiter swap`,` `,e.tokenIn&&e.tokenOut?`${e.tokenIn.symbol} → ${e.tokenOut.symbol}`:``]})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`In amount`}),(0,N.jsx)(m,{children:e.inAmount.toString()})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Quoted out amount`}),(0,N.jsx)(m,{children:e.quotedOutAmount.toString()})]}),e.mintIn&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token in`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintIn,url:d})})]}),e.mintOut&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token out`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintOut,url:d})})]})]},t):e.type===`jupiter-swap-exact-out-route`?(0,N.jsxs)(G,{children:[(0,N.jsx)(p,{children:(0,N.jsxs)(v,{children:[`Jupiter swap`,` `,e.tokenIn&&e.tokenOut?`${e.tokenIn.symbol} → ${e.tokenOut.symbol}`:``]})}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Quoted in amount`}),(0,N.jsx)(m,{children:e.quotedInAmount.toString()})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Amount out`}),(0,N.jsx)(m,{children:e.outAmount.toString()})]}),e.mintIn&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token in`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintIn,url:d})})]}),e.mintOut&&(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Token out`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.mintOut,url:d})})]})]},t):(0,N.jsxs)(G,{children:[(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Program ID`}),(0,N.jsx)(m,{children:(0,N.jsx)(y,{address:e.program,url:d})})]}),(0,N.jsxs)(p,{children:[(0,N.jsx)(g,{children:`Data`}),(0,N.jsx)(m,{children:e.discriminator})]})]},t)))}),(0,N.jsx)(re,{}),b?(0,N.jsx)(_,{style:{marginTop:`2rem`},children:b.message}):x?(0,N.jsx)(_,{style:{marginTop:`2rem`},children:ue}):null,(0,N.jsx)(W,{$useSmallMargins:!(!x&&!b),title:``,address:w,balance:E,errMsg:k||x||b||!h?void 0:`Add funds on Solana to complete transaction.`}),(0,N.jsx)(s,{style:{marginTop:`1rem`},loading:O,disabled:D||k,onClick:ie,children:i}),(0,N.jsx)(u,{})]})},W=i(b)`
  ${e=>e.$useSmallMargins?`margin-top: 0.5rem;`:`margin-top: 2rem;`}
`,G=i(f)`
  margin-top: 0.5rem;
  border: 1px solid var(--privy-color-foreground-4);
  border-radius: var(--privy-border-radius-sm);
  padding: 0.5rem;
`,ue=`There was an error preparing your transaction. Your transaction request will likely fail.`,de=i.div`
  display: flex;
  width: 100%;
  justify-content: center;
  max-height: 40px;

  > img {
    object-fit: contain;
    border-radius: var(--privy-border-radius-sm);
  }
`,fe=i.span`
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
`,pe=i.span`
  font-size: 14px;
  font-weight: 500;
  color: var(--privy-color-foreground);
`,K=e=>e?.code===a.COMPLIANCE_BLOCKED,me=()=>(0,N.jsxs)(_e,{children:[(0,N.jsx)(ve,{}),(0,N.jsx)(Y,{})]}),he=({transactionError:e,chainId:t,onClose:n,onRetry:r,chainType:i,transactionHash:a})=>{let{chains:o}=x(),[s,u]=(0,A.useState)(!1),{errorCode:d,errorMessage:f}=((e,t)=>{if(t===`ethereum`)return K(e)?{errorCode:`Transaction blocked`,errorMessage:e.message}:{errorCode:e.details??e.message,errorMessage:e.shortMessage};let n=e.txSignature,r=e?.transactionMessage||`Something went wrong.`;if(Array.isArray(e.logs)){let t=e.logs.find((e=>/insufficient (lamports|funds)/gi.test(e)));t&&(r=t)}return{transactionHash:n,errorMessage:r}})(e,i),p=K(e),m=(({chains:e,chainId:t,chainType:n,transactionHash:r})=>n===`ethereum`?e.find((e=>e.id===t))?.blockExplorers?.default.url??`https://etherscan.io`:function(e,t){return`https://explorer.solana.com/tx/${e}?chain=${t}`}(r||``,t))({chains:o,chainId:t,chainType:i,transactionHash:a});return(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(c,{onClose:n}),(0,N.jsxs)(ge,{children:[(0,N.jsx)(me,{}),(0,N.jsx)(q,{children:d}),(0,N.jsx)(J,{children:p?`This transaction cannot be completed.`:`Please try again.`}),(0,N.jsxs)(Q,{children:[(0,N.jsx)(Z,{children:`Error message`}),(0,N.jsx)($,{$clickable:!1,children:f})]}),a&&(0,N.jsxs)(Q,{children:[(0,N.jsx)(Z,{children:`Transaction hash`}),(0,N.jsxs)(ye,{children:[`Copy this hash to view details about the transaction on a`,` `,(0,N.jsx)(`u`,{children:(0,N.jsx)(`a`,{href:m,children:`block explorer`})}),`.`]}),(0,N.jsxs)($,{$clickable:!0,onClick:async()=>{await navigator.clipboard.writeText(a),u(!0)},children:[a,(0,N.jsx)(Se,{clicked:s})]})]}),!p&&(0,N.jsx)(X,{onClick:()=>r({resetNonce:!!a}),children:`Retry transaction`})]}),(0,N.jsx)(l,{})]})},ge=i.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`,q=i.span`
  color: var(--privy-color-foreground);
  font-size: 1.125rem;
  font-weight: 500;
  line-height: 1.25rem; /* 111.111% */
  text-align: center;
  margin: 10px;
`,J=i.span`
  margin-top: 4px;
  margin-bottom: 10px;
  color: var(--privy-color-foreground-3);
  text-align: center;

  font-size: 0.875rem;
  font-style: normal;
  font-weight: 400;
  line-height: 20px; /* 142.857% */
  letter-spacing: -0.008px;
`,_e=i.div`
  position: relative;
  width: 60px;
  height: 60px;
  margin: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
`,Y=i(k)`
  position: absolute;
  width: 35px;
  height: 35px;
  color: var(--privy-color-error);
`,ve=i.div`
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background-color: var(--privy-color-error);
  opacity: 0.1;
`,X=i(s)`
  && {
    margin-top: 24px;
  }
  transition:
    color 350ms ease,
    background-color 350ms ease;
`,Z=i.span`
  width: 100%;
  text-align: left;
  font-size: 0.825rem;
  color: var(--privy-color-foreground);
  padding: 4px;
`,Q=i.div`
  width: 100%;
  margin: 5px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`,ye=i.text`
  position: relative;
  width: 100%;
  padding: 5px;
  font-size: 0.8rem;
  color: var(--privy-color-foreground-3);
  text-align: left;
  overflow-wrap: break-word;
`,$=i.span`
  position: relative;
  width: 100%;
  background-color: var(--privy-color-background-2);
  padding: 8px 12px;
  border-radius: 10px;
  margin-top: 5px;
  font-size: 14px;
  color: var(--privy-color-foreground-3);
  text-align: left;
  overflow-wrap: break-word;
  ${e=>e.$clickable&&`cursor: pointer;
  transition: background-color 0.3s;
  padding-right: 45px;

  &:hover {
    background-color: var(--privy-color-foreground-4);
  }`}
`,be=i(F)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`,xe=i(T)`
  position: absolute;
  top: 13px;
  right: 13px;
  width: 24px;
  height: 24px;
`,Se=({clicked:e})=>(0,N.jsx)(e?xe:be,{});export{U as n,he as r,H as t};