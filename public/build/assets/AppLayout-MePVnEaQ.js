import{b as M,r as c,j as s,a as F,L as P}from"./app-_S4ZUjNj.js";const Q=[{section:"الرئيسية",items:[{href:"/dashboard",label:"لوحة التحكم",icon:"📊",module:"dashboard"}]},{section:"إدارة الأعمال والمشاريع",items:[{href:"/projects",label:"المشاريع والتثمين",icon:"🏗️",module:"projects",subItems:[{href:"/projects",label:"قائمة المشاريع الفعالة",icon:"📊"},{href:"/estimation",label:"الهندسة والتقدير والتثمين",icon:"📐"}]},{href:"/procurement",label:"المشتريات والمخازن",icon:"📦",module:"procurement",subItems:[{href:"/procurement",label:"طلبات وتوريد المواد",icon:"📝"},{href:"/procurement",label:"اعتمادات المواد (Submittals)",icon:"📋"},{href:"/procurement",label:"إدارة المستودعات والمخازن",icon:"🏢"}]}]},{section:"العمليات والمالية",items:[{href:"/finance",label:"المالية والمستخلصات",icon:"💰",module:"finance",subItems:[{href:"/finance",label:"مستخلصات العميل",icon:"📄"},{href:"/finance",label:"مصروفات وتكاليف المشاريع",icon:"🧾"},{href:"/finance",label:"التدفق النقدي والربحية",icon:"📈"}]},{href:"/subcontractors",label:"مقاولو الباطن",icon:"🤝",module:"subcontractors",subItems:[{href:"/subcontractors",label:"قائمة المقاولين",icon:"🏢"},{href:"/subcontractors",label:"مستخلصات مقاولي الباطن",icon:"📄"}]},{href:"/labor",label:"العمالة اليومية",icon:"👷",module:"labor"},{href:"/hr",label:"الموارد البشرية والرواتب",icon:"👨‍💼",module:"hr"},{href:"/maintenance",label:"الصيانة والتشغيل",icon:"🔧",module:"maintenance"}]},{section:"الإدارة",items:[{href:"/settings",label:"الإعدادات والصلاحيات",icon:"⚙️",module:"settings"}]}];function V({isOpen:e,onClose:t}){var u;const{url:r,props:n}=M(),o=(u=n.auth)==null?void 0:u.user,a=(o==null?void 0:o.role)||"admin",[i,d]=c.useState({"/projects":!0,"/procurement":!0,"/finance":!0,"/subcontractors":!0}),p=m=>{d(l=>({...l,[m]:!l[m]}))};return s.jsxs("aside",{className:`sidebar ${e?"open":""}`,children:[s.jsxs("div",{className:"sidebar-logo",style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"1rem"},children:[s.jsx("div",{style:{display:"flex",alignItems:"center",width:"80%"},children:s.jsx("img",{src:"/logo.jpg",alt:"Alrayq Logo",style:{width:"100%",maxHeight:"42px",objectFit:"contain",borderRadius:"4px"}})}),t&&s.jsx("button",{className:"sidebar-close-btn",onClick:t,style:{display:"none",background:"none",border:"none",color:"var(--text-primary)",fontSize:"1.25rem",cursor:"pointer"},children:"✕"})]}),s.jsx("nav",{className:"sidebar-nav",children:Q.map(m=>s.jsxs("div",{children:[s.jsx("div",{className:"sidebar-section-title",children:m.section}),m.items.map(l=>{var N;const f=l.subItems&&l.subItems.length>0,b=!!i[l.href],v=r===l.href||r.startsWith(l.href)&&l.href!=="/";return s.jsxs("div",{style:{marginBottom:"0.25rem"},children:[s.jsxs("div",{className:`nav-item ${v?"active":""}`,onClick:()=>{f?p(l.href):F.visit(l.href)},style:{cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem"},children:[s.jsx("span",{className:"nav-icon",children:l.icon}),s.jsx("span",{children:l.label})]}),f&&s.jsx("span",{style:{fontSize:"0.65rem",transition:"transform 0.25s ease",transform:b?"rotate(180deg)":"rotate(0deg)",opacity:.5,color:"#93c5fd"},children:"▼"})]}),f&&b&&s.jsx("div",{className:"nav-sub-menu",children:(N=l.subItems)==null?void 0:N.map((x,C)=>{const z=r===x.href;return s.jsxs(P,{href:x.href,onClick:()=>{t&&t()},className:`nav-sub-item ${z?"active":""}`,children:[s.jsx("span",{style:{fontSize:"0.85rem"},children:x.icon}),s.jsx("span",{children:x.label})]},C)})})]},l.href)})]},m.section))}),s.jsx("div",{className:"sidebar-footer",children:s.jsxs("div",{style:{padding:"0.75rem 1rem",background:"linear-gradient(135deg, rgba(197,155,39,0.15), rgba(161,126,27,0.08))",borderRadius:"10px",border:"1px solid rgba(197,155,39,0.3)",boxShadow:"0 2px 10px rgba(0,0,0,0.2)"},children:[s.jsxs("div",{style:{fontSize:"0.65rem",color:"rgba(245,158,11,0.85)",marginBottom:"0.3rem",display:"flex",alignItems:"center",gap:"0.4rem"},children:[s.jsx("span",{style:{display:"inline-block",width:"6px",height:"6px",borderRadius:"50%",background:"#34d399",boxShadow:"0 0 6px #34d399"}}),a==="admin"?"مدير النظام (كامل الصلاحيات)":"مستخدم (صلاحيات مخصصة)"]}),s.jsx("div",{style:{fontSize:"0.75rem",color:"rgba(255,255,255,0.85)",fontWeight:700},children:"🏗️ شركة الرايق للمقاولات"})]})})]})}let G={data:""},J=e=>{if(typeof window=="object"){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||G},X=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,ee=/\/\*[^]*?\*\/|  +/g,W=/\n+/g,k=(e,t)=>{let r="",n="",o="";for(let a in e){let i=e[a];a[0]=="@"?a[1]=="i"?r=a+" "+i+";":n+=a[1]=="f"?k(i,a):a+"{"+k(i,a[1]=="k"?"":t)+"}":typeof i=="object"?n+=k(i,t?t.replace(/([^,])+/g,d=>a.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,p=>/&/.test(p)?p.replace(/&/g,d):d?d+" "+p:p)):a):i!=null&&(a=a[1]=="-"?a:a.replace(/[A-Z]/g,"-$&").toLowerCase(),o+=k.p?k.p(a,i):a+":"+i+";")}return r+(t&&o?t+"{"+o+"}":o)+n},w={},B=e=>{if(typeof e=="object"){let t="";for(let r in e)t+=r+B(e[r]);return t}return e},te=(e,t,r,n,o)=>{let a=B(e),i=w[a]||(w[a]=(p=>{let u=0,m=11;for(;u<p.length;)m=101*m+p.charCodeAt(u++)>>>0;return"go"+m})(a));if(!w[i]){let p=a!==e?e:(u=>{let m,l,f=[{}];for(;m=X.exec(u.replace(ee,""));)m[4]?f.shift():m[3]?(l=m[3].replace(W," ").trim(),f.unshift(f[0][l]=f[0][l]||{})):f[0][m[1]]=m[2].replace(W," ").trim();return f[0]})(e);w[i]=k(o?{["@keyframes "+i]:p}:p,r?"":"."+i)}let d=r&&w.g;return r&&(w.g=w[i]),((p,u,m,l)=>{l?u.data=u.data.replace(l,p):u.data.indexOf(p)===-1&&(u.data=m?p+u.data:u.data+p)})(w[i],t,n,d),i},re=(e,t,r)=>e.reduce((n,o,a)=>{let i=t[a];if(i&&i.call){let d=i(r),p=d&&d.props&&d.props.className||/^go/.test(d)&&d;i=p?"."+p:d&&typeof d=="object"?d.props?"":k(d,""):d===!1?"":d}return n+o+(i??"")},"");function D(e){let t=this||{},r=e.call?e(t.p):e;return te(r.unshift?r.raw?re(r,[].slice.call(arguments,1),t.p):r.reduce((n,o)=>Object.assign(n,o&&o.call?o(t.p):o),{}):r,J(t.target),t.g,t.o,t.k)}let H,_,L;D.bind({g:1});let j=D.bind({k:1});function ae(e,t,r,n){k.p=t,H=e,_=r,L=n}function S(e,t){let r=this||{};return function(){let n=arguments;function o(a,i){let d=Object.assign({},a),p=d.className||o.className;r.p=Object.assign({theme:_&&_()},d),r.o=/go\d/.test(p),d.className=D.apply(r,n)+(p?" "+p:"");let u=e;return e[0]&&(u=d.as||e,delete d.as),L&&u[0]&&L(d),H(u,d)}return t?t(o):o}}var se=e=>typeof e=="function",O=(e,t)=>se(e)?e(t):e,ie=(()=>{let e=0;return()=>(++e).toString()})(),U=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),ne=20,T="default",q=(e,t)=>{let{toastLimit:r}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,r)};case 1:return{...e,toasts:e.toasts.map(i=>i.id===t.toast.id?{...i,...t.toast}:i)};case 2:let{toast:n}=t;return q(e,{type:e.toasts.find(i=>i.id===n.id)?1:0,toast:n});case 3:let{toastId:o}=t;return{...e,toasts:e.toasts.map(i=>i.id===o||o===void 0?{...i,dismissed:!0,visible:!1}:i)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(i=>i.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let a=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(i=>({...i,pauseDuration:i.pauseDuration+a}))}}},A=[],Y={toasts:[],pausedAt:void 0,settings:{toastLimit:ne}},y={},Z=(e,t=T)=>{y[t]=q(y[t]||Y,e),A.forEach(([r,n])=>{r===t&&n(y[t])})},K=e=>Object.keys(y).forEach(t=>Z(e,t)),oe=e=>Object.keys(y).find(t=>y[t].toasts.some(r=>r.id===e)),R=(e=T)=>t=>{Z(t,e)},le={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},de=(e={},t=T)=>{let[r,n]=c.useState(y[t]||Y),o=c.useRef(y[t]);c.useEffect(()=>(o.current!==y[t]&&n(y[t]),A.push([t,n]),()=>{let i=A.findIndex(([d])=>d===t);i>-1&&A.splice(i,1)}),[t]);let a=r.toasts.map(i=>{var d,p,u;return{...e,...e[i.type],...i,removeDelay:i.removeDelay||((d=e[i.type])==null?void 0:d.removeDelay)||(e==null?void 0:e.removeDelay),duration:i.duration||((p=e[i.type])==null?void 0:p.duration)||(e==null?void 0:e.duration)||le[i.type],style:{...e.style,...(u=e[i.type])==null?void 0:u.style,...i.style}}});return{...r,toasts:a}},ce=(e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(r==null?void 0:r.id)||ie()}),E=e=>(t,r)=>{let n=ce(t,e,r);return R(n.toasterId||oe(n.id))({type:2,toast:n}),n.id},g=(e,t)=>E("blank")(e,t);g.error=E("error");g.success=E("success");g.loading=E("loading");g.custom=E("custom");g.dismiss=(e,t)=>{let r={type:3,toastId:e};t?R(t)(r):K(r)};g.dismissAll=e=>g.dismiss(void 0,e);g.remove=(e,t)=>{let r={type:4,toastId:e};t?R(t)(r):K(r)};g.removeAll=e=>g.remove(void 0,e);g.promise=(e,t,r)=>{let n=g.loading(t.loading,{...r,...r==null?void 0:r.loading});return typeof e=="function"&&(e=e()),e.then(o=>{let a=t.success?O(t.success,o):void 0;return a?g.success(a,{id:n,...r,...r==null?void 0:r.success}):g.dismiss(n),o}).catch(o=>{let a=t.error?O(t.error,o):void 0;a?g.error(a,{id:n,...r,...r==null?void 0:r.error}):g.dismiss(n)}),e};var pe=1e3,me=(e,t="default")=>{let{toasts:r,pausedAt:n}=de(e,t),o=c.useRef(new Map).current,a=c.useCallback((l,f=pe)=>{if(o.has(l))return;let b=setTimeout(()=>{o.delete(l),i({type:4,toastId:l})},f);o.set(l,b)},[]);c.useEffect(()=>{if(n)return;let l=Date.now(),f=r.map(b=>{if(b.duration===1/0)return;let v=(b.duration||0)+b.pauseDuration-(l-b.createdAt);if(v<0){b.visible&&g.dismiss(b.id);return}return setTimeout(()=>g.dismiss(b.id,t),v)});return()=>{f.forEach(b=>b&&clearTimeout(b))}},[r,n,t]);let i=c.useCallback(R(t),[t]),d=c.useCallback(()=>{i({type:5,time:Date.now()})},[i]),p=c.useCallback((l,f)=>{i({type:1,toast:{id:l,height:f}})},[i]),u=c.useCallback(()=>{n&&i({type:6,time:Date.now()})},[n,i]),m=c.useCallback((l,f)=>{let{reverseOrder:b=!1,gutter:v=8,defaultPosition:N}=f||{},x=r.filter(h=>(h.position||N)===(l.position||N)&&h.height),C=x.findIndex(h=>h.id===l.id),z=x.filter((h,I)=>I<C&&h.visible).length;return x.filter(h=>h.visible).slice(...b?[z+1]:[0,z]).reduce((h,I)=>h+(I.height||0)+v,0)},[r]);return c.useEffect(()=>{r.forEach(l=>{if(l.dismissed)a(l.id,l.removeDelay);else{let f=o.get(l.id);f&&(clearTimeout(f),o.delete(l.id))}})},[r,a]),{toasts:r,handlers:{updateHeight:p,startPause:d,endPause:u,calculateOffset:m}}},ue=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,fe=j`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,be=j`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,he=S("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${ue} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${fe} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${be} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,ge=j`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,xe=S("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${ge} 1s linear infinite;
`,ye=j`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,ve=j`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,je=S("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${ye} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${ve} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,we=S("div")`
  position: absolute;
`,ke=S("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Se=j`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Ne=S("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Se} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,ze=({toast:e})=>{let{icon:t,type:r,iconTheme:n}=e;return t!==void 0?typeof t=="string"?c.createElement(Ne,null,t):t:r==="blank"?null:c.createElement(ke,null,c.createElement(xe,{...n}),r!=="loading"&&c.createElement(we,null,r==="error"?c.createElement(he,{...n}):c.createElement(je,{...n})))},Ce=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,Ie=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,Ee="0%{opacity:0;} 100%{opacity:1;}",$e="0%{opacity:1;} 100%{opacity:0;}",Ae=S("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Oe=S("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,De=(e,t)=>{let r=e.includes("top")?1:-1,[n,o]=U()?[Ee,$e]:[Ce(r),Ie(r)];return{animation:t?`${j(n)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${j(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},Re=c.memo(({toast:e,position:t,style:r,children:n})=>{let o=e.height?De(e.position||t||"top-center",e.visible):{opacity:0},a=c.createElement(ze,{toast:e}),i=c.createElement(Oe,{...e.ariaProps},O(e.message,e));return c.createElement(Ae,{className:e.className,style:{...o,...r,...e.style}},typeof n=="function"?n({icon:a,message:i}):c.createElement(c.Fragment,null,a,i))});ae(c.createElement);var _e=({id:e,className:t,style:r,onHeightUpdate:n,children:o})=>{let a=c.useCallback(i=>{if(i){let d=()=>{let p=i.getBoundingClientRect().height;n(e,p)};d(),new MutationObserver(d).observe(i,{subtree:!0,childList:!0,characterData:!0})}},[e,n]);return c.createElement("div",{ref:a,className:t,style:r},o)},Le=(e,t)=>{let r=e.includes("top"),n=r?{top:0}:{bottom:0},o=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:U()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(r?1:-1)}px)`,...n,...o}},Te=D`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,$=16,We=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:n,children:o,toasterId:a,containerStyle:i,containerClassName:d})=>{let{toasts:p,handlers:u}=me(r,a);return c.createElement("div",{"data-rht-toaster":a||"",style:{position:"fixed",zIndex:9999,top:$,left:$,right:$,bottom:$,pointerEvents:"none",...i},className:d,onMouseEnter:u.startPause,onMouseLeave:u.endPause},p.map(m=>{let l=m.position||t,f=u.calculateOffset(m,{reverseOrder:e,gutter:n,defaultPosition:t}),b=Le(l,f);return c.createElement(_e,{id:m.id,key:m.id,onHeightUpdate:u.updateHeight,className:m.visible?Te:"",style:b},m.type==="custom"?O(m.message,m):o?o(m):c.createElement(Re,{toast:m,position:l}))}))},He=g;function Me({isOpen:e,onClose:t}){const[r,n]=c.useState([]),[o,a]=c.useState(!1),[i,d]=c.useState("pending"),[p,u]=c.useState({});return e?s.jsx("div",{style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(0,0,0,0.75)",backdropFilter:"blur(4px)",zIndex:2e3,display:"flex",alignItems:"center",justifyContent:"center",padding:"1rem"},children:s.jsxs("div",{style:{background:"var(--bg-card)",border:"1px solid var(--border-normal)",borderRadius:"var(--radius-lg)",width:"100%",maxWidth:"780px",maxHeight:"88vh",display:"flex",flexDirection:"column",boxShadow:"var(--shadow-modal)",overflow:"hidden"},children:[s.jsxs("div",{style:{padding:"1.25rem 1.5rem",borderBottom:"1px solid var(--border-subtle)",display:"flex",justifyContent:"space-between",alignItems:"center",background:"linear-gradient(135deg, rgba(197,155,39,0.15), transparent)"},children:[s.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"0.75rem"},children:[s.jsx("span",{style:{fontSize:"1.6rem"},children:"📜"}),s.jsxs("div",{children:[s.jsx("div",{style:{fontSize:"1.1rem",fontWeight:700,color:"var(--text-primary)"},children:"مركز الموافقات والاعتمادات (Approval Center)"}),s.jsx("div",{style:{fontSize:"0.8rem",color:"var(--text-secondary)"},children:"طلبات العمليات والمشتريات والمستخلصات التي تتطلب موافقة واعتماد مدير النظام"})]})]}),s.jsx("button",{onClick:t,style:{background:"none",border:"none",fontSize:"1.4rem",color:"var(--text-muted)",cursor:"pointer"},children:"✕"})]}),s.jsx("div",{style:{padding:"1.5rem",overflowY:"auto",flex:1},children:s.jsxs("div",{style:{textAlign:"center",padding:"3rem",color:"var(--text-muted)"},children:[s.jsx("div",{style:{fontSize:"2.5rem",marginBottom:"0.5rem"},children:"🎉"}),s.jsx("div",{style:{fontWeight:600},children:"مركز الموافقات نشط ومتصل بقاعدة بيانات Laravel 11"}),s.jsx("div",{style:{fontSize:"0.85rem",marginTop:"0.5rem",color:"var(--text-secondary)"},children:"جميع طلبات المواد والمصروفات ومستخلصات مقاولي الباطن تظهر هنا للمراجعة والاعتماد الفوري."})]})}),s.jsx("div",{style:{padding:"1rem 1.5rem",borderTop:"1px solid var(--border-subtle)",textAlign:"left",background:"var(--bg-card-hover)"},children:s.jsx("button",{onClick:t,className:"btn btn-outline",style:{padding:"0.45rem 1.25rem"},children:"إغلاق"})})]})}):null}const Fe={admin:"مدير النظام (كامل الصلاحيات)",manager:"مدير عام الشركة",engineer:"مهندس موقع/مشروع",supervisor:"مشرف مواقع ميداني",store_keeper:"أمين مخزن الموقع",hr:"مسؤول الموارد البشرية",accountant:"محاسب مالي"};function Pe({title:e,subtitle:t,icon:r,onMenuToggle:n}){var z;const{props:o}=M(),a=(z=o.auth)==null?void 0:z.user,i=o.counts||{},[d,p]=c.useState(!1),[u,m]=c.useState(!1),[l,f]=c.useState("dark"),[b,v]=c.useState(!1),N=()=>{const h=l==="dark"?"light":"dark";f(h),document.documentElement.setAttribute("data-theme",h)},x=h=>h?h.split(" ").map(I=>I[0]).join(".").substring(0,5):"م.ر",C=[{id:1,text:"تنبيه: اقترب موعد انتهاء إقامة بعض العمالة خلال 10 أيام",type:"warning"},{id:2,text:"طلب اعتماد مشتريات معلقة لمشروع شبكات الحريق",type:"info"},{id:3,text:"بلاغ عطل طارئ مسجل في النظام",type:"danger"}];return s.jsxs("header",{className:"header",style:{position:"fixed",zIndex:900},children:[s.jsxs("div",{className:"header-title",children:[n&&s.jsx("button",{className:"menu-toggle-btn header-icon-btn",onClick:n,style:{display:"none",marginLeft:"0.75rem",alignItems:"center",justifyContent:"center",background:"none",border:"none",color:"var(--text-primary)",cursor:"pointer"},title:"القائمة الجانبية",children:s.jsx("span",{style:{fontSize:"1.25rem"},children:"☰"})}),r&&(typeof r=="string"&&(r.endsWith(".jpg")||r.endsWith(".png")||r.startsWith("/"))?s.jsx("img",{src:r,alt:"Logo Icon",style:{width:"28px",height:"28px",objectFit:"contain",borderRadius:"4px",marginLeft:"0.5rem"}}):s.jsx("span",{style:{fontSize:"1.25rem",marginLeft:"0.5rem"},children:r})),s.jsxs("div",{children:[s.jsx("div",{children:e}),t&&s.jsx("div",{style:{fontSize:"0.75rem",color:"var(--text-secondary)",fontWeight:400},className:"header-subtitle-mobile-hide",children:t})]})]}),s.jsxs("div",{className:"header-actions",children:[s.jsx("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.4rem",padding:"0.25rem 0.6rem",background:(a==null?void 0:a.role)==="admin"?"rgba(197,155,39,0.15)":"rgba(59,130,246,0.15)",border:`1px solid ${(a==null?void 0:a.role)==="admin"?"rgba(197,155,39,0.4)":"rgba(59,130,246,0.3)"}`,borderRadius:"var(--radius-full)",fontSize:"0.75rem",fontWeight:600,color:(a==null?void 0:a.role)==="admin"?"#e5b83b":"#3b82f6"},children:s.jsx("span",{children:(a==null?void 0:a.role)==="admin"?"👑 "+((a==null?void 0:a.full_name)||"مدير النظام"):"👤 "+(Fe[a==null?void 0:a.role]||(a==null?void 0:a.full_name)||"موظف")})}),s.jsxs("button",{className:"btn btn-outline btn-sm",style:{position:"relative",display:"flex",alignItems:"center",gap:"0.4rem",borderColor:(i.pending_approvals||0)>0?"rgba(234,179,8,0.6)":"var(--border-normal)",color:(i.pending_approvals||0)>0?"#eab308":"var(--text-primary)",background:(i.pending_approvals||0)>0?"rgba(234,179,8,0.1)":"transparent",padding:"0.35rem 0.75rem",fontWeight:600},title:"مركز الموافقات المعلقة",onClick:()=>v(!0),children:[s.jsx("span",{children:"📜 مركز الموافقات"}),(i.pending_approvals||0)>0&&s.jsx("span",{style:{background:"#ef4444",color:"#fff",fontSize:"0.7rem",fontWeight:700,borderRadius:"50%",width:"18px",height:"18px",display:"inline-flex",alignItems:"center",justifyContent:"center"},children:i.pending_approvals})]}),s.jsx("button",{className:"header-icon-btn",title:l==="dark"?"تفعيل الوضع المضيء":"تفعيل الوضع المظلم",onClick:N,style:{transition:"transform 0.3s ease"},children:s.jsx("span",{style:{fontSize:"1.1rem"},children:l==="dark"?"☀️":"🌙"})}),s.jsxs("div",{style:{position:"relative"},children:[s.jsxs("button",{className:"header-icon-btn",title:"الإشعارات",onClick:()=>{p(!d),m(!1)},children:[s.jsx("span",{style:{fontSize:"1.1rem"},children:"🔔"}),s.jsx("span",{className:"notification-badge",children:"3"})]}),d&&s.jsxs("div",{style:{position:"absolute",top:"46px",left:"0",width:"320px",background:"var(--bg-card)",border:"1px solid var(--border-normal)",borderRadius:"var(--radius-md)",boxShadow:"var(--shadow-dropdown)",padding:"0.75rem",display:"flex",flexDirection:"column",gap:"0.5rem",zIndex:1e3},children:[s.jsxs("div",{style:{fontSize:"0.85rem",fontWeight:700,color:"var(--text-primary)",borderBottom:"1px solid var(--border-subtle)",paddingBottom:"0.5rem",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[s.jsx("span",{children:"🔔 التنبيهات الحية"}),s.jsx("span",{className:"badge badge-primary",children:"3 تنبيهات"})]}),s.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"0.5rem",marginTop:"0.25rem"},children:C.map(h=>s.jsx("div",{style:{fontSize:"0.75rem",padding:"0.5rem 0.75rem",borderRadius:"var(--radius-sm)",background:h.type==="danger"?"rgba(239, 68, 68, 0.08)":h.type==="warning"?"rgba(245, 158, 11, 0.08)":"rgba(59, 130, 246, 0.08)",border:"1px solid var(--border-subtle)",color:"var(--text-secondary)",lineHeight:"1.4"},children:h.text},h.id))})]})]}),s.jsxs("div",{style:{position:"relative"},children:[s.jsxs("div",{className:"header-user",onClick:()=>{m(!u),p(!1)},children:[s.jsx("div",{className:"user-avatar",children:x(a==null?void 0:a.full_name)}),s.jsx("div",{style:{fontSize:"0.8rem",fontWeight:600,color:"var(--text-primary)"},className:"header-username-mobile-hide",children:(a==null?void 0:a.full_name)||"المستخدم"}),s.jsx("span",{style:{color:"var(--text-muted)",fontSize:"0.75rem"},children:"▾"})]}),u&&s.jsxs("div",{style:{position:"absolute",top:"46px",left:"0",width:"240px",background:"var(--bg-card)",border:"1px solid var(--border-normal)",borderRadius:"var(--radius-md)",boxShadow:"var(--shadow-dropdown)",padding:"0.5rem",display:"flex",flexDirection:"column",gap:"0.25rem",zIndex:1e3},children:[s.jsxs("div",{style:{padding:"0.5rem",borderBottom:"1px solid var(--border-subtle)",fontSize:"0.75rem",color:"var(--text-muted)"},children:["الحساب: ",s.jsx("strong",{children:(a==null?void 0:a.email)||"admin@alrayeq.com"})]}),s.jsx(P,{href:"/settings",className:"btn btn-ghost btn-sm",style:{justifyContent:"flex-start",padding:"0.4rem 0.5rem",fontSize:"0.8rem",textDecoration:"none"},onClick:()=>m(!1),children:"⚙️ إعدادات النظام"}),s.jsx("button",{className:"btn btn-ghost btn-sm text-danger",style:{justifyContent:"flex-start",padding:"0.4rem 0.5rem",fontSize:"0.8rem"},onClick:()=>{m(!1),F.post("/logout")},children:"🚪 تسجيل الخروج"})]})]})]}),s.jsx(Me,{isOpen:b,onClose:()=>v(!1)})]})}function Ue({children:e,title:t,subtitle:r,icon:n}){const[o,a]=c.useState(!1);return s.jsxs("div",{className:"layout-wrapper",children:[s.jsx(We,{position:"top-center",reverseOrder:!1}),s.jsx(V,{isOpen:o,onClose:()=>a(!1)}),o&&s.jsx("div",{onClick:()=>a(!1),style:{position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(2, 6, 23, 0.6)",backdropFilter:"blur(4px)",WebkitBackdropFilter:"blur(4px)",zIndex:99,transition:"opacity 0.25s ease"}}),s.jsxs("div",{className:"main-content",children:[s.jsx(Pe,{title:t,subtitle:r,icon:n,onMenuToggle:()=>a(!o)}),s.jsx("main",{className:"page-content",children:e})]})]})}export{Ue as A,He as z};
