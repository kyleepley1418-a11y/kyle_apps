var hM=Object.defineProperty;var dM=(o,e,i)=>e in o?hM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var eu=(o,e,i)=>dM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var md={exports:{}},hl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function pM(){if(x_)return hl;x_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return hl.Fragment=e,hl.jsx=i,hl.jsxs=i,hl}var y_;function mM(){return y_||(y_=1,md.exports=pM()),md.exports}var Y=mM(),gd={exports:{}},fe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function gM(){if(S_)return fe;S_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(R){return R===null||typeof R!="object"?null:(R=S&&R[S]||R["@@iterator"],typeof R=="function"?R:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function O(R,j,xt){this.props=R,this.context=j,this.refs=y,this.updater=xt||w}O.prototype.isReactComponent={},O.prototype.setState=function(R,j){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,j,"setState")},O.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function L(){}L.prototype=O.prototype;function C(R,j,xt){this.props=R,this.context=j,this.refs=y,this.updater=xt||w}var H=C.prototype=new L;H.constructor=C,M(H,O.prototype),H.isPureReactComponent=!0;var z=Array.isArray;function P(){}var I={H:null,A:null,T:null,S:null},N=Object.prototype.hasOwnProperty;function A(R,j,xt){var dt=xt.ref;return{$$typeof:o,type:R,key:j,ref:dt!==void 0?dt:null,props:xt}}function F(R,j){return A(R.type,j,R.props)}function Q(R){return typeof R=="object"&&R!==null&&R.$$typeof===o}function et(R){var j={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(xt){return j[xt]})}var ht=/\/+/g;function ut(R,j){return typeof R=="object"&&R!==null&&R.key!=null?et(""+R.key):j.toString(36)}function k(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(P,P):(R.status="pending",R.then(function(j){R.status==="pending"&&(R.status="fulfilled",R.value=j)},function(j){R.status==="pending"&&(R.status="rejected",R.reason=j)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function it(R,j,xt,dt,Lt){var Pt=typeof R;(Pt==="undefined"||Pt==="boolean")&&(R=null);var Ft=!1;if(R===null)Ft=!0;else switch(Pt){case"bigint":case"string":case"number":Ft=!0;break;case"object":switch(R.$$typeof){case o:case e:Ft=!0;break;case g:return Ft=R._init,it(Ft(R._payload),j,xt,dt,Lt)}}if(Ft)return Lt=Lt(R),Ft=dt===""?"."+ut(R,0):dt,z(Lt)?(xt="",Ft!=null&&(xt=Ft.replace(ht,"$&/")+"/"),it(Lt,j,xt,"",function(ve){return ve})):Lt!=null&&(Q(Lt)&&(Lt=F(Lt,xt+(Lt.key==null||R&&R.key===Lt.key?"":(""+Lt.key).replace(ht,"$&/")+"/")+Ft)),j.push(Lt)),1;Ft=0;var Ct=dt===""?".":dt+":";if(z(R))for(var Ot=0;Ot<R.length;Ot++)dt=R[Ot],Pt=Ct+ut(dt,Ot),Ft+=it(dt,j,xt,Pt,Lt);else if(Ot=E(R),typeof Ot=="function")for(R=Ot.call(R),Ot=0;!(dt=R.next()).done;)dt=dt.value,Pt=Ct+ut(dt,Ot++),Ft+=it(dt,j,xt,Pt,Lt);else if(Pt==="object"){if(typeof R.then=="function")return it(k(R),j,xt,dt,Lt);throw j=String(R),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.")}return Ft}function G(R,j,xt){if(R==null)return R;var dt=[],Lt=0;return it(R,dt,"","",function(Pt){return j.call(xt,Pt,Lt++)}),dt}function gt(R){if(R._status===-1){var j=R._result,xt=j();xt.then(function(dt){(R._status===0||R._status===-1)&&(R._status=1,R._result=dt,xt.status===void 0&&(xt.status="fulfilled",xt.value=dt))},function(dt){(R._status===0||R._status===-1)&&(R._status=2,R._result=dt,xt.status===void 0&&(xt.status="rejected",xt.reason=dt))}),R._status===-1&&(R._status=0,R._result=xt)}if(R._status===1)return R._result.default;throw R._result}var vt=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var j=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(j))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function nt(R){var j=I.T,xt={};xt.types=j!==null?j.types:null,I.T=xt;try{var dt=R(),Lt=I.S;Lt!==null&&Lt(xt,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(P,vt)}catch(Pt){vt(Pt)}finally{j!==null&&xt.types!==null&&(j.types=xt.types),I.T=j}}function wt(R){var j=I.T;if(j!==null){var xt=j.types;xt===null?j.types=[R]:xt.indexOf(R)===-1&&xt.push(R)}else nt(wt.bind(null,R))}var Qt={map:G,forEach:function(R,j,xt){G(R,function(){j.apply(this,arguments)},xt)},count:function(R){var j=0;return G(R,function(){j++}),j},toArray:function(R){return G(R,function(j){return j})||[]},only:function(R){if(!Q(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return fe.Activity=m,fe.Children=Qt,fe.Component=O,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=C,fe.StrictMode=s,fe.Suspense=p,fe.ViewTransition=x,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,fe.__COMPILER_RUNTIME={__proto__:null,c:function(R){return I.H.useMemoCache(R)}},fe.addTransitionType=wt,fe.cache=function(R){return function(){return R.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(R,j,xt){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var dt=M({},R.props),Lt=R.key;if(j!=null)for(Pt in j.key!==void 0&&(Lt=""+j.key),j)!N.call(j,Pt)||Pt==="key"||Pt==="__self"||Pt==="__source"||Pt==="ref"&&j.ref===void 0||(dt[Pt]=j[Pt]);var Pt=arguments.length-2;if(Pt===1)dt.children=xt;else if(1<Pt){for(var Ft=Array(Pt),Ct=0;Ct<Pt;Ct++)Ft[Ct]=arguments[Ct+2];dt.children=Ft}return A(R.type,Lt,dt)},fe.createContext=function(R){return R={$$typeof:h,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:u,_context:R},R},fe.createElement=function(R,j,xt){var dt,Lt={},Pt=null;if(j!=null)for(dt in j.key!==void 0&&(Pt=""+j.key),j)N.call(j,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Lt[dt]=j[dt]);var Ft=arguments.length-2;if(Ft===1)Lt.children=xt;else if(1<Ft){for(var Ct=Array(Ft),Ot=0;Ot<Ft;Ot++)Ct[Ot]=arguments[Ot+2];Lt.children=Ct}if(R&&R.defaultProps)for(dt in Ft=R.defaultProps,Ft)Lt[dt]===void 0&&(Lt[dt]=Ft[dt]);return A(R,Pt,Lt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(R){return{$$typeof:d,render:R}},fe.isValidElement=Q,fe.lazy=function(R){return{$$typeof:g,_payload:{_status:-1,_result:R},_init:gt}},fe.memo=function(R,j){return{$$typeof:v,type:R,compare:j===void 0?null:j}},fe.startTransition=nt,fe.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},fe.use=function(R){return I.H.use(R)},fe.useActionState=function(R,j,xt){return I.H.useActionState(R,j,xt)},fe.useCallback=function(R,j){return I.H.useCallback(R,j)},fe.useContext=function(R){return I.H.useContext(R)},fe.useDebugValue=function(){},fe.useDeferredValue=function(R,j){return I.H.useDeferredValue(R,j)},fe.useEffect=function(R,j){return I.H.useEffect(R,j)},fe.useEffectEvent=function(R){return I.H.useEffectEvent(R)},fe.useId=function(){return I.H.useId()},fe.useImperativeHandle=function(R,j,xt){return I.H.useImperativeHandle(R,j,xt)},fe.useInsertionEffect=function(R,j){return I.H.useInsertionEffect(R,j)},fe.useLayoutEffect=function(R,j){return I.H.useLayoutEffect(R,j)},fe.useMemo=function(R,j){return I.H.useMemo(R,j)},fe.useOptimistic=function(R,j){return I.H.useOptimistic(R,j)},fe.useReducer=function(R,j,xt){return I.H.useReducer(R,j,xt)},fe.useRef=function(R){return I.H.useRef(R)},fe.useState=function(R){return I.H.useState(R)},fe.useSyncExternalStore=function(R,j,xt){return I.H.useSyncExternalStore(R,j,xt)},fe.useTransition=function(){return I.H.useTransition()},fe.version="19.3.1",fe}var M_;function Qp(){return M_||(M_=1,gd.exports=gM()),gd.exports}var te=Qp(),vd={exports:{}},dl={},_d={exports:{}},xd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function vM(){return E_||(E_=1,(function(o){function e(k,it){var G=k.length;k.push(it);t:for(;0<G;){var gt=G-1>>>1,vt=k[gt];if(0<l(vt,it))k[gt]=it,k[G]=vt,G=gt;else break t}}function i(k){return k.length===0?null:k[0]}function s(k){if(k.length===0)return null;var it=k[0],G=k.pop();if(G!==it){k[0]=G;t:for(var gt=0,vt=k.length,nt=vt>>>1;gt<nt;){var wt=2*(gt+1)-1,Qt=k[wt],R=wt+1,j=k[R];if(0>l(Qt,G))R<vt&&0>l(j,Qt)?(k[gt]=j,k[R]=G,gt=R):(k[gt]=Qt,k[wt]=G,gt=wt);else if(R<vt&&0>l(j,G))k[gt]=j,k[R]=G,gt=R;else break t}}return it}function l(k,it){var G=k.sortIndex-it.sortIndex;return G!==0?G:k.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],v=[],g=1,m=null,x=3,S=!1,E=!1,w=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(k){for(var it=i(v);it!==null;){if(it.callback===null)s(v);else if(it.startTime<=k)s(v),it.sortIndex=it.expirationTime,e(p,it);else break;it=i(v)}}function H(k){if(w=!1,C(k),!E)if(i(p)!==null)E=!0,z||(z=!0,Q());else{var it=i(v);it!==null&&ut(H,it.startTime-k)}}var z=!1,P=-1,I=5,N=-1;function A(){return M?!0:!(o.unstable_now()-N<I)}function F(){if(M=!1,z){var k=o.unstable_now();N=k;var it=!0;try{t:{E=!1,w&&(w=!1,O(P),P=-1),S=!0;var G=x;try{e:{for(C(k),m=i(p);m!==null&&!(m.expirationTime>k&&A());){var gt=m.callback;if(typeof gt=="function"){m.callback=null,x=m.priorityLevel;var vt=gt(m.expirationTime<=k);if(k=o.unstable_now(),typeof vt=="function"){m.callback=vt,C(k),it=!0;break e}m===i(p)&&s(p),C(k)}else s(p);m=i(p)}if(m!==null)it=!0;else{var nt=i(v);nt!==null&&ut(H,nt.startTime-k),it=!1}}break t}finally{m=null,x=G,S=!1}it=void 0}}finally{it?Q():z=!1}}}var Q;if(typeof L=="function")Q=function(){L(F)};else if(typeof MessageChannel<"u"){var et=new MessageChannel,ht=et.port2;et.port1.onmessage=F,Q=function(){ht.postMessage(null)}}else Q=function(){y(F,0)};function ut(k,it){P=y(function(){k(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(k){k.callback=null},o.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<k?Math.floor(1e3/k):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(k){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var G=x;x=it;try{return k()}finally{x=G}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(k,it){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var G=x;x=k;try{return it()}finally{x=G}},o.unstable_scheduleCallback=function(k,it,G){var gt=o.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?gt+G:gt):G=gt,k){case 1:var vt=-1;break;case 2:vt=250;break;case 5:vt=1073741823;break;case 4:vt=1e4;break;default:vt=5e3}return vt=G+vt,k={id:g++,callback:it,priorityLevel:k,startTime:G,expirationTime:vt,sortIndex:-1},G>gt?(k.sortIndex=G,e(v,k),i(p)===null&&k===i(v)&&(w?(O(P),P=-1):w=!0,ut(H,G-gt))):(k.sortIndex=vt,e(p,k),E||S||(E=!0,z||(z=!0,Q()))),k},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(k){var it=x;return function(){var G=x;x=it;try{return k.apply(this,arguments)}finally{x=G}}}})(xd)),xd}var b_;function _M(){return b_||(b_=1,_d.exports=vM()),_d.exports}var yd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function xM(){if(T_)return On;T_=1;var o=Qp();function e(g){var m="https://react.dev/errors/"+g;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+g+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,m,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:g,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(g,m){if(g==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(g){return{$$typeof:u,_reason:g}},On.createPortal=function(g,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(g,m,null,x)},On.flushSync=function(g){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,g)return g()}finally{p.T=m,s.p=x,s.d.f()}},On.preconnect=function(g,m){typeof g=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(g,m))},On.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},On.preinit=function(g,m){if(typeof g=="string"&&m&&typeof m.as=="string"){var x=m.as,S=v(x,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,w=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(g,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:w}):x==="script"&&s.d.X(g,{crossOrigin:S,integrity:E,fetchPriority:w,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(g,m){if(typeof g=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=v(m.as,m.crossOrigin);s.d.M(g,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(g)},On.preload=function(g,m){if(typeof g=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,S=v(x,m.crossOrigin);s.d.L(g,x,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(g,m){if(typeof g=="string")if(m){var x=v(m.as,m.crossOrigin);s.d.m(g,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(g)},On.requestFormReset=function(g){s.d.r(g)},On.unstable_batchedUpdates=function(g,m){return g(m)},On.useFormState=function(g,m,x){return p.H.useFormState(g,m,x)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var A_;function yM(){if(A_)return yd.exports;A_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),yd.exports=xM(),yd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w_;function SM(){if(w_)return dl;w_=1;var o=_M(),e=Qp(),i=yM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function v(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var _=!1,b=c.child;b;){if(b===a){_=!0,a=c,r=f;break}if(b===r){_=!0,r=c,a=f;break}b=b.sibling}if(!_){for(b=f.child;b;){if(b===a){_=!0,a=f,r=c;break}if(b===r){_=!0,r=f,a=c;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,O=null;function L(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function C(t,n,a){return t===a?(O=t,!1):t===n?(O!==null&&(y=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,I=Symbol.for("react.element"),N=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),Q=Symbol.for("react.strict_mode"),et=Symbol.for("react.profiler"),ht=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),k=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),G=Symbol.for("react.suspense_list"),gt=Symbol.for("react.memo"),vt=Symbol.for("react.lazy"),nt=Symbol.for("react.activity"),wt=Symbol.for("react.legacy_hidden"),Qt=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),j=Symbol.for("react.recoverable"),xt=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=xt&&t[xt]||t["@@iterator"],typeof t=="function"?t:null)}var Lt=Symbol.for("react.client.reference");function Pt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Lt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case et:return"Profiler";case Q:return"StrictMode";case it:return"Suspense";case G:return"SuspenseList";case nt:return"Activity";case R:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ut:return t.displayName||"Context";case ht:return(t._context.displayName||"Context")+".Consumer";case k:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case gt:return n=t.displayName||null,n!==null?n:Pt(t.type)||"Memo";case vt:n=t._payload,t=t._init;try{return Pt(t(n))}catch{}}return null}var Ft=Array.isArray,Ct=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ot=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve={pending:!1,data:null,method:null,action:null},V=[],je=-1;function re(t){return{current:t}}function ie(t){0>je||(t.current=V[je],V[je]=null,je--)}function ot(t,n){je++,V[je]=t.current,t.current=n}var Wt=re(null),Rt=re(null),U=re(null),T=re(null);function $(t,n){switch(ot(U,n),ot(Rt,t),ot(Wt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Cv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Cv(n),t=Rv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ie(Wt),ot(Wt,t)}function _t(){ie(Wt),ie(Rt),ie(U)}function Mt(t){var n=t.memoizedState;n!==null&&(Vr._currentValue=n.memoizedState,ot(T,t)),n=Wt.current;var a=Rv(n,t.type);n!==a&&(ot(Rt,t),ot(Wt,a))}function pt(t){Rt.current===t&&(ie(Wt),ie(Rt)),T.current===t&&(ie(T),Vr._currentValue=ve)}var Tt,Dt;function Nt(t){if(Tt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Tt=n&&n[1]||"",Dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Tt+t+Dt}var Ut=!1;function bt(t,n){if(!t||Ut)return"";Ut=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(It){var Z=It}Reflect.construct(t,[],St)}else{try{St.call()}catch(It){Z=It}St=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new t}finally{St&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(It){Z=It}(St=t())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(It){if(It&&Z&&typeof It.stack=="string")return[It.stack,Z.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],b=f[1];if(_&&b){var B=_.split(`
`),J=b.split(`
`);for(c=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(r===B.length||c===J.length)for(r=B.length-1,c=J.length-1;1<=r&&0<=c&&B[r]!==J[c];)c--;for(;1<=r&&0<=c;r--,c--)if(B[r]!==J[c]){if(r!==1||c!==1)do if(r--,c--,0>c||B[r]!==J[c]){var lt=`
`+B[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=c);break}}}finally{Ut=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Nt(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return Nt(t.type);case 16:return Nt("Lazy");case 13:return t.child!==n&&n!==null?Nt("Suspense Fallback"):Nt("Suspense");case 19:return Nt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Nt("Activity");case 30:return Nt("ViewTransition");default:return""}}function Jt(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,Yt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,he=o.unstable_shouldYield,Oe=o.unstable_requestPaint,q=o.unstable_now,Gt=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,Et=o.unstable_UserBlockingPriority,Vt=o.unstable_NormalPriority,Xt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,en=o.log,yn=o.unstable_setDisableYieldValue,Ce=null,Je=null;function Sn(t){if(typeof en=="function"&&yn(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(Ce,t)}catch{}}var In=Math.clz32?Math.clz32:So,Ul=Math.log,na=Math.LN2;function So(t){return t>>>=0,t===0?32:31-(Ul(t)/na|0)|0}var xs=256,ys=262144,ia=4194304;function Bi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function aa(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?c=Bi(r):(_&=b,_!==0?c=Bi(_):a||(a=b&~t,a!==0&&(c=Bi(a))))):(b=r&~f,b!==0?c=Bi(b):_!==0?c=Bi(_):a||(a=r&~t,a!==0&&(c=Bi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Mo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-In(a),c=1<<r;n|=t[r],a&=~c}return n}function Vu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ll(){var t=ia;return ia<<=1,(ia&62914560)===0&&(ia=4194304),t}function Eo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function Ss(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function ku(t,n,a,r,c,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,B=t.expirationTimes,J=t.hiddenUpdates;for(a=_&~a;0<a;){var lt=31-In(a),St=1<<lt;b[lt]=0,B[lt]=-1;var Z=J[lt];if(Z!==null)for(J[lt]=null,lt=0;lt<Z.length;lt++){var rt=Z[lt];rt!==null&&(rt.lane&=-536870913)}a&=~St}r!==0&&Ol(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Ol(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-In(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-In(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function tt(t,n){var a=n&-n;return a=(a&42)!==0?1:ct(a),(a&(t.suspendedLanes|n))!==0?0:a}function ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ft(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function at(){var t=Ot.p;return t!==0?t:(t=window.event,t===void 0?32:h_(t.type))}function At(t,n){var a=Ot.p;try{return Ot.p=t,n()}finally{Ot.p=a}}var Bt=Math.random().toString(36).slice(2),zt="__reactFiber$"+Bt,Ht="__reactProps$"+Bt,le="__reactContainer$"+Bt,ue="__reactEvents$"+Bt,se="__reactListeners$"+Bt,Re="__reactHandles$"+Bt,Ne="__reactResources$"+Bt,Ze="__reactMarker$"+Bt,qe="__reactLoad$"+Bt;function Me(t){delete t[zt],delete t[Ht],delete t[se],delete t[Re]}function ee(t){var n;if(n=t[zt])return n;for(var a=t.parentNode;a;){if(n=a[le]||a[zt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Wv(t);t!==null;){if(a=t[zt])return a;t=Wv(t)}return n}t=a,a=t.parentNode}return null}function nn(t){if(t=t[zt]||t[le]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Te(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Mn(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function $e(t){t[Ze]=!0}function Fn(t){t[qe]=void 0}var Ua=new Set,We={};function un(t,n){gn(t,n),gn(t+"Capture",n)}function gn(t,n){for(We[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},sr={};function sa(t){return ae.call(sr,t)?!0:ae.call(Cn,t)?!1:wn.test(t)?sr[t]=!0:(Cn[t]=!0,!1)}var Ue=!1;function pm(){var t=Ue;return Ue=!1,t}function Pl(t,n,a){if(sa(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ra(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Uy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Xu(t){if(!t._valueTracker){var n=mm(t)?"checked":"value";t._valueTracker=Uy(t,n,""+t[n])}}function gm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=mm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Ly=/[\n"\\]/g;function di(t){return t.replace(Ly,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function qu(t,n,a,r,c,f,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Wu(t,ni(t.value)):Wu(t,ni(n)):a!=null?Wu(t,ni(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ni(b):t.removeAttribute("name")}function vm(t,n,a,r,c,f,_,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Xu(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Xu(t)}function Wu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function rr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function _m(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function xm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ft(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Xu(t)}function or(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Oy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function ym(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Oy.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function Sm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(ym(t,c,r),Ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&ym(t,f,n[f])}function Yu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Py=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return zy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var ju=null;function Zu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var lr=null,cr=null;function Mm(t){var n=nn(t);if(n&&(t=n.stateNode)){var a=t[Ht]||null;t:switch(t=n.stateNode,n.type){case"input":if(qu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Ht]||null;if(!c)throw Error(s(90));qu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&gm(r)}break t;case"textarea":_m(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&rr(t,!!a.multiple,n,!1)}}}var Qu=!1;function Em(t,n,a){if(Qu)return t(n,a);Qu=!0;try{var r=t(n);return r}finally{if(Qu=!1,(lr!==null||cr!==null)&&(Bc(),lr&&(n=lr,t=cr,cr=lr=null,Mm(n),t)))for(n=0;n<t.length;n++)Mm(t[n])}}function bo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Ht]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var oa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ku=!1;if(oa)try{var To={};Object.defineProperty(To,"passive",{get:function(){Ku=!0}}),window.addEventListener("test",To,To),window.removeEventListener("test",To,To)}catch{Ku=!1}var La=null,Ju=null,Il=null;function bm(){if(Il)return Il;var t,n=Ju,a=n.length,r,c="value"in La?La.value:La.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===c[f-r];r++);return Il=c.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Tm(){return!1}function kn(t){function n(a,r,c,f,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Hl:Tm,this.isPropagationStopped=Tm,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=kn(Oa),Ao=P({},Oa,{view:0,detail:0}),By=kn(Ao),$u,tf,wo,Vl=P({},Ao,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==wo&&(wo&&t.type==="mousemove"?($u=t.screenX-wo.screenX,tf=t.screenY-wo.screenY):tf=$u=0,wo=t),$u)},movementY:function(t){return"movementY"in t?t.movementY:tf}}),Am=kn(Vl),Iy=P({},Vl,{dataTransfer:0}),Fy=kn(Iy),Hy=P({},Ao,{relatedTarget:0}),ef=kn(Hy),Gy=P({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),Vy=kn(Gy),ky=P({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Xy=kn(ky),qy=P({},Oa,{data:0}),wm=kn(qy),Wy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Yy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Zy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=jy[t])?!!n[t]:!1}function nf(){return Zy}var Qy=P({},Ao,{key:function(t){if(t.key){var n=Wy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Yy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nf,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ky=kn(Qy),Jy=P({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cm=kn(Jy),$y=P({},Oa,{submitter:0}),tS=kn($y),eS=P({},Ao,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nf}),nS=kn(eS),iS=P({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),aS=kn(iS),sS=P({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),rS=kn(sS),oS=P({},Oa,{newState:0,oldState:0,source:0}),lS=kn(oS),cS=[9,13,27,32],af=oa&&"CompositionEvent"in window,Co=null;oa&&"documentMode"in document&&(Co=document.documentMode);var uS=oa&&"TextEvent"in window&&!Co,Rm=oa&&(!af||Co&&8<Co&&11>=Co),Dm=" ",Nm=!1;function Um(t,n){switch(t){case"keyup":return cS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Lm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ur=!1;function fS(t,n){switch(t){case"compositionend":return Lm(n);case"keypress":return n.which!==32?null:(Nm=!0,Dm);case"textInput":return t=n.data,t===Dm&&Nm?null:t;default:return null}}function hS(t,n){if(ur)return t==="compositionend"||!af&&Um(t,n)?(t=bm(),Il=Ju=La=null,ur=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Rm&&n.locale!=="ko"?null:n.data;default:return null}}var dS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!dS[t.type]:n==="textarea"}function Pm(t,n,a,r){lr?cr?cr.push(r):cr=[r]:lr=r,n=kc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ro=null,Do=null;function pS(t){Mv(t,0)}function kl(t){var n=Te(t);if(gm(n))return t}function zm(t,n){if(t==="change")return n}var Bm=!1;if(oa){var sf;if(oa){var rf="oninput"in document;if(!rf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),rf=typeof Im.oninput=="function"}sf=rf}else sf=!1;Bm=sf&&(!document.documentMode||9<document.documentMode)}function Fm(){Ro&&(Ro.detachEvent("onpropertychange",Hm),Do=Ro=null)}function Hm(t){if(t.propertyName==="value"&&kl(Do)){var n=[];Pm(n,Do,t,Zu(t)),Em(pS,n)}}function mS(t,n,a){t==="focusin"?(Fm(),Ro=n,Do=a,Ro.attachEvent("onpropertychange",Hm)):t==="focusout"&&Fm()}function gS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Do)}function vS(t,n){if(t==="click")return kl(n)}function _S(t,n){if(t==="input"||t==="change")return kl(n)}function xS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:xS;function No(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!ii(t[c],n[c]))return!1}return!0}function of(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Gm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Vm(t,n){var a=Gm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Gm(a)}}function km(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?km(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Xm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=of(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=of(t.document)}return n}function lf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var yS=oa&&"documentMode"in document&&11>=document.documentMode,fr=null,cf=null,Uo=null,uf=!1;function qm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;uf||fr==null||fr!==of(r)||(r=fr,"selectionStart"in r&&lf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Uo&&No(Uo,r)||(Uo=r,r=kc(cf,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=fr)))}function Ms(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var hr={animationend:Ms("Animation","AnimationEnd"),animationiteration:Ms("Animation","AnimationIteration"),animationstart:Ms("Animation","AnimationStart"),transitionrun:Ms("Transition","TransitionRun"),transitionstart:Ms("Transition","TransitionStart"),transitioncancel:Ms("Transition","TransitionCancel"),transitionend:Ms("Transition","TransitionEnd")},ff={},Wm={};oa&&(Wm=document.createElement("div").style,"AnimationEvent"in window||(delete hr.animationend.animation,delete hr.animationiteration.animation,delete hr.animationstart.animation),"TransitionEvent"in window||delete hr.transitionend.transition);function Es(t){if(ff[t])return ff[t];if(!hr[t])return t;var n=hr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Wm)return ff[t]=n[a];return t}var Ym=Es("animationend"),jm=Es("animationiteration"),Zm=Es("animationstart"),SS=Es("transitionrun"),MS=Es("transitionstart"),ES=Es("transitioncancel"),Qm=Es("transitionend"),Km=new Map,hf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hf.push("scrollEnd");function Ti(t,n){Km.set(t,n),un(n,[t])}var bS=0;function la(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=bS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Jm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ur;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function ca(t,n){return t=Jm(t),n=Jm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],dr=0,df=0;function ql(){for(var t=dr,n=df=dr=0;n<t;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var c=pi[n];pi[n++]=null;var f=pi[n];if(pi[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}f!==0&&$m(a,c,f)}}function Wl(t,n,a,r){pi[dr++]=t,pi[dr++]=n,pi[dr++]=a,pi[dr++]=r,df|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function pf(t,n,a,r){return Wl(t,n,a,r),Yl(t)}function bs(t,n){return Wl(t,null,null,n),Yl(t)}function $m(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-In(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Yl(t){if(50<tl)throw tl=0,zc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var pr={};function TS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new TS(t,n,a,r)}function mf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ua(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function t0(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,r,c,f){var _=0;if(r=t,typeof r=="function")mf(r)&&(_=1);else if(typeof r=="string")_=$1(t,a,Wt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case nt:return t=Zn(31,a,n,c),t.elementType=nt,t.lanes=f,t;case F:return Ts(a.children,c,f,n);case Q:_=8,c|=24;break;case et:return t=Zn(12,a,n,c|2),t.elementType=et,t.lanes=f,t;case it:return t=Zn(13,a,n,c),t.elementType=it,t.lanes=f,t;case G:return t=Zn(19,a,n,c),t.elementType=G,t.lanes=f,t;case wt:case R:return t=c|32,t=Zn(30,a,n,t),t.elementType=R,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:_=10;break t;case ht:_=9;break t;case k:_=11;break t;case gt:_=14;break t;case vt:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function Ts(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function gf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function e0(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function vf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var n0=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=n0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Jt(n)},n0.set(t,n),n)}return{value:t,source:n,stack:Jt(n)}}var mr=[],gr=0,Zl=null,Lo=0,gi=[],vi=0,Pa=null,Fi=1,Hi="";function fa(t,n){mr[gr++]=Lo,mr[gr++]=Zl,Zl=t,Lo=n}function i0(t,n,a){gi[vi++]=Fi,gi[vi++]=Hi,gi[vi++]=Pa,Pa=t;var r=Fi;t=Hi;var c=32-In(r)-1;r&=~(1<<c),a+=1;var f=32-In(n)+c;if(30<f){var _=c-c%5;f=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Fi=1<<32-In(n)+c|a<<c|r,Hi=f+t}else Fi=1<<f|a<<c|r,Hi=t}function Ql(t){t.return!==null&&(fa(t,1),i0(t,1,0))}function _f(t){for(;t===Zl;)Zl=mr[--gr],mr[gr]=null,Lo=mr[--gr],mr[gr]=null;for(;t===Pa;)Pa=gi[--vi],gi[vi]=null,Hi=gi[--vi],gi[vi]=null,Fi=gi[--vi],gi[vi]=null}function a0(t,n){gi[vi++]=Fi,gi[vi++]=Hi,gi[vi++]=Pa,Fi=n.id,Hi=n.overflow,Pa=t}var En=null,Qe=null,xe=!1,za=null,_i=!1,xf=Error(s(519));function Ba(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Oo(mi(n,t)),xf}function s0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[zt]=t,n[Ht]=r,a){case"dialog":be("cancel",n),be("close",n);break;case"iframe":case"object":case"embed":be("load",n);break;case"video":case"audio":for(a=0;a<nl.length;a++)be(nl[a],n);break;case"source":be("error",n);break;case"img":case"image":case"link":be("error",n),be("load",n);break;case"details":be("toggle",n);break;case"input":be("invalid",n),vm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":be("invalid",n);break;case"textarea":be("invalid",n),xm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Av(n.textContent,a)?(r.popover!=null&&(be("beforetoggle",n),be("toggle",n)),r.onScroll!=null&&be("scroll",n),r.onScrollEnd!=null&&be("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Ba(t,!0)}function Kl(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:En=En.return}}function vr(t){if(t!==En)return!1;if(!xe)return Kl(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Zh(t.type,t.memoizedProps)),a=!a),a&&Qe&&Ba(t),Kl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=qv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Qe=qv(t)}else n===27?(n=Qe,$a(t.type)?(t=ad,ad=null,Qe=t):Qe=n):Qe=En?yi(t.stateNode.nextSibling):null;return!0}function As(){Qe=En=null,xe=!1}function yf(){var t=za;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),za=null),t}function Oo(t){za===null?za=[t]:za.push(t)}var Sf=re(null),ws=null,ha=null;function Ia(t,n,a){ot(Sf,n._currentValue),n._currentValue=a}function da(t){t._currentValue=Sf.current,ie(Sf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Mf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var _=c.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=c;for(var B=0;B<n.length;B++)if(b.context===n[B]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),Jl(f.return,a,t),r||(_=null);break t}f=b.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Jl(_,a,t),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),Jl(c.return,a,t),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Cs(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=c.type;ii(c.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(c===T.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Vr):t=[Vr])}c=c.return}return t!==null&&Mf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Rs(t){ws=t,ha=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return r0(ws,t)}function tc(t,n){return ws===null&&Rs(t),r0(t,n)}function r0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ha===null){if(t===null)throw Error(s(308));ha=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ha=ha.next=n;return a}var AS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},wS=o.unstable_scheduleCallback,CS=o.unstable_NormalPriority,fn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ef(){return{controller:new AS,data:new Map,refCount:0}}function Po(t){t.refCount--,t.refCount===0&&wS(CS,function(){t.controller.abort()})}function o0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var zo=null;function RS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Bo=null,bf=0,Ds=0,_r=null;function DS(t,n){if(Bo===null){var a=Bo=[];bf=0,Ds=Hh(),_r={status:"pending",value:void 0,then:function(r){a.push(r)}}}return bf++,n.then(l0,l0),n}function l0(){if(--bf===0&&(zo=null,Bo!==null)){_r!==null&&(_r.status="fulfilled");var t=Bo;Bo=null,Ds=0,_r=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function NS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var c0=Ct.S;Ct.S=function(t,n){if(ev=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&DS(t,n),zo!==null)for(var a=zr;a!==null;)o0(a,zo),a=a.next;if(a=t.types,a!==null){for(var r=zr;r!==null;)o0(r,a),r=r.next;if(Ds!==0){r=zo,r===null&&(r=zo=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}c0!==null&&c0(t,n)};var Ns=re(null);function Tf(){var t=Ns.current;return t!==null?t:Ye.pooledCache}function ec(t,n){n===null?ot(Ns,Ns.current):ot(Ns,n.pool)}function u0(){var t=Tf();return t===null?null:{parent:fn._currentValue,pool:t}}var xr=Error(s(460)),Af=Error(s(474)),nc=Error(s(542)),ic={then:function(){}};function f0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function h0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,p0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,p0(t),t}throw Ls=n,xr}}function Us(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ls=a,xr):a}}var Ls=null;function d0(){if(Ls===null)throw Error(s(459));var t=Ls;return Ls=null,t}function p0(t){if(t===xr||t===nc)throw Error(s(483))}var yr=null,Io=0;function ac(t){var n=Io;return Io+=1,yr===null&&(yr=[]),h0(yr,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function sc(t,n){throw n.$$typeof===I?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function m0(t){function n(K,X){if(t){var st=K.deletions;st===null?(K.deletions=[X],K.flags|=16):st.push(X)}}function a(K,X){if(!t)return null;for(;X!==null;)n(K,X),X=X.sibling;return null}function r(K){for(var X=new Map;K!==null;)K.key===null?X.set(K.index,K):X.set(K.key,K),K=K.sibling;return X}function c(K,X){return K=ua(K,X),K.index=0,K.sibling=null,K}function f(K,X,st){return K.index=st,t?(st=K.alternate,st!==null?(st=st.index,st<X?(K.flags|=2,X):st):(K.flags|=134217730,X)):(K.flags|=1048576,X)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,X,st,yt){return X===null||X.tag!==6?(X=gf(st,K.mode,yt),X.return=K,X):(X=c(X,st),X.return=K,X)}function B(K,X,st,yt){var Zt=st.type;return Zt===F?(K=lt(K,X,st.props.children,yt,st.key),Fa(K,st),K):X!==null&&(X.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===vt&&Us(Zt)===X.type)?(X=c(X,st.props),Fa(X,st),X.return=K,X):(X=jl(st.type,st.key,st.props,null,K.mode,yt),Fa(X,st),X.return=K,X)}function J(K,X,st,yt){return X===null||X.tag!==4||X.stateNode.containerInfo!==st.containerInfo||X.stateNode.implementation!==st.implementation?(X=vf(st,K.mode,yt),X.return=K,X):(X=c(X,st.children||[]),X.return=K,X)}function lt(K,X,st,yt,Zt){return X===null||X.tag!==7?(X=Ts(st,K.mode,yt,Zt),X.return=K,X):(X=c(X,st),X.return=K,X)}function St(K,X,st){if(typeof X=="string"&&X!==""||typeof X=="number"||typeof X=="bigint")return X=gf(""+X,K.mode,st),X.return=K,X;if(typeof X=="object"&&X!==null){switch(X.$$typeof){case N:return st=jl(X.type,X.key,X.props,null,K.mode,st),Fa(st,X),st.return=K,st;case A:return X=vf(X,K.mode,st),X.return=K,X;case vt:return X=Us(X),St(K,X,st)}if(Ft(X)||dt(X))return X=Ts(X,K.mode,st,null),X.return=K,X;if(typeof X.then=="function")return St(K,ac(X),st);if(X.$$typeof===ut)return St(K,tc(K,X),st);sc(K,X)}return null}function Z(K,X,st,yt){var Zt=X!==null?X.key:null;if(typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint")return Zt!==null?null:b(K,X,""+st,yt);if(typeof st=="object"&&st!==null){switch(st.$$typeof){case N:return st.key===Zt?B(K,X,st,yt):null;case A:return st.key===Zt?J(K,X,st,yt):null;case vt:return st=Us(st),Z(K,X,st,yt)}if(Ft(st)||dt(st))return Zt!==null?null:lt(K,X,st,yt,null);if(typeof st.then=="function")return Z(K,X,ac(st),yt);if(st.$$typeof===ut)return Z(K,X,tc(K,st),yt);sc(K,st)}return null}function rt(K,X,st,yt,Zt){if(typeof yt=="string"&&yt!==""||typeof yt=="number"||typeof yt=="bigint")return K=K.get(st)||null,b(X,K,""+yt,Zt);if(typeof yt=="object"&&yt!==null){switch(yt.$$typeof){case N:return K=K.get(yt.key===null?st:yt.key)||null,B(X,K,yt,Zt);case A:return K=K.get(yt.key===null?st:yt.key)||null,J(X,K,yt,Zt);case vt:return yt=Us(yt),rt(K,X,st,yt,Zt)}if(Ft(yt)||dt(yt))return K=K.get(st)||null,lt(X,K,yt,Zt,null);if(typeof yt.then=="function")return rt(K,X,st,ac(yt),Zt);if(yt.$$typeof===ut)return rt(K,X,st,tc(X,yt),Zt);sc(X,yt)}return null}function It(K,X,st,yt){for(var Zt=null,we=null,ne=X,ce=X=0,pn=null;ne!==null&&ce<st.length;ce++){ne.index>ce?(pn=ne,ne=null):pn=ne.sibling;var De=Z(K,ne,st[ce],yt);if(De===null){ne===null&&(ne=pn);break}t&&ne&&De.alternate===null&&n(K,ne),X=f(De,X,ce),we===null?Zt=De:we.sibling=De,we=De,ne=pn}if(ce===st.length)return a(K,ne),xe&&fa(K,ce),Zt;if(ne===null){for(;ce<st.length;ce++)ne=St(K,st[ce],yt),ne!==null&&(X=f(ne,X,ce),we===null?Zt=ne:we.sibling=ne,we=ne);return xe&&fa(K,ce),Zt}for(ne=r(ne);ce<st.length;ce++)pn=rt(ne,K,ce,st[ce],yt),pn!==null&&(t&&(De=pn.alternate,De!==null&&ne.delete(De.key===null?ce:De.key)),X=f(pn,X,ce),we===null?Zt=pn:we.sibling=pn,we=pn);return t&&ne.forEach(function(as){return n(K,as)}),xe&&fa(K,ce),Zt}function $t(K,X,st,yt){if(st==null)throw Error(s(151));for(var Zt=null,we=null,ne=X,ce=X=0,pn=null,De=st.next();ne!==null&&!De.done;ce++,De=st.next()){ne.index>ce?(pn=ne,ne=null):pn=ne.sibling;var as=Z(K,ne,De.value,yt);if(as===null){ne===null&&(ne=pn);break}t&&ne&&as.alternate===null&&n(K,ne),X=f(as,X,ce),we===null?Zt=as:we.sibling=as,we=as,ne=pn}if(De.done)return a(K,ne),xe&&fa(K,ce),Zt;if(ne===null){for(;!De.done;ce++,De=st.next())De=St(K,De.value,yt),De!==null&&(X=f(De,X,ce),we===null?Zt=De:we.sibling=De,we=De);return xe&&fa(K,ce),Zt}for(ne=r(ne);!De.done;ce++,De=st.next())De=rt(ne,K,ce,De.value,yt),De!==null&&(t&&(pn=De.alternate,pn!==null&&ne.delete(pn.key===null?ce:pn.key)),X=f(De,X,ce),we===null?Zt=De:we.sibling=De,we=De);return t&&ne.forEach(function(fM){return n(K,fM)}),xe&&fa(K,ce),Zt}function pe(K,X,st,yt){if(typeof st=="object"&&st!==null&&st.type===F&&st.key===null&&st.props.ref===void 0&&(st=st.props.children),typeof st=="object"&&st!==null){switch(st.$$typeof){case N:t:{for(var Zt=st.key;X!==null;){if(X.key===Zt){if(Zt=st.type,Zt===F){if(X.tag===7){a(K,X.sibling),yt=c(X,st.props.children),Fa(yt,st),yt.return=K,K=yt;break t}}else if(X.elementType===Zt||typeof Zt=="object"&&Zt!==null&&Zt.$$typeof===vt&&Us(Zt)===X.type){a(K,X.sibling),yt=c(X,st.props),Fa(yt,st),yt.return=K,K=yt;break t}a(K,X);break}else n(K,X);X=X.sibling}st.type===F?(yt=Ts(st.props.children,K.mode,yt,st.key),Fa(yt,st),yt.return=K,K=yt):(yt=jl(st.type,st.key,st.props,null,K.mode,yt),Fa(yt,st),yt.return=K,K=yt)}return _(K);case A:t:{for(Zt=st.key;X!==null;){if(X.key===Zt)if(X.tag===4&&X.stateNode.containerInfo===st.containerInfo&&X.stateNode.implementation===st.implementation){a(K,X.sibling),yt=c(X,st.children||[]),yt.return=K,K=yt;break t}else{a(K,X);break}else n(K,X);X=X.sibling}yt=vf(st,K.mode,yt),yt.return=K,K=yt}return _(K);case vt:return st=Us(st),pe(K,X,st,yt)}if(Ft(st))return It(K,X,st,yt);if(dt(st)){if(Zt=dt(st),typeof Zt!="function")throw Error(s(150));return st=Zt.call(st),$t(K,X,st,yt)}if(typeof st.then=="function")return pe(K,X,ac(st),yt);if(st.$$typeof===ut)return pe(K,X,tc(K,st),yt);sc(K,st)}return typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint"?(st=""+st,X!==null&&X.tag===6?(a(K,X.sibling),yt=c(X,st),yt.return=K,K=yt):(a(K,X),yt=gf(st,K.mode,yt),yt.return=K,K=yt),_(K)):a(K,X)}return function(K,X,st,yt){try{Io=0;var Zt=pe(K,X,st,yt);return yr=null,Zt}catch(ne){if(ne===xr||ne===nc)throw ne;var we=Zn(29,ne,null,K.mode);return we.lanes=yt,we.return=K,we}finally{}}}var Os=m0(!0),g0=m0(!1),Ha=!1;function wf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Yl(t),$m(t,null,a),n}return Wl(t,r,n,a),Yl(t)}function Fo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function Rf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Df=!1;function Ho(){if(Df){var t=_r;if(t!==null)throw t}}function Go(t,n,a,r){Df=!1;var c=t.updateQueue;Ha=!1;var f=c.firstBaseUpdate,_=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var B=b,J=B.next;B.next=null,_===null?f=J:_.next=J,_=B;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==_&&(b===null?lt.firstBaseUpdate=J:b.next=J,lt.lastBaseUpdate=B))}if(f!==null){var St=c.baseState;_=0,lt=J=B=null,b=f;do{var Z=b.lane&-536870913,rt=Z!==b.lane;if(rt?(Ae&Z)===Z:(r&Z)===Z){Z!==0&&Z===Ds&&(Df=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var It=t,$t=b;Z=n;var pe=a;switch($t.tag){case 1:if(It=$t.payload,typeof It=="function"){St=It.call(pe,St,Z);break t}St=It;break t;case 3:It.flags=It.flags&-65537|128;case 0:if(It=$t.payload,Z=typeof It=="function"?It.call(pe,St,Z):It,Z==null)break t;St=P({},St,Z);break t;case 2:Ha=!0}}Z=b.callback,Z!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=c.callbacks,rt===null?c.callbacks=[Z]:rt.push(Z))}else rt={lane:Z,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(J=lt=rt,B=St):lt=lt.next=rt,_|=Z;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;rt=b,b=rt.next,rt.next=null,c.lastBaseUpdate=rt,c.shared.pending=null}}while(!0);lt===null&&(B=St),c.baseState=B,c.firstBaseUpdate=J,c.lastBaseUpdate=lt,f===null&&(c.shared.lanes=0),Za|=_,t.lanes=_,t.memoizedState=St}}function v0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function _0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)v0(a[t],n)}var ka=re(null),rc=re(0);function x0(t,n){t=_a,ot(rc,t),ot(ka,n),_a=t|n.baseLanes}function Nf(){ot(rc,_a),ot(ka,ka.current)}function Uf(){_a=rc.current,ie(ka),ie(rc)}var Dn=re(null),Hn=null;function Xa(t){var n=t.alternate;ot(Nn,Nn.current&1),ot(Dn,t),Hn===null&&(n===null||ka.current!==null||n.memoizedState!==null)&&(Hn=t)}function Lf(t){ot(Nn,Nn.current),ot(Dn,t),Hn===null&&(Hn=t)}function y0(t){t.tag===22?(ot(Nn,Nn.current),ot(Dn,t),Hn===null&&(Hn=t)):qa()}function qa(){ot(Nn,Nn.current),ot(Dn,Dn.current)}function ai(t){ie(Dn),Hn===t&&(Hn=null),ie(Nn)}var Nn=re(0);function Vo(t,n){ot(Dn,Dn.current),ot(Nn,n)}function Of(t){ie(Nn),ie(Dn),Hn===t&&(Hn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nd(a)||id(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var pa=0,de=null,Ge=null,hn=null,lc=!1,Sr=!1,Ps=!1,cc=0,ko=0,Mr=null,US=0;function rn(){throw Error(s(321))}function Pf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function zf(t,n,a,r,c,f){return pa=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Ct.H=t===null||t.memoizedState===null?ig:ag,Ps=!1,f=a(r,c),Ps=!1,Sr&&(f=M0(n,a,r,c)),S0(t),f}function S0(t){Ct.H=gc;var n=Ge!==null&&Ge.next!==null;if(pa=0,hn=Ge=de=null,lc=!1,ko=0,Mr=null,n)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&$l(t)&&(dn=!0))}function M0(t,n,a,r){de=t;var c=0;do{if(Sr&&(Mr=null),ko=0,Sr=!1,25<=c)throw Error(s(301));if(c+=1,hn=Ge=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Ct.H=HS,f=n(a,r)}while(Sr);return f}function LS(){var t=Ct.H,n=t.useState()[0];return n=typeof n.then=="function"?Xo(n):n,t=t.useState()[0],(Ge!==null?Ge.memoizedState:null)!==t&&(de.flags|=1024),n}function Bf(){var t=cc!==0;return cc=0,t}function If(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ff(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}pa=0,hn=Ge=de=null,Sr=!1,ko=cc=0,Mr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?de.memoizedState=hn=t:hn=hn.next=t,hn}function cn(){if(Ge===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Ge.next;var n=hn===null?de.memoizedState:hn.next;if(n!==null)hn=n,Ge=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Ge=t,t={memoizedState:Ge.memoizedState,baseState:Ge.baseState,baseQueue:Ge.baseQueue,queue:Ge.queue,next:null},hn===null?de.memoizedState=hn=t:hn=hn.next=t}return hn}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Xo(t){var n=ko;return ko+=1,Mr===null&&(Mr=[]),t=h0(Mr,t,n),n=de,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,Ct.H=n===null||n.memoizedState===null?ig:ag),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Xo(t);if(t.$$typeof===j)return;if(t.$$typeof===ut)return Rn(t)}throw Error(s(438,String(t)))}function Hf(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=Qt;return n.index++,a}function ma(t,n){return typeof n=="function"?n(t):n}function hc(t){var n=cn();return Gf(n,Ge,t)}function Gf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var _=c.next;c.next=f.next,f.next=_}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var b=_=null,B=null,J=n,lt=!1;do{var St=J.lane&-536870913;if(St!==J.lane?(Ae&St)===St:(pa&St)===St){var Z=J.revertLane;if(Z===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),St===Ds&&(lt=!0);else if((pa&Z)===Z){J=J.next,Z===Ds&&(lt=!0);continue}else St={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(b=B=St,_=f):B=B.next=St,de.lanes|=Z,Za|=Z;St=J.action,Ps&&a(f,St),f=J.hasEagerState?J.eagerState:a(f,St)}else Z={lane:St,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(b=B=Z,_=f):B=B.next=Z,de.lanes|=St,Za|=St;J=J.next}while(J!==null&&J!==n);if(B===null?_=f:B.next=b,!ii(f,t.memoizedState)&&(dn=!0,lt&&(a=_r,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=B,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Vf(t){var n=cn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do f=t(f,_.action),_=_.next;while(_!==c);ii(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function E0(t,n,a){var r=de,c=cn(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((Ge||c).memoizedState,a);if(_&&(c.memoizedState=a,dn=!0),c=c.queue,qf(A0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,Er(t?9:8,{destroy:void 0},T0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));f||(pa&127)!==0||b0(r,n,a)}return a}function b0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=uc(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function T0(t,n,a,r){n.value=a,n.getSnapshot=r,w0(n)&&C0(t)}function A0(t,n,a){return a(function(){w0(n)&&C0(t)})}function w0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function C0(t){var n=bs(t,2);n!==null&&$n(n,t,2)}function kf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Ps){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:t},n}function R0(t,n,a,r){return t.baseState=a,Gf(t,Ge,typeof r=="function"?r:ma)}function OS(t,n,a,r,c){if(mc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};Ct.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,D0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function D0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=Ct.T,_={};_.types=f!==null?f.types:null,Ct.T=_;try{var b=a(c,r),B=Ct.S;B!==null&&B(_,b),N0(t,n,b)}catch(J){Xf(t,n,J)}finally{f!==null&&_.types!==null&&(f.types=_.types),Ct.T=f}}else try{f=a(c,r),N0(t,n,f)}catch(J){Xf(t,n,J)}}function N0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){U0(t,n,r)},function(r){return Xf(t,n,r)}):U0(t,n,a)}function U0(t,n,a){n.status="fulfilled",n.value=a,L0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,D0(t,a)))}function Xf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,L0(n),n=n.next;while(n!==r)}t.action=null}function L0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function O0(t,n){return n}function P0(t,n){if(xe){var a=Ye.formState;if(a!==null){t:{var r=de;if(xe){if(Qe){e:{for(var c=Qe,f=_i;c.nodeType!==8;){if(!f){c=null;break e}if(c=yi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Qe=yi(c.nextSibling),r=c.data==="F!";break t}}Ba(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:O0,lastRenderedState:n},a.queue=r,a=tg.bind(null,de,r),r.dispatch=a,r=kf(!1),f=Qf.bind(null,de,!1,r.queue),r=Xn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=OS.bind(null,de,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function z0(t){var n=cn();return B0(n,Ge,t)}function B0(t,n,a){if(n=Gf(t,n,O0)[0],t=hc(ma)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Xo(n)}catch(_){throw _===xr?nc:_}else r=n;n=cn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(de.flags|=2048,Er(9,{destroy:void 0},PS.bind(null,c,a),null)),[r,f,t]}function PS(t,n){t.action=n}function I0(t){var n=cn(),a=Ge;if(a!==null)return B0(n,a,t);cn(),n=n.memoizedState,a=cn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Er(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=uc(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function F0(){return cn().memoizedState}function dc(t,n,a,r){var c=Xn();de.flags|=t,c.memoizedState=Er(1|n,{destroy:void 0},a,r===void 0?null:r)}function pc(t,n,a,r){var c=cn();r=r===void 0?null:r;var f=c.memoizedState.inst;Ge!==null&&r!==null&&Pf(r,Ge.memoizedState.deps)?c.memoizedState=Er(n,f,a,r):(de.flags|=t,c.memoizedState=Er(1|n,f,a,r))}function H0(t,n){dc(8390656,8,t,n)}function qf(t,n){pc(2048,8,t,n)}function zS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=uc(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function G0(t){var n=cn().memoizedState;return zS({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function V0(t,n){return pc(4,2,t,n)}function k0(t,n){return pc(4,4,t,n)}function X0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function q0(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,X0.bind(null,n,t),a)}function Wf(){}function W0(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Pf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function Y0(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Pf(n,r[1]))return r[0];if(r=t(),Ps){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function Yf(t,n,a){return a===void 0||(pa&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=iv(),de.lanes|=t,Za|=t,a)}function j0(t,n,a,r){return ii(a,n)?a:ka.current!==null?(t=Yf(t,a,r),ii(t,n)||(dn=!0),t):(pa&106)===0||(pa&1073741824)!==0&&(Ae&261930)===0?(dn=!0,t.memoizedState=a):(t=iv(),de.lanes|=t,Za|=t,n)}function Z0(t,n,a,r,c){var f=Ot.p;Ot.p=f!==0&&8>f?f:8;var _=Ct.T,b={};b.types=_!==null?_.types:null,Ct.T=b,Qf(t,!1,n,a);try{var B=c(),J=Ct.S;if(J!==null&&J(b,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var lt=NS(B,r);qo(t,n,lt,li(t))}else qo(t,n,r,li(t))}catch(St){qo(t,n,{then:function(){},status:"rejected",reason:St},li())}finally{Ot.p=f,_!==null&&b.types!==null&&(_.types=b.types),Ct.T=_}}function BS(){}function jf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=Q0(t).queue;Z0(t,c,n,ve,a===null?BS:function(){return K0(t),a(r)})}function Q0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ve,baseState:ve,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:ve},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ma,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function K0(t){var n=Q0(t);n.next===null&&(n=t.alternate.memoizedState),qo(t,n.next.queue,{},li())}function Zf(){return Rn(Vr)}function J0(){return cn().memoizedState}function $0(){return cn().memoizedState}function IS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ga(a);var r=Va(n,t,a);r!==null&&($n(r,n,a),Fo(r,n,a)),n={cache:Ef()},t.payload=n;return}n=n.return}}function FS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?eg(n,a):(a=pf(t,n,a,r),a!==null&&($n(a,t,r),ng(a,n,r)))}function tg(t,n,a){var r=li();qo(t,n,a,r)}function qo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))eg(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,b=f(_,a);if(c.hasEagerState=!0,c.eagerState=b,ii(b,_))return Wl(t,n,c,0),Ye===null&&ql(),!1}catch{}finally{}if(a=pf(t,n,c,r),a!==null)return $n(a,t,r),ng(a,n,r),!0}return!1}function Qf(t,n,a,r){if(r={lane:2,revertLane:Hh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(s(479))}else n=pf(t,a,r,2),n!==null&&$n(n,t,2)}function mc(t){var n=t.alternate;return t===de||n!==null&&n===de}function eg(t,n){Sr=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function ng(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var gc={readContext:Rn,use:fc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},ig={readContext:Rn,use:fc,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:H0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,dc(4194308,4,X0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return dc(4194308,4,t,n)},useInsertionEffect:function(t,n){dc(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var r=t();if(Ps){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Xn();if(a!==void 0){var c=a(n);if(Ps){Sn(!0);try{a(n)}finally{Sn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=FS.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=kf(t);var n=t.queue,a=tg.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Wf,useDeferredValue:function(t,n){var a=Xn();return Yf(a,t,n)},useTransition:function(){var t=kf(!1);return t=Z0.bind(null,de,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,c=Xn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ye===null)throw Error(s(349));(Ae&127)!==0||b0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,H0(A0.bind(null,r,f,t),[t]),r.flags|=2048,Er(9,{destroy:void 0},T0.bind(null,r,f,a,n),null),a},useId:function(){var t=Xn(),n=Ye.identifierPrefix;if(xe){var a=Hi,r=Fi;a=(r&~(1<<32-In(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=US++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Zf,useFormState:P0,useActionState:P0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Qf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:Hf,useCacheRefresh:function(){return Xn().memoizedState=IS.bind(null,de)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ag={readContext:Rn,use:fc,useCallback:W0,useContext:Rn,useEffect:qf,useImperativeHandle:q0,useInsertionEffect:V0,useLayoutEffect:k0,useMemo:Y0,useReducer:hc,useRef:F0,useState:function(){return hc(ma)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=cn();return j0(a,Ge.memoizedState,t,n)},useTransition:function(){var t=hc(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:E0,useId:J0,useHostTransitionStatus:Zf,useFormState:z0,useActionState:z0,useOptimistic:function(t,n){var a=cn();return R0(a,Ge,t,n)},useMemoCache:Hf,useCacheRefresh:$0,useEffectEvent:G0},HS={readContext:Rn,use:fc,useCallback:W0,useContext:Rn,useEffect:qf,useImperativeHandle:q0,useInsertionEffect:V0,useLayoutEffect:k0,useMemo:Y0,useReducer:Vf,useRef:F0,useState:function(){return Vf(ma)},useDebugValue:Wf,useDeferredValue:function(t,n){var a=cn();return Ge===null?Yf(a,t,n):j0(a,Ge.memoizedState,t,n)},useTransition:function(){var t=Vf(ma)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:Xo(t),n]},useSyncExternalStore:E0,useId:J0,useHostTransitionStatus:Zf,useFormState:I0,useActionState:I0,useOptimistic:function(t,n){var a=cn();return Ge!==null?R0(a,Ge,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Hf,useCacheRefresh:$0,useEffectEvent:G0};function Kf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Jf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),c=Ga(r);c.payload=n,a!=null&&(c.callback=a),n=Va(t,c,r),n!==null&&($n(n,t,r),Fo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),c=Ga(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Va(t,c,r),n!==null&&($n(n,t,r),Fo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ga(a);r.tag=2,n!=null&&(r.callback=n),n=Va(t,r,a),n!==null&&($n(n,t,a),Fo(n,t,a))}};function sg(t,n,a,r,c,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!No(a,r)||!No(c,f):!0}function rg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Jf.enqueueReplaceState(n,n.state,null)}function zs(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function og(t){Xl(t)}function lg(t){console.error(t)}function cg(t){Xl(t)}function vc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function ug(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function $f(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){vc(t,n)},a}function fg(t){return t=Ga(t),t.tag=3,t}function hg(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){ug(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){ug(n,a,r),typeof c!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function GS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Cs(n,a,c,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Hn===null?Ic():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Bh(t,r,c)),!1;case 22:return a.flags|=65536,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Bh(t,r,c)),!1}throw Error(s(435,a.tag))}return Bh(t,r,c),Ic(),!1}if(xe)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==xf&&(t=Error(s(422),{cause:r}),Oo(mi(t,a)))):(r!==xf&&(n=Error(s(423),{cause:r}),Oo(mi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=mi(r,a),c=$f(t.stateNode,r,c),Rf(t,c),on!==4&&(on=2)),!1;var f=Error(s(520),{cause:r});if(f=mi(f,a),$o===null?$o=[f]:$o.push(f),on!==4&&(on=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=$f(a.stateNode,r,t),Rf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Qa===null||!Qa.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=fg(c),hg(c,t,a,r),Rf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var th=Error(s(461)),dn=!1;function vn(t,n,a,r){n.child=t===null?g0(n,null,a,r):Os(n,t.child,a,r)}function dg(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Rs(n),r=zf(t,n,a,_,f,c),b=Bf(),t!==null&&!dn?(If(t,n,c),ga(t,n,c)):(xe&&b&&Ql(n),n.flags|=1,vn(t,n,r,c),n.child)}function pg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!mf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,mg(t,n,f,r,c)):(t=jl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!lh(t,c)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:No,a(_,r)&&t.ref===n.ref)return ga(t,n,c)}return n.flags|=1,t=ua(f,r),t.ref=n.ref,t.return=n,n.child=t}function mg(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(No(f,r)&&t.ref===n.ref)if(dn=!1,n.pendingProps=r=f,lh(t,c))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,ga(t,n,c)}return eh(t,n,a,r,c)}function gg(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return vg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,f!==null?f.cachePool:null),f!==null?x0(n,f):Nf(),y0(n);else return r=n.lanes=536870912,vg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ec(n,f.cachePool),x0(n,f),qa(),n.memoizedState=null):(t!==null&&ec(n,null),Nf(),qa());return vn(t,n,c,a),n.child}function Wo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function vg(t,n,a,r,c){var f=Tf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&ec(n,null),Nf(),y0(n),t!==null&&Cs(t,n,r,!0),n.childLanes=c,null}function _c(t,n){return n=xc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function _g(t,n,a){return Os(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function VS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(r.mode==="hidden")return t=_c(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Wo(null,t);if(Lf(n),(t=Qe)?(t=Xv(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=e0(t),a.return=n,n.child=a,En=n,Qe=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return _c(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Lf(n),c)if(n.flags&256)n.flags&=-257,n=_g(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(dn||Cs(t,n,a,!1),c=(a&t.childLanes)!==0,dn||c){if(ka.current===null){if(r=Ye,r!==null&&(_=tt(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,bs(t,_),$n(r,t,_),th;Ic()}n=_g(t,n,a)}else t=f.treeContext,Qe=yi(_.nextSibling),En=n,xe=!0,za=null,_i=!1,t!==null&&a0(n,t),n=_c(n,r),n.flags|=134221824;return n}return t=ua(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function br(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function eh(t,n,a,r,c){return Rs(n),a=zf(t,n,a,r,void 0,c),r=Bf(),t!==null&&!dn?(If(t,n,c),ga(t,n,c)):(xe&&r&&Ql(n),n.flags|=1,vn(t,n,a,c),n.child)}function xg(t,n,a,r,c,f){return Rs(n),n.updateQueue=null,a=M0(n,r,a,c),S0(t),r=Bf(),t!==null&&!dn?(If(t,n,f),ga(t,n,f)):(xe&&r&&Ql(n),n.flags|=1,vn(t,n,a,f),n.child)}function yg(t,n,a,r,c){if(Rs(n),n.stateNode===null){var f=pr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Rn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Jf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},wf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Rn(_):pr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Kf(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Jf.enqueueReplaceState(f,f.state,null),Go(n,r,f,c),Ho(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,B=zs(a,b);f.props=B;var J=f.context,lt=a.contextType;_=pr,typeof lt=="object"&&lt!==null&&(_=Rn(lt));var St=a.getDerivedStateFromProps;lt=typeof St=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||J!==_)&&rg(n,f,r,_),Ha=!1;var Z=n.memoizedState;f.state=Z,Go(n,r,f,c),Ho(),J=n.memoizedState,b||Z!==J||Ha?(typeof St=="function"&&(Kf(n,a,St,r),J=n.memoizedState),(B=Ha||sg(n,a,B,r,Z,J,_))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=_,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Cf(t,n),_=n.memoizedProps,lt=zs(a,_),f.props=lt,St=n.pendingProps,Z=f.context,J=a.contextType,B=pr,typeof J=="object"&&J!==null&&(B=Rn(J)),b=a.getDerivedStateFromProps,(J=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==St||Z!==B)&&rg(n,f,r,B),Ha=!1,Z=n.memoizedState,f.state=Z,Go(n,r,f,c),Ho();var rt=n.memoizedState;_!==St||Z!==rt||Ha||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof b=="function"&&(Kf(n,a,b,r),rt=n.memoizedState),(lt=Ha||sg(n,a,lt,r,Z,rt,B)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,rt,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,rt,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),f.props=r,f.state=rt,f.context=B,r=lt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Z===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,br(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Os(n,t.child,null,c),n.child=Os(n,null,a,c)):vn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=ga(t,n,c),t}function Sg(t,n,a,r){return As(),n.flags|=256,vn(t,n,a,r),n.child}var nh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ih(t){return{baseLanes:t,cachePool:u0()}}function ah(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function Mg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(c?Xa(n):qa(),(t=Qe)?(t=Xv(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Fi,overflow:Hi}:null,retryLane:536870912,hydrationErrors:null},a=e0(t),a.return=n,n.child=a,En=n,Qe=null)):t=null,t===null)throw Ba(n);return id(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(qa(),c=n.mode,f=xc({mode:"hidden",children:f},c),r=Ts(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=ih(a),r.childLanes=ah(t,_,a),n.memoizedState=nh,Wo(null,r)):(Xa(n),sh(n,f))}var b=t.memoizedState;if(b!==null){var B=b.dehydrated;if(B!==null)return kS(t,n,f,_,r,B,b,a)}return c?(qa(),c=r.fallback,f=n.mode,b=t.child,B=b.sibling,r=ua(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,B!==null?c=ua(B,c):(c=Ts(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Wo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=ih(a):(f=c.cachePool,f!==null?(b=fn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=u0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=ah(t,_,a),n.memoizedState=nh,Wo(t.child,r)):(Xa(n),a=t.child,t=a.sibling,a=ua(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function sh(t,n){return n=xc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xc(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function yc(t,n,a){return Os(n,t.child,null,a),t=sh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function kS(t,n,a,r,c,f,_,b){if(a)return n.flags&256?(Xa(n),n.flags&=-257,yc(t,n,b)):n.memoizedState!==null?(qa(),n.child=t.child,n.flags|=128,null):(qa(),f=c.fallback,_=n.mode,c=xc({mode:"visible",children:c.children},_),f=Ts(f,_,b,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Os(n,t.child,null,b),c=n.child,c.memoizedState=ih(b),c.childLanes=ah(t,r,b),n.memoizedState=nh,Wo(null,c));if(Xa(n),id(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Oo({value:c,source:null,stack:null})),yc(t,n,b)}if(dn||Cs(t,n,b,!1),r=(b&t.childLanes)!==0,dn||r){if(ka.current!==null)return yc(t,n,b);if(r=Ye,r!==null&&(c=tt(r,b),c!==0&&c!==_.retryLane))throw _.retryLane=c,bs(t,c),$n(r,t,c),th;return nd(f)||Ic(),yc(t,n,b)}return nd(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Qe=yi(f.nextSibling),En=n,xe=!0,za=null,_i=!1,t!==null&&a0(n,t),n=sh(n,c.children),n.flags|=134221824,n)}function Eg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function bg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,r,c,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=f)}function rh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function oh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var _=Nn.current;if(n.flags&128)return Vo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Vo(n,_),c==="backwards"&&t!==null?(rh(t),vn(t,n,r,a),rh(t)):vn(t,n,r,a),r=xe?Lo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Eg(t,a,n);else if(t.tag===19)Eg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=bg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,rh(n)),Sc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,f,r);break;case"together":Sc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=bg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,f,r)}return n.child}function Tg(t,n,a){var r=n.pendingProps;return Ia(n,n.type,r.value),vn(t,n,r.children,a),n.child}function ga(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Cs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=ua(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ua(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function lh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function XS(t,n,a){switch(n.tag){case 3:$(n,n.stateNode.containerInfo),Ia(n,fn,t.memoizedState.cache),As();break;case 27:case 5:Mt(n);break;case 4:$(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Lf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Xa(n),n.flags|=128,null;r=Cs(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?Mg(t,n,a):(Xa(n),t=ga(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return oh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Cs(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return oh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Vo(n,Nn.current),r)break;return null;case 22:return n.lanes=0,gg(t,n,a,n.pendingProps);case 24:Ia(n,fn,t.memoizedState.cache)}return ga(t,n,a)}function Ag(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!lh(t,a)&&(n.flags&128)===0)return dn=!1,XS(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,xe&&(n.flags&1048576)!==0&&i0(n,Lo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Us(n.elementType),n.type=t,typeof t=="function")mf(t)?(r=zs(t,r),n.tag=1,n=yg(null,n,t,r,a)):(n.tag=0,n=eh(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===k){n.tag=11,n=dg(null,n,t,r,a);break t}else if(c===gt){n.tag=14,n=pg(null,n,t,r,a);break t}else if(c===ut){n.tag=10,n.type=t,n=Tg(null,n,a);break t}}throw n=Pt(t)||t,Error(s(306,n,""))}}return n;case 0:return eh(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=zs(r,n.pendingProps),yg(t,n,r,c,a);case 3:t:{if($(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Cf(t,n),Go(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ia(n,fn,r),r!==f.cache&&Mf(n,[fn],a,!0),Ho(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Sg(t,n,r,a);break t}else if(r!==c){c=mi(Error(s(424)),n),Oo(c),n=Sg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Qe=yi(t.firstChild),En=n,xe=!0,za=null,_i=!0,a=g0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(As(),r===c){n=ga(t,n,a);break t}vn(t,n,r,a)}n=n.child}return n;case 26:return br(t,n),t===null?(a=Kv(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=Dv(n.type,n.pendingProps,U.current,n)):n.memoizedState=Kv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Mt(n),t===null&&xe&&(r=n.stateNode=Yv(n.type,n.pendingProps,U.current),En=n,_i=!0,c=Qe,$a(n.type)?(ad=c,Qe=yi(r.firstChild)):Qe=c),vn(t,n,n.pendingProps.children,a),br(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((c=r=Qe)&&(r=I1(r,n.type,n.pendingProps,_i),r!==null?(n.stateNode=r,En=n,Qe=yi(r.firstChild),_i=!1,c=!0):c=!1),c||Ba(n)),Mt(n),c=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,Zh(c,f)?r=null:_!==null&&Zh(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=zf(t,n,LS,null,null,a),Vr._currentValue=c),br(t,n),vn(t,n,r,a),n.child;case 6:return t===null&&xe&&((t=a=Qe)&&(a=F1(a,n.pendingProps,_i),a!==null?(n.stateNode=a,En=n,Qe=null,t=!0):t=!1),t||Ba(n)),null;case 13:return Mg(t,n,a);case 4:return $(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Os(n,null,r,a):vn(t,n,r,a),n.child;case 11:return dg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,br(t,n),vn(t,n,r,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return Tg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Rs(n),c=Rn(c),r=r(c),n.flags|=1,vn(t,n,r,a),n.child;case 14:return pg(t,n,n.type,n.pendingProps,a);case 15:return mg(t,n,n.type,n.pendingProps,a);case 19:return oh(t,n,a);case 31:return VS(t,n,a);case 22:return gg(t,n,a,n.pendingProps);case 24:return Rs(n),r=Rn(fn),t===null?(c=Tf(),c===null&&(c=Ye,f=Ef(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},wf(n),Ia(n,fn,c)):((t.lanes&a)!==0&&(Cf(t,n),Go(n,null,null,a),Ho()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ia(n,fn,r)):(r=f.cache,Ia(n,fn,r),r!==c.cache&&Mf(n,[fn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&Ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:br(t,n),vn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function va(t){t.flags|=4}function ch(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?e_(n,r):e_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(ov())t.flags|=8192;else throw Ls=ic,Af}else t.flags&=-16777217}function wg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!n_(n))if(ov())t.flags|=8192;else throw Ls=ic,Af}function Mc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ll():536870912,t.lanes|=n,Rr|=n)}function Yo(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Ke(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function qS(t,n,a){var r=n.pendingProps;switch(_f(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(n),null;case 1:return Ke(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),da(fn),_t(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(vr(n)?va(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,yf())),Ke(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(va(n),f!==null?(Ke(n),wg(n,f)):(Ke(n),ch(n,c,null,r,a))):f?f!==t.memoizedState?(va(n),Ke(n),wg(n,f)):(Ke(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&va(n),Ke(n),ch(n,c,t,r,a)),null;case 27:if(pt(n),a=U.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&va(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}t=Wt.current,vr(n)?s0(n):(t=Yv(c,r,a),n.stateNode=t,va(n))}return Ke(n),n.subtreeFlags&=-33554433,null;case 5:if(pt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&va(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ke(n),n.subtreeFlags&=-33554433,null}if(f=Wt.current,vr(n))s0(n);else{var _=al(U.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}f[zt]=n,f[Ht]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Ln(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&va(n)}}return Ke(n),n.subtreeFlags&=-33554433,ch(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&va(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=U.current,vr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=En,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[zt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Av(t.nodeValue,a)),t||Ba(n,!0)}else t=al(t).createTextNode(r),t[zt]=n,n.stateNode=t}return Ke(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=vr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[zt]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),t=!1}else a=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ke(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=vr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[zt]=n}else As(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ke(n),c=!1}else c=yf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mc(n,n.updateQueue),Ke(n),null);case 4:return _t(),t===null&&Xh(n.stateNode.containerInfo),n.flags|=67108864,Ke(n),null;case 10:return da(n.type),Ke(n),null;case 19:if(Of(n),r=n.memoizedState,r===null)return Ke(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Yo(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=oc(t),f!==null){for(n.flags|=128,Yo(r,!1),t=f.updateQueue,n.updateQueue=t,Mc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)t0(a,t),a=a.sibling;return Vo(n,Nn.current&1|2),xe&&fa(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>Oc&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304)}else{if(!c)if(t=oc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Mc(n,t),Yo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!xe)return Ke(n),null}else 2*q()-r.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Yo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,f=Nn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||xe?Vo(n,f):(a=f,ot(Dn,n),ot(Nn,a),Hn===null&&(Hn=n)),xe&&fa(n,r.treeForkCount),t}return Ke(n),null;case 22:case 23:return ai(n),Uf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Ke(n),n.subtreeFlags&6&&(n.flags|=8192)):Ke(n),a=n.updateQueue,a!==null&&Mc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&ie(Ns),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),da(fn),Ke(n),null;case 25:return null;case 30:return n.flags|=33554432,Ke(n),null}throw Error(s(156,n.tag))}function WS(t,n){switch(_f(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return da(fn),_t(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return pt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));As()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Of(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return _t(),null;case 10:return da(n.type),null;case 22:case 23:return ai(n),Uf(),t!==null&&ie(Ns),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return da(fn),null;case 25:return null;default:return null}}function Cg(t,n){switch(_f(n),n.tag){case 3:da(fn),_t();break;case 26:case 27:case 5:pt(n);break;case 4:_t();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Of(n);break;case 10:da(n.type);break;case 22:case 23:ai(n),Uf(),t!==null&&ie(Ns);break;case 24:da(fn)}}function jo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==c)}}catch(b){Fe(n,n.return,b)}}function Wa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,c=n;var B=a,J=b;try{J()}catch(lt){Fe(c,B,lt)}}}r=r.next}while(r!==f)}}catch(lt){Fe(n,n.return,lt)}}function Rg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{_0(n,a)}catch(r){Fe(t,t.return,r)}}}function Dg(t,n,a){a.props=zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Fe(t,n,r)}}function Gi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=la(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Bv(f)),r=c.ref;break;case 7:if(t.stateNode===null){var _=new ci(t);m(t.child,!1,z1,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){Fe(t,n,b)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Fe(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Fe(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)kv(t.stateNode,n[a])}function Ng(t){for(var n=t.return;n!==null&&(fh(n)&&kv(t.stateNode,n.stateNode),!uh(n));)n=n.return}function Zo(t){for(var n=t.return;n!==null&&(fh(n)&&B1(t.stateNode,n.stateNode),!uh(n));)n=n.return}function uh(t){return t.tag===5||t.tag===3||t.tag===27}function fh(t){return t&&t.tag===7&&t.stateNode!==null}function hh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Fe(t,t.return,c)}}function dh(t,n,a){try{var r=t.stateNode;_1(r,t.type,a,n),r[Ht]=n}catch(c){Fe(t,t.return,c)}}function Ug(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function ph(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ug(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function mh(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii)),Ec(t,r),Ue=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(mh(t,n,a,r),t=t.sibling;t!==null;)mh(t,n,a,r),t=t.sibling}function bc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,r),Ue=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bc(t,n,a,r),t=t.sibling;t!==null;)bc(t,n,a,r),t=t.sibling}function Lg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,r,a),n[zt]=t,n[Ht]=a}catch(f){Fe(t,t.return,f)}}var Tc=!1,si=null;function Og(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tc=!0)}var Vi=null;function Pg(){var t=Vi;return Vi=null,t}var Qn=0;function Tr(t,n,a,r,c){return Qn=0,zg(t.child,n,a,r,c)}function zg(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=Jh(_);r.push(b),b.view&&(f=!0)}else f||Jh(_).view&&(f=!0);Tc=!0,Pv(_,Qn===0?n:n+"_"+Qn,a),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||zg(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function ki(t,n){for(;t!==null;)t.tag===5?zv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ki(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ca(n.default,n.share),n!=="none"&&(Tr(t,a,n,null,!1)||ki(t.child,!1))}t=t.sibling}}function gh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=la(r,a),f=ca(r.default,a.paired?r.share:r.enter);f!=="none"?Tr(t,c,f,null,!1)?(Ac(t),a.paired||n||Lr(t,r.onEnter)):ki(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t,n),t=t.sibling;else Ac(t)}function vh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=ca(a.default,a.share);if(f!=="none"&&(Tr(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Lr(t,a.onShare)):ki(t.child,!1)),n.delete(r),n.size===0)break}}}vh(t)}t=t.sibling}}}function _h(t){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode),r=si!==null?si.get(a):void 0,c=ca(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Tr(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,si.delete(a),Lr(t,n.onShare)):Lr(t,n.onExit):ki(t.child,!1)),si!==null&&vh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_h(t),t=t.sibling;else si!==null&&vh(t)}function Bg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=la(n,t.stateNode);n=ca(n.default,n.update),t.flags&=-5,n!=="none"&&Tr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Bg(t);t=t.sibling}}function xh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ki(t.child,!1))}xh(t)}t=t.sibling}}function wc(t){if(t.tag===30)t.stateNode.paired=null,ki(t.child,!1),xh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wc(t),t=t.sibling;else xh(t)}function Ig(t){for(t=t.child;t!==null;)t.tag===30?ki(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ig(t),t=t.sibling}function yh(t,n,a,r,c,f,_){for(var b=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&Qn<f.length){var J=f[Qn],lt=Jh(B);(J.view||lt.view)&&(b=!0);var St;if(St=(t.flags&4)===0)if(lt.clip)St=!0;else{St=J.rect;var Z=lt.rect;St=St.y!==Z.y||St.x!==Z.x||St.height!==Z.height||St.width!==Z.width}St&&(t.flags|=4),lt.abs?lt=!J.abs:(J=J.rect,lt=lt.rect,lt=J.height!==lt.height||J.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Pv(B,Qn===0?a:a+"_"+Qn,c),b&&(t.flags&4)!==0||(Vi===null&&(Vi=[]),Vi.push(B,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:yh(t,n.child,a,r,c,f,_)&&(b=!0));n=n.sibling}return b}function Fg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=la(a,r),f=ca(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Qn=0,c=yh(r,b,c,c,f,_,!1),(t.flags&4)!==0&&c&&Lr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Fg(t);t=t.sibling}}var bn=!1,Be=!1,Xi=!1,Sh=!1,Hg=typeof WeakSet=="function"?WeakSet:Set,Tn=null,qi=!1,Qo=!1,Cc=!1,Mh=!1;function YS(t,n,a){if(t=t.containerInfo,Yh=kr,t=Xm(t),lf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,B=-1,J=-1,lt=0,St=0,Z=t,rt=null;e:for(;;){for(var It;Z!==r||f!==0&&Z.nodeType!==3||(B=b+f),Z!==_||c!==0&&Z.nodeType!==3||(J=b+c),Z.nodeType===3&&(b+=Z.nodeValue.length),(It=Z.firstChild)!==null;)rt=Z,Z=It;for(;;){if(Z===t)break e;if(rt===r&&++lt===f&&(B=b),rt===_&&++St===c&&(J=b),(It=Z.nextSibling)!==null)break;Z=rt,rt=Z.parentNode}Z=It}r=B===-1||J===-1?null:{start:B,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(jh={focusedElem:t,selectionRange:r},kr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&_h(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Og(t),Rc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&_h(r),Rc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Og(t),Rc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Tn=r):(a&&Bg(t),Rc(a))}}si=null}function Rc(t){for(;Tn!==null;){var n=Tn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=zs(n.type,c);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){Fe(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)ed(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":ed(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=la(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=ca(c.default,c.update),c!=="none"&&Tr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Tn=r;break}Tn=n.return}}function Gg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Wi(t,a),r&4&&jo(5,a);break;case 1:if(Wi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Fe(a,a.return,_)}else{var c=zs(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Fe(a,a.return,_)}}r&64&&Rg(a),r&512&&Gi(a,a.return);break;case 3:if(Wi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{_0(t,n)}catch(_){Fe(a,a.return,_)}}break;case 27:n===null&&r&4&&Lg(a);case 26:case 5:Wi(t,a),n===null&&r&4&&hh(a),r&512&&Gi(a,a.return);break;case 12:Wi(t,a);break;case 31:Wi(t,a),r&4&&qg(t,a);break;case 13:Wi(t,a),r&4&&Wg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=s1.bind(null,a),H1(t,a))));break;case 22:if(r=a.memoizedState!==null||bn,!r){var f=n!==null&&n.memoizedState!==null||Be;n=bn,c=Be,bn=r,(Be=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ci(t,a,r)):Wi(t,a),bn=n,Be=c}break;case 30:Wi(t,a),r&512&&Gi(a,a.return);break;case 7:r&512&&Gi(a,a.return);default:Wi(t,a)}}function Eh(t,n){for(t=t.child;t!==null;)Vg(t,n),t=t.sibling}function Vg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(B){Fe(t,t.return,B)}bh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(B){Fe(t,t.return,B)}break;case 18:try{var b=t.stateNode;n?Ov(b,!0):Ov(t.stateNode,!1)}catch(B){Fe(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&Eh(t,n);break;default:Eh(t,n)}}function bh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Vg(a,r);break t;case 22:a.memoizedState===null&&bh(a,r);break t;default:bh(a,r)}}t=t.sibling}}function kg(t){var n=t.alternate;n!==null&&(t.alternate=null,kg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Me(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,Kn=!1;function Ai(t,n,a){for(a=a.child;a!==null;)Xg(t,n,a),a=a.sibling}function Xg(t,n,a){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(Ce,a)}catch{}switch(a.tag){case 26:Be||Un(a,n),Ai(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||Un(a,n),Zo(a);var r=an,c=Kn;$a(a.type)&&(an=a.stateNode,Kn=!1),Ai(t,n,a),jv(a.stateNode,a.type,a.memoizedProps),an=r,Kn=c;break;case 5:Be||Un(a,n),Zo(a);case 6:if(a.tag===6&&Zo(a),r=an,c=Kn,an=null,Ai(t,n,a),an=r,Kn=c,an!==null)if(Kn)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode),Ue=!0}catch(f){Fe(a,n,f)}else try{an.removeChild(a.stateNode),Ue=!0}catch(f){Fe(a,n,f)}break;case 18:an!==null&&(Kn?(t=an,Lv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Xr(t)):Lv(an,a.stateNode));break;case 4:r=an,c=Kn,an=a.stateNode.containerInfo,Kn=!0,Ai(t,n,a),an=r,Kn=c;break;case 0:case 11:case 14:case 15:Wa(2,a,n),Be||Wa(4,a,n),Ai(t,n,a);break;case 1:Be||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Dg(a,n,r)),Ai(t,n,a);break;case 21:Ai(t,n,a);break;case 22:Be=(r=Be)||a.memoizedState!==null,Ai(t,n,a),Be=r;break;case 30:Un(a,n),Ai(t,n,a);break;case 7:Be||Un(a,n),Ai(t,n,a);break;default:Ai(t,n,a)}}function qg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Xr(t)}catch(a){Fe(n,n.return,a)}}}function Wg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Xr(t)}catch(a){Fe(n,n.return,a)}}function jS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Hg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Hg),n;default:throw Error(s(435,t.tag))}}function Dc(t,n){var a=jS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=r1.bind(null,t,r);r.then(c,c)}})}function qn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],_=t,b=n,B=b;t:for(;B!==null;){switch(B.tag){case 27:if($a(B.type)){an=B.stateNode,Kn=!1;break t}break;case 5:an=B.stateNode,Kn=!1;break t;case 3:case 4:an=B.stateNode.containerInfo,Kn=!0;break t}B=B.return}if(an===null)throw Error(s(160));Xg(_,b,f),an=null,Kn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Yg(n,t,a),n=n.sibling}var wi=null;function Yg(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}qn(n,t,a),Wn(t),c&4&&(Wa(3,t,t.return),jo(3,t),Wa(5,t,t.return));break;case 1:qn(n,t,a),Wn(t),c&512&&(Be||r===null||Un(r,r.return)),c&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=wi,qn(n,t,a),Wn(t),c&512&&(Be||r===null||Un(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=Dv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ze]||r[zt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Ln(r,n,a),r[zt]=t,$e(r),n=r;break t;case"link":if(f=t_("link","href",c).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;case"meta":if(f=t_("meta","content",c).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[zt]=t,$e(r),n=r}t.stateNode=n}else bn||ld(f,t.type,t.stateNode);else t.stateNode=$v(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Be||n.parentNode.removeChild(n)):c.count--,a===null?bn||ld(f,t.type,t.stateNode):$v(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&dh(t,t.memoizedProps,r.memoizedProps);break;case 27:qn(n,t,a),Wn(t),c&512&&(Be||r===null||Un(r,r.return)),r!==null&&c&4&&dh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=Xi,Xi=!1,qn(n,t,a),Xi=f,Wn(t),c&512&&(Be||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{or(n,""),Ue=!0}catch(lt){Fe(t,t.return,lt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,dh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(Sh=!0);break;case 6:if(qn(n,t,a),Wn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(lt){Fe(t,t.return,lt)}}break;case 3:if(Ue=!1,qc=null,f=wi,wi=sl(n.containerInfo),qn(n,t,a),wi=f,Wn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Xr(n.containerInfo)}catch(lt){Fe(t,t.return,lt)}Sh&&(Sh=!1,jg(t)),Ue=!1;break;case 4:c=Xi,Xi=bn,r=pm(),f=wi,wi=sl(t.stateNode.containerInfo),qn(n,t,a),Wn(t),wi=f,Ue&&Qo&&(Cc=!0),Ue=r,Xi=c;break;case 12:qn(n,t,a),Wn(t);break;case 31:qn(n,t,a),Wn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 13:qn(n,t,a),Wn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lc=q()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=bn,B=Be,J=Xi;bn=b||f,Xi=J||f,Be=B||_,qn(n,t,a),Be=B,Xi=J,bn=b,Wn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||bn||Be||(n=_||Be,a=bn,r=Be,bn=f||bn,Be=n,Ya(t,2),bn=a,Be=r),!f&&Xi||Eh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Dc(t,a))));break;case 19:qn(n,t,a),Wn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 30:c&512&&(Be||r===null||Un(r,r.return)),c=pm(),f=Qo,_=(a&335544064)===a,b=t.memoizedProps,Qo=_&&ca(b.default,b.update)!=="none",qn(n,t,a),Wn(t),_&&r!==null&&Ue&&(t.flags|=4),Qo=f,Ue=c;break;case 21:break;case 7:c&512&&(Be||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:qn(n,t,a),Wn(t)}}function Wn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Ug(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(fh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(uh(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,B=ph(t);bc(t,B,b,_);break;case 5:var J=a.stateNode;a.flags&32&&(or(J,""),a.flags&=-33);var lt=ph(t);bc(t,lt,J,_);break;case 3:case 4:var St=a.stateNode.containerInfo,Z=ph(t);mh(t,Z,St,_);break;default:throw Error(s(161))}}catch(rt){Fe(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function jg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;jg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,kr=!0,n.reset(),kr=!1),t=t.sibling}}function Ar(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Zg(n,t),n=n.sibling;else Fg(n)}function Zg(t,n){var a=t.alternate;if(a===null)gh(t,!1);else switch(t.tag){case 3:if(Mh=qi=!1,Pg(),Ar(n,t),!qi&&!Cc){if(t=Vi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];zv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mh=!0}Vi=null;break;case 5:Ar(n,t);break;case 4:r=qi,qi=!1,Ar(n,t),qi&&(Cc=!0),qi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?gh(t,!1):Ar(n,t));break;case 30:r=qi,c=Pg(),qi=!1,Ar(n,t),qi&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=la(f,_),_=la(a.memoizedProps,_);var b=ca(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Qn=0,n=yh(t,a,n,_,b,f,!0),Qn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Lr(t,t.memoizedProps.onUpdate),Vi=c):c!==null&&(c.push.apply(c,Vi),Vi=c),qi=(t.flags&32)!==0?!0:r;break;default:Ar(n,t)}}function Wi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Gg(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Ya(a,r);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Dg(a,a.return,c),Ya(a,r);break;case 27:(r&2)!==0&&jv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Zo(a),Ya(a,r);break;case 6:Zo(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Be||c.parentNode.removeChild(c),Ya(a,r);break;case 22:a.memoizedState===null&&Ya(a,r);break;case 30:Un(a,a.return),Ya(a,r);break;case 7:Un(a,a.return);default:Ya(a,r)}t=t.sibling}}function Ci(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,_=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ci(c,f,a),jo(4,f);break;case 1:if(Ci(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){Fe(r,r.return,lt)}if(r=f,c=r.updateQueue,c!==null){var B=r.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)v0(J[c],B)}catch(lt){Fe(r,r.return,lt)}}b&&_&64&&Rg(f),Gi(f,f.return);break;case 27:(a&2)!==0&&Lg(f);case 5:f.tag!==5&&f.tag!==27||Ng(f),Ci(c,f,a),b&&r===null&&_&4&&hh(f),Gi(f,f.return);break;case 6:Ng(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||bn||ld(sl(B.ownerDocument),f.type,B),Ci(c,f,a),b&&r===null&&_&4&&hh(f),Gi(f,f.return);break;case 12:Ci(c,f,a);break;case 31:Ci(c,f,a),b&&_&4&&qg(c,f);break;case 13:Ci(c,f,a),b&&_&4&&Wg(c,f);break;case 22:f.memoizedState===null&&Ci(c,f,a),Gi(f,f.return);break;case 30:Ci(c,f,a),Gi(f,f.return);break;case 7:Gi(f,f.return);default:Ci(c,f,a)}n=n.sibling}}function Th(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Po(a))}function Ah(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Po(t))}function xi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)Qg(t,n,a,r),n=n.sibling;else c&&Ig(n)}function Qg(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&wc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,r),f&2048&&jo(9,n);break;case 1:xi(t,n,a,r);break;case 3:xi(t,n,a,r),c&&Mh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Po(f)));break;case 12:if(f&2048){xi(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,b=_.id,B=_.onPostCommit;typeof B=="function"&&B(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){Fe(n,n.return,J)}}else xi(t,n,a,r);break;case 31:xi(t,n,a,r);break;case 13:xi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&wc(b),_._visibility&2?xi(t,n,a,r):Ko(t,n)):(c&&b!==null&&b.memoizedState!==null&&wc(n),_._visibility&2?xi(t,n,a,r):(_._visibility|=2,wr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Th(b,n);break;case 24:xi(t,n,a,r),f&2048&&Ah(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(ki(f.child,!0),ki(n.child,!0))),xi(t,n,a,r);break;default:xi(t,n,a,r)}}function wr(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,b=a,B=r,J=_.flags;switch(_.tag){case 0:case 11:case 15:wr(f,_,b,B,c),jo(8,_);break;case 23:break;case 22:var lt=_.stateNode;_.memoizedState!==null?lt._visibility&2?wr(f,_,b,B,c):Ko(f,_):(lt._visibility|=2,wr(f,_,b,B,c)),c&&J&2048&&Th(_.alternate,_);break;case 24:wr(f,_,b,B,c),c&&J&2048&&Ah(_.alternate,_);break;default:wr(f,_,b,B,c)}n=n.sibling}}function Ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Ko(a,r),c&2048&&Th(r.alternate,r);break;case 24:Ko(a,r),c&2048&&Ah(r.alternate,r);break;default:Ko(a,r)}n=n.sibling}}var Bs=8192;function Is(t,n,a){if(t.subtreeFlags&Bs)for(t=t.child;t!==null;)Kg(t,n,a),t=t.sibling}function Kg(t,n,a){switch(t.tag){case 26:Is(t,n,a),t.flags&Bs&&(t.memoizedState!==null?tM(a,wi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&a_(a,t)));break;case 5:Is(t,n,a),t.flags&Bs&&(t=t.stateNode,(n&335544128)===n&&a_(a,t));break;case 3:case 4:var r=wi;wi=sl(t.stateNode.containerInfo),Is(t,n,a),wi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Bs,Bs=16777216,Is(t,n,a),Bs=r):Is(t,n,a));break;case 30:if((t.flags&Bs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,si===null&&(si=new Map),si.set(r,c)}Is(t,n,a);break;default:Is(t,n,a)}}function Jg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Jo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,tv(r,t)}Jg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)$g(t),t=t.sibling}function $g(t){switch(t.tag){case 0:case 11:case 15:Jo(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Jo(t);break;case 12:Jo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Nc(t)):Jo(t);break;default:Jo(t)}}function Nc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,tv(r,t)}Jg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Nc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Nc(n));break;default:Nc(n)}t=t.sibling}}function tv(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Po(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Tn=r;else t:for(a=t;Tn!==null;){r=Tn;var c=r.sibling,f=r.return;if(kg(r),r===a){Tn=null;break t}if(c!==null){c.return=f,Tn=c;break t}Tn=f}}}var ZS={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},QS=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ye=null,Ee=null,Ae=0,Ie=0,ri=null,ja=!1,Cr=!1,wh=!1,_a=0,on=0,Za=0,Fs=0,Uc=0,oi=0,Rr=0,$o=null,Jn=null,Ch=!1,Lc=0,ev=0,Oc=1/0,Pc=null,Qa=null,sn=0,Ri=null,Hs=null,Yi=0,Rh=0,Dh=null,nv=null,Dr=null,Nr=null,Ur=null,tl=0,zc=null;function li(){return(Pe&2)!==0&&Ae!==0?Ae&-Ae:Ct.T!==null?Hh():at()}function iv(){if(oi===0)if((Ae&536870912)===0||xe){var t=ys;ys<<=1,(ys&3932160)===0&&(ys=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function Lr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Bv(la(t.memoizedProps,a))),Nr===null&&(Nr=[]),Nr.push(n.bind(null,r))}}function $n(t,n,a){(t===Ye&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Or(t,0),Ka(t,Ae,oi,!1)),Ss(t,a),((Pe&2)===0||t!==Ye)&&(t===Ye&&((Pe&2)===0&&(Fs|=a),on===4&&Ka(t,Ae,oi,!1)),ji(t))}function av(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),c=r?$S(t,n):Uh(t,n,!0),f=r;do{if(c===0){Cr&&!r&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!KS(a)){c=Uh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;c=$o;var B=b.current.memoizedState.isDehydrated;if(B&&(Or(b,_).flags|=256),_=Uh(b,_,!1),_!==2&&_!==6){if(wh&&!B){b.errorRecoveryDisabledLanes|=f,Fs|=f,c=4;break t}f=Jn,Jn=c,f!==null&&(Jn===null?Jn=f:Jn.push.apply(Jn,f))}c=_}if(f=!1,c!==2)continue}}if(c===1){Or(t,0),Ka(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(r,n,oi,!ja);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Lc+300-q(),10<c)){if(Ka(r,n,oi,!ja),aa(r,0,!0)!==0)break t;Yi=n,r.timeoutHandle=Kh(sv.bind(null,r,a,Jn,Pc,Ch,n,oi,Fs,Rr,ja,f,"Throttled",-0,0),c);break t}sv(r,a,Jn,Pc,Ch,n,oi,Fs,Rr,ja,f,null,-0,0)}}break}while(!0);ji(t)}function sv(t,n,a,r,c,f,_,b,B,J,lt,St,Z,rt){t.timeoutHandle=-1;var It=n.subtreeFlags,$t=(f&335544064)===f;if(St=null,($t||It&8192||(It&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},si=null,Kg(n,f,St),$t&&(It=St,$t=t.containerInfo,$t=($t.nodeType===9?$t:$t.ownerDocument).__reactViewTransition,$t!=null&&(It.count++,It.waitingForViewTransition=!0,It=ll.bind(It),$t.finished.then(It,It))),It=(f&62914560)===f?Lc-q():(f&4194048)===f?ev-q():0,It=eM(St,It),It!==null)){Yi=f,t.cancelPendingCommit=It(dv.bind(null,t,n,f,a,r,c,_,b,B,J,lt,St,null,Z,rt)),Ka(t,f,_,!J);return}dv(t,n,f,a,r,c,_,b,B,J,lt,St)}function KS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ii(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,r){n=Mo(t,n),n&=~Uc,n&=~Fs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-In(c),_=1<<f;r[f]=-1,c&=~_}a!==0&&Ol(t,a,n)}function Bc(){return(Pe&6)===0?(el(0),!1):!0}function Nh(){if(Ee!==null){if(Ie===0)var t=Ee.return;else t=Ee,ha=ws=null,Ff(t),yr=null,Io=0,t=Ee;for(;t!==null;)Cg(t.alternate,t),t=t.return;Ee=null}}function Or(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,S1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,Nh(),Ye=t,Ee=a=ua(t.current,null),Ae=n,Ie=0,ri=null,ja=!1,Cr=Na(t,n),wh=!1,Rr=oi=Uc=Fs=Za=on=0,Jn=$o=null,Ch=!1,_a=Mo(t,n),ql(),a}function rv(t,n){de=null,Ct.H=gc,n===xr||n===nc?(n=d0(),Ie=3):n===Af?(n=d0(),Ie=4):Ie=n===th?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Ee===null&&(on=1,vc(t,mi(n,t.current)))}function ov(){var t=Dn.current;return t===null?!0:(Ae&4194048)===Ae?Hn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Hn:!1}function lv(){var t=Ct.H;return Ct.H=gc,t===null?gc:t}function cv(){var t=Ct.A;return Ct.A=ZS,t}function Ic(){on=4,ja||(Ae&4194048)!==Ae&&Dn.current!==null||(Cr=!0),(Za&134217727)===0&&(Fs&134217727)===0||Ye===null||Ka(Ye,Ae,oi,!1)}function Uh(t,n,a){var r=Pe;Pe|=2;var c=lv(),f=cv();(Ye!==t||Ae!==n)&&(Pc=null,Or(t,n)),n=!1;var _=on;t:do try{if(Ie!==0&&Ee!==null){var b=Ee,B=ri;switch(Ie){case 8:Nh(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var J=Ie;if(Ie=0,ri=null,Pr(t,b,B,J),a&&Cr){_=0;break t}break;default:J=Ie,Ie=0,ri=null,Pr(t,b,B,J)}}JS(),_=on;break}catch(lt){rv(t,lt)}while(!0);return n&&t.shellSuspendCounter++,ha=ws=null,Pe=r,Ct.H=c,Ct.A=f,Ee===null&&(Ye=null,Ae=0,ql()),_}function JS(){for(;Ee!==null;)uv(Ee)}function $S(t,n){var a=Pe;Pe|=2;var r=lv(),c=cv();Ye!==t||Ae!==n?(Pc=null,Oc=q()+500,Or(t,n)):Cr=Na(t,n);t:do try{if(Ie!==0&&Ee!==null){n=Ee;var f=ri;e:switch(Ie){case 1:Ie=0,ri=null,Pr(t,n,f,1);break;case 2:case 9:if(f0(f)){Ie=0,ri=null,fv(n);break}n=function(){Ie!==2&&Ie!==9||Ye!==t||(Ie=7),ji(t)},f.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:f0(f)?(Ie=0,ri=null,fv(n)):(Ie=0,ri=null,Pr(t,n,f,7));break;case 5:var _=null;switch(Ee.tag){case 26:_=Ee.memoizedState;case 5:case 27:var b=Ee;if(_?n_(_):b.stateNode.complete){Ie=0,ri=null;var B=b.sibling;if(B!==null)Ee=B;else{var J=b.return;J!==null?(Ee=J,Fc(J)):Ee=null}break e}}Ie=0,ri=null,Pr(t,n,f,5);break;case 6:Ie=0,ri=null,Pr(t,n,f,6);break;case 8:Nh(),on=6;break t;default:throw Error(s(462))}}t1();break}catch(lt){rv(t,lt)}while(!0);return ha=ws=null,Ct.H=r,Ct.A=c,Pe=a,Ee!==null?0:(Ye=null,Ae=0,ql(),on)}function t1(){for(;Ee!==null&&!he();)uv(Ee)}function uv(t){var n=Ag(t.alternate,t,_a);t.memoizedProps=t.pendingProps,n===null?Fc(t):Ee=n}function fv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=xg(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=xg(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:Ff(n);var r=n;r===En&&(xe?(Kl(r),r.tag===5&&r.stateNode!=null&&(Qe=r.stateNode)):(Kl(r),xe=!0));default:Cg(a,n),n=Ee=t0(n,_a),n=Ag(a,n,_a)}t.memoizedProps=t.pendingProps,n===null?Fc(t):Ee=n}function Pr(t,n,a,r){ha=ws=null,Ff(n),yr=null,Io=0;var c=n.return;try{if(GS(t,c,n,a,Ae)){on=1,vc(t,mi(a,t.current)),Ee=null;return}}catch(f){if(c!==null)throw Ee=c,f;on=1,vc(t,mi(a,t.current)),Ee=null;return}n.flags&32768?(xe||r===1?t=!0:Cr||(Ae&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),hv(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){hv(n,ja);return}t=n.return;var a=qS(n.alternate,n,_a);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);on===0&&(on=5)}function hv(t,n){do{var a=WS(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);on=6,Ee=null}function dv(t,n,a,r,c,f,_,b,B,J,lt,St){t.cancelPendingCommit=null;do Hc();while(sn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ye&&(Ee=Ye=null,Ae=0),Hs=n,Ri=t,Yi=a,Dh=c,nv=r,e1(t,n,a,_,b,B,St)}}function e1(t,n,a,r,c,f,_){var b=n.lanes|n.childLanes;if(Rh=b,b|=df,ku(t,a,b,r,c,f),Nr=null,(a&335544064)===a?(Ur=RS(t),r=10262):(Ur=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,o1(Vt,function(){return zh(),null})):(t.callbackNode=null,t.callbackPriority=0),Tc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null,c=Ot.p,Ot.p=2,f=Pe,Pe|=4;try{YS(t,n,a)}finally{Pe=f,Ot.p=c,Ct.T=r}}sn=1,Tc?Dr=w1(_,t.containerInfo,Ur,Lh,Oh,i1,Ph,zh,n1):(Lh(),Oh(),Ph())}function n1(t){if(sn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function i1(){sn===3&&(sn=0,Zg(Hs,Ri),sn=4)}function Lh(){if(sn===1){sn=0;var t=Ri,n=Hs,a=Yi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Ct.T,Ct.T=null;var c=Ot.p;Ot.p=2;var f=Pe;Pe|=4;try{Qo=Cc=!1,Yg(n,t,a),a=jh;var _=Xm(t.containerInfo),b=a.focusedElem,B=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&km(b.ownerDocument.documentElement,b)){if(B!==null&&lf(b)){var J=B.start,lt=B.end;if(lt===void 0&&(lt=J),"selectionStart"in b)b.selectionStart=J,b.selectionEnd=Math.min(lt,b.value.length);else{var St=b.ownerDocument||document,Z=St&&St.defaultView||window;if(Z.getSelection){var rt=Z.getSelection(),It=b.textContent.length,$t=Math.min(B.start,It),pe=B.end===void 0?$t:Math.min(B.end,It);!rt.extend&&$t>pe&&(_=pe,pe=$t,$t=_);var K=Vm(b,$t),X=Vm(b,pe);if(K&&X&&(rt.rangeCount!==1||rt.anchorNode!==K.node||rt.anchorOffset!==K.offset||rt.focusNode!==X.node||rt.focusOffset!==X.offset)){var st=St.createRange();st.setStart(K.node,K.offset),rt.removeAllRanges(),$t>pe?(rt.addRange(st),rt.extend(X.node,X.offset)):(st.setEnd(X.node,X.offset),rt.addRange(st))}}}}for(St=[],rt=b;rt=rt.parentNode;)rt.nodeType===1&&St.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<St.length;b++){var yt=St[b];yt.element.scrollLeft=yt.left,yt.element.scrollTop=yt.top}}kr=!!Yh,jh=Yh=null}finally{Pe=f,Ot.p=c,Ct.T=r}}t.current=n,sn=2}}function Oh(){if(sn===2){sn=0;var t=Ri,n=Hs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Ct.T,Ct.T=null;var r=Ot.p;Ot.p=2;var c=Pe;Pe|=4;try{Gg(t,n.alternate,n)}finally{Pe=c,Ot.p=r,Ct.T=a}}sn=3}}function Ph(){if(sn===4||sn===3){sn=0;var t=Dr;Dr=null,Oe();var n=Ri,a=Hs,r=Yi,c=nv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?sn=5:(sn=0,Hs=Ri=null,pv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Qa=null),ft(r),a=a.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(Ce,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Ct.T,f=Ot.p,Ot.p=2,Ct.T=null;try{for(var _=n.onRecoverableError,b=0;b<c.length;b++){var B=c[b];_(B.value,{componentStack:B.stack})}}finally{Ct.T=a,Ot.p=f}}if(c=Nr,_=Ur,Ur=null,c!==null&&(Nr=null,_===null&&(_=[]),t!==null))for(B=0;B<c.length;B++)a=(0,c[B])(_),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&Hc(),ji(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===zc?tl++:(tl=0,zc=n):(tl=0,zc=null),el(0)}}function pv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Po(n)))}function Hc(){return Dr!==null&&(Dr.skipTransition(),Dr=null),Lh(),Oh(),Ph(),zh()}function zh(){if(sn!==5)return!1;var t=Ri,n=Rh;Rh=0;var a=ft(Yi),r=Ct.T,c=Ot.p;try{Ot.p=32>a?32:a,Ct.T=null,a=Dh,Dh=null;var f=Ri,_=Yi;if(sn=0,Hs=Ri=null,Yi=0,(Pe&6)!==0)throw Error(s(331));var b=Pe;if(Pe|=4,$g(f.current),Qg(f,f.current,_,a),Pe=b,el(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(Ce,f)}catch{}return!0}finally{Ot.p=c,Ct.T=r,pv(t,n)}}function mv(t,n,a){n=mi(a,n),n=$f(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(Ss(t,2),ji(t))}function Fe(t,n,a){if(t.tag===3)mv(t,t,a);else for(;n!==null;){if(n.tag===3){mv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Qa===null||!Qa.has(r))){t=mi(a,t),a=fg(2),r=Va(n,a,2),r!==null&&(hg(a,r,n,t),Ss(r,2),ji(r));break}}n=n.return}}function Bh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new QS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(wh=!0,c.add(a),t=a1.bind(null,t,n,a),n.then(t,t))}function a1(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ye===t&&(Ae&a)===a&&((on===4||on===3&&(Ae&62914560)===Ae&&300>q()-Lc)&&(Pe&2)===0?Or(t,0):Uc|=a,Rr===Ae&&(Rr=0)),ji(t)}function gv(t,n){n===0&&(n=Ll()),t=bs(t,n),t!==null&&(Ss(t,n),ji(t))}function s1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),gv(t,a)}function r1(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),gv(t,a)}function o1(t,n){return Yt(t,n)}var zr=null,Br=null,Ih=!1,Gc=!1,Fh=!1,Ja=0;function ji(t){t!==Br&&t.next===null&&(Br===null?zr=Br=t:Br=Br.next=t),Gc=!0,Ih||(Ih=!0,c1())}function el(t,n){if(!Fh&&Gc){Fh=!0;do for(var a=!1,r=zr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var _=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-In(42|t)+1)-1,f&=c&~(_&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,yv(r,f))}else f=Ae,f=aa(r,r===Ye?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Na(r,f)||(a=!0,yv(r,f));r=r.next}while(a);Fh=!1}}function l1(){vv()}function vv(){Gc=Ih=!1;var t=0;Ja!==0&&y1()&&(t=Ja);for(var n=q(),a=null,r=zr;r!==null;){var c=r.next,f=_v(r,n);f===0?(r.next=null,a===null?zr=c:a.next=c,c===null&&(Br=a)):(a=r,(t!==0||(f&3)!==0)&&(Gc=!0)),r=c}sn!==0&&sn!==5||el(t),Ja!==0&&(Ja=0)}function _v(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-In(f),b=1<<_,B=c[_];B===-1?((b&a)===0||(b&r)!==0)&&(c[_]=Vu(b,n)):B<=n&&(t.expiredLanes|=b),f&=~b}if(n=Ye,a=Ae,a=aa(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&me(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&me(r),ft(a)){case 2:case 8:a=Et;break;case 32:a=Vt;break;case 268435456:a=oe;break;default:a=Vt}return r=xv.bind(null,t),a=Yt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&me(r),t.callbackPriority=2,t.callbackNode=null,2}function xv(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var r=Ae;return r=aa(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(av(t,r,n),_v(t,q()),t.callbackNode!=null&&t.callbackNode===a?xv.bind(null,t):null)}function yv(t,n){if(Hc())return null;av(t,n,!0)}function c1(){M1(function(){(Pe&6)!==0?Yt(mt,l1):vv()})}function Hh(){if(Ja===0){var t=Ds;t===0&&(t=xs,xs<<=1,(xs&261888)===0&&(xs=256)),Ja=t}return Ja}function Sv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(t)}function u1(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Sv((c[Ht]||null).action),_=r.submitter;_&&(n=(n=_[Ht]||null)?Sv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var b=new Gl("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ja!==0){var B=new FormData(c,_);jf(a,{pending:!0,data:B,method:c.method,action:f},null,B)}}else typeof f=="function"&&(b.preventDefault(),B=new FormData(c,_),jf(a,{pending:!0,data:B,method:c.method,action:f},f,B))},currentTarget:c}]})}}for(var Gh=0;Gh<hf.length;Gh++){var Vh=hf[Gh],f1=Vh.toLowerCase(),h1=Vh[0].toUpperCase()+Vh.slice(1);Ti(f1,"on"+h1)}Ti(Ym,"onAnimationEnd"),Ti(jm,"onAnimationIteration"),Ti(Zm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(SS,"onTransitionRun"),Ti(MS,"onTransitionStart"),Ti(ES,"onTransitionCancel"),Ti(Qm,"onTransitionEnd"),gn("onMouseEnter",["mouseout","mouseover"]),gn("onMouseLeave",["mouseout","mouseover"]),gn("onPointerEnter",["pointerout","pointerover"]),gn("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var nl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),d1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(nl));function Mv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],B=b.instance,J=b.currentTarget;if(b=b.listener,B!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=J;try{f(c)}catch(lt){Xl(lt)}c.currentTarget=null,f=B}else for(_=0;_<r.length;_++){if(b=r[_],B=b.instance,J=b.currentTarget,b=b.listener,B!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=J;try{f(c)}catch(lt){Xl(lt)}c.currentTarget=null,f=B}}}}function be(t,n){var a=n[ue];a===void 0&&(a=n[ue]=new Set);var r=t+"__bubble";a.has(r)||(Ev(n,t,2,!1),a.add(r))}function kh(t,n,a){var r=0;n&&(r|=4),Ev(a,t,r,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function Xh(t){if(!t[Vc]){t[Vc]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(d1.has(a)||kh(a,!1,t),kh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,kh("selectionchange",!1,n))}}function Ev(t,n,a,r){switch(h_(n)){case 2:var c=sM;break;case 8:c=rM;break;default:c=ud}a=c.bind(null,n,a,t),c=void 0,!Ku||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function qh(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===c)break;if(_===4)for(_=r.return;_!==null;){var B=_.tag;if((B===3||B===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;b!==null;){if(_=ee(b),_===null)return;if(B=_.tag,B===5||B===6||B===26||B===27){r=f=_;continue t}b=b.parentNode}}r=r.return}Em(function(){var J=f,lt=Zu(a),St=[];t:{var Z=Km.get(t);if(Z!==void 0){var rt=Gl,It=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":rt=Ky;break;case"focusin":It="focus",rt=ef;break;case"focusout":It="blur",rt=ef;break;case"beforeblur":case"afterblur":rt=ef;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=Am;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=Fy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=nS;break;case Ym:case jm:case Zm:rt=Vy;break;case Qm:rt=aS;break;case"scroll":case"scrollend":rt=By;break;case"wheel":rt=rS;break;case"copy":case"cut":case"paste":rt=Xy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Cm;break;case"submit":rt=tS;break;case"toggle":case"beforetoggle":rt=lS}var $t=(n&4)!==0,pe=!$t&&(t==="scroll"||t==="scrollend"),K=$t?Z!==null?Z+"Capture":null:Z;$t=[];for(var X=J,st;X!==null;){var yt=X;if(st=yt.stateNode,yt=yt.tag,yt!==5&&yt!==26&&yt!==27||st===null||K===null||(yt=bo(X,K),yt!=null&&$t.push(il(X,yt,st))),pe)break;X=X.return}0<$t.length&&(Z=new rt(Z,It,null,a,lt),St.push({event:Z,listeners:$t}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",Z=t==="mouseout"||t==="pointerout",rt&&a!==ju&&(It=a.relatedTarget||a.fromElement)&&(ee(It)||It[le]))break t;(Z||rt)&&(It=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,Z?(rt=a.relatedTarget||a.toElement,Z=J,rt=rt?ee(rt):null,rt!==null&&(pe=u(rt),$t=rt.tag,rt!==pe||$t!==5&&$t!==27&&$t!==6)&&(rt=null)):(Z=null,rt=J),Z!==rt&&($t=Am,yt="onMouseLeave",K="onMouseEnter",X="mouse",(t==="pointerout"||t==="pointerover")&&($t=Cm,yt="onPointerLeave",K="onPointerEnter",X="pointer"),pe=Z==null?It:Te(Z),st=rt==null?It:Te(rt),It=new $t(yt,X+"leave",Z,a,lt),It.target=pe,It.relatedTarget=st,yt=null,ee(lt)===J&&($t=new $t(K,X+"enter",rt,a,lt),$t.target=st,$t.relatedTarget=pe,yt=$t),pe=yt,$t=Z&&rt?z(Z,rt,p1):null,Z!==null&&bv(St,It,Z,$t,!1),rt!==null&&pe!==null&&bv(St,pe,rt,$t,!0)))}t:{if(Z=J?Te(J):window,rt=Z.nodeName&&Z.nodeName.toLowerCase(),rt==="select"||rt==="input"&&Z.type==="file")var Zt=zm;else if(Om(Z))if(Bm)Zt=_S;else{Zt=gS;var we=mS}else rt=Z.nodeName,!rt||rt.toLowerCase()!=="input"||Z.type!=="checkbox"&&Z.type!=="radio"?J&&Yu(J.elementType)&&(Zt=zm):Zt=vS;if(Zt&&(Zt=Zt(t,J))){Pm(St,Zt,a,lt);break t}we&&we(t,Z,J)}switch(we=J?Te(J):window,t){case"focusin":(Om(we)||we.contentEditable==="true")&&(fr=we,cf=J,Uo=null);break;case"focusout":Uo=cf=fr=null;break;case"mousedown":uf=!0;break;case"contextmenu":case"mouseup":case"dragend":uf=!1,qm(St,a,lt);break;case"selectionchange":if(yS)break;case"keydown":case"keyup":qm(St,a,lt)}var ne;if(af)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else ur?Um(t,a)&&(ce="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(Rm&&a.locale!=="ko"&&(ur||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&ur&&(ne=bm()):(La=lt,Ju="value"in La?La.value:La.textContent,ur=!0)),we=kc(J,ce),0<we.length&&(ce=new wm(ce,t,null,a,lt),St.push({event:ce,listeners:we}),ne?ce.data=ne:(ne=Lm(a),ne!==null&&(ce.data=ne)))),(ne=uS?fS(t,a):hS(t,a))&&(ce=kc(J,"onBeforeInput"),0<ce.length&&(we=new wm("onBeforeInput","beforeinput",null,a,lt),St.push({event:we,listeners:ce}),we.data=ne)),u1(St,t,J,a,lt)}Mv(St,n)})}function il(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=bo(t,a),c!=null&&r.unshift(il(t,c,f)),c=bo(t,n),c!=null&&r.push(il(t,c,f))),t.tag===3)return r;t=t.return}return[]}function p1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function bv(t,n,a,r,c){for(var f=n._reactName,_=[];a!==null&&a!==r;){var b=a,B=b.alternate,J=b.stateNode;if(b=b.tag,B!==null&&B===r)break;b!==5&&b!==26&&b!==27||J===null||(B=J,c?(J=bo(a,f),J!=null&&_.unshift(il(a,J,B))):c||(J=bo(a,f),J!=null&&_.push(il(a,J,B)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var m1=/\r\n?/g,g1=/\u0000|\uFFFD/g;function Tv(t){return(typeof t=="string"?t:""+t).replace(m1,`
`).replace(g1,"")}function Av(t,n){return n=Tv(n),Tv(t)===n}function He(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||or(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&or(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":Sm(t,r,f);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&He(t,n,"name",c.name,c,null),He(t,n,"formEncType",c.formEncType,c,null),He(t,n,"formMethod",c.formMethod,c,null),He(t,n,"formTarget",c.formTarget,c,null)):(He(t,n,"encType",c.encType,c,null),He(t,n,"method",c.method,c,null),He(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ii);return;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":be("beforetoggle",t),be("toggle",t),Pl(t,"popover",r);break;case"xlinkActuate":ra(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ra(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ra(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ra(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ra(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ra(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ra(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ra(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ra(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Pl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Py.get(a)||a,Pl(t,a,r);else return}Ue=!0}function Wh(t,n,a,r,c,f){switch(a){case"style":Sm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")or(t,r);else if(typeof r=="number"||typeof r=="bigint")or(t,""+r);else return;break;case"onScroll":r!=null&&be("scroll",t);return;case"onScrollEnd":r!=null&&be("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Ht]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Pl(t,a,r)}return}Ue=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":be("error",t),be("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,f,_,a,null)}}c&&He(t,n,"srcSet",a.srcSet,a,null),r&&He(t,n,"src",a.src,a,null);return;case"input":be("invalid",t);var b=f=_=c=null,B=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":c=lt;break;case"type":_=lt;break;case"checked":B=lt;break;case"defaultChecked":J=lt;break;case"value":f=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:He(t,n,r,lt,a,null)}}vm(t,f,b,B,J,_,c,!1);return;case"select":be("invalid",t),r=_=f=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":f=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:He(t,n,c,b,a,null)}n=f,a=_,t.multiple=!!r,n!=null?rr(t,!!r,n,!1):a!=null&&rr(t,!!r,a,!0);return;case"textarea":be("invalid",t),f=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":c=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:He(t,n,_,b,a,null)}xm(t,r,c,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:He(t,n,B,r,a,null)}return;case"dialog":be("beforetoggle",t),be("toggle",t),be("cancel",t),be("close",t);break;case"iframe":case"object":be("load",t);break;case"video":case"audio":for(r=0;r<nl.length;r++)be(nl[r],t);break;case"image":be("error",t),be("load",t);break;case"details":be("toggle",t);break;case"embed":case"source":case"link":be("error",t),be("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(t,n,J,r,a,null)}return;default:if(Yu(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&Wh(t,n,lt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&He(t,n,b,r,a,null))}var v1={};function _1(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,_=null,b=null,B=null,J=null,lt=null;for(rt in a){var St=a[rt];if(a.hasOwnProperty(rt)&&St!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":B=St;default:r.hasOwnProperty(rt)||He(t,n,rt,null,r,St)}}for(var Z in r){var rt=r[Z];if(St=a[Z],r.hasOwnProperty(Z)&&(rt!=null||St!=null))switch(Z){case"type":rt!==St&&(Ue=!0),f=rt;break;case"name":rt!==St&&(Ue=!0),c=rt;break;case"checked":rt!==St&&(Ue=!0),J=rt;break;case"defaultChecked":rt!==St&&(Ue=!0),lt=rt;break;case"value":rt!==St&&(Ue=!0),_=rt;break;case"defaultValue":rt!==St&&(Ue=!0),b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==St&&He(t,n,Z,rt,r,St)}}qu(t,_,b,B,J,lt,f,c);return;case"select":rt=_=b=Z=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":rt=B;default:r.hasOwnProperty(f)||He(t,n,f,null,r,B)}for(c in r)if(f=r[c],B=a[c],r.hasOwnProperty(c)&&(f!=null||B!=null))switch(c){case"value":f!==B&&(Ue=!0),Z=f;break;case"defaultValue":f!==B&&(Ue=!0),b=f;break;case"multiple":f!==B&&(Ue=!0),_=f;default:f!==B&&He(t,n,c,f,r,B)}n=b,a=_,r=rt,Z!=null?rr(t,!!a,Z,!1):!!r!=!!a&&(n!=null?rr(t,!!a,n,!0):rr(t,!!a,a?[]:"",!1));return;case"textarea":rt=Z=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:He(t,n,b,null,r,c)}for(_ in r)if(c=r[_],f=a[_],r.hasOwnProperty(_)&&(c!=null||f!=null))switch(_){case"value":c!==f&&(Ue=!0),Z=c;break;case"defaultValue":c!==f&&(Ue=!0),rt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&He(t,n,_,c,r,f)}_m(t,Z,rt);return;case"option":for(var It in a)if(Z=a[It],a.hasOwnProperty(It)&&Z!=null&&!r.hasOwnProperty(It))switch(It){case"selected":t.selected=!1;break;default:He(t,n,It,null,r,Z)}for(B in r)if(Z=r[B],rt=a[B],r.hasOwnProperty(B)&&Z!==rt&&(Z!=null||rt!=null))switch(B){case"selected":Z!==rt&&(Ue=!0),t.selected=Z&&typeof Z!="function"&&typeof Z!="symbol";break;default:He(t,n,B,Z,r,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $t in a)Z=a[$t],a.hasOwnProperty($t)&&Z!=null&&!r.hasOwnProperty($t)&&He(t,n,$t,null,r,Z);for(J in r)if(Z=r[J],rt=a[J],r.hasOwnProperty(J)&&Z!==rt&&(Z!=null||rt!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Z!=null)throw Error(s(137,n));break;default:He(t,n,J,Z,r,rt)}return;default:if(Yu(n)){for(var pe in a)Z=a[pe],a.hasOwnProperty(pe)&&Z!==void 0&&!r.hasOwnProperty(pe)&&Wh(t,n,pe,void 0,r,Z);for(lt in r)Z=r[lt],rt=a[lt],!r.hasOwnProperty(lt)||Z===rt||Z===void 0&&rt===void 0||Wh(t,n,lt,Z,r,rt);return}}for(var K in a)Z=a[K],a.hasOwnProperty(K)&&Z!=null&&!r.hasOwnProperty(K)&&He(t,n,K,null,r,Z);for(St in r)Z=r[St],rt=a[St],!r.hasOwnProperty(St)||Z===rt||Z==null&&rt==null||He(t,n,St,Z,r,rt)}function wv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function x1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,_=c.initiatorType,b=c.duration;if(f&&b&&wv(_)){for(_=0,b=c.responseEnd,r+=1;r<a.length;r++){var B=a[r],J=B.startTime;if(J>b)break;var lt=B.transferSize,St=B.initiatorType;lt&&wv(St)&&(B=B.responseEnd,_+=lt*(B<b?1:(b-J)/(B-J)))}if(--r,n+=8*(f+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Yh=null,jh=null;function al(t){return t.nodeType===9?t:t.ownerDocument}function Cv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Rv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Dv(t,n,a,r){return a=al(a).createElement(t),a[zt]=r,a[Ht]=n,Ln(a,t,n),$e(a),a}function Zh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Qh=null;function y1(){var t=window.event;return t&&t.type==="popstate"?t===Qh?!1:(Qh=t,!0):(Qh=null,!1)}var Kh=typeof setTimeout=="function"?setTimeout:void 0,S1=typeof clearTimeout=="function"?clearTimeout:void 0,Nv=typeof Promise=="function"?Promise:void 0,Uv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kh,M1=typeof queueMicrotask=="function"?queueMicrotask:typeof Nv<"u"?function(t){return Nv.resolve(null).then(t).catch(E1)}:Kh;function E1(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function Lv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),Xr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")sd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,sd(a);for(var f=a.firstChild;f;){var _=f.nextSibling,b=f.nodeName;f[Ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&sd(t.ownerDocument.body);a=c}while(a);Xr(n)}function Ov(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Pv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function zv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function b1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Jh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return b1(n,a,t)}function T1(t){return t.documentElement.clientHeight}function A1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function w1(t,n,a,r,c,f,_,b,B){var J=n.nodeType===9?n:n.ownerDocument;try{var lt=J.startViewTransition({update:function(){var Z=J.defaultView,rt=Z.navigation&&Z.navigation.transition,It=J.fonts.status;r();var $t=[];if(It==="loaded"&&(T1(J),J.fonts.status==="loading"&&$t.push(J.fonts.ready)),It=$t.length,t!==null)for(var pe=t.suspenseyImages,K=0,X=0;X<pe.length;X++){var st=pe[X];if(!st.complete){var yt=st.getBoundingClientRect();if(0<yt.bottom&&0<yt.right&&yt.top<Z.innerHeight&&yt.left<Z.innerWidth){if(K+=i_(st),K>Wc){$t.length=It;break}st=new Promise(A1.bind(st)),$t.push(st)}}}if(0<$t.length)return Z=Promise.race([Promise.all($t),new Promise(function(Zt){return setTimeout(Zt,500)})]).then(c,c),(rt?Promise.allSettled([rt.finished,Z]):Z).then(f,f);if(c(),rt)return rt.finished.then(f,f);f()},types:a});J.__reactViewTransition=lt;var St=[];return lt.ready.then(function(){for(var Z=J.documentElement.getAnimations({subtree:!0}),rt=0;rt<Z.length;rt++){var It=Z[rt],$t=It.effect,pe=$t.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){St.push(It),It=$t.getKeyframes();for(var K=pe=void 0,X=!0,st=0;st<It.length;st++){var yt=It[st],Zt=yt.width;if(pe===void 0)pe=Zt;else if(pe!==Zt){X=!1;break}if(Zt=yt.height,K===void 0)K=Zt;else if(K!==Zt){X=!1;break}delete yt.width,delete yt.height,yt.transform==="none"&&delete yt.transform}X&&pe!==void 0&&K!==void 0&&($t.setKeyframes(It),X=getComputedStyle($t.target,$t.pseudoElement),X.width!==pe||X.height!==K)&&(X=It[0],X.width=pe,X.height=K,X=It[It.length-1],X.width=pe,X.height=K,$t.setKeyframes(It))}}_()},function(Z){J.__reactViewTransition===lt&&(J.__reactViewTransition=null);try{if(typeof Z=="object"&&Z!==null)switch(Z.name){case"InvalidStateError":(Z.message==="View transition was skipped because document visibility state is hidden."||Z.message==="Skipping view transition because document visibility state has become hidden."||Z.message==="Skipping view transition because viewport size changed."||Z.message==="Transition was aborted because of invalid state")&&(Z=null)}Z!==null&&B(Z)}finally{r(),c(),_()}}),lt.finished.finally(function(){for(var Z=0;Z<St.length;Z++)St[Z].cancel();J.__reactViewTransition===lt&&(J.__reactViewTransition=null),b()}),lt}catch{return r(),c(),_(),null}}function Gs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Gs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Gs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Gs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Bv(t){return{name:t,group:new Gs("group",t),imagePair:new Gs("image-pair",t),old:new Gs("old",t),new:new Gs("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Fv(f,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(B){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(c=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Ir(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),m(this._fragmentFiber.child,!1,C1,t,b,r)}this._eventListeners=f}};function C1(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Fv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Ir(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,R1,t,a,c),r.splice(n,1),f!==null&&f()}};function R1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Ir(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Iv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Fv(t,n,a,r){if(t.length===0)return-1;r=Iv(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&Iv(f.optionsOrUseCapture)===r)return c}return-1}ci.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Ir(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Hv,t,void 0,void 0)};function Hv(t,n){return t.tag===6?!1:(t=M(t),G1(t,n))}ci.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,$h,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Hv(n[a],t);a--);};function $h(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=al(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,D1,t,void 0,void 0))};function D1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,N1,t,void 0,void 0)};function N1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,U1,t,void 0,void 0);for(var a=n=0;a<Di.length;a++){var r=Di[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Di[n++]=r}Di.length=n}};function U1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Di=[],td=!1;function L1(t,n,a){Di.push({fragmentInstance:t,observer:n,instance:a}),td||(td=!0,V1(function(){td=!1;var r=Di;Di=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,O1,t,void 0,void 0),t};function O1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,$h,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),B=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||B||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||P1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function P1(t,n,a,r,c){var f=ee(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=z(a,f,H),n===null?n=!1:(m(n,!0,L,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=z(r,f,H),n===null?n=!1:(m(n,!0,C,f,r),f=y,O=y=null,n=f!==null)),n):!1}function Gv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,$h,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Gv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Gv(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function z1(t,n){return t=M(t),Vv(t,n),!1}function Vv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function kv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,b=0;b<Di.length;b++){var B=Di[b];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Di[_++]=B)}Di.length=_,f.observe(t)}),Vv(t,n))}function B1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Ir(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?L1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ed(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ed(a),Me(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function I1(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function F1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Xv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function nd(t){return t.data==="$?"||t.data==="$~"}function id(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function H1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ad=null;function qv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Wv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function G1(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function V1(t){Uv(function(){Uv(function(n){return t(n)})})}function Yv(t,n,a){switch(n=al(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function jv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&He(t,n,r,null,v1,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),Me(t)}function sd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Me(t)}var Si=new Map,Zv=new Set;function sl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var xa=Ot.d;Ot.d={f:k1,r:X1,D:q1,C:W1,L:Y1,m:j1,X:Q1,S:Z1,M:K1};function k1(){var t=xa.f(),n=Bc();return t||n}function X1(t){var n=nn(t);n!==null&&n.tag===5&&n.type==="form"?K0(n):xa.r(t)}var Fr=typeof document>"u"?null:document;function Qv(t,n,a){var r=Fr;if(r&&typeof n=="string"&&n){var c=di(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Zv.has(c)||(Zv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Ln(n,"link",t),$e(n),r.head.appendChild(n)))}}function q1(t){xa.D(t),Qv("dns-prefetch",t,null)}function W1(t,n){xa.C(t,n),Qv("preconnect",t,n)}function Y1(t,n,a){xa.L(t,n,a);var r=Fr;if(r&&t&&n){var c='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+di(a.imageSizes)+'"]')):c+='[href="'+di(t)+'"]';var f=c;switch(n){case"style":f=Hr(t);break;case"script":f=Gr(t)}if(!(Si.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(rl(f))||n==="script"&&r.querySelector(ol(f))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[qe]=!0,_.onload=_.onerror=function(){Fn(_)}),$e(_),r.head.appendChild(_)}}}function j1(t,n){xa.m(t,n);var a=Fr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+di(r)+'"][href="'+di(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Gr(t)}if(!Si.has(f)&&(t=P({rel:"modulepreload",href:t},n),Si.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(ol(f)))return}r=a.createElement("link"),Ln(r,"link",t),$e(r),a.head.appendChild(r)}}}function Z1(t,n,a){xa.S(t,n,a);var r=Fr;if(r&&t){var c=Mn(r).hoistableStyles,f=Hr(t);n=n||"default";var _=c.get(f);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(rl(f)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(f))&&rd(t,a);var B=_=r.createElement("link");$e(B),Ln(B,"link",t),B._p=new Promise(function(J,lt){B.onload=J,B.onerror=lt}),B.addEventListener("load",function(){b.loading|=1}),B.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Xc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},c.set(f,_)}}}function Q1(t,n){xa.X(t,n);var a=Fr;if(a&&t){var r=Mn(a).hoistableScripts,c=Gr(t),f=r.get(c);f||(f=a.querySelector(ol(c)),f||(t=P({src:t,async:!0},n),(n=Si.get(c))&&od(t,n),f=a.createElement("script"),$e(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function K1(t,n){xa.M(t,n);var a=Fr;if(a&&t){var r=Mn(a).hoistableScripts,c=Gr(t),f=r.get(c);f||(f=a.querySelector(ol(c)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Si.get(c))&&od(t,n),f=a.createElement("script"),$e(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function Kv(t,n,a,r){var c=(c=U.current)?sl(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Hr(a.href),n=Mn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Hr(a.href);var f=Mn(c).hoistableStyles,_=f.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=c.querySelector(rl(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Si.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,f)),J1(c,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Gr(a),n=Mn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Hr(t){return'href="'+di(t)+'"'}function rl(t){return'link[rel="stylesheet"]['+t+"]"}function Jv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function J1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[qe]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[qe]=!0,n.onload=n.onerror=Fn.bind(null,n),Ln(n,"link",a),$e(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Gr(t){return'[src="'+di(t)+'"]'}function ol(t){return"script[async]"+t}function $v(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(r)return n.instance=r,$e(r),r;var c=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),$e(r),Ln(r,"style",c),Xc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Hr(a.href);var f=t.querySelector(rl(c));if(f)return n.state.loading|=4,n.instance=f,$e(f),f;r=Jv(a),(c=Si.get(c))&&rd(r,c),f=(t.ownerDocument||t).createElement("link"),$e(f);var _=f;return _._p=new Promise(function(b,B){_.onload=b,_.onerror=B}),Ln(f,"link",r),n.state.loading|=4,Xc(f,a.precedence,t),n.instance=f;case"script":return f=Gr(a.src),(c=t.querySelector(ol(f)))?(n.instance=c,$e(c),c):(r=a,(c=Si.get(f))&&(r=P({},a),od(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),$e(c),Ln(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xc(r,a.precedence,t));return n.instance}function Xc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)f=b;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function rd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function od(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qc=null;function t_(t,n,a){if(qc===null){var r=new Map,c=qc=new Map;c.set(a,r)}else c=qc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ze]||f[zt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(f):r.set(_,[f])}}return r}function ld(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function $1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function e_(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function n_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function i_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function a_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=i_(n),t.suspenseyImages.push(n)),t=nM.bind(t),n.decode().then(t,t))}function tM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Hr(r.href),f=n.querySelector(rl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ll.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,$e(f);return}f=n.ownerDocument||n,r=Jv(r),(c=Si.get(c))&&rd(r,c),f=f.createElement("link"),$e(f);var _=f;_._p=new Promise(function(b,B){_.onload=b,_.onerror=B}),Ln(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ll.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wc=0;function eM(t,n){return t.stylesheets&&t.count===0&&jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Wc===0&&(Wc=62500*x1());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Wc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function s_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ll(){this.count--,s_(this)}function nM(){this.imgCount--,s_(this)}var Yc=null;function jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(iM,t),Yc=null,ll.call(t))}function iM(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var r=a.get(null);else{a=new Map,Yc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var _=c[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,c),a.set(_,c),this.count++,r=ll.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Vr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:ve,_currentValue2:ve,_threadCount:0};function aM(t,n,a,r,c,f,_,b,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Eo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Eo(0),this.hiddenUpdates=Eo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function r_(t,n,a,r,c,f,_,b,B,J,lt,St){return t=new aM(t,n,a,_,B,J,lt,St,b),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=Ef(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},wf(f),t}function o_(t){return t?(t=pr,t):pr}function l_(t,n,a,r,c,f){c=o_(c),r.context===null?r.context=c:r.pendingContext=c,r=Ga(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Va(t,r,n),a!==null&&($n(a,t,n),Fo(a,t,n))}function c_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function cd(t,n){c_(t,n),(t=t.alternate)&&c_(t,n)}function u_(t){if(t.tag===13||t.tag===31){var n=bs(t,67108864);n!==null&&$n(n,t,67108864),cd(t,67108864)}}function f_(t){if(t.tag===13||t.tag===31){var n=li();n=ct(n);var a=bs(t,n);a!==null&&$n(a,t,n),cd(t,n)}}var kr=!0;function sM(t,n,a,r){var c=Ct.T;Ct.T=null;var f=Ot.p;try{Ot.p=2,ud(t,n,a,r)}finally{Ot.p=f,Ct.T=c}}function rM(t,n,a,r){var c=Ct.T;Ct.T=null;var f=Ot.p;try{Ot.p=8,ud(t,n,a,r)}finally{Ot.p=f,Ct.T=c}}function ud(t,n,a,r){if(kr){var c=fd(r);if(c===null)qh(t,n,r,Zc,a),d_(t,r);else if(lM(c,t,n,a,r))r.stopPropagation();else if(d_(t,r),n&4&&-1<oM.indexOf(t)){for(;c!==null;){var f=nn(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Bi(f.pendingLanes);if(_!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var B=1<<31-In(_);b.entanglements[1]|=B,_&=~B}ji(f),(Pe&6)===0&&(Oc=q()+500,el(0))}}break;case 31:case 13:b=bs(f,2),b!==null&&$n(b,f,2),Bc(),cd(f,2)}if(f=fd(r),f===null&&qh(t,n,r,Zc,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else qh(t,n,r,null,a)}}function fd(t){return t=Zu(t),hd(t)}var Zc=null;function hd(t){if(Zc=null,t=ee(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function h_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Gt()){case mt:return 2;case Et:return 8;case Vt:case Xt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var dd=!1,ts=null,es=null,ns=null,cl=new Map,ul=new Map,is=[],oM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function d_(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":cl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ul.delete(n.pointerId)}}function fl(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=nn(n),n!==null&&u_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function lM(t,n,a,r,c){switch(n){case"focusin":return ts=fl(ts,t,n,a,r,c),!0;case"dragenter":return es=fl(es,t,n,a,r,c),!0;case"mouseover":return ns=fl(ns,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return cl.set(f,fl(cl.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,ul.set(f,fl(ul.get(f)||null,t,n,a,r,c)),!0}return!1}function p_(t){var n=ee(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,At(t.priority,function(){f_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,At(t.priority,function(){f_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Qc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=fd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);ju=r,a.target.dispatchEvent(r),ju=null}else return n=nn(a),n!==null&&u_(n),t.blockedOn=a,!1;n.shift()}return!0}function m_(t,n,a){Qc(t)&&a.delete(n)}function cM(){dd=!1,ts!==null&&Qc(ts)&&(ts=null),es!==null&&Qc(es)&&(es=null),ns!==null&&Qc(ns)&&(ns=null),cl.forEach(m_),ul.forEach(m_)}function Kc(t,n){t.blockedOn===n&&(t.blockedOn=null,dd||(dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,cM)))}var Jc=null;function g_(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(hd(r||a)===null)continue;break}var f=nn(a);f!==null&&(t.splice(n,3),n-=3,jf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Xr(t){function n(B){return Kc(B,t)}ts!==null&&Kc(ts,t),es!==null&&Kc(es,t),ns!==null&&Kc(ns,t),cl.forEach(n),ul.forEach(n);for(var a=0;a<is.length;a++){var r=is[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)p_(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],_=c[Ht]||null;if(typeof f=="function")_||g_(a);else if(_){var b=null;if(f&&f.hasAttribute("formAction")){if(c=f,_=f[Ht]||null)b=_.formAction;else if(hd(c)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),g_(a)}}}function v_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function pd(t){this._internalRoot=t}$c.prototype.render=pd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();l_(a,r,t,n,null,null)},$c.prototype.unmount=pd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;l_(t.current,2,null,t,null,null),Bc(),n[le]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=at();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&p_(t)}};var __=e.version;if(__!=="19.3.1")throw Error(s(527,__,"19.3.1"));Ot.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=v(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var uM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ct,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{Ce=tu.inject(uM),Je=tu}catch{}}return dl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=og,f=lg,_=cg;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=r_(t,1,!1,null,null,a,r,null,c,f,_,v_),t[le]=n.current,Xh(t),new pd(n)},dl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=og,_=lg,b=cg,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=r_(t,1,!0,n,a??null,r,c,B,f,_,b,v_),n.context=o_(null),a=n.current,r=li(),r=ct(r),c=Ga(r),c.callback=null,Va(a,c,r),a=r,n.current.lanes=a,Ss(n,a),ji(n),t[le]=n.current,Xh(t),new $c(n)},dl.version="19.3.1",dl}var C_;function MM(){if(C_)return vd.exports;C_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=SM(),vd.exports}var EM=MM();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Kp="172",bM=0,R_=1,TM=2,Hx=1,Gx=2,Ta=3,vs=0,ei=1,Aa=2,ms=0,lo=1,D_=2,N_=3,U_=4,AM=5,Zs=100,wM=101,CM=102,RM=103,DM=104,NM=200,UM=201,LM=202,OM=203,sp=204,rp=205,PM=206,zM=207,BM=208,IM=209,FM=210,HM=211,GM=212,VM=213,kM=214,op=0,lp=1,cp=2,fo=3,up=4,fp=5,hp=6,dp=7,Vx=0,XM=1,qM=2,gs=0,WM=1,YM=2,jM=3,kx=4,ZM=5,QM=6,KM=7,Xx=300,ho=301,po=302,pp=303,mp=304,Iu=306,er=1e3,Ks=1001,gp=1002,zi=1003,JM=1004,nu=1005,Ji=1006,Sd=1007,Js=1008,Da=1009,qx=1010,Wx=1011,bl=1012,Jp=1013,nr=1014,wa=1015,wl=1016,$p=1017,tm=1018,mo=1020,Yx=35902,jx=1021,Zx=1022,Pi=1023,Qx=1024,Kx=1025,co=1026,go=1027,Jx=1028,em=1029,$x=1030,nm=1031,im=1033,Tu=33776,Au=33777,wu=33778,Cu=33779,vp=35840,_p=35841,xp=35842,yp=35843,Sp=36196,Mp=37492,Ep=37496,bp=37808,Tp=37809,Ap=37810,wp=37811,Cp=37812,Rp=37813,Dp=37814,Np=37815,Up=37816,Lp=37817,Op=37818,Pp=37819,zp=37820,Bp=37821,Ru=36492,Ip=36494,Fp=36495,ty=36283,Hp=36284,Gp=36285,Vp=36286,$M=3200,tE=3201,ey=0,eE=1,ds="",Pn="srgb",vo="srgb-linear",Lu="linear",Ve="srgb",qr=7680,L_=519,nE=512,iE=513,aE=514,ny=515,sE=516,rE=517,oE=518,lE=519,O_=35044,P_="300 es",Ca=2e3,Ou=2001;class xo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=Math.PI/180,kp=180/Math.PI;function Cl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Gn[o&255]+Gn[o>>8&255]+Gn[o>>16&255]+Gn[o>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[i&63|128]+Gn[i>>8&255]+"-"+Gn[i>>16&255]+Gn[i>>24&255]+Gn[s&255]+Gn[s>>8&255]+Gn[s>>16&255]+Gn[s>>24&255]).toLowerCase()}function ye(o,e,i){return Math.max(e,Math.min(i,o))}function cE(o,e){return(o%e+e)%e}function Ed(o,e,i){return(1-i)*o+i*e}function pl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Kt{constructor(e=0,i=0){Kt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(e,i,s,l,u,h,d,p,v){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,v)}set(e,i,s,l,u,h,d,p,v){const g=this.elements;return g[0]=e,g[1]=l,g[2]=d,g[3]=i,g[4]=u,g[5]=p,g[6]=s,g[7]=h,g[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],v=s[1],g=s[4],m=s[7],x=s[2],S=s[5],E=s[8],w=l[0],M=l[3],y=l[6],O=l[1],L=l[4],C=l[7],H=l[2],z=l[5],P=l[8];return u[0]=h*w+d*O+p*H,u[3]=h*M+d*L+p*z,u[6]=h*y+d*C+p*P,u[1]=v*w+g*O+m*H,u[4]=v*M+g*L+m*z,u[7]=v*y+g*C+m*P,u[2]=x*w+S*O+E*H,u[5]=x*M+S*L+E*z,u[8]=x*y+S*C+E*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],v=e[7],g=e[8];return i*h*g-i*d*v-s*u*g+s*d*p+l*u*v-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],v=e[7],g=e[8],m=g*h-d*v,x=d*p-g*u,S=v*u-h*p,E=i*m+s*x+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=m*w,e[1]=(l*v-g*s)*w,e[2]=(d*s-l*h)*w,e[3]=x*w,e[4]=(g*i-l*p)*w,e[5]=(l*u-d*i)*w,e[6]=S*w,e[7]=(s*p-v*i)*w,e[8]=(h*i-s*u)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),v=Math.sin(u);return this.set(s*p,s*v,-s*(p*h+v*d)+h+e,-l*v,l*p,-l*(-v*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(bd.makeScale(e,i)),this}rotate(e){return this.premultiply(bd.makeRotation(-e)),this}translate(e,i){return this.premultiply(bd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const bd=new ge;function iy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Pu(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function uE(){const o=Pu("canvas");return o.style.display="block",o}const z_={};function so(o){o in z_||(z_[o]=!0,console.warn(o))}function fE(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function hE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const B_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pE(){const o={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===Ve&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ve&&(l.r=uo(l.r),l.g=uo(l.g),l.b=uo(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===ds?Lu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[vo]:{primaries:e,whitePoint:s,transfer:Lu,toXYZ:B_,fromXYZ:I_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:s,transfer:Ve,toXYZ:B_,fromXYZ:I_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),o}const Le=pE();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function uo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Wr;class mE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Wr===void 0&&(Wr=Pu("canvas")),Wr.width=e.width,Wr.height=e.height;const s=Wr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Wr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Pu("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Ra(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ra(i[s]/255)*255):i[s]=Ra(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gE=0;class ay{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gE++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(Td(l[h].image)):u.push(Td(l[h]))}else u=Td(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function Td(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?mE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vE=0;class jn extends xo{constructor(e=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,s=Ks,l=Ks,u=Ji,h=Js,d=Pi,p=Da,v=jn.DEFAULT_ANISOTROPY,g=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=Cl(),this.name="",this.source=new ay(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=v,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case er:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case gp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case er:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case gp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Xx;jn.DEFAULT_ANISOTROPY=1;class Xe{constructor(e=0,i=0,s=0,l=1){Xe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,v=p[0],g=p[4],m=p[8],x=p[1],S=p[5],E=p[9],w=p[2],M=p[6],y=p[10];if(Math.abs(g-x)<.01&&Math.abs(m-w)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+x)<.1&&Math.abs(m+w)<.1&&Math.abs(E+M)<.1&&Math.abs(v+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(v+1)/2,C=(S+1)/2,H=(y+1)/2,z=(g+x)/4,P=(m+w)/4,I=(E+M)/4;return L>C&&L>H?L<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(L),l=z/s,u=P/s):C>H?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=z/l,u=I/l):H<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(H),s=P/u,l=I/u),this.set(s,l,u,i),this}let O=Math.sqrt((M-E)*(M-E)+(m-w)*(m-w)+(x-g)*(x-g));return Math.abs(O)<.001&&(O=1),this.x=(M-E)/O,this.y=(m-w)/O,this.z=(x-g)/O,this.w=Math.acos((v+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this.w=ye(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this.w=ye(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _E extends xo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Xe(0,0,e,i),this.scissorTest=!1,this.viewport=new Xe(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ji,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new jn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new ay(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ir extends _E{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class sy extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xE extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=zi,this.minFilter=zi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],v=s[l+1],g=s[l+2],m=s[l+3];const x=u[h+0],S=u[h+1],E=u[h+2],w=u[h+3];if(d===0){e[i+0]=p,e[i+1]=v,e[i+2]=g,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=S,e[i+2]=E,e[i+3]=w;return}if(m!==w||p!==x||v!==S||g!==E){let M=1-d;const y=p*x+v*S+g*E+m*w,O=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const H=Math.sqrt(L),z=Math.atan2(H,y*O);M=Math.sin(M*z)/H,d=Math.sin(d*z)/H}const C=d*O;if(p=p*M+x*C,v=v*M+S*C,g=g*M+E*C,m=m*M+w*C,M===1-d){const H=1/Math.sqrt(p*p+v*v+g*g+m*m);p*=H,v*=H,g*=H,m*=H}}e[i]=p,e[i+1]=v,e[i+2]=g,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],v=s[l+2],g=s[l+3],m=u[h],x=u[h+1],S=u[h+2],E=u[h+3];return e[i]=d*E+g*m+p*S-v*x,e[i+1]=p*E+g*x+v*m-d*S,e[i+2]=v*E+g*S+d*x-p*m,e[i+3]=g*E-d*m-p*x-v*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,v=d(s/2),g=d(l/2),m=d(u/2),x=p(s/2),S=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=x*g*m+v*S*E,this._y=v*S*m-x*g*E,this._z=v*g*E+x*S*m,this._w=v*g*m-x*S*E;break;case"YXZ":this._x=x*g*m+v*S*E,this._y=v*S*m-x*g*E,this._z=v*g*E-x*S*m,this._w=v*g*m+x*S*E;break;case"ZXY":this._x=x*g*m-v*S*E,this._y=v*S*m+x*g*E,this._z=v*g*E+x*S*m,this._w=v*g*m-x*S*E;break;case"ZYX":this._x=x*g*m-v*S*E,this._y=v*S*m+x*g*E,this._z=v*g*E-x*S*m,this._w=v*g*m+x*S*E;break;case"YZX":this._x=x*g*m+v*S*E,this._y=v*S*m+x*g*E,this._z=v*g*E-x*S*m,this._w=v*g*m-x*S*E;break;case"XZY":this._x=x*g*m-v*S*E,this._y=v*S*m-x*g*E,this._z=v*g*E+x*S*m,this._w=v*g*m+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],v=i[2],g=i[6],m=i[10],x=s+d+m;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-p)*S,this._y=(u-v)*S,this._z=(h-l)*S}else if(s>d&&s>m){const S=2*Math.sqrt(1+s-d-m);this._w=(g-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+v)/S}else if(d>m){const S=2*Math.sqrt(1+d-s-m);this._w=(u-v)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+m-s-d);this._w=(h-l)/S,this._x=(u+v)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,v=i._z,g=i._w;return this._x=s*g+h*d+l*v-u*p,this._y=l*g+h*p+u*d-s*v,this._z=u*g+h*v+s*p-l*d,this._w=h*g-s*d-l*p-u*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const v=Math.sqrt(p),g=Math.atan2(v,d),m=Math.sin((1-i)*g)/v,x=Math.sin(i*g)/v;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=l*m+this._y*x,this._z=u*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,i=0,s=0){W.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(F_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(F_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,v=2*(h*l-d*s),g=2*(d*i-u*l),m=2*(u*s-h*i);return this.x=i+p*v+h*m-d*g,this.y=s+p*g+d*v-u*m,this.z=l+p*m+u*g-h*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new W,F_=new Rl;class Dl{constructor(e=new W(1/0,1/0,1/0),i=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Ni.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Ni.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Ni.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Ni):Ni.fromBufferAttribute(u,h),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),iu.copy(s.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ml),au.subVectors(this.max,ml),Yr.subVectors(e.a,ml),jr.subVectors(e.b,ml),Zr.subVectors(e.c,ml),ss.subVectors(jr,Yr),rs.subVectors(Zr,jr),Vs.subVectors(Yr,Zr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Vs.z,Vs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Vs.z,0,-Vs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Vs.y,Vs.x,0];return!wd(i,Yr,jr,Zr,au)||(i=[1,0,0,0,1,0,0,0,1],!wd(i,Yr,jr,Zr,au))?!1:(su.crossVectors(ss,rs),i=[su.x,su.y,su.z],wd(i,Yr,jr,Zr,au))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ya[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ya[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ya[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ya[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ya[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ya[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ya[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ya[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ya),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ya=[new W,new W,new W,new W,new W,new W,new W,new W],Ni=new W,iu=new Dl,Yr=new W,jr=new W,Zr=new W,ss=new W,rs=new W,Vs=new W,ml=new W,au=new W,su=new W,ks=new W;function wd(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){ks.fromArray(o,u);const d=l.x*Math.abs(ks.x)+l.y*Math.abs(ks.y)+l.z*Math.abs(ks.z),p=e.dot(ks),v=i.dot(ks),g=s.dot(ks);if(Math.max(-Math.max(p,v,g),Math.min(p,v,g))>d)return!1}return!0}const yE=new Dl,gl=new W,Cd=new W;class am{constructor(e=new W,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):yE.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gl.subVectors(e,this.center);const i=gl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(gl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gl.copy(e.center).add(Cd)),this.expandByPoint(gl.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sa=new W,Rd=new W,ru=new W,os=new W,Dd=new W,ou=new W,Nd=new W;class ry{constructor(e=new W,i=new W(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Sa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Sa.copy(this.origin).addScaledVector(this.direction,i),Sa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Rd.copy(e).add(i).multiplyScalar(.5),ru.copy(i).sub(e).normalize(),os.copy(this.origin).sub(Rd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(ru),d=os.dot(this.direction),p=-os.dot(ru),v=os.lengthSq(),g=Math.abs(1-h*h);let m,x,S,E;if(g>0)if(m=h*p-d,x=h*d-p,E=u*g,m>=0)if(x>=-E)if(x<=E){const w=1/g;m*=w,x*=w,S=m*(m+h*x+2*d)+x*(h*m+x+2*p)+v}else x=u,m=Math.max(0,-(h*x+d)),S=-m*m+x*(x+2*p)+v;else x=-u,m=Math.max(0,-(h*x+d)),S=-m*m+x*(x+2*p)+v;else x<=-E?(m=Math.max(0,-(-h*u+d)),x=m>0?-u:Math.min(Math.max(-u,-p),u),S=-m*m+x*(x+2*p)+v):x<=E?(m=0,x=Math.min(Math.max(-u,-p),u),S=x*(x+2*p)+v):(m=Math.max(0,-(h*u+d)),x=m>0?u:Math.min(Math.max(-u,-p),u),S=-m*m+x*(x+2*p)+v);else x=h>0?-u:u,m=Math.max(0,-(h*x+d)),S=-m*m+x*(x+2*p)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Rd).addScaledVector(ru,x),S}intersectSphere(e,i){Sa.subVectors(e.center,this.origin);const s=Sa.dot(this.direction),l=Sa.dot(Sa)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const v=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,x=this.origin;return v>=0?(s=(e.min.x-x.x)*v,l=(e.max.x-x.x)*v):(s=(e.max.x-x.x)*v,l=(e.min.x-x.x)*v),g>=0?(u=(e.min.y-x.y)*g,h=(e.max.y-x.y)*g):(u=(e.max.y-x.y)*g,h=(e.min.y-x.y)*g),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,Sa)!==null}intersectTriangle(e,i,s,l,u){Dd.subVectors(i,e),ou.subVectors(s,e),Nd.crossVectors(Dd,ou);let h=this.direction.dot(Nd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const p=d*this.direction.dot(ou.crossVectors(os,ou));if(p<0)return null;const v=d*this.direction.dot(Dd.cross(os));if(v<0||p+v>h)return null;const g=-d*os.dot(Nd);return g<0?null:this.at(g/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,s,l,u,h,d,p,v,g,m,x,S,E,w,M){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,v,g,m,x,S,E,w,M)}set(e,i,s,l,u,h,d,p,v,g,m,x,S,E,w,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=h,y[9]=d,y[13]=p,y[2]=v,y[6]=g,y[10]=m,y[14]=x,y[3]=S,y[7]=E,y[11]=w,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Qr.setFromMatrixColumn(e,0).length(),u=1/Qr.setFromMatrixColumn(e,1).length(),h=1/Qr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),v=Math.sin(l),g=Math.cos(u),m=Math.sin(u);if(e.order==="XYZ"){const x=h*g,S=h*m,E=d*g,w=d*m;i[0]=p*g,i[4]=-p*m,i[8]=v,i[1]=S+E*v,i[5]=x-w*v,i[9]=-d*p,i[2]=w-x*v,i[6]=E+S*v,i[10]=h*p}else if(e.order==="YXZ"){const x=p*g,S=p*m,E=v*g,w=v*m;i[0]=x+w*d,i[4]=E*d-S,i[8]=h*v,i[1]=h*m,i[5]=h*g,i[9]=-d,i[2]=S*d-E,i[6]=w+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*g,S=p*m,E=v*g,w=v*m;i[0]=x-w*d,i[4]=-h*m,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*g,i[9]=w-x*d,i[2]=-h*v,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*g,S=h*m,E=d*g,w=d*m;i[0]=p*g,i[4]=E*v-S,i[8]=x*v+w,i[1]=p*m,i[5]=w*v+x,i[9]=S*v-E,i[2]=-v,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,S=h*v,E=d*p,w=d*v;i[0]=p*g,i[4]=w-x*m,i[8]=E*m+S,i[1]=m,i[5]=h*g,i[9]=-d*g,i[2]=-v*g,i[6]=S*m+E,i[10]=x-w*m}else if(e.order==="XZY"){const x=h*p,S=h*v,E=d*p,w=d*v;i[0]=p*g,i[4]=-m,i[8]=v*g,i[1]=x*m+w,i[5]=h*g,i[9]=S*m-E,i[2]=E*m-S,i[6]=d*g,i[10]=w*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(SE,e,ME)}lookAt(e,i,s){const l=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ls.crossVectors(s,ui),ls.lengthSq()===0&&(Math.abs(s.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ls.crossVectors(s,ui)),ls.normalize(),lu.crossVectors(ui,ls),l[0]=ls.x,l[4]=lu.x,l[8]=ui.x,l[1]=ls.y,l[5]=lu.y,l[9]=ui.y,l[2]=ls.z,l[6]=lu.z,l[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],v=s[12],g=s[1],m=s[5],x=s[9],S=s[13],E=s[2],w=s[6],M=s[10],y=s[14],O=s[3],L=s[7],C=s[11],H=s[15],z=l[0],P=l[4],I=l[8],N=l[12],A=l[1],F=l[5],Q=l[9],et=l[13],ht=l[2],ut=l[6],k=l[10],it=l[14],G=l[3],gt=l[7],vt=l[11],nt=l[15];return u[0]=h*z+d*A+p*ht+v*G,u[4]=h*P+d*F+p*ut+v*gt,u[8]=h*I+d*Q+p*k+v*vt,u[12]=h*N+d*et+p*it+v*nt,u[1]=g*z+m*A+x*ht+S*G,u[5]=g*P+m*F+x*ut+S*gt,u[9]=g*I+m*Q+x*k+S*vt,u[13]=g*N+m*et+x*it+S*nt,u[2]=E*z+w*A+M*ht+y*G,u[6]=E*P+w*F+M*ut+y*gt,u[10]=E*I+w*Q+M*k+y*vt,u[14]=E*N+w*et+M*it+y*nt,u[3]=O*z+L*A+C*ht+H*G,u[7]=O*P+L*F+C*ut+H*gt,u[11]=O*I+L*Q+C*k+H*vt,u[15]=O*N+L*et+C*it+H*nt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],v=e[13],g=e[2],m=e[6],x=e[10],S=e[14],E=e[3],w=e[7],M=e[11],y=e[15];return E*(+u*p*m-l*v*m-u*d*x+s*v*x+l*d*S-s*p*S)+w*(+i*p*S-i*v*x+u*h*x-l*h*S+l*v*g-u*p*g)+M*(+i*v*m-i*d*S-u*h*m+s*h*S+u*d*g-s*v*g)+y*(-l*d*g-i*p*m+i*d*x+l*h*m-s*h*x+s*p*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],v=e[7],g=e[8],m=e[9],x=e[10],S=e[11],E=e[12],w=e[13],M=e[14],y=e[15],O=m*M*v-w*x*v+w*p*S-d*M*S-m*p*y+d*x*y,L=E*x*v-g*M*v-E*p*S+h*M*S+g*p*y-h*x*y,C=g*w*v-E*m*v+E*d*S-h*w*S-g*d*y+h*m*y,H=E*m*p-g*w*p-E*d*x+h*w*x+g*d*M-h*m*M,z=i*O+s*L+l*C+u*H;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/z;return e[0]=O*P,e[1]=(w*x*u-m*M*u-w*l*S+s*M*S+m*l*y-s*x*y)*P,e[2]=(d*M*u-w*p*u+w*l*v-s*M*v-d*l*y+s*p*y)*P,e[3]=(m*p*u-d*x*u-m*l*v+s*x*v+d*l*S-s*p*S)*P,e[4]=L*P,e[5]=(g*M*u-E*x*u+E*l*S-i*M*S-g*l*y+i*x*y)*P,e[6]=(E*p*u-h*M*u-E*l*v+i*M*v+h*l*y-i*p*y)*P,e[7]=(h*x*u-g*p*u+g*l*v-i*x*v-h*l*S+i*p*S)*P,e[8]=C*P,e[9]=(E*m*u-g*w*u-E*s*S+i*w*S+g*s*y-i*m*y)*P,e[10]=(h*w*u-E*d*u+E*s*v-i*w*v-h*s*y+i*d*y)*P,e[11]=(g*d*u-h*m*u-g*s*v+i*m*v+h*s*S-i*d*S)*P,e[12]=H*P,e[13]=(g*w*l-E*m*l+E*s*x-i*w*x-g*s*M+i*m*M)*P,e[14]=(E*d*l-h*w*l-E*s*p+i*w*p+h*s*M-i*d*M)*P,e[15]=(h*m*l-g*d*l+g*s*p-i*m*p-h*s*x+i*d*x)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,v=u*h,g=u*d;return this.set(v*h+s,v*d-l*p,v*p+l*d,0,v*d+l*p,g*d+s,g*p-l*h,0,v*p-l*d,g*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,v=u+u,g=h+h,m=d+d,x=u*v,S=u*g,E=u*m,w=h*g,M=h*m,y=d*m,O=p*v,L=p*g,C=p*m,H=s.x,z=s.y,P=s.z;return l[0]=(1-(w+y))*H,l[1]=(S+C)*H,l[2]=(E-L)*H,l[3]=0,l[4]=(S-C)*z,l[5]=(1-(x+y))*z,l[6]=(M+O)*z,l[7]=0,l[8]=(E+L)*P,l[9]=(M-O)*P,l[10]=(1-(x+w))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=Qr.set(l[0],l[1],l[2]).length();const h=Qr.set(l[4],l[5],l[6]).length(),d=Qr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Ui.copy(this);const v=1/u,g=1/h,m=1/d;return Ui.elements[0]*=v,Ui.elements[1]*=v,Ui.elements[2]*=v,Ui.elements[4]*=g,Ui.elements[5]*=g,Ui.elements[6]*=g,Ui.elements[8]*=m,Ui.elements[9]*=m,Ui.elements[10]*=m,i.setFromRotationMatrix(Ui),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=Ca){const p=this.elements,v=2*u/(i-e),g=2*u/(s-l),m=(i+e)/(i-e),x=(s+l)/(s-l);let S,E;if(d===Ca)S=-(h+u)/(h-u),E=-2*h*u/(h-u);else if(d===Ou)S=-h/(h-u),E=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=Ca){const p=this.elements,v=1/(i-e),g=1/(s-l),m=1/(h-u),x=(i+e)*v,S=(s+l)*g;let E,w;if(d===Ca)E=(h+u)*m,w=-2*m;else if(d===Ou)E=u*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=w,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Qr=new W,Ui=new tn,SE=new W(0,0,0),ME=new W(1,1,1),ls=new W,lu=new W,ui=new W,H_=new tn,G_=new Rl;class ta{constructor(e=0,i=0,s=0,l=ta.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],v=l[5],g=l[9],m=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(x,v),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-m,u),this._z=0);break;case"ZXY":this._x=Math.asin(ye(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,S),this._z=Math.atan2(-h,v)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-ye(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,v));break;case"YZX":this._z=Math.asin(ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,v),this._y=Math.atan2(-m,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,v),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return H_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(H_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return G_.setFromEuler(this),this.setFromQuaternion(G_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ta.DEFAULT_ORDER="XYZ";let sm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},EE=0;const V_=new W,Kr=new Rl,Ma=new tn,cu=new W,vl=new W,bE=new W,TE=new Rl,k_=new W(1,0,0),X_=new W(0,1,0),q_=new W(0,0,1),W_={type:"added"},AE={type:"removed"},Jr={type:"childadded",child:null},Ud={type:"childremoved",child:null};class zn extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const e=new W,i=new ta,s=new Rl,l=new W(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new tn},normalMatrix:{value:new ge}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(k_,e)}rotateY(e){return this.rotateOnAxis(X_,e)}rotateZ(e){return this.rotateOnAxis(q_,e)}translateOnAxis(e,i){return V_.copy(e).applyQuaternion(this.quaternion),this.position.add(V_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(k_,e)}translateY(e){return this.translateOnAxis(X_,e)}translateZ(e){return this.translateOnAxis(q_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?cu.copy(e):cu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),vl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(vl,cu,this.up):Ma.lookAt(cu,vl,this.up),this.quaternion.setFromRotationMatrix(Ma),l&&(Ma.extractRotation(l.matrixWorld),Kr.setFromRotationMatrix(Ma),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(W_),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(AE),Ud.child=e,this.dispatchEvent(Ud),Ud.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(W_),Jr.child=e,this.dispatchEvent(Jr),Jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,e,bE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vl,TE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let v=0,g=p.length;v<g;v++){const m=p[v];u(e.shapes,m)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,v=this.material.length;p<v;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),v=h(e.textures),g=h(e.images),m=h(e.shapes),x=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),v.length>0&&(s.textures=v),g.length>0&&(s.images=g),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const v in d){const g=d[v];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}zn.DEFAULT_UP=new W(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new W,Ea=new W,Ld=new W,ba=new W,$r=new W,to=new W,Y_=new W,Od=new W,Pd=new W,zd=new W,Bd=new Xe,Id=new Xe,Fd=new Xe;class Oi{constructor(e=new W,i=new W,s=new W){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Li.subVectors(e,i),l.cross(Li);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Li.subVectors(l,i),Ea.subVectors(s,i),Ld.subVectors(e,i);const h=Li.dot(Li),d=Li.dot(Ea),p=Li.dot(Ld),v=Ea.dot(Ea),g=Ea.dot(Ld),m=h*v-d*d;if(m===0)return u.set(0,0,0),null;const x=1/m,S=(v*p-d*g)*x,E=(h*g-d*p)*x;return u.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,ba)===null?!1:ba.x>=0&&ba.y>=0&&ba.x+ba.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,ba)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,ba.x),p.addScaledVector(h,ba.y),p.addScaledVector(d,ba.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return Bd.setScalar(0),Id.setScalar(0),Fd.setScalar(0),Bd.fromBufferAttribute(e,i),Id.fromBufferAttribute(e,s),Fd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Bd,u.x),h.addScaledVector(Id,u.y),h.addScaledVector(Fd,u.z),h}static isFrontFacing(e,i,s,l){return Li.subVectors(s,i),Ea.subVectors(e,i),Li.cross(Ea).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),Ea.subVectors(this.a,this.b),Li.cross(Ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Oi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Oi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Oi.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Oi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Oi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;$r.subVectors(l,s),to.subVectors(u,s),Od.subVectors(e,s);const p=$r.dot(Od),v=to.dot(Od);if(p<=0&&v<=0)return i.copy(s);Pd.subVectors(e,l);const g=$r.dot(Pd),m=to.dot(Pd);if(g>=0&&m<=g)return i.copy(l);const x=p*m-g*v;if(x<=0&&p>=0&&g<=0)return h=p/(p-g),i.copy(s).addScaledVector($r,h);zd.subVectors(e,u);const S=$r.dot(zd),E=to.dot(zd);if(E>=0&&S<=E)return i.copy(u);const w=S*v-p*E;if(w<=0&&v>=0&&E<=0)return d=v/(v-E),i.copy(s).addScaledVector(to,d);const M=g*E-S*m;if(M<=0&&m-g>=0&&S-E>=0)return Y_.subVectors(u,l),d=(m-g)/(m-g+(S-E)),i.copy(l).addScaledVector(Y_,d);const y=1/(M+w+x);return h=w*y,d=x*y,i.copy(s).addScaledVector($r,h).addScaledVector(to,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const oy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},uu={h:0,s:0,l:0};function Hd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Se{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=cE(e,1),i=ye(i,0,1),s=ye(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Hd(h,u,e+1/3),this.g=Hd(h,u,e),this.b=Hd(h,u,e-1/3)}return Le.toWorkingColorSpace(this,l),this}setStyle(e,i=Pn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Pn){const s=oy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Le.fromWorkingColorSpace(Vn.copy(this),e),Math.round(ye(Vn.r*255,0,255))*65536+Math.round(ye(Vn.g*255,0,255))*256+Math.round(ye(Vn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Vn.copy(this),i);const s=Vn.r,l=Vn.g,u=Vn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,v;const g=(d+h)/2;if(d===h)p=0,v=0;else{const m=h-d;switch(v=g<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-u)/m+(l<u?6:0);break;case l:p=(u-s)/m+2;break;case u:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=v,e.l=g,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Vn.copy(this),i),e.r=Vn.r,e.g=Vn.g,e.b=Vn.b,e}getStyle(e=Pn){Le.fromWorkingColorSpace(Vn.copy(this),e);const i=Vn.r,s=Vn.g,l=Vn.b;return e!==Pn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+i,cs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(cs),e.getHSL(uu);const s=Ed(cs.h,uu.h,i),l=Ed(cs.s,uu.s,i),u=Ed(cs.l,uu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new Se;Se.NAMES=oy;let wE=0;class Nl extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wE++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=lo,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sp,this.blendDst=rp,this.blendEquation=Zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(s.blending=this.blending),this.side!==vs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==sp&&(s.blendSrc=this.blendSrc),this.blendDst!==rp&&(s.blendDst=this.blendDst),this.blendEquation!==Zs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==L_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==qr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==qr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ro extends Nl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.combine=Vx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new W,fu=new Kt;class $i{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=O_,this.updateRanges=[],this.gpuType=wa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fu.fromBufferAttribute(this,i),fu.applyMatrix3(e),this.setXY(i,fu.x,fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=pl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ti(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=pl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=pl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=pl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=pl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array),u=ti(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==O_&&(e.usage=this.usage),e}}class ly extends $i{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class cy extends $i{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ln extends $i{constructor(e,i,s){super(new Float32Array(e),i,s)}}let CE=0;const Mi=new tn,Gd=new zn,eo=new W,fi=new Dl,_l=new Dl,An=new W;class bi extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CE++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iy(e)?cy:ly)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ge().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,s){return Mi.makeTranslation(e,i,s),this.applyMatrix4(Mi),this}scale(e,i,s){return Mi.makeScale(e,i,s),this.applyMatrix4(Mi),this}lookAt(e){return Gd.lookAt(e),Gd.updateMatrix(),this.applyMatrix4(Gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ln(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];fi.setFromBufferAttribute(u),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new am);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];_l.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,_l.min),fi.expandByPoint(An),An.addVectors(fi.max,_l.max),fi.expandByPoint(An)):(fi.expandByPoint(_l.min),fi.expandByPoint(_l.max))}fi.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)An.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(An));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let v=0,g=d.count;v<g;v++)An.fromBufferAttribute(d,v),p&&(eo.fromBufferAttribute(e,v),An.add(eo)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $i(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let I=0;I<s.count;I++)d[I]=new W,p[I]=new W;const v=new W,g=new W,m=new W,x=new Kt,S=new Kt,E=new Kt,w=new W,M=new W;function y(I,N,A){v.fromBufferAttribute(s,I),g.fromBufferAttribute(s,N),m.fromBufferAttribute(s,A),x.fromBufferAttribute(u,I),S.fromBufferAttribute(u,N),E.fromBufferAttribute(u,A),g.sub(v),m.sub(v),S.sub(x),E.sub(x);const F=1/(S.x*E.y-E.x*S.y);isFinite(F)&&(w.copy(g).multiplyScalar(E.y).addScaledVector(m,-S.y).multiplyScalar(F),M.copy(m).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(F),d[I].add(w),d[N].add(w),d[A].add(w),p[I].add(M),p[N].add(M),p[A].add(M))}let O=this.groups;O.length===0&&(O=[{start:0,count:e.count}]);for(let I=0,N=O.length;I<N;++I){const A=O[I],F=A.start,Q=A.count;for(let et=F,ht=F+Q;et<ht;et+=3)y(e.getX(et+0),e.getX(et+1),e.getX(et+2))}const L=new W,C=new W,H=new W,z=new W;function P(I){H.fromBufferAttribute(l,I),z.copy(H);const N=d[I];L.copy(N),L.sub(H.multiplyScalar(H.dot(N))).normalize(),C.crossVectors(z,N);const F=C.dot(p[I])<0?-1:1;h.setXYZW(I,L.x,L.y,L.z,F)}for(let I=0,N=O.length;I<N;++I){const A=O[I],F=A.start,Q=A.count;for(let et=F,ht=F+Q;et<ht;et+=3)P(e.getX(et+0)),P(e.getX(et+1)),P(e.getX(et+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new $i(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new W,u=new W,h=new W,d=new W,p=new W,v=new W,g=new W,m=new W;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),w=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),g.subVectors(h,u),m.subVectors(l,u),g.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,w),v.fromBufferAttribute(s,M),d.add(g),p.add(g),v.add(g),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(M,v.x,v.y,v.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),g.subVectors(h,u),m.subVectors(l,u),g.cross(m),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,p){const v=d.array,g=d.itemSize,m=d.normalized,x=new v.constructor(p.length*g);let S=0,E=0;for(let w=0,M=p.length;w<M;w++){d.isInterleavedBufferAttribute?S=p[w]*d.data.stride+d.offset:S=p[w]*g;for(let y=0;y<g;y++)x[E++]=v[S++]}return new $i(x,g,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new bi,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],v=e(p,s);i.setAttribute(d,v)}const u=this.morphAttributes;for(const d in u){const p=[],v=u[d];for(let g=0,m=v.length;g<m;g++){const x=v[g],S=e(x,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(e[v]=p[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const v=s[p];e.data.attributes[p]=v.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],g=[];for(let m=0,x=v.length;m<x;m++){const S=v[m];g.push(S.toJSON(e.data))}g.length>0&&(l[p]=g,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const v in l){const g=l[v];this.setAttribute(v,g.clone(i))}const u=e.morphAttributes;for(const v in u){const g=[],m=u[v];for(let x=0,S=m.length;x<S;x++)g.push(m[x].clone(i));this.morphAttributes[v]=g}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let v=0,g=h.length;v<g;v++){const m=h[v];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const j_=new tn,Xs=new ry,hu=new am,Z_=new W,du=new W,pu=new W,mu=new W,Vd=new W,gu=new W,Q_=new W,vu=new W;class ze extends zn{constructor(e=new bi,i=new ro){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){gu.set(0,0,0);for(let p=0,v=u.length;p<v;p++){const g=d[p],m=u[p];g!==0&&(Vd.fromBufferAttribute(m,e),h?gu.addScaledVector(Vd,g):gu.addScaledVector(Vd.sub(i),g))}i.add(gu)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hu.copy(s.boundingSphere),hu.applyMatrix4(u),Xs.copy(e.ray).recast(e.near),!(hu.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(hu,Z_)===null||Xs.origin.distanceToSquared(Z_)>(e.far-e.near)**2))&&(j_.copy(u).invert(),Xs.copy(e.ray).applyMatrix4(j_),!(s.boundingBox!==null&&Xs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Xs)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,v=u.attributes.uv,g=u.attributes.uv1,m=u.attributes.normal,x=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,w=x.length;E<w;E++){const M=x[E],y=h[M.materialIndex],O=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let C=O,H=L;C<H;C+=3){const z=d.getX(C),P=d.getX(C+1),I=d.getX(C+2);l=_u(this,y,e,s,v,g,m,z,P,I),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),w=Math.min(d.count,S.start+S.count);for(let M=E,y=w;M<y;M+=3){const O=d.getX(M),L=d.getX(M+1),C=d.getX(M+2);l=_u(this,h,e,s,v,g,m,O,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,w=x.length;E<w;E++){const M=x[E],y=h[M.materialIndex],O=Math.max(M.start,S.start),L=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=O,H=L;C<H;C+=3){const z=C,P=C+1,I=C+2;l=_u(this,y,e,s,v,g,m,z,P,I),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),w=Math.min(p.count,S.start+S.count);for(let M=E,y=w;M<y;M+=3){const O=M,L=M+1,C=M+2;l=_u(this,h,e,s,v,g,m,O,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function RE(o,e,i,s,l,u,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===vs,d),p===null)return null;vu.copy(d),vu.applyMatrix4(o.matrixWorld);const v=i.ray.origin.distanceTo(vu);return v<i.near||v>i.far?null:{distance:v,point:vu.clone(),object:o}}function _u(o,e,i,s,l,u,h,d,p,v){o.getVertexPosition(d,du),o.getVertexPosition(p,pu),o.getVertexPosition(v,mu);const g=RE(o,e,i,s,du,pu,mu,Q_);if(g){const m=new W;Oi.getBarycoord(Q_,du,pu,mu,m),l&&(g.uv=Oi.getInterpolatedAttribute(l,d,p,v,m,new Kt)),u&&(g.uv1=Oi.getInterpolatedAttribute(u,d,p,v,m,new Kt)),h&&(g.normal=Oi.getInterpolatedAttribute(h,d,p,v,m,new W),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:p,c:v,normal:new W,materialIndex:0};Oi.getNormal(du,pu,mu,x.normal),g.face=x,g.barycoord=m}return g}class ar extends bi{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],v=[],g=[],m=[];let x=0,S=0;E("z","y","x",-1,-1,s,i,e,h,u,0),E("z","y","x",1,-1,s,i,-e,h,u,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new ln(v,3)),this.setAttribute("normal",new ln(g,3)),this.setAttribute("uv",new ln(m,2));function E(w,M,y,O,L,C,H,z,P,I,N){const A=C/P,F=H/I,Q=C/2,et=H/2,ht=z/2,ut=P+1,k=I+1;let it=0,G=0;const gt=new W;for(let vt=0;vt<k;vt++){const nt=vt*F-et;for(let wt=0;wt<ut;wt++){const Qt=wt*A-Q;gt[w]=Qt*O,gt[M]=nt*L,gt[y]=ht,v.push(gt.x,gt.y,gt.z),gt[w]=0,gt[M]=0,gt[y]=z>0?1:-1,g.push(gt.x,gt.y,gt.z),m.push(wt/P),m.push(1-vt/I),it+=1}}for(let vt=0;vt<I;vt++)for(let nt=0;nt<P;nt++){const wt=x+nt+ut*vt,Qt=x+nt+ut*(vt+1),R=x+(nt+1)+ut*(vt+1),j=x+(nt+1)+ut*vt;p.push(wt,Qt,j),p.push(Qt,R,j),G+=6}d.addGroup(S,G,N),S+=G,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function _o(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=_o(o[i]);for(const l in s)e[l]=s[l]}return e}function DE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function uy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const NE={clone:_o,merge:Yn};var UE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _s extends Nl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UE,this.fragmentShader=LE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=DE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class fy extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ca}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new W,K_=new Kt,J_=new Kt;class hi extends fy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=kp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kp*2*Math.atan(Math.tan(Md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,i){return this.getViewBounds(e,K_,J_),i.subVectors(J_,K_)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Md*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,v=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/v,l*=h.width/p,s*=h.height/v}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const no=-90,io=1;class OE extends zn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new hi(no,io,e,i);l.layers=this.layers,this.add(l);const u=new hi(no,io,e,i);u.layers=this.layers,this.add(u);const h=new hi(no,io,e,i);h.layers=this.layers,this.add(h);const d=new hi(no,io,e,i);d.layers=this.layers,this.add(d);const p=new hi(no,io,e,i);p.layers=this.layers,this.add(p);const v=new hi(no,io,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const v of i)this.remove(v);if(e===Ca)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Ou)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,v,g]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,v),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(m,x,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class hy extends jn{constructor(e,i,s,l,u,h,d,p,v,g){e=e!==void 0?e:[],i=i!==void 0?i:ho,super(e,i,s,l,u,h,d,p,v,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class PE extends ir{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new hy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ji}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new ar(5,5,5),u=new _s({name:"CubemapFromEquirect",uniforms:_o(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:ms});u.uniforms.tEquirect.value=i;const h=new ze(l,u),d=i.minFilter;return i.minFilter===Js&&(i.minFilter=Ji),new OE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class zu{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=i}clone(){return new zu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zE extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ta,this.environmentIntensity=1,this.environmentRotation=new ta,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const kd=new W,BE=new W,IE=new ge;class hs{constructor(e=new W(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=kd.subVectors(s,i).cross(BE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(kd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||IE.getNormalMatrix(e),l=this.coplanarPoint(kd).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qs=new am,xu=new W;class rm{constructor(e=new hs,i=new hs,s=new hs,l=new hs,u=new hs,h=new hs){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ca){const s=this.planes,l=e.elements,u=l[0],h=l[1],d=l[2],p=l[3],v=l[4],g=l[5],m=l[6],x=l[7],S=l[8],E=l[9],w=l[10],M=l[11],y=l[12],O=l[13],L=l[14],C=l[15];if(s[0].setComponents(p-u,x-v,M-S,C-y).normalize(),s[1].setComponents(p+u,x+v,M+S,C+y).normalize(),s[2].setComponents(p+h,x+g,M+E,C+O).normalize(),s[3].setComponents(p-h,x-g,M-E,C-O).normalize(),s[4].setComponents(p-d,x-m,M-w,C-L).normalize(),i===Ca)s[5].setComponents(p+d,x+m,M+w,C+L).normalize();else if(i===Ou)s[5].setComponents(d,m,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),qs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){return qs.center.set(0,0,0),qs.radius=.7071067811865476,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(xu.x=l.normal.x>0?e.max.x:e.min.x,xu.y=l.normal.y>0?e.max.y:e.min.y,xu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ki extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Tl extends jn{constructor(e,i,s,l,u,h,d,p,v){super(e,i,s,l,u,h,d,p,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dy extends jn{constructor(e,i,s,l,u,h,d,p,v,g=co){if(g!==co&&g!==go)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===co&&(s=nr),s===void 0&&g===go&&(s=mo),super(null,l,u,h,d,p,g,s,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:zi,this.minFilter=p!==void 0?p:zi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ea{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i){const s=this.getLengths();let l=0;const u=s.length;let h;i?h=i:h=e*s[u-1];let d=0,p=u-1,v;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),v=s[l]-h,v<0)d=l+1;else if(v>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(u-1);const g=s[l],x=s[l+1]-g,S=(h-g)/x;return(l+S)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const h=this.getPoint(l),d=this.getPoint(u),p=i||(h.isVector2?new Kt:new W);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i){const s=new W,l=[],u=[],h=[],d=new W,p=new tn;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new W)}u[0]=new W,h[0]=new W;let v=Number.MAX_VALUE;const g=Math.abs(l[0].x),m=Math.abs(l[0].y),x=Math.abs(l[0].z);g<=v&&(v=g,s.set(1,0,0)),m<=v&&(v=m,s.set(0,1,0)),x<=v&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],d),h[0].crossVectors(l[0],u[0]);for(let S=1;S<=e;S++){if(u[S]=u[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(ye(l[S-1].dot(l[S]),-1,1));u[S].applyMatrix4(p.makeRotationAxis(d,E))}h[S].crossVectors(l[S],u[S])}if(i===!0){let S=Math.acos(ye(u[0].dot(u[e]),-1,1));S/=e,l[0].dot(d.crossVectors(u[0],u[e]))>0&&(S=-S);for(let E=1;E<=e;E++)u[E].applyMatrix4(p.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class om extends ea{constructor(e=0,i=0,s=1,l=1,u=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(e,i=new Kt){const s=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const h=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(h?u=0:u=l),this.aClockwise===!0&&!h&&(u===l?u=-l:u=u-l);const d=this.aStartAngle+e*u;let p=this.aX+this.xRadius*Math.cos(d),v=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const g=Math.cos(this.aRotation),m=Math.sin(this.aRotation),x=p-this.aX,S=v-this.aY;p=x*g-S*m+this.aX,v=x*m+S*g+this.aY}return s.set(p,v)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class FE extends om{constructor(e,i,s,l,u,h){super(e,i,s,s,l,u,h),this.isArcCurve=!0,this.type="ArcCurve"}}function lm(){let o=0,e=0,i=0,s=0;function l(u,h,d,p){o=u,e=d,i=-3*u+3*h-2*d-p,s=2*u-2*h+d+p}return{initCatmullRom:function(u,h,d,p,v){l(h,d,v*(d-u),v*(p-h))},initNonuniformCatmullRom:function(u,h,d,p,v,g,m){let x=(h-u)/v-(d-u)/(v+g)+(d-h)/g,S=(d-h)/g-(p-h)/(g+m)+(p-d)/m;x*=g,S*=g,l(h,d,x,S)},calc:function(u){const h=u*u,d=h*u;return o+e*u+i*h+s*d}}}const yu=new W,Xd=new lm,qd=new lm,Wd=new lm;class HE extends ea{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new W){const s=i,l=this.points,u=l.length,h=(u-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/u)+1)*u:p===0&&d===u-1&&(d=u-2,p=1);let v,g;this.closed||d>0?v=l[(d-1)%u]:(yu.subVectors(l[0],l[1]).add(l[0]),v=yu);const m=l[d%u],x=l[(d+1)%u];if(this.closed||d+2<u?g=l[(d+2)%u]:(yu.subVectors(l[u-1],l[u-2]).add(l[u-1]),g=yu),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(v.distanceToSquared(m),S),w=Math.pow(m.distanceToSquared(x),S),M=Math.pow(x.distanceToSquared(g),S);w<1e-4&&(w=1),E<1e-4&&(E=w),M<1e-4&&(M=w),Xd.initNonuniformCatmullRom(v.x,m.x,x.x,g.x,E,w,M),qd.initNonuniformCatmullRom(v.y,m.y,x.y,g.y,E,w,M),Wd.initNonuniformCatmullRom(v.z,m.z,x.z,g.z,E,w,M)}else this.curveType==="catmullrom"&&(Xd.initCatmullRom(v.x,m.x,x.x,g.x,this.tension),qd.initCatmullRom(v.y,m.y,x.y,g.y,this.tension),Wd.initCatmullRom(v.z,m.z,x.z,g.z,this.tension));return s.set(Xd.calc(p),qd.calc(p),Wd.calc(p)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new W().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function $_(o,e,i,s,l){const u=(s-e)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*s+u+h)*p+(-3*i+3*s-2*u-h)*d+u*o+i}function GE(o,e){const i=1-o;return i*i*e}function VE(o,e){return 2*(1-o)*o*e}function kE(o,e){return o*o*e}function Ml(o,e,i,s){return GE(o,e)+VE(o,i)+kE(o,s)}function XE(o,e){const i=1-o;return i*i*i*e}function qE(o,e){const i=1-o;return 3*i*i*o*e}function WE(o,e){return 3*(1-o)*o*o*e}function YE(o,e){return o*o*o*e}function El(o,e,i,s,l){return XE(o,e)+qE(o,i)+WE(o,s)+YE(o,l)}class py extends ea{constructor(e=new Kt,i=new Kt,s=new Kt,l=new Kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new Kt){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(El(e,l.x,u.x,h.x,d.x),El(e,l.y,u.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class jE extends ea{constructor(e=new W,i=new W,s=new W,l=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new W){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(El(e,l.x,u.x,h.x,d.x),El(e,l.y,u.y,h.y,d.y),El(e,l.z,u.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class my extends ea{constructor(e=new Kt,i=new Kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new Kt){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Kt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ZE extends ea{constructor(e=new W,i=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new W){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new W){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gy extends ea{constructor(e=new Kt,i=new Kt,s=new Kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new Kt){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Ml(e,l.x,u.x,h.x),Ml(e,l.y,u.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class QE extends ea{constructor(e=new W,i=new W,s=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new W){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Ml(e,l.x,u.x,h.x),Ml(e,l.y,u.y,h.y),Ml(e,l.z,u.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vy extends ea{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new Kt){const s=i,l=this.points,u=(l.length-1)*e,h=Math.floor(u),d=u-h,p=l[h===0?h:h-1],v=l[h],g=l[h>l.length-2?l.length-1:h+1],m=l[h>l.length-3?l.length-1:h+2];return s.set($_(d,p.x,v.x,g.x,m.x),$_(d,p.y,v.y,g.y,m.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new Kt().fromArray(l))}return this}}var tx=Object.freeze({__proto__:null,ArcCurve:FE,CatmullRomCurve3:HE,CubicBezierCurve:py,CubicBezierCurve3:jE,EllipseCurve:om,LineCurve:my,LineCurve3:ZE,QuadraticBezierCurve:gy,QuadraticBezierCurve3:QE,SplineCurve:vy});class KE extends ea{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tx[s](i,e))}return this}getPoint(e,i){const s=e*this.getLength(),l=this.getCurveLengths();let u=0;for(;u<l.length;){if(l[u]>=s){const h=l[u]-s,d=this.curves[u],p=d.getLength(),v=p===0?0:1-h/p;return d.getPointAt(v,i)}u++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let s=0,l=this.curves.length;s<l;s++)i+=this.curves[s].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let s;for(let l=0,u=this.curves;l<u.length;l++){const h=u[l],d=h.isEllipseCurve?e*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?e*h.points.length:e,p=h.getPoints(d);for(let v=0;v<p.length;v++){const g=p[v];s&&s.equals(g)||(i.push(g),s=g)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,s=this.curves.length;i<s;i++){const l=this.curves[i];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(new tx[l.type]().fromJSON(l))}return this}}class JE extends KE{constructor(e){super(),this.type="Path",this.currentPoint=new Kt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,s=e.length;i<s;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const s=new my(this.currentPoint.clone(),new Kt(e,i));return this.curves.push(s),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,s,l){const u=new gy(this.currentPoint.clone(),new Kt(e,i),new Kt(s,l));return this.curves.push(u),this.currentPoint.set(s,l),this}bezierCurveTo(e,i,s,l,u,h){const d=new py(this.currentPoint.clone(),new Kt(e,i),new Kt(s,l),new Kt(u,h));return this.curves.push(d),this.currentPoint.set(u,h),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),s=new vy(i);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,s,l,u,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+d,i+p,s,l,u,h),this}absarc(e,i,s,l,u,h){return this.absellipse(e,i,s,s,l,u,h),this}ellipse(e,i,s,l,u,h,d,p){const v=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(e+v,i+g,s,l,u,h,d,p),this}absellipse(e,i,s,l,u,h,d,p){const v=new om(e,i,s,l,u,h,d,p);if(this.curves.length>0){const m=v.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(v);const g=v.getPoint(1);return this.currentPoint.copy(g),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class cm extends bi{constructor(e=[new Kt(0,-.5),new Kt(.5,0),new Kt(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=ye(l,0,Math.PI*2);const u=[],h=[],d=[],p=[],v=[],g=1/i,m=new W,x=new Kt,S=new W,E=new W,w=new W;let M=0,y=0;for(let O=0;O<=e.length-1;O++)switch(O){case 0:M=e[O+1].x-e[O].x,y=e[O+1].y-e[O].y,S.x=y*1,S.y=-M,S.z=y*0,w.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case e.length-1:p.push(w.x,w.y,w.z);break;default:M=e[O+1].x-e[O].x,y=e[O+1].y-e[O].y,S.x=y*1,S.y=-M,S.z=y*0,E.copy(S),S.x+=w.x,S.y+=w.y,S.z+=w.z,S.normalize(),p.push(S.x,S.y,S.z),w.copy(E)}for(let O=0;O<=i;O++){const L=s+O*g*l,C=Math.sin(L),H=Math.cos(L);for(let z=0;z<=e.length-1;z++){m.x=e[z].x*C,m.y=e[z].y,m.z=e[z].x*H,h.push(m.x,m.y,m.z),x.x=O/i,x.y=z/(e.length-1),d.push(x.x,x.y);const P=p[3*z+0]*C,I=p[3*z+1],N=p[3*z+0]*H;v.push(P,I,N)}}for(let O=0;O<i;O++)for(let L=0;L<e.length-1;L++){const C=L+O*e.length,H=C,z=C+e.length,P=C+e.length+1,I=C+1;u.push(H,z,I),u.push(P,I,z)}this.setIndex(u),this.setAttribute("position",new ln(h,3)),this.setAttribute("uv",new ln(d,2)),this.setAttribute("normal",new ln(v,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cm(e.points,e.segments,e.phiStart,e.phiLength)}}class um extends cm{constructor(e=1,i=1,s=4,l=8){const u=new JE;u.absarc(0,-i/2,e,Math.PI*1.5,0),u.absarc(0,i/2,e,0,Math.PI*.5),super(u.getPoints(s),l),this.type="CapsuleGeometry",this.parameters={radius:e,length:i,capSegments:s,radialSegments:l}}static fromJSON(e){return new um(e.radius,e.length,e.capSegments,e.radialSegments)}}class fm extends bi{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],h=[],d=[],p=[],v=new W,g=new Kt;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let m=0,x=3;m<=i;m++,x+=3){const S=s+m/i*l;v.x=e*Math.cos(S),v.y=e*Math.sin(S),h.push(v.x,v.y,v.z),d.push(0,0,1),g.x=(h[x]/e+1)/2,g.y=(h[x+1]/e+1)/2,p.push(g.x,g.y)}for(let m=1;m<=i;m++)u.push(m,m+1,0);this.setIndex(u),this.setAttribute("position",new ln(h,3)),this.setAttribute("normal",new ln(d,3)),this.setAttribute("uv",new ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zi extends bi{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const v=this;l=Math.floor(l),u=Math.floor(u);const g=[],m=[],x=[],S=[];let E=0;const w=[],M=s/2;let y=0;O(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(g),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(S,2));function O(){const C=new W,H=new W;let z=0;const P=(i-e)/s;for(let I=0;I<=u;I++){const N=[],A=I/u,F=A*(i-e)+e;for(let Q=0;Q<=l;Q++){const et=Q/l,ht=et*p+d,ut=Math.sin(ht),k=Math.cos(ht);H.x=F*ut,H.y=-A*s+M,H.z=F*k,m.push(H.x,H.y,H.z),C.set(ut,P,k).normalize(),x.push(C.x,C.y,C.z),S.push(et,1-A),N.push(E++)}w.push(N)}for(let I=0;I<l;I++)for(let N=0;N<u;N++){const A=w[N][I],F=w[N+1][I],Q=w[N+1][I+1],et=w[N][I+1];(e>0||N!==0)&&(g.push(A,F,et),z+=3),(i>0||N!==u-1)&&(g.push(F,Q,et),z+=3)}v.addGroup(y,z,0),y+=z}function L(C){const H=E,z=new Kt,P=new W;let I=0;const N=C===!0?e:i,A=C===!0?1:-1;for(let Q=1;Q<=l;Q++)m.push(0,M*A,0),x.push(0,A,0),S.push(.5,.5),E++;const F=E;for(let Q=0;Q<=l;Q++){const ht=Q/l*p+d,ut=Math.cos(ht),k=Math.sin(ht);P.x=N*k,P.y=M*A,P.z=N*ut,m.push(P.x,P.y,P.z),x.push(0,A,0),z.x=ut*.5+.5,z.y=k*.5*A+.5,S.push(z.x,z.y),E++}for(let Q=0;Q<l;Q++){const et=H+Q,ht=F+Q;C===!0?g.push(ht,ht+1,et):g.push(ht+1,ht,et),I+=3}v.addGroup(y,I,C===!0?1:2),y+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zi(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hm extends bi{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const u=[],h=[];d(l),v(s),g(),this.setAttribute("position",new ln(u,3)),this.setAttribute("normal",new ln(u.slice(),3)),this.setAttribute("uv",new ln(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(O){const L=new W,C=new W,H=new W;for(let z=0;z<i.length;z+=3)S(i[z+0],L),S(i[z+1],C),S(i[z+2],H),p(L,C,H,O)}function p(O,L,C,H){const z=H+1,P=[];for(let I=0;I<=z;I++){P[I]=[];const N=O.clone().lerp(C,I/z),A=L.clone().lerp(C,I/z),F=z-I;for(let Q=0;Q<=F;Q++)Q===0&&I===z?P[I][Q]=N:P[I][Q]=N.clone().lerp(A,Q/F)}for(let I=0;I<z;I++)for(let N=0;N<2*(z-I)-1;N++){const A=Math.floor(N/2);N%2===0?(x(P[I][A+1]),x(P[I+1][A]),x(P[I][A])):(x(P[I][A+1]),x(P[I+1][A+1]),x(P[I+1][A]))}}function v(O){const L=new W;for(let C=0;C<u.length;C+=3)L.x=u[C+0],L.y=u[C+1],L.z=u[C+2],L.normalize().multiplyScalar(O),u[C+0]=L.x,u[C+1]=L.y,u[C+2]=L.z}function g(){const O=new W;for(let L=0;L<u.length;L+=3){O.x=u[L+0],O.y=u[L+1],O.z=u[L+2];const C=M(O)/2/Math.PI+.5,H=y(O)/Math.PI+.5;h.push(C,1-H)}E(),m()}function m(){for(let O=0;O<h.length;O+=6){const L=h[O+0],C=h[O+2],H=h[O+4],z=Math.max(L,C,H),P=Math.min(L,C,H);z>.9&&P<.1&&(L<.2&&(h[O+0]+=1),C<.2&&(h[O+2]+=1),H<.2&&(h[O+4]+=1))}}function x(O){u.push(O.x,O.y,O.z)}function S(O,L){const C=O*3;L.x=e[C+0],L.y=e[C+1],L.z=e[C+2]}function E(){const O=new W,L=new W,C=new W,H=new W,z=new Kt,P=new Kt,I=new Kt;for(let N=0,A=0;N<u.length;N+=9,A+=6){O.set(u[N+0],u[N+1],u[N+2]),L.set(u[N+3],u[N+4],u[N+5]),C.set(u[N+6],u[N+7],u[N+8]),z.set(h[A+0],h[A+1]),P.set(h[A+2],h[A+3]),I.set(h[A+4],h[A+5]),H.copy(O).add(L).add(C).divideScalar(3);const F=M(H);w(z,A+0,O,F),w(P,A+2,L,F),w(I,A+4,C,F)}}function w(O,L,C,H){H<0&&O.x===1&&(h[L]=O.x-1),C.x===0&&C.z===0&&(h[L]=H/2/Math.PI+.5)}function M(O){return Math.atan2(O.z,-O.x)}function y(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hm(e.vertices,e.indices,e.radius,e.details)}}class Fu extends hm{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,u=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(u,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Fu(e.radius,e.detail)}}class $s extends bi{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),v=d+1,g=p+1,m=e/d,x=i/p,S=[],E=[],w=[],M=[];for(let y=0;y<g;y++){const O=y*x-h;for(let L=0;L<v;L++){const C=L*m-u;E.push(C,-O,0),w.push(0,0,1),M.push(L/d),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let O=0;O<d;O++){const L=O+v*y,C=O+v*(y+1),H=O+1+v*(y+1),z=O+1+v*y;S.push(L,C,z),S.push(C,H,z)}this.setIndex(S),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(w,3)),this.setAttribute("uv",new ln(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.width,e.height,e.widthSegments,e.heightSegments)}}class tr extends bi{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let v=0;const g=[],m=new W,x=new W,S=[],E=[],w=[],M=[];for(let y=0;y<=s;y++){const O=[],L=y/s;let C=0;y===0&&h===0?C=.5/i:y===s&&p===Math.PI&&(C=-.5/i);for(let H=0;H<=i;H++){const z=H/i;m.x=-e*Math.cos(l+z*u)*Math.sin(h+L*d),m.y=e*Math.cos(h+L*d),m.z=e*Math.sin(l+z*u)*Math.sin(h+L*d),E.push(m.x,m.y,m.z),x.copy(m).normalize(),w.push(x.x,x.y,x.z),M.push(z+C,1-L),O.push(v++)}g.push(O)}for(let y=0;y<s;y++)for(let O=0;O<i;O++){const L=g[y][O+1],C=g[y][O],H=g[y+1][O],z=g[y+1][O+1];(y!==0||h>0)&&S.push(L,C,z),(y!==s-1||p<Math.PI)&&S.push(C,H,z)}this.setIndex(S),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(w,3)),this.setAttribute("uv",new ln(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ke extends Nl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ey,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ta,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $E extends ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class tb extends Nl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$M,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class eb extends Nl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Hu extends zn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class nb extends Hu{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Yd=new tn,ex=new W,nx=new W;class _y{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rm,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;ex.setFromMatrixPosition(e.matrixWorld),i.position.copy(ex),nx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(nx),i.updateMatrixWorld(),Yd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Yd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ix=new tn,xl=new W,jd=new W;class ib extends _y{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,u=e.distance||s.far;u!==s.far&&(s.far=u,s.updateProjectionMatrix()),xl.setFromMatrixPosition(e.matrixWorld),s.position.copy(xl),jd.copy(s.position),jd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(jd),s.updateMatrixWorld(),l.makeTranslation(-xl.x,-xl.y,-xl.z),ix.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ix)}}class ab extends Hu{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new ib}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xy extends fy{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=v*this.view.offsetX,h=u+v*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class sb extends _y{constructor(){super(new xy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rb extends Hu{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new sb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ob extends Hu{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class lb extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class cb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ax(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=ax();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function ax(){return performance.now()}const sx=new tn;class ub{constructor(e,i,s=0,l=1/0){this.ray=new ry(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new sm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return sx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sx),this}intersectObject(e,i=!0,s=[]){return Xp(e,this,s,i),s.sort(rx),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)Xp(e[l],this,s,i);return s.sort(rx),s}}function rx(o,e){return o.distance-e.distance}function Xp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)Xp(u[h],e,i,!0)}}function ox(o,e,i,s){const l=fb(s);switch(i){case jx:return o*e;case Qx:return o*e;case Kx:return o*e*2;case Jx:return o*e/l.components*l.byteLength;case em:return o*e/l.components*l.byteLength;case $x:return o*e*2/l.components*l.byteLength;case nm:return o*e*2/l.components*l.byteLength;case Zx:return o*e*3/l.components*l.byteLength;case Pi:return o*e*4/l.components*l.byteLength;case im:return o*e*4/l.components*l.byteLength;case Tu:case Au:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case wu:case Cu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:case yp:return Math.max(o,16)*Math.max(e,8)/4;case vp:case xp:return Math.max(o,8)*Math.max(e,8)/2;case Sp:case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Ap:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Np:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Pp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Bp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ru:case Ip:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case ty:case Hp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Gp:case Vp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fb(o){switch(o){case Da:case qx:return{byteLength:1,components:1};case bl:case Wx:case wl:return{byteLength:2,components:1};case $p:case tm:return{byteLength:2,components:4};case nr:case Jp:case wa:return{byteLength:4,components:1};case Yx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Kp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Kp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yy(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function hb(o){const e=new WeakMap;function i(d,p){const v=d.array,g=d.usage,m=v.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,v,g),d.onUploadCallback();let S;if(v instanceof Float32Array)S=o.FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)S=o.SHORT;else if(v instanceof Uint32Array)S=o.UNSIGNED_INT;else if(v instanceof Int32Array)S=o.INT;else if(v instanceof Int8Array)S=o.BYTE;else if(v instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:x,type:S,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,v){const g=p.array,m=p.updateRanges;if(o.bindBuffer(v,d),m.length===0)o.bufferSubData(v,0,g);else{m.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<m.length;S++){const E=m[x],w=m[S];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++x,m[x]=w)}m.length=x+1;for(let S=0,E=m.length;S<E;S++){const w=m[S];o.bufferSubData(v,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=e.get(d);if(v===void 0)e.set(d,i(d,p));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,d,p),v.version=d.version}}return{get:l,remove:u,update:h}}var db=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pb=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_b=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xb=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sb=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Mb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Eb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tb=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ab=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wb=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ub=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ob=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pb=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,zb=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bb=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ib=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yb=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,jb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zb=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$b=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,eT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,sT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,rT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,dT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_T=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ST=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,MT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ET=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AT=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,RT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,NT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,UT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,PT=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,IT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,HT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,VT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jT=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,QT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,KT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,JT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$T=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,t2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e2=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,n2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s2=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,r2=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,o2=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,u2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,f2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const h2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,x2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,y2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,S2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,M2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,A2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,w2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,D2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,N2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,L2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,O2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,P2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,z2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,B2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,I2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,H2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,G2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,X2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,q2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,_e={alphahash_fragment:db,alphahash_pars_fragment:pb,alphamap_fragment:mb,alphamap_pars_fragment:gb,alphatest_fragment:vb,alphatest_pars_fragment:_b,aomap_fragment:xb,aomap_pars_fragment:yb,batching_pars_vertex:Sb,batching_vertex:Mb,begin_vertex:Eb,beginnormal_vertex:bb,bsdfs:Tb,iridescence_fragment:Ab,bumpmap_pars_fragment:wb,clipping_planes_fragment:Cb,clipping_planes_pars_fragment:Rb,clipping_planes_pars_vertex:Db,clipping_planes_vertex:Nb,color_fragment:Ub,color_pars_fragment:Lb,color_pars_vertex:Ob,color_vertex:Pb,common:zb,cube_uv_reflection_fragment:Bb,defaultnormal_vertex:Ib,displacementmap_pars_vertex:Fb,displacementmap_vertex:Hb,emissivemap_fragment:Gb,emissivemap_pars_fragment:Vb,colorspace_fragment:kb,colorspace_pars_fragment:Xb,envmap_fragment:qb,envmap_common_pars_fragment:Wb,envmap_pars_fragment:Yb,envmap_pars_vertex:jb,envmap_physical_pars_fragment:sT,envmap_vertex:Zb,fog_vertex:Qb,fog_pars_vertex:Kb,fog_fragment:Jb,fog_pars_fragment:$b,gradientmap_pars_fragment:tT,lightmap_pars_fragment:eT,lights_lambert_fragment:nT,lights_lambert_pars_fragment:iT,lights_pars_begin:aT,lights_toon_fragment:rT,lights_toon_pars_fragment:oT,lights_phong_fragment:lT,lights_phong_pars_fragment:cT,lights_physical_fragment:uT,lights_physical_pars_fragment:fT,lights_fragment_begin:hT,lights_fragment_maps:dT,lights_fragment_end:pT,logdepthbuf_fragment:mT,logdepthbuf_pars_fragment:gT,logdepthbuf_pars_vertex:vT,logdepthbuf_vertex:_T,map_fragment:xT,map_pars_fragment:yT,map_particle_fragment:ST,map_particle_pars_fragment:MT,metalnessmap_fragment:ET,metalnessmap_pars_fragment:bT,morphinstance_vertex:TT,morphcolor_vertex:AT,morphnormal_vertex:wT,morphtarget_pars_vertex:CT,morphtarget_vertex:RT,normal_fragment_begin:DT,normal_fragment_maps:NT,normal_pars_fragment:UT,normal_pars_vertex:LT,normal_vertex:OT,normalmap_pars_fragment:PT,clearcoat_normal_fragment_begin:zT,clearcoat_normal_fragment_maps:BT,clearcoat_pars_fragment:IT,iridescence_pars_fragment:FT,opaque_fragment:HT,packing:GT,premultiplied_alpha_fragment:VT,project_vertex:kT,dithering_fragment:XT,dithering_pars_fragment:qT,roughnessmap_fragment:WT,roughnessmap_pars_fragment:YT,shadowmap_pars_fragment:jT,shadowmap_pars_vertex:ZT,shadowmap_vertex:QT,shadowmask_pars_fragment:KT,skinbase_vertex:JT,skinning_pars_vertex:$T,skinning_vertex:t2,skinnormal_vertex:e2,specularmap_fragment:n2,specularmap_pars_fragment:i2,tonemapping_fragment:a2,tonemapping_pars_fragment:s2,transmission_fragment:r2,transmission_pars_fragment:o2,uv_pars_fragment:l2,uv_pars_vertex:c2,uv_vertex:u2,worldpos_vertex:f2,background_vert:h2,background_frag:d2,backgroundCube_vert:p2,backgroundCube_frag:m2,cube_vert:g2,cube_frag:v2,depth_vert:_2,depth_frag:x2,distanceRGBA_vert:y2,distanceRGBA_frag:S2,equirect_vert:M2,equirect_frag:E2,linedashed_vert:b2,linedashed_frag:T2,meshbasic_vert:A2,meshbasic_frag:w2,meshlambert_vert:C2,meshlambert_frag:R2,meshmatcap_vert:D2,meshmatcap_frag:N2,meshnormal_vert:U2,meshnormal_frag:L2,meshphong_vert:O2,meshphong_frag:P2,meshphysical_vert:z2,meshphysical_frag:B2,meshtoon_vert:I2,meshtoon_frag:F2,points_vert:H2,points_frag:G2,shadow_vert:V2,shadow_frag:k2,sprite_vert:X2,sprite_frag:q2},qt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},Qi={basic:{uniforms:Yn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Yn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Se(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Yn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Yn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Yn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Se(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Yn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Yn([qt.points,qt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Yn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Yn([qt.common,qt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Yn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Yn([qt.sprite,qt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Yn([qt.common,qt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Yn([qt.lights,qt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};Qi.physical={uniforms:Yn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Su={r:0,b:0,g:0},Ws=new ta,W2=new tn;function Y2(o,e,i,s,l,u,h){const d=new Se(0);let p=u===!0?0:1,v,g,m=null,x=0,S=null;function E(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?i:e).get(C)),C}function w(L){let C=!1;const H=E(L);H===null?y(d,p):H&&H.isColor&&(y(H,1),C=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,C){const H=E(C);H&&(H.isCubeTexture||H.mapping===Iu)?(g===void 0&&(g=new ze(new ar(1,1,1),new _s({name:"BackgroundCubeMaterial",uniforms:_o(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(z,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),Ws.copy(C.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),g.material.uniforms.envMap.value=H,g.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(W2.makeRotationFromEuler(Ws)),g.material.toneMapped=Le.getTransfer(H.colorSpace)!==Ve,(m!==H||x!==H.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,m=H,x=H.version,S=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null)):H&&H.isTexture&&(v===void 0&&(v=new ze(new $s(2,2),new _s({name:"BackgroundMaterial",uniforms:_o(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(v)),v.material.uniforms.t2D.value=H,v.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,v.material.toneMapped=Le.getTransfer(H.colorSpace)!==Ve,H.matrixAutoUpdate===!0&&H.updateMatrix(),v.material.uniforms.uvTransform.value.copy(H.matrix),(m!==H||x!==H.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,m=H,x=H.version,S=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null))}function y(L,C){L.getRGB(Su,uy(o)),s.buffers.color.setClear(Su.r,Su.g,Su.b,C,h)}function O(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),v!==void 0&&(v.geometry.dispose(),v.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(L,C=1){d.set(L),p=C,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,y(d,p)},render:w,addToRenderList:M,dispose:O}}function j2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,h=!1;function d(A,F,Q,et,ht){let ut=!1;const k=m(et,Q,F);u!==k&&(u=k,v(u.object)),ut=S(A,et,Q,ht),ut&&E(A,et,Q,ht),ht!==null&&e.update(ht,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,C(A,F,Q,et),ht!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ht).buffer))}function p(){return o.createVertexArray()}function v(A){return o.bindVertexArray(A)}function g(A){return o.deleteVertexArray(A)}function m(A,F,Q){const et=Q.wireframe===!0;let ht=s[A.id];ht===void 0&&(ht={},s[A.id]=ht);let ut=ht[F.id];ut===void 0&&(ut={},ht[F.id]=ut);let k=ut[et];return k===void 0&&(k=x(p()),ut[et]=k),k}function x(A){const F=[],Q=[],et=[];for(let ht=0;ht<i;ht++)F[ht]=0,Q[ht]=0,et[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Q,attributeDivisors:et,object:A,attributes:{},index:null}}function S(A,F,Q,et){const ht=u.attributes,ut=F.attributes;let k=0;const it=Q.getAttributes();for(const G in it)if(it[G].location>=0){const vt=ht[G];let nt=ut[G];if(nt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(nt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(nt=A.instanceColor)),vt===void 0||vt.attribute!==nt||nt&&vt.data!==nt.data)return!0;k++}return u.attributesNum!==k||u.index!==et}function E(A,F,Q,et){const ht={},ut=F.attributes;let k=0;const it=Q.getAttributes();for(const G in it)if(it[G].location>=0){let vt=ut[G];vt===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(vt=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(vt=A.instanceColor));const nt={};nt.attribute=vt,vt&&vt.data&&(nt.data=vt.data),ht[G]=nt,k++}u.attributes=ht,u.attributesNum=k,u.index=et}function w(){const A=u.newAttributes;for(let F=0,Q=A.length;F<Q;F++)A[F]=0}function M(A){y(A,0)}function y(A,F){const Q=u.newAttributes,et=u.enabledAttributes,ht=u.attributeDivisors;Q[A]=1,et[A]===0&&(o.enableVertexAttribArray(A),et[A]=1),ht[A]!==F&&(o.vertexAttribDivisor(A,F),ht[A]=F)}function O(){const A=u.newAttributes,F=u.enabledAttributes;for(let Q=0,et=F.length;Q<et;Q++)F[Q]!==A[Q]&&(o.disableVertexAttribArray(Q),F[Q]=0)}function L(A,F,Q,et,ht,ut,k){k===!0?o.vertexAttribIPointer(A,F,Q,ht,ut):o.vertexAttribPointer(A,F,Q,et,ht,ut)}function C(A,F,Q,et){w();const ht=et.attributes,ut=Q.getAttributes(),k=F.defaultAttributeValues;for(const it in ut){const G=ut[it];if(G.location>=0){let gt=ht[it];if(gt===void 0&&(it==="instanceMatrix"&&A.instanceMatrix&&(gt=A.instanceMatrix),it==="instanceColor"&&A.instanceColor&&(gt=A.instanceColor)),gt!==void 0){const vt=gt.normalized,nt=gt.itemSize,wt=e.get(gt);if(wt===void 0)continue;const Qt=wt.buffer,R=wt.type,j=wt.bytesPerElement,xt=R===o.INT||R===o.UNSIGNED_INT||gt.gpuType===Jp;if(gt.isInterleavedBufferAttribute){const dt=gt.data,Lt=dt.stride,Pt=gt.offset;if(dt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)y(G.location+Ft,dt.meshPerAttribute);A.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)M(G.location+Ft);o.bindBuffer(o.ARRAY_BUFFER,Qt);for(let Ft=0;Ft<G.locationSize;Ft++)L(G.location+Ft,nt/G.locationSize,R,vt,Lt*j,(Pt+nt/G.locationSize*Ft)*j,xt)}else{if(gt.isInstancedBufferAttribute){for(let dt=0;dt<G.locationSize;dt++)y(G.location+dt,gt.meshPerAttribute);A.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let dt=0;dt<G.locationSize;dt++)M(G.location+dt);o.bindBuffer(o.ARRAY_BUFFER,Qt);for(let dt=0;dt<G.locationSize;dt++)L(G.location+dt,nt/G.locationSize,R,vt,nt*j,nt/G.locationSize*dt*j,xt)}}else if(k!==void 0){const vt=k[it];if(vt!==void 0)switch(vt.length){case 2:o.vertexAttrib2fv(G.location,vt);break;case 3:o.vertexAttrib3fv(G.location,vt);break;case 4:o.vertexAttrib4fv(G.location,vt);break;default:o.vertexAttrib1fv(G.location,vt)}}}}O()}function H(){I();for(const A in s){const F=s[A];for(const Q in F){const et=F[Q];for(const ht in et)g(et[ht].object),delete et[ht];delete F[Q]}delete s[A]}}function z(A){if(s[A.id]===void 0)return;const F=s[A.id];for(const Q in F){const et=F[Q];for(const ht in et)g(et[ht].object),delete et[ht];delete F[Q]}delete s[A.id]}function P(A){for(const F in s){const Q=s[F];if(Q[A.id]===void 0)continue;const et=Q[A.id];for(const ht in et)g(et[ht].object),delete et[ht];delete Q[A.id]}}function I(){N(),h=!0,u!==l&&(u=l,v(u.object))}function N(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:I,resetDefaultState:N,dispose:H,releaseStatesOfGeometry:z,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:M,disableUnusedAttributes:O}}function Z2(o,e,i){let s;function l(v){s=v}function u(v,g){o.drawArrays(s,v,g),i.update(g,s,1)}function h(v,g,m){m!==0&&(o.drawArraysInstanced(s,v,g,m),i.update(g,s,m))}function d(v,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,g,0,m);let S=0;for(let E=0;E<m;E++)S+=g[E];i.update(S,s,1)}function p(v,g,m,x){if(m===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<v.length;E++)h(v[E],g[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(s,v,0,g,0,x,0,m);let E=0;for(let w=0;w<m;w++)E+=g[w]*x[w];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function Q2(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Pi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const I=P===wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Da&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wa&&!I)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const g=p(v);g!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",g,"instead."),v=g);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:O,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:H,maxSamples:z}}function K2(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new hs,d=new ge,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const S=m.length!==0||x||s!==0||l;return l=x,s=m.length,S},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(m,x){i=g(m,x,0)},this.setState=function(m,x,S){const E=m.clippingPlanes,w=m.clipIntersection,M=m.clipShadows,y=o.get(m);if(!l||E===null||E.length===0||u&&!M)u?g(null):v();else{const O=u?0:s,L=O*4;let C=y.clippingState||null;p.value=C,C=g(E,x,L,S);for(let H=0;H!==L;++H)C[H]=i[H];y.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=O}};function v(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(m,x,S,E){const w=m!==null?m.length:0;let M=null;if(w!==0){if(M=p.value,E!==!0||M===null){const y=S+w*4,O=x.matrixWorldInverse;d.getNormalMatrix(O),(M===null||M.length<y)&&(M=new Float32Array(y));for(let L=0,C=S;L!==w;++L,C+=4)h.copy(m[L]).applyMatrix4(O,d),h.normal.toArray(M,C),M[C+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function J2(o){let e=new WeakMap;function i(h,d){return d===pp?h.mapping=ho:d===mp&&(h.mapping=po),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===pp||d===mp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const v=new PE(p.height);return v.fromEquirectangularTexture(o,h),e.set(h,v),h.addEventListener("dispose",l),i(v.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const oo=4,lx=[.125,.215,.35,.446,.526,.582],Qs=20,Zd=new xy,cx=new Se;let Qd=null,Kd=0,Jd=0,$d=!1;const js=(1+Math.sqrt(5))/2,ao=1/js,ux=[new W(-js,ao,0),new W(js,ao,0),new W(-ao,0,js),new W(ao,0,js),new W(0,js,-ao),new W(0,js,ao),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class fx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){Qd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,s,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=px(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,Kd,Jd),this._renderer.xr.enabled=$d,e.scissorTest=!1,Mu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===ho||e.mapping===po?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Jd=this._renderer.getActiveMipmapLevel(),$d=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ji,minFilter:Ji,generateMipmaps:!1,type:wl,format:Pi,colorSpace:vo,depthBuffer:!1},l=hx(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hx(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$2(u)),this._blurMaterial=tA(u,e,i)}return l}_compileMaterial(e){const i=new ze(this._lodPlanes[0],e);this._renderer.compile(i,Zd)}_sceneToCubeUV(e,i,s,l){const d=new hi(90,1,i,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,m=g.autoClear,x=g.toneMapping;g.getClearColor(cx),g.toneMapping=gs,g.autoClear=!1;const S=new ro({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),E=new ze(new ar,S);let w=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,w=!0):(S.color.copy(cx),w=!0);for(let y=0;y<6;y++){const O=y%3;O===0?(d.up.set(0,p[y],0),d.lookAt(v[y],0,0)):O===1?(d.up.set(0,0,p[y]),d.lookAt(0,v[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,v[y]));const L=this._cubeSize;Mu(l,O*L,y>2?L:0,L,L),g.setRenderTarget(l),w&&g.render(E,d),g.render(e,d)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=x,g.autoClear=m,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===ho||e.mapping===po;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=px()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new ze(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Mu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Zd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=ux[(l-u-1)%ux.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const p=this._renderer,v=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,m=new ze(this._lodPlanes[l],v),x=v.uniforms,S=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*Qs-1),w=u/E,M=isFinite(u)?1+Math.floor(g*w):Qs;M>Qs&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Qs}`);const y=[];let O=0;for(let P=0;P<Qs;++P){const I=P/w,N=Math.exp(-I*I/2);y.push(N),P===0?O+=N:P<M&&(O+=2*N)}for(let P=0;P<y.length;P++)y[P]=y[P]/O;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-s;const C=this._sizeLods[l],H=3*C*(l>L-oo?l-L+oo:0),z=4*(this._cubeSize-C);Mu(i,H,z,3*C,2*C),p.setRenderTarget(i),p.render(m,Zd)}}function $2(o){const e=[],i=[],s=[];let l=o;const u=o-oo+1+lx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-oo?p=lx[h-o+oo-1]:h===0&&(p=0),s.push(p);const v=1/(d-2),g=-v,m=1+v,x=[g,g,m,g,m,m,g,g,m,m,g,m],S=6,E=6,w=3,M=2,y=1,O=new Float32Array(w*E*S),L=new Float32Array(M*E*S),C=new Float32Array(y*E*S);for(let z=0;z<S;z++){const P=z%3*2/3-1,I=z>2?0:-1,N=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];O.set(N,w*E*z),L.set(x,M*E*z);const A=[z,z,z,z,z,z];C.set(A,y*E*z)}const H=new bi;H.setAttribute("position",new $i(O,w)),H.setAttribute("uv",new $i(L,M)),H.setAttribute("faceIndex",new $i(C,y)),e.push(H),l>oo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function hx(o,e,i){const s=new ir(o,e,i);return s.texture.mapping=Iu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function tA(o,e,i){const s=new Float32Array(Qs),l=new W(0,1,0);return new _s({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function dx(){return new _s({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function px(){return new _s({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ms,depthTest:!1,depthWrite:!1})}function dm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function eA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,v=p===pp||p===mp,g=p===ho||p===po;if(v||g){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new fx(o)),m=v?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return v&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new fx(o)),m=v?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function l(d){let p=0;const v=6;for(let g=0;g<v;g++)d[g]!==void 0&&p++;return p===v}function u(d){const p=d.target;p.removeEventListener("dispose",u);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function nA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&so("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function iA(o,e,i,s){const l={},u=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const S=u.get(x);S&&(e.remove(S),u.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function v(m){const x=[],S=m.index,E=m.attributes.position;let w=0;if(S!==null){const O=S.array;w=S.version;for(let L=0,C=O.length;L<C;L+=3){const H=O[L+0],z=O[L+1],P=O[L+2];x.push(H,z,z,P,P,H)}}else if(E!==void 0){const O=E.array;w=E.version;for(let L=0,C=O.length/3-1;L<C;L+=3){const H=L+0,z=L+1,P=L+2;x.push(H,z,z,P,P,H)}}else return;const M=new(iy(x)?cy:ly)(x,1);M.version=w;const y=u.get(m);y&&e.remove(y),u.set(m,M)}function g(m){const x=u.get(m);if(x){const S=m.index;S!==null&&x.version<S.version&&v(m)}else v(m);return u.get(m)}return{get:d,update:p,getWireframeAttribute:g}}function aA(o,e,i){let s;function l(x){s=x}let u,h;function d(x){u=x.type,h=x.bytesPerElement}function p(x,S){o.drawElements(s,S,u,x*h),i.update(S,s,1)}function v(x,S,E){E!==0&&(o.drawElementsInstanced(s,S,u,x*h,E),i.update(S,s,E))}function g(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,x,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,s,1)}function m(x,S,E,w){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)v(x[y]/h,S[y],w[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,x,0,w,0,E);let y=0;for(let O=0;O<E;O++)y+=S[O]*w[O];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=v,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function sA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function rA(o,e,i){const s=new WeakMap,l=new Xe;function u(h,d,p){const v=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=g!==void 0?g.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let A=function(){I.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var S=A;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),w===!0&&(C=2),M===!0&&(C=3);let H=d.attributes.position.count*C,z=1;H>e.maxTextureSize&&(z=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const P=new Float32Array(H*z*4*m),I=new sy(P,H,z,m);I.type=wa,I.needsUpdate=!0;const N=C*4;for(let F=0;F<m;F++){const Q=y[F],et=O[F],ht=L[F],ut=H*z*4*F;for(let k=0;k<Q.count;k++){const it=k*N;E===!0&&(l.fromBufferAttribute(Q,k),P[ut+it+0]=l.x,P[ut+it+1]=l.y,P[ut+it+2]=l.z,P[ut+it+3]=0),w===!0&&(l.fromBufferAttribute(et,k),P[ut+it+4]=l.x,P[ut+it+5]=l.y,P[ut+it+6]=l.z,P[ut+it+7]=0),M===!0&&(l.fromBufferAttribute(ht,k),P[ut+it+8]=l.x,P[ut+it+9]=l.y,P[ut+it+10]=l.z,P[ut+it+11]=ht.itemSize===4?l.w:1)}}x={count:m,texture:I,size:new Kt(H,z)},s.set(d,x),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<v.length;M++)E+=v[M];const w=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function oA(o,e,i,s){let l=new WeakMap;function u(p){const v=s.render.frame,g=p.geometry,m=e.get(p,g);if(l.get(m)!==v&&(e.update(m),l.set(m,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==v&&(x.update(),l.set(x,v))}return m}function h(){l=new WeakMap}function d(p){const v=p.target;v.removeEventListener("dispose",d),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:u,dispose:h}}const Sy=new jn,mx=new dy(1,1),My=new sy,Ey=new xE,by=new hy,gx=[],vx=[],_x=new Float32Array(16),xx=new Float32Array(9),yx=new Float32Array(4);function yo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=gx[l];if(u===void 0&&(u=new Float32Array(l),gx[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Gu(o,e){let i=vx[e];i===void 0&&(i=new Int32Array(e),vx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function lA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function cA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function uA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function fA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function hA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;yx.set(s),o.uniformMatrix2fv(this.addr,!1,yx),xn(i,s)}}function dA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;xx.set(s),o.uniformMatrix3fv(this.addr,!1,xx),xn(i,s)}}function pA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;_x.set(s),o.uniformMatrix4fv(this.addr,!1,_x),xn(i,s)}}function mA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function gA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function vA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function _A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function xA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function yA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function SA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function MA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function EA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(mx.compareFunction=ny,u=mx):u=Sy,i.setTexture2D(e||u,l)}function bA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Ey,l)}function TA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||by,l)}function AA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||My,l)}function wA(o){switch(o){case 5126:return lA;case 35664:return cA;case 35665:return uA;case 35666:return fA;case 35674:return hA;case 35675:return dA;case 35676:return pA;case 5124:case 35670:return mA;case 35667:case 35671:return gA;case 35668:case 35672:return vA;case 35669:case 35673:return _A;case 5125:return xA;case 36294:return yA;case 36295:return SA;case 36296:return MA;case 35678:case 36198:case 36298:case 36306:case 35682:return EA;case 35679:case 36299:case 36307:return bA;case 35680:case 36300:case 36308:case 36293:return TA;case 36289:case 36303:case 36311:case 36292:return AA}}function CA(o,e){o.uniform1fv(this.addr,e)}function RA(o,e){const i=yo(e,this.size,2);o.uniform2fv(this.addr,i)}function DA(o,e){const i=yo(e,this.size,3);o.uniform3fv(this.addr,i)}function NA(o,e){const i=yo(e,this.size,4);o.uniform4fv(this.addr,i)}function UA(o,e){const i=yo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function LA(o,e){const i=yo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function OA(o,e){const i=yo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function PA(o,e){o.uniform1iv(this.addr,e)}function zA(o,e){o.uniform2iv(this.addr,e)}function BA(o,e){o.uniform3iv(this.addr,e)}function IA(o,e){o.uniform4iv(this.addr,e)}function FA(o,e){o.uniform1uiv(this.addr,e)}function HA(o,e){o.uniform2uiv(this.addr,e)}function GA(o,e){o.uniform3uiv(this.addr,e)}function VA(o,e){o.uniform4uiv(this.addr,e)}function kA(o,e,i){const s=this.cache,l=e.length,u=Gu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||Sy,u[h])}function XA(o,e,i){const s=this.cache,l=e.length,u=Gu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Ey,u[h])}function qA(o,e,i){const s=this.cache,l=e.length,u=Gu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||by,u[h])}function WA(o,e,i){const s=this.cache,l=e.length,u=Gu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||My,u[h])}function YA(o){switch(o){case 5126:return CA;case 35664:return RA;case 35665:return DA;case 35666:return NA;case 35674:return UA;case 35675:return LA;case 35676:return OA;case 5124:case 35670:return PA;case 35667:case 35671:return zA;case 35668:case 35672:return BA;case 35669:case 35673:return IA;case 5125:return FA;case 36294:return HA;case 36295:return GA;case 36296:return VA;case 35678:case 36198:case 36298:case 36306:case 35682:return kA;case 35679:case 36299:case 36307:return XA;case 35680:case 36300:case 36308:case 36293:return qA;case 36289:case 36303:case 36311:case 36292:return WA}}class jA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=wA(i.type)}}class ZA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=YA(i.type)}}class QA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const tp=/(\w+)(\])?(\[|\.)?/g;function Sx(o,e){o.seq.push(e),o.map[e.id]=e}function KA(o,e,i){const s=o.name,l=s.length;for(tp.lastIndex=0;;){const u=tp.exec(s),h=tp.lastIndex;let d=u[1];const p=u[2]==="]",v=u[3];if(p&&(d=d|0),v===void 0||v==="["&&h+2===l){Sx(i,v===void 0?new jA(d,o,e):new ZA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new QA(d),Sx(i,m)),i=m}}}class Du{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);KA(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function Mx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const JA=37297;let $A=0;function tw(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Ex=new ge;function ew(o){Le._getMatrix(Ex,Le.workingColorSpace,o);const e=`mat3( ${Ex.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Lu:return[e,"LinearTransferOETF"];case Ve:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function bx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+tw(o.getShaderSource(e),h)}else return l}function nw(o,e){const i=ew(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function iw(o,e){let i;switch(e){case WM:i="Linear";break;case YM:i="Reinhard";break;case jM:i="Cineon";break;case kx:i="ACESFilmic";break;case QM:i="AgX";break;case KM:i="Neutral";break;case ZM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Eu=new W;function aw(){Le.getLuminanceCoefficients(Eu);const o=Eu.x.toFixed(4),e=Eu.y.toFixed(4),i=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function rw(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function ow(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Sl(o){return o!==""}function Tx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ax(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function qp(o){return o.replace(lw,uw)}const cw=new Map;function uw(o,e){let i=_e[e];if(i===void 0){const s=cw.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return qp(i)}const fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wx(o){return o.replace(fw,hw)}function hw(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Cx(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Hx?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Gx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ta&&(e="SHADOWMAP_TYPE_VSM"),e}function pw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case ho:case po:e="ENVMAP_TYPE_CUBE";break;case Iu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mw(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case po:e="ENVMAP_MODE_REFRACTION";break}return e}function gw(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Vx:e="ENVMAP_BLENDING_MULTIPLY";break;case XM:e="ENVMAP_BLENDING_MIX";break;case qM:e="ENVMAP_BLENDING_ADD";break}return e}function vw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function _w(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=dw(i),v=pw(i),g=mw(i),m=gw(i),x=vw(i),S=sw(i),E=rw(u),w=l.createProgram();let M,y,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),y.length>0&&(y+=`
`)):(M=[Cx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),y=[Cx(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==gs?"#define TONE_MAPPING":"",i.toneMapping!==gs?_e.tonemapping_pars_fragment:"",i.toneMapping!==gs?iw("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,nw("linearToOutputTexel",i.outputColorSpace),aw(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=qp(h),h=Tx(h,i),h=Ax(h,i),d=qp(d),d=Tx(d,i),d=Ax(d,i),h=wx(h),d=wx(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===P_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===P_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=O+M+h,C=O+y+d,H=Mx(l,l.VERTEX_SHADER,L),z=Mx(l,l.FRAGMENT_SHADER,C);l.attachShader(w,H),l.attachShader(w,z),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function P(F){if(o.debug.checkShaderErrors){const Q=l.getProgramInfoLog(w).trim(),et=l.getShaderInfoLog(H).trim(),ht=l.getShaderInfoLog(z).trim();let ut=!0,k=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,w,H,z);else{const it=bx(l,H,"vertex"),G=bx(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Q+`
`+it+`
`+G)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(et===""||ht==="")&&(k=!1);k&&(F.diagnostics={runnable:ut,programLog:Q,vertexShader:{log:et,prefix:M},fragmentShader:{log:ht,prefix:y}})}l.deleteShader(H),l.deleteShader(z),I=new Du(l,w),N=ow(l,w)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let N;this.getAttributes=function(){return N===void 0&&P(this),N};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(w,JA)),A},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=$A++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=H,this.fragmentShader=z,this}let xw=0;class yw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new Sw(e),i.set(e,s)),s}}class Sw{constructor(e){this.id=xw++,this.code=e,this.usedTimes=0}}function Mw(o,e,i,s,l,u,h){const d=new sm,p=new yw,v=new Set,g=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(N){return v.add(N),N===0?"uv":`uv${N}`}function M(N,A,F,Q,et){const ht=Q.fog,ut=et.geometry,k=N.isMeshStandardMaterial?Q.environment:null,it=(N.isMeshStandardMaterial?i:e).get(N.envMap||k),G=it&&it.mapping===Iu?it.image.height:null,gt=E[N.type];N.precision!==null&&(S=l.getMaxPrecision(N.precision),S!==N.precision&&console.warn("THREE.WebGLProgram.getParameters:",N.precision,"not supported, using",S,"instead."));const vt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,nt=vt!==void 0?vt.length:0;let wt=0;ut.morphAttributes.position!==void 0&&(wt=1),ut.morphAttributes.normal!==void 0&&(wt=2),ut.morphAttributes.color!==void 0&&(wt=3);let Qt,R,j,xt;if(gt){const Ce=Qi[gt];Qt=Ce.vertexShader,R=Ce.fragmentShader}else Qt=N.vertexShader,R=N.fragmentShader,p.update(N),j=p.getVertexShaderID(N),xt=p.getFragmentShaderID(N);const dt=o.getRenderTarget(),Lt=o.state.buffers.depth.getReversed(),Pt=et.isInstancedMesh===!0,Ft=et.isBatchedMesh===!0,Ct=!!N.map,Ot=!!N.matcap,ve=!!it,V=!!N.aoMap,je=!!N.lightMap,re=!!N.bumpMap,ie=!!N.normalMap,ot=!!N.displacementMap,Wt=!!N.emissiveMap,Rt=!!N.metalnessMap,U=!!N.roughnessMap,T=N.anisotropy>0,$=N.clearcoat>0,_t=N.dispersion>0,Mt=N.iridescence>0,pt=N.sheen>0,Tt=N.transmission>0,Dt=T&&!!N.anisotropyMap,Nt=$&&!!N.clearcoatMap,Ut=$&&!!N.clearcoatNormalMap,bt=$&&!!N.clearcoatRoughnessMap,kt=Mt&&!!N.iridescenceMap,Jt=Mt&&!!N.iridescenceThicknessMap,ae=pt&&!!N.sheenColorMap,Yt=pt&&!!N.sheenRoughnessMap,me=!!N.specularMap,he=!!N.specularColorMap,Oe=!!N.specularIntensityMap,q=Tt&&!!N.transmissionMap,Gt=Tt&&!!N.thicknessMap,mt=!!N.gradientMap,Et=!!N.alphaMap,Vt=N.alphaTest>0,Xt=!!N.alphaHash,oe=!!N.extensions;let en=gs;N.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(en=o.toneMapping);const yn={shaderID:gt,shaderType:N.type,shaderName:N.name,vertexShader:Qt,fragmentShader:R,defines:N.defines,customVertexShaderID:j,customFragmentShaderID:xt,isRawShaderMaterial:N.isRawShaderMaterial===!0,glslVersion:N.glslVersion,precision:S,batching:Ft,batchingColor:Ft&&et._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&et.instanceColor!==null,instancingMorph:Pt&&et.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:vo,alphaToCoverage:!!N.alphaToCoverage,map:Ct,matcap:Ot,envMap:ve,envMapMode:ve&&it.mapping,envMapCubeUVHeight:G,aoMap:V,lightMap:je,bumpMap:re,normalMap:ie,displacementMap:x&&ot,emissiveMap:Wt,normalMapObjectSpace:ie&&N.normalMapType===eE,normalMapTangentSpace:ie&&N.normalMapType===ey,metalnessMap:Rt,roughnessMap:U,anisotropy:T,anisotropyMap:Dt,clearcoat:$,clearcoatMap:Nt,clearcoatNormalMap:Ut,clearcoatRoughnessMap:bt,dispersion:_t,iridescence:Mt,iridescenceMap:kt,iridescenceThicknessMap:Jt,sheen:pt,sheenColorMap:ae,sheenRoughnessMap:Yt,specularMap:me,specularColorMap:he,specularIntensityMap:Oe,transmission:Tt,transmissionMap:q,thicknessMap:Gt,gradientMap:mt,opaque:N.transparent===!1&&N.blending===lo&&N.alphaToCoverage===!1,alphaMap:Et,alphaTest:Vt,alphaHash:Xt,combine:N.combine,mapUv:Ct&&w(N.map.channel),aoMapUv:V&&w(N.aoMap.channel),lightMapUv:je&&w(N.lightMap.channel),bumpMapUv:re&&w(N.bumpMap.channel),normalMapUv:ie&&w(N.normalMap.channel),displacementMapUv:ot&&w(N.displacementMap.channel),emissiveMapUv:Wt&&w(N.emissiveMap.channel),metalnessMapUv:Rt&&w(N.metalnessMap.channel),roughnessMapUv:U&&w(N.roughnessMap.channel),anisotropyMapUv:Dt&&w(N.anisotropyMap.channel),clearcoatMapUv:Nt&&w(N.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&w(N.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&w(N.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&w(N.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&w(N.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&w(N.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&w(N.sheenRoughnessMap.channel),specularMapUv:me&&w(N.specularMap.channel),specularColorMapUv:he&&w(N.specularColorMap.channel),specularIntensityMapUv:Oe&&w(N.specularIntensityMap.channel),transmissionMapUv:q&&w(N.transmissionMap.channel),thicknessMapUv:Gt&&w(N.thicknessMap.channel),alphaMapUv:Et&&w(N.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(ie||T),vertexColors:N.vertexColors,vertexAlphas:N.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!ut.attributes.uv&&(Ct||Et),fog:!!ht,useFog:N.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:N.flatShading===!0,sizeAttenuation:N.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Lt,skinning:et.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:wt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:N.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:en,decodeVideoTexture:Ct&&N.map.isVideoTexture===!0&&Le.getTransfer(N.map.colorSpace)===Ve,decodeVideoTextureEmissive:Wt&&N.emissiveMap.isVideoTexture===!0&&Le.getTransfer(N.emissiveMap.colorSpace)===Ve,premultipliedAlpha:N.premultipliedAlpha,doubleSided:N.side===Aa,flipSided:N.side===ei,useDepthPacking:N.depthPacking>=0,depthPacking:N.depthPacking||0,index0AttributeName:N.index0AttributeName,extensionClipCullDistance:oe&&N.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&N.extensions.multiDraw===!0||Ft)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:N.customProgramCacheKey()};return yn.vertexUv1s=v.has(1),yn.vertexUv2s=v.has(2),yn.vertexUv3s=v.has(3),v.clear(),yn}function y(N){const A=[];if(N.shaderID?A.push(N.shaderID):(A.push(N.customVertexShaderID),A.push(N.customFragmentShaderID)),N.defines!==void 0)for(const F in N.defines)A.push(F),A.push(N.defines[F]);return N.isRawShaderMaterial===!1&&(O(A,N),L(A,N),A.push(o.outputColorSpace)),A.push(N.customProgramCacheKey),A.join()}function O(N,A){N.push(A.precision),N.push(A.outputColorSpace),N.push(A.envMapMode),N.push(A.envMapCubeUVHeight),N.push(A.mapUv),N.push(A.alphaMapUv),N.push(A.lightMapUv),N.push(A.aoMapUv),N.push(A.bumpMapUv),N.push(A.normalMapUv),N.push(A.displacementMapUv),N.push(A.emissiveMapUv),N.push(A.metalnessMapUv),N.push(A.roughnessMapUv),N.push(A.anisotropyMapUv),N.push(A.clearcoatMapUv),N.push(A.clearcoatNormalMapUv),N.push(A.clearcoatRoughnessMapUv),N.push(A.iridescenceMapUv),N.push(A.iridescenceThicknessMapUv),N.push(A.sheenColorMapUv),N.push(A.sheenRoughnessMapUv),N.push(A.specularMapUv),N.push(A.specularColorMapUv),N.push(A.specularIntensityMapUv),N.push(A.transmissionMapUv),N.push(A.thicknessMapUv),N.push(A.combine),N.push(A.fogExp2),N.push(A.sizeAttenuation),N.push(A.morphTargetsCount),N.push(A.morphAttributeCount),N.push(A.numDirLights),N.push(A.numPointLights),N.push(A.numSpotLights),N.push(A.numSpotLightMaps),N.push(A.numHemiLights),N.push(A.numRectAreaLights),N.push(A.numDirLightShadows),N.push(A.numPointLightShadows),N.push(A.numSpotLightShadows),N.push(A.numSpotLightShadowsWithMaps),N.push(A.numLightProbes),N.push(A.shadowMapType),N.push(A.toneMapping),N.push(A.numClippingPlanes),N.push(A.numClipIntersection),N.push(A.depthPacking)}function L(N,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),N.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),N.push(d.mask)}function C(N){const A=E[N.type];let F;if(A){const Q=Qi[A];F=NE.clone(Q.uniforms)}else F=N.uniforms;return F}function H(N,A){let F;for(let Q=0,et=g.length;Q<et;Q++){const ht=g[Q];if(ht.cacheKey===A){F=ht,++F.usedTimes;break}}return F===void 0&&(F=new _w(o,A,N,u),g.push(F)),F}function z(N){if(--N.usedTimes===0){const A=g.indexOf(N);g[A]=g[g.length-1],g.pop(),N.destroy()}}function P(N){p.remove(N)}function I(){p.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:C,acquireProgram:H,releaseProgram:z,releaseShaderCache:P,programs:g,dispose:I}}function Ew(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function bw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Rx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Dx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(m,x,S,E,w,M){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:S,groupOrder:E,renderOrder:m.renderOrder,z:w,group:M},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=S,y.groupOrder=E,y.renderOrder=m.renderOrder,y.z=w,y.group=M),e++,y}function d(m,x,S,E,w,M){const y=h(m,x,S,E,w,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function p(m,x,S,E,w,M){const y=h(m,x,S,E,w,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function v(m,x){i.length>1&&i.sort(m||bw),s.length>1&&s.sort(x||Rx),l.length>1&&l.sort(x||Rx)}function g(){for(let m=e,x=o.length;m<x;m++){const S=o[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:p,finish:g,sort:v}}function Tw(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new Dx,o.set(s,[h])):l>=u.length?(h=new Dx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Aw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new W,color:new Se};break;case"SpotLight":i={position:new W,direction:new W,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new W,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new W,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new W,halfWidth:new W,halfHeight:new W};break}return o[e.id]=i,i}}}function ww(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Cw=0;function Rw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Dw(o){const e=new Aw,i=ww(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new W);const l=new W,u=new tn,h=new tn;function d(v){let g=0,m=0,x=0;for(let N=0;N<9;N++)s.probe[N].set(0,0,0);let S=0,E=0,w=0,M=0,y=0,O=0,L=0,C=0,H=0,z=0,P=0;v.sort(Rw);for(let N=0,A=v.length;N<A;N++){const F=v[N],Q=F.color,et=F.intensity,ht=F.distance,ut=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)g+=Q.r*et,m+=Q.g*et,x+=Q.b*et;else if(F.isLightProbe){for(let k=0;k<9;k++)s.probe[k].addScaledVector(F.sh.coefficients[k],et);P++}else if(F.isDirectionalLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const it=F.shadow,G=i.get(F);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,s.directionalShadow[S]=G,s.directionalShadowMap[S]=ut,s.directionalShadowMatrix[S]=F.shadow.matrix,O++}s.directional[S]=k,S++}else if(F.isSpotLight){const k=e.get(F);k.position.setFromMatrixPosition(F.matrixWorld),k.color.copy(Q).multiplyScalar(et),k.distance=ht,k.coneCos=Math.cos(F.angle),k.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),k.decay=F.decay,s.spot[w]=k;const it=F.shadow;if(F.map&&(s.spotLightMap[H]=F.map,H++,it.updateMatrices(F),F.castShadow&&z++),s.spotLightMatrix[w]=it.matrix,F.castShadow){const G=i.get(F);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,s.spotShadow[w]=G,s.spotShadowMap[w]=ut,C++}w++}else if(F.isRectAreaLight){const k=e.get(F);k.color.copy(Q).multiplyScalar(et),k.halfWidth.set(F.width*.5,0,0),k.halfHeight.set(0,F.height*.5,0),s.rectArea[M]=k,M++}else if(F.isPointLight){const k=e.get(F);if(k.color.copy(F.color).multiplyScalar(F.intensity),k.distance=F.distance,k.decay=F.decay,F.castShadow){const it=F.shadow,G=i.get(F);G.shadowIntensity=it.intensity,G.shadowBias=it.bias,G.shadowNormalBias=it.normalBias,G.shadowRadius=it.radius,G.shadowMapSize=it.mapSize,G.shadowCameraNear=it.camera.near,G.shadowCameraFar=it.camera.far,s.pointShadow[E]=G,s.pointShadowMap[E]=ut,s.pointShadowMatrix[E]=F.shadow.matrix,L++}s.point[E]=k,E++}else if(F.isHemisphereLight){const k=e.get(F);k.skyColor.copy(F.color).multiplyScalar(et),k.groundColor.copy(F.groundColor).multiplyScalar(et),s.hemi[y]=k,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=qt.LTC_FLOAT_1,s.rectAreaLTC2=qt.LTC_FLOAT_2):(s.rectAreaLTC1=qt.LTC_HALF_1,s.rectAreaLTC2=qt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=m,s.ambient[2]=x;const I=s.hash;(I.directionalLength!==S||I.pointLength!==E||I.spotLength!==w||I.rectAreaLength!==M||I.hemiLength!==y||I.numDirectionalShadows!==O||I.numPointShadows!==L||I.numSpotShadows!==C||I.numSpotMaps!==H||I.numLightProbes!==P)&&(s.directional.length=S,s.spot.length=w,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+H-z,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=P,I.directionalLength=S,I.pointLength=E,I.spotLength=w,I.rectAreaLength=M,I.hemiLength=y,I.numDirectionalShadows=O,I.numPointShadows=L,I.numSpotShadows=C,I.numSpotMaps=H,I.numLightProbes=P,s.version=Cw++)}function p(v,g){let m=0,x=0,S=0,E=0,w=0;const M=g.matrixWorldInverse;for(let y=0,O=v.length;y<O;y++){const L=v[y];if(L.isDirectionalLight){const C=s.directional[m];C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),m++}else if(L.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),h.identity(),u.copy(L.matrixWorld),u.premultiply(M),h.extractRotation(u),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const C=s.point[x];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),x++}else if(L.isHemisphereLight){const C=s.hemi[w];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(M),w++}}}return{setup:d,setupView:p,state:s}}function Nx(o){const e=new Dw(o),i=[],s=[];function l(g){v.camera=g,i.length=0,s.length=0}function u(g){i.push(g)}function h(g){s.push(g)}function d(){e.setup(i)}function p(g){e.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:v,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:h}}function Nw(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new Nx(o),e.set(l,[d])):u>=h.length?(d=new Nx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const Uw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ow(o,e,i){let s=new rm;const l=new Kt,u=new Kt,h=new Xe,d=new tb({depthPacking:tE}),p=new eb,v={},g=i.maxTextureSize,m={[vs]:ei,[ei]:vs,[Aa]:Aa},x=new _s({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:Uw,fragmentShader:Lw}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new bi;E.setAttribute("position",new $i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new ze(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hx;let y=this.type;this.render=function(z,P,I){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const N=o.getRenderTarget(),A=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(ms),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const et=y!==Ta&&this.type===Ta,ht=y===Ta&&this.type!==Ta;for(let ut=0,k=z.length;ut<k;ut++){const it=z[ut],G=it.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;l.copy(G.mapSize);const gt=G.getFrameExtents();if(l.multiply(gt),u.copy(G.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/gt.x),l.x=u.x*gt.x,G.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/gt.y),l.y=u.y*gt.y,G.mapSize.y=u.y)),G.map===null||et===!0||ht===!0){const nt=this.type!==Ta?{minFilter:zi,magFilter:zi}:{};G.map!==null&&G.map.dispose(),G.map=new ir(l.x,l.y,nt),G.map.texture.name=it.name+".shadowMap",G.camera.updateProjectionMatrix()}o.setRenderTarget(G.map),o.clear();const vt=G.getViewportCount();for(let nt=0;nt<vt;nt++){const wt=G.getViewport(nt);h.set(u.x*wt.x,u.y*wt.y,u.x*wt.z,u.y*wt.w),Q.viewport(h),G.updateMatrices(it,nt),s=G.getFrustum(),C(P,I,G.camera,it,this.type)}G.isPointLightShadow!==!0&&this.type===Ta&&O(G,I),G.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(N,A,F)};function O(z,P){const I=e.update(w);x.defines.VSM_SAMPLES!==z.blurSamples&&(x.defines.VSM_SAMPLES=z.blurSamples,S.defines.VSM_SAMPLES=z.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new ir(l.x,l.y)),x.uniforms.shadow_pass.value=z.map.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(P,null,I,x,w,null),S.uniforms.shadow_pass.value=z.mapPass.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(P,null,I,S,w,null)}function L(z,P,I,N){let A=null;const F=I.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(F!==void 0)A=F;else if(A=I.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const Q=A.uuid,et=P.uuid;let ht=v[Q];ht===void 0&&(ht={},v[Q]=ht);let ut=ht[et];ut===void 0&&(ut=A.clone(),ht[et]=ut,P.addEventListener("dispose",H)),A=ut}if(A.visible=P.visible,A.wireframe=P.wireframe,N===Ta?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:m[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,I.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Q=o.properties.get(A);Q.light=I}return A}function C(z,P,I,N,A){if(z.visible===!1)return;if(z.layers.test(P.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&A===Ta)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,z.matrixWorld);const et=e.update(z),ht=z.material;if(Array.isArray(ht)){const ut=et.groups;for(let k=0,it=ut.length;k<it;k++){const G=ut[k],gt=ht[G.materialIndex];if(gt&&gt.visible){const vt=L(z,gt,N,A);z.onBeforeShadow(o,z,P,I,et,vt,G),o.renderBufferDirect(I,null,et,vt,z,G),z.onAfterShadow(o,z,P,I,et,vt,G)}}}else if(ht.visible){const ut=L(z,ht,N,A);z.onBeforeShadow(o,z,P,I,et,ut,null),o.renderBufferDirect(I,null,et,ut,z,null),z.onAfterShadow(o,z,P,I,et,ut,null)}}const Q=z.children;for(let et=0,ht=Q.length;et<ht;et++)C(Q[et],P,I,N,A)}function H(z){z.target.removeEventListener("dispose",H);for(const I in v){const N=v[I],A=z.target.uuid;A in N&&(N[A].dispose(),delete N[A])}}}const Pw={[op]:lp,[cp]:hp,[up]:dp,[fo]:fp,[lp]:op,[hp]:cp,[dp]:up,[fp]:fo};function zw(o,e){function i(){let q=!1;const Gt=new Xe;let mt=null;const Et=new Xe(0,0,0,0);return{setMask:function(Vt){mt!==Vt&&!q&&(o.colorMask(Vt,Vt,Vt,Vt),mt=Vt)},setLocked:function(Vt){q=Vt},setClear:function(Vt,Xt,oe,en,yn){yn===!0&&(Vt*=en,Xt*=en,oe*=en),Gt.set(Vt,Xt,oe,en),Et.equals(Gt)===!1&&(o.clearColor(Vt,Xt,oe,en),Et.copy(Gt))},reset:function(){q=!1,mt=null,Et.set(-1,0,0,0)}}}function s(){let q=!1,Gt=!1,mt=null,Et=null,Vt=null;return{setReversed:function(Xt){if(Gt!==Xt){const oe=e.get("EXT_clip_control");Gt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const en=Vt;Vt=null,this.setClear(en)}Gt=Xt},getReversed:function(){return Gt},setTest:function(Xt){Xt?dt(o.DEPTH_TEST):Lt(o.DEPTH_TEST)},setMask:function(Xt){mt!==Xt&&!q&&(o.depthMask(Xt),mt=Xt)},setFunc:function(Xt){if(Gt&&(Xt=Pw[Xt]),Et!==Xt){switch(Xt){case op:o.depthFunc(o.NEVER);break;case lp:o.depthFunc(o.ALWAYS);break;case cp:o.depthFunc(o.LESS);break;case fo:o.depthFunc(o.LEQUAL);break;case up:o.depthFunc(o.EQUAL);break;case fp:o.depthFunc(o.GEQUAL);break;case hp:o.depthFunc(o.GREATER);break;case dp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Et=Xt}},setLocked:function(Xt){q=Xt},setClear:function(Xt){Vt!==Xt&&(Gt&&(Xt=1-Xt),o.clearDepth(Xt),Vt=Xt)},reset:function(){q=!1,mt=null,Et=null,Vt=null,Gt=!1}}}function l(){let q=!1,Gt=null,mt=null,Et=null,Vt=null,Xt=null,oe=null,en=null,yn=null;return{setTest:function(Ce){q||(Ce?dt(o.STENCIL_TEST):Lt(o.STENCIL_TEST))},setMask:function(Ce){Gt!==Ce&&!q&&(o.stencilMask(Ce),Gt=Ce)},setFunc:function(Ce,Je,Sn){(mt!==Ce||Et!==Je||Vt!==Sn)&&(o.stencilFunc(Ce,Je,Sn),mt=Ce,Et=Je,Vt=Sn)},setOp:function(Ce,Je,Sn){(Xt!==Ce||oe!==Je||en!==Sn)&&(o.stencilOp(Ce,Je,Sn),Xt=Ce,oe=Je,en=Sn)},setLocked:function(Ce){q=Ce},setClear:function(Ce){yn!==Ce&&(o.clearStencil(Ce),yn=Ce)},reset:function(){q=!1,Gt=null,mt=null,Et=null,Vt=null,Xt=null,oe=null,en=null,yn=null}}}const u=new i,h=new s,d=new l,p=new WeakMap,v=new WeakMap;let g={},m={},x=new WeakMap,S=[],E=null,w=!1,M=null,y=null,O=null,L=null,C=null,H=null,z=null,P=new Se(0,0,0),I=0,N=!1,A=null,F=null,Q=null,et=null,ht=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,it=0;const G=o.getParameter(o.VERSION);G.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=it>=1):G.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=it>=2);let gt=null,vt={};const nt=o.getParameter(o.SCISSOR_BOX),wt=o.getParameter(o.VIEWPORT),Qt=new Xe().fromArray(nt),R=new Xe().fromArray(wt);function j(q,Gt,mt,Et){const Vt=new Uint8Array(4),Xt=o.createTexture();o.bindTexture(q,Xt),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<mt;oe++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(Gt,0,o.RGBA,1,1,Et,0,o.RGBA,o.UNSIGNED_BYTE,Vt):o.texImage2D(Gt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Vt);return Xt}const xt={};xt[o.TEXTURE_2D]=j(o.TEXTURE_2D,o.TEXTURE_2D,1),xt[o.TEXTURE_CUBE_MAP]=j(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[o.TEXTURE_2D_ARRAY]=j(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),xt[o.TEXTURE_3D]=j(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),dt(o.DEPTH_TEST),h.setFunc(fo),re(!1),ie(R_),dt(o.CULL_FACE),V(ms);function dt(q){g[q]!==!0&&(o.enable(q),g[q]=!0)}function Lt(q){g[q]!==!1&&(o.disable(q),g[q]=!1)}function Pt(q,Gt){return m[q]!==Gt?(o.bindFramebuffer(q,Gt),m[q]=Gt,q===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=Gt),q===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=Gt),!0):!1}function Ft(q,Gt){let mt=S,Et=!1;if(q){mt=x.get(Gt),mt===void 0&&(mt=[],x.set(Gt,mt));const Vt=q.textures;if(mt.length!==Vt.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let Xt=0,oe=Vt.length;Xt<oe;Xt++)mt[Xt]=o.COLOR_ATTACHMENT0+Xt;mt.length=Vt.length,Et=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,Et=!0);Et&&o.drawBuffers(mt)}function Ct(q){return E!==q?(o.useProgram(q),E=q,!0):!1}const Ot={[Zs]:o.FUNC_ADD,[wM]:o.FUNC_SUBTRACT,[CM]:o.FUNC_REVERSE_SUBTRACT};Ot[RM]=o.MIN,Ot[DM]=o.MAX;const ve={[NM]:o.ZERO,[UM]:o.ONE,[LM]:o.SRC_COLOR,[sp]:o.SRC_ALPHA,[FM]:o.SRC_ALPHA_SATURATE,[BM]:o.DST_COLOR,[PM]:o.DST_ALPHA,[OM]:o.ONE_MINUS_SRC_COLOR,[rp]:o.ONE_MINUS_SRC_ALPHA,[IM]:o.ONE_MINUS_DST_COLOR,[zM]:o.ONE_MINUS_DST_ALPHA,[HM]:o.CONSTANT_COLOR,[GM]:o.ONE_MINUS_CONSTANT_COLOR,[VM]:o.CONSTANT_ALPHA,[kM]:o.ONE_MINUS_CONSTANT_ALPHA};function V(q,Gt,mt,Et,Vt,Xt,oe,en,yn,Ce){if(q===ms){w===!0&&(Lt(o.BLEND),w=!1);return}if(w===!1&&(dt(o.BLEND),w=!0),q!==AM){if(q!==M||Ce!==N){if((y!==Zs||C!==Zs)&&(o.blendEquation(o.FUNC_ADD),y=Zs,C=Zs),Ce)switch(q){case lo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case D_:o.blendFunc(o.ONE,o.ONE);break;case N_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case U_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case lo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case D_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case N_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case U_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}O=null,L=null,H=null,z=null,P.set(0,0,0),I=0,M=q,N=Ce}return}Vt=Vt||Gt,Xt=Xt||mt,oe=oe||Et,(Gt!==y||Vt!==C)&&(o.blendEquationSeparate(Ot[Gt],Ot[Vt]),y=Gt,C=Vt),(mt!==O||Et!==L||Xt!==H||oe!==z)&&(o.blendFuncSeparate(ve[mt],ve[Et],ve[Xt],ve[oe]),O=mt,L=Et,H=Xt,z=oe),(en.equals(P)===!1||yn!==I)&&(o.blendColor(en.r,en.g,en.b,yn),P.copy(en),I=yn),M=q,N=!1}function je(q,Gt){q.side===Aa?Lt(o.CULL_FACE):dt(o.CULL_FACE);let mt=q.side===ei;Gt&&(mt=!mt),re(mt),q.blending===lo&&q.transparent===!1?V(ms):V(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),h.setFunc(q.depthFunc),h.setTest(q.depthTest),h.setMask(q.depthWrite),u.setMask(q.colorWrite);const Et=q.stencilWrite;d.setTest(Et),Et&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Wt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Lt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(q){A!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),A=q)}function ie(q){q!==bM?(dt(o.CULL_FACE),q!==F&&(q===R_?o.cullFace(o.BACK):q===TM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Lt(o.CULL_FACE),F=q}function ot(q){q!==Q&&(k&&o.lineWidth(q),Q=q)}function Wt(q,Gt,mt){q?(dt(o.POLYGON_OFFSET_FILL),(et!==Gt||ht!==mt)&&(o.polygonOffset(Gt,mt),et=Gt,ht=mt)):Lt(o.POLYGON_OFFSET_FILL)}function Rt(q){q?dt(o.SCISSOR_TEST):Lt(o.SCISSOR_TEST)}function U(q){q===void 0&&(q=o.TEXTURE0+ut-1),gt!==q&&(o.activeTexture(q),gt=q)}function T(q,Gt,mt){mt===void 0&&(gt===null?mt=o.TEXTURE0+ut-1:mt=gt);let Et=vt[mt];Et===void 0&&(Et={type:void 0,texture:void 0},vt[mt]=Et),(Et.type!==q||Et.texture!==Gt)&&(gt!==mt&&(o.activeTexture(mt),gt=mt),o.bindTexture(q,Gt||xt[q]),Et.type=q,Et.texture=Gt)}function $(){const q=vt[gt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function _t(){try{o.compressedTexImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Mt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{o.texSubImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Tt(){try{o.texSubImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ut(){try{o.texStorage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{o.texImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Jt(){try{o.texImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(q){Qt.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),Qt.copy(q))}function Yt(q){R.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),R.copy(q))}function me(q,Gt){let mt=v.get(Gt);mt===void 0&&(mt=new WeakMap,v.set(Gt,mt));let Et=mt.get(q);Et===void 0&&(Et=o.getUniformBlockIndex(Gt,q.name),mt.set(q,Et))}function he(q,Gt){const Et=v.get(Gt).get(q);p.get(Gt)!==Et&&(o.uniformBlockBinding(Gt,Et,q.__bindingPointIndex),p.set(Gt,Et))}function Oe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},gt=null,vt={},m={},x=new WeakMap,S=[],E=null,w=!1,M=null,y=null,O=null,L=null,C=null,H=null,z=null,P=new Se(0,0,0),I=0,N=!1,A=null,F=null,Q=null,et=null,ht=null,Qt.set(0,0,o.canvas.width,o.canvas.height),R.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:dt,disable:Lt,bindFramebuffer:Pt,drawBuffers:Ft,useProgram:Ct,setBlending:V,setMaterial:je,setFlipSided:re,setCullFace:ie,setLineWidth:ot,setPolygonOffset:Wt,setScissorTest:Rt,activeTexture:U,bindTexture:T,unbindTexture:$,compressedTexImage2D:_t,compressedTexImage3D:Mt,texImage2D:kt,texImage3D:Jt,updateUBOMapping:me,uniformBlockBinding:he,texStorage2D:Ut,texStorage3D:bt,texSubImage2D:pt,texSubImage3D:Tt,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Nt,scissor:ae,viewport:Yt,reset:Oe}}function Bw(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Kt,g=new WeakMap;let m;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,T){return S?new OffscreenCanvas(U,T):Pu("canvas")}function w(U,T,$){let _t=1;const Mt=Rt(U);if((Mt.width>$||Mt.height>$)&&(_t=$/Math.max(Mt.width,Mt.height)),_t<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pt=Math.floor(_t*Mt.width),Tt=Math.floor(_t*Mt.height);m===void 0&&(m=E(pt,Tt));const Dt=T?E(pt,Tt):m;return Dt.width=pt,Dt.height=Tt,Dt.getContext("2d").drawImage(U,0,0,pt,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+pt+"x"+Tt+")."),Dt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),U;return U}function M(U){return U.generateMipmaps}function y(U){o.generateMipmap(U)}function O(U){return U.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?o.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(U,T,$,_t,Mt=!1){if(U!==null){if(o[U]!==void 0)return o[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pt=T;if(T===o.RED&&($===o.FLOAT&&(pt=o.R32F),$===o.HALF_FLOAT&&(pt=o.R16F),$===o.UNSIGNED_BYTE&&(pt=o.R8)),T===o.RED_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.R8UI),$===o.UNSIGNED_SHORT&&(pt=o.R16UI),$===o.UNSIGNED_INT&&(pt=o.R32UI),$===o.BYTE&&(pt=o.R8I),$===o.SHORT&&(pt=o.R16I),$===o.INT&&(pt=o.R32I)),T===o.RG&&($===o.FLOAT&&(pt=o.RG32F),$===o.HALF_FLOAT&&(pt=o.RG16F),$===o.UNSIGNED_BYTE&&(pt=o.RG8)),T===o.RG_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.RG8UI),$===o.UNSIGNED_SHORT&&(pt=o.RG16UI),$===o.UNSIGNED_INT&&(pt=o.RG32UI),$===o.BYTE&&(pt=o.RG8I),$===o.SHORT&&(pt=o.RG16I),$===o.INT&&(pt=o.RG32I)),T===o.RGB_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.RGB8UI),$===o.UNSIGNED_SHORT&&(pt=o.RGB16UI),$===o.UNSIGNED_INT&&(pt=o.RGB32UI),$===o.BYTE&&(pt=o.RGB8I),$===o.SHORT&&(pt=o.RGB16I),$===o.INT&&(pt=o.RGB32I)),T===o.RGBA_INTEGER&&($===o.UNSIGNED_BYTE&&(pt=o.RGBA8UI),$===o.UNSIGNED_SHORT&&(pt=o.RGBA16UI),$===o.UNSIGNED_INT&&(pt=o.RGBA32UI),$===o.BYTE&&(pt=o.RGBA8I),$===o.SHORT&&(pt=o.RGBA16I),$===o.INT&&(pt=o.RGBA32I)),T===o.RGB&&$===o.UNSIGNED_INT_5_9_9_9_REV&&(pt=o.RGB9_E5),T===o.RGBA){const Tt=Mt?Lu:Le.getTransfer(_t);$===o.FLOAT&&(pt=o.RGBA32F),$===o.HALF_FLOAT&&(pt=o.RGBA16F),$===o.UNSIGNED_BYTE&&(pt=Tt===Ve?o.SRGB8_ALPHA8:o.RGBA8),$===o.UNSIGNED_SHORT_4_4_4_4&&(pt=o.RGBA4),$===o.UNSIGNED_SHORT_5_5_5_1&&(pt=o.RGB5_A1)}return(pt===o.R16F||pt===o.R32F||pt===o.RG16F||pt===o.RG32F||pt===o.RGBA16F||pt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),pt}function C(U,T){let $;return U?T===null||T===nr||T===mo?$=o.DEPTH24_STENCIL8:T===wa?$=o.DEPTH32F_STENCIL8:T===bl&&($=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===nr||T===mo?$=o.DEPTH_COMPONENT24:T===wa?$=o.DEPTH_COMPONENT32F:T===bl&&($=o.DEPTH_COMPONENT16),$}function H(U,T){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==zi&&U.minFilter!==Ji?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function z(U){const T=U.target;T.removeEventListener("dispose",z),I(T),T.isVideoTexture&&g.delete(T)}function P(U){const T=U.target;T.removeEventListener("dispose",P),A(T)}function I(U){const T=s.get(U);if(T.__webglInit===void 0)return;const $=U.source,_t=x.get($);if(_t){const Mt=_t[T.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&N(U),Object.keys(_t).length===0&&x.delete($)}s.remove(U)}function N(U){const T=s.get(U);o.deleteTexture(T.__webglTexture);const $=U.source,_t=x.get($);delete _t[T.__cacheKey],h.memory.textures--}function A(U){const T=s.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),s.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let _t=0;_t<6;_t++){if(Array.isArray(T.__webglFramebuffer[_t]))for(let Mt=0;Mt<T.__webglFramebuffer[_t].length;Mt++)o.deleteFramebuffer(T.__webglFramebuffer[_t][Mt]);else o.deleteFramebuffer(T.__webglFramebuffer[_t]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[_t])}else{if(Array.isArray(T.__webglFramebuffer))for(let _t=0;_t<T.__webglFramebuffer.length;_t++)o.deleteFramebuffer(T.__webglFramebuffer[_t]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let _t=0;_t<T.__webglColorRenderbuffer.length;_t++)T.__webglColorRenderbuffer[_t]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[_t]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=U.textures;for(let _t=0,Mt=$.length;_t<Mt;_t++){const pt=s.get($[_t]);pt.__webglTexture&&(o.deleteTexture(pt.__webglTexture),h.memory.textures--),s.remove($[_t])}s.remove(U)}let F=0;function Q(){F=0}function et(){const U=F;return U>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+l.maxTextures),F+=1,U}function ht(U){const T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function ut(U,T){const $=s.get(U);if(U.isVideoTexture&&ot(U),U.isRenderTargetTexture===!1&&U.version>0&&$.__version!==U.version){const _t=U.image;if(_t===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R($,U,T);return}}i.bindTexture(o.TEXTURE_2D,$.__webglTexture,o.TEXTURE0+T)}function k(U,T){const $=s.get(U);if(U.version>0&&$.__version!==U.version){R($,U,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,$.__webglTexture,o.TEXTURE0+T)}function it(U,T){const $=s.get(U);if(U.version>0&&$.__version!==U.version){R($,U,T);return}i.bindTexture(o.TEXTURE_3D,$.__webglTexture,o.TEXTURE0+T)}function G(U,T){const $=s.get(U);if(U.version>0&&$.__version!==U.version){j($,U,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,$.__webglTexture,o.TEXTURE0+T)}const gt={[er]:o.REPEAT,[Ks]:o.CLAMP_TO_EDGE,[gp]:o.MIRRORED_REPEAT},vt={[zi]:o.NEAREST,[JM]:o.NEAREST_MIPMAP_NEAREST,[nu]:o.NEAREST_MIPMAP_LINEAR,[Ji]:o.LINEAR,[Sd]:o.LINEAR_MIPMAP_NEAREST,[Js]:o.LINEAR_MIPMAP_LINEAR},nt={[nE]:o.NEVER,[lE]:o.ALWAYS,[iE]:o.LESS,[ny]:o.LEQUAL,[aE]:o.EQUAL,[oE]:o.GEQUAL,[sE]:o.GREATER,[rE]:o.NOTEQUAL};function wt(U,T){if(T.type===wa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ji||T.magFilter===Sd||T.magFilter===nu||T.magFilter===Js||T.minFilter===Ji||T.minFilter===Sd||T.minFilter===nu||T.minFilter===Js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(U,o.TEXTURE_WRAP_S,gt[T.wrapS]),o.texParameteri(U,o.TEXTURE_WRAP_T,gt[T.wrapT]),(U===o.TEXTURE_3D||U===o.TEXTURE_2D_ARRAY)&&o.texParameteri(U,o.TEXTURE_WRAP_R,gt[T.wrapR]),o.texParameteri(U,o.TEXTURE_MAG_FILTER,vt[T.magFilter]),o.texParameteri(U,o.TEXTURE_MIN_FILTER,vt[T.minFilter]),T.compareFunction&&(o.texParameteri(U,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(U,o.TEXTURE_COMPARE_FUNC,nt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===zi||T.minFilter!==nu&&T.minFilter!==Js||T.type===wa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");o.texParameterf(U,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Qt(U,T){let $=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",z));const _t=T.source;let Mt=x.get(_t);Mt===void 0&&(Mt={},x.set(_t,Mt));const pt=ht(T);if(pt!==U.__cacheKey){Mt[pt]===void 0&&(Mt[pt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,$=!0),Mt[pt].usedTimes++;const Tt=Mt[U.__cacheKey];Tt!==void 0&&(Mt[U.__cacheKey].usedTimes--,Tt.usedTimes===0&&N(T)),U.__cacheKey=pt,U.__webglTexture=Mt[pt].texture}return $}function R(U,T,$){let _t=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=o.TEXTURE_3D);const Mt=Qt(U,T),pt=T.source;i.bindTexture(_t,U.__webglTexture,o.TEXTURE0+$);const Tt=s.get(pt);if(pt.version!==Tt.__version||Mt===!0){i.activeTexture(o.TEXTURE0+$);const Dt=Le.getPrimaries(Le.workingColorSpace),Nt=T.colorSpace===ds?null:Le.getPrimaries(T.colorSpace),Ut=T.colorSpace===ds||Dt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let bt=w(T.image,!1,l.maxTextureSize);bt=Wt(T,bt);const kt=u.convert(T.format,T.colorSpace),Jt=u.convert(T.type);let ae=L(T.internalFormat,kt,Jt,T.colorSpace,T.isVideoTexture);wt(_t,T);let Yt;const me=T.mipmaps,he=T.isVideoTexture!==!0,Oe=Tt.__version===void 0||Mt===!0,q=pt.dataReady,Gt=H(T,bt);if(T.isDepthTexture)ae=C(T.format===go,T.type),Oe&&(he?i.texStorage2D(o.TEXTURE_2D,1,ae,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,kt,Jt,null));else if(T.isDataTexture)if(me.length>0){he&&Oe&&i.texStorage2D(o.TEXTURE_2D,Gt,ae,me[0].width,me[0].height);for(let mt=0,Et=me.length;mt<Et;mt++)Yt=me[mt],he?q&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,Yt.width,Yt.height,kt,Jt,Yt.data):i.texImage2D(o.TEXTURE_2D,mt,ae,Yt.width,Yt.height,0,kt,Jt,Yt.data);T.generateMipmaps=!1}else he?(Oe&&i.texStorage2D(o.TEXTURE_2D,Gt,ae,bt.width,bt.height),q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,kt,Jt,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,bt.width,bt.height,0,kt,Jt,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){he&&Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,ae,me[0].width,me[0].height,bt.depth);for(let mt=0,Et=me.length;mt<Et;mt++)if(Yt=me[mt],T.format!==Pi)if(kt!==null)if(he){if(q)if(T.layerUpdates.size>0){const Vt=ox(Yt.width,Yt.height,T.format,T.type);for(const Xt of T.layerUpdates){const oe=Yt.data.subarray(Xt*Vt/Yt.data.BYTES_PER_ELEMENT,(Xt+1)*Vt/Yt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,Xt,Yt.width,Yt.height,1,kt,oe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,Yt.width,Yt.height,bt.depth,kt,Yt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,mt,ae,Yt.width,Yt.height,bt.depth,0,Yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?q&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,Yt.width,Yt.height,bt.depth,kt,Jt,Yt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,mt,ae,Yt.width,Yt.height,bt.depth,0,kt,Jt,Yt.data)}else{he&&Oe&&i.texStorage2D(o.TEXTURE_2D,Gt,ae,me[0].width,me[0].height);for(let mt=0,Et=me.length;mt<Et;mt++)Yt=me[mt],T.format!==Pi?kt!==null?he?q&&i.compressedTexSubImage2D(o.TEXTURE_2D,mt,0,0,Yt.width,Yt.height,kt,Yt.data):i.compressedTexImage2D(o.TEXTURE_2D,mt,ae,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?q&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,Yt.width,Yt.height,kt,Jt,Yt.data):i.texImage2D(o.TEXTURE_2D,mt,ae,Yt.width,Yt.height,0,kt,Jt,Yt.data)}else if(T.isDataArrayTexture)if(he){if(Oe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Gt,ae,bt.width,bt.height,bt.depth),q)if(T.layerUpdates.size>0){const mt=ox(bt.width,bt.height,T.format,T.type);for(const Et of T.layerUpdates){const Vt=bt.data.subarray(Et*mt/bt.data.BYTES_PER_ELEMENT,(Et+1)*mt/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Et,bt.width,bt.height,1,kt,Jt,Vt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,kt,Jt,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,bt.width,bt.height,bt.depth,0,kt,Jt,bt.data);else if(T.isData3DTexture)he?(Oe&&i.texStorage3D(o.TEXTURE_3D,Gt,ae,bt.width,bt.height,bt.depth),q&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,kt,Jt,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,bt.width,bt.height,bt.depth,0,kt,Jt,bt.data);else if(T.isFramebufferTexture){if(Oe)if(he)i.texStorage2D(o.TEXTURE_2D,Gt,ae,bt.width,bt.height);else{let mt=bt.width,Et=bt.height;for(let Vt=0;Vt<Gt;Vt++)i.texImage2D(o.TEXTURE_2D,Vt,ae,mt,Et,0,kt,Jt,null),mt>>=1,Et>>=1}}else if(me.length>0){if(he&&Oe){const mt=Rt(me[0]);i.texStorage2D(o.TEXTURE_2D,Gt,ae,mt.width,mt.height)}for(let mt=0,Et=me.length;mt<Et;mt++)Yt=me[mt],he?q&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,kt,Jt,Yt):i.texImage2D(o.TEXTURE_2D,mt,ae,kt,Jt,Yt);T.generateMipmaps=!1}else if(he){if(Oe){const mt=Rt(bt);i.texStorage2D(o.TEXTURE_2D,Gt,ae,mt.width,mt.height)}q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,Jt,bt)}else i.texImage2D(o.TEXTURE_2D,0,ae,kt,Jt,bt);M(T)&&y(_t),Tt.__version=pt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function j(U,T,$){if(T.image.length!==6)return;const _t=Qt(U,T),Mt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,U.__webglTexture,o.TEXTURE0+$);const pt=s.get(Mt);if(Mt.version!==pt.__version||_t===!0){i.activeTexture(o.TEXTURE0+$);const Tt=Le.getPrimaries(Le.workingColorSpace),Dt=T.colorSpace===ds?null:Le.getPrimaries(T.colorSpace),Nt=T.colorSpace===ds||Tt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,kt=[];for(let Et=0;Et<6;Et++)!Ut&&!bt?kt[Et]=w(T.image[Et],!0,l.maxCubemapSize):kt[Et]=bt?T.image[Et].image:T.image[Et],kt[Et]=Wt(T,kt[Et]);const Jt=kt[0],ae=u.convert(T.format,T.colorSpace),Yt=u.convert(T.type),me=L(T.internalFormat,ae,Yt,T.colorSpace),he=T.isVideoTexture!==!0,Oe=pt.__version===void 0||_t===!0,q=Mt.dataReady;let Gt=H(T,Jt);wt(o.TEXTURE_CUBE_MAP,T);let mt;if(Ut){he&&Oe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,me,Jt.width,Jt.height);for(let Et=0;Et<6;Et++){mt=kt[Et].mipmaps;for(let Vt=0;Vt<mt.length;Vt++){const Xt=mt[Vt];T.format!==Pi?ae!==null?he?q&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt,0,0,Xt.width,Xt.height,ae,Xt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt,me,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt,0,0,Xt.width,Xt.height,ae,Yt,Xt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt,me,Xt.width,Xt.height,0,ae,Yt,Xt.data)}}}else{if(mt=T.mipmaps,he&&Oe){mt.length>0&&Gt++;const Et=Rt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Gt,me,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(bt){he?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,kt[Et].width,kt[Et].height,ae,Yt,kt[Et].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,me,kt[Et].width,kt[Et].height,0,ae,Yt,kt[Et].data);for(let Vt=0;Vt<mt.length;Vt++){const oe=mt[Vt].image[Et].image;he?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt+1,0,0,oe.width,oe.height,ae,Yt,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt+1,me,oe.width,oe.height,0,ae,Yt,oe.data)}}else{he?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,ae,Yt,kt[Et]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,me,ae,Yt,kt[Et]);for(let Vt=0;Vt<mt.length;Vt++){const Xt=mt[Vt];he?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt+1,0,0,ae,Yt,Xt.image[Et]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Vt+1,me,ae,Yt,Xt.image[Et])}}}M(T)&&y(o.TEXTURE_CUBE_MAP),pt.__version=Mt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function xt(U,T,$,_t,Mt,pt){const Tt=u.convert($.format,$.colorSpace),Dt=u.convert($.type),Nt=L($.internalFormat,Tt,Dt,$.colorSpace),Ut=s.get(T),bt=s.get($);if(bt.__renderTarget=T,!Ut.__hasExternalTextures){const kt=Math.max(1,T.width>>pt),Jt=Math.max(1,T.height>>pt);Mt===o.TEXTURE_3D||Mt===o.TEXTURE_2D_ARRAY?i.texImage3D(Mt,pt,Nt,kt,Jt,T.depth,0,Tt,Dt,null):i.texImage2D(Mt,pt,Nt,kt,Jt,0,Tt,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,U),ie(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,_t,Mt,bt.__webglTexture,0,re(T)):(Mt===o.TEXTURE_2D||Mt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,_t,Mt,bt.__webglTexture,pt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(U,T,$){if(o.bindRenderbuffer(o.RENDERBUFFER,U),T.depthBuffer){const _t=T.depthTexture,Mt=_t&&_t.isDepthTexture?_t.type:null,pt=C(T.stencilBuffer,Mt),Tt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=re(T);ie(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,pt,T.width,T.height):$?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,pt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,pt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Tt,o.RENDERBUFFER,U)}else{const _t=T.textures;for(let Mt=0;Mt<_t.length;Mt++){const pt=_t[Mt],Tt=u.convert(pt.format,pt.colorSpace),Dt=u.convert(pt.type),Nt=L(pt.internalFormat,Tt,Dt,pt.colorSpace),Ut=re(T);$&&ie(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ut,Nt,T.width,T.height):ie(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ut,Nt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Nt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Lt(U,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const _t=s.get(T.depthTexture);_t.__renderTarget=T,(!_t.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ut(T.depthTexture,0);const Mt=_t.__webglTexture,pt=re(T);if(T.depthTexture.format===co)ie(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Mt,0);else if(T.depthTexture.format===go)ie(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0,pt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function Pt(U){const T=s.get(U),$=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){const _t=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){const Mt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",Mt)};_t.addEventListener("dispose",Mt),T.__depthDisposeCallback=Mt}T.__boundDepthTexture=_t}if(U.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");Lt(T.__webglFramebuffer,U)}else if($){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=o.createRenderbuffer(),dt(T.__webglDepthbuffer[_t],U,!1);else{const Mt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,pt=T.__webglDepthbuffer[_t];o.bindRenderbuffer(o.RENDERBUFFER,pt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Mt,o.RENDERBUFFER,pt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),dt(T.__webglDepthbuffer,U,!1);else{const _t=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Mt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,Mt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ft(U,T,$){const _t=s.get(U);T!==void 0&&xt(_t.__webglFramebuffer,U,U.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),$!==void 0&&Pt(U)}function Ct(U){const T=U.texture,$=s.get(U),_t=s.get(T);U.addEventListener("dispose",P);const Mt=U.textures,pt=U.isWebGLCubeRenderTarget===!0,Tt=Mt.length>1;if(Tt||(_t.__webglTexture===void 0&&(_t.__webglTexture=o.createTexture()),_t.__version=T.version,h.memory.textures++),pt){$.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[Dt]=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)$.__webglFramebuffer[Dt][Nt]=o.createFramebuffer()}else $.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)$.__webglFramebuffer[Dt]=o.createFramebuffer()}else $.__webglFramebuffer=o.createFramebuffer();if(Tt)for(let Dt=0,Nt=Mt.length;Dt<Nt;Dt++){const Ut=s.get(Mt[Dt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=o.createTexture(),h.memory.textures++)}if(U.samples>0&&ie(U)===!1){$.__webglMultisampledFramebuffer=o.createFramebuffer(),$.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let Dt=0;Dt<Mt.length;Dt++){const Nt=Mt[Dt];$.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,$.__webglColorRenderbuffer[Dt]);const Ut=u.convert(Nt.format,Nt.colorSpace),bt=u.convert(Nt.type),kt=L(Nt.internalFormat,Ut,bt,Nt.colorSpace,U.isXRRenderTarget===!0),Jt=re(U);o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,kt,U.width,U.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,$.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),U.depthBuffer&&($.__webglDepthRenderbuffer=o.createRenderbuffer(),dt($.__webglDepthRenderbuffer,U,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(pt){i.bindTexture(o.TEXTURE_CUBE_MAP,_t.__webglTexture),wt(o.TEXTURE_CUBE_MAP,T);for(let Dt=0;Dt<6;Dt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)xt($.__webglFramebuffer[Dt][Nt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Nt);else xt($.__webglFramebuffer[Dt],U,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(T)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Tt){for(let Dt=0,Nt=Mt.length;Dt<Nt;Dt++){const Ut=Mt[Dt],bt=s.get(Ut);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),wt(o.TEXTURE_2D,Ut),xt($.__webglFramebuffer,U,Ut,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,0),M(Ut)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Dt=U.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,_t.__webglTexture),wt(Dt,T),T.mipmaps&&T.mipmaps.length>0)for(let Nt=0;Nt<T.mipmaps.length;Nt++)xt($.__webglFramebuffer[Nt],U,T,o.COLOR_ATTACHMENT0,Dt,Nt);else xt($.__webglFramebuffer,U,T,o.COLOR_ATTACHMENT0,Dt,0);M(T)&&y(Dt),i.unbindTexture()}U.depthBuffer&&Pt(U)}function Ot(U){const T=U.textures;for(let $=0,_t=T.length;$<_t;$++){const Mt=T[$];if(M(Mt)){const pt=O(U),Tt=s.get(Mt).__webglTexture;i.bindTexture(pt,Tt),y(pt),i.unbindTexture()}}}const ve=[],V=[];function je(U){if(U.samples>0){if(ie(U)===!1){const T=U.textures,$=U.width,_t=U.height;let Mt=o.COLOR_BUFFER_BIT;const pt=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Tt=s.get(U),Dt=T.length>1;if(Dt)for(let Nt=0;Nt<T.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(Mt|=o.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(Mt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Tt.__webglColorRenderbuffer[Nt]);const Ut=s.get(T[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Ut,0)}o.blitFramebuffer(0,0,$,_t,0,0,$,_t,Mt,o.NEAREST),p===!0&&(ve.length=0,V.length=0,ve.push(o.COLOR_ATTACHMENT0+Nt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ve.push(pt),V.push(pt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ve))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let Nt=0;Nt<T.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Tt.__webglColorRenderbuffer[Nt]);const Ut=s.get(T[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Tt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,Ut,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&p){const T=U.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function re(U){return Math.min(l.maxSamples,U.samples)}function ie(U){const T=s.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ot(U){const T=h.render.frame;g.get(U)!==T&&(g.set(U,T),U.update())}function Wt(U,T){const $=U.colorSpace,_t=U.format,Mt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||$!==vo&&$!==ds&&(Le.getTransfer($)===Ve?(_t!==Pi||Mt!==Da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Rt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(v.width=U.naturalWidth||U.width,v.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(v.width=U.displayWidth,v.height=U.displayHeight):(v.width=U.width,v.height=U.height),v}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.setTexture2D=ut,this.setTexture2DArray=k,this.setTexture3D=it,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Ot,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ie}function Iw(o,e){function i(s,l=ds){let u;const h=Le.getTransfer(l);if(s===Da)return o.UNSIGNED_BYTE;if(s===$p)return o.UNSIGNED_SHORT_4_4_4_4;if(s===tm)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Yx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===qx)return o.BYTE;if(s===Wx)return o.SHORT;if(s===bl)return o.UNSIGNED_SHORT;if(s===Jp)return o.INT;if(s===nr)return o.UNSIGNED_INT;if(s===wa)return o.FLOAT;if(s===wl)return o.HALF_FLOAT;if(s===jx)return o.ALPHA;if(s===Zx)return o.RGB;if(s===Pi)return o.RGBA;if(s===Qx)return o.LUMINANCE;if(s===Kx)return o.LUMINANCE_ALPHA;if(s===co)return o.DEPTH_COMPONENT;if(s===go)return o.DEPTH_STENCIL;if(s===Jx)return o.RED;if(s===em)return o.RED_INTEGER;if(s===$x)return o.RG;if(s===nm)return o.RG_INTEGER;if(s===im)return o.RGBA_INTEGER;if(s===Tu||s===Au||s===wu||s===Cu)if(h===Ve)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Tu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Au)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===wu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Cu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Tu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Au)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===wu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Cu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===vp||s===_p||s===xp||s===yp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===vp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===_p)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===xp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===yp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Sp||s===Mp||s===Ep)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Sp||s===Mp)return h===Ve?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Ep)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===bp||s===Tp||s===Ap||s===wp||s===Cp||s===Rp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp||s===zp||s===Bp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===bp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Tp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Ap)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===wp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Cp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Rp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Dp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Np)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Up)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Lp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Op)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Pp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===zp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Bp)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ru||s===Ip||s===Fp)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Ru)return h===Ve?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ip)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Fp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===ty||s===Hp||s===Gp||s===Vp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Ru)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Hp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Gp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Vp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===mo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const Fw={type:"move"};class ep{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ki,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ki,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ki,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){h=!0;for(const w of e.hand.values()){const M=i.getJointPose(w,s),y=this._getHandJoint(v,w);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const g=v.joints["index-finger-tip"],m=v.joints["thumb-tip"],x=g.position.distanceTo(m.position),S=.02,E=.005;v.inputState.pinching&&x>S+E?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&x<=S-E&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Fw)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),v!==null&&(v.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ki;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Hw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gw=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Vw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new jn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new _s({vertexShader:Hw,fragmentShader:Gw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ze(new $s(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class kw extends xo{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,v=null,g=null,m=null,x=null,S=null,E=null;const w=new Vw,M=i.getContextAttributes();let y=null,O=null;const L=[],C=[],H=new Kt;let z=null;const P=new hi;P.viewport=new Xe;const I=new hi;I.viewport=new Xe;const N=[P,I],A=new lb;let F=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let j=L[R];return j===void 0&&(j=new ep,L[R]=j),j.getTargetRaySpace()},this.getControllerGrip=function(R){let j=L[R];return j===void 0&&(j=new ep,L[R]=j),j.getGripSpace()},this.getHand=function(R){let j=L[R];return j===void 0&&(j=new ep,L[R]=j),j.getHandSpace()};function et(R){const j=C.indexOf(R.inputSource);if(j===-1)return;const xt=L[j];xt!==void 0&&(xt.update(R.inputSource,R.frame,v||h),xt.dispatchEvent({type:R.type,data:R.inputSource}))}function ht(){l.removeEventListener("select",et),l.removeEventListener("selectstart",et),l.removeEventListener("selectend",et),l.removeEventListener("squeeze",et),l.removeEventListener("squeezestart",et),l.removeEventListener("squeezeend",et),l.removeEventListener("end",ht),l.removeEventListener("inputsourceschange",ut);for(let R=0;R<L.length;R++){const j=C[R];j!==null&&(C[R]=null,L[R].disconnect(j))}F=null,Q=null,w.reset(),e.setRenderTarget(y),S=null,x=null,m=null,l=null,O=null,Qt.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(H.width,H.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){u=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){d=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||h},this.setReferenceSpace=function(R){v=R},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(R){if(l=R,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",et),l.addEventListener("selectstart",et),l.addEventListener("selectend",et),l.addEventListener("squeeze",et),l.addEventListener("squeezestart",et),l.addEventListener("squeezeend",et),l.addEventListener("end",ht),l.addEventListener("inputsourceschange",ut),M.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(H),l.enabledFeatures!==void 0&&l.enabledFeatures.includes("layers")){let xt=null,dt=null,Lt=null;M.depth&&(Lt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,xt=M.stencil?go:co,dt=M.stencil?mo:nr);const Pt={colorFormat:i.RGBA8,depthFormat:Lt,scaleFactor:u};m=new XRWebGLBinding(l,i),x=m.createProjectionLayer(Pt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),O=new ir(x.textureWidth,x.textureHeight,{format:Pi,type:Da,depthTexture:new dy(x.textureWidth,x.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,xt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),O=new ir(S.framebufferWidth,S.framebufferHeight,{format:Pi,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}O.isXRRenderTarget=!0,this.setFoveation(p),v=null,h=await l.requestReferenceSpace(d),Qt.setContext(l),Qt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ut(R){for(let j=0;j<R.removed.length;j++){const xt=R.removed[j],dt=C.indexOf(xt);dt>=0&&(C[dt]=null,L[dt].disconnect(xt))}for(let j=0;j<R.added.length;j++){const xt=R.added[j];let dt=C.indexOf(xt);if(dt===-1){for(let Pt=0;Pt<L.length;Pt++)if(Pt>=C.length){C.push(xt),dt=Pt;break}else if(C[Pt]===null){C[Pt]=xt,dt=Pt;break}if(dt===-1)break}const Lt=L[dt];Lt&&Lt.connect(xt)}}const k=new W,it=new W;function G(R,j,xt){k.setFromMatrixPosition(j.matrixWorld),it.setFromMatrixPosition(xt.matrixWorld);const dt=k.distanceTo(it),Lt=j.projectionMatrix.elements,Pt=xt.projectionMatrix.elements,Ft=Lt[14]/(Lt[10]-1),Ct=Lt[14]/(Lt[10]+1),Ot=(Lt[9]+1)/Lt[5],ve=(Lt[9]-1)/Lt[5],V=(Lt[8]-1)/Lt[0],je=(Pt[8]+1)/Pt[0],re=Ft*V,ie=Ft*je,ot=dt/(-V+je),Wt=ot*-V;if(j.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(Wt),R.translateZ(ot),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),Lt[10]===-1)R.projectionMatrix.copy(j.projectionMatrix),R.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const Rt=Ft+ot,U=Ct+ot,T=re-Wt,$=ie+(dt-Wt),_t=Ot*Ct/U*Rt,Mt=ve*Ct/U*Rt;R.projectionMatrix.makePerspective(T,$,_t,Mt,Rt,U),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function gt(R,j){j===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(j.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(l===null)return;let j=R.near,xt=R.far;w.texture!==null&&(w.depthNear>0&&(j=w.depthNear),w.depthFar>0&&(xt=w.depthFar)),A.near=I.near=P.near=j,A.far=I.far=P.far=xt,(F!==A.near||Q!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),F=A.near,Q=A.far),P.layers.mask=R.layers.mask|2,I.layers.mask=R.layers.mask|4,A.layers.mask=P.layers.mask|I.layers.mask;const dt=R.parent,Lt=A.cameras;gt(A,dt);for(let Pt=0;Pt<Lt.length;Pt++)gt(Lt[Pt],dt);Lt.length===2?G(A,P,I):A.projectionMatrix.copy(P.projectionMatrix),vt(R,A,dt)};function vt(R,j,xt){xt===null?R.matrix.copy(j.matrixWorld):(R.matrix.copy(xt.matrixWorld),R.matrix.invert(),R.matrix.multiply(j.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(j.projectionMatrix),R.projectionMatrixInverse.copy(j.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=kp*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(R){p=R,x!==null&&(x.fixedFoveation=R),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=R)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(A)};let nt=null;function wt(R,j){if(g=j.getViewerPose(v||h),E=j,g!==null){const xt=g.views;S!==null&&(e.setRenderTargetFramebuffer(O,S.framebuffer),e.setRenderTarget(O));let dt=!1;xt.length!==A.cameras.length&&(A.cameras.length=0,dt=!0);for(let Pt=0;Pt<xt.length;Pt++){const Ft=xt[Pt];let Ct=null;if(S!==null)Ct=S.getViewport(Ft);else{const ve=m.getViewSubImage(x,Ft);Ct=ve.viewport,Pt===0&&(e.setRenderTargetTextures(O,ve.colorTexture,x.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(O))}let Ot=N[Pt];Ot===void 0&&(Ot=new hi,Ot.layers.enable(Pt),Ot.viewport=new Xe,N[Pt]=Ot),Ot.matrix.fromArray(Ft.transform.matrix),Ot.matrix.decompose(Ot.position,Ot.quaternion,Ot.scale),Ot.projectionMatrix.fromArray(Ft.projectionMatrix),Ot.projectionMatrixInverse.copy(Ot.projectionMatrix).invert(),Ot.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),Pt===0&&(A.matrix.copy(Ot.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),dt===!0&&A.cameras.push(Ot)}const Lt=l.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const Pt=m.getDepthInformation(xt[0]);Pt&&Pt.isValid&&Pt.texture&&w.init(e,Pt,l.renderState)}}for(let xt=0;xt<L.length;xt++){const dt=C[xt],Lt=L[xt];dt!==null&&Lt!==void 0&&Lt.update(dt,j,v||h)}nt&&nt(R,j),j.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:j}),E=null}const Qt=new yy;Qt.setAnimationLoop(wt),this.setAnimationLoop=function(R){nt=R},this.dispose=function(){}}}const Ys=new ta,Xw=new tn;function qw(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,uy(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,O,L,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(M,y):y.isMeshToonMaterial?(u(M,y),m(M,y)):y.isMeshPhongMaterial?(u(M,y),g(M,y)):y.isMeshStandardMaterial?(u(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,C)):y.isMeshMatcapMaterial?(u(M,y),E(M,y)):y.isMeshDepthMaterial?u(M,y):y.isMeshDistanceMaterial?(u(M,y),w(M,y)):y.isMeshNormalMaterial?u(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?p(M,y,O,L):y.isSpriteMaterial?v(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ei&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ei&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const O=e.get(y),L=O.envMap,C=O.envMapRotation;L&&(M.envMap.value=L,Ys.copy(C),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),M.envMapRotation.value.setFromMatrix4(Xw.makeRotationFromEuler(Ys)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,O,L){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*O,M.scale.value=L*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function m(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,O){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=O.texture,M.transmissionSamplerSize.value.set(O.width,O.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function w(M,y){const O=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(O.matrixWorld),M.nearDistance.value=O.shadow.camera.near,M.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Ww(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(O,L){const C=L.program;s.uniformBlockBinding(O,C)}function v(O,L){let C=l[O.id];C===void 0&&(E(O),C=g(O),l[O.id]=C,O.addEventListener("dispose",M));const H=L.program;s.updateUBOMapping(O,H);const z=e.render.frame;u[O.id]!==z&&(x(O),u[O.id]=z)}function g(O){const L=m();O.__bindingPointIndex=L;const C=o.createBuffer(),H=O.__size,z=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,H,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,C),C}function m(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const L=l[O.id],C=O.uniforms,H=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let z=0,P=C.length;z<P;z++){const I=Array.isArray(C[z])?C[z]:[C[z]];for(let N=0,A=I.length;N<A;N++){const F=I[N];if(S(F,z,N,H)===!0){const Q=F.__offset,et=Array.isArray(F.value)?F.value:[F.value];let ht=0;for(let ut=0;ut<et.length;ut++){const k=et[ut],it=w(k);typeof k=="number"||typeof k=="boolean"?(F.__data[0]=k,o.bufferSubData(o.UNIFORM_BUFFER,Q+ht,F.__data)):k.isMatrix3?(F.__data[0]=k.elements[0],F.__data[1]=k.elements[1],F.__data[2]=k.elements[2],F.__data[3]=0,F.__data[4]=k.elements[3],F.__data[5]=k.elements[4],F.__data[6]=k.elements[5],F.__data[7]=0,F.__data[8]=k.elements[6],F.__data[9]=k.elements[7],F.__data[10]=k.elements[8],F.__data[11]=0):(k.toArray(F.__data,ht),ht+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Q,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(O,L,C,H){const z=O.value,P=L+"_"+C;if(H[P]===void 0)return typeof z=="number"||typeof z=="boolean"?H[P]=z:H[P]=z.clone(),!0;{const I=H[P];if(typeof z=="number"||typeof z=="boolean"){if(I!==z)return H[P]=z,!0}else if(I.equals(z)===!1)return I.copy(z),!0}return!1}function E(O){const L=O.uniforms;let C=0;const H=16;for(let P=0,I=L.length;P<I;P++){const N=Array.isArray(L[P])?L[P]:[L[P]];for(let A=0,F=N.length;A<F;A++){const Q=N[A],et=Array.isArray(Q.value)?Q.value:[Q.value];for(let ht=0,ut=et.length;ht<ut;ht++){const k=et[ht],it=w(k),G=C%H,gt=G%it.boundary,vt=G+gt;C+=gt,vt!==0&&H-vt<it.storage&&(C+=H-vt),Q.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=C,C+=it.storage}}}const z=C%H;return z>0&&(C+=H-z),O.__size=C,O.__cache={},this}function w(O){const L={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(L.boundary=4,L.storage=4):O.isVector2?(L.boundary=8,L.storage=8):O.isVector3||O.isColor?(L.boundary=16,L.storage=12):O.isVector4?(L.boundary=16,L.storage=16):O.isMatrix3?(L.boundary=48,L.storage=48):O.isMatrix4?(L.boundary=64,L.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),L}function M(O){const L=O.target;L.removeEventListener("dispose",M);const C=h.indexOf(L.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function y(){for(const O in l)o.deleteBuffer(l[O]);h=[],l={},u={}}return{bind:p,update:v,dispose:y}}class Yw{constructor(e={}){const{canvas:i=uE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,y=null;const O=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=gs,this.toneMappingExposure=1;const C=this;let H=!1,z=0,P=0,I=null,N=-1,A=null;const F=new Xe,Q=new Xe;let et=null;const ht=new Se(0);let ut=0,k=i.width,it=i.height,G=1,gt=null,vt=null;const nt=new Xe(0,0,k,it),wt=new Xe(0,0,k,it);let Qt=!1;const R=new rm;let j=!1,xt=!1;this.transmissionResolutionScale=1;const dt=new tn,Lt=new tn,Pt=new W,Ft=new Xe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ot=!1;function ve(){return I===null?G:1}let V=s;function je(D,tt){return i.getContext(D,tt)}try{const D={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Kp}`),i.addEventListener("webglcontextlost",Et,!1),i.addEventListener("webglcontextrestored",Vt,!1),i.addEventListener("webglcontextcreationerror",Xt,!1),V===null){const tt="webgl2";if(V=je(tt,D),V===null)throw je(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let re,ie,ot,Wt,Rt,U,T,$,_t,Mt,pt,Tt,Dt,Nt,Ut,bt,kt,Jt,ae,Yt,me,he,Oe,q;function Gt(){re=new nA(V),re.init(),he=new Iw(V,re),ie=new Q2(V,re,e,he),ot=new zw(V,re),ie.reverseDepthBuffer&&x&&ot.buffers.depth.setReversed(!0),Wt=new sA(V),Rt=new Ew,U=new Bw(V,re,ot,Rt,ie,he,Wt),T=new J2(C),$=new eA(C),_t=new hb(V),Oe=new j2(V,_t),Mt=new iA(V,_t,Wt,Oe),pt=new oA(V,Mt,_t,Wt),ae=new rA(V,ie,U),bt=new K2(Rt),Tt=new Mw(C,T,$,re,ie,Oe,bt),Dt=new qw(C,Rt),Nt=new Tw,Ut=new Nw(re),Jt=new Y2(C,T,$,ot,pt,S,p),kt=new Ow(C,pt,ie),q=new Ww(V,Wt,ie,ot),Yt=new Z2(V,re,Wt),me=new aA(V,re,Wt),Wt.programs=Tt.programs,C.capabilities=ie,C.extensions=re,C.properties=Rt,C.renderLists=Nt,C.shadowMap=kt,C.state=ot,C.info=Wt}Gt();const mt=new kw(C,V);this.xr=mt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const D=re.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=re.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(D){D!==void 0&&(G=D,this.setSize(k,it,!1))},this.getSize=function(D){return D.set(k,it)},this.setSize=function(D,tt,ct=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=D,it=tt,i.width=Math.floor(D*G),i.height=Math.floor(tt*G),ct===!0&&(i.style.width=D+"px",i.style.height=tt+"px"),this.setViewport(0,0,D,tt)},this.getDrawingBufferSize=function(D){return D.set(k*G,it*G).floor()},this.setDrawingBufferSize=function(D,tt,ct){k=D,it=tt,G=ct,i.width=Math.floor(D*ct),i.height=Math.floor(tt*ct),this.setViewport(0,0,D,tt)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(nt)},this.setViewport=function(D,tt,ct,ft){D.isVector4?nt.set(D.x,D.y,D.z,D.w):nt.set(D,tt,ct,ft),ot.viewport(F.copy(nt).multiplyScalar(G).round())},this.getScissor=function(D){return D.copy(wt)},this.setScissor=function(D,tt,ct,ft){D.isVector4?wt.set(D.x,D.y,D.z,D.w):wt.set(D,tt,ct,ft),ot.scissor(Q.copy(wt).multiplyScalar(G).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(D){ot.setScissorTest(Qt=D)},this.setOpaqueSort=function(D){gt=D},this.setTransparentSort=function(D){vt=D},this.getClearColor=function(D){return D.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(D=!0,tt=!0,ct=!0){let ft=0;if(D){let at=!1;if(I!==null){const At=I.texture.format;at=At===im||At===nm||At===em}if(at){const At=I.texture.type,Bt=At===Da||At===nr||At===bl||At===mo||At===$p||At===tm,zt=Jt.getClearColor(),Ht=Jt.getClearAlpha(),le=zt.r,ue=zt.g,se=zt.b;Bt?(E[0]=le,E[1]=ue,E[2]=se,E[3]=Ht,V.clearBufferuiv(V.COLOR,0,E)):(w[0]=le,w[1]=ue,w[2]=se,w[3]=Ht,V.clearBufferiv(V.COLOR,0,w))}else ft|=V.COLOR_BUFFER_BIT}tt&&(ft|=V.DEPTH_BUFFER_BIT),ct&&(ft|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Et,!1),i.removeEventListener("webglcontextrestored",Vt,!1),i.removeEventListener("webglcontextcreationerror",Xt,!1),Jt.dispose(),Nt.dispose(),Ut.dispose(),Rt.dispose(),T.dispose(),$.dispose(),pt.dispose(),Oe.dispose(),q.dispose(),Tt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",In),mt.removeEventListener("sessionend",Ul),na.stop()};function Et(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Vt(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const D=Wt.autoReset,tt=kt.enabled,ct=kt.autoUpdate,ft=kt.needsUpdate,at=kt.type;Gt(),Wt.autoReset=D,kt.enabled=tt,kt.autoUpdate=ct,kt.needsUpdate=ft,kt.type=at}function Xt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function oe(D){const tt=D.target;tt.removeEventListener("dispose",oe),en(tt)}function en(D){yn(D),Rt.remove(D)}function yn(D){const tt=Rt.get(D).programs;tt!==void 0&&(tt.forEach(function(ct){Tt.releaseProgram(ct)}),D.isShaderMaterial&&Tt.releaseShaderCache(D))}this.renderBufferDirect=function(D,tt,ct,ft,at,At){tt===null&&(tt=Ct);const Bt=at.isMesh&&at.matrixWorld.determinant()<0,zt=Vu(D,tt,ct,ft,at);ot.setMaterial(ft,Bt);let Ht=ct.index,le=1;if(ft.wireframe===!0){if(Ht=Mt.getWireframeAttribute(ct),Ht===void 0)return;le=2}const ue=ct.drawRange,se=ct.attributes.position;let Re=ue.start*le,Ne=(ue.start+ue.count)*le;At!==null&&(Re=Math.max(Re,At.start*le),Ne=Math.min(Ne,(At.start+At.count)*le)),Ht!==null?(Re=Math.max(Re,0),Ne=Math.min(Ne,Ht.count)):se!=null&&(Re=Math.max(Re,0),Ne=Math.min(Ne,se.count));const Ze=Ne-Re;if(Ze<0||Ze===1/0)return;Oe.setup(at,ft,zt,ct,Ht);let qe,Me=Yt;if(Ht!==null&&(qe=_t.get(Ht),Me=me,Me.setIndex(qe)),at.isMesh)ft.wireframe===!0?(ot.setLineWidth(ft.wireframeLinewidth*ve()),Me.setMode(V.LINES)):Me.setMode(V.TRIANGLES);else if(at.isLine){let ee=ft.linewidth;ee===void 0&&(ee=1),ot.setLineWidth(ee*ve()),at.isLineSegments?Me.setMode(V.LINES):at.isLineLoop?Me.setMode(V.LINE_LOOP):Me.setMode(V.LINE_STRIP)}else at.isPoints?Me.setMode(V.POINTS):at.isSprite&&Me.setMode(V.TRIANGLES);if(at.isBatchedMesh)if(at._multiDrawInstances!==null)Me.renderMultiDrawInstances(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount,at._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Me.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{const ee=at._multiDrawStarts,nn=at._multiDrawCounts,Te=at._multiDrawCount,Mn=Ht?_t.get(Ht).bytesPerElement:1,$e=Rt.get(ft).currentProgram.getUniforms();for(let Fn=0;Fn<Te;Fn++)$e.setValue(V,"_gl_DrawID",Fn),Me.render(ee[Fn]/Mn,nn[Fn])}else if(at.isInstancedMesh)Me.renderInstances(Re,Ze,at.count);else if(ct.isInstancedBufferGeometry){const ee=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,nn=Math.min(ct.instanceCount,ee);Me.renderInstances(Re,Ze,nn)}else Me.render(Re,Ze)};function Ce(D,tt,ct){D.transparent===!0&&D.side===Aa&&D.forceSinglePass===!1?(D.side=ei,D.needsUpdate=!0,aa(D,tt,ct),D.side=vs,D.needsUpdate=!0,aa(D,tt,ct),D.side=Aa):aa(D,tt,ct)}this.compile=function(D,tt,ct=null){ct===null&&(ct=D),y=Ut.get(ct),y.init(tt),L.push(y),ct.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(y.pushLight(at),at.castShadow&&y.pushShadow(at))}),D!==ct&&D.traverseVisible(function(at){at.isLight&&at.layers.test(tt.layers)&&(y.pushLight(at),at.castShadow&&y.pushShadow(at))}),y.setupLights();const ft=new Set;return D.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;const At=at.material;if(At)if(Array.isArray(At))for(let Bt=0;Bt<At.length;Bt++){const zt=At[Bt];Ce(zt,ct,at),ft.add(zt)}else Ce(At,ct,at),ft.add(At)}),L.pop(),y=null,ft},this.compileAsync=function(D,tt,ct=null){const ft=this.compile(D,tt,ct);return new Promise(at=>{function At(){if(ft.forEach(function(Bt){Rt.get(Bt).currentProgram.isReady()&&ft.delete(Bt)}),ft.size===0){at(D);return}setTimeout(At,10)}re.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Je=null;function Sn(D){Je&&Je(D)}function In(){na.stop()}function Ul(){na.start()}const na=new yy;na.setAnimationLoop(Sn),typeof self<"u"&&na.setContext(self),this.setAnimationLoop=function(D){Je=D,mt.setAnimationLoop(D),D===null?na.stop():na.start()},mt.addEventListener("sessionstart",In),mt.addEventListener("sessionend",Ul),this.render=function(D,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(tt),tt=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,tt,I),y=Ut.get(D,L.length),y.init(tt),L.push(y),Lt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),R.setFromProjectionMatrix(Lt),xt=this.localClippingEnabled,j=bt.init(this.clippingPlanes,xt),M=Nt.get(D,O.length),M.init(),O.push(M),mt.enabled===!0&&mt.isPresenting===!0){const At=C.xr.getDepthSensingMesh();At!==null&&So(At,tt,-1/0,C.sortObjects)}So(D,tt,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(gt,vt),Ot=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Ot&&Jt.addToRenderList(M,D),this.info.render.frame++,j===!0&&bt.beginShadows();const ct=y.state.shadowsArray;kt.render(ct,D,tt),j===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=M.opaque,at=M.transmissive;if(y.setupLights(),tt.isArrayCamera){const At=tt.cameras;if(at.length>0)for(let Bt=0,zt=At.length;Bt<zt;Bt++){const Ht=At[Bt];ys(ft,at,D,Ht)}Ot&&Jt.render(D);for(let Bt=0,zt=At.length;Bt<zt;Bt++){const Ht=At[Bt];xs(M,D,Ht,Ht.viewport)}}else at.length>0&&ys(ft,at,D,tt),Ot&&Jt.render(D),xs(M,D,tt);I!==null&&P===0&&(U.updateMultisampleRenderTarget(I),U.updateRenderTargetMipmap(I)),D.isScene===!0&&D.onAfterRender(C,D,tt),Oe.resetDefaultState(),N=-1,A=null,L.pop(),L.length>0?(y=L[L.length-1],j===!0&&bt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,O.pop(),O.length>0?M=O[O.length-1]:M=null};function So(D,tt,ct,ft){if(D.visible===!1)return;if(D.layers.test(tt.layers)){if(D.isGroup)ct=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(tt);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||R.intersectsSprite(D)){ft&&Ft.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Lt);const Bt=pt.update(D),zt=D.material;zt.visible&&M.push(D,Bt,zt,ct,Ft.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||R.intersectsObject(D))){const Bt=pt.update(D),zt=D.material;if(ft&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Ft.copy(D.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Ft.copy(Bt.boundingSphere.center)),Ft.applyMatrix4(D.matrixWorld).applyMatrix4(Lt)),Array.isArray(zt)){const Ht=Bt.groups;for(let le=0,ue=Ht.length;le<ue;le++){const se=Ht[le],Re=zt[se.materialIndex];Re&&Re.visible&&M.push(D,Bt,Re,ct,Ft.z,se)}}else zt.visible&&M.push(D,Bt,zt,ct,Ft.z,null)}}const At=D.children;for(let Bt=0,zt=At.length;Bt<zt;Bt++)So(At[Bt],tt,ct,ft)}function xs(D,tt,ct,ft){const at=D.opaque,At=D.transmissive,Bt=D.transparent;y.setupLightsView(ct),j===!0&&bt.setGlobalState(C.clippingPlanes,ct),ft&&ot.viewport(F.copy(ft)),at.length>0&&ia(at,tt,ct),At.length>0&&ia(At,tt,ct),Bt.length>0&&ia(Bt,tt,ct),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ys(D,tt,ct,ft){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ft.id]===void 0&&(y.state.transmissionRenderTarget[ft.id]=new ir(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?wl:Da,minFilter:Js,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const At=y.state.transmissionRenderTarget[ft.id],Bt=ft.viewport||F;At.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);const zt=C.getRenderTarget();C.setRenderTarget(At),C.getClearColor(ht),ut=C.getClearAlpha(),ut<1&&C.setClearColor(16777215,.5),C.clear(),Ot&&Jt.render(ct);const Ht=C.toneMapping;C.toneMapping=gs;const le=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),y.setupLightsView(ft),j===!0&&bt.setGlobalState(C.clippingPlanes,ft),ia(D,ct,ft),U.updateMultisampleRenderTarget(At),U.updateRenderTargetMipmap(At),re.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let se=0,Re=tt.length;se<Re;se++){const Ne=tt[se],Ze=Ne.object,qe=Ne.geometry,Me=Ne.material,ee=Ne.group;if(Me.side===Aa&&Ze.layers.test(ft.layers)){const nn=Me.side;Me.side=ei,Me.needsUpdate=!0,Bi(Ze,ct,ft,qe,Me,ee),Me.side=nn,Me.needsUpdate=!0,ue=!0}}ue===!0&&(U.updateMultisampleRenderTarget(At),U.updateRenderTargetMipmap(At))}C.setRenderTarget(zt),C.setClearColor(ht,ut),le!==void 0&&(ft.viewport=le),C.toneMapping=Ht}function ia(D,tt,ct){const ft=tt.isScene===!0?tt.overrideMaterial:null;for(let at=0,At=D.length;at<At;at++){const Bt=D[at],zt=Bt.object,Ht=Bt.geometry,le=ft===null?Bt.material:ft,ue=Bt.group;zt.layers.test(ct.layers)&&Bi(zt,tt,ct,Ht,le,ue)}}function Bi(D,tt,ct,ft,at,At){D.onBeforeRender(C,tt,ct,ft,at,At),D.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),at.onBeforeRender(C,tt,ct,ft,D,At),at.transparent===!0&&at.side===Aa&&at.forceSinglePass===!1?(at.side=ei,at.needsUpdate=!0,C.renderBufferDirect(ct,tt,ft,at,D,At),at.side=vs,at.needsUpdate=!0,C.renderBufferDirect(ct,tt,ft,at,D,At),at.side=Aa):C.renderBufferDirect(ct,tt,ft,at,D,At),D.onAfterRender(C,tt,ct,ft,at,At)}function aa(D,tt,ct){tt.isScene!==!0&&(tt=Ct);const ft=Rt.get(D),at=y.state.lights,At=y.state.shadowsArray,Bt=at.state.version,zt=Tt.getParameters(D,at.state,At,tt,ct),Ht=Tt.getProgramCacheKey(zt);let le=ft.programs;ft.environment=D.isMeshStandardMaterial?tt.environment:null,ft.fog=tt.fog,ft.envMap=(D.isMeshStandardMaterial?$:T).get(D.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&D.envMap===null?tt.environmentRotation:D.envMapRotation,le===void 0&&(D.addEventListener("dispose",oe),le=new Map,ft.programs=le);let ue=le.get(Ht);if(ue!==void 0){if(ft.currentProgram===ue&&ft.lightsStateVersion===Bt)return Mo(D,zt),ue}else zt.uniforms=Tt.getUniforms(D),D.onBeforeCompile(zt,C),ue=Tt.acquireProgram(zt,Ht),le.set(Ht,ue),ft.uniforms=zt.uniforms;const se=ft.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(se.clippingPlanes=bt.uniform),Mo(D,zt),ft.needsLights=Eo(D),ft.lightsStateVersion=Bt,ft.needsLights&&(se.ambientLightColor.value=at.state.ambient,se.lightProbe.value=at.state.probe,se.directionalLights.value=at.state.directional,se.directionalLightShadows.value=at.state.directionalShadow,se.spotLights.value=at.state.spot,se.spotLightShadows.value=at.state.spotShadow,se.rectAreaLights.value=at.state.rectArea,se.ltc_1.value=at.state.rectAreaLTC1,se.ltc_2.value=at.state.rectAreaLTC2,se.pointLights.value=at.state.point,se.pointLightShadows.value=at.state.pointShadow,se.hemisphereLights.value=at.state.hemi,se.directionalShadowMap.value=at.state.directionalShadowMap,se.directionalShadowMatrix.value=at.state.directionalShadowMatrix,se.spotShadowMap.value=at.state.spotShadowMap,se.spotLightMatrix.value=at.state.spotLightMatrix,se.spotLightMap.value=at.state.spotLightMap,se.pointShadowMap.value=at.state.pointShadowMap,se.pointShadowMatrix.value=at.state.pointShadowMatrix),ft.currentProgram=ue,ft.uniformsList=null,ue}function Na(D){if(D.uniformsList===null){const tt=D.currentProgram.getUniforms();D.uniformsList=Du.seqWithValue(tt.seq,D.uniforms)}return D.uniformsList}function Mo(D,tt){const ct=Rt.get(D);ct.outputColorSpace=tt.outputColorSpace,ct.batching=tt.batching,ct.batchingColor=tt.batchingColor,ct.instancing=tt.instancing,ct.instancingColor=tt.instancingColor,ct.instancingMorph=tt.instancingMorph,ct.skinning=tt.skinning,ct.morphTargets=tt.morphTargets,ct.morphNormals=tt.morphNormals,ct.morphColors=tt.morphColors,ct.morphTargetsCount=tt.morphTargetsCount,ct.numClippingPlanes=tt.numClippingPlanes,ct.numIntersection=tt.numClipIntersection,ct.vertexAlphas=tt.vertexAlphas,ct.vertexTangents=tt.vertexTangents,ct.toneMapping=tt.toneMapping}function Vu(D,tt,ct,ft,at){tt.isScene!==!0&&(tt=Ct),U.resetTextureUnits();const At=tt.fog,Bt=ft.isMeshStandardMaterial?tt.environment:null,zt=I===null?C.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:vo,Ht=(ft.isMeshStandardMaterial?$:T).get(ft.envMap||Bt),le=ft.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ue=!!ct.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),se=!!ct.morphAttributes.position,Re=!!ct.morphAttributes.normal,Ne=!!ct.morphAttributes.color;let Ze=gs;ft.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ze=C.toneMapping);const qe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Me=qe!==void 0?qe.length:0,ee=Rt.get(ft),nn=y.state.lights;if(j===!0&&(xt===!0||D!==A)){const wn=D===A&&ft.id===N;bt.setState(ft,D,wn)}let Te=!1;ft.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==nn.state.version||ee.outputColorSpace!==zt||at.isBatchedMesh&&ee.batching===!1||!at.isBatchedMesh&&ee.batching===!0||at.isBatchedMesh&&ee.batchingColor===!0&&at.colorTexture===null||at.isBatchedMesh&&ee.batchingColor===!1&&at.colorTexture!==null||at.isInstancedMesh&&ee.instancing===!1||!at.isInstancedMesh&&ee.instancing===!0||at.isSkinnedMesh&&ee.skinning===!1||!at.isSkinnedMesh&&ee.skinning===!0||at.isInstancedMesh&&ee.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ee.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ee.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ee.instancingMorph===!1&&at.morphTexture!==null||ee.envMap!==Ht||ft.fog===!0&&ee.fog!==At||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==bt.numPlanes||ee.numIntersection!==bt.numIntersection)||ee.vertexAlphas!==le||ee.vertexTangents!==ue||ee.morphTargets!==se||ee.morphNormals!==Re||ee.morphColors!==Ne||ee.toneMapping!==Ze||ee.morphTargetsCount!==Me)&&(Te=!0):(Te=!0,ee.__version=ft.version);let Mn=ee.currentProgram;Te===!0&&(Mn=aa(ft,tt,at));let $e=!1,Fn=!1,Ua=!1;const We=Mn.getUniforms(),un=ee.uniforms;if(ot.useProgram(Mn.program)&&($e=!0,Fn=!0,Ua=!0),ft.id!==N&&(N=ft.id,Fn=!0),$e||A!==D){ot.buffers.depth.getReversed()?(dt.copy(D.projectionMatrix),hE(dt),dE(dt),We.setValue(V,"projectionMatrix",dt)):We.setValue(V,"projectionMatrix",D.projectionMatrix),We.setValue(V,"viewMatrix",D.matrixWorldInverse);const Cn=We.map.cameraPosition;Cn!==void 0&&Cn.setValue(V,Pt.setFromMatrixPosition(D.matrixWorld)),ie.logarithmicDepthBuffer&&We.setValue(V,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&We.setValue(V,"isOrthographic",D.isOrthographicCamera===!0),A!==D&&(A=D,Fn=!0,Ua=!0)}if(at.isSkinnedMesh){We.setOptional(V,at,"bindMatrix"),We.setOptional(V,at,"bindMatrixInverse");const wn=at.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),We.setValue(V,"boneTexture",wn.boneTexture,U))}at.isBatchedMesh&&(We.setOptional(V,at,"batchingTexture"),We.setValue(V,"batchingTexture",at._matricesTexture,U),We.setOptional(V,at,"batchingIdTexture"),We.setValue(V,"batchingIdTexture",at._indirectTexture,U),We.setOptional(V,at,"batchingColorTexture"),at._colorsTexture!==null&&We.setValue(V,"batchingColorTexture",at._colorsTexture,U));const gn=ct.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ae.update(at,ct,Mn),(Fn||ee.receiveShadow!==at.receiveShadow)&&(ee.receiveShadow=at.receiveShadow,We.setValue(V,"receiveShadow",at.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(un.envMap.value=Ht,un.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&tt.environment!==null&&(un.envMapIntensity.value=tt.environmentIntensity),Fn&&(We.setValue(V,"toneMappingExposure",C.toneMappingExposure),ee.needsLights&&Ll(un,Ua),At&&ft.fog===!0&&Dt.refreshFogUniforms(un,At),Dt.refreshMaterialUniforms(un,ft,G,it,y.state.transmissionRenderTarget[D.id]),Du.upload(V,Na(ee),un,U)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Du.upload(V,Na(ee),un,U),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&We.setValue(V,"center",at.center),We.setValue(V,"modelViewMatrix",at.modelViewMatrix),We.setValue(V,"normalMatrix",at.normalMatrix),We.setValue(V,"modelMatrix",at.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const wn=ft.uniformsGroups;for(let Cn=0,sr=wn.length;Cn<sr;Cn++){const sa=wn[Cn];q.update(sa,Mn),q.bind(sa,Mn)}}return Mn}function Ll(D,tt){D.ambientLightColor.needsUpdate=tt,D.lightProbe.needsUpdate=tt,D.directionalLights.needsUpdate=tt,D.directionalLightShadows.needsUpdate=tt,D.pointLights.needsUpdate=tt,D.pointLightShadows.needsUpdate=tt,D.spotLights.needsUpdate=tt,D.spotLightShadows.needsUpdate=tt,D.rectAreaLights.needsUpdate=tt,D.hemisphereLights.needsUpdate=tt}function Eo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(D,tt,ct){Rt.get(D.texture).__webglTexture=tt,Rt.get(D.depthTexture).__webglTexture=ct;const ft=Rt.get(D);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ct===void 0,ft.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,tt){const ct=Rt.get(D);ct.__webglFramebuffer=tt,ct.__useDefaultFramebuffer=tt===void 0};const Ss=V.createFramebuffer();this.setRenderTarget=function(D,tt=0,ct=0){I=D,z=tt,P=ct;let ft=!0,at=null,At=!1,Bt=!1;if(D){const Ht=Rt.get(D);if(Ht.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(V.FRAMEBUFFER,null),ft=!1;else if(Ht.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(Ht.__hasExternalTextures)U.rebindTextures(D,Rt.get(D.texture).__webglTexture,Rt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const se=D.depthTexture;if(Ht.__boundDepthTexture!==se){if(se!==null&&Rt.has(se)&&(D.width!==se.image.width||D.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}const le=D.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Bt=!0);const ue=Rt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ue[tt])?at=ue[tt][ct]:at=ue[tt],At=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?at=Rt.get(D).__webglMultisampledFramebuffer:Array.isArray(ue)?at=ue[ct]:at=ue,F.copy(D.viewport),Q.copy(D.scissor),et=D.scissorTest}else F.copy(nt).multiplyScalar(G).floor(),Q.copy(wt).multiplyScalar(G).floor(),et=Qt;if(ct!==0&&(at=Ss),ot.bindFramebuffer(V.FRAMEBUFFER,at)&&ft&&ot.drawBuffers(D,at),ot.viewport(F),ot.scissor(Q),ot.setScissorTest(et),At){const Ht=Rt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Ht.__webglTexture,ct)}else if(Bt){const Ht=Rt.get(D.texture),le=tt;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ht.__webglTexture,ct,le)}else if(D!==null&&ct!==0){const Ht=Rt.get(D.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ht.__webglTexture,ct)}N=-1},this.readRenderTargetPixels=function(D,tt,ct,ft,at,At,Bt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Rt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt){ot.bindFramebuffer(V.FRAMEBUFFER,zt);try{const Ht=D.texture,le=Ht.format,ue=Ht.type;if(!ie.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=D.width-ft&&ct>=0&&ct<=D.height-at&&V.readPixels(tt,ct,ft,at,he.convert(le),he.convert(ue),At)}finally{const Ht=I!==null?Rt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(V.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(D,tt,ct,ft,at,At,Bt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Rt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Bt!==void 0&&(zt=zt[Bt]),zt){const Ht=D.texture,le=Ht.format,ue=Ht.type;if(!ie.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(tt>=0&&tt<=D.width-ft&&ct>=0&&ct<=D.height-at){ot.bindFramebuffer(V.FRAMEBUFFER,zt);const se=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,se),V.bufferData(V.PIXEL_PACK_BUFFER,At.byteLength,V.STREAM_READ),V.readPixels(tt,ct,ft,at,he.convert(le),he.convert(ue),0);const Re=I!==null?Rt.get(I).__webglFramebuffer:null;ot.bindFramebuffer(V.FRAMEBUFFER,Re);const Ne=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await fE(V,Ne,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,se),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,At),V.deleteBuffer(se),V.deleteSync(Ne),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,tt=null,ct=0){D.isTexture!==!0&&(so("WebGLRenderer: copyFramebufferToTexture function signature has changed."),tt=arguments[0]||null,D=arguments[1]);const ft=Math.pow(2,-ct),at=Math.floor(D.image.width*ft),At=Math.floor(D.image.height*ft),Bt=tt!==null?tt.x:0,zt=tt!==null?tt.y:0;U.setTexture2D(D,0),V.copyTexSubImage2D(V.TEXTURE_2D,ct,0,0,Bt,zt,at,At),ot.unbindTexture()};const ku=V.createFramebuffer(),Ol=V.createFramebuffer();this.copyTextureToTexture=function(D,tt,ct=null,ft=null,at=0,At=null){D.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,D=arguments[1],tt=arguments[2],At=arguments[3]||0,ct=null),At===null&&(at!==0?(so("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=at,at=0):At=0);let Bt,zt,Ht,le,ue,se,Re,Ne,Ze;const qe=D.isCompressedTexture?D.mipmaps[At]:D.image;if(ct!==null)Bt=ct.max.x-ct.min.x,zt=ct.max.y-ct.min.y,Ht=ct.isBox3?ct.max.z-ct.min.z:1,le=ct.min.x,ue=ct.min.y,se=ct.isBox3?ct.min.z:0;else{const gn=Math.pow(2,-at);Bt=Math.floor(qe.width*gn),zt=Math.floor(qe.height*gn),D.isDataArrayTexture?Ht=qe.depth:D.isData3DTexture?Ht=Math.floor(qe.depth*gn):Ht=1,le=0,ue=0,se=0}ft!==null?(Re=ft.x,Ne=ft.y,Ze=ft.z):(Re=0,Ne=0,Ze=0);const Me=he.convert(tt.format),ee=he.convert(tt.type);let nn;tt.isData3DTexture?(U.setTexture3D(tt,0),nn=V.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(U.setTexture2DArray(tt,0),nn=V.TEXTURE_2D_ARRAY):(U.setTexture2D(tt,0),nn=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,tt.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,tt.unpackAlignment);const Te=V.getParameter(V.UNPACK_ROW_LENGTH),Mn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),$e=V.getParameter(V.UNPACK_SKIP_PIXELS),Fn=V.getParameter(V.UNPACK_SKIP_ROWS),Ua=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,qe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,qe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,le),V.pixelStorei(V.UNPACK_SKIP_ROWS,ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,se);const We=D.isDataArrayTexture||D.isData3DTexture,un=tt.isDataArrayTexture||tt.isData3DTexture;if(D.isDepthTexture){const gn=Rt.get(D),wn=Rt.get(tt),Cn=Rt.get(gn.__renderTarget),sr=Rt.get(wn.__renderTarget);ot.bindFramebuffer(V.READ_FRAMEBUFFER,Cn.__webglFramebuffer),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,sr.__webglFramebuffer);for(let sa=0;sa<Ht;sa++)We&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.get(D).__webglTexture,at,se+sa),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rt.get(tt).__webglTexture,At,Ze+sa)),V.blitFramebuffer(le,ue,Bt,zt,Re,Ne,Bt,zt,V.DEPTH_BUFFER_BIT,V.NEAREST);ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(at!==0||D.isRenderTargetTexture||Rt.has(D)){const gn=Rt.get(D),wn=Rt.get(tt);ot.bindFramebuffer(V.READ_FRAMEBUFFER,ku),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ol);for(let Cn=0;Cn<Ht;Cn++)We?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gn.__webglTexture,at,se+Cn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gn.__webglTexture,at),un?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,wn.__webglTexture,At,Ze+Cn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,wn.__webglTexture,At),at!==0?V.blitFramebuffer(le,ue,Bt,zt,Re,Ne,Bt,zt,V.COLOR_BUFFER_BIT,V.NEAREST):un?V.copyTexSubImage3D(nn,At,Re,Ne,Ze+Cn,le,ue,Bt,zt):V.copyTexSubImage2D(nn,At,Re,Ne,le,ue,Bt,zt);ot.bindFramebuffer(V.READ_FRAMEBUFFER,null),ot.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else un?D.isDataTexture||D.isData3DTexture?V.texSubImage3D(nn,At,Re,Ne,Ze,Bt,zt,Ht,Me,ee,qe.data):tt.isCompressedArrayTexture?V.compressedTexSubImage3D(nn,At,Re,Ne,Ze,Bt,zt,Ht,Me,qe.data):V.texSubImage3D(nn,At,Re,Ne,Ze,Bt,zt,Ht,Me,ee,qe):D.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,At,Re,Ne,Bt,zt,Me,ee,qe.data):D.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,At,Re,Ne,qe.width,qe.height,Me,qe.data):V.texSubImage2D(V.TEXTURE_2D,At,Re,Ne,Bt,zt,Me,ee,qe);V.pixelStorei(V.UNPACK_ROW_LENGTH,Te),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,$e),V.pixelStorei(V.UNPACK_SKIP_ROWS,Fn),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ua),At===0&&tt.generateMipmaps&&V.generateMipmap(nn),ot.unbindTexture()},this.copyTextureToTexture3D=function(D,tt,ct=null,ft=null,at=0){return D.isTexture!==!0&&(so("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ft=arguments[1]||null,D=arguments[2],tt=arguments[3],at=arguments[4]||0),so('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,tt,ct,ft,at)},this.initRenderTarget=function(D){Rt.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),ot.unbindTexture()},this.resetState=function(){z=0,P=0,I=null,ot.reset(),Oe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const jw=[{id:"bot-atlas",name:"Atlas",role:"Chief Operations Lead",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#3b82f6",deskPosition:[-2.8,0,-5.8],currentTask:"Monitoring multi-agent pipeline health"},{id:"bot-nova",name:"Nova",role:"Systems Architect",department:"Engineering Wing",roomId:"dept-engineering",defaultStatus:"active",color:"#10b981",deskPosition:[10.4,0,-7.2],currentTask:"Running automated TypeScript & build checks"},{id:"bot-sage",name:"Sage",role:"Knowledge & Research Analyst",department:"Research & Ops Wing",roomId:"dept-research",defaultStatus:"idle",color:"#8b5cf6",deskPosition:[10.4,0,4.8],currentTask:"Standing by for research briefs"},{id:"bot-spark",name:"Spark",role:"Automation Runner",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#f59e0b",deskPosition:[2.8,0,-5.8],currentTask:"Dispatching scheduled background jobs"}],Al={roster:jw},Ux={active:"#34d399",idle:"#fbbf24",paused:"#f97316",offline:"#64748b"};function Zw(){const i=document.createElement("canvas");i.width=1024,i.height=512;const s=i.getContext("2d"),l=new Tl(i);l.colorSpace=Pn;const u=document.createElement("canvas");u.width=1024,u.height=512;const h=u.getContext("2d"),d=new Tl(u);d.colorSpace=Pn;const p=(g,m,x)=>{g.fillStyle="#070d18",g.fillRect(0,0,1024,512),g.strokeStyle=x,g.lineWidth=6,g.strokeRect(12,12,1e3,488),g.fillStyle=x,g.font="bold 36px system-ui, sans-serif",g.fillText(m,36,62),g.strokeStyle="rgba(148, 163, 184, 0.28)",g.lineWidth=2,g.beginPath(),g.moveTo(32,84),g.lineTo(992,84),g.stroke()};return{leftTex:l,rightTex:d,update:(g,m)=>{const x=Al.roster,S=g.filter(E=>E.status==="active").length;p(s,`LIVE FLEET STATUS   •   ${S} / ${x.length} ACTIVE`,"#38bdf8"),x.forEach((E,w)=>{const M=g.find(C=>C.id===E.id),y=(M==null?void 0:M.status)??E.defaultStatus,O=(M==null?void 0:M.currentTask)??E.currentTask,L=128+w*92;s.fillStyle="rgba(30, 41, 59, 0.65)",s.fillRect(32,L-32,960,76),s.fillStyle=Ux[y]||"#94a3b8",s.beginPath(),s.arc(62,L+6,11,0,Math.PI*2),s.fill(),s.fillStyle="#f8fafc",s.font="bold 28px system-ui, sans-serif",s.fillText(E.name,90,L+2),s.fillStyle="#94a3b8",s.font="20px system-ui, sans-serif",s.fillText(`${E.role} • ${E.department}`,90,L+30),s.fillStyle=Ux[y]||"#94a3b8",s.font="bold 22px ui-monospace, monospace",s.fillText(y.toUpperCase(),380,L+4),s.fillStyle="#e2e8f0",s.font="22px ui-monospace, monospace",s.fillText(O,515,L+6,464)}),l.needsUpdate=!0,p(h,"COMMAND OPS FEED   •   LIVE TELEMETRY","#60a5fa"),m.length?m.slice(0,4).forEach((E,w)=>{const M=x.find(C=>C.id===E.botId),y=M?M.name:E.botId,O=new Date(E.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),L=128+w*92;h.fillStyle="rgba(30, 41, 59, 0.55)",h.fillRect(32,L-32,960,76),h.fillStyle="#38bdf8",h.font="bold 24px ui-monospace, monospace",h.fillText(O,52,L+4),h.fillStyle="#f8fafc",h.font="bold 26px system-ui, sans-serif",h.fillText(`${y}  →  ${E.action.toUpperCase()}`,185,L+4),E.note&&(h.fillStyle="#cbd5e1",h.font="20px ui-monospace, monospace",h.fillText(E.note,185,L+32,794))}):(h.fillStyle="#94a3b8",h.font="26px ui-monospace, monospace",h.fillText("No recent dispatches yet.",40,150),h.fillText("Click any bot or open Ops Roster to",40,200),h.fillText("ping, pause, resume, or assign a task.",40,244)),d.needsUpdate=!0},dispose:()=>{l.dispose(),d.dispose()}}}const Qw={position:[0,0,9.2],yaw:0},Kw=[{id:"lobby",name:"Front Lobby",wing:"Central",description:"Glass reception, welcome desk, and courtyard view.",center:[0,0,7.5],bounds:{minX:-5.5,maxX:5.5,minZ:4,maxZ:11.5},accentColor:"#38bdf8",decorSlots:["reception-desk","planter-east","planter-west","seasonal-tree"]},{id:"command-center",name:"Command Center",wing:"North Core",description:"Live operations floor with wall monitors ready for Phase 2 telemetry.",center:[0,0,-5.5],bounds:{minX:-6.5,maxX:6.5,minZ:-11.5,maxZ:-1},accentColor:"#60a5fa",decorSlots:["monitor-wall-main","ops-console-left","ops-console-right"]},{id:"owner-office",name:"Owner's Executive Office",wing:"West Wing",description:"Private corner suite with executive desk, credenza, and courtyard windows.",center:[-10.5,0,-5.5],bounds:{minX:-15.5,maxX:-7,minZ:-11.5,maxZ:.5},accentColor:"#f59e0b",decorSlots:["exec-desk","bookshelf-north","lounge-chair"]},{id:"dept-engineering",name:"Engineering Wing",wing:"East Wing North",description:"Dual-workstation pod for build, QA, and deployment bots.",center:[11,0,-6.5],bounds:{minX:7,maxX:15.5,minZ:-11.5,maxZ:-1.5},accentColor:"#34d399",decorSlots:["pod-desk-1","pod-desk-2","whiteboard-east"]},{id:"dept-research",name:"Research & Ops Wing",wing:"East Wing South",description:"Analysis & knowledge workstations overlooking the south lawn.",center:[11,0,5.5],bounds:{minX:7,maxX:15.5,minZ:1,maxZ:11.5},accentColor:"#a78bfa",decorSlots:["pod-desk-3","pod-desk-4","plant-corner"]},{id:"break-room",name:"Break Room & Lounge",wing:"West Wing South",description:"Warm wood cafe counter, espresso bar, sofa lounge, and Phase 4 hangout spot.",center:[-10.5,0,6.2],bounds:{minX:-15.5,maxX:-7,minZ:1.5,maxZ:11.5},accentColor:"#fb7185",decorSlots:["espresso-counter","cafe-table","lounge-sofa","coffee-table"]},{id:"mezzanine",name:"2nd-Floor Mezzanine",wing:"Warehouse Overlook",description:"Elevated steel overlook above the East Warehouse expansion bay.",center:[22,4.2,-6.5],bounds:{minX:16.5,maxX:27.5,minZ:-11.5,maxZ:-2},accentColor:"#f59e0b",decorSlots:["safety-railing","overlook-bench"]}],Nu={spawn:Qw,rooms:Kw},Bu=Nu.rooms;function Wp(o){return Bu.find(e=>e.id===o)}function np(o,e){return Bu.find(i=>o>=i.bounds.minX&&o<=i.bounds.maxX&&e>=i.bounds.minZ&&e<=i.bounds.maxZ)}function Lx(o,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.fillStyle=o,s.fillRect(0,0,256,256),s.strokeStyle=e,s.globalAlpha=.24;for(let u=0;u<42;u++){s.lineWidth=1+u%3,s.beginPath();const h=u/42*256;s.moveTo(0,h),s.bezierCurveTo(85,h+Math.sin(u)*6,170,h-Math.cos(u)*6,256,h),s.stroke()}const l=new Tl(i);return l.wrapS=er,l.wrapT=er,l.colorSpace=Pn,l}function Jw(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#e7e2d8",e.fillRect(0,0,256,256),e.strokeStyle="#d1cabd",e.lineWidth=3,e.strokeRect(0,0,128,128),e.strokeRect(128,0,128,128),e.strokeRect(0,128,128,128),e.strokeRect(128,128,128,128);const i=new Tl(o);return i.wrapS=er,i.wrapT=er,i.repeat.set(12,10),i.colorSpace=Pn,i}function $w(o){const e=Lx("#6b442a","#3d2210"),i=Lx("#b88b5a","#8c6239"),s=Jw(),l=new ke({map:e,roughness:.48,metalness:.05}),u=new ke({map:i,roughness:.56,metalness:.04}),h=new ke({color:"#94a3b8",roughness:o?.45:.26,metalness:.82}),d=new ke({color:"#f2eee6",roughness:.92,metalness:.01}),p=new ke({color:"#d8d2c7",roughness:.9,metalness:.01}),v=new ke({color:"#64748b",roughness:.9,metalness:.05}),g=new ke({map:s,roughness:o?.72:.42,metalness:.05}),m=new ke({color:"#475569",roughness:.94,metalness:0}),x=new ke({color:"#1e293b",roughness:.92,metalness:.02}),S=new ke({color:"#9a4a24",roughness:.92,metalness:0}),E=new ke({color:"#d97706",roughness:.88,metalness:0}),w=new $E({color:"#e0f2fe",transparent:!0,opacity:.22,roughness:.06,metalness:.1}),M=new ke({color:"#1e293b",roughness:.42,metalness:.55}),y=new ke({color:"#334155",roughness:.5,metalness:.7}),O=new ke({color:"#d4a359",roughness:.3,metalness:.8});return{walnutWood:l,oakWood:u,brushedMetal:h,drywall:d,drywallAccent:p,warehouseConcrete:v,floorTile:g,carpetLobby:m,carpetOps:x,fabricSofa:S,pillowAccent:E,windowGlass:w,darkFrame:M,steelBeam:y,brassAccent:O,dispose:()=>{e.dispose(),i.dispose(),s.dispose(),l.dispose(),u.dispose(),h.dispose(),d.dispose(),p.dispose(),v.dispose(),g.dispose(),m.dispose(),x.dispose(),S.dispose(),E.dispose(),w.dispose(),M.dispose(),y.dispose(),O.dispose()}}}const tC={material:"walnut-wood",position:[-11.5,0,-6.2]},eC={guestChairColor:"#9a3412"},nC={rugColor:"#7c2d12",rugSize:[4.2,3]},ps={desk:tC,seating:eC,decor:nC},iC={displayName:"Dad Bot",primaryColor:"#2563eb",accentColor:"#f59e0b",visorColor:"#38bdf8"},aC=[{id:"family-slot-1",displayName:"Co-Pilot Bot",role:"Family Guest Slot",enabled:!1,primaryColor:"#ec4899",homeRoomId:"break-room"},{id:"family-slot-2",displayName:"Junior Builder Bot",role:"Family Guest Slot",enabled:!1,primaryColor:"#22c55e",homeRoomId:"lobby"}],Uu={ownerAvatar:iC,familyBots:aC};function sC(o){const e=document.createElement("canvas");e.width=256,e.height=192;const i=e.getContext("2d");i.fillStyle=o[0],i.fillRect(0,0,256,192),i.fillStyle=o[1],i.beginPath(),i.arc(88,92,54,0,Math.PI*2),i.fill(),i.fillStyle=o[2],i.fillRect(130,42,84,112),i.fillStyle=o[3],i.beginPath(),i.moveTo(28,168),i.lineTo(148,86),i.lineTo(228,168),i.closePath(),i.fill();const s=new Tl(e);return s.colorSpace=Pn,s}function jt(o,e,i,s,l,u,h,d,p=!0,v=!0){const g=new ze(new ar(e,i,s),d);return g.position.set(l,u,h),g.castShadow=p,g.receiveShadow=v,o.add(g),g}function yl(o,e,i,s,l,u,h=1){const d=new ze(new Zi(.22*h,.16*h,.36*h,12),l);d.position.set(e,i+.18*h,s),d.castShadow=!0,o.add(d);const p=new ze(new Fu(.32*h,1),u);p.position.set(e,i+.56*h,s),p.castShadow=!0,o.add(p)}function ip(o,e,i,s){const l=new Ki;l.name=o;const u=new ke({color:e,roughness:.35,metalness:.25}),h=new ke({color:"#e2e8f0",roughness:.3,metalness:.2}),d=new ke({color:i,emissive:i,emissiveIntensity:.7,roughness:.2}),p=new ke({color:s,roughness:.4,metalness:.5}),v=new ze(new um(.28,.52,8,16),u);v.position.y=.78,v.castShadow=!0,l.add(v);const g=new ze(new tr(.24,16,16),h);g.position.y=1.44,g.castShadow=!0,l.add(g);const m=new ze(new ar(.32,.11,.12),d);m.position.set(0,1.45,-.18),l.add(m);const x=new ze(new Zi(.015,.015,.18,8),p);x.position.set(0,1.73,0),l.add(x);const S=new ze(new tr(.04,8,8),d);return S.position.set(0,1.83,0),l.add(S),l.userData.bodyMat=u,l.userData.visorMat=d,l}function fs(o,e,i){o.userData.interactable=e,i.push(o)}function rC(o,e){const i=new Ki,s=$w(o),l=[],u=[],h=new Map,d=[],p=[],v=[],g=8.5,m=4.2,x=.28,S=(ot,Wt,Rt,U,T,$,_t=s.drywall)=>{const Mt=jt(i,ot,Wt,Rt,U,T,$,_t);return jt(i,ot+.02,.12,Rt+.02,U,.06,$,s.darkFrame,!1,!0),l.push({minX:U-ot/2,maxX:U+ot/2,minZ:$-Rt/2,maxZ:$+Rt/2}),Mt},E=new ke({color:e.courtyardGround,roughness:.95}),w=new ze(new fm(56,48),E);w.rotation.x=-Math.PI/2,w.position.y=-.02,w.receiveShadow=!0,i.add(w),jt(i,4.4,.04,14,0,0,18.5,s.floorTile,!1,!0),jt(i,32,.14,24,0,-.06,0,s.floorTile,!1,!0),jt(i,12,.14,24,22,-.06,0,s.warehouseConcrete,!1,!0);const M=new ke({color:"#eab308",roughness:.7});v.push(M),jt(i,.16,.015,22,16.4,.015,0,M,!1,!0),jt(i,1.4,.9,1.4,24.5,.45,-7.5,s.oakWood),jt(i,1.4,.9,1.4,24.5,.45,-5.6,s.walnutWood),jt(i,1.2,.75,1.2,24.5,1.28,-6.5,s.oakWood),jt(i,12.6,.02,10.2,0,.02,-6.2,s.carpetOps,!1,!0),jt(i,6.2,.02,4.4,0,.02,7.6,s.carpetLobby,!1,!0);const y=new ke({color:ps.decor.rugColor,roughness:.95});v.push(y),jt(i,ps.decor.rugSize[0],.025,ps.decor.rugSize[1],-11.2,.02,-5.8,y,!1,!0);const O=new ke({color:"#78350f",roughness:.95});v.push(O),jt(i,4.2,.022,3.2,-10.5,.02,5.5,O,!1,!0),S(32,g,x,0,g/2,-12,s.drywall),S(12,g,x,22,g/2,-12,s.warehouseConcrete),S(10,g,x,-11,g/2,12,s.drywall),S(10,g,x,11,g/2,12,s.drywall),S(12,g,x,22,g/2,12,s.warehouseConcrete),jt(i,4,2.8,.08,-4,1.5,12,s.windowGlass,!1,!1),jt(i,4,2.8,.08,4,1.5,12,s.windowGlass,!1,!1),jt(i,12,5.3,x,0,5.85,12,s.darkFrame),l.push({minX:-6,maxX:-2,minZ:11.85,maxZ:12.15}),l.push({minX:2,maxX:6,minZ:11.85,maxZ:12.15}),S(x,g,6,-16,g/2,-9,s.drywall),S(x,g,6,-16,g/2,9,s.drywall),jt(i,x,1,12,-16,.5,0,s.drywall),jt(i,x,4.9,12,-16,6.05,0,s.drywall),jt(i,.08,2.6,12,-16,2.3,0,s.windowGlass,!1,!1),l.push({minX:-16.2,maxX:-15.8,minZ:-6,maxZ:6}),S(x,g,24,28,g/2,0,s.warehouseConcrete),jt(i,.12,4.4,6,27.82,2.2,0,s.brushedMetal,!1,!0),[[-15.6,-11.6],[0,-11.6],[16,-11.6],[27.6,-11.6],[-15.6,0],[16,0],[27.6,0],[-15.6,11.6],[0,11.6],[16,11.6],[27.6,11.6]].forEach(([ot,Wt])=>{jt(i,.36,g,.36,ot,g/2,Wt,s.steelBeam)}),S(.24,m,6.8,-6.8,m/2,-8.5),S(.24,m,7.6,-6.8,m/2,.8),S(.24,m,4.6,-6.8,m/2,9.6),jt(i,.24,1.2,2.2,-6.8,3.6,-4,s.drywall),jt(i,.24,1.2,2.2,-6.8,3.6,6,s.drywall),S(.24,m,6.8,6.8,m/2,-8.5),S(.24,m,7.2,6.8,m/2,.7),S(.24,m,5.1,6.8,m/2,9.4),jt(i,.24,1.2,2.2,6.8,3.6,-4,s.drywall),jt(i,.24,1.2,2.2,6.8,3.6,5.5,s.drywall),S(.26,m,9.5,16,m/2,-7.25),S(.26,m,9.5,16,m/2,7.25),jt(i,.26,1.1,5,16,3.65,0,s.drywall),S(8.8,m,.24,11.4,m/2,.8),S(8.8,m,.24,-11.4,m/2,1),S(4.3,m,.24,-4.55,m/2,-.8),S(4.3,m,.24,4.55,m/2,-.8),jt(i,4.8,1,.24,0,3.7,-.8,s.drywall);const C=new Ki;jt(C,44.4,.28,24.4,6,g+.14,0,s.darkFrame,!1,!0);for(let ot=-12;ot<=24;ot+=9)jt(C,.28,.45,23.6,ot,g-.3,0,s.steelBeam,!1,!1);i.add(C),jt(i,3.8,1.05,.9,0,.525,4.2,s.walnutWood),jt(i,3.9,.08,1,0,1.08,4.2,s.brushedMetal);for(let ot=-1.6;ot<=1.6;ot+=.32)jt(i,.1,2.9,.06,ot,1.6,-.65,s.walnutWood,!1,!0);jt(i,1,.72,.95,4.4,.36,7.6,s.fabricSofa),jt(i,.45,.32,.2,4.4,.78,7.9,s.pillowAccent);const H=Zw(),z=jt(i,11.2,3.2,.22,0,3.2,-11.65,s.darkFrame),P=new ze(new $s(5.2,2.65),new ro({map:H.leftTex}));P.position.set(-2.72,3.2,-11.52),i.add(P);const I=new ze(new $s(5.2,2.65),new ro({map:H.rightTex}));I.position.set(2.72,3.2,-11.52),i.add(I),fs(z,{id:"monitor-wall-main",kind:"monitor-wall",label:"Command Center Monitor Wall",subtitle:"Live bot fleet status & operations feed",roomId:"command-center"},u);const N=(ot,Wt,Rt=1)=>{jt(i,2,.08,.95,ot,.76,Wt,s.oakWood),jt(i,.08,.74,.8,ot-.88,.37,Wt,s.darkFrame),jt(i,.08,.74,.8,ot+.88,.37,Wt,s.darkFrame),jt(i,.9,.52,.05,ot,1.12,Wt-.25*Rt,s.darkFrame)};N(-2.8,-6.5,1),N(2.8,-6.5,1),N(10.4,-7.9,1),N(12.8,-7.9,1),N(10.4,4.1,1),N(12.8,4.1,1),jt(i,.06,1.5,3,15.82,2.1,-6.5,s.darkFrame),jt(i,.08,1.38,2.86,15.8,2.1,-6.5,s.drywall);const[A,,F]=ps.desk.position,Q=jt(i,2.8,.82,1.2,A,.41,F,s.walnutWood);jt(i,1,.55,.06,A-.55,1.15,F-.35,s.darkFrame),jt(i,1,.55,.06,A+.55,1.15,F-.35,s.darkFrame);const et=new ke({color:ps.seating.guestChairColor,roughness:.9});v.push(et),jt(i,.7,.6,.7,A-.7,.3,F+1.45,et),jt(i,.7,.6,.7,A+.7,.3,F+1.45,et),jt(i,2.4,2.2,.45,-14.8,1.1,-9.2,s.walnutWood);const ht=new ze(new tr(.22,16,16),s.brassAccent);ht.position.set(-14.6,2.42,-9.2),i.add(ht),fs(ht,{id:"brass-globe",kind:"easter-egg",label:"Antique Brass Globe",subtitle:"Hidden HQ Secret #1",roomId:"owner-office"},u),jt(i,2.6,.08,.36,-11.4,2.25,-11.68,s.oakWood),jt(i,.3,.32,.22,-12.1,2.45,-11.68,s.fabricSofa),jt(i,.22,.36,.22,-11.78,2.47,-11.68,s.brassAccent);const ut=new ze(new Zi(.03,.03,1.7,10),s.brassAccent);ut.position.set(-14.8,.85,-1.8),i.add(ut);const k=new ze(new Zi(.22,.3,.32,16),s.drywall);k.position.set(-14.8,1.75,-1.8),i.add(k),fs(Q,{id:"exec-desk",kind:"exec-desk",label:"Owner's Executive Desk",subtitle:"Customizable executive layout via src/config/ownerOffice.json",roomId:"owner-office"},u);const it=jt(i,3.8,1,.95,-13.4,.5,9.6,s.oakWood);jt(i,.78,.55,.55,-14.2,1.28,9.6,s.brushedMetal),jt(i,.14,.16,.14,-12.6,1.08,9.5,s.drywall);const G=jt(i,.18,.2,.18,-12.25,1.1,9.62,s.brassAccent);fs(G,{id:"golden-espresso-mug",kind:"easter-egg",label:"Golden Espresso Mug",subtitle:"Hidden HQ Secret #2",roomId:"break-room"},u),jt(i,2.8,.75,1.05,-10.5,.375,4.4,s.fabricSofa),jt(i,.45,.35,.2,-11.4,.78,4.75,s.pillowAccent),jt(i,.45,.35,.2,-9.6,.78,4.75,s.drywallAccent),jt(i,1.5,.42,.85,-10.5,.21,6.2,s.walnutWood);const gt=new ze(new Zi(.78,.78,.06,20),s.oakWood);gt.position.set(-8.6,.76,9.2),gt.castShadow=!0,i.add(gt);const vt=new ze(new Zi(.08,.28,.74,12),s.darkFrame);vt.position.set(-8.6,.37,9.2),i.add(vt),fs(it,{id:"espresso-counter",kind:"breakroom-espresso",label:"Break Room Espresso Bar",subtitle:"Phase 4 interactive lounge & mini-games hub",roomId:"break-room"},u),jt(i,11,.22,9.5,22,4.09,-6.75,s.steelBeam,!0,!0),jt(i,.26,4.1,.26,16.7,2.05,-2.2,s.steelBeam),jt(i,.26,4.1,.26,27.3,2.05,-2.2,s.steelBeam),jt(i,.08,1.05,9.5,16.56,4.72,-6.75,s.brushedMetal,!1,!1),jt(i,7.8,1.05,.08,23.6,4.72,-2.06,s.brushedMetal,!1,!1),jt(i,.9,1.05,.08,17,4.72,-2.06,s.brushedMetal,!1,!1),jt(i,2.4,.48,.7,22.5,4.44,-4,s.oakWood);const nt=new ke({color:"#0284c7",emissive:"#0369a1",emissiveIntensity:.45,roughness:.35});v.push(nt);const wt=new ze(new Zi(.08,.08,.65,12),nt);wt.rotation.z=Math.PI/2,wt.position.set(22.9,4.76,-4),i.add(wt),fs(wt,{id:"mezzanine-blueprint",kind:"easter-egg",label:"Secret Factory Blueprint",subtitle:"Hidden HQ Secret #3",roomId:"mezzanine"},u);const Qt=14;for(let ot=0;ot<Qt;ot++){const Wt=(ot+1)/Qt,Rt=Wt*4.2,U=6-Wt*8;jt(i,2.1,.14,.62,18.5,Rt-.07,U,s.steelBeam,!0,!0)}jt(i,.08,.18,9.1,17.45,2.2,2,s.brushedMetal,!1,!1).rotation.x=.48,jt(i,.08,.18,9.1,19.55,2.2,2,s.brushedMetal,!1,!1).rotation.x=.48;const R=(ot,Wt,Rt,U,T,$=1.6,_t=1.15)=>{const Mt=sC(T);p.push(Mt);const pt=new Ki;pt.position.set(ot,Wt,Rt),pt.rotation.y=U,jt(pt,$+.12,_t+.12,.05,0,0,0,s.walnutWood,!1,!0);const Tt=new ze(new $s($,_t),new ro({map:Mt}));Tt.position.z=.032,pt.add(Tt),i.add(pt)};R(-4.5,2.25,-.64,0,["#f5efe6","#d97706","#1e3a8a","#34d399"]),R(4.5,2.25,-.64,0,["#f1f5f9","#e11d48","#0f172a","#f59e0b"]),R(-11.4,2.2,.84,Math.PI,["#fef3c7","#b45309","#1e293b","#059669"],1.8,1.2),R(-10.5,2.3,1.16,0,["#ffedd5","#ea580c","#7c2d12","#fbbf24"],2,1.3),R(-15.82,2.3,6.2,Math.PI/2,["#e0f2fe","#0284c7","#1e293b","#f59e0b"],1.8,1.2);const j=new ke({color:e.foliagePrimary,roughness:.82}),xt=new ke({color:e.foliageSecondary,roughness:.82}),dt=new ke({color:e.interiorAccent,roughness:.5});[[-10,17,!1],[10,17,!0],[-21,-4,!1],[33,-4,!0],[0,-19,!1]].forEach(([ot,Wt,Rt])=>{const U=new ze(new Zi(.24,.35,2.2,10),s.walnutWood);U.position.set(ot,1.1,Wt),U.castShadow=!0,i.add(U);const T=new ze(new Fu(1.55,1),Rt?xt:j);T.position.set(ot,3,Wt),T.castShadow=!0,i.add(T)}),yl(i,-4.6,0,9.8,s.walnutWood,j,1.2),yl(i,4.6,0,9.8,s.walnutWood,j,1.1),yl(i,-14.8,0,-10.8,s.oakWood,j,1.15),yl(i,-7.8,0,2.4,s.oakWood,j,1.1),yl(i,14.6,0,10.4,s.walnutWood,j,1.15),jt(i,.9,.55,.9,-2.6,.275,4.2,s.walnutWood);const Pt=new ze(new tr(.45,12,12),dt);Pt.position.set(-2.6,.78,4.2),i.add(Pt);const Ft=new Ki,Ct=["#ef4444","#22c55e","#facc15","#38bdf8"];for(let ot=-7;ot<=12;ot++){const Wt=Ct[Math.abs(ot)%Ct.length],Rt=new ze(new tr(.09,8,8),new ro({color:Wt}));Rt.position.set(ot*1.8,g-.25,12.22),Ft.add(Rt)}Ft.visible=e.holidayLights,i.add(Ft),[[0,3.6,7.5],[0,4.2,-5.5],[-11,3.6,-5.5],[11,3.6,-6.5],[11,3.6,5.5],[-11,3.6,6.2],[22,7.2,0]].forEach(([ot,Wt,Rt])=>{const U=new ab("#fff7ed",.7,22,1.35);U.position.set(ot,Wt,Rt),i.add(U),d.push(U)}),Al.roster.forEach(ot=>{const Wt=ip(ot.name,ot.color,"#38bdf8","#94a3b8");Wt.position.set(ot.deskPosition[0],0,ot.deskPosition[2]),i.add(Wt),h.set(ot.id,Wt),fs(Wt,{id:ot.id,kind:"bot-station",label:ot.name,subtitle:`${ot.role} • ${ot.department}`,roomId:ot.roomId},u)});const ve=Uu.ownerAvatar,V=ip(ve.displayName,ve.primaryColor,ve.visorColor,ve.accentColor);i.add(V);const je=new Map,re=new Ki;return i.add(re),{root:i,materials:s,colliders:l,interactableMeshes:u,botGroups:h,dadBotGroup:V,courtyardGroundMat:E,foliagePrimaryMat:j,foliageSecondaryMat:xt,seasonalAccentMat:dt,holidayLightGroup:Ft,interiorPointLights:d,roofGroup:C,applySeason:ot=>{E.color.set(ot.courtyardGround),j.color.set(ot.foliagePrimary),xt.color.set(ot.foliageSecondary),dt.color.set(ot.interiorAccent),Ft.visible=ot.holidayLights},applyOwnerOffice:ot=>{Q.material=ot.deskMaterial==="oak-wood"?s.oakWood:ot.deskMaterial==="matte-slate"?s.darkFrame:s.walnutWood,y.color.set(ot.rugColor),et.color.set(ot.guestChairColor)},applyFamilyAvatars:ot=>{const Wt=V.userData.bodyMat,Rt=V.userData.visorMat;Wt&&Wt.color.set(ot.ownerPrimaryColor),Rt&&(Rt.color.set(ot.ownerVisorColor),Rt.emissive.set(ot.ownerVisorColor)),je.forEach(U=>{re.remove(U);const T=u.indexOf(U);T>=0&&u.splice(T,1)}),je.clear(),ot.familyBots.forEach((U,T)=>{if(!U.enabled)return;const $=Wp(U.homeRoomId),_t=$?$.center[0]+(T%2===0?-1.4:1.4):-10.5,Mt=$?$.center[2]+.8:6.2,pt=$?$.center[1]:0,Tt=ip(U.displayName,U.primaryColor,"#38bdf8","#f59e0b");Tt.position.set(_t,pt,Mt),re.add(Tt),je.set(U.id,Tt),fs(Tt,{id:U.id,kind:"family-bot",label:U.displayName,subtitle:`${U.role} • Hanging out in ${($==null?void 0:$.name)||U.homeRoomId}`,roomId:U.homeRoomId},u)})},updateBots:(ot,Wt)=>{ot.forEach((U,T)=>{const $=h.get(U.id);if(!$)return;const _t=U.status==="active"?2.4:U.status==="idle"?.9:.2,Mt=U.status==="paused"||U.status==="offline"?.01:.04;$.position.y=Math.sin(Wt*_t+T*1.3)*Mt;const pt=$.userData.visorMat;if(pt){const Tt=U.status==="active"?"#34d399":U.status==="idle"?"#fbbf24":U.status==="paused"?"#f97316":"#64748b";pt.color.set(Tt),pt.emissive.set(Tt),pt.emissiveIntensity=U.status==="active"?.85:U.status==="offline"?.15:.5}});let Rt=0;je.forEach(U=>{const T=U.position.y>2.5?4.2:0;U.position.y=T+Math.sin(Wt*1.4+Rt*1.7)*.035,Rt++})},updateMonitorWall:(ot,Wt)=>{H.update(ot,Wt)},dispose:()=>{s.dispose(),H.dispose(),p.forEach(ot=>ot.dispose()),v.forEach(ot=>ot.dispose()),E.dispose(),j.dispose(),xt.dispose(),dt.dispose()}}}const oC={spring:{id:"spring",label:"Spring Blossom",courtyardGround:"#4d7c4f",foliagePrimary:"#4ade80",foliageSecondary:"#f9a8d4",interiorAccent:"#34d399",skyHorizon:"#bae6fd",skyZenith:"#38bdf8",ambientTint:"#e0f2fe",holidayLights:!1},summer:{id:"summer",label:"Summer Sun",courtyardGround:"#3f7d3a",foliagePrimary:"#22c55e",foliageSecondary:"#16a34a",interiorAccent:"#38bdf8",skyHorizon:"#93c5fd",skyZenith:"#1d4ed8",ambientTint:"#fef9c3",holidayLights:!1},fall:{id:"fall",label:"Autumn Maple",courtyardGround:"#6b643b",foliagePrimary:"#ea580c",foliageSecondary:"#eab308",interiorAccent:"#f59e0b",skyHorizon:"#fed7aa",skyZenith:"#3b82f6",ambientTint:"#ffedd5",holidayLights:!1},winter:{id:"winter",label:"Winter / Holiday",courtyardGround:"#dce6ef",foliagePrimary:"#166534",foliageSecondary:"#e2e8f0",interiorAccent:"#ef4444",skyHorizon:"#cbd5e1",skyZenith:"#334155",ambientTint:"#e2e8f0",holidayLights:!0}};function lC(o=new Date){const e=o.getMonth()+1;return e===12||e<=2?"winter":e>=3&&e<=5?"spring":e>=6&&e<=8?"summer":"fall"}function Yp(o,e=new Date){const i=o==="auto"?lC(e):o;return oC[i]}function jp(o=new Date,e){const i=o.getHours()+o.getMinutes()/60,s=i<5.75||i>=19.5,l=i>=5.75&&i<8,u=i>=17&&i<19.5,d=Math.max(0,Math.min(1,(i-5.5)/14))*Math.PI,p=Math.cos(d)*28,v=s?12:Math.max(4,Math.sin(d)*28),g=14;return s?{phaseLabel:"Night",hourDecimal:i,sunPosition:[-14,18,-12],sunColor:"#93c5fd",sunIntensity:.42,ambientIntensity:.45,skyTopColor:"#060c1a",skyBottomColor:"#172554",isNight:!0,interiorLampBoost:1.25}:l?{phaseLabel:"Dawn",hourDecimal:i,sunPosition:[p,v,g],sunColor:"#fdba74",sunIntensity:1.15,ambientIntensity:.62,skyTopColor:"#1e3a8a",skyBottomColor:"#fda4af",isNight:!1,interiorLampBoost:.85}:u?{phaseLabel:"Golden Hour",hourDecimal:i,sunPosition:[p,v,g],sunColor:"#fb923c",sunIntensity:1.25,ambientIntensity:.6,skyTopColor:"#1e293b",skyBottomColor:"#fb7185",isNight:!1,interiorLampBoost:.95}:{phaseLabel:"Daylight",hourDecimal:i,sunPosition:[p,v,g],sunColor:"#fffbeb",sunIntensity:1.65,ambientIntensity:.72,skyTopColor:e.skyZenith,skyBottomColor:e.skyHorizon,isNight:!1,interiorLampBoost:.5}}function cC(o,e,i){return o>=17.3&&o<=19.7&&e>=-2.2&&e<=6.2?Math.max(0,Math.min(4.2,(6-e)/8*4.2)):i>2.2&&o>=16.5&&o<=27.5&&e>=-11.5&&e<=-2?4.2:0}function Ox(o,e,i,s){for(let l=0;l<s.length;l++){const u=s[l];if(o+i>u.minX&&o-i<u.maxX&&e+i>u.minZ&&e-i<u.maxZ)return!0}return!1}const Ty=te.forwardRef(({cameraMode:o,liteMode:e,seasonSetting:i,ownerOffice:s,familyAvatars:l,botStates:u,actionLogs:h,moveStick:d,lookStick:p,onRoomChange:v,onInteract:g,onJumpComplete:m,onLookHoldChange:x},S)=>{const E=te.useRef(null),w=te.useRef(o);w.current=o;const M=te.useRef(u);M.current=u;const y=te.useRef(h);y.current=h;const O=te.useRef(d);O.current=d;const L=te.useRef(p);L.current=p;const C=te.useRef(i);C.current=i;const H=te.useRef(s);H.current=s;const z=te.useRef(l);z.current=l;const P=te.useRef({x:Nu.spawn.position[0],y:0,z:Nu.spawn.position[2],yaw:Nu.spawn.yaw,pitch:-.05}),I=te.useRef(null),N=te.useRef(null),A=te.useRef(null),F=te.useRef(null);return te.useImperativeHandle(S,()=>({jumpToRoom:Q=>{const et=Wp(Q);et&&(P.current.x=et.center[0],P.current.y=et.center[1]||0,P.current.z=et.center[2],v(et),m==null||m())}})),te.useEffect(()=>{const Q=I.current,et=N.current,ht=A.current,ut=F.current;if(!Q||!et||!ht||!ut)return;const k=Yp(i),it=jp(new Date,k);Q.applySeason(k),et.background=new Se(it.skyBottomColor),et.fog=new zu(it.skyBottomColor,.011),ht.position.set(it.sunPosition[0],it.sunPosition[1],it.sunPosition[2]),ht.color.set(it.sunColor),ht.intensity=it.sunIntensity,ut.color.set(k.ambientTint),ut.intensity=it.ambientIntensity,Q.interiorPointLights.forEach(G=>{G.intensity=.65*it.interiorLampBoost})},[i]),te.useEffect(()=>{var Q;(Q=I.current)==null||Q.updateMonitorWall(u,h)},[u,h]),te.useEffect(()=>{var Q;(Q=I.current)==null||Q.applyOwnerOffice(s)},[s]),te.useEffect(()=>{var Q;(Q=I.current)==null||Q.applyFamilyAvatars(l)},[l]),te.useEffect(()=>{var pt;const Q=E.current;if(!Q)return;const et=new zE;N.current=et;const ht=Yp(C.current),ut=jp(new Date,ht);et.background=new Se(ut.skyBottomColor),et.fog=new zu(ut.skyBottomColor,.011);const k=new hi(62,Q.clientWidth/Math.max(Q.clientHeight,1),.1,140),it=new Yw({antialias:!e,powerPreference:e?"low-power":"high-performance"});it.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:2)),it.setSize(Q.clientWidth,Q.clientHeight),it.shadowMap.enabled=!e,it.shadowMap.type=Gx,it.toneMapping=kx,it.toneMappingExposure=1.05,Q.innerHTML="",Q.appendChild(it.domElement);const G=new ob(ht.ambientTint,ut.ambientIntensity);et.add(G),F.current=G;const gt=new nb("#ffffff","#334155",.45);et.add(gt);const vt=new rb(ut.sunColor,ut.sunIntensity);if(vt.position.set(ut.sunPosition[0],ut.sunPosition[1],ut.sunPosition[2]),vt.castShadow=!e,!e){vt.shadow.mapSize.set(1024,1024),vt.shadow.camera.near=2,vt.shadow.camera.far=70;const Tt=24;vt.shadow.camera.left=-Tt,vt.shadow.camera.right=Tt,vt.shadow.camera.top=Tt,vt.shadow.camera.bottom=-Tt,vt.shadow.bias=-8e-4}et.add(vt),A.current=vt;const nt=rC(e,ht);I.current=nt,et.add(nt.root),nt.updateMonitorWall(M.current,y.current),nt.applyOwnerOffice(H.current),nt.applyFamilyAvatars(z.current),nt.interiorPointLights.forEach(Tt=>{Tt.intensity=.65*ut.interiorLampBoost});const wt=new Set;let Qt=!1,R=!1,j=0,xt=0,dt=0,Lt=0,Pt=0,Ft=0;const Ct=Tt=>{document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)||wt.add(Tt.code)},Ot=Tt=>wt.delete(Tt.code),ve=new ub,V=new Kt,je=(Tt,Dt)=>{const Nt=it.domElement.getBoundingClientRect();V.x=(Tt-Nt.left)/Nt.width*2-1,V.y=-((Dt-Nt.top)/Nt.height)*2+1,ve.setFromCamera(V,k);const Ut=ve.intersectObjects(nt.interactableMeshes,!0);if(Ut.length>0){let bt=Ut[0].object;for(;bt&&!bt.userData.interactable;)bt=bt.parent;if(bt&&bt.userData.interactable){g(bt.userData.interactable);return}}if(w.current==="overview"){const bt=new hs(new W(0,1,0),0),kt=new W;if(ve.ray.intersectPlane(bt,kt)){const Jt=np(kt.x,kt.z);Jt&&(P.current.x=Jt.center[0],P.current.y=Jt.center[1]||0,P.current.z=Jt.center[2],v(Jt),m==null||m())}}},re=Tt=>{const Dt=performance.now(),Nt=Math.hypot(Tt.clientX-Pt,Tt.clientY-Ft),Ut=Dt-Lt<=320&&Nt<=34;Qt=!0,j=Tt.clientX,xt=Tt.clientY,dt=0,Ut&&w.current!=="overview"?(R=!0,x==null||x(!0)):(R=!1,x==null||x(!1)),Lt=Dt,Pt=Tt.clientX,Ft=Tt.clientY},ie=Tt=>{if(!Qt||w.current==="overview")return;const Dt=Tt.clientX-j,Nt=Tt.clientY-xt;j=Tt.clientX,xt=Tt.clientY,dt+=Math.hypot(Dt,Nt);const Ut=R?.0058:.0042;P.current.yaw-=Dt*Ut,P.current.pitch=Math.max(-.65,Math.min(.55,P.current.pitch-Nt*(Ut*.78)))},ot=Tt=>{if(!Qt)return;const Dt=R;Qt=!1,R=!1,x==null||x(!1),!Dt&&dt<8&&je(Tt.clientX,Tt.clientY)},Wt=()=>{if(!Q)return;const Tt=Q.clientWidth,Dt=Math.max(Q.clientHeight,1);k.aspect=Tt/Dt,k.updateProjectionMatrix(),it.setSize(Tt,Dt)};window.addEventListener("keydown",Ct),window.addEventListener("keyup",Ot),window.addEventListener("resize",Wt),it.domElement.addEventListener("pointerdown",re),window.addEventListener("pointermove",ie),window.addEventListener("pointerup",ot);let Rt=(pt=np(P.current.x,P.current.z))==null?void 0:pt.id;v(Wp(Rt||"lobby"));let U=0;const T=new cb,$=new W,_t=new W,Mt=()=>{U=requestAnimationFrame(Mt);const Tt=Math.min(T.getDelta(),.05),Dt=T.elapsedTime,Nt=w.current,Ut=P.current;if(Nt!=="overview"){const bt=L.current;(Math.abs(bt.x)>.05||Math.abs(bt.y)>.05)&&(Ut.yaw-=bt.x*2.1*Tt,Ut.pitch=Math.max(-.65,Math.min(.55,Ut.pitch-bt.y*1.4*Tt)));let kt=0,Jt=0;(wt.has("KeyW")||wt.has("ArrowUp"))&&(kt+=1),(wt.has("KeyS")||wt.has("ArrowDown"))&&(kt-=1),(wt.has("KeyD")||wt.has("ArrowRight"))&&(Jt+=1),(wt.has("KeyA")||wt.has("ArrowLeft"))&&(Jt-=1);const ae=O.current;(Math.abs(ae.x)>.05||Math.abs(ae.y)>.05)&&(Jt+=ae.x,kt-=ae.y);const Yt=Math.hypot(kt,Jt);if(Yt>.01){const me=kt/Math.max(1,Yt),he=Jt/Math.max(1,Yt),Oe=5.4,q=Math.sin(Ut.yaw),Gt=Math.cos(Ut.yaw),mt=(-q*me+Gt*he)*Oe*Tt,Et=(-Gt*me-q*he)*Oe*Tt,Vt=Math.max(-24,Math.min(34,Ut.x+mt)),Xt=Math.max(-20,Math.min(22,Ut.z+Et));Ox(Vt,Ut.z,.42,nt.colliders)||(Ut.x=Vt),Ox(Ut.x,Xt,.42,nt.colliders)||(Ut.z=Xt),Ut.y=cC(Ut.x,Ut.z,Ut.y);const oe=np(Ut.x,Ut.z);(oe==null?void 0:oe.id)!==Rt&&(Rt=oe==null?void 0:oe.id,v(oe))}}if(nt.dadBotGroup.visible=Nt!=="first-person",nt.dadBotGroup.position.set(Ut.x,Ut.y,Ut.z),nt.dadBotGroup.rotation.y=Ut.yaw,nt.roofGroup.visible=Nt!=="overview",nt.updateBots(M.current,Dt),Nt==="first-person"){k.position.set(Ut.x,Ut.y+1.62,Ut.z);const bt=4;_t.set(Ut.x-Math.sin(Ut.yaw)*Math.cos(Ut.pitch)*bt,Ut.y+1.62+Math.sin(Ut.pitch)*bt,Ut.z-Math.cos(Ut.yaw)*Math.cos(Ut.pitch)*bt),k.lookAt(_t)}else Nt==="third-person"?($.set(Ut.x+Math.sin(Ut.yaw)*3.6,Ut.y+2.35-Ut.pitch*1.4,Ut.z+Math.cos(Ut.yaw)*3.6),k.position.lerp($,.18),k.lookAt(Ut.x,Ut.y+1.3,Ut.z)):($.set(4,33,27),k.position.lerp($,.1),k.lookAt(4,0,-1));it.render(et,k)};return Mt(),()=>{cancelAnimationFrame(U),x==null||x(!1),window.removeEventListener("keydown",Ct),window.removeEventListener("keyup",Ot),window.removeEventListener("resize",Wt),it.domElement.removeEventListener("pointerdown",re),window.removeEventListener("pointermove",ie),window.removeEventListener("pointerup",ot),nt.dispose(),it.dispose()}},[e,g,m,v]),Y.jsx("div",{ref:E,className:"fixed inset-0 h-full w-full cursor-grab active:cursor-grabbing","aria-label":"Bot Office v2 3D Virtual Headquarters"})});Ty.displayName="OfficeCanvas";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uC=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ay=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fC={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hC=te.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:h,...d},p)=>te.createElement("svg",{ref:p,...fC,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Ay("lucide",l),...d},[...h.map(([v,g])=>te.createElement(v,g)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bn=(o,e)=>{const i=te.forwardRef(({className:s,...l},u)=>te.createElement(hC,{ref:u,iconNode:e,className:Ay(`lucide-${uC(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Px=Bn("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dC=Bn("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pC=Bn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mC=Bn("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wy=Bn("Coffee",[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gC=Bn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vC=Bn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _C=Bn("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xC=Bn("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yC=Bn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SC=Bn("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MC=Bn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EC=Bn("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=Bn("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bC=Bn("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=Bn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TC=Bn("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Cy="bot_office_v2_minigame_best";function AC(){try{return Number(localStorage.getItem(Cy)||0)||0}catch{return 0}}const wC=()=>{const[o,e]=te.useState(!1),[i,s]=te.useState(15),[l,u]=te.useState(0),[h,d]=te.useState(AC),[p,v]=te.useState({x:50,y:50});te.useEffect(()=>{if(!o)return;if(i<=0){if(e(!1),l>h){d(l);try{localStorage.setItem(Cy,String(l))}catch{}}return}const x=setTimeout(()=>s(S=>S-1),1e3);return()=>clearTimeout(x)},[o,i,l,h]);const g=()=>{u(0),s(15),v({x:50,y:50}),e(!0)},m=()=>{o&&(u(x=>x+1),v({x:15+Math.random()*70,y:20+Math.random()*60}))};return Y.jsxs("div",{className:"mt-3 rounded-xl border border-rose-400/30 bg-slate-950/75 p-3",children:[Y.jsxs("div",{className:"mb-2 flex items-center justify-between text-xs",children:[Y.jsx("span",{className:"font-bold text-rose-300",children:"Coffee Rush (15s)"}),Y.jsxs("span",{className:"inline-flex items-center gap-1 text-amber-300",children:[Y.jsx(Zp,{className:"h-3.5 w-3.5"}),"Best: ",h]})]}),o?Y.jsxs("div",{className:"relative h-36 w-full overflow-hidden rounded-lg border border-white/10 bg-slate-900/90",children:[Y.jsxs("div",{className:"flex justify-between px-2.5 py-1.5 text-[11px] font-bold text-slate-300",children:[Y.jsxs("span",{children:["Cups Served: ",l]}),Y.jsxs("span",{className:"text-rose-300",children:[i,"s"]})]}),Y.jsx("button",{type:"button",onClick:m,"aria-label":"Serve coffee cup",className:"absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-rose-500 p-3 text-white shadow-lg transition-transform active:scale-90",style:{left:`${p.x}%`,top:`${p.y}%`},children:Y.jsx(wy,{className:"h-5 w-5"})})]}):Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("span",{className:"text-xs text-slate-300",children:l>0?`Last run: ${l} cups served!`:"Tap flying coffee cups for the bot team."}),Y.jsx("button",{type:"button",onClick:g,className:"rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-rose-500",children:l>0?"Play Again":"Play"})]})]})},bu=[{id:"brass-globe",name:"Antique Brass Globe",hint:"On top of the walnut bookshelf in the Owner's Executive Office.",roomId:"owner-office",rewardText:"World-class HQ vision unlocked — all systems charted!",phase:4},{id:"golden-espresso-mug",name:"Golden Espresso Mug",hint:"Resting on the Break Room Espresso Bar counter.",roomId:"break-room",rewardText:"Secret Barista Reserve discovered — +100% bot morale!",phase:4},{id:"mezzanine-blueprint",name:"Secret Factory Blueprint",hint:"Tucked beside the overlook bench on the 2nd-Floor Mezzanine.",roomId:"mezzanine",rewardText:"Future Factory Floor schematic unlocked — ready to scale!",phase:4}],CC="AetherWorks HQ",RC={sessionLabel:"Local Demo Workspace"},zx={companyName:CC,auth:RC},DC=({cameraMode:o,onCameraModeChange:e,currentRoom:i,liteMode:s,onToggleLiteMode:l,seasonSetting:u,onSeasonChange:h,onJumpToRoom:d,selectedInteractable:p,onCloseInteractable:v,botStates:g,actionLogs:m,lookHoldActive:x,ownerOffice:S,onUpdateOwnerOffice:E,familyAvatars:w,onUpdateFamilyAvatars:M,discoveredEggs:y,onBrewCoffee:O,onBotAction:L})=>{const[C,H]=te.useState(!1),[z,P]=te.useState(!1),[I,N]=te.useState(!1),[A,F]=te.useState(""),[Q,et]=te.useState(""),ht=Al.roster,ut=g.filter(nt=>nt.status==="active").length,k=Yp(u),it=jp(new Date,k),G=(p==null?void 0:p.kind)==="bot-station"?Al.roster.find(nt=>nt.id===p.id):void 0,gt=G?g.find(nt=>nt.id===G.id):void 0,vt=()=>{e(o==="first-person"?"third-person":"first-person")};return Y.jsxs(Y.Fragment,{children:[Y.jsxs("header",{className:"pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col gap-2 px-3 pt-[calc(10px+env(safe-area-inset-top))] sm:px-5",children:[Y.jsxs("div",{className:"flex items-start justify-between gap-2",children:[Y.jsxs("div",{className:"pointer-events-auto flex max-w-[62vw] flex-col gap-1 rounded-2xl border border-white/15 bg-slate-900/70 px-3.5 py-2.5 text-slate-100 shadow-xl backdrop-blur-md sm:max-w-sm",children:[Y.jsxs("div",{className:"flex items-center gap-2",children:[Y.jsx(dC,{className:"h-4 w-4 shrink-0 text-sky-400"}),Y.jsx("span",{className:"truncate text-sm font-bold tracking-tight",children:zx.companyName}),Y.jsx("span",{className:"hidden rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-300 sm:inline-block",children:zx.auth.sessionLabel})]}),!C&&Y.jsxs("div",{className:"flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300",children:[Y.jsxs("span",{className:"inline-flex items-center gap-1 font-medium text-white",children:[Y.jsx(xC,{className:"h-3.5 w-3.5 text-emerald-400"}),i?i.name:"Courtyard"]}),Y.jsxs("span",{className:"inline-flex items-center gap-1 text-slate-300/90",children:[Y.jsx(EC,{className:"h-3.5 w-3.5 text-amber-300"}),it.phaseLabel," · ",k.label]})]})]}),Y.jsxs("div",{className:"pointer-events-auto flex flex-wrap items-center justify-end gap-1.5",children:[Y.jsx("button",{type:"button",onClick:vt,className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",title:"Toggle First-Person / Third-Person",children:o==="first-person"?Y.jsxs(Y.Fragment,{children:[Y.jsx(vC,{className:"h-4 w-4 text-sky-400"}),Y.jsx("span",{className:"hidden sm:inline",children:"1st Person"})]}):Y.jsxs(Y.Fragment,{children:[Y.jsx(bC,{className:"h-4 w-4 text-amber-400"}),Y.jsx("span",{className:"hidden sm:inline",children:"3rd Person"})]})}),Y.jsxs("button",{type:"button",onClick:()=>e(o==="overview"?"third-person":"overview"),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${o==="overview"?"border-sky-400/60 bg-sky-500/85 text-white":"border-white/15 bg-slate-900/75 text-white hover:bg-slate-800/90"}`,title:"Command Overview Mode",children:[Y.jsx(_C,{className:"h-4 w-4"}),Y.jsx("span",{className:"hidden sm:inline",children:"Overview"})]}),Y.jsxs("button",{type:"button",onClick:()=>N(nt=>!nt),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${I?"border-emerald-400/60 bg-emerald-600/85 text-white":"border-white/15 bg-slate-900/75 text-emerald-200 hover:bg-slate-800/90"}`,title:"Open Live Ops Roster & Activity Feed",children:[Y.jsx(Px,{className:"h-4 w-4 text-emerald-400"}),Y.jsxs("span",{children:[ut,"/",ht.length]})]}),Y.jsxs("button",{type:"button",onClick:()=>d("break-room"),className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-400/30 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-rose-200 shadow-lg backdrop-blur-md transition hover:bg-rose-950/60 active:scale-95",title:"Quick-jump to Break Room",children:[Y.jsx(wy,{className:"h-4 w-4 text-rose-400"}),Y.jsx("span",{className:"hidden md:inline",children:"Break Room"})]}),Y.jsxs("button",{type:"button",onClick:l,className:`inline-flex min-h-[42px] items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${s?"border-emerald-400/50 bg-emerald-600/80 text-white":"border-white/15 bg-slate-900/75 text-slate-200 hover:bg-slate-800/90"}`,title:"Toggle Lite Mode for smoother mobile performance",children:[Y.jsx(TC,{className:"h-4 w-4"}),Y.jsx("span",{className:"hidden lg:inline",children:s?"Lite On":"Lite"})]}),Y.jsx("button",{type:"button",onClick:()=>P(!0),"aria-label":"Open Settings",className:"inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-100 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",children:Y.jsx(SC,{className:"h-4 w-4"})}),Y.jsx("button",{type:"button",onClick:()=>H(nt=>!nt),"aria-label":C?"Expand HUD":"Collapse HUD",className:"inline-flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-300 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90",children:C?Y.jsx(pC,{className:"h-4 w-4"}):Y.jsx(mC,{className:"h-4 w-4"})})]})]}),!C&&(o==="overview"||!0)&&Y.jsx("div",{className:`pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-1 ${o==="overview"?"flex":"hidden sm:flex"}`,children:Bu.map(nt=>{const wt=(i==null?void 0:i.id)===nt.id;return Y.jsx("button",{type:"button",onClick:()=>d(nt.id),className:`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition active:scale-95 ${wt?"border-sky-400/70 bg-sky-500/80 text-white shadow":"border-white/15 bg-slate-900/60 text-slate-200 hover:bg-slate-800/80"}`,children:nt.name},nt.id)})})]}),x&&Y.jsx("div",{className:"pointer-events-none fixed left-1/2 top-24 z-30 -translate-x-1/2 rounded-full border border-sky-400/50 bg-sky-600/85 px-4 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md",children:"Look-Around Active • Drag to steer"}),!C&&Y.jsxs("div",{className:"pointer-events-none fixed bottom-4 left-4 z-20 hidden rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 text-xs text-slate-300 backdrop-blur-md md:block",children:[Y.jsx("span",{className:"font-semibold text-white",children:"Walk:"})," WASD / Arrows ·"," ",Y.jsx("span",{className:"font-semibold text-white",children:"Look:"})," Drag or Double-tap & hold ·"," ",Y.jsx("span",{className:"font-semibold text-white",children:"Inspect:"})," Click bot / monitor"]}),p&&Y.jsxs("div",{className:"pointer-events-auto fixed inset-x-3 bottom-[calc(18px+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-2xl border border-white/20 bg-slate-900/85 p-4 text-slate-100 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96",children:[Y.jsxs("div",{className:"flex items-start justify-between gap-3",children:[Y.jsxs("div",{children:[Y.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-sky-400",children:p.kind.replace("-"," ")}),Y.jsx("h3",{className:"text-base font-bold text-white",children:p.label}),Y.jsx("p",{className:"text-xs text-slate-300",children:p.subtitle})]}),Y.jsx("button",{type:"button",onClick:v,"aria-label":"Close inspector",className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white",children:Y.jsx(ap,{className:"h-4 w-4"})})]}),G&&gt&&Y.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[Y.jsxs("div",{className:"flex items-center justify-between text-xs",children:[Y.jsx("span",{className:"text-slate-300",children:"Live Status (Local Mock)"}),Y.jsx("span",{className:`rounded-full px-2.5 py-0.5 font-semibold capitalize ${gt.status==="active"?"bg-emerald-500/20 text-emerald-300":gt.status==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-200"}`,children:gt.status})]}),Y.jsx("p",{className:"rounded-lg bg-slate-950/60 px-3 py-2 text-xs text-slate-200",children:gt.currentTask}),Y.jsxs("div",{className:"flex gap-2",children:[Y.jsx("button",{type:"button",onClick:()=>L(G.id,"ping"),className:"flex-1 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-500",children:"Ping Bot"}),Y.jsx("button",{type:"button",onClick:()=>L(G.id,gt.status==="paused"?"resume":"pause"),className:"flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20",children:gt.status==="paused"?"Resume":"Pause"})]}),Y.jsxs("form",{className:"flex gap-2",onSubmit:nt=>{nt.preventDefault();const wt=A.trim();wt&&(L(G.id,"assign-task",wt),F(""))},children:[Y.jsx("input",{type:"text",value:A,onChange:nt=>F(nt.target.value),placeholder:"Assign new task...",className:"min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-950/80 px-2.5 py-2 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none sm:text-xs"}),Y.jsxs("button",{type:"submit",className:"inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500",children:[Y.jsx(yC,{className:"h-3.5 w-3.5"}),"Assign"]})]})]}),p.kind==="exec-desk"&&Y.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[Y.jsx("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-amber-300",children:"Customize Executive Office"}),Y.jsxs("div",{children:[Y.jsx("label",{className:"mb-1 block text-xs text-slate-300",children:"Desk Wood Finish"}),Y.jsx("div",{className:"grid grid-cols-3 gap-1.5",children:[["walnut-wood","Walnut"],["oak-wood","Warm Oak"],["matte-slate","Slate"]].map(([nt,wt])=>Y.jsx("button",{type:"button",onClick:()=>E({...S,deskMaterial:nt}),className:`rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${S.deskMaterial===nt?"border-amber-400 bg-amber-500/25 text-amber-200":"border-white/15 bg-slate-800/70 text-slate-300"}`,children:wt},nt))})]}),Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("span",{className:"text-xs text-slate-300",children:"Area Rug"}),Y.jsx("div",{className:"flex gap-1.5",children:["#7c2d12","#14532d","#1e3a8a","#334155"].map(nt=>Y.jsx("button",{type:"button","aria-label":`Rug color ${nt}`,onClick:()=>E({...S,rugColor:nt}),className:`h-7 w-7 rounded-full border-2 ${S.rugColor===nt?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:nt}},nt))})]}),Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("span",{className:"text-xs text-slate-300",children:"Guest Chairs"}),Y.jsx("div",{className:"flex gap-1.5",children:["#9a3412","#b45309","#047857","#334155"].map(nt=>Y.jsx("button",{type:"button","aria-label":`Chair color ${nt}`,onClick:()=>E({...S,guestChairColor:nt}),className:`h-7 w-7 rounded-full border-2 ${S.guestChairColor===nt?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:nt}},nt))})]})]}),p.kind==="breakroom-espresso"&&Y.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[Y.jsx("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-rose-300",children:"Brew a Team Coffee Break"}),Y.jsx("div",{className:"grid grid-cols-2 gap-1.5",children:["Espresso","Cortado","Cold Brew","Seasonal Latte"].map(nt=>Y.jsxs("button",{type:"button",onClick:()=>{O(nt),et(`Brewed ${nt} — bot team morale boosted!`)},className:"rounded-lg border border-rose-400/30 bg-rose-500/15 px-2.5 py-2 text-xs font-semibold text-rose-100 transition hover:bg-rose-500/30 active:scale-95",children:["☕ ",nt]},nt))}),Q&&Y.jsx("p",{className:"text-xs font-medium text-emerald-300",children:Q}),Y.jsx(wC,{})]}),p.kind==="easter-egg"&&(()=>{const nt=bu.find(wt=>wt.id===p.id);return Y.jsxs("div",{className:"mt-3 space-y-2 border-t border-white/10 pt-3",children:[Y.jsxs("div",{className:"inline-flex items-center gap-1.5 rounded-full bg-amber-500/20 px-3 py-1 text-xs font-bold text-amber-300",children:[Y.jsx(Zp,{className:"h-3.5 w-3.5"}),"Secret Discovered (",y.length,"/",bu.length,")"]}),nt&&Y.jsx("p",{className:"text-xs text-slate-200",children:nt.rewardText})]})})(),p.kind==="monitor-wall"&&Y.jsxs("div",{className:"mt-3 space-y-2 border-t border-white/10 pt-3",children:[Y.jsxs("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-400",children:["Recent Operations Feed (",m.length,")"]}),m.length===0?Y.jsx("p",{className:"text-xs text-slate-400",children:"No dispatches yet — tap any bot or open Ops Feed."}):Y.jsx("div",{className:"max-h-36 space-y-1.5 overflow-y-auto pr-1",children:m.slice(0,6).map(nt=>{const wt=ht.find(Qt=>Qt.id===nt.botId);return Y.jsxs("div",{className:"rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-xs",children:[Y.jsx("span",{className:"font-semibold text-sky-300",children:(wt==null?void 0:wt.name)||nt.botId})," ",Y.jsxs("span",{className:"text-slate-300",children:["→ ",nt.action]}),nt.note&&Y.jsx("p",{className:"truncate text-[11px] text-slate-400",children:nt.note})]},nt.id)})})]})]}),I&&Y.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center",onClick:()=>N(!1),children:Y.jsxs("div",{className:"w-full max-w-lg rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:nt=>nt.stopPropagation(),children:[Y.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[Y.jsxs("div",{className:"flex items-center gap-2",children:[Y.jsx(Px,{className:"h-5 w-5 text-emerald-400"}),Y.jsx("h2",{className:"text-base font-bold",children:"Live Operations Roster"})]}),Y.jsx("button",{type:"button",onClick:()=>N(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close Ops Roster",children:Y.jsx(ap,{className:"h-5 w-5"})})]}),Y.jsx("div",{className:"mt-3 max-h-[62vh] space-y-2.5 overflow-y-auto pr-1",children:ht.map(nt=>{const wt=g.find(j=>j.id===nt.id),Qt=(wt==null?void 0:wt.status)??nt.defaultStatus,R=(wt==null?void 0:wt.currentTask)??nt.currentTask;return Y.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-800/60 p-3",children:[Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsxs("div",{children:[Y.jsx("p",{className:"text-sm font-bold text-white",children:nt.name}),Y.jsxs("p",{className:"text-xs text-slate-400",children:[nt.role," · ",nt.department]})]}),Y.jsx("span",{className:`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${Qt==="active"?"bg-emerald-500/20 text-emerald-300":Qt==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-300"}`,children:Qt})]}),Y.jsx("p",{className:"mt-1.5 text-xs text-slate-200",children:R}),Y.jsxs("div",{className:"mt-2.5 flex gap-2",children:[Y.jsx("button",{type:"button",onClick:()=>{d(nt.roomId),N(!1)},className:"rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20",children:"Go to Desk"}),Y.jsx("button",{type:"button",onClick:()=>L(nt.id,"ping"),className:"rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-500",children:"Ping"}),Y.jsx("button",{type:"button",onClick:()=>L(nt.id,Qt==="paused"?"resume":"pause"),className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15",children:Qt==="paused"?"Resume":"Pause"})]})]},nt.id)})})]})}),z&&Y.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center",onClick:()=>P(!1),children:Y.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:nt=>nt.stopPropagation(),children:[Y.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[Y.jsxs("div",{className:"flex items-center gap-2",children:[Y.jsx(MC,{className:"h-5 w-5 text-sky-400"}),Y.jsx("h2",{className:"text-base font-bold",children:"HQ Settings & Theme"})]}),Y.jsx("button",{type:"button",onClick:()=>P(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close settings",children:Y.jsx(ap,{className:"h-5 w-5"})})]}),Y.jsxs("div",{className:"mt-4 max-h-[70vh] space-y-4 overflow-y-auto pr-1",children:[Y.jsxs("div",{children:[Y.jsx("label",{className:"mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400",children:"Seasonal Theme Override"}),Y.jsxs("select",{value:u,onChange:nt=>h(nt.target.value),className:"w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2.5 text-base text-white outline-none focus:border-sky-400",children:[Y.jsx("option",{value:"auto",children:"Auto (Calendar Season)"}),Y.jsx("option",{value:"spring",children:"Spring Blossom"}),Y.jsx("option",{value:"summer",children:"Summer Sun"}),Y.jsx("option",{value:"fall",children:"Autumn Maple"}),Y.jsx("option",{value:"winter",children:"Winter / Holiday"})]})]}),Y.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-800/60 p-3.5 space-y-3",children:[Y.jsx("p",{className:"text-xs font-semibold uppercase tracking-wider text-sky-400",children:"Dad Bot & Family Avatars (Phase 3)"}),Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("span",{className:"text-xs text-slate-200",children:"Dad Bot Armor Color"}),Y.jsx("div",{className:"flex gap-1.5",children:["#2563eb","#059669","#d97706","#7c3aed","#e11d48"].map(nt=>Y.jsx("button",{type:"button","aria-label":`Dad Bot color ${nt}`,onClick:()=>M({...w,ownerPrimaryColor:nt}),className:`h-7 w-7 rounded-full border-2 ${w.ownerPrimaryColor===nt?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:nt}},nt))})]}),w.familyBots.map((nt,wt)=>Y.jsxs("div",{className:"rounded-lg border border-white/10 bg-slate-900/70 p-2.5 space-y-2",children:[Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("input",{type:"text",value:nt.displayName,onChange:Qt=>{const R=[...w.familyBots];R[wt]={...nt,displayName:Qt.target.value},M({...w,familyBots:R})},className:"min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-800 px-2.5 py-1 text-base text-white sm:text-xs"}),Y.jsx("button",{type:"button",onClick:()=>{const Qt=[...w.familyBots];Qt[wt]={...nt,enabled:!nt.enabled},M({...w,familyBots:Qt})},className:`rounded-full px-3 py-1 text-xs font-bold ${nt.enabled?"bg-emerald-500 text-slate-950":"bg-slate-700 text-slate-300"}`,children:nt.enabled?"Active":"Off"})]}),Y.jsxs("div",{className:"flex items-center justify-between gap-2",children:[Y.jsx("select",{value:nt.homeRoomId,onChange:Qt=>{const R=[...w.familyBots];R[wt]={...nt,homeRoomId:Qt.target.value},M({...w,familyBots:R})},className:"flex-1 rounded-lg border border-white/15 bg-slate-800 px-2 py-1 text-base text-slate-200 sm:text-xs",children:Bu.map(Qt=>Y.jsx("option",{value:Qt.id,children:Qt.name},Qt.id))}),Y.jsx("div",{className:"flex gap-1",children:["#ec4899","#22c55e","#38bdf8","#f59e0b"].map(Qt=>Y.jsx("button",{type:"button",onClick:()=>{const R=[...w.familyBots];R[wt]={...nt,primaryColor:Qt},M({...w,familyBots:R})},className:`h-6 w-6 rounded-full border ${nt.primaryColor===Qt?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:Qt}},Qt))})]})]},nt.id))]}),Y.jsxs("div",{className:"flex items-center justify-between rounded-xl border border-white/10 bg-slate-800/60 px-3.5 py-3",children:[Y.jsxs("div",{children:[Y.jsx("p",{className:"text-sm font-semibold text-white",children:"Lite Mode (Mobile Boost)"}),Y.jsx("p",{className:"text-xs text-slate-400",children:"Reduces shadow & reflection cost for smooth frame rates."})]}),Y.jsx("button",{type:"button",onClick:l,className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${s?"bg-emerald-500 text-slate-950":"bg-slate-700 text-slate-200 hover:bg-slate-600"}`,children:s?"ON":"OFF"})]}),Y.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-300 space-y-1.5",children:[Y.jsxs("div",{className:"flex items-center justify-between font-semibold text-white",children:[Y.jsxs("span",{className:"inline-flex items-center gap-1.5",children:[Y.jsx(Zp,{className:"h-3.5 w-3.5 text-amber-400"}),"HQ Secrets Found"]}),Y.jsxs("span",{className:"text-amber-300",children:[y.length," / ",bu.length]})]}),bu.map(nt=>{const wt=y.includes(nt.id);return Y.jsx("p",{className:"text-[11px] text-slate-400",children:wt?`✅ ${nt.name}`:`🔒 Hint: ${nt.hint}`},nt.id)})]}),Y.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-300",children:[Y.jsxs("div",{className:"mb-1 flex items-center gap-1.5 font-semibold text-white",children:[Y.jsx(gC,{className:"h-3.5 w-3.5 text-sky-400"}),"All 4 Phases Complete"]}),Y.jsxs("p",{children:["Adapter: ",Y.jsx("span",{className:"text-emerald-400",children:"Local Mock Mode"})," · Schemas: ",Y.jsx("code",{className:"text-sky-300",children:"src/config/*.json"})]})]})]})]})})]})},Bx=({label:o,side:e,onChange:i})=>{const s=te.useRef(null),l=te.useRef(null),[u,h]=te.useState({x:0,y:0}),d=34,p=(g,m)=>{const x=s.current;if(!x)return;const S=x.getBoundingClientRect(),E=S.left+S.width/2,w=S.top+S.height/2,M=g-E,y=m-w,O=Math.hypot(M,y),L=Math.min(O,d),C=Math.atan2(y,M),H=Math.cos(C)*L,z=Math.sin(C)*L;h({x:H,y:z}),i({x:H/d,y:z/d})},v=()=>{l.current=null,h({x:0,y:0}),i({x:0,y:0})};return Y.jsxs("div",{ref:s,role:"application","aria-label":o,onPointerDown:g=>{g.stopPropagation(),l.current=g.pointerId,g.currentTarget.setPointerCapture(g.pointerId),p(g.clientX,g.clientY)},onPointerMove:g=>{l.current===g.pointerId&&(g.stopPropagation(),p(g.clientX,g.clientY))},onPointerUp:g=>{l.current===g.pointerId&&v()},onPointerCancel:g=>{l.current===g.pointerId&&v()},className:`pointer-events-auto relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-white/25 bg-slate-900/45 backdrop-blur-md shadow-lg ${e==="left"?"ml-2":"mr-2"}`,children:[Y.jsx("div",{className:"h-10 w-10 rounded-full border border-white/40 bg-white/30 shadow-md transition-transform duration-75",style:{transform:`translate(${u.x}px, ${u.y}px)`}}),Y.jsx("span",{className:"pointer-events-none absolute -top-5 text-[10px] font-semibold uppercase tracking-wider text-slate-200/80",children:o})]})},NC=({visible:o,onMoveChange:e,onLookChange:i})=>o?Y.jsxs("div",{className:"pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-3 pb-[calc(16px+env(safe-area-inset-bottom))] md:hidden",children:[Y.jsx(Bx,{label:"Move",side:"left",onChange:e}),Y.jsx(Bx,{label:"Look",side:"right",onChange:i})]}):null,Ix="bot_office_v2_statuses";class UC{constructor(){eu(this,"mode","local-mock");eu(this,"listeners",new Set)}loadStates(){try{const i=localStorage.getItem(Ix);if(i){const s=JSON.parse(i);if(Array.isArray(s)&&s.length>0)return s}}catch{}const e=Al.roster.map(i=>({id:i.id,status:i.defaultStatus,currentTask:i.currentTask,updatedAt:new Date().toISOString()}));return this.saveStates(e),e}saveStates(e){try{localStorage.setItem(Ix,JSON.stringify(e))}catch{}}async getAllBotStatuses(){return this.loadStates()}async updateBotStatus(e,i,s){const l=this.loadStates(),u=new Date().toISOString(),h=l.findIndex(p=>p.id===e),d={id:e,status:i,currentTask:s??(h>=0?l[h].currentTask:"Ready"),updatedAt:u};return h>=0?l[h]=d:l.push(d),this.saveStates(l),this.listeners.forEach(p=>p(l)),d}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}const Fx="bot_office_v2_action_logs";class LC{constructor(){eu(this,"mode","local-mock")}readLogs(){try{const e=localStorage.getItem(Fx);if(!e)return[];const i=JSON.parse(e);return Array.isArray(i)?i:[]}catch{return[]}}async dispatchAction(e,i,s){const l={id:`act-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,botId:e,action:i,note:s,timestamp:new Date().toISOString()},u=[l,...this.readLogs()].slice(0,50);try{localStorage.setItem(Fx,JSON.stringify(u))}catch{}return l}async getRecentLogs(){return this.readLogs()}}const Ei={status:new UC,actions:new LC},Ry="bot_office_v2_owner_office",Dy="bot_office_v2_family_avatars",Ny="bot_office_v2_easter_eggs";function OC(){try{const o=localStorage.getItem(Ny);if(o){const e=JSON.parse(o);return Array.isArray(e)?e:[]}}catch{}return[]}function PC(){try{const o=localStorage.getItem(Ry);if(o)return JSON.parse(o)}catch{}return{deskMaterial:ps.desk.material,rugColor:ps.decor.rugColor,guestChairColor:ps.seating.guestChairColor}}function zC(){try{const o=localStorage.getItem(Dy);if(o)return JSON.parse(o)}catch{}return{ownerPrimaryColor:Uu.ownerAvatar.primaryColor,ownerVisorColor:Uu.ownerAvatar.visorColor,familyBots:Uu.familyBots}}function BC(){const o=te.useRef(null),[e,i]=te.useState("third-person"),[s,l]=te.useState(()=>typeof window<"u"?window.innerWidth<768:!1),[u,h]=te.useState("auto"),[d,p]=te.useState(void 0),[v,g]=te.useState(null),[m,x]=te.useState([]),[S,E]=te.useState([]),[w,M]=te.useState(!1),[y,O]=te.useState(PC),[L,C]=te.useState(zC),[H,z]=te.useState(OC),[P,I]=te.useState({x:0,y:0}),[N,A]=te.useState({x:0,y:0}),F=te.useCallback(G=>{O(G);try{localStorage.setItem(Ry,JSON.stringify(G))}catch{}},[]),Q=te.useCallback(G=>{C(G);try{localStorage.setItem(Dy,JSON.stringify(G))}catch{}},[]);te.useEffect(()=>{let G=!0;Ei.status.getAllBotStatuses().then(vt=>{G&&x(vt)}),Ei.actions.getRecentLogs().then(vt=>{G&&E(vt)});const gt=Ei.status.subscribe(vt=>{G&&x(vt)});return()=>{G=!1,gt()}},[]);const et=te.useCallback(G=>{g(G),G.kind==="easter-egg"&&z(gt=>{if(gt.includes(G.id))return gt;const vt=[...gt,G.id];try{localStorage.setItem(Ny,JSON.stringify(vt))}catch{}return vt})},[]),ht=te.useCallback(async G=>{await Ei.actions.dispatchAction("bot-atlas","ping",`Coffee Break: ${G} brewed!`),await Ei.status.updateBotStatus("bot-atlas","active",`Energized by ${G} — monitoring ops`);const gt=await Ei.actions.getRecentLogs();E(gt)},[]),ut=te.useCallback(G=>{var gt;(gt=o.current)==null||gt.jumpToRoom(G),i(vt=>vt==="overview"?"third-person":vt)},[]),k=te.useCallback(()=>{i(G=>G==="overview"?"third-person":G)},[]),it=te.useCallback(async(G,gt,vt)=>{await Ei.actions.dispatchAction(G,gt,vt),gt==="pause"?await Ei.status.updateBotStatus(G,"paused","Paused from HQ inspector"):gt==="resume"?await Ei.status.updateBotStatus(G,"active","Resumed operations"):gt==="assign-task"&&vt?await Ei.status.updateBotStatus(G,"active",vt):await Ei.status.updateBotStatus(G,"active","Ping acknowledged — standing by");const nt=await Ei.actions.getRecentLogs();E(nt)},[]);return Y.jsxs("div",{className:"relative h-dvh w-screen overflow-hidden bg-slate-950",children:[Y.jsx(Ty,{ref:o,cameraMode:e,liteMode:s,seasonSetting:u,ownerOffice:y,familyAvatars:L,botStates:m,actionLogs:S,moveStick:P,lookStick:N,onRoomChange:p,onInteract:et,onJumpComplete:k,onLookHoldChange:M}),Y.jsx(DC,{cameraMode:e,onCameraModeChange:i,currentRoom:d,liteMode:s,onToggleLiteMode:()=>l(G=>!G),seasonSetting:u,onSeasonChange:h,onJumpToRoom:ut,selectedInteractable:v,onCloseInteractable:()=>g(null),botStates:m,actionLogs:S,lookHoldActive:w,ownerOffice:y,onUpdateOwnerOffice:F,familyAvatars:L,onUpdateFamilyAvatars:Q,discoveredEggs:H,onBrewCoffee:ht,onBotAction:it}),Y.jsx(NC,{visible:e!=="overview"&&!v,onMoveChange:I,onLookChange:A})]})}EM.createRoot(document.getElementById("root")).render(Y.jsx(te.StrictMode,{children:Y.jsx(BC,{})}));
