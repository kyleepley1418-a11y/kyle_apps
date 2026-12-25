var oM=Object.defineProperty;var lM=(o,e,i)=>e in o?oM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var eu=(o,e,i)=>lM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var pd={exports:{}},fl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function cM(){if(v_)return fl;v_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return fl.Fragment=e,fl.jsx=i,fl.jsxs=i,fl}var __;function uM(){return __||(__=1,pd.exports=cM()),pd.exports}var at=uM(),md={exports:{}},fe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function fM(){if(x_)return fe;x_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),m=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(N){return N===null||typeof N!="object"?null:(N=S&&N[S]||N["@@iterator"],typeof N=="function"?N:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function U(N,Q,xt){this.props=N,this.context=Q,this.refs=y,this.updater=xt||w}U.prototype.isReactComponent={},U.prototype.setState=function(N,Q){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Q,"setState")},U.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function L(){}L.prototype=U.prototype;function C(N,Q,xt){this.props=N,this.context=Q,this.refs=y,this.updater=xt||w}var G=C.prototype=new L;G.constructor=C,M(G,U.prototype),G.isPureReactComponent=!0;var z=Array.isArray;function P(){}var F={H:null,A:null,T:null,S:null},D=Object.prototype.hasOwnProperty;function A(N,Q,xt){var ft=xt.ref;return{$$typeof:o,type:N,key:Q,ref:ft!==void 0?ft:null,props:xt}}function H(N,Q){return A(N.type,Q,N.props)}function Z(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function tt(N){var Q={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(xt){return Q[xt]})}var st=/\/+/g;function ot(N,Q){return typeof N=="object"&&N!==null&&N.key!=null?tt(""+N.key):Q.toString(36)}function V(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(P,P):(N.status="pending",N.then(function(Q){N.status==="pending"&&(N.status="fulfilled",N.value=Q)},function(Q){N.status==="pending"&&(N.status="rejected",N.reason=Q)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function B(N,Q,xt,ft,Nt){var It=typeof N;(It==="undefined"||It==="boolean")&&(N=null);var Vt=!1;if(N===null)Vt=!0;else switch(It){case"bigint":case"string":case"number":Vt=!0;break;case"object":switch(N.$$typeof){case o:case e:Vt=!0;break;case g:return Vt=N._init,B(Vt(N._payload),Q,xt,ft,Nt)}}if(Vt)return Nt=Nt(N),Vt=ft===""?"."+ot(N,0):ft,z(Nt)?(xt="",Vt!=null&&(xt=Vt.replace(st,"$&/")+"/"),B(Nt,Q,xt,"",function(xe){return xe})):Nt!=null&&(Z(Nt)&&(Nt=H(Nt,xt+(Nt.key==null||N&&N.key===Nt.key?"":(""+Nt.key).replace(st,"$&/")+"/")+Vt)),Q.push(Nt)),1;Vt=0;var wt=ft===""?".":ft+":";if(z(N))for(var Ut=0;Ut<N.length;Ut++)ft=N[Ut],It=wt+ot(ft,Ut),Vt+=B(ft,Q,xt,It,Nt);else if(Ut=E(N),typeof Ut=="function")for(N=Ut.call(N),Ut=0;!(ft=N.next()).done;)ft=ft.value,It=wt+ot(ft,Ut++),Vt+=B(ft,Q,xt,It,Nt);else if(It==="object"){if(typeof N.then=="function")return B(V(N),Q,xt,ft,Nt);throw Q=String(N),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return Vt}function q(N,Q,xt){if(N==null)return N;var ft=[],Nt=0;return B(N,ft,"","",function(It){return Q.call(xt,It,Nt++)}),ft}function dt(N){if(N._status===-1){var Q=N._result,xt=Q();xt.then(function(ft){(N._status===0||N._status===-1)&&(N._status=1,N._result=ft,xt.status===void 0&&(xt.status="fulfilled",xt.value=ft))},function(ft){(N._status===0||N._status===-1)&&(N._status=2,N._result=ft,xt.status===void 0&&(xt.status="rejected",xt.reason=ft))}),N._status===-1&&(N._status=0,N._result=xt)}if(N._status===1)return N._result.default;throw N._result}var _t=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Ct(N){var Q=F.T,xt={};xt.types=Q!==null?Q.types:null,F.T=xt;try{var ft=N(),Nt=F.S;Nt!==null&&Nt(xt,ft),typeof ft=="object"&&ft!==null&&typeof ft.then=="function"&&ft.then(P,_t)}catch(It){_t(It)}finally{Q!==null&&xt.types!==null&&(Q.types=xt.types),F.T=Q}}function Kt(N){var Q=F.T;if(Q!==null){var xt=Q.types;xt===null?Q.types=[N]:xt.indexOf(N)===-1&&xt.push(N)}else Ct(Kt.bind(null,N))}var he={map:q,forEach:function(N,Q,xt){q(N,function(){Q.apply(this,arguments)},xt)},count:function(N){var Q=0;return q(N,function(){Q++}),Q},toArray:function(N){return q(N,function(Q){return Q})||[]},only:function(N){if(!Z(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return fe.Activity=m,fe.Children=he,fe.Component=U,fe.Fragment=i,fe.Profiler=l,fe.PureComponent=C,fe.StrictMode=s,fe.Suspense=p,fe.ViewTransition=x,fe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,fe.__COMPILER_RUNTIME={__proto__:null,c:function(N){return F.H.useMemoCache(N)}},fe.addTransitionType=Kt,fe.cache=function(N){return function(){return N.apply(null,arguments)}},fe.cacheSignal=function(){return null},fe.cloneElement=function(N,Q,xt){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var ft=M({},N.props),Nt=N.key;if(Q!=null)for(It in Q.key!==void 0&&(Nt=""+Q.key),Q)!D.call(Q,It)||It==="key"||It==="__self"||It==="__source"||It==="ref"&&Q.ref===void 0||(ft[It]=Q[It]);var It=arguments.length-2;if(It===1)ft.children=xt;else if(1<It){for(var Vt=Array(It),wt=0;wt<It;wt++)Vt[wt]=arguments[wt+2];ft.children=Vt}return A(N.type,Nt,ft)},fe.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:u,_context:N},N},fe.createElement=function(N,Q,xt){var ft,Nt={},It=null;if(Q!=null)for(ft in Q.key!==void 0&&(It=""+Q.key),Q)D.call(Q,ft)&&ft!=="key"&&ft!=="__self"&&ft!=="__source"&&(Nt[ft]=Q[ft]);var Vt=arguments.length-2;if(Vt===1)Nt.children=xt;else if(1<Vt){for(var wt=Array(Vt),Ut=0;Ut<Vt;Ut++)wt[Ut]=arguments[Ut+2];Nt.children=wt}if(N&&N.defaultProps)for(ft in Vt=N.defaultProps,Vt)Nt[ft]===void 0&&(Nt[ft]=Vt[ft]);return A(N,It,Nt)},fe.createRef=function(){return{current:null}},fe.forwardRef=function(N){return{$$typeof:d,render:N}},fe.isValidElement=Z,fe.lazy=function(N){return{$$typeof:g,_payload:{_status:-1,_result:N},_init:dt}},fe.memo=function(N,Q){return{$$typeof:v,type:N,compare:Q===void 0?null:Q}},fe.startTransition=Ct,fe.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},fe.use=function(N){return F.H.use(N)},fe.useActionState=function(N,Q,xt){return F.H.useActionState(N,Q,xt)},fe.useCallback=function(N,Q){return F.H.useCallback(N,Q)},fe.useContext=function(N){return F.H.useContext(N)},fe.useDebugValue=function(){},fe.useDeferredValue=function(N,Q){return F.H.useDeferredValue(N,Q)},fe.useEffect=function(N,Q){return F.H.useEffect(N,Q)},fe.useEffectEvent=function(N){return F.H.useEffectEvent(N)},fe.useId=function(){return F.H.useId()},fe.useImperativeHandle=function(N,Q,xt){return F.H.useImperativeHandle(N,Q,xt)},fe.useInsertionEffect=function(N,Q){return F.H.useInsertionEffect(N,Q)},fe.useLayoutEffect=function(N,Q){return F.H.useLayoutEffect(N,Q)},fe.useMemo=function(N,Q){return F.H.useMemo(N,Q)},fe.useOptimistic=function(N,Q){return F.H.useOptimistic(N,Q)},fe.useReducer=function(N,Q,xt){return F.H.useReducer(N,Q,xt)},fe.useRef=function(N){return F.H.useRef(N)},fe.useState=function(N){return F.H.useState(N)},fe.useSyncExternalStore=function(N,Q,xt){return F.H.useSyncExternalStore(N,Q,xt)},fe.useTransition=function(){return F.H.useTransition()},fe.version="19.3.1",fe}var y_;function jp(){return y_||(y_=1,md.exports=fM()),md.exports}var re=jp(),gd={exports:{}},hl={},vd={exports:{}},_d={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function hM(){return S_||(S_=1,(function(o){function e(V,B){var q=V.length;V.push(B);t:for(;0<q;){var dt=q-1>>>1,_t=V[dt];if(0<l(_t,B))V[dt]=B,V[q]=_t,q=dt;else break t}}function i(V){return V.length===0?null:V[0]}function s(V){if(V.length===0)return null;var B=V[0],q=V.pop();if(q!==B){V[0]=q;t:for(var dt=0,_t=V.length,Ct=_t>>>1;dt<Ct;){var Kt=2*(dt+1)-1,he=V[Kt],N=Kt+1,Q=V[N];if(0>l(he,q))N<_t&&0>l(Q,he)?(V[dt]=Q,V[N]=q,dt=N):(V[dt]=he,V[Kt]=q,dt=Kt);else if(N<_t&&0>l(Q,q))V[dt]=Q,V[N]=q,dt=N;else break t}}return B}function l(V,B){var q=V.sortIndex-B.sortIndex;return q!==0?q:V.id-B.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],v=[],g=1,m=null,x=3,S=!1,E=!1,w=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function C(V){for(var B=i(v);B!==null;){if(B.callback===null)s(v);else if(B.startTime<=V)s(v),B.sortIndex=B.expirationTime,e(p,B);else break;B=i(v)}}function G(V){if(w=!1,C(V),!E)if(i(p)!==null)E=!0,z||(z=!0,Z());else{var B=i(v);B!==null&&ot(G,B.startTime-V)}}var z=!1,P=-1,F=5,D=-1;function A(){return M?!0:!(o.unstable_now()-D<F)}function H(){if(M=!1,z){var V=o.unstable_now();D=V;var B=!0;try{t:{E=!1,w&&(w=!1,U(P),P=-1),S=!0;var q=x;try{e:{for(C(V),m=i(p);m!==null&&!(m.expirationTime>V&&A());){var dt=m.callback;if(typeof dt=="function"){m.callback=null,x=m.priorityLevel;var _t=dt(m.expirationTime<=V);if(V=o.unstable_now(),typeof _t=="function"){m.callback=_t,C(V),B=!0;break e}m===i(p)&&s(p),C(V)}else s(p);m=i(p)}if(m!==null)B=!0;else{var Ct=i(v);Ct!==null&&ot(G,Ct.startTime-V),B=!1}}break t}finally{m=null,x=q,S=!1}B=void 0}}finally{B?Z():z=!1}}}var Z;if(typeof L=="function")Z=function(){L(H)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,st=tt.port2;tt.port1.onmessage=H,Z=function(){st.postMessage(null)}}else Z=function(){y(H,0)};function ot(V,B){P=y(function(){V(o.unstable_now())},B)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(V){V.callback=null},o.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<V?Math.floor(1e3/V):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(V){switch(x){case 1:case 2:case 3:var B=3;break;default:B=x}var q=x;x=B;try{return V()}finally{x=q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(V,B){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var q=x;x=V;try{return B()}finally{x=q}},o.unstable_scheduleCallback=function(V,B,q){var dt=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?dt+q:dt):q=dt,V){case 1:var _t=-1;break;case 2:_t=250;break;case 5:_t=1073741823;break;case 4:_t=1e4;break;default:_t=5e3}return _t=q+_t,V={id:g++,callback:B,priorityLevel:V,startTime:q,expirationTime:_t,sortIndex:-1},q>dt?(V.sortIndex=q,e(v,V),i(p)===null&&V===i(v)&&(w?(U(P),P=-1):w=!0,ot(G,q-dt))):(V.sortIndex=_t,e(p,V),E||S||(E=!0,z||(z=!0,Z()))),V},o.unstable_shouldYield=A,o.unstable_wrapCallback=function(V){var B=x;return function(){var q=x;x=B;try{return V.apply(this,arguments)}finally{x=q}}}})(_d)),_d}var M_;function dM(){return M_||(M_=1,vd.exports=hM()),vd.exports}var xd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var E_;function pM(){if(E_)return On;E_=1;var o=jp();function e(g){var m="https://react.dev/errors/"+g;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)m+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+g+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(g,m,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:g,containerInfo:m,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(g,m){if(g==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(g){return{$$typeof:u,_reason:g}},On.createPortal=function(g,m){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(e(299));return d(g,m,null,x)},On.flushSync=function(g){var m=p.T,x=s.p;try{if(p.T=null,s.p=2,g)return g()}finally{p.T=m,s.p=x,s.d.f()}},On.preconnect=function(g,m){typeof g=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(g,m))},On.prefetchDNS=function(g){typeof g=="string"&&s.d.D(g)},On.preinit=function(g,m){if(typeof g=="string"&&m&&typeof m.as=="string"){var x=m.as,S=v(x,m.crossOrigin),E=typeof m.integrity=="string"?m.integrity:void 0,w=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;x==="style"?s.d.S(g,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:w}):x==="script"&&s.d.X(g,{crossOrigin:S,integrity:E,fetchPriority:w,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},On.preinitModule=function(g,m){if(typeof g=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var x=v(m.as,m.crossOrigin);s.d.M(g,{crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}}else m==null&&s.d.M(g)},On.preload=function(g,m){if(typeof g=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var x=m.as,S=v(x,m.crossOrigin);s.d.L(g,x,{crossOrigin:S,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},On.preloadModule=function(g,m){if(typeof g=="string")if(m){var x=v(m.as,m.crossOrigin);s.d.m(g,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:x,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0})}else s.d.m(g)},On.requestFormReset=function(g){s.d.r(g)},On.unstable_batchedUpdates=function(g,m){return g(m)},On.useFormState=function(g,m,x){return p.H.useFormState(g,m,x)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var b_;function mM(){if(b_)return xd.exports;b_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xd.exports=pM(),xd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function gM(){if(T_)return hl;T_=1;var o=dM(),e=jp(),i=mM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function u(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(u(t)!==t)throw Error(s(188))}function v(t){var n=t.alternate;if(!n){if(n=u(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),t;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var _=!1,b=c.child;b;){if(b===a){_=!0,a=c,r=f;break}if(b===r){_=!0,r=c,a=f;break}b=b.sibling}if(!_){for(b=f.child;b;){if(b===a){_=!0,a=f,r=c;break}if(b===r){_=!0,r=f,a=c;break}b=b.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function g(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=g(t),n!==null)return n;t=t.sibling}return null}function m(t,n,a,r,c,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,c,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&m(t.child,n,a,r,c,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||w(n,t,a.child,{foundSelf:!1}),n}function w(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&w(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function L(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function C(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var r=0,c=t;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)t=a(t),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,F=Symbol.for("react.element"),D=Symbol.for("react.transitional.element"),A=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),Z=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),st=Symbol.for("react.consumer"),ot=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),B=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),dt=Symbol.for("react.memo"),_t=Symbol.for("react.lazy"),Ct=Symbol.for("react.activity"),Kt=Symbol.for("react.legacy_hidden"),he=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),xt=Symbol.iterator;function ft(t){return t===null||typeof t!="object"?null:(t=xt&&t[xt]||t["@@iterator"],typeof t=="function"?t:null)}var Nt=Symbol.for("react.client.reference");function It(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Nt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case tt:return"Profiler";case Z:return"StrictMode";case B:return"Suspense";case q:return"SuspenseList";case Ct:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case A:return"Portal";case ot:return t.displayName||"Context";case st:return(t._context.displayName||"Context")+".Consumer";case V:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case dt:return n=t.displayName||null,n!==null?n:It(t.type)||"Memo";case _t:n=t._payload,t=t._init;try{return It(t(n))}catch{}}return null}var Vt=Array.isArray,wt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ut=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe={pending:!1,data:null,method:null,action:null},X=[],At=-1;function zt(t){return{current:t}}function Ft(t){0>At||(t.current=X[At],X[At]=null,At--)}function pt(t,n){At++,X[At]=t.current,t.current=n}var ie=zt(null),Ot=zt(null),O=zt(null),T=zt(null);function nt(t,n){switch(pt(O,n),pt(Ot,t),pt(ie,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Av(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Av(n),t=wv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ft(ie),pt(ie,t)}function mt(){Ft(ie),Ft(Ot),Ft(O)}function Et(t){var n=t.memoizedState;n!==null&&(Gr._currentValue=n.memoizedState,pt(T,t)),n=ie.current;var a=wv(n,t.type);n!==a&&(pt(Ot,t),pt(ie,a))}function yt(t){Ot.current===t&&(Ft(ie),Ft(Ot)),T.current===t&&(Ft(T),Gr._currentValue=xe)}var bt,Rt;function Dt(t){if(bt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);bt=n&&n[1]||"",Rt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+bt+t+Rt}var Lt=!1;function Mt(t,n){if(!t||Lt)return"";Lt=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Ht){var j=Ht}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Ht){j=Ht}vt=!1;try{var rt=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(rt!==void 0?Object.defineProperty(t.prototype,"props",rt):delete t.prototype.props)}}}else{try{throw Error()}catch(Ht){j=Ht}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Ht){if(Ht&&j&&typeof Ht.stack=="string")return[Ht.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],b=f[1];if(_&&b){var I=_.split(`
`),J=b.split(`
`);for(c=r=0;r<I.length&&!I[r].includes("DetermineComponentFrameRoot");)r++;for(;c<J.length&&!J[c].includes("DetermineComponentFrameRoot");)c++;if(r===I.length||c===J.length)for(r=I.length-1,c=J.length-1;1<=r&&0<=c&&I[r]!==J[c];)c--;for(;1<=r&&0<=c;r--,c--)if(I[r]!==J[c]){if(r!==1||c!==1)do if(r--,c--,0>c||I[r]!==J[c]){var lt=`
`+I[r].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=r&&0<=c);break}}}finally{Lt=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Dt(a):""}function qt(t,n){switch(t.tag){case 26:case 27:case 5:return Dt(t.type);case 16:return Dt("Lazy");case 13:return t.child!==n&&n!==null?Dt("Suspense Fallback"):Dt("Suspense");case 19:return Dt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Dt("Activity");case 30:return Dt("ViewTransition");default:return""}}function $t(t){try{var n="",a=null;do n+=qt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ae=Object.prototype.hasOwnProperty,jt=o.unstable_scheduleCallback,ge=o.unstable_cancelCallback,de=o.unstable_shouldYield,Pe=o.unstable_requestPaint,W=o.unstable_now,kt=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,St=o.unstable_UserBlockingPriority,Xt=o.unstable_NormalPriority,Wt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,en=o.log,yn=o.unstable_setDisableYieldValue,Re=null,Je=null;function Sn(t){if(typeof en=="function"&&yn(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(Re,t)}catch{}}var Bn=Math.clz32?Math.clz32:yo,Ul=Math.log,ta=Math.LN2;function yo(t){return t>>>=0,t===0?32:31-(Ul(t)/ta|0)|0}var _s=256,xs=262144,ea=4194304;function zi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function na(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var c=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~f,r!==0?c=zi(r):(_&=b,_!==0?c=zi(_):a||(a=b&~t,a!==0&&(c=zi(a))))):(b=r&~f,b!==0?c=zi(b):_!==0?c=zi(_):a||(a=r&~t,a!==0&&(c=zi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function So(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-Bn(a),c=1<<r;n|=t[r],a&=~c}return n}function Gu(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ll(){var t=ea;return ea<<=1,(ea&62914560)===0&&(ea=4194304),t}function Mo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ys(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Vu(t,n,a,r,c,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,I=t.expirationTimes,J=t.hiddenUpdates;for(a=_&~a;0<a;){var lt=31-Bn(a),vt=1<<lt;b[lt]=0,I[lt]=-1;var j=J[lt];if(j!==null)for(J[lt]=null,lt=0;lt<j.length;lt++){var rt=j[lt];rt!==null&&(rt.lane&=-536870913)}a&=~vt}r!==0&&Ol(t,r,0),f!==0&&c===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Ol(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-Bn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function R(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-Bn(a),c=1<<r;c&n|t[r]&n&&(t[r]|=n),a&=~c}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:ct(a),(a&(t.suspendedLanes|n))!==0?0:a}function ct(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function et(){var t=Ut.p;return t!==0?t:(t=window.event,t===void 0?32:u_(t.type))}function Tt(t,n){var a=Ut.p;try{return Ut.p=t,n()}finally{Ut.p=a}}var Bt=Math.random().toString(36).slice(2),Pt="__reactFiber$"+Bt,Gt="__reactProps$"+Bt,le="__reactContainer$"+Bt,ue="__reactEvents$"+Bt,se="__reactListeners$"+Bt,De="__reactHandles$"+Bt,Ue="__reactResources$"+Bt,Ze="__reactMarker$"+Bt,qe="__reactLoad$"+Bt;function Ee(t){delete t[Pt],delete t[Gt],delete t[se],delete t[De]}function ee(t){var n;if(n=t[Pt])return n;for(var a=t.parentNode;a;){if(n=a[le]||a[Pt]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Xv(t);t!==null;){if(a=t[Pt])return a;t=Xv(t)}return n}t=a,a=t.parentNode}return null}function nn(t){if(t=t[Pt]||t[le]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ae(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Mn(t){var n=t[Ue];return n||(n=t[Ue]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function $e(t){t[Ze]=!0}function In(t){t[qe]=void 0}var Ua=new Set,We={};function un(t,n){gn(t,n),gn(t+"Capture",n)}function gn(t,n){for(We[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Cn={},ar={};function ia(t){return ae.call(ar,t)?!0:ae.call(Cn,t)?!1:wn.test(t)?ar[t]=!0:(Cn[t]=!0,!1)}var Le=!1;function hm(){var t=Le;return Le=!1,t}function Pl(t,n,a){if(ia(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function zl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function aa(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function dm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function wy(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function ku(t){if(!t._valueTracker){var n=dm(t)?"checked":"value";t._valueTracker=wy(t,n,""+t[n])}}function pm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=dm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Cy=/[\n"\\]/g;function di(t){return t.replace(Cy,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xu(t,n,a,r,c,f,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?qu(t,ni(t.value)):qu(t,ni(n)):a!=null?qu(t,ni(a)):r!=null&&t.removeAttribute("value"),c==null&&f!=null&&(t.defaultChecked=!!f),c!=null&&(t.checked=c&&typeof c!="function"&&typeof c!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+ni(b):t.removeAttribute("name")}function mm(t,n,a,r,c,f,_,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){ku(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),ku(t)}function qu(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function sr(t,n,a,r){if(t=t.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<t.length;a++)c=n.hasOwnProperty("$"+t[a].value),t[a].selected!==c&&(t[a].selected=c),c&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,c=0;c<t.length;c++){if(t[c].value===a){t[c].selected=!0,r&&(t[c].defaultSelected=!0);return}n!==null||t[c].disabled||(n=t[c])}n!==null&&(n.selected=!0)}}function gm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function vm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Vt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),ku(t)}function rr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ry=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function _m(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Ry.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function xm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(_m(t,c,r),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&_m(t,f,n[f])}function Wu(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Dy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ny=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return Ny.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Bi(){}var Yu=null;function ju(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var or=null,lr=null;function ym(t){var n=nn(t);if(n&&(t=n.stateNode)){var a=t[Gt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Xu(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var c=r[Gt]||null;if(!c)throw Error(s(90));Xu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&pm(r)}break t;case"textarea":gm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&sr(t,!!a.multiple,n,!1)}}}var Zu=!1;function Sm(t,n,a){if(Zu)return t(n,a);Zu=!0;try{var r=t(n);return r}finally{if(Zu=!1,(or!==null||lr!==null)&&(Bc(),or&&(n=or,t=lr,lr=or=null,ym(n),t)))for(n=0;n<t.length;n++)ym(t[n])}}function Eo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Gt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var sa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ku=!1;if(sa)try{var bo={};Object.defineProperty(bo,"passive",{get:function(){Ku=!0}}),window.addEventListener("test",bo,bo),window.removeEventListener("test",bo,bo)}catch{Ku=!1}var La=null,Qu=null,Il=null;function Mm(){if(Il)return Il;var t,n=Qu,a=n.length,r,c="value"in La?La.value:La.textContent,f=c.length;for(t=0;t<a&&n[t]===c[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===c[f-r];r++);return Il=c.slice(t,1<r?1-r:void 0)}function Fl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function Em(){return!1}function kn(t){function n(a,r,c,f,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Hl:Em,this.isPropagationStopped=Em,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=kn(Oa),To=P({},Oa,{view:0,detail:0}),Uy=kn(To),Ju,$u,Ao,Vl=P({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ao&&(Ao&&t.type==="mousemove"?(Ju=t.screenX-Ao.screenX,$u=t.screenY-Ao.screenY):$u=Ju=0,Ao=t),Ju)},movementY:function(t){return"movementY"in t?t.movementY:$u}}),bm=kn(Vl),Ly=P({},Vl,{dataTransfer:0}),Oy=kn(Ly),Py=P({},To,{relatedTarget:0}),tf=kn(Py),zy=P({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),By=kn(zy),Iy=P({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Fy=kn(Iy),Hy=P({},Oa,{data:0}),Tm=kn(Hy),Gy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ky={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Xy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=ky[t])?!!n[t]:!1}function ef(){return Xy}var qy=P({},To,{key:function(t){if(t.key){var n=Gy[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Fl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Vy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(t){return t.type==="keypress"?Fl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Fl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Wy=kn(qy),Yy=P({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Am=kn(Yy),jy=P({},Oa,{submitter:0}),Zy=kn(jy),Ky=P({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),Qy=kn(Ky),Jy=P({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),$y=kn(Jy),tS=P({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),eS=kn(tS),nS=P({},Oa,{newState:0,oldState:0,source:0}),iS=kn(nS),aS=[9,13,27,32],nf=sa&&"CompositionEvent"in window,wo=null;sa&&"documentMode"in document&&(wo=document.documentMode);var sS=sa&&"TextEvent"in window&&!wo,wm=sa&&(!nf||wo&&8<wo&&11>=wo),Cm=" ",Rm=!1;function Dm(t,n){switch(t){case"keyup":return aS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Nm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var cr=!1;function rS(t,n){switch(t){case"compositionend":return Nm(n);case"keypress":return n.which!==32?null:(Rm=!0,Cm);case"textInput":return t=n.data,t===Cm&&Rm?null:t;default:return null}}function oS(t,n){if(cr)return t==="compositionend"||!nf&&Dm(t,n)?(t=Mm(),Il=Qu=La=null,cr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return wm&&n.locale!=="ko"?null:n.data;default:return null}}var lS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Um(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!lS[t.type]:n==="textarea"}function Lm(t,n,a,r){or?lr?lr.push(r):lr=[r]:or=r,n=kc(n,"onChange"),0<n.length&&(a=new Gl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Co=null,Ro=null;function cS(t){yv(t,0)}function kl(t){var n=Ae(t);if(pm(n))return t}function Om(t,n){if(t==="change")return n}var Pm=!1;if(sa){var af;if(sa){var sf="oninput"in document;if(!sf){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),sf=typeof zm.oninput=="function"}af=sf}else af=!1;Pm=af&&(!document.documentMode||9<document.documentMode)}function Bm(){Co&&(Co.detachEvent("onpropertychange",Im),Ro=Co=null)}function Im(t){if(t.propertyName==="value"&&kl(Ro)){var n=[];Lm(n,Ro,t,ju(t)),Sm(cS,n)}}function uS(t,n,a){t==="focusin"?(Bm(),Co=n,Ro=a,Co.attachEvent("onpropertychange",Im)):t==="focusout"&&Bm()}function fS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(Ro)}function hS(t,n){if(t==="click")return kl(n)}function dS(t,n){if(t==="input"||t==="change")return kl(n)}function pS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:pS;function Do(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ae.call(n,c)||!ii(t[c],n[c]))return!1}return!0}function rf(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Fm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Hm(t,n){var a=Fm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Fm(a)}}function Gm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Gm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Vm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=rf(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=rf(t.document)}return n}function of(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var mS=sa&&"documentMode"in document&&11>=document.documentMode,ur=null,lf=null,No=null,cf=!1;function km(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;cf||ur==null||ur!==rf(r)||(r=ur,"selectionStart"in r&&of(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),No&&Do(No,r)||(No=r,r=kc(lf,"onSelect"),0<r.length&&(n=new Gl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ur)))}function Ss(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var fr={animationend:Ss("Animation","AnimationEnd"),animationiteration:Ss("Animation","AnimationIteration"),animationstart:Ss("Animation","AnimationStart"),transitionrun:Ss("Transition","TransitionRun"),transitionstart:Ss("Transition","TransitionStart"),transitioncancel:Ss("Transition","TransitionCancel"),transitionend:Ss("Transition","TransitionEnd")},uf={},Xm={};sa&&(Xm=document.createElement("div").style,"AnimationEvent"in window||(delete fr.animationend.animation,delete fr.animationiteration.animation,delete fr.animationstart.animation),"TransitionEvent"in window||delete fr.transitionend.transition);function Ms(t){if(uf[t])return uf[t];if(!fr[t])return t;var n=fr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Xm)return uf[t]=n[a];return t}var qm=Ms("animationend"),Wm=Ms("animationiteration"),Ym=Ms("animationstart"),gS=Ms("transitionrun"),vS=Ms("transitionstart"),_S=Ms("transitioncancel"),jm=Ms("transitionend"),Zm=new Map,ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ff.push("scrollEnd");function bi(t,n){Zm.set(t,n),un(n,[t])}var xS=0;function ra(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ci.identifierPrefix;var a=xS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Km(t){if(t==null||typeof t=="string")return t;var n=null,a=Nr;if(a!==null)for(var r=0;r<a.length;r++){var c=t[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??t.default}function oa(t,n){return t=Km(t),n=Km(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],hr=0,hf=0;function ql(){for(var t=hr,n=hf=hr=0;n<t;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var c=pi[n];pi[n++]=null;var f=pi[n];if(pi[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}f!==0&&Qm(a,c,f)}}function Wl(t,n,a,r){pi[hr++]=t,pi[hr++]=n,pi[hr++]=a,pi[hr++]=r,hf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function df(t,n,a,r){return Wl(t,n,a,r),Yl(t)}function Es(t,n){return Wl(t,null,null,n),Yl(t)}function Qm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(c=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,c&&n!==null&&(c=31-Bn(a),t=f.hiddenUpdates,r=t[c],r===null?t[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Yl(t){if(50<$o)throw $o=0,zc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var dr={};function yS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new yS(t,n,a,r)}function pf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function la(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Jm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function jl(t,n,a,r,c,f){var _=0;if(r=t,typeof r=="function")pf(r)&&(_=1);else if(typeof r=="string")_=j1(t,a,ie.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ct:return t=Zn(31,a,n,c),t.elementType=Ct,t.lanes=f,t;case H:return bs(a.children,c,f,n);case Z:_=8,c|=24;break;case tt:return t=Zn(12,a,n,c|2),t.elementType=tt,t.lanes=f,t;case B:return t=Zn(13,a,n,c),t.elementType=B,t.lanes=f,t;case q:return t=Zn(19,a,n,c),t.elementType=q,t.lanes=f,t;case Kt:case N:return t=c|32,t=Zn(30,a,n,t),t.elementType=N,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ot:_=10;break t;case st:_=9;break t;case V:_=11;break t;case dt:_=14;break t;case _t:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,c),n.elementType=t,n.type=r,n.lanes=f,n}function bs(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function mf(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function $m(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function gf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var t0=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=t0.get(t);return a!==void 0?a:(n={value:t,source:n,stack:$t(n)},t0.set(t,n),n)}return{value:t,source:n,stack:$t(n)}}var pr=[],mr=0,Zl=null,Uo=0,gi=[],vi=0,Pa=null,Ii=1,Fi="";function ca(t,n){pr[mr++]=Uo,pr[mr++]=Zl,Zl=t,Uo=n}function e0(t,n,a){gi[vi++]=Ii,gi[vi++]=Fi,gi[vi++]=Pa,Pa=t;var r=Ii;t=Fi;var c=32-Bn(r)-1;r&=~(1<<c),a+=1;var f=32-Bn(n)+c;if(30<f){var _=c-c%5;f=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Ii=1<<32-Bn(n)+c|a<<c|r,Fi=f+t}else Ii=1<<f|a<<c|r,Fi=t}function Kl(t){t.return!==null&&(ca(t,1),e0(t,1,0))}function vf(t){for(;t===Zl;)Zl=pr[--mr],pr[mr]=null,Uo=pr[--mr],pr[mr]=null;for(;t===Pa;)Pa=gi[--vi],gi[vi]=null,Fi=gi[--vi],gi[vi]=null,Ii=gi[--vi],gi[vi]=null}function n0(t,n){gi[vi++]=Ii,gi[vi++]=Fi,gi[vi++]=Pa,Ii=n.id,Fi=n.overflow,Pa=t}var En=null,Ke=null,ye=!1,za=null,_i=!1,_f=Error(s(519));function Ba(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(mi(n,t)),_f}function i0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Pt]=t,n[Gt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<el.length;a++)Te(el[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),mm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),vm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||bv(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||Ba(t,!0)}function Ql(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:En=En.return}}function gr(t){if(t!==En)return!1;if(!ye)return Ql(t),ye=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jh(t.type,t.memoizedProps)),a=!a),a&&Ke&&Ba(t),Ql(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=kv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ke=kv(t)}else n===27?(n=Ke,$a(t.type)?(t=id,id=null,Ke=t):Ke=n):Ke=En?yi(t.stateNode.nextSibling):null;return!0}function Ts(){Ke=En=null,ye=!1}function xf(){var t=za;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),za=null),t}function Lo(t){za===null?za=[t]:za.push(t)}var yf=zt(null),As=null,ua=null;function Ia(t,n,a){pt(yf,n._currentValue),n._currentValue=a}function fa(t){t._currentValue=yf.current,Ft(yf)}function Jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function Sf(t,n,a,r){var c=t.child;for(c!==null&&(c.return=t);c!==null;){var f=c.dependencies;if(f!==null){var _=c.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=c;for(var I=0;I<n.length;I++)if(b.context===n[I]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),Jl(f.return,a,t),r||(_=null);break t}f=b.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Jl(_,a,t),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),Jl(c.return,a,t),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===t){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function ws(t,n,a,r){t=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var b=c.type;ii(c.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(c===T.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(t!==null?t.push(Gr):t=[Gr])}c=c.return}return t!==null&&Sf(n,t,a,r),n.flags|=262144,t!==null}function $l(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Cs(t){As=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Rn(t){return a0(As,t)}function tc(t,n){return As===null&&Cs(t),a0(t,n)}function a0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var SS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},MS=o.unstable_scheduleCallback,ES=o.unstable_NormalPriority,fn={$$typeof:ot,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mf(){return{controller:new SS,data:new Map,refCount:0}}function Oo(t){t.refCount--,t.refCount===0&&MS(ES,function(){t.controller.abort()})}function s0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Po=null;function bS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var zo=null,Ef=0,Rs=0,vr=null;function TS(t,n){if(zo===null){var a=zo=[];Ef=0,Rs=Fh(),vr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Ef++,n.then(r0,r0),n}function r0(){if(--Ef===0&&(Po=null,zo!==null)){vr!==null&&(vr.status="fulfilled");var t=zo;zo=null,Rs=0,vr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function AS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var o0=wt.S;wt.S=function(t,n){if($g=W(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&TS(t,n),Po!==null)for(var a=Pr;a!==null;)s0(a,Po),a=a.next;if(a=t.types,a!==null){for(var r=Pr;r!==null;)s0(r,a),r=r.next;if(Rs!==0){r=Po,r===null&&(r=Po=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}o0!==null&&o0(t,n)};var Ds=zt(null);function bf(){var t=Ds.current;return t!==null?t:Ye.pooledCache}function ec(t,n){n===null?pt(Ds,Ds.current):pt(Ds,n.pool)}function l0(){var t=bf();return t===null?null:{parent:fn._currentValue,pool:t}}var _r=Error(s(460)),Tf=Error(s(474)),nc=Error(s(542)),ic={then:function(){}};function c0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function u0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,h0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,h0(t),t}throw Us=n,_r}}function Ns(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Us=a,_r):a}}var Us=null;function f0(){if(Us===null)throw Error(s(459));var t=Us;return Us=null,t}function h0(t){if(t===_r||t===nc)throw Error(s(483))}var xr=null,Bo=0;function ac(t){var n=Bo;return Bo+=1,xr===null&&(xr=[]),u0(xr,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function sc(t,n){throw n.$$typeof===F?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function d0(t){function n(K,k){if(t){var it=K.deletions;it===null?(K.deletions=[k],K.flags|=16):it.push(k)}}function a(K,k){if(!t)return null;for(;k!==null;)n(K,k),k=k.sibling;return null}function r(K){for(var k=new Map;K!==null;)K.key===null?k.set(K.index,K):k.set(K.key,K),K=K.sibling;return k}function c(K,k){return K=la(K,k),K.index=0,K.sibling=null,K}function f(K,k,it){return K.index=it,t?(it=K.alternate,it!==null?(it=it.index,it<k?(K.flags|=2,k):it):(K.flags|=134217730,k)):(K.flags|=1048576,k)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function b(K,k,it,gt){return k===null||k.tag!==6?(k=mf(it,K.mode,gt),k.return=K,k):(k=c(k,it),k.return=K,k)}function I(K,k,it,gt){var Qt=it.type;return Qt===H?(K=lt(K,k,it.props.children,gt,it.key),Fa(K,it),K):k!==null&&(k.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===_t&&Ns(Qt)===k.type)?(k=c(k,it.props),Fa(k,it),k.return=K,k):(k=jl(it.type,it.key,it.props,null,K.mode,gt),Fa(k,it),k.return=K,k)}function J(K,k,it,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==it.containerInfo||k.stateNode.implementation!==it.implementation?(k=gf(it,K.mode,gt),k.return=K,k):(k=c(k,it.children||[]),k.return=K,k)}function lt(K,k,it,gt,Qt){return k===null||k.tag!==7?(k=bs(it,K.mode,gt,Qt),k.return=K,k):(k=c(k,it),k.return=K,k)}function vt(K,k,it){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=mf(""+k,K.mode,it),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case D:return it=jl(k.type,k.key,k.props,null,K.mode,it),Fa(it,k),it.return=K,it;case A:return k=gf(k,K.mode,it),k.return=K,k;case _t:return k=Ns(k),vt(K,k,it)}if(Vt(k)||ft(k))return k=bs(k,K.mode,it,null),k.return=K,k;if(typeof k.then=="function")return vt(K,ac(k),it);if(k.$$typeof===ot)return vt(K,tc(K,k),it);sc(K,k)}return null}function j(K,k,it,gt){var Qt=k!==null?k.key:null;if(typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint")return Qt!==null?null:b(K,k,""+it,gt);if(typeof it=="object"&&it!==null){switch(it.$$typeof){case D:return it.key===Qt?I(K,k,it,gt):null;case A:return it.key===Qt?J(K,k,it,gt):null;case _t:return it=Ns(it),j(K,k,it,gt)}if(Vt(it)||ft(it))return Qt!==null?null:lt(K,k,it,gt,null);if(typeof it.then=="function")return j(K,k,ac(it),gt);if(it.$$typeof===ot)return j(K,k,tc(K,it),gt);sc(K,it)}return null}function rt(K,k,it,gt,Qt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(it)||null,b(k,K,""+gt,Qt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case D:return K=K.get(gt.key===null?it:gt.key)||null,I(k,K,gt,Qt);case A:return K=K.get(gt.key===null?it:gt.key)||null,J(k,K,gt,Qt);case _t:return gt=Ns(gt),rt(K,k,it,gt,Qt)}if(Vt(gt)||ft(gt))return K=K.get(it)||null,lt(k,K,gt,Qt,null);if(typeof gt.then=="function")return rt(K,k,it,ac(gt),Qt);if(gt.$$typeof===ot)return rt(K,k,it,tc(k,gt),Qt);sc(k,gt)}return null}function Ht(K,k,it,gt){for(var Qt=null,Ce=null,ne=k,ce=k=0,pn=null;ne!==null&&ce<it.length;ce++){ne.index>ce?(pn=ne,ne=null):pn=ne.sibling;var Ne=j(K,ne,it[ce],gt);if(Ne===null){ne===null&&(ne=pn);break}t&&ne&&Ne.alternate===null&&n(K,ne),k=f(Ne,k,ce),Ce===null?Qt=Ne:Ce.sibling=Ne,Ce=Ne,ne=pn}if(ce===it.length)return a(K,ne),ye&&ca(K,ce),Qt;if(ne===null){for(;ce<it.length;ce++)ne=vt(K,it[ce],gt),ne!==null&&(k=f(ne,k,ce),Ce===null?Qt=ne:Ce.sibling=ne,Ce=ne);return ye&&ca(K,ce),Qt}for(ne=r(ne);ce<it.length;ce++)pn=rt(ne,K,ce,it[ce],gt),pn!==null&&(t&&(Ne=pn.alternate,Ne!==null&&ne.delete(Ne.key===null?ce:Ne.key)),k=f(pn,k,ce),Ce===null?Qt=pn:Ce.sibling=pn,Ce=pn);return t&&ne.forEach(function(as){return n(K,as)}),ye&&ca(K,ce),Qt}function te(K,k,it,gt){if(it==null)throw Error(s(151));for(var Qt=null,Ce=null,ne=k,ce=k=0,pn=null,Ne=it.next();ne!==null&&!Ne.done;ce++,Ne=it.next()){ne.index>ce?(pn=ne,ne=null):pn=ne.sibling;var as=j(K,ne,Ne.value,gt);if(as===null){ne===null&&(ne=pn);break}t&&ne&&as.alternate===null&&n(K,ne),k=f(as,k,ce),Ce===null?Qt=as:Ce.sibling=as,Ce=as,ne=pn}if(Ne.done)return a(K,ne),ye&&ca(K,ce),Qt;if(ne===null){for(;!Ne.done;ce++,Ne=it.next())Ne=vt(K,Ne.value,gt),Ne!==null&&(k=f(Ne,k,ce),Ce===null?Qt=Ne:Ce.sibling=Ne,Ce=Ne);return ye&&ca(K,ce),Qt}for(ne=r(ne);!Ne.done;ce++,Ne=it.next())Ne=rt(ne,K,ce,Ne.value,gt),Ne!==null&&(t&&(pn=Ne.alternate,pn!==null&&ne.delete(pn.key===null?ce:pn.key)),k=f(Ne,k,ce),Ce===null?Qt=Ne:Ce.sibling=Ne,Ce=Ne);return t&&ne.forEach(function(rM){return n(K,rM)}),ye&&ca(K,ce),Qt}function me(K,k,it,gt){if(typeof it=="object"&&it!==null&&it.type===H&&it.key===null&&it.props.ref===void 0&&(it=it.props.children),typeof it=="object"&&it!==null){switch(it.$$typeof){case D:t:{for(var Qt=it.key;k!==null;){if(k.key===Qt){if(Qt=it.type,Qt===H){if(k.tag===7){a(K,k.sibling),gt=c(k,it.props.children),Fa(gt,it),gt.return=K,K=gt;break t}}else if(k.elementType===Qt||typeof Qt=="object"&&Qt!==null&&Qt.$$typeof===_t&&Ns(Qt)===k.type){a(K,k.sibling),gt=c(k,it.props),Fa(gt,it),gt.return=K,K=gt;break t}a(K,k);break}else n(K,k);k=k.sibling}it.type===H?(gt=bs(it.props.children,K.mode,gt,it.key),Fa(gt,it),gt.return=K,K=gt):(gt=jl(it.type,it.key,it.props,null,K.mode,gt),Fa(gt,it),gt.return=K,K=gt)}return _(K);case A:t:{for(Qt=it.key;k!==null;){if(k.key===Qt)if(k.tag===4&&k.stateNode.containerInfo===it.containerInfo&&k.stateNode.implementation===it.implementation){a(K,k.sibling),gt=c(k,it.children||[]),gt.return=K,K=gt;break t}else{a(K,k);break}else n(K,k);k=k.sibling}gt=gf(it,K.mode,gt),gt.return=K,K=gt}return _(K);case _t:return it=Ns(it),me(K,k,it,gt)}if(Vt(it))return Ht(K,k,it,gt);if(ft(it)){if(Qt=ft(it),typeof Qt!="function")throw Error(s(150));return it=Qt.call(it),te(K,k,it,gt)}if(typeof it.then=="function")return me(K,k,ac(it),gt);if(it.$$typeof===ot)return me(K,k,tc(K,it),gt);sc(K,it)}return typeof it=="string"&&it!==""||typeof it=="number"||typeof it=="bigint"?(it=""+it,k!==null&&k.tag===6?(a(K,k.sibling),gt=c(k,it),gt.return=K,K=gt):(a(K,k),gt=mf(it,K.mode,gt),gt.return=K,K=gt),_(K)):a(K,k)}return function(K,k,it,gt){try{Bo=0;var Qt=me(K,k,it,gt);return xr=null,Qt}catch(ne){if(ne===_r||ne===nc)throw ne;var Ce=Zn(29,ne,null,K.mode);return Ce.lanes=gt,Ce.return=K,Ce}finally{}}}var Ls=d0(!0),p0=d0(!1),Ha=!1;function Af(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function wf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(ze&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Yl(t),Qm(t,null,a),n}return Wl(t,r,n,a),Yl(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}function Cf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Rf=!1;function Fo(){if(Rf){var t=vr;if(t!==null)throw t}}function Ho(t,n,a,r){Rf=!1;var c=t.updateQueue;Ha=!1;var f=c.firstBaseUpdate,_=c.lastBaseUpdate,b=c.shared.pending;if(b!==null){c.shared.pending=null;var I=b,J=I.next;I.next=null,_===null?f=J:_.next=J,_=I;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==_&&(b===null?lt.firstBaseUpdate=J:b.next=J,lt.lastBaseUpdate=I))}if(f!==null){var vt=c.baseState;_=0,lt=J=I=null,b=f;do{var j=b.lane&-536870913,rt=j!==b.lane;if(rt?(we&j)===j:(r&j)===j){j!==0&&j===Rs&&(Rf=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Ht=t,te=b;j=n;var me=a;switch(te.tag){case 1:if(Ht=te.payload,typeof Ht=="function"){vt=Ht.call(me,vt,j);break t}vt=Ht;break t;case 3:Ht.flags=Ht.flags&-65537|128;case 0:if(Ht=te.payload,j=typeof Ht=="function"?Ht.call(me,vt,j):Ht,j==null)break t;vt=P({},vt,j);break t;case 2:Ha=!0}}j=b.callback,j!==null&&(t.flags|=64,rt&&(t.flags|=8192),rt=c.callbacks,rt===null?c.callbacks=[j]:rt.push(j))}else rt={lane:j,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(J=lt=rt,I=vt):lt=lt.next=rt,_|=j;if(b=b.next,b===null){if(b=c.shared.pending,b===null)break;rt=b,b=rt.next,rt.next=null,c.lastBaseUpdate=rt,c.shared.pending=null}}while(!0);lt===null&&(I=vt),c.baseState=I,c.firstBaseUpdate=J,c.lastBaseUpdate=lt,f===null&&(c.shared.lanes=0),Za|=_,t.lanes=_,t.memoizedState=vt}}function m0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function g0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)m0(a[t],n)}var ka=zt(null),rc=zt(0);function v0(t,n){t=ga,pt(rc,t),pt(ka,n),ga=t|n.baseLanes}function Df(){pt(rc,ga),pt(ka,ka.current)}function Nf(){ga=rc.current,Ft(ka),Ft(rc)}var Dn=zt(null),Fn=null;function Xa(t){var n=t.alternate;pt(Nn,Nn.current&1),pt(Dn,t),Fn===null&&(n===null||ka.current!==null||n.memoizedState!==null)&&(Fn=t)}function Uf(t){pt(Nn,Nn.current),pt(Dn,t),Fn===null&&(Fn=t)}function _0(t){t.tag===22?(pt(Nn,Nn.current),pt(Dn,t),Fn===null&&(Fn=t)):qa()}function qa(){pt(Nn,Nn.current),pt(Dn,Dn.current)}function ai(t){Ft(Dn),Fn===t&&(Fn=null),Ft(Nn)}var Nn=zt(0);function Go(t,n){pt(Dn,Dn.current),pt(Nn,n)}function Lf(t){Ft(Nn),Ft(Dn),Fn===t&&(Fn=null)}function oc(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||ed(a)||nd(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ha=0,pe=null,Ve=null,hn=null,lc=!1,yr=!1,Os=!1,cc=0,Vo=0,Sr=null,wS=0;function rn(){throw Error(s(321))}function Of(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Pf(t,n,a,r,c,f){return ha=f,pe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,wt.H=t===null||t.memoizedState===null?eg:ng,Os=!1,f=a(r,c),Os=!1,yr&&(f=y0(n,a,r,c)),x0(t),f}function x0(t){wt.H=gc;var n=Ve!==null&&Ve.next!==null;if(ha=0,hn=Ve=pe=null,lc=!1,Vo=0,Sr=null,n)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&$l(t)&&(dn=!0))}function y0(t,n,a,r){pe=t;var c=0;do{if(yr&&(Sr=null),Vo=0,yr=!1,25<=c)throw Error(s(301));if(c+=1,hn=Ve=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}wt.H=PS,f=n(a,r)}while(yr);return f}function CS(){var t=wt.H,n=t.useState()[0];return n=typeof n.then=="function"?ko(n):n,t=t.useState()[0],(Ve!==null?Ve.memoizedState:null)!==t&&(pe.flags|=1024),n}function zf(){var t=cc!==0;return cc=0,t}function Bf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function If(t){if(lc){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}lc=!1}ha=0,hn=Ve=pe=null,yr=!1,Vo=cc=0,Sr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?pe.memoizedState=hn=t:hn=hn.next=t,hn}function cn(){if(Ve===null){var t=pe.alternate;t=t!==null?t.memoizedState:null}else t=Ve.next;var n=hn===null?pe.memoizedState:hn.next;if(n!==null)hn=n,Ve=t;else{if(t===null)throw pe.alternate===null?Error(s(467)):Error(s(310));Ve=t,t={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},hn===null?pe.memoizedState=hn=t:hn=hn.next=t}return hn}function uc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ko(t){var n=Vo;return Vo+=1,Sr===null&&(Sr=[]),t=u0(Sr,t,n),n=pe,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,wt.H=n===null||n.memoizedState===null?eg:ng),t}function fc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return ko(t);if(t.$$typeof===Q)return;if(t.$$typeof===ot)return Rn(t)}throw Error(s(438,String(t)))}function Ff(t){var n=null,a=pe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=pe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=uc(),pe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=he;return n.index++,a}function da(t,n){return typeof n=="function"?n(t):n}function hc(t){var n=cn();return Hf(n,Ve,t)}function Hf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=t.baseQueue,f=r.pending;if(f!==null){if(c!==null){var _=c.next;c.next=f.next,f.next=_}n.baseQueue=c=f,r.pending=null}if(f=t.baseState,c===null)t.memoizedState=f;else{n=c.next;var b=_=null,I=null,J=n,lt=!1;do{var vt=J.lane&-536870913;if(vt!==J.lane?(we&vt)===vt:(ha&vt)===vt){var j=J.revertLane;if(j===0)I!==null&&(I=I.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),vt===Rs&&(lt=!0);else if((ha&j)===j){J=J.next,j===Rs&&(lt=!0);continue}else vt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=vt,_=f):I=I.next=vt,pe.lanes|=j,Za|=j;vt=J.action,Os&&a(f,vt),f=J.hasEagerState?J.eagerState:a(f,vt)}else j={lane:vt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=j,_=f):I=I.next=j,pe.lanes|=vt,Za|=vt;J=J.next}while(J!==null&&J!==n);if(I===null?_=f:I.next=b,!ii(f,t.memoizedState)&&(dn=!0,lt&&(a=vr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=I,r.lastRenderedState=f}return c===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Gf(t){var n=cn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do f=t(f,_.action),_=_.next;while(_!==c);ii(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function S0(t,n,a){var r=pe,c=cn(),f=ye;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((Ve||c).memoizedState,a);if(_&&(c.memoizedState=a,dn=!0),c=c.queue,Xf(b0.bind(null,r,c,t),[t]),t=c.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,Mr(t?9:8,{destroy:void 0},E0.bind(null,r,c,a,n),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));f||(ha&127)!==0||M0(r,n,a)}return a}function M0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=pe.updateQueue,n===null?(n=uc(),pe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function E0(t,n,a,r){n.value=a,n.getSnapshot=r,T0(n)&&A0(t)}function b0(t,n,a){return a(function(){T0(n)&&A0(t)})}function T0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function A0(t){var n=Es(t,2);n!==null&&$n(n,t,2)}function Vf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Os){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:t},n}function w0(t,n,a,r){return t.baseState=a,Hf(t,Ve,typeof r=="function"?r:da)}function RS(t,n,a,r,c){if(mc(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:c,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};wt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,C0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function C0(t,n){var a=n.action,r=n.payload,c=t.state;if(n.isTransition){var f=wt.T,_={};_.types=f!==null?f.types:null,wt.T=_;try{var b=a(c,r),I=wt.S;I!==null&&I(_,b),R0(t,n,b)}catch(J){kf(t,n,J)}finally{f!==null&&_.types!==null&&(f.types=_.types),wt.T=f}}else try{f=a(c,r),R0(t,n,f)}catch(J){kf(t,n,J)}}function R0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){D0(t,n,r)},function(r){return kf(t,n,r)}):D0(t,n,a)}function D0(t,n,a){n.status="fulfilled",n.value=a,N0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,C0(t,a)))}function kf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,N0(n),n=n.next;while(n!==r)}t.action=null}function N0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function U0(t,n){return n}function L0(t,n){if(ye){var a=Ye.formState;if(a!==null){t:{var r=pe;if(ye){if(Ke){e:{for(var c=Ke,f=_i;c.nodeType!==8;){if(!f){c=null;break e}if(c=yi(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){Ke=yi(c.nextSibling),r=c.data==="F!";break t}}Ba(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:U0,lastRenderedState:n},a.queue=r,a=J0.bind(null,pe,r),r.dispatch=a,r=Vf(!1),f=Zf.bind(null,pe,!1,r.queue),r=Xn(),c={state:n,dispatch:null,action:t,pending:null},r.queue=c,a=RS.bind(null,pe,c,f,a),c.dispatch=a,r.memoizedState=t,[n,a,!1]}function O0(t){var n=cn();return P0(n,Ve,t)}function P0(t,n,a){if(n=Hf(t,n,U0)[0],t=hc(da)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=ko(n)}catch(_){throw _===_r?nc:_}else r=n;n=cn();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(pe.flags|=2048,Mr(9,{destroy:void 0},DS.bind(null,c,a),null)),[r,f,t]}function DS(t,n){t.action=n}function z0(t){var n=cn(),a=Ve;if(a!==null)return P0(n,a,t);cn(),n=n.memoizedState,a=cn();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Mr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=pe.updateQueue,n===null&&(n=uc(),pe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function B0(){return cn().memoizedState}function dc(t,n,a,r){var c=Xn();pe.flags|=t,c.memoizedState=Mr(1|n,{destroy:void 0},a,r===void 0?null:r)}function pc(t,n,a,r){var c=cn();r=r===void 0?null:r;var f=c.memoizedState.inst;Ve!==null&&r!==null&&Of(r,Ve.memoizedState.deps)?c.memoizedState=Mr(n,f,a,r):(pe.flags|=t,c.memoizedState=Mr(1|n,f,a,r))}function I0(t,n){dc(8390656,8,t,n)}function Xf(t,n){pc(2048,8,t,n)}function NS(t){pe.flags|=4;var n=pe.updateQueue;if(n===null)n=uc(),pe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function F0(t){var n=cn().memoizedState;return NS({ref:n,nextImpl:t}),function(){if((ze&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function H0(t,n){return pc(4,2,t,n)}function G0(t,n){return pc(4,4,t,n)}function V0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function k0(t,n,a){a=a!=null?a.concat([t]):null,pc(4,4,V0.bind(null,n,t),a)}function qf(){}function X0(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Of(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function q0(t,n){var a=cn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Of(n,r[1]))return r[0];if(r=t(),Os){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function Wf(t,n,a){return a===void 0||(ha&1073741824)!==0&&(we&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=ev(),pe.lanes|=t,Za|=t,a)}function W0(t,n,a,r){return ii(a,n)?a:ka.current!==null?(t=Wf(t,a,r),ii(t,n)||(dn=!0),t):(ha&106)===0||(ha&1073741824)!==0&&(we&261930)===0?(dn=!0,t.memoizedState=a):(t=ev(),pe.lanes|=t,Za|=t,n)}function Y0(t,n,a,r,c){var f=Ut.p;Ut.p=f!==0&&8>f?f:8;var _=wt.T,b={};b.types=_!==null?_.types:null,wt.T=b,Zf(t,!1,n,a);try{var I=c(),J=wt.S;if(J!==null&&J(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var lt=AS(I,r);Xo(t,n,lt,li(t))}else Xo(t,n,r,li(t))}catch(vt){Xo(t,n,{then:function(){},status:"rejected",reason:vt},li())}finally{Ut.p=f,_!==null&&b.types!==null&&(_.types=b.types),wt.T=_}}function US(){}function Yf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var c=j0(t).queue;Y0(t,c,n,xe,a===null?US:function(){return Z0(t),a(r)})}function j0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:xe,baseState:xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:xe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:da,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function Z0(t){var n=j0(t);n.next===null&&(n=t.alternate.memoizedState),Xo(t,n.next.queue,{},li())}function jf(){return Rn(Gr)}function K0(){return cn().memoizedState}function Q0(){return cn().memoizedState}function LS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ga(a);var r=Va(n,t,a);r!==null&&($n(r,n,a),Io(r,n,a)),n={cache:Mf()},t.payload=n;return}n=n.return}}function OS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},mc(t)?$0(n,a):(a=df(t,n,a,r),a!==null&&($n(a,t,r),tg(a,n,r)))}function J0(t,n,a){var r=li();Xo(t,n,a,r)}function Xo(t,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(mc(t))$0(n,c);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,b=f(_,a);if(c.hasEagerState=!0,c.eagerState=b,ii(b,_))return Wl(t,n,c,0),Ye===null&&ql(),!1}catch{}finally{}if(a=df(t,n,c,r),a!==null)return $n(a,t,r),tg(a,n,r),!0}return!1}function Zf(t,n,a,r){if(r={lane:2,revertLane:Fh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(t)){if(n)throw Error(s(479))}else n=df(t,a,r,2),n!==null&&$n(n,t,2)}function mc(t){var n=t.alternate;return t===pe||n!==null&&n===pe}function $0(t,n){yr=lc=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function tg(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,R(t,a)}}var gc={readContext:Rn,use:fc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},eg={readContext:Rn,use:fc,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Rn,useEffect:I0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,dc(4194308,4,V0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return dc(4194308,4,t,n)},useInsertionEffect:function(t,n){dc(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var r=t();if(Os){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Xn();if(a!==void 0){var c=a(n);if(Os){Sn(!0);try{a(n)}finally{Sn(!1)}}}else c=n;return r.memoizedState=r.baseState=c,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:c},r.queue=t,t=t.dispatch=OS.bind(null,pe,t),[r.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Vf(t);var n=t.queue,a=J0.bind(null,pe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(t,n){var a=Xn();return Wf(a,t,n)},useTransition:function(){var t=Vf(!1);return t=Y0.bind(null,pe,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=pe,c=Xn();if(ye){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ye===null)throw Error(s(349));(we&127)!==0||M0(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,I0(b0.bind(null,r,f,t),[t]),r.flags|=2048,Mr(9,{destroy:void 0},E0.bind(null,r,f,a,n),null),a},useId:function(){var t=Xn(),n=Ye.identifierPrefix;if(ye){var a=Fi,r=Ii;a=(r&~(1<<32-Bn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=cc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=wS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:L0,useActionState:L0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Zf.bind(null,pe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Ff,useCacheRefresh:function(){return Xn().memoizedState=LS.bind(null,pe)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((ze&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},ng={readContext:Rn,use:fc,useCallback:X0,useContext:Rn,useEffect:Xf,useImperativeHandle:k0,useInsertionEffect:H0,useLayoutEffect:G0,useMemo:q0,useReducer:hc,useRef:B0,useState:function(){return hc(da)},useDebugValue:qf,useDeferredValue:function(t,n){var a=cn();return W0(a,Ve.memoizedState,t,n)},useTransition:function(){var t=hc(da)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:S0,useId:K0,useHostTransitionStatus:jf,useFormState:O0,useActionState:O0,useOptimistic:function(t,n){var a=cn();return w0(a,Ve,t,n)},useMemoCache:Ff,useCacheRefresh:Q0,useEffectEvent:F0},PS={readContext:Rn,use:fc,useCallback:X0,useContext:Rn,useEffect:Xf,useImperativeHandle:k0,useInsertionEffect:H0,useLayoutEffect:G0,useMemo:q0,useReducer:Gf,useRef:B0,useState:function(){return Gf(da)},useDebugValue:qf,useDeferredValue:function(t,n){var a=cn();return Ve===null?Wf(a,t,n):W0(a,Ve.memoizedState,t,n)},useTransition:function(){var t=Gf(da)[0],n=cn().memoizedState;return[typeof t=="boolean"?t:ko(t),n]},useSyncExternalStore:S0,useId:K0,useHostTransitionStatus:jf,useFormState:z0,useActionState:z0,useOptimistic:function(t,n){var a=cn();return Ve!==null?w0(a,Ve,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:Q0,useEffectEvent:F0};function Kf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Qf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),c=Ga(r);c.payload=n,a!=null&&(c.callback=a),n=Va(t,c,r),n!==null&&($n(n,t,r),Io(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),c=Ga(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Va(t,c,r),n!==null&&($n(n,t,r),Io(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ga(a);r.tag=2,n!=null&&(r.callback=n),n=Va(t,r,a),n!==null&&($n(n,t,a),Io(n,t,a))}};function ig(t,n,a,r,c,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Do(a,r)||!Do(c,f):!0}function ag(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Qf.enqueueReplaceState(n,n.state,null)}function Ps(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var c in t)a[c]===void 0&&(a[c]=t[c])}return a}function sg(t){Xl(t)}function rg(t){console.error(t)}function og(t){Xl(t)}function vc(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function lg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Jf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){vc(t,n)},a}function cg(t){return t=Ga(t),t.tag=3,t}function ug(t,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;t.payload=function(){return c(f)},t.callback=function(){lg(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){lg(n,a,r),typeof c!="function"&&(Ka===null?Ka=new Set([this]):Ka.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function zS(t,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&ws(n,a,c,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Fn===null?Ic():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),zh(t,r,c)),!1;case 22:return a.flags|=65536,r===ic?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),zh(t,r,c)),!1}throw Error(s(435,a.tag))}return zh(t,r,c),Ic(),!1}if(ye)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==_f&&(t=Error(s(422),{cause:r}),Lo(mi(t,a)))):(r!==_f&&(n=Error(s(423),{cause:r}),Lo(mi(n,a))),t=t.current.alternate,t.flags|=65536,c&=-c,t.lanes|=c,r=mi(r,a),c=Jf(t.stateNode,r,c),Cf(t,c),on!==4&&(on=2)),!1;var f=Error(s(520),{cause:r});if(f=mi(f,a),Jo===null?Jo=[f]:Jo.push(f),on!==4&&(on=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=c&-c,a.lanes|=t,t=Jf(a.stateNode,r,t),Cf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ka===null||!Ka.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=cg(c),ug(c,t,a,r),Cf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $f=Error(s(461)),dn=!1;function vn(t,n,a,r){n.child=t===null?p0(n,null,a,r):Ls(n,t.child,a,r)}function fg(t,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var b in r)b!=="ref"&&(_[b]=r[b])}else _=r;return Cs(n),r=Pf(t,n,a,_,f,c),b=zf(),t!==null&&!dn?(Bf(t,n,c),pa(t,n,c)):(ye&&b&&Kl(n),n.flags|=1,vn(t,n,r,c),n.child)}function hg(t,n,a,r,c){if(t===null){var f=a.type;return typeof f=="function"&&!pf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,dg(t,n,f,r,c)):(t=jl(a.type,null,r,n,n.mode,c),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!oh(t,c)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Do,a(_,r)&&t.ref===n.ref)return pa(t,n,c)}return n.flags|=1,t=la(f,r),t.ref=n.ref,t.return=n,n.child=t}function dg(t,n,a,r,c){if(t!==null){var f=t.memoizedProps;if(Do(f,r)&&t.ref===n.ref)if(dn=!1,n.pendingProps=r=f,oh(t,c))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,pa(t,n,c)}return th(t,n,a,r,c)}function pg(t,n,a,r){var c=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return mg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ec(n,f!==null?f.cachePool:null),f!==null?v0(n,f):Df(),_0(n);else return r=n.lanes=536870912,mg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ec(n,f.cachePool),v0(n,f),qa(),n.memoizedState=null):(t!==null&&ec(n,null),Df(),qa());return vn(t,n,c,a),n.child}function qo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function mg(t,n,a,r,c){var f=bf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&ec(n,null),Df(),_0(n),t!==null&&ws(t,n,r,!0),n.childLanes=c,null}function _c(t,n){return n=xc({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function gg(t,n,a){return Ls(n,t.child,null,a),t=_c(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function BS(t,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ye){if(r.mode==="hidden")return t=_c(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},qo(null,t);if(Uf(n),(t=Ke)?(t=Vv(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Ii,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,En=n,Ke=null)):t=null,t===null)throw Ba(n);return n.lanes=536870912,null}return _c(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Uf(n),c)if(n.flags&256)n.flags&=-257,n=gg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(dn||ws(t,n,a,!1),c=(a&t.childLanes)!==0,dn||c){if(ka.current===null){if(r=Ye,r!==null&&(_=$(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Es(t,_),$n(r,t,_),$f;Ic()}n=gg(t,n,a)}else t=f.treeContext,Ke=yi(_.nextSibling),En=n,ye=!0,za=null,_i=!1,t!==null&&n0(n,t),n=_c(n,r),n.flags|=134221824;return n}return t=la(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Er(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function th(t,n,a,r,c){return Cs(n),a=Pf(t,n,a,r,void 0,c),r=zf(),t!==null&&!dn?(Bf(t,n,c),pa(t,n,c)):(ye&&r&&Kl(n),n.flags|=1,vn(t,n,a,c),n.child)}function vg(t,n,a,r,c,f){return Cs(n),n.updateQueue=null,a=y0(n,r,a,c),x0(t),r=zf(),t!==null&&!dn?(Bf(t,n,f),pa(t,n,f)):(ye&&r&&Kl(n),n.flags|=1,vn(t,n,a,f),n.child)}function _g(t,n,a,r,c){if(Cs(n),n.stateNode===null){var f=dr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Rn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Qf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Af(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Rn(_):dr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Kf(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Qf.enqueueReplaceState(f,f.state,null),Ho(n,r,f,c),Fo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,I=Ps(a,b);f.props=I;var J=f.context,lt=a.contextType;_=dr,typeof lt=="object"&&lt!==null&&(_=Rn(lt));var vt=a.getDerivedStateFromProps;lt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||J!==_)&&ag(n,f,r,_),Ha=!1;var j=n.memoizedState;f.state=j,Ho(n,r,f,c),Fo(),J=n.memoizedState,b||j!==J||Ha?(typeof vt=="function"&&(Kf(n,a,vt,r),J=n.memoizedState),(I=Ha||ig(n,a,I,r,j,J,_))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=_,r=I):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,wf(t,n),_=n.memoizedProps,lt=Ps(a,_),f.props=lt,vt=n.pendingProps,j=f.context,J=a.contextType,I=dr,typeof J=="object"&&J!==null&&(I=Rn(J)),b=a.getDerivedStateFromProps,(J=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==vt||j!==I)&&ag(n,f,r,I),Ha=!1,j=n.memoizedState,f.state=j,Ho(n,r,f,c),Fo();var rt=n.memoizedState;_!==vt||j!==rt||Ha||t!==null&&t.dependencies!==null&&$l(t.dependencies)?(typeof b=="function"&&(Kf(n,a,b,r),rt=n.memoizedState),(lt=Ha||ig(n,a,lt,r,j,rt,I)||t!==null&&t.dependencies!==null&&$l(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,rt,I),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,rt,I)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=rt),f.props=r,f.state=rt,f.context=I,r=lt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Er(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ls(n,t.child,null,c),n.child=Ls(n,null,a,c)):vn(t,n,a,c),n.memoizedState=f.state,t=n.child):t=pa(t,n,c),t}function xg(t,n,a,r){return Ts(),n.flags|=256,vn(t,n,a,r),n.child}var eh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nh(t){return{baseLanes:t,cachePool:l0()}}function ih(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function yg(t,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ye){if(c?Xa(n):qa(),(t=Ke)?(t=Vv(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Ii,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=$m(t),a.return=n,n.child=a,En=n,Ke=null)):t=null,t===null)throw Ba(n);return nd(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(qa(),c=n.mode,f=xc({mode:"hidden",children:f},c),r=bs(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=nh(a),r.childLanes=ih(t,_,a),n.memoizedState=eh,qo(null,r)):(Xa(n),ah(n,f))}var b=t.memoizedState;if(b!==null){var I=b.dehydrated;if(I!==null)return IS(t,n,f,_,r,I,b,a)}return c?(qa(),c=r.fallback,f=n.mode,b=t.child,I=b.sibling,r=la(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,I!==null?c=la(I,c):(c=bs(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,qo(null,r),r=n.child,c=t.child.memoizedState,c===null?c=nh(a):(f=c.cachePool,f!==null?(b=fn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=l0(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=ih(t,_,a),n.memoizedState=eh,qo(t.child,r)):(Xa(n),a=t.child,t=a.sibling,a=la(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function ah(t,n){return n=xc({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function xc(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function yc(t,n,a){return Ls(n,t.child,null,a),t=ah(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function IS(t,n,a,r,c,f,_,b){if(a)return n.flags&256?(Xa(n),n.flags&=-257,yc(t,n,b)):n.memoizedState!==null?(qa(),n.child=t.child,n.flags|=128,null):(qa(),f=c.fallback,_=n.mode,c=xc({mode:"visible",children:c.children},_),f=bs(f,_,b,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Ls(n,t.child,null,b),c=n.child,c.memoizedState=nh(b),c.childLanes=ih(t,r,b),n.memoizedState=eh,qo(null,c));if(Xa(n),nd(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var I=r.dgst;return r=I,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Lo({value:c,source:null,stack:null})),yc(t,n,b)}if(dn||ws(t,n,b,!1),r=(b&t.childLanes)!==0,dn||r){if(ka.current!==null)return yc(t,n,b);if(r=Ye,r!==null&&(c=$(r,b),c!==0&&c!==_.retryLane))throw _.retryLane=c,Es(t,c),$n(r,t,c),$f;return ed(f)||Ic(),yc(t,n,b)}return ed(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ke=yi(f.nextSibling),En=n,ye=!0,za=null,_i=!1,t!==null&&n0(n,t),n=ah(n,c.children),n.flags|=134221824,n)}function Sg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Jl(t.return,n,a)}function Mg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&oc(a)===null&&(n=t),t=t.sibling}return n}function Sc(t,n,a,r,c,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=f)}function sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function rh(t,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var _=Nn.current;if(n.flags&128)return Go(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Go(n,_),c==="backwards"&&t!==null?(sh(t),vn(t,n,r,a),sh(t)):vn(t,n,r,a),r=ye?Uo:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sg(t,a,n);else if(t.tag===19)Sg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(c){case"backwards":a=Mg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,sh(n)),Sc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(t=c.alternate,t!==null&&oc(t)===null){n.child=c;break}t=c.sibling,c.sibling=a,a=c,c=t}Sc(n,!0,a,null,f,r);break;case"together":Sc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=Mg(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Sc(n,!1,c,a,f,r)}return n.child}function Eg(t,n,a){var r=n.pendingProps;return Ia(n,n.type,r.value),vn(t,n,r.children,a),n.child}function pa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(ws(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=la(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=la(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function oh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&$l(t)))}function FS(t,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Ia(n,fn,t.memoizedState.cache),Ts();break;case 27:case 5:Et(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Ia(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Uf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Xa(n),n.flags|=128,null;r=ws(t,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?yg(t,n,a):(Xa(n),t=pa(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return rh(t,n,a);if(c=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(ws(t,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return rh(t,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),Go(n,Nn.current),r)break;return null;case 22:return n.lanes=0,pg(t,n,a,n.pendingProps);case 24:Ia(n,fn,t.memoizedState.cache)}return pa(t,n,a)}function bg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!oh(t,a)&&(n.flags&128)===0)return dn=!1,FS(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,ye&&(n.flags&1048576)!==0&&e0(n,Uo,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ns(n.elementType),n.type=t,typeof t=="function")pf(t)?(r=Ps(t,r),n.tag=1,n=_g(null,n,t,r,a)):(n.tag=0,n=th(null,n,t,r,a));else{if(t!=null){var c=t.$$typeof;if(c===V){n.tag=11,n=fg(null,n,t,r,a);break t}else if(c===dt){n.tag=14,n=hg(null,n,t,r,a);break t}else if(c===ot){n.tag=10,n.type=t,n=Eg(null,n,a);break t}}throw n=It(t)||t,Error(s(306,n,""))}}return n;case 0:return th(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=Ps(r,n.pendingProps),_g(t,n,r,c,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,wf(t,n),Ho(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ia(n,fn,r),r!==f.cache&&Sf(n,[fn],a,!0),Fo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=xg(t,n,r,a);break t}else if(r!==c){c=mi(Error(s(424)),n),Lo(c),n=xg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ke=yi(t.firstChild),En=n,ye=!0,za=null,_i=!0,a=p0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ts(),r===c){n=pa(t,n,a);break t}vn(t,n,r,a)}n=n.child}return n;case 26:return Er(t,n),t===null?(a=Zv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ye||(n.stateNode=Cv(n.type,n.pendingProps,O.current,n)):n.memoizedState=Zv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Et(n),t===null&&ye&&(r=n.stateNode=qv(n.type,n.pendingProps,O.current),En=n,_i=!0,c=Ke,$a(n.type)?(id=c,Ke=yi(r.firstChild)):Ke=c),vn(t,n,n.pendingProps.children,a),Er(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ye&&((c=r=Ke)&&(r=L1(r,n.type,n.pendingProps,_i),r!==null?(n.stateNode=r,En=n,Ke=yi(r.firstChild),_i=!1,c=!0):c=!1),c||Ba(n)),Et(n),c=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,jh(c,f)?r=null:_!==null&&jh(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=Pf(t,n,CS,null,null,a),Gr._currentValue=c),Er(t,n),vn(t,n,r,a),n.child;case 6:return t===null&&ye&&((t=a=Ke)&&(a=O1(a,n.pendingProps,_i),a!==null?(n.stateNode=a,En=n,Ke=null,t=!0):t=!1),t||Ba(n)),null;case 13:return yg(t,n,a);case 4:return nt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ls(n,null,r,a):vn(t,n,r,a),n.child;case 11:return fg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Er(t,n),vn(t,n,r,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return Eg(t,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Cs(n),c=Rn(c),r=r(c),n.flags|=1,vn(t,n,r,a),n.child;case 14:return hg(t,n,n.type,n.pendingProps,a);case 15:return dg(t,n,n.type,n.pendingProps,a);case 19:return rh(t,n,a);case 31:return BS(t,n,a);case 22:return pg(t,n,a,n.pendingProps);case 24:return Cs(n),r=Rn(fn),t===null?(c=bf(),c===null&&(c=Ye,f=Mf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Af(n),Ia(n,fn,c)):((t.lanes&a)!==0&&(wf(t,n),Ho(n,null,null,a),Fo()),c=t.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ia(n,fn,r)):(r=f.cache,Ia(n,fn,r),r!==c.cache&&Sf(n,[fn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ye&&Kl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Er(t,n),vn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function ma(t){t.flags|=4}function lh(t,n,a,r,c){var f;if((f=(t.mode&32)!==0)&&(f=a===null?$v(n,r):$v(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(c&335544128)===c)if(t.stateNode.complete)t.flags|=8192;else if(sv())t.flags|=8192;else throw Us=ic,Tf}else t.flags&=-16777217}function Tg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!t_(n))if(sv())t.flags|=8192;else throw Us=ic,Tf}function Mc(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ll():536870912,t.lanes|=n,Cr|=n)}function Wo(t,n){if(!ye)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=t,c=c.sibling;else for(c=t.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=t,c=c.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function HS(t,n,a){var r=n.pendingProps;switch(vf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),fa(fn),mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(gr(n)?ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xf())),Qe(n),null;case 26:var c=n.type,f=n.memoizedState;return t===null?(ma(n),f!==null?(Qe(n),Tg(n,f)):(Qe(n),lh(n,c,null,r,a))):f?f!==t.memoizedState?(ma(n),Qe(n),Tg(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&ma(n),Qe(n),lh(n,c,t,r,a)),null;case 27:if(yt(n),a=O.current,c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=ie.current,gr(n)?i0(n):(t=qv(c,r,a),n.stateNode=t,ma(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(yt(n),c=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=ie.current,gr(n))i0(n);else{var _=il(O.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}f[Pt]=n,f[Gt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Ln(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&ma(n)}}return Qe(n),n.subtreeFlags&=-33554433,lh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&ma(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=O.current,gr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,c=En,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}t[Pt]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||bv(t.nodeValue,a)),t||Ba(n,!0)}else t=il(t).createTextNode(r),t[Pt]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=gr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Pt]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(c=gr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Pt]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),c=!1}else c=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Mc(n,n.updateQueue),Qe(n),null);case 4:return mt(),t===null&&kh(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return fa(n.type),Qe(n),null;case 19:if(Lf(n),r=n.memoizedState,r===null)return Qe(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Wo(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=oc(t),f!==null){for(n.flags|=128,Wo(r,!1),t=f.updateQueue,n.updateQueue=t,Mc(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Jm(a,t),a=a.sibling;return Go(n,Nn.current&1|2),ye&&ca(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&W()>Oc&&(n.flags|=128,c=!0,Wo(r,!1),n.lanes=4194304)}else{if(!c)if(t=oc(f),t!==null){if(n.flags|=128,c=!0,t=t.updateQueue,n.updateQueue=t,Mc(n,t),Wo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ye)return Qe(n),null}else 2*W()-r.renderingStartTime>Oc&&a!==536870912&&(n.flags|=128,c=!0,Wo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=W(),t.sibling=null,f=Nn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ye?Go(n,f):(a=f,pt(Dn,n),pt(Nn,a),Fn===null&&(Fn=n)),ye&&ca(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return ai(n),Nf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&Mc(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Ft(Ds),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),fa(fn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function GS(t,n){switch(vf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return fa(fn),mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return yt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Lf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return mt(),null;case 10:return fa(n.type),null;case 22:case 23:return ai(n),Nf(),t!==null&&Ft(Ds),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return fa(fn),null;case 25:return null;default:return null}}function Ag(t,n){switch(vf(n),n.tag){case 3:fa(fn),mt();break;case 26:case 27:case 5:yt(n);break;case 4:mt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Lf(n);break;case 10:fa(n.type);break;case 22:case 23:ai(n),Nf(),t!==null&&Ft(Ds);break;case 24:fa(fn)}}function Yo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==c)}}catch(b){He(n,n.return,b)}}function Wa(t,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&t)===t){var _=r.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,c=n;var I=a,J=b;try{J()}catch(lt){He(c,I,lt)}}}r=r.next}while(r!==f)}}catch(lt){He(n,n.return,lt)}}function wg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{g0(n,a)}catch(r){He(t,t.return,r)}}}function Cg(t,n,a){a.props=Ps(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){He(t,n,r)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var c=t.stateNode,f=ra(t.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=Pv(f)),r=c.ref;break;case 7:if(t.stateNode===null){var _=new ci(t);m(t.child,!1,N1,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(b){He(t,n,b)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){He(t,n,c)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){He(t,n,c)}else a.current=null}function Ec(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Gv(t.stateNode,n[a])}function Rg(t){for(var n=t.return;n!==null&&(uh(n)&&Gv(t.stateNode,n.stateNode),!ch(n));)n=n.return}function jo(t){for(var n=t.return;n!==null&&(uh(n)&&U1(t.stateNode,n.stateNode),!ch(n));)n=n.return}function ch(t){return t.tag===5||t.tag===3||t.tag===27}function uh(t){return t&&t.tag===7&&t.stateNode!==null}function fh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){He(t,t.return,c)}}function hh(t,n,a){try{var r=t.stateNode;d1(r,t.type,a,n),r[Gt]=n}catch(c){He(t,t.return,c)}}function Dg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function dh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Dg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ph(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi)),Ec(t,r),Le=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ph(t,n,a,r),t=t.sibling;t!==null;)ph(t,n,a,r),t=t.sibling}function bc(t,n,a,r){var c=t.tag;if(c===5||c===6)c=t.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Ec(t,r),Le=!0;else if(c!==4&&(c===27&&(Ec(t,r),r=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(bc(t,n,a,r),t=t.sibling;t!==null;)bc(t,n,a,r),t=t.sibling}function Ng(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Ln(n,r,a),n[Pt]=t,n[Gt]=a}catch(f){He(t,t.return,f)}}var Tc=!1,si=null;function Ug(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Tc=!0)}var Gi=null;function Lg(){var t=Gi;return Gi=null,t}var Kn=0;function br(t,n,a,r,c){return Kn=0,Og(t.child,n,a,r,c)}function Og(t,n,a,r,c){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var b=Qh(_);r.push(b),b.view&&(f=!0)}else f||Qh(_).view&&(f=!0);Tc=!0,Lv(_,Kn===0?n:n+"_"+Kn,a),Kn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&c||Og(t.child,n,a,r,c)&&(f=!0));t=t.sibling}return f}function Vi(t,n){for(;t!==null;)t.tag===5?Ov(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function Ac(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Ac(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=oa(n.default,n.share),n!=="none"&&(br(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function mh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,c=ra(r,a),f=oa(r.default,a.paired?r.share:r.enter);f!=="none"?br(t,c,f,null,!1)?(Ac(t),a.paired||n||Ur(t,r.onEnter)):Vi(t.child,!1):Ac(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mh(t,n),t=t.sibling;else Ac(t)}function gh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=oa(a.default,a.share);if(f!=="none"&&(br(t,r,f,null,!1)?(f=t.stateNode,c.paired=f,f.paired=c,Ur(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}gh(t)}t=t.sibling}}}function vh(t){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode),r=si!==null?si.get(a):void 0,c=oa(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(br(t,a,c,null,!1)?r!==void 0?(c=t.stateNode,r.paired=c,c.paired=r,si.delete(a),Ur(t,n.onShare)):Ur(t,n.onExit):Vi(t.child,!1)),si!==null&&gh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vh(t),t=t.sibling;else si!==null&&gh(t)}function Pg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=ra(n,t.stateNode);n=oa(n.default,n.update),t.flags&=-5,n!=="none"&&br(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Pg(t);t=t.sibling}}function _h(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}_h(t)}t=t.sibling}}function wc(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),_h(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)wc(t),t=t.sibling;else _h(t)}function zg(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&zg(t),t=t.sibling}function xh(t,n,a,r,c,f,_){for(var b=!1;n!==null;){if(n.tag===5){var I=n.stateNode;if(f!==null&&Kn<f.length){var J=f[Kn],lt=Qh(I);(J.view||lt.view)&&(b=!0);var vt;if(vt=(t.flags&4)===0)if(lt.clip)vt=!0;else{vt=J.rect;var j=lt.rect;vt=vt.y!==j.y||vt.x!==j.x||vt.height!==j.height||vt.width!==j.width}vt&&(t.flags|=4),lt.abs?lt=!J.abs:(J=J.rect,lt=lt.rect,lt=J.height!==lt.height||J.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Lv(I,Kn===0?a:a+"_"+Kn,c),b&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(I,Kn===0?r:r+"_"+Kn,n.memoizedProps)),Kn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:xh(t,n.child,a,r,c,f,_)&&(b=!0));n=n.sibling}return b}function Bg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,c=ra(a,r),f=oa(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Kn=0,c=xh(r,b,c,c,f,_,!1),(t.flags&4)!==0&&c&&Ur(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Bg(t);t=t.sibling}}var bn=!1,Be=!1,ki=!1,yh=!1,Ig=typeof WeakSet=="function"?WeakSet:Set,Tn=null,Xi=!1,Zo=!1,Cc=!1,Sh=!1;function VS(t,n,a){if(t=t.containerInfo,Wh=Vr,t=Vm(t),of(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var b=0,I=-1,J=-1,lt=0,vt=0,j=t,rt=null;e:for(;;){for(var Ht;j!==r||f!==0&&j.nodeType!==3||(I=b+f),j!==_||c!==0&&j.nodeType!==3||(J=b+c),j.nodeType===3&&(b+=j.nodeValue.length),(Ht=j.firstChild)!==null;)rt=j,j=Ht;for(;;){if(j===t)break e;if(rt===r&&++lt===f&&(I=b),rt===_&&++vt===c&&(J=b),(Ht=j.nextSibling)!==null)break;j=rt,rt=j.parentNode}j=Ht}r=I===-1||J===-1?null:{start:I,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(Yh={focusedElem:t,selectionRange:r},Vr=!1,a=(a&335544064)===a,Tn=n,n=a?9270:1024;Tn!==null;){if(t=Tn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&vh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Ug(t),Rc(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&vh(r),Rc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Ug(t),Rc(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,Tn=r):(a&&Pg(t),Rc(a))}}si=null}function Rc(t){for(;Tn!==null;){var n=Tn,a=t,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Ps(n.type,c);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){He(n,n.return,b)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)td(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":td(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ra(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=oa(c.default,c.update),c!=="none"&&br(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Tn=r;break}Tn=n.return}}function Fg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&Yo(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){He(a,a.return,_)}else{var c=Ps(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(c,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){He(a,a.return,_)}}r&64&&wg(a),r&512&&Hi(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{g0(t,n)}catch(_){He(a,a.return,_)}}break;case 27:n===null&&r&4&&Ng(a);case 26:case 5:qi(t,a),n===null&&r&4&&fh(a),r&512&&Hi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&kg(t,a);break;case 13:qi(t,a),r&4&&Xg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=t1.bind(null,a),P1(t,a))));break;case 22:if(r=a.memoizedState!==null||bn,!r){var f=n!==null&&n.memoizedState!==null||Be;n=bn,c=Be,bn=r,(Be=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),wi(t,a,r)):qi(t,a),bn=n,Be=c}break;case 30:qi(t,a),r&512&&Hi(a,a.return);break;case 7:r&512&&Hi(a,a.return);default:qi(t,a)}}function Mh(t,n){for(t=t.child;t!==null;)Hg(t,n),t=t.sibling}function Hg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(I){He(t,t.return,I)}Eh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(I){He(t,t.return,I)}break;case 18:try{var b=t.stateNode;n?Uv(b,!0):Uv(t.stateNode,!1)}catch(I){He(t,t.return,I)}break;case 22:case 23:t.memoizedState===null&&Mh(t,n);break;default:Mh(t,n)}}function Eh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Hg(a,r);break t;case 22:a.memoizedState===null&&Eh(a,r);break t;default:Eh(a,r)}}t=t.sibling}}function Gg(t){var n=t.alternate;n!==null&&(t.alternate=null,Gg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ee(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,Qn=!1;function Ti(t,n,a){for(a=a.child;a!==null;)Vg(t,n,a),a=a.sibling}function Vg(t,n,a){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Be||Un(a,n),Ti(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Be&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Be||Un(a,n),jo(a);var r=an,c=Qn;$a(a.type)&&(an=a.stateNode,Qn=!1),Ti(t,n,a),Wv(a.stateNode,a.type,a.memoizedProps),an=r,Qn=c;break;case 5:Be||Un(a,n),jo(a);case 6:if(a.tag===6&&jo(a),r=an,c=Qn,an=null,Ti(t,n,a),an=r,Qn=c,an!==null)if(Qn)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode),Le=!0}catch(f){He(a,n,f)}else try{an.removeChild(a.stateNode),Le=!0}catch(f){He(a,n,f)}break;case 18:an!==null&&(Qn?(t=an,Nv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),kr(t)):Nv(an,a.stateNode));break;case 4:r=an,c=Qn,an=a.stateNode.containerInfo,Qn=!0,Ti(t,n,a),an=r,Qn=c;break;case 0:case 11:case 14:case 15:Wa(2,a,n),Be||Wa(4,a,n),Ti(t,n,a);break;case 1:Be||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Cg(a,n,r)),Ti(t,n,a);break;case 21:Ti(t,n,a);break;case 22:Be=(r=Be)||a.memoizedState!==null,Ti(t,n,a),Be=r;break;case 30:Un(a,n),Ti(t,n,a);break;case 7:Be||Un(a,n),Ti(t,n,a);break;default:Ti(t,n,a)}}function kg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{kr(t)}catch(a){He(n,n.return,a)}}}function Xg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{kr(t)}catch(a){He(n,n.return,a)}}function kS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Ig),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Ig),n;default:throw Error(s(435,t.tag))}}function Dc(t,n){var a=kS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=e1.bind(null,t,r);r.then(c,c)}})}function qn(t,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],_=t,b=n,I=b;t:for(;I!==null;){switch(I.tag){case 27:if($a(I.type)){an=I.stateNode,Qn=!1;break t}break;case 5:an=I.stateNode,Qn=!1;break t;case 3:case 4:an=I.stateNode.containerInfo,Qn=!0;break t}I=I.return}if(an===null)throw Error(s(160));Vg(_,b,f),an=null,Qn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)qg(n,t,a),n=n.sibling}var Ai=null;function qg(t,n,a){var r=t.alternate,c=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}qn(n,t,a),Wn(t),c&4&&(Wa(3,t,t.return),Yo(3,t),Wa(5,t,t.return));break;case 1:qn(n,t,a),Wn(t),c&512&&(Be||r===null||Un(r,r.return)),c&64&&bn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ai,qn(n,t,a),Wn(t),c&512&&(Be||r===null||Un(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(bn)t.stateNode=Cv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,c=f.ownerDocument||f;e:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ze]||r[Pt]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Ln(r,n,a),r[Pt]=t,$e(r),n=r;break t;case"link":if(f=Jv("link","href",c).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;case"meta":if(f=Jv("meta","content",c).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=c.createElement(n),Ln(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Pt]=t,$e(r),n=r}t.stateNode=n}else bn||od(f,t.type,t.stateNode);else t.stateNode=Qv(f,a,t.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Be||n.parentNode.removeChild(n)):c.count--,a===null?bn||od(f,t.type,t.stateNode):Qv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&hh(t,t.memoizedProps,r.memoizedProps);break;case 27:qn(n,t,a),Wn(t),c&512&&(Be||r===null||Un(r,r.return)),r!==null&&c&4&&hh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ki,ki=!1,qn(n,t,a),ki=f,Wn(t),c&512&&(Be||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{rr(n,""),Le=!0}catch(lt){He(t,t.return,lt)}}c&4&&t.stateNode!=null&&(n=t.memoizedProps,hh(t,n,r!==null?r.memoizedProps:n)),c&1024&&(yh=!0);break;case 6:if(qn(n,t,a),Wn(t),c&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(lt){He(t,t.return,lt)}}break;case 3:if(Le=!1,qc=null,f=Ai,Ai=al(n.containerInfo),qn(n,t,a),Ai=f,Wn(t),c&4&&r!==null&&r.memoizedState.isDehydrated)try{kr(n.containerInfo)}catch(lt){He(t,t.return,lt)}yh&&(yh=!1,Wg(t)),Le=!1;break;case 4:c=ki,ki=bn,r=hm(),f=Ai,Ai=al(t.stateNode.containerInfo),qn(n,t,a),Wn(t),Ai=f,Le&&Zo&&(Cc=!0),Le=r,ki=c;break;case 12:qn(n,t,a),Wn(t);break;case 31:qn(n,t,a),Wn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 13:qn(n,t,a),Wn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Lc=W()),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var b=bn,I=Be,J=ki;bn=b||f,ki=J||f,Be=I||_,qn(n,t,a),Be=I,ki=J,bn=b,Wn(t),c&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||bn||Be||(n=_||Be,a=bn,r=Be,bn=f||bn,Be=n,Ya(t,2),bn=a,Be=r),!f&&ki||Mh(t,f)),c&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Dc(t,a))));break;case 19:qn(n,t,a),Wn(t),c&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Dc(t,n)));break;case 30:c&512&&(Be||r===null||Un(r,r.return)),c=hm(),f=Zo,_=(a&335544064)===a,b=t.memoizedProps,Zo=_&&oa(b.default,b.update)!=="none",qn(n,t,a),Wn(t),_&&r!==null&&Le&&(t.flags|=4),Zo=f,Le=c;break;case 21:break;case 7:c&512&&(Be||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:qn(n,t,a),Wn(t)}}function Wn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Dg(r)){a=r;break}r=r.return}r=null;for(var c=t.return;c!==null;){if(uh(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(ch(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var b=a.stateNode,I=dh(t);bc(t,I,b,_);break;case 5:var J=a.stateNode;a.flags&32&&(rr(J,""),a.flags&=-33);var lt=dh(t);bc(t,lt,J,_);break;case 3:case 4:var vt=a.stateNode.containerInfo,j=dh(t);ph(t,j,vt,_);break;default:throw Error(s(161))}}catch(rt){He(t,t.return,rt)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Wg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Wg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Vr=!0,n.reset(),Vr=!1),t=t.sibling}}function Tr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Yg(n,t),n=n.sibling;else Bg(n)}function Yg(t,n){var a=t.alternate;if(a===null)mh(t,!1);else switch(t.tag){case 3:if(Sh=Xi=!1,Lg(),Tr(n,t),!Xi&&!Cc){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var c=t[r+1];Ov(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Sh=!0}Gi=null;break;case 5:Tr(n,t);break;case 4:r=Xi,Xi=!1,Tr(n,t),Xi&&(Cc=!0),Xi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?mh(t,!1):Tr(n,t));break;case 30:r=Xi,c=Lg(),Xi=!1,Tr(n,t),Xi&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=ra(f,_),_=ra(a.memoizedProps,_);var b=oa(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Kn=0,n=xh(t,a,n,_,b,f,!0),Kn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Ur(t,t.memoizedProps.onUpdate),Gi=c):c!==null&&(c.push.apply(c,Gi),Gi=c),Xi=(t.flags&32)!==0?!0:r;break;default:Tr(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Fg(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Ya(a,r);break;case 1:Un(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&Cg(a,a.return,c),Ya(a,r);break;case 27:(r&2)!==0&&Wv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||jo(a),Ya(a,r);break;case 6:jo(a);break;case 26:Un(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Be||c.parentNode.removeChild(c),Ya(a,r);break;case 22:a.memoizedState===null&&Ya(a,r);break;case 30:Un(a,a.return),Ya(a,r);break;case 7:Un(a,a.return);default:Ya(a,r)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=t,f=n,_=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:wi(c,f,a),Yo(4,f);break;case 1:if(wi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(lt){He(r,r.return,lt)}if(r=f,c=r.updateQueue,c!==null){var I=r.stateNode;try{var J=c.shared.hiddenCallbacks;if(J!==null)for(c.shared.hiddenCallbacks=null,c=0;c<J.length;c++)m0(J[c],I)}catch(lt){He(r,r.return,lt)}}b&&_&64&&wg(f),Hi(f,f.return);break;case 27:(a&2)!==0&&Ng(f);case 5:f.tag!==5&&f.tag!==27||Rg(f),wi(c,f,a),b&&r===null&&_&4&&fh(f),Hi(f,f.return);break;case 6:Rg(f);break;case 26:I=f.stateNode,f.memoizedState!==null||I===null||bn||od(al(I.ownerDocument),f.type,I),wi(c,f,a),b&&r===null&&_&4&&fh(f),Hi(f,f.return);break;case 12:wi(c,f,a);break;case 31:wi(c,f,a),b&&_&4&&kg(c,f);break;case 13:wi(c,f,a),b&&_&4&&Xg(c,f);break;case 22:f.memoizedState===null&&wi(c,f,a),Hi(f,f.return);break;case 30:wi(c,f,a),Hi(f,f.return);break;case 7:Hi(f,f.return);default:wi(c,f,a)}n=n.sibling}}function bh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Oo(a))}function Th(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Oo(t))}function xi(t,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)jg(t,n,a,r),n=n.sibling;else c&&zg(n)}function jg(t,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&wc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,r),f&2048&&Yo(9,n);break;case 1:xi(t,n,a,r);break;case 3:xi(t,n,a,r),c&&Sh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Oo(f)));break;case 12:if(f&2048){xi(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,b=_.id,I=_.onPostCommit;typeof I=="function"&&I(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){He(n,n.return,J)}}else xi(t,n,a,r);break;case 31:xi(t,n,a,r);break;case 13:xi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(c&&b!==null&&b.memoizedState===null&&wc(b),_._visibility&2?xi(t,n,a,r):Ko(t,n)):(c&&b!==null&&b.memoizedState!==null&&wc(n),_._visibility&2?xi(t,n,a,r):(_._visibility|=2,Ar(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&bh(b,n);break;case 24:xi(t,n,a,r),f&2048&&Th(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Vi(f.child,!0),Vi(n.child,!0))),xi(t,n,a,r);break;default:xi(t,n,a,r)}}function Ar(t,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,b=a,I=r,J=_.flags;switch(_.tag){case 0:case 11:case 15:Ar(f,_,b,I,c),Yo(8,_);break;case 23:break;case 22:var lt=_.stateNode;_.memoizedState!==null?lt._visibility&2?Ar(f,_,b,I,c):Ko(f,_):(lt._visibility|=2,Ar(f,_,b,I,c)),c&&J&2048&&bh(_.alternate,_);break;case 24:Ar(f,_,b,I,c),c&&J&2048&&Th(_.alternate,_);break;default:Ar(f,_,b,I,c)}n=n.sibling}}function Ko(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,c=r.flags;switch(r.tag){case 22:Ko(a,r),c&2048&&bh(r.alternate,r);break;case 24:Ko(a,r),c&2048&&Th(r.alternate,r);break;default:Ko(a,r)}n=n.sibling}}var zs=8192;function Bs(t,n,a){if(t.subtreeFlags&zs)for(t=t.child;t!==null;)Zg(t,n,a),t=t.sibling}function Zg(t,n,a){switch(t.tag){case 26:Bs(t,n,a),t.flags&zs&&(t.memoizedState!==null?Z1(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&n_(a,t)));break;case 5:Bs(t,n,a),t.flags&zs&&(t=t.stateNode,(n&335544128)===n&&n_(a,t));break;case 3:case 4:var r=Ai;Ai=al(t.stateNode.containerInfo),Bs(t,n,a),Ai=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=zs,zs=16777216,Bs(t,n,a),zs=r):Bs(t,n,a));break;case 30:if((t.flags&zs)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var c=t.stateNode;c.paired=null,si===null&&(si=new Map),si.set(r,c)}Bs(t,n,a);break;default:Bs(t,n,a)}}function Kg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,Jg(r,t)}Kg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Qg(t),t=t.sibling}function Qg(t){switch(t.tag){case 0:case 11:case 15:Qo(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Qo(t);break;case 12:Qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Nc(t)):Qo(t);break;default:Qo(t)}}function Nc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Tn=r,Jg(r,t)}Kg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Nc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Nc(n));break;default:Nc(n)}t=t.sibling}}function Jg(t,n){for(;Tn!==null;){var a=Tn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Oo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Tn=r;else t:for(a=t;Tn!==null;){r=Tn;var c=r.sibling,f=r.return;if(Gg(r),r===a){Tn=null;break t}if(c!==null){c.return=f,Tn=c;break t}Tn=f}}}var XS={getCacheForType:function(t){var n=Rn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Rn(fn).controller.signal}},qS=typeof WeakMap=="function"?WeakMap:Map,ze=0,Ye=null,be=null,we=0,Fe=0,ri=null,ja=!1,wr=!1,Ah=!1,ga=0,on=0,Za=0,Is=0,Uc=0,oi=0,Cr=0,Jo=null,Jn=null,wh=!1,Lc=0,$g=0,Oc=1/0,Pc=null,Ka=null,sn=0,Ci=null,Fs=null,Wi=0,Ch=0,Rh=null,tv=null,Rr=null,Dr=null,Nr=null,$o=0,zc=null;function li(){return(ze&2)!==0&&we!==0?we&-we:wt.T!==null?Fh():et()}function ev(){if(oi===0)if((we&536870912)===0||ye){var t=xs;xs<<=1,(xs&3932160)===0&&(xs=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function Ur(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Pv(ra(t.memoizedProps,a))),Dr===null&&(Dr=[]),Dr.push(n.bind(null,r))}}function $n(t,n,a){(t===Ye&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(Lr(t,0),Qa(t,we,oi,!1)),ys(t,a),((ze&2)===0||t!==Ye)&&(t===Ye&&((ze&2)===0&&(Is|=a),on===4&&Qa(t,we,oi,!1)),Yi(t))}function nv(t,n,a){if((ze&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),c=r?jS(t,n):Nh(t,n,!0),f=r;do{if(c===0){wr&&!r&&Qa(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!WS(a)){c=Nh(t,n,!1),f=!1;continue}if(c===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;c=Jo;var I=b.current.memoizedState.isDehydrated;if(I&&(Lr(b,_).flags|=256),_=Nh(b,_,!1),_!==2&&_!==6){if(Ah&&!I){b.errorRecoveryDisabledLanes|=f,Is|=f,c=4;break t}f=Jn,Jn=c,f!==null&&(Jn===null?Jn=f:Jn.push.apply(Jn,f))}c=_}if(f=!1,c!==2)continue}}if(c===1){Lr(t,0),Qa(t,n,0,!0);break}t:{switch(r=t,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Qa(r,n,oi,!ja);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Lc+300-W(),10<c)){if(Qa(r,n,oi,!ja),na(r,0,!0)!==0)break t;Wi=n,r.timeoutHandle=Kh(iv.bind(null,r,a,Jn,Pc,wh,n,oi,Is,Cr,ja,f,"Throttled",-0,0),c);break t}iv(r,a,Jn,Pc,wh,n,oi,Is,Cr,ja,f,null,-0,0)}}break}while(!0);Yi(t)}function iv(t,n,a,r,c,f,_,b,I,J,lt,vt,j,rt){t.timeoutHandle=-1;var Ht=n.subtreeFlags,te=(f&335544064)===f;if(vt=null,(te||Ht&8192||(Ht&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},si=null,Zg(n,f,vt),te&&(Ht=vt,te=t.containerInfo,te=(te.nodeType===9?te:te.ownerDocument).__reactViewTransition,te!=null&&(Ht.count++,Ht.waitingForViewTransition=!0,Ht=ol.bind(Ht),te.finished.then(Ht,Ht))),Ht=(f&62914560)===f?Lc-W():(f&4194048)===f?$g-W():0,Ht=K1(vt,Ht),Ht!==null)){Wi=f,t.cancelPendingCommit=Ht(fv.bind(null,t,n,f,a,r,c,_,b,I,J,lt,vt,null,j,rt)),Qa(t,f,_,!J);return}fv(t,n,f,a,r,c,_,b,I,J,lt,vt)}function WS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!ii(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Qa(t,n,a,r){n=So(t,n),n&=~Uc,n&=~Is,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var c=n;0<c;){var f=31-Bn(c),_=1<<f;r[f]=-1,c&=~_}a!==0&&Ol(t,a,n)}function Bc(){return(ze&6)===0?(tl(0),!1):!0}function Dh(){if(be!==null){if(Fe===0)var t=be.return;else t=be,ua=As=null,If(t),xr=null,Bo=0,t=be;for(;t!==null;)Ag(t.alternate,t),t=t.return;be=null}}function Lr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,g1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Dh(),Ye=t,be=a=la(t.current,null),we=n,Fe=0,ri=null,ja=!1,wr=Na(t,n),Ah=!1,Cr=oi=Uc=Is=Za=on=0,Jn=Jo=null,wh=!1,ga=So(t,n),ql(),a}function av(t,n){pe=null,wt.H=gc,n===_r||n===nc?(n=f0(),Fe=3):n===Tf?(n=f0(),Fe=4):Fe=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,be===null&&(on=1,vc(t,mi(n,t.current)))}function sv(){var t=Dn.current;return t===null?!0:(we&4194048)===we?Fn===null:(we&62914560)===we||(we&536870912)!==0?t===Fn:!1}function rv(){var t=wt.H;return wt.H=gc,t===null?gc:t}function ov(){var t=wt.A;return wt.A=XS,t}function Ic(){on=4,ja||(we&4194048)!==we&&Dn.current!==null||(wr=!0),(Za&134217727)===0&&(Is&134217727)===0||Ye===null||Qa(Ye,we,oi,!1)}function Nh(t,n,a){var r=ze;ze|=2;var c=rv(),f=ov();(Ye!==t||we!==n)&&(Pc=null,Lr(t,n)),n=!1;var _=on;t:do try{if(Fe!==0&&be!==null){var b=be,I=ri;switch(Fe){case 8:Dh(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var J=Fe;if(Fe=0,ri=null,Or(t,b,I,J),a&&wr){_=0;break t}break;default:J=Fe,Fe=0,ri=null,Or(t,b,I,J)}}YS(),_=on;break}catch(lt){av(t,lt)}while(!0);return n&&t.shellSuspendCounter++,ua=As=null,ze=r,wt.H=c,wt.A=f,be===null&&(Ye=null,we=0,ql()),_}function YS(){for(;be!==null;)lv(be)}function jS(t,n){var a=ze;ze|=2;var r=rv(),c=ov();Ye!==t||we!==n?(Pc=null,Oc=W()+500,Lr(t,n)):wr=Na(t,n);t:do try{if(Fe!==0&&be!==null){n=be;var f=ri;e:switch(Fe){case 1:Fe=0,ri=null,Or(t,n,f,1);break;case 2:case 9:if(c0(f)){Fe=0,ri=null,cv(n);break}n=function(){Fe!==2&&Fe!==9||Ye!==t||(Fe=7),Yi(t)},f.then(n,n);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:c0(f)?(Fe=0,ri=null,cv(n)):(Fe=0,ri=null,Or(t,n,f,7));break;case 5:var _=null;switch(be.tag){case 26:_=be.memoizedState;case 5:case 27:var b=be;if(_?t_(_):b.stateNode.complete){Fe=0,ri=null;var I=b.sibling;if(I!==null)be=I;else{var J=b.return;J!==null?(be=J,Fc(J)):be=null}break e}}Fe=0,ri=null,Or(t,n,f,5);break;case 6:Fe=0,ri=null,Or(t,n,f,6);break;case 8:Dh(),on=6;break t;default:throw Error(s(462))}}ZS();break}catch(lt){av(t,lt)}while(!0);return ua=As=null,wt.H=r,wt.A=c,ze=a,be!==null?0:(Ye=null,we=0,ql(),on)}function ZS(){for(;be!==null&&!de();)lv(be)}function lv(t){var n=bg(t.alternate,t,ga);t.memoizedProps=t.pendingProps,n===null?Fc(t):be=n}function cv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=vg(a,n,n.pendingProps,n.type,void 0,we);break;case 11:n=vg(a,n,n.pendingProps,n.type.render,n.ref,we);break;case 5:If(n);var r=n;r===En&&(ye?(Ql(r),r.tag===5&&r.stateNode!=null&&(Ke=r.stateNode)):(Ql(r),ye=!0));default:Ag(a,n),n=be=Jm(n,ga),n=bg(a,n,ga)}t.memoizedProps=t.pendingProps,n===null?Fc(t):be=n}function Or(t,n,a,r){ua=As=null,If(n),xr=null,Bo=0;var c=n.return;try{if(zS(t,c,n,a,we)){on=1,vc(t,mi(a,t.current)),be=null;return}}catch(f){if(c!==null)throw be=c,f;on=1,vc(t,mi(a,t.current)),be=null;return}n.flags&32768?(ye||r===1?t=!0:wr||(we&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),uv(n,t)):Fc(n)}function Fc(t){var n=t;do{if((n.flags&32768)!==0){uv(n,ja);return}t=n.return;var a=HS(n.alternate,n,ga);if(a!==null){be=a;return}if(n=n.sibling,n!==null){be=n;return}be=n=t}while(n!==null);on===0&&(on=5)}function uv(t,n){do{var a=GS(t.alternate,t);if(a!==null){a.flags&=32767,be=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){be=t;return}be=t=a}while(t!==null);on=6,be=null}function fv(t,n,a,r,c,f,_,b,I,J,lt,vt){t.cancelPendingCommit=null;do Hc();while(sn!==0);if((ze&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ye&&(be=Ye=null,we=0),Fs=n,Ci=t,Wi=a,Rh=c,tv=r,KS(t,n,a,_,b,I,vt)}}function KS(t,n,a,r,c,f,_){var b=n.lanes|n.childLanes;if(Ch=b,b|=hf,Vu(t,a,b,r,c,f),Dr=null,(a&335544064)===a?(Nr=bS(t),r=10262):(Nr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,n1(Xt,function(){return Ph(),null})):(t.callbackNode=null,t.callbackPriority=0),Tc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null,c=Ut.p,Ut.p=2,f=ze,ze|=4;try{VS(t,n,a)}finally{ze=f,Ut.p=c,wt.T=r}}sn=1,Tc?Rr=M1(_,t.containerInfo,Nr,Uh,Lh,JS,Oh,Ph,QS):(Uh(),Lh(),Oh())}function QS(t){if(sn!==0){var n=Ci.onRecoverableError;n(t,{componentStack:null})}}function JS(){sn===3&&(sn=0,Yg(Fs,Ci),sn=4)}function Uh(){if(sn===1){sn=0;var t=Ci,n=Fs,a=Wi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=wt.T,wt.T=null;var c=Ut.p;Ut.p=2;var f=ze;ze|=4;try{Zo=Cc=!1,qg(n,t,a),a=Yh;var _=Vm(t.containerInfo),b=a.focusedElem,I=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&Gm(b.ownerDocument.documentElement,b)){if(I!==null&&of(b)){var J=I.start,lt=I.end;if(lt===void 0&&(lt=J),"selectionStart"in b)b.selectionStart=J,b.selectionEnd=Math.min(lt,b.value.length);else{var vt=b.ownerDocument||document,j=vt&&vt.defaultView||window;if(j.getSelection){var rt=j.getSelection(),Ht=b.textContent.length,te=Math.min(I.start,Ht),me=I.end===void 0?te:Math.min(I.end,Ht);!rt.extend&&te>me&&(_=me,me=te,te=_);var K=Hm(b,te),k=Hm(b,me);if(K&&k&&(rt.rangeCount!==1||rt.anchorNode!==K.node||rt.anchorOffset!==K.offset||rt.focusNode!==k.node||rt.focusOffset!==k.offset)){var it=vt.createRange();it.setStart(K.node,K.offset),rt.removeAllRanges(),te>me?(rt.addRange(it),rt.extend(k.node,k.offset)):(it.setEnd(k.node,k.offset),rt.addRange(it))}}}}for(vt=[],rt=b;rt=rt.parentNode;)rt.nodeType===1&&vt.push({element:rt,left:rt.scrollLeft,top:rt.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var gt=vt[b];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Vr=!!Wh,Yh=Wh=null}finally{ze=f,Ut.p=c,wt.T=r}}t.current=n,sn=2}}function Lh(){if(sn===2){sn=0;var t=Ci,n=Fs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=wt.T,wt.T=null;var r=Ut.p;Ut.p=2;var c=ze;ze|=4;try{Fg(t,n.alternate,n)}finally{ze=c,Ut.p=r,wt.T=a}}sn=3}}function Oh(){if(sn===4||sn===3){sn=0;var t=Rr;Rr=null,Pe();var n=Ci,a=Fs,r=Wi,c=tv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?sn=5:(sn=0,Fs=Ci=null,hv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Ka=null),ut(r),a=a.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=wt.T,f=Ut.p,Ut.p=2,wt.T=null;try{for(var _=n.onRecoverableError,b=0;b<c.length;b++){var I=c[b];_(I.value,{componentStack:I.stack})}}finally{wt.T=a,Ut.p=f}}if(c=Dr,_=Nr,Nr=null,c!==null&&(Dr=null,_===null&&(_=[]),t!==null))for(I=0;I<c.length;I++)a=(0,c[I])(_),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Hc(),Yi(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===zc?$o++:($o=0,zc=n):($o=0,zc=null),tl(0)}}function hv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Oo(n)))}function Hc(){return Rr!==null&&(Rr.skipTransition(),Rr=null),Uh(),Lh(),Oh(),Ph()}function Ph(){if(sn!==5)return!1;var t=Ci,n=Ch;Ch=0;var a=ut(Wi),r=wt.T,c=Ut.p;try{Ut.p=32>a?32:a,wt.T=null,a=Rh,Rh=null;var f=Ci,_=Wi;if(sn=0,Fs=Ci=null,Wi=0,(ze&6)!==0)throw Error(s(331));var b=ze;if(ze|=4,Qg(f.current),jg(f,f.current,_,a),ze=b,tl(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{Ut.p=c,wt.T=r,hv(t,n)}}function dv(t,n,a){n=mi(a,n),n=Jf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(ys(t,2),Yi(t))}function He(t,n,a){if(t.tag===3)dv(t,t,a);else for(;n!==null;){if(n.tag===3){dv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ka===null||!Ka.has(r))){t=mi(a,t),a=cg(2),r=Va(n,a,2),r!==null&&(ug(a,r,n,t),ys(r,2),Yi(r));break}}n=n.return}}function zh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new qS;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Ah=!0,c.add(a),t=$S.bind(null,t,n,a),n.then(t,t))}function $S(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ye===t&&(we&a)===a&&((on===4||on===3&&(we&62914560)===we&&300>W()-Lc)&&(ze&2)===0?Lr(t,0):Uc|=a,Cr===we&&(Cr=0)),Yi(t)}function pv(t,n){n===0&&(n=Ll()),t=Es(t,n),t!==null&&(ys(t,n),Yi(t))}function t1(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),pv(t,a)}function e1(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,c=t.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),pv(t,a)}function n1(t,n){return jt(t,n)}var Pr=null,zr=null,Bh=!1,Gc=!1,Ih=!1,Ja=0;function Yi(t){t!==zr&&t.next===null&&(zr===null?Pr=zr=t:zr=zr.next=t),Gc=!0,Bh||(Bh=!0,a1())}function tl(t,n){if(!Ih&&Gc){Ih=!0;do for(var a=!1,r=Pr;r!==null;){if(t!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var _=r.suspendedLanes,b=r.pingedLanes;f=(1<<31-Bn(42|t)+1)-1,f&=c&~(_&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,_v(r,f))}else f=we,f=na(r,r===Ye?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Na(r,f)||(a=!0,_v(r,f));r=r.next}while(a);Ih=!1}}function i1(){mv()}function mv(){Gc=Bh=!1;var t=0;Ja!==0&&m1()&&(t=Ja);for(var n=W(),a=null,r=Pr;r!==null;){var c=r.next,f=gv(r,n);f===0?(r.next=null,a===null?Pr=c:a.next=c,c===null&&(zr=a)):(a=r,(t!==0||(f&3)!==0)&&(Gc=!0)),r=c}sn!==0&&sn!==5||tl(t),Ja!==0&&(Ja=0)}function gv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,c=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Bn(f),b=1<<_,I=c[_];I===-1?((b&a)===0||(b&r)!==0)&&(c[_]=Gu(b,n)):I<=n&&(t.expiredLanes|=b),f&=~b}if(n=Ye,a=we,a=na(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&ge(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&ge(r),ut(a)){case 2:case 8:a=St;break;case 32:a=Xt;break;case 268435456:a=oe;break;default:a=Xt}return r=vv.bind(null,t),a=jt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&ge(r),t.callbackPriority=2,t.callbackNode=null,2}function vv(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Hc()&&t.callbackNode!==a)return null;var r=we;return r=na(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(nv(t,r,n),gv(t,W()),t.callbackNode!=null&&t.callbackNode===a?vv.bind(null,t):null)}function _v(t,n){if(Hc())return null;nv(t,n,!0)}function a1(){v1(function(){(ze&6)!==0?jt(ht,i1):mv()})}function Fh(){if(Ja===0){var t=Rs;t===0&&(t=_s,_s<<=1,(_s&261888)===0&&(_s=256)),Ja=t}return Ja}function xv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(t)}function s1(t,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=xv((c[Gt]||null).action),_=r.submitter;_&&(n=(n=_[Gt]||null)?xv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var b=new Gl("action","action",null,r,c);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ja!==0){var I=new FormData(c,_);Yf(a,{pending:!0,data:I,method:c.method,action:f},null,I)}}else typeof f=="function"&&(b.preventDefault(),I=new FormData(c,_),Yf(a,{pending:!0,data:I,method:c.method,action:f},f,I))},currentTarget:c}]})}}for(var Hh=0;Hh<ff.length;Hh++){var Gh=ff[Hh],r1=Gh.toLowerCase(),o1=Gh[0].toUpperCase()+Gh.slice(1);bi(r1,"on"+o1)}bi(qm,"onAnimationEnd"),bi(Wm,"onAnimationIteration"),bi(Ym,"onAnimationStart"),bi("dblclick","onDoubleClick"),bi("focusin","onFocus"),bi("focusout","onBlur"),bi(gS,"onTransitionRun"),bi(vS,"onTransitionStart"),bi(_S,"onTransitionCancel"),bi(jm,"onTransitionEnd"),gn("onMouseEnter",["mouseout","mouseover"]),gn("onMouseLeave",["mouseout","mouseover"]),gn("onPointerEnter",["pointerout","pointerover"]),gn("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var el="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),l1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(el));function yv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var b=r[_],I=b.instance,J=b.currentTarget;if(b=b.listener,I!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=J;try{f(c)}catch(lt){Xl(lt)}c.currentTarget=null,f=I}else for(_=0;_<r.length;_++){if(b=r[_],I=b.instance,J=b.currentTarget,b=b.listener,I!==f&&c.isPropagationStopped())break t;f=b,c.currentTarget=J;try{f(c)}catch(lt){Xl(lt)}c.currentTarget=null,f=I}}}}function Te(t,n){var a=n[ue];a===void 0&&(a=n[ue]=new Set);var r=t+"__bubble";a.has(r)||(Sv(n,t,2,!1),a.add(r))}function Vh(t,n,a){var r=0;n&&(r|=4),Sv(a,t,r,n)}var Vc="_reactListening"+Math.random().toString(36).slice(2);function kh(t){if(!t[Vc]){t[Vc]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(l1.has(a)||Vh(a,!1,t),Vh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Vc]||(n[Vc]=!0,Vh("selectionchange",!1,n))}}function Sv(t,n,a,r){switch(u_(n)){case 2:var c=tM;break;case 8:c=eM;break;default:c=cd}a=c.bind(null,n,a,t),c=void 0,!Ku||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?t.addEventListener(n,a,{capture:!0,passive:c}):t.addEventListener(n,a,!0):c!==void 0?t.addEventListener(n,a,{passive:c}):t.addEventListener(n,a,!1)}function Xh(t,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var b=r.stateNode.containerInfo;if(b===c)break;if(_===4)for(_=r.return;_!==null;){var I=_.tag;if((I===3||I===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;b!==null;){if(_=ee(b),_===null)return;if(I=_.tag,I===5||I===6||I===26||I===27){r=f=_;continue t}b=b.parentNode}}r=r.return}Sm(function(){var J=f,lt=ju(a),vt=[];t:{var j=Zm.get(t);if(j!==void 0){var rt=Gl,Ht=t;switch(t){case"keypress":if(Fl(a)===0)break t;case"keydown":case"keyup":rt=Wy;break;case"focusin":Ht="focus",rt=tf;break;case"focusout":Ht="blur",rt=tf;break;case"beforeblur":case"afterblur":rt=tf;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":rt=bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":rt=Oy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":rt=Qy;break;case qm:case Wm:case Ym:rt=By;break;case jm:rt=$y;break;case"scroll":case"scrollend":rt=Uy;break;case"wheel":rt=eS;break;case"copy":case"cut":case"paste":rt=Fy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":rt=Am;break;case"submit":rt=Zy;break;case"toggle":case"beforetoggle":rt=iS}var te=(n&4)!==0,me=!te&&(t==="scroll"||t==="scrollend"),K=te?j!==null?j+"Capture":null:j;te=[];for(var k=J,it;k!==null;){var gt=k;if(it=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||it===null||K===null||(gt=Eo(k,K),gt!=null&&te.push(nl(k,gt,it))),me)break;k=k.return}0<te.length&&(j=new rt(j,Ht,null,a,lt),vt.push({event:j,listeners:te}))}}if((n&7)===0){t:{if(rt=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",rt&&a!==Yu&&(Ht=a.relatedTarget||a.fromElement)&&(ee(Ht)||Ht[le]))break t;(j||rt)&&(Ht=lt.window===lt?lt:(rt=lt.ownerDocument)?rt.defaultView||rt.parentWindow:window,j?(rt=a.relatedTarget||a.toElement,j=J,rt=rt?ee(rt):null,rt!==null&&(me=u(rt),te=rt.tag,rt!==me||te!==5&&te!==27&&te!==6)&&(rt=null)):(j=null,rt=J),j!==rt&&(te=bm,gt="onMouseLeave",K="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(te=Am,gt="onPointerLeave",K="onPointerEnter",k="pointer"),me=j==null?Ht:Ae(j),it=rt==null?Ht:Ae(rt),Ht=new te(gt,k+"leave",j,a,lt),Ht.target=me,Ht.relatedTarget=it,gt=null,ee(lt)===J&&(te=new te(K,k+"enter",rt,a,lt),te.target=it,te.relatedTarget=me,gt=te),me=gt,te=j&&rt?z(j,rt,c1):null,j!==null&&Mv(vt,Ht,j,te,!1),rt!==null&&me!==null&&Mv(vt,me,rt,te,!0)))}t:{if(j=J?Ae(J):window,rt=j.nodeName&&j.nodeName.toLowerCase(),rt==="select"||rt==="input"&&j.type==="file")var Qt=Om;else if(Um(j))if(Pm)Qt=dS;else{Qt=fS;var Ce=uS}else rt=j.nodeName,!rt||rt.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?J&&Wu(J.elementType)&&(Qt=Om):Qt=hS;if(Qt&&(Qt=Qt(t,J))){Lm(vt,Qt,a,lt);break t}Ce&&Ce(t,j,J)}switch(Ce=J?Ae(J):window,t){case"focusin":(Um(Ce)||Ce.contentEditable==="true")&&(ur=Ce,lf=J,No=null);break;case"focusout":No=lf=ur=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,km(vt,a,lt);break;case"selectionchange":if(mS)break;case"keydown":case"keyup":km(vt,a,lt)}var ne;if(nf)t:{switch(t){case"compositionstart":var ce="onCompositionStart";break t;case"compositionend":ce="onCompositionEnd";break t;case"compositionupdate":ce="onCompositionUpdate";break t}ce=void 0}else cr?Dm(t,a)&&(ce="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ce="onCompositionStart");ce&&(wm&&a.locale!=="ko"&&(cr||ce!=="onCompositionStart"?ce==="onCompositionEnd"&&cr&&(ne=Mm()):(La=lt,Qu="value"in La?La.value:La.textContent,cr=!0)),Ce=kc(J,ce),0<Ce.length&&(ce=new Tm(ce,t,null,a,lt),vt.push({event:ce,listeners:Ce}),ne?ce.data=ne:(ne=Nm(a),ne!==null&&(ce.data=ne)))),(ne=sS?rS(t,a):oS(t,a))&&(ce=kc(J,"onBeforeInput"),0<ce.length&&(Ce=new Tm("onBeforeInput","beforeinput",null,a,lt),vt.push({event:Ce,listeners:ce}),Ce.data=ne)),s1(vt,t,J,a,lt)}yv(vt,n)})}function nl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function kc(t,n){for(var a=n+"Capture",r=[];t!==null;){var c=t,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Eo(t,a),c!=null&&r.unshift(nl(t,c,f)),c=Eo(t,n),c!=null&&r.push(nl(t,c,f))),t.tag===3)return r;t=t.return}return[]}function c1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Mv(t,n,a,r,c){for(var f=n._reactName,_=[];a!==null&&a!==r;){var b=a,I=b.alternate,J=b.stateNode;if(b=b.tag,I!==null&&I===r)break;b!==5&&b!==26&&b!==27||J===null||(I=J,c?(J=Eo(a,f),J!=null&&_.unshift(nl(a,J,I))):c||(J=Eo(a,f),J!=null&&_.push(nl(a,J,I)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var u1=/\r\n?/g,f1=/\u0000|\uFFFD/g;function Ev(t){return(typeof t=="string"?t:""+t).replace(u1,`
`).replace(f1,"")}function bv(t,n){return n=Ev(n),Ev(t)===n}function Ge(t,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||rr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&rr(t,""+r);else return;break;case"className":zl(t,"class",r);break;case"tabIndex":zl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":zl(t,a,r);break;case"style":xm(t,r,f);return;case"data":if(n!=="object"){zl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",c.name,c,null),Ge(t,n,"formEncType",c.formEncType,c,null),Ge(t,n,"formMethod",c.formMethod,c,null),Ge(t,n,"formTarget",c.formTarget,c,null)):(Ge(t,n,"encType",c.encType,c,null),Ge(t,n,"method",c.method,c,null),Ge(t,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Bl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Bi);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Bl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Pl(t,"popover",r);break;case"xlinkActuate":aa(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":aa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":aa(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":aa(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":aa(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":aa(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":aa(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":aa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":aa(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Pl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Dy.get(a)||a,Pl(t,a,r);else return}Le=!0}function qh(t,n,a,r,c,f){switch(a){case"style":xm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")rr(t,r);else if(typeof r=="number"||typeof r=="bigint")rr(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Bi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=t[Gt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,c);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Pl(t,a,r)}return}Le=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,f,_,a,null)}}c&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var b=f=_=c=null,I=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var lt=a[r];if(lt!=null)switch(r){case"name":c=lt;break;case"type":_=lt;break;case"checked":I=lt;break;case"defaultChecked":J=lt;break;case"value":f=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Ge(t,n,r,lt,a,null)}}mm(t,f,b,I,J,_,c,!1);return;case"select":Te("invalid",t),r=_=f=null;for(c in a)if(a.hasOwnProperty(c)&&(b=a[c],b!=null))switch(c){case"value":f=b;break;case"defaultValue":_=b;break;case"multiple":r=b;default:Ge(t,n,c,b,a,null)}n=f,a=_,t.multiple=!!r,n!=null?sr(t,!!r,n,!1):a!=null&&sr(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":r=b;break;case"defaultValue":c=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Ge(t,n,_,b,a,null)}vm(t,r,c,f);return;case"option":for(I in a)if(a.hasOwnProperty(I)&&(r=a[I],r!=null))switch(I){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ge(t,n,I,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<el.length;r++)Te(el[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,J,r,a,null)}return;default:if(Wu(n)){for(lt in a)a.hasOwnProperty(lt)&&(r=a[lt],r!==void 0&&qh(t,n,lt,r,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(r=a[b],r!=null&&Ge(t,n,b,r,a,null))}var h1={};function d1(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,_=null,b=null,I=null,J=null,lt=null;for(rt in a){var vt=a[rt];if(a.hasOwnProperty(rt)&&vt!=null)switch(rt){case"checked":break;case"value":break;case"defaultValue":I=vt;default:r.hasOwnProperty(rt)||Ge(t,n,rt,null,r,vt)}}for(var j in r){var rt=r[j];if(vt=a[j],r.hasOwnProperty(j)&&(rt!=null||vt!=null))switch(j){case"type":rt!==vt&&(Le=!0),f=rt;break;case"name":rt!==vt&&(Le=!0),c=rt;break;case"checked":rt!==vt&&(Le=!0),J=rt;break;case"defaultChecked":rt!==vt&&(Le=!0),lt=rt;break;case"value":rt!==vt&&(Le=!0),_=rt;break;case"defaultValue":rt!==vt&&(Le=!0),b=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:rt!==vt&&Ge(t,n,j,rt,r,vt)}}Xu(t,_,b,I,J,lt,f,c);return;case"select":rt=_=b=j=null;for(f in a)if(I=a[f],a.hasOwnProperty(f)&&I!=null)switch(f){case"value":break;case"multiple":rt=I;default:r.hasOwnProperty(f)||Ge(t,n,f,null,r,I)}for(c in r)if(f=r[c],I=a[c],r.hasOwnProperty(c)&&(f!=null||I!=null))switch(c){case"value":f!==I&&(Le=!0),j=f;break;case"defaultValue":f!==I&&(Le=!0),b=f;break;case"multiple":f!==I&&(Le=!0),_=f;default:f!==I&&Ge(t,n,c,f,r,I)}n=b,a=_,r=rt,j!=null?sr(t,!!a,j,!1):!!r!=!!a&&(n!=null?sr(t,!!a,n,!0):sr(t,!!a,a?[]:"",!1));return;case"textarea":rt=j=null;for(b in a)if(c=a[b],a.hasOwnProperty(b)&&c!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ge(t,n,b,null,r,c)}for(_ in r)if(c=r[_],f=a[_],r.hasOwnProperty(_)&&(c!=null||f!=null))switch(_){case"value":c!==f&&(Le=!0),j=c;break;case"defaultValue":c!==f&&(Le=!0),rt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&Ge(t,n,_,c,r,f)}gm(t,j,rt);return;case"option":for(var Ht in a)if(j=a[Ht],a.hasOwnProperty(Ht)&&j!=null&&!r.hasOwnProperty(Ht))switch(Ht){case"selected":t.selected=!1;break;default:Ge(t,n,Ht,null,r,j)}for(I in r)if(j=r[I],rt=a[I],r.hasOwnProperty(I)&&j!==rt&&(j!=null||rt!=null))switch(I){case"selected":j!==rt&&(Le=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Ge(t,n,I,j,r,rt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var te in a)j=a[te],a.hasOwnProperty(te)&&j!=null&&!r.hasOwnProperty(te)&&Ge(t,n,te,null,r,j);for(J in r)if(j=r[J],rt=a[J],r.hasOwnProperty(J)&&j!==rt&&(j!=null||rt!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Ge(t,n,J,j,r,rt)}return;default:if(Wu(n)){for(var me in a)j=a[me],a.hasOwnProperty(me)&&j!==void 0&&!r.hasOwnProperty(me)&&qh(t,n,me,void 0,r,j);for(lt in r)j=r[lt],rt=a[lt],!r.hasOwnProperty(lt)||j===rt||j===void 0&&rt===void 0||qh(t,n,lt,j,r,rt);return}}for(var K in a)j=a[K],a.hasOwnProperty(K)&&j!=null&&!r.hasOwnProperty(K)&&Ge(t,n,K,null,r,j);for(vt in r)j=r[vt],rt=a[vt],!r.hasOwnProperty(vt)||j===rt||j==null&&rt==null||Ge(t,n,vt,j,r,rt)}function Tv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function p1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,_=c.initiatorType,b=c.duration;if(f&&b&&Tv(_)){for(_=0,b=c.responseEnd,r+=1;r<a.length;r++){var I=a[r],J=I.startTime;if(J>b)break;var lt=I.transferSize,vt=I.initiatorType;lt&&Tv(vt)&&(I=I.responseEnd,_+=lt*(I<b?1:(b-J)/(I-J)))}if(--r,n+=8*(f+_)/(c.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Wh=null,Yh=null;function il(t){return t.nodeType===9?t:t.ownerDocument}function Av(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function wv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Cv(t,n,a,r){return a=il(a).createElement(t),a[Pt]=r,a[Gt]=n,Ln(a,t,n),$e(a),a}function jh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Zh=null;function m1(){var t=window.event;return t&&t.type==="popstate"?t===Zh?!1:(Zh=t,!0):(Zh=null,!1)}var Kh=typeof setTimeout=="function"?setTimeout:void 0,g1=typeof clearTimeout=="function"?clearTimeout:void 0,Rv=typeof Promise=="function"?Promise:void 0,Dv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kh,v1=typeof queueMicrotask=="function"?queueMicrotask:typeof Rv<"u"?function(t){return Rv.resolve(null).then(t).catch(_1)}:Kh;function _1(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function Nv(t,n){var a=n,r=0;do{var c=a.nextSibling;if(t.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(c),kr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ad(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,ad(a);for(var f=a.firstChild;f;){var _=f.nextSibling,b=f.nodeName;f[Ze]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&ad(t.ownerDocument.body);a=c}while(a);kr(n)}function Uv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Lv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Ov(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function x1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Qh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return x1(n,a,t)}function y1(t){return t.documentElement.clientHeight}function S1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function M1(t,n,a,r,c,f,_,b,I){var J=n.nodeType===9?n:n.ownerDocument;try{var lt=J.startViewTransition({update:function(){var j=J.defaultView,rt=j.navigation&&j.navigation.transition,Ht=J.fonts.status;r();var te=[];if(Ht==="loaded"&&(y1(J),J.fonts.status==="loading"&&te.push(J.fonts.ready)),Ht=te.length,t!==null)for(var me=t.suspenseyImages,K=0,k=0;k<me.length;k++){var it=me[k];if(!it.complete){var gt=it.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<j.innerHeight&&gt.left<j.innerWidth){if(K+=e_(it),K>Wc){te.length=Ht;break}it=new Promise(S1.bind(it)),te.push(it)}}}if(0<te.length)return j=Promise.race([Promise.all(te),new Promise(function(Qt){return setTimeout(Qt,500)})]).then(c,c),(rt?Promise.allSettled([rt.finished,j]):j).then(f,f);if(c(),rt)return rt.finished.then(f,f);f()},types:a});J.__reactViewTransition=lt;var vt=[];return lt.ready.then(function(){for(var j=J.documentElement.getAnimations({subtree:!0}),rt=0;rt<j.length;rt++){var Ht=j[rt],te=Ht.effect,me=te.pseudoElement;if(me!=null&&me.startsWith("::view-transition")){vt.push(Ht),Ht=te.getKeyframes();for(var K=me=void 0,k=!0,it=0;it<Ht.length;it++){var gt=Ht[it],Qt=gt.width;if(me===void 0)me=Qt;else if(me!==Qt){k=!1;break}if(Qt=gt.height,K===void 0)K=Qt;else if(K!==Qt){k=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}k&&me!==void 0&&K!==void 0&&(te.setKeyframes(Ht),k=getComputedStyle(te.target,te.pseudoElement),k.width!==me||k.height!==K)&&(k=Ht[0],k.width=me,k.height=K,k=Ht[Ht.length-1],k.width=me,k.height=K,te.setKeyframes(Ht))}}_()},function(j){J.__reactViewTransition===lt&&(J.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&I(j)}finally{r(),c(),_()}}),lt.finished.finally(function(){for(var j=0;j<vt.length;j++)vt[j].cancel();J.__reactViewTransition===lt&&(J.__reactViewTransition=null),b()}),lt}catch{return r(),c(),_(),null}}function Hs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Hs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Hs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[c])}return r},Hs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pv(t){return{name:t,group:new Hs("group",t),imagePair:new Hs("image-pair",t),old:new Hs("old",t),new:new Hs("new",t)}}function ci(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ci.prototype.addEventListener=function(t,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Bv(f,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(I){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,I):n.handleEvent(I)}),r!==null&&(c=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Br(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:c}),m(this._fragmentFiber.child,!1,E1,t,b,r)}this._eventListeners=f}};function E1(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ci.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Bv(r,t,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Br(c.optionsOrUseCapture),m(this._fragmentFiber.child,!1,b1,t,a,c),r.splice(n,1),f!==null&&f()}};function b1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Br(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function zv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Bv(t,n,a,r){if(t.length===0)return-1;r=zv(r);for(var c=0;c<t.length;c++){var f=t[c];if(f.type===n&&f.listener===a&&zv(f.optionsOrUseCapture)===r)return c}return-1}ci.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Br(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Br(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ci.prototype.focus=function(t){m(this._fragmentFiber.child,!0,Iv,t,void 0,void 0)};function Iv(t,n){return t.tag===6?!1:(t=M(t),z1(t,n))}ci.prototype.focusLast=function(t){var n=[];m(this._fragmentFiber.child,!0,Jh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Iv(n[a],t);a--);};function Jh(t,n){return n.push(t),!1}ci.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=il(t).activeElement,t!==null&&m(this._fragmentFiber.child,!1,T1,t,void 0,void 0))};function T1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ci.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),m(this._fragmentFiber.child,!1,A1,t,void 0,void 0)};function A1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ci.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),m(this._fragmentFiber.child,!1,w1,t,void 0,void 0);for(var a=n=0;a<Ri.length;a++){var r=Ri[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ri[n++]=r}Ri.length=n}};function w1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ri=[],$h=!1;function C1(t,n,a){Ri.push({fragmentInstance:t,observer:n,instance:a}),$h||($h=!0,B1(function(){$h=!1;var r=Ri;Ri=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}ci.prototype.getClientRects=function(){var t=[];return m(this._fragmentFiber.child,!1,R1,t,void 0,void 0),t};function R1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ci.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ci.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];m(this._fragmentFiber.child,!1,Jh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(t);return a===t?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),c=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),c=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=c.compareDocumentPosition(t),I=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&c===t||I||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&c===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||D1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function D1(t,n,a,r,c){var f=ee(c);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=z(a,f,G),n===null?n=!1:(m(n,!0,L,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=z(r,f,G),n===null?n=!1:(m(n,!0,C,f,r),f=y,U=y=null,n=f!==null)),n):!1}function Fv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ci.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];m(this._fragmentFiber.child,!1,Jh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Fv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=M(c),Fv(c,a)):M(c).scrollIntoView(t),r+=a?-1:1}};function N1(t,n){return t=M(t),Hv(t,n),!1}function Hv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Gv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.addEventListener(c.type,c.attachedListener,Br(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,b=0;b<Ri.length;b++){var I=Ri[b];(I.fragmentInstance!==n||I.observer!==f||I.instance!==t)&&(Ri[_++]=I)}Ri.length=_,f.observe(t)}),Hv(t,n))}function U1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];t.removeEventListener(c.type,c.attachedListener,Br(c.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?C1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function td(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":td(a),Ee(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function L1(t,n,a,r){for(;t.nodeType===1;){var c=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ze])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==c.rel||t.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||t.getAttribute("title")!==(c.title==null?null:c.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(c.src==null?null:c.src)||t.getAttribute("type")!==(c.type==null?null:c.type)||t.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function O1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Vv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function ed(t){return t.data==="$?"||t.data==="$~"}function nd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function P1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var id=null;function kv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Xv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function z1(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function B1(t){Dv(function(){Dv(function(n){return t(n)})})}function qv(t,n,a){switch(n=il(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Wv(t,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&Ge(t,n,r,null,h1,c)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Bi&&(t.onclick=null),Ee(t)}function ad(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ee(t)}var Si=new Map,Yv=new Set;function al(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var va=Ut.d;Ut.d={f:I1,r:F1,D:H1,C:G1,L:V1,m:k1,X:q1,S:X1,M:W1};function I1(){var t=va.f(),n=Bc();return t||n}function F1(t){var n=nn(t);n!==null&&n.tag===5&&n.type==="form"?Z0(n):va.r(t)}var Ir=typeof document>"u"?null:document;function jv(t,n,a){var r=Ir;if(r&&typeof n=="string"&&n){var c=di(n);c='link[rel="'+t+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Yv.has(c)||(Yv.add(c),t={rel:t,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Ln(n,"link",t),$e(n),r.head.appendChild(n)))}}function H1(t){va.D(t),jv("dns-prefetch",t,null)}function G1(t,n){va.C(t,n),jv("preconnect",t,n)}function V1(t,n,a){va.L(t,n,a);var r=Ir;if(r&&t&&n){var c='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+di(a.imageSizes)+'"]')):c+='[href="'+di(t)+'"]';var f=c;switch(n){case"style":f=Fr(t);break;case"script":f=Hr(t)}if(!(Si.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(f,t),r.querySelector(c)!==null||n==="style"&&r.querySelector(sl(f))||n==="script"&&r.querySelector(rl(f))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[qe]=!0,_.onload=_.onerror=function(){In(_)}),$e(_),r.head.appendChild(_)}}}function k1(t,n){va.m(t,n);var a=Ir;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+di(r)+'"][href="'+di(t)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Hr(t)}if(!Si.has(f)&&(t=P({rel:"modulepreload",href:t},n),Si.set(f,t),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(rl(f)))return}r=a.createElement("link"),Ln(r,"link",t),$e(r),a.head.appendChild(r)}}}function X1(t,n,a){va.S(t,n,a);var r=Ir;if(r&&t){var c=Mn(r).hoistableStyles,f=Fr(t);n=n||"default";var _=c.get(f);if(!_){var b={loading:0,preload:null};if(_=r.querySelector(sl(f)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(f))&&sd(t,a);var I=_=r.createElement("link");$e(I),Ln(I,"link",t),I._p=new Promise(function(J,lt){I.onload=J,I.onerror=lt}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Xc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:b},c.set(f,_)}}}function q1(t,n){va.X(t,n);var a=Ir;if(a&&t){var r=Mn(a).hoistableScripts,c=Hr(t),f=r.get(c);f||(f=a.querySelector(rl(c)),f||(t=P({src:t,async:!0},n),(n=Si.get(c))&&rd(t,n),f=a.createElement("script"),$e(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function W1(t,n){va.M(t,n);var a=Ir;if(a&&t){var r=Mn(a).hoistableScripts,c=Hr(t),f=r.get(c);f||(f=a.querySelector(rl(c)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Si.get(c))&&rd(t,n),f=a.createElement("script"),$e(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function Zv(t,n,a,r){var c=(c=O.current)?al(c):null;if(!c)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Fr(a.href),n=Mn(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Fr(a.href);var f=Mn(c).hoistableStyles,_=f.get(t);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=c.querySelector(sl(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Si.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,f)),Y1(c,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Hr(a),n=Mn(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Fr(t){return'href="'+di(t)+'"'}function sl(t){return'link[rel="stylesheet"]['+t+"]"}function Kv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function Y1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[qe]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[qe]=!0,n.onload=n.onerror=In.bind(null,n),Ln(n,"link",a),$e(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Hr(t){return'[src="'+di(t)+'"]'}function rl(t){return"script[async]"+t}function Qv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(r)return n.instance=r,$e(r),r;var c=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),$e(r),Ln(r,"style",c),Xc(r,a.precedence,t),n.instance=r;case"stylesheet":c=Fr(a.href);var f=t.querySelector(sl(c));if(f)return n.state.loading|=4,n.instance=f,$e(f),f;r=Kv(a),(c=Si.get(c))&&sd(r,c),f=(t.ownerDocument||t).createElement("link"),$e(f);var _=f;return _._p=new Promise(function(b,I){_.onload=b,_.onerror=I}),Ln(f,"link",r),n.state.loading|=4,Xc(f,a.precedence,t),n.instance=f;case"script":return f=Hr(a.src),(c=t.querySelector(rl(f)))?(n.instance=c,$e(c),c):(r=a,(c=Si.get(f))&&(r=P({},a),rd(r,c)),t=t.ownerDocument||t,c=t.createElement("script"),$e(c),Ln(c,"link",r),t.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Xc(r,a.precedence,t));return n.instance}function Xc(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,_=0;_<r.length;_++){var b=r[_];if(b.dataset.precedence===n)f=b;else if(f!==c)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function rd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var qc=null;function Jv(t,n,a){if(qc===null){var r=new Map,c=qc=new Map;c.set(a,r)}else c=qc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),c=0;c<a.length;c++){var f=a[c];if(!(f[Ze]||f[Pt]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var b=r.get(_);b?b.push(f):r.set(_,[f])}}return r}function od(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function j1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function $v(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function t_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function e_(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function n_(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=e_(n),t.suspenseyImages.push(n)),t=Q1.bind(t),n.decode().then(t,t))}function Z1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Fr(r.href),f=n.querySelector(sl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=ol.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,$e(f);return}f=n.ownerDocument||n,r=Kv(r),(c=Si.get(c))&&sd(r,c),f=f.createElement("link"),$e(f);var _=f;_._p=new Promise(function(b,I){_.onload=b,_.onerror=I}),Ln(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=ol.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Wc=0;function K1(t,n){return t.stylesheets&&t.count===0&&jc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Wc===0&&(Wc=62500*p1());var c=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&jc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Wc?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function i_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)jc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function ol(){this.count--,i_(this)}function Q1(){this.imgCount--,i_(this)}var Yc=null;function jc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Yc=new Map,n.forEach(J1,t),Yc=null,ol.call(t))}function J1(t,n){if(!(n.state.loading&4)){var a=Yc.get(t);if(a)var r=a.get(null);else{a=new Map,Yc.set(t,a);for(var c=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var _=c[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,c),a.set(_,c),this.count++,r=ol.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(c,t.firstChild)),n.state.loading|=4}}var Gr={$$typeof:ot,Provider:null,Consumer:null,_currentValue:xe,_currentValue2:xe,_threadCount:0};function $1(t,n,a,r,c,f,_,b,I){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Mo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mo(0),this.hiddenUpdates=Mo(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=I,this.transitionTypes=null,this.incompleteTransitions=new Map}function a_(t,n,a,r,c,f,_,b,I,J,lt,vt){return t=new $1(t,n,a,_,I,J,lt,vt,b),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=Mf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Af(f),t}function s_(t){return t?(t=dr,t):dr}function r_(t,n,a,r,c,f){c=s_(c),r.context===null?r.context=c:r.pendingContext=c,r=Ga(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Va(t,r,n),a!==null&&($n(a,t,n),Io(a,t,n))}function o_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ld(t,n){o_(t,n),(t=t.alternate)&&o_(t,n)}function l_(t){if(t.tag===13||t.tag===31){var n=Es(t,67108864);n!==null&&$n(n,t,67108864),ld(t,67108864)}}function c_(t){if(t.tag===13||t.tag===31){var n=li();n=ct(n);var a=Es(t,n);a!==null&&$n(a,t,n),ld(t,n)}}var Vr=!0;function tM(t,n,a,r){var c=wt.T;wt.T=null;var f=Ut.p;try{Ut.p=2,cd(t,n,a,r)}finally{Ut.p=f,wt.T=c}}function eM(t,n,a,r){var c=wt.T;wt.T=null;var f=Ut.p;try{Ut.p=8,cd(t,n,a,r)}finally{Ut.p=f,wt.T=c}}function cd(t,n,a,r){if(Vr){var c=ud(r);if(c===null)Xh(t,n,r,Zc,a),f_(t,r);else if(iM(c,t,n,a,r))r.stopPropagation();else if(f_(t,r),n&4&&-1<nM.indexOf(t)){for(;c!==null;){var f=nn(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=zi(f.pendingLanes);if(_!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var I=1<<31-Bn(_);b.entanglements[1]|=I,_&=~I}Yi(f),(ze&6)===0&&(Oc=W()+500,tl(0))}}break;case 31:case 13:b=Es(f,2),b!==null&&$n(b,f,2),Bc(),ld(f,2)}if(f=ud(r),f===null&&Xh(t,n,r,Zc,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Xh(t,n,r,null,a)}}function ud(t){return t=ju(t),fd(t)}var Zc=null;function fd(t){if(Zc=null,t=ee(t),t!==null){var n=u(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Zc=t,null}function u_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(kt()){case ht:return 2;case St:return 8;case Xt:case Wt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var hd=!1,ts=null,es=null,ns=null,ll=new Map,cl=new Map,is=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function f_(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":ll.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":cl.delete(n.pointerId)}}function ul(t,n,a,r,c,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=nn(n),n!==null&&l_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),t)}function iM(t,n,a,r,c){switch(n){case"focusin":return ts=ul(ts,t,n,a,r,c),!0;case"dragenter":return es=ul(es,t,n,a,r,c),!0;case"mouseover":return ns=ul(ns,t,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return ll.set(f,ul(ll.get(f)||null,t,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,cl.set(f,ul(cl.get(f)||null,t,n,a,r,c)),!0}return!1}function h_(t){var n=ee(t.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){c_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){c_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Kc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ud(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Yu=r,a.target.dispatchEvent(r),Yu=null}else return n=nn(a),n!==null&&l_(n),t.blockedOn=a,!1;n.shift()}return!0}function d_(t,n,a){Kc(t)&&a.delete(n)}function aM(){hd=!1,ts!==null&&Kc(ts)&&(ts=null),es!==null&&Kc(es)&&(es=null),ns!==null&&Kc(ns)&&(ns=null),ll.forEach(d_),cl.forEach(d_)}function Qc(t,n){t.blockedOn===n&&(t.blockedOn=null,hd||(hd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,aM)))}var Jc=null;function p_(t){Jc!==t&&(Jc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jc===t&&(Jc=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],c=t[n+2];if(typeof r!="function"){if(fd(r||a)===null)continue;break}var f=nn(a);f!==null&&(t.splice(n,3),n-=3,Yf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function kr(t){function n(I){return Qc(I,t)}ts!==null&&Qc(ts,t),es!==null&&Qc(es,t),ns!==null&&Qc(ns,t),ll.forEach(n),cl.forEach(n);for(var a=0;a<is.length;a++){var r=is[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)h_(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],_=c[Gt]||null;if(typeof f=="function")_||p_(a);else if(_){var b=null;if(f&&f.hasAttribute("formAction")){if(c=f,_=f[Gt]||null)b=_.formAction;else if(fd(c)!==null)continue}else b=_.action;typeof b=="function"?a[r+1]=b:(a.splice(r,3),r-=3),p_(a)}}}function m_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function dd(t){this._internalRoot=t}$c.prototype.render=dd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();r_(a,r,t,n,null,null)},$c.prototype.unmount=dd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;r_(t.current,2,null,t,null,null),Bc(),n[le]=null}};function $c(t){this._internalRoot=t}$c.prototype.unstable_scheduleHydration=function(t){if(t){var n=et();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&h_(t)}};var g_=e.version;if(g_!=="19.3.1")throw Error(s(527,g_,"19.3.1"));Ut.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=v(n),t=t!==null?g(t):null,t=t===null?null:t.stateNode,t};var sM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tu.isDisabled&&tu.supportsFiber)try{Re=tu.inject(sM),Je=tu}catch{}}return hl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",c=sg,f=rg,_=og;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=a_(t,1,!1,null,null,a,r,null,c,f,_,m_),t[le]=n.current,kh(t),new dd(n)},hl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,c="",f=sg,_=rg,b=og,I=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(I=a.formState)),n=a_(t,1,!0,n,a??null,r,c,I,f,_,b,m_),n.context=s_(null),a=n.current,r=li(),r=ct(r),c=Ga(r),c.callback=null,Va(a,c,r),a=r,n.current.lanes=a,ys(n,a),Yi(n),t[le]=n.current,kh(t),new $c(n)},hl.version="19.3.1",hl}var A_;function vM(){if(A_)return gd.exports;A_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),gd.exports=gM(),gd.exports}var _M=vM();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zp="172",xM=0,w_=1,yM=2,Ix=1,Fx=2,ba=3,gs=0,ei=1,Ta=2,ps=0,oo=1,C_=2,R_=3,D_=4,SM=5,js=100,MM=101,EM=102,bM=103,TM=104,AM=200,wM=201,CM=202,RM=203,ap=204,sp=205,DM=206,NM=207,UM=208,LM=209,OM=210,PM=211,zM=212,BM=213,IM=214,rp=0,op=1,lp=2,uo=3,cp=4,up=5,fp=6,hp=7,Hx=0,FM=1,HM=2,ms=0,GM=1,VM=2,kM=3,Gx=4,XM=5,qM=6,WM=7,Vx=300,fo=301,ho=302,dp=303,pp=304,Bu=306,tr=1e3,Ks=1001,mp=1002,Pi=1003,YM=1004,nu=1005,Ki=1006,yd=1007,Qs=1008,Da=1009,kx=1010,Xx=1011,bl=1012,Kp=1013,er=1014,wa=1015,wl=1016,Qp=1017,Jp=1018,po=1020,qx=35902,Wx=1021,Yx=1022,Oi=1023,jx=1024,Zx=1025,lo=1026,mo=1027,Kx=1028,$p=1029,Qx=1030,tm=1031,em=1033,bu=33776,Tu=33777,Au=33778,wu=33779,gp=35840,vp=35841,_p=35842,xp=35843,yp=36196,Sp=37492,Mp=37496,Ep=37808,bp=37809,Tp=37810,Ap=37811,wp=37812,Cp=37813,Rp=37814,Dp=37815,Np=37816,Up=37817,Lp=37818,Op=37819,Pp=37820,zp=37821,Cu=36492,Bp=36494,Ip=36495,Jx=36283,Fp=36284,Hp=36285,Gp=36286,jM=3200,ZM=3201,$x=0,KM=1,hs="",Pn="srgb",go="srgb-linear",Uu="linear",ke="srgb",Xr=7680,N_=519,QM=512,JM=513,$M=514,ty=515,tE=516,eE=517,nE=518,iE=519,U_=35044,L_="300 es",Ca=2e3,Lu=2001;class _o{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sd=Math.PI/180,Vp=180/Math.PI;function Cl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[o&255]+Hn[o>>8&255]+Hn[o>>16&255]+Hn[o>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function Se(o,e,i){return Math.max(e,Math.min(i,o))}function aE(o,e){return(o%e+e)%e}function Md(o,e,i){return(1-i)*o+i*e}function dl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Jt{constructor(e=0,i=0){Jt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-e.x,h=this.y-e.y;return this.x=u*s-h*l+e.x,this.y=u*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ve{constructor(e,i,s,l,u,h,d,p,v){ve.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,v)}set(e,i,s,l,u,h,d,p,v){const g=this.elements;return g[0]=e,g[1]=l,g[2]=d,g[3]=i,g[4]=u,g[5]=p,g[6]=s,g[7]=h,g[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],p=s[6],v=s[1],g=s[4],m=s[7],x=s[2],S=s[5],E=s[8],w=l[0],M=l[3],y=l[6],U=l[1],L=l[4],C=l[7],G=l[2],z=l[5],P=l[8];return u[0]=h*w+d*U+p*G,u[3]=h*M+d*L+p*z,u[6]=h*y+d*C+p*P,u[1]=v*w+g*U+m*G,u[4]=v*M+g*L+m*z,u[7]=v*y+g*C+m*P,u[2]=x*w+S*U+E*G,u[5]=x*M+S*L+E*z,u[8]=x*y+S*C+E*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],v=e[7],g=e[8];return i*h*g-i*d*v-s*u*g+s*d*p+l*u*v-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],v=e[7],g=e[8],m=g*h-d*v,x=d*p-g*u,S=v*u-h*p,E=i*m+s*x+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=m*w,e[1]=(l*v-g*s)*w,e[2]=(d*s-l*h)*w,e[3]=x*w,e[4]=(g*i-l*p)*w,e[5]=(l*u-d*i)*w,e[6]=S*w,e[7]=(s*p-v*i)*w,e[8]=(h*i-s*u)*w,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,u,h,d){const p=Math.cos(u),v=Math.sin(u);return this.set(s*p,s*v,-s*(p*h+v*d)+h+e,-l*v,l*p,-l*(-v*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Ed.makeScale(e,i)),this}rotate(e){return this.premultiply(Ed.makeRotation(-e)),this}translate(e,i){return this.premultiply(Ed.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ed=new ve;function ey(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ou(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function sE(){const o=Ou("canvas");return o.style.display="block",o}const O_={};function ao(o){o in O_||(O_[o]=!0,console.warn(o))}function rE(o,e,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function oE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const P_=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),z_=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cE(){const o={enabled:!0,workingColorSpace:go,spaces:{},convert:function(l,u,h){return this.enabled===!1||u===h||!u||!h||(this.spaces[u].transfer===ke&&(l.r=Ra(l.r),l.g=Ra(l.g),l.b=Ra(l.b)),this.spaces[u].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(l.r=co(l.r),l.g=co(l.g),l.b=co(l.b))),l},fromWorkingColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},toWorkingColorSpace:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===hs?Uu:this.spaces[l].transfer},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,h){return l.copy(this.spaces[u].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[go]:{primaries:e,whitePoint:s,transfer:Uu,toXYZ:P_,fromXYZ:z_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:s,transfer:ke,toXYZ:P_,fromXYZ:z_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),o}const Oe=cE();function Ra(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function co(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let qr;class uE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{qr===void 0&&(qr=Ou("canvas")),qr.width=e.width,qr.height=e.height;const s=qr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=qr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Ou("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=Ra(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ra(i[s]/255)*255):i[s]=Ra(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fE=0;class ny{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fE++}),this.uuid=Cl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(bd(l[h].image)):u.push(bd(l[h]))}else u=bd(l);s.url=u}return i||(e.images[this.uuid]=s),s}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?uE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hE=0;class jn extends _o{constructor(e=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,s=Ks,l=Ks,u=Ki,h=Qs,d=Oi,p=Da,v=jn.DEFAULT_ANISOTROPY,g=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hE++}),this.uuid=Cl(),this.name="",this.source=new ny(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=v,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tr:e.x=e.x-Math.floor(e.x);break;case Ks:e.x=e.x<0?0:1;break;case mp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case tr:e.y=e.y-Math.floor(e.y);break;case Ks:e.y=e.y<0?0:1;break;case mp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Vx;jn.DEFAULT_ANISOTROPY=1;class Xe{constructor(e=0,i=0,s=0,l=1){Xe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,u;const p=e.elements,v=p[0],g=p[4],m=p[8],x=p[1],S=p[5],E=p[9],w=p[2],M=p[6],y=p[10];if(Math.abs(g-x)<.01&&Math.abs(m-w)<.01&&Math.abs(E-M)<.01){if(Math.abs(g+x)<.1&&Math.abs(m+w)<.1&&Math.abs(E+M)<.1&&Math.abs(v+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(v+1)/2,C=(S+1)/2,G=(y+1)/2,z=(g+x)/4,P=(m+w)/4,F=(E+M)/4;return L>C&&L>G?L<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(L),l=z/s,u=P/s):C>G?C<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(C),s=z/l,u=F/l):G<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(G),s=P/u,l=F/u),this.set(s,l,u,i),this}let U=Math.sqrt((M-E)*(M-E)+(m-w)*(m-w)+(x-g)*(x-g));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(m-w)/U,this.z=(x-g)/U,this.w=Math.acos((v+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this.w=Se(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this.w=Se(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dE extends _o{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Xe(0,0,e,i),this.scissorTest=!1,this.viewport=new Xe(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ki,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new jn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new ny(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends dE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class iy extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pE extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ks,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,u,h,d){let p=s[l+0],v=s[l+1],g=s[l+2],m=s[l+3];const x=u[h+0],S=u[h+1],E=u[h+2],w=u[h+3];if(d===0){e[i+0]=p,e[i+1]=v,e[i+2]=g,e[i+3]=m;return}if(d===1){e[i+0]=x,e[i+1]=S,e[i+2]=E,e[i+3]=w;return}if(m!==w||p!==x||v!==S||g!==E){let M=1-d;const y=p*x+v*S+g*E+m*w,U=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const G=Math.sqrt(L),z=Math.atan2(G,y*U);M=Math.sin(M*z)/G,d=Math.sin(d*z)/G}const C=d*U;if(p=p*M+x*C,v=v*M+S*C,g=g*M+E*C,m=m*M+w*C,M===1-d){const G=1/Math.sqrt(p*p+v*v+g*g+m*m);p*=G,v*=G,g*=G,m*=G}}e[i]=p,e[i+1]=v,e[i+2]=g,e[i+3]=m}static multiplyQuaternionsFlat(e,i,s,l,u,h){const d=s[l],p=s[l+1],v=s[l+2],g=s[l+3],m=u[h],x=u[h+1],S=u[h+2],E=u[h+3];return e[i]=d*E+g*m+p*S-v*x,e[i+1]=p*E+g*x+v*m-d*S,e[i+2]=v*E+g*S+d*x-p*m,e[i+3]=g*E-d*m-p*x-v*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,u=e._z,h=e._order,d=Math.cos,p=Math.sin,v=d(s/2),g=d(l/2),m=d(u/2),x=p(s/2),S=p(l/2),E=p(u/2);switch(h){case"XYZ":this._x=x*g*m+v*S*E,this._y=v*S*m-x*g*E,this._z=v*g*E+x*S*m,this._w=v*g*m-x*S*E;break;case"YXZ":this._x=x*g*m+v*S*E,this._y=v*S*m-x*g*E,this._z=v*g*E-x*S*m,this._w=v*g*m+x*S*E;break;case"ZXY":this._x=x*g*m-v*S*E,this._y=v*S*m+x*g*E,this._z=v*g*E+x*S*m,this._w=v*g*m-x*S*E;break;case"ZYX":this._x=x*g*m-v*S*E,this._y=v*S*m+x*g*E,this._z=v*g*E-x*S*m,this._w=v*g*m+x*S*E;break;case"YZX":this._x=x*g*m+v*S*E,this._y=v*S*m+x*g*E,this._z=v*g*E-x*S*m,this._w=v*g*m-x*S*E;break;case"XZY":this._x=x*g*m-v*S*E,this._y=v*S*m-x*g*E,this._z=v*g*E+x*S*m,this._w=v*g*m+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],p=i[9],v=i[2],g=i[6],m=i[10],x=s+d+m;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(g-p)*S,this._y=(u-v)*S,this._z=(h-l)*S}else if(s>d&&s>m){const S=2*Math.sqrt(1+s-d-m);this._w=(g-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(u+v)/S}else if(d>m){const S=2*Math.sqrt(1+d-s-m);this._w=(u-v)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+g)/S}else{const S=2*Math.sqrt(1+m-s-d);this._w=(h-l)/S,this._x=(u+v)/S,this._y=(p+g)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Se(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,u=e._z,h=e._w,d=i._x,p=i._y,v=i._z,g=i._w;return this._x=s*g+h*d+l*v-u*p,this._y=l*g+h*p+u*d-s*v,this._z=u*g+h*v+s*p-l*d,this._w=h*g-s*d-l*p-u*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+u*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*u+i*this._z,this.normalize(),this}const v=Math.sqrt(p),g=Math.atan2(v,d),m=Math.sin((1-i)*g)/v,x=Math.sin(i*g)/v;return this._w=h*m+this._w*x,this._x=s*m+this._x*x,this._y=l*m+this._y*x,this._z=u*m+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),u*Math.sin(i),u*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Y{constructor(e=0,i=0,s=0){Y.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(B_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(B_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,u=e.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,u=e.x,h=e.y,d=e.z,p=e.w,v=2*(h*l-d*s),g=2*(d*i-u*l),m=2*(u*s-h*i);return this.x=i+p*v+h*m-d*g,this.y=s+p*g+d*v-u*m,this.z=l+p*m+u*g-h*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,u=e.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Se(this.x,e.x,i.x),this.y=Se(this.y,e.y,i.y),this.z=Se(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Se(this.x,e,i),this.y=Se(this.y,e,i),this.z=Se(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,u=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-u*d,this.y=u*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Td.copy(this).projectOnVector(e),this.sub(Td)}reflect(e){return this.sub(Td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(Se(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Td=new Y,B_=new Rl;class Dl{constructor(e=new Y(1/0,1/0,1/0),i=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(u,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),iu.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),iu.copy(s.boundingBox)),iu.applyMatrix4(e.matrixWorld),this.union(iu)}const l=e.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pl),au.subVectors(this.max,pl),Wr.subVectors(e.a,pl),Yr.subVectors(e.b,pl),jr.subVectors(e.c,pl),ss.subVectors(Yr,Wr),rs.subVectors(jr,Yr),Gs.subVectors(Wr,jr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Gs.z,Gs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Gs.z,0,-Gs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Gs.y,Gs.x,0];return!Ad(i,Wr,Yr,jr,au)||(i=[1,0,0,0,1,0,0,0,1],!Ad(i,Wr,Yr,jr,au))?!1:(su.crossVectors(ss,rs),i=[su.x,su.y,su.z],Ad(i,Wr,Yr,jr,au))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_a[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_a[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_a[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_a[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_a[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_a[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_a[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_a[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_a),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _a=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Di=new Y,iu=new Dl,Wr=new Y,Yr=new Y,jr=new Y,ss=new Y,rs=new Y,Gs=new Y,pl=new Y,au=new Y,su=new Y,Vs=new Y;function Ad(o,e,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){Vs.fromArray(o,u);const d=l.x*Math.abs(Vs.x)+l.y*Math.abs(Vs.y)+l.z*Math.abs(Vs.z),p=e.dot(Vs),v=i.dot(Vs),g=s.dot(Vs);if(Math.max(-Math.max(p,v,g),Math.min(p,v,g))>d)return!1}return!0}const mE=new Dl,ml=new Y,wd=new Y;class nm{constructor(e=new Y,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):mE.setFromPoints(e).getCenter(s);let l=0;for(let u=0,h=e.length;u<h;u++)l=Math.max(l,s.distanceToSquared(e[u]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ml.subVectors(e,this.center);const i=ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(ml,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ml.copy(e.center).add(wd)),this.expandByPoint(ml.copy(e.center).sub(wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xa=new Y,Cd=new Y,ru=new Y,os=new Y,Rd=new Y,ou=new Y,Dd=new Y;class ay{constructor(e=new Y,i=new Y(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=xa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(xa.copy(this.origin).addScaledVector(this.direction,i),xa.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Cd.copy(e).add(i).multiplyScalar(.5),ru.copy(i).sub(e).normalize(),os.copy(this.origin).sub(Cd);const u=e.distanceTo(i)*.5,h=-this.direction.dot(ru),d=os.dot(this.direction),p=-os.dot(ru),v=os.lengthSq(),g=Math.abs(1-h*h);let m,x,S,E;if(g>0)if(m=h*p-d,x=h*d-p,E=u*g,m>=0)if(x>=-E)if(x<=E){const w=1/g;m*=w,x*=w,S=m*(m+h*x+2*d)+x*(h*m+x+2*p)+v}else x=u,m=Math.max(0,-(h*x+d)),S=-m*m+x*(x+2*p)+v;else x=-u,m=Math.max(0,-(h*x+d)),S=-m*m+x*(x+2*p)+v;else x<=-E?(m=Math.max(0,-(-h*u+d)),x=m>0?-u:Math.min(Math.max(-u,-p),u),S=-m*m+x*(x+2*p)+v):x<=E?(m=0,x=Math.min(Math.max(-u,-p),u),S=x*(x+2*p)+v):(m=Math.max(0,-(h*u+d)),x=m>0?u:Math.min(Math.max(-u,-p),u),S=-m*m+x*(x+2*p)+v);else x=h>0?-u:u,m=Math.max(0,-(h*x+d)),S=-m*m+x*(x+2*p)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,m),l&&l.copy(Cd).addScaledVector(ru,x),S}intersectSphere(e,i){xa.subVectors(e.center,this.origin);const s=xa.dot(this.direction),l=xa.dot(xa)-s*s,u=e.radius*e.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,u,h,d,p;const v=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,x=this.origin;return v>=0?(s=(e.min.x-x.x)*v,l=(e.max.x-x.x)*v):(s=(e.max.x-x.x)*v,l=(e.min.x-x.x)*v),g>=0?(u=(e.min.y-x.y)*g,h=(e.max.y-x.y)*g):(u=(e.max.y-x.y)*g,h=(e.min.y-x.y)*g),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),m>=0?(d=(e.min.z-x.z)*m,p=(e.max.z-x.z)*m):(d=(e.max.z-x.z)*m,p=(e.min.z-x.z)*m),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,xa)!==null}intersectTriangle(e,i,s,l,u){Rd.subVectors(i,e),ou.subVectors(s,e),Dd.crossVectors(Rd,ou);let h=this.direction.dot(Dd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const p=d*this.direction.dot(ou.crossVectors(os,ou));if(p<0)return null;const v=d*this.direction.dot(Rd.cross(os));if(v<0||p+v>h)return null;const g=-d*os.dot(Dd);return g<0?null:this.at(g/h,u)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,s,l,u,h,d,p,v,g,m,x,S,E,w,M){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,u,h,d,p,v,g,m,x,S,E,w,M)}set(e,i,s,l,u,h,d,p,v,g,m,x,S,E,w,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=u,y[5]=h,y[9]=d,y[13]=p,y[2]=v,y[6]=g,y[10]=m,y[14]=x,y[3]=S,y[7]=E,y[11]=w,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Zr.setFromMatrixColumn(e,0).length(),u=1/Zr.setFromMatrixColumn(e,1).length(),h=1/Zr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,u=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),v=Math.sin(l),g=Math.cos(u),m=Math.sin(u);if(e.order==="XYZ"){const x=h*g,S=h*m,E=d*g,w=d*m;i[0]=p*g,i[4]=-p*m,i[8]=v,i[1]=S+E*v,i[5]=x-w*v,i[9]=-d*p,i[2]=w-x*v,i[6]=E+S*v,i[10]=h*p}else if(e.order==="YXZ"){const x=p*g,S=p*m,E=v*g,w=v*m;i[0]=x+w*d,i[4]=E*d-S,i[8]=h*v,i[1]=h*m,i[5]=h*g,i[9]=-d,i[2]=S*d-E,i[6]=w+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*g,S=p*m,E=v*g,w=v*m;i[0]=x-w*d,i[4]=-h*m,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*g,i[9]=w-x*d,i[2]=-h*v,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*g,S=h*m,E=d*g,w=d*m;i[0]=p*g,i[4]=E*v-S,i[8]=x*v+w,i[1]=p*m,i[5]=w*v+x,i[9]=S*v-E,i[2]=-v,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,S=h*v,E=d*p,w=d*v;i[0]=p*g,i[4]=w-x*m,i[8]=E*m+S,i[1]=m,i[5]=h*g,i[9]=-d*g,i[2]=-v*g,i[6]=S*m+E,i[10]=x-w*m}else if(e.order==="XZY"){const x=h*p,S=h*v,E=d*p,w=d*v;i[0]=p*g,i[4]=-m,i[8]=v*g,i[1]=x*m+w,i[5]=h*g,i[9]=S*m-E,i[2]=E*m-S,i[6]=d*g,i[10]=w*m+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gE,e,vE)}lookAt(e,i,s){const l=this.elements;return ui.subVectors(e,i),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),ls.crossVectors(s,ui),ls.lengthSq()===0&&(Math.abs(s.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),ls.crossVectors(s,ui)),ls.normalize(),lu.crossVectors(ui,ls),l[0]=ls.x,l[4]=lu.x,l[8]=ui.x,l[1]=ls.y,l[5]=lu.y,l[9]=ui.y,l[2]=ls.z,l[6]=lu.z,l[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],p=s[8],v=s[12],g=s[1],m=s[5],x=s[9],S=s[13],E=s[2],w=s[6],M=s[10],y=s[14],U=s[3],L=s[7],C=s[11],G=s[15],z=l[0],P=l[4],F=l[8],D=l[12],A=l[1],H=l[5],Z=l[9],tt=l[13],st=l[2],ot=l[6],V=l[10],B=l[14],q=l[3],dt=l[7],_t=l[11],Ct=l[15];return u[0]=h*z+d*A+p*st+v*q,u[4]=h*P+d*H+p*ot+v*dt,u[8]=h*F+d*Z+p*V+v*_t,u[12]=h*D+d*tt+p*B+v*Ct,u[1]=g*z+m*A+x*st+S*q,u[5]=g*P+m*H+x*ot+S*dt,u[9]=g*F+m*Z+x*V+S*_t,u[13]=g*D+m*tt+x*B+S*Ct,u[2]=E*z+w*A+M*st+y*q,u[6]=E*P+w*H+M*ot+y*dt,u[10]=E*F+w*Z+M*V+y*_t,u[14]=E*D+w*tt+M*B+y*Ct,u[3]=U*z+L*A+C*st+G*q,u[7]=U*P+L*H+C*ot+G*dt,u[11]=U*F+L*Z+C*V+G*_t,u[15]=U*D+L*tt+C*B+G*Ct,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],u=e[12],h=e[1],d=e[5],p=e[9],v=e[13],g=e[2],m=e[6],x=e[10],S=e[14],E=e[3],w=e[7],M=e[11],y=e[15];return E*(+u*p*m-l*v*m-u*d*x+s*v*x+l*d*S-s*p*S)+w*(+i*p*S-i*v*x+u*h*x-l*h*S+l*v*g-u*p*g)+M*(+i*v*m-i*d*S-u*h*m+s*h*S+u*d*g-s*v*g)+y*(-l*d*g-i*p*m+i*d*x+l*h*m-s*h*x+s*p*g)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],u=e[3],h=e[4],d=e[5],p=e[6],v=e[7],g=e[8],m=e[9],x=e[10],S=e[11],E=e[12],w=e[13],M=e[14],y=e[15],U=m*M*v-w*x*v+w*p*S-d*M*S-m*p*y+d*x*y,L=E*x*v-g*M*v-E*p*S+h*M*S+g*p*y-h*x*y,C=g*w*v-E*m*v+E*d*S-h*w*S-g*d*y+h*m*y,G=E*m*p-g*w*p-E*d*x+h*w*x+g*d*M-h*m*M,z=i*U+s*L+l*C+u*G;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/z;return e[0]=U*P,e[1]=(w*x*u-m*M*u-w*l*S+s*M*S+m*l*y-s*x*y)*P,e[2]=(d*M*u-w*p*u+w*l*v-s*M*v-d*l*y+s*p*y)*P,e[3]=(m*p*u-d*x*u-m*l*v+s*x*v+d*l*S-s*p*S)*P,e[4]=L*P,e[5]=(g*M*u-E*x*u+E*l*S-i*M*S-g*l*y+i*x*y)*P,e[6]=(E*p*u-h*M*u-E*l*v+i*M*v+h*l*y-i*p*y)*P,e[7]=(h*x*u-g*p*u+g*l*v-i*x*v-h*l*S+i*p*S)*P,e[8]=C*P,e[9]=(E*m*u-g*w*u-E*s*S+i*w*S+g*s*y-i*m*y)*P,e[10]=(h*w*u-E*d*u+E*s*v-i*w*v-h*s*y+i*d*y)*P,e[11]=(g*d*u-h*m*u-g*s*v+i*m*v+h*s*S-i*d*S)*P,e[12]=G*P,e[13]=(g*w*l-E*m*l+E*s*x-i*w*x-g*s*M+i*m*M)*P,e[14]=(E*d*l-h*w*l-E*s*p+i*w*p+h*s*M-i*d*M)*P,e[15]=(h*m*l-g*d*l+g*s*p-i*m*p-h*s*x+i*d*x)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,u=e.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=e.x,d=e.y,p=e.z,v=u*h,g=u*d;return this.set(v*h+s,v*d-l*p,v*p+l*d,0,v*d+l*p,g*d+s,g*p-l*h,0,v*p-l*d,g*p+l*h,u*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,u,h){return this.set(1,s,u,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,p=i._w,v=u+u,g=h+h,m=d+d,x=u*v,S=u*g,E=u*m,w=h*g,M=h*m,y=d*m,U=p*v,L=p*g,C=p*m,G=s.x,z=s.y,P=s.z;return l[0]=(1-(w+y))*G,l[1]=(S+C)*G,l[2]=(E-L)*G,l[3]=0,l[4]=(S-C)*z,l[5]=(1-(x+y))*z,l[6]=(M+U)*z,l[7]=0,l[8]=(E+L)*P,l[9]=(M-U)*P,l[10]=(1-(x+w))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let u=Zr.set(l[0],l[1],l[2]).length();const h=Zr.set(l[4],l[5],l[6]).length(),d=Zr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),e.x=l[12],e.y=l[13],e.z=l[14],Ni.copy(this);const v=1/u,g=1/h,m=1/d;return Ni.elements[0]*=v,Ni.elements[1]*=v,Ni.elements[2]*=v,Ni.elements[4]*=g,Ni.elements[5]*=g,Ni.elements[6]*=g,Ni.elements[8]*=m,Ni.elements[9]*=m,Ni.elements[10]*=m,i.setFromRotationMatrix(Ni),s.x=u,s.y=h,s.z=d,this}makePerspective(e,i,s,l,u,h,d=Ca){const p=this.elements,v=2*u/(i-e),g=2*u/(s-l),m=(i+e)/(i-e),x=(s+l)/(s-l);let S,E;if(d===Ca)S=-(h+u)/(h-u),E=-2*h*u/(h-u);else if(d===Lu)S=-h/(h-u),E=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=m,p[12]=0,p[1]=0,p[5]=g,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,u,h,d=Ca){const p=this.elements,v=1/(i-e),g=1/(s-l),m=1/(h-u),x=(i+e)*v,S=(s+l)*g;let E,w;if(d===Ca)E=(h+u)*m,w=-2*m;else if(d===Lu)E=u*m,w=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*g,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=w,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Zr=new Y,Ni=new tn,gE=new Y(0,0,0),vE=new Y(1,1,1),ls=new Y,lu=new Y,ui=new Y,I_=new tn,F_=new Rl;class Ji{constructor(e=0,i=0,s=0,l=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,u=l[0],h=l[4],d=l[8],p=l[1],v=l[5],g=l[9],m=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,S),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(x,v),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-m,u),this._z=0);break;case"ZXY":this._x=Math.asin(Se(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-m,S),this._z=Math.atan2(-h,v)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Se(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-h,v));break;case"YZX":this._z=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,v),this._y=Math.atan2(-m,u)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,v),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-g,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return I_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(I_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return F_.setFromEuler(this),this.setFromQuaternion(F_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";let im=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_E=0;const H_=new Y,Kr=new Rl,ya=new tn,cu=new Y,gl=new Y,xE=new Y,yE=new Rl,G_=new Y(1,0,0),V_=new Y(0,1,0),k_=new Y(0,0,1),X_={type:"added"},SE={type:"removed"},Qr={type:"childadded",child:null},Nd={type:"childremoved",child:null};class zn extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=Cl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const e=new Y,i=new Ji,s=new Rl,l=new Y(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new tn},normalMatrix:{value:new ve}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new im,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(e,i){return Kr.setFromAxisAngle(e,i),this.quaternion.premultiply(Kr),this}rotateX(e){return this.rotateOnAxis(G_,e)}rotateY(e){return this.rotateOnAxis(V_,e)}rotateZ(e){return this.rotateOnAxis(k_,e)}translateOnAxis(e,i){return H_.copy(e).applyQuaternion(this.quaternion),this.position.add(H_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(G_,e)}translateY(e){return this.translateOnAxis(V_,e)}translateZ(e){return this.translateOnAxis(k_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?cu.copy(e):cu.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(gl,cu,this.up):ya.lookAt(cu,gl,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),Kr.setFromRotationMatrix(ya),this.quaternion.premultiply(Kr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(X_),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(SE),Nd.child=e,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(X_),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,e,xE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,yE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let v=0,g=p.length;v<g;v++){const m=p[v];u(e.shapes,m)}else u(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,v=this.material.length;p<v;p++)d.push(u(e.materials,this.material[p]));l.material=d}else l.material=u(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(u(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),v=h(e.textures),g=h(e.images),m=h(e.shapes),x=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),v.length>0&&(s.textures=v),g.length>0&&(s.images=g),m.length>0&&(s.shapes=m),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const v in d){const g=d[v];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}zn.DEFAULT_UP=new Y(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new Y,Sa=new Y,Ud=new Y,Ma=new Y,Jr=new Y,$r=new Y,q_=new Y,Ld=new Y,Od=new Y,Pd=new Y,zd=new Xe,Bd=new Xe,Id=new Xe;class Li{constructor(e=new Y,i=new Y,s=new Y){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ui.subVectors(e,i),l.cross(Ui);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(e,i,s,l,u){Ui.subVectors(l,i),Sa.subVectors(s,i),Ud.subVectors(e,i);const h=Ui.dot(Ui),d=Ui.dot(Sa),p=Ui.dot(Ud),v=Sa.dot(Sa),g=Sa.dot(Ud),m=h*v-d*d;if(m===0)return u.set(0,0,0),null;const x=1/m,S=(v*p-d*g)*x,E=(h*g-d*p)*x;return u.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Ma)===null?!1:Ma.x>=0&&Ma.y>=0&&Ma.x+Ma.y<=1}static getInterpolation(e,i,s,l,u,h,d,p){return this.getBarycoord(e,i,s,l,Ma)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Ma.x),p.addScaledVector(h,Ma.y),p.addScaledVector(d,Ma.z),p)}static getInterpolatedAttribute(e,i,s,l,u,h){return zd.setScalar(0),Bd.setScalar(0),Id.setScalar(0),zd.fromBufferAttribute(e,i),Bd.fromBufferAttribute(e,s),Id.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(zd,u.x),h.addScaledVector(Bd,u.y),h.addScaledVector(Id,u.z),h}static isFrontFacing(e,i,s,l){return Ui.subVectors(s,i),Sa.subVectors(e,i),Ui.cross(Sa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),Sa.subVectors(this.a,this.b),Ui.cross(Sa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,u){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,u)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,u=this.c;let h,d;Jr.subVectors(l,s),$r.subVectors(u,s),Ld.subVectors(e,s);const p=Jr.dot(Ld),v=$r.dot(Ld);if(p<=0&&v<=0)return i.copy(s);Od.subVectors(e,l);const g=Jr.dot(Od),m=$r.dot(Od);if(g>=0&&m<=g)return i.copy(l);const x=p*m-g*v;if(x<=0&&p>=0&&g<=0)return h=p/(p-g),i.copy(s).addScaledVector(Jr,h);Pd.subVectors(e,u);const S=Jr.dot(Pd),E=$r.dot(Pd);if(E>=0&&S<=E)return i.copy(u);const w=S*v-p*E;if(w<=0&&v>=0&&E<=0)return d=v/(v-E),i.copy(s).addScaledVector($r,d);const M=g*E-S*m;if(M<=0&&m-g>=0&&S-E>=0)return q_.subVectors(u,l),d=(m-g)/(m-g+(S-E)),i.copy(l).addScaledVector(q_,d);const y=1/(M+w+x);return h=w*y,d=x*y,i.copy(s).addScaledVector(Jr,h).addScaledVector($r,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const sy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cs={h:0,s:0,l:0},uu={h:0,s:0,l:0};function Fd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Me{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=aE(e,1),i=Se(i,0,1),s=Se(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=Fd(h,u,e+1/3),this.g=Fd(h,u,e),this.b=Fd(h,u,e-1/3)}return Oe.toWorkingColorSpace(this,l),this}setStyle(e,i=Pn){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Pn){const s=sy[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ra(e.r),this.g=Ra(e.g),this.b=Ra(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Oe.fromWorkingColorSpace(Gn.copy(this),e),Math.round(Se(Gn.r*255,0,255))*65536+Math.round(Se(Gn.g*255,0,255))*256+Math.round(Se(Gn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Gn.copy(this),i);const s=Gn.r,l=Gn.g,u=Gn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let p,v;const g=(d+h)/2;if(d===h)p=0,v=0;else{const m=h-d;switch(v=g<=.5?m/(h+d):m/(2-h-d),h){case s:p=(l-u)/m+(l<u?6:0);break;case l:p=(u-s)/m+2;break;case u:p=(s-l)/m+4;break}p/=6}return e.h=p,e.s=v,e.l=g,e}getRGB(e,i=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Gn.copy(this),i),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Pn){Oe.fromWorkingColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,l=Gn.b;return e!==Pn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(cs),this.setHSL(cs.h+e,cs.s+i,cs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(cs),e.getHSL(uu);const s=Md(cs.h,uu.h,i),l=Md(cs.s,uu.s,i),u=Md(cs.l,uu.l,i);return this.setHSL(s,l,u),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,u=e.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Me;Me.NAMES=sy;let ME=0;class Nl extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ME++}),this.uuid=Cl(),this.name="",this.type="Material",this.blending=oo,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ap,this.blendDst=sp,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=N_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xr,this.stencilZFail=Xr,this.stencilZPass=Xr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==oo&&(s.blending=this.blending),this.side!==gs&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ap&&(s.blendSrc=this.blendSrc),this.blendDst!==sp&&(s.blendDst=this.blendDst),this.blendEquation!==js&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==N_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Xr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Xr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const p=u[d];delete p.metadata,h.push(p)}return h}if(i){const u=l(e.textures),h=l(e.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class so extends Nl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Hx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new Y,fu=new Jt;class Qi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=U_,this.updateRanges=[],this.gpuType=wa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)fu.fromBufferAttribute(this,i),fu.applyMatrix3(e),this.setXY(i,fu.x,fu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=dl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ti(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=dl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=dl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=dl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=dl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,u){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array),u=ti(u,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=u,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==U_&&(e.usage=this.usage),e}}class ry extends Qi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class oy extends Qi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ln extends Qi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let EE=0;const Mi=new tn,Hd=new zn,to=new Y,fi=new Dl,vl=new Dl,An=new Y;class Ei extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=Cl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ey(e)?oy:ry)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ve().getNormalMatrix(e);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,s){return Mi.makeTranslation(e,i,s),this.applyMatrix4(Mi),this}scale(e,i,s){return Mi.makeScale(e,i,s),this.applyMatrix4(Mi),this}lookAt(e){return Hd.lookAt(e),Hd.updateMatrix(),this.applyMatrix4(Hd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(to).negate(),this.translate(to.x,to.y,to.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=e.length;l<u;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ln(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const u=e[l];i.setXYZ(l,u.x,u.y,u.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];fi.setFromBufferAttribute(u),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nm);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];vl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,vl.min),fi.expandByPoint(An),An.addVectors(fi.max,vl.max),fi.expandByPoint(An)):(fi.expandByPoint(vl.min),fi.expandByPoint(vl.max))}fi.getCenter(s);let l=0;for(let u=0,h=e.count;u<h;u++)An.fromBufferAttribute(e,u),l=Math.max(l,s.distanceToSquared(An));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],p=this.morphTargetsRelative;for(let v=0,g=d.count;v<g;v++)An.fromBufferAttribute(d,v),p&&(to.fromBufferAttribute(e,v),An.add(to)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let F=0;F<s.count;F++)d[F]=new Y,p[F]=new Y;const v=new Y,g=new Y,m=new Y,x=new Jt,S=new Jt,E=new Jt,w=new Y,M=new Y;function y(F,D,A){v.fromBufferAttribute(s,F),g.fromBufferAttribute(s,D),m.fromBufferAttribute(s,A),x.fromBufferAttribute(u,F),S.fromBufferAttribute(u,D),E.fromBufferAttribute(u,A),g.sub(v),m.sub(v),S.sub(x),E.sub(x);const H=1/(S.x*E.y-E.x*S.y);isFinite(H)&&(w.copy(g).multiplyScalar(E.y).addScaledVector(m,-S.y).multiplyScalar(H),M.copy(m).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(H),d[F].add(w),d[D].add(w),d[A].add(w),p[F].add(M),p[D].add(M),p[A].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let F=0,D=U.length;F<D;++F){const A=U[F],H=A.start,Z=A.count;for(let tt=H,st=H+Z;tt<st;tt+=3)y(e.getX(tt+0),e.getX(tt+1),e.getX(tt+2))}const L=new Y,C=new Y,G=new Y,z=new Y;function P(F){G.fromBufferAttribute(l,F),z.copy(G);const D=d[F];L.copy(D),L.sub(G.multiplyScalar(G.dot(D))).normalize(),C.crossVectors(z,D);const H=C.dot(p[F])<0?-1:1;h.setXYZW(F,L.x,L.y,L.z,H)}for(let F=0,D=U.length;F<D;++F){const A=U[F],H=A.start,Z=A.count;for(let tt=H,st=H+Z;tt<st;tt+=3)P(e.getX(tt+0)),P(e.getX(tt+1)),P(e.getX(tt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new Y,u=new Y,h=new Y,d=new Y,p=new Y,v=new Y,g=new Y,m=new Y;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),w=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),h.fromBufferAttribute(i,M),g.subVectors(h,u),m.subVectors(l,u),g.cross(m),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,w),v.fromBufferAttribute(s,M),d.add(g),p.add(g),v.add(g),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(M,v.x,v.y,v.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),g.subVectors(h,u),m.subVectors(l,u),g.cross(m),s.setXYZ(x+0,g.x,g.y,g.z),s.setXYZ(x+1,g.x,g.y,g.z),s.setXYZ(x+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,p){const v=d.array,g=d.itemSize,m=d.normalized,x=new v.constructor(p.length*g);let S=0,E=0;for(let w=0,M=p.length;w<M;w++){d.isInterleavedBufferAttribute?S=p[w]*d.data.stride+d.offset:S=p[w]*g;for(let y=0;y<g;y++)x[E++]=v[S++]}return new Qi(x,g,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ei,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],v=e(p,s);i.setAttribute(d,v)}const u=this.morphAttributes;for(const d in u){const p=[],v=u[d];for(let g=0,m=v.length;g<m;g++){const x=v[g],S=e(x,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(e[v]=p[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const v=s[p];e.data.attributes[p]=v.toJSON(e.data)}const l={};let u=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],g=[];for(let m=0,x=v.length;m<x;m++){const S=v[m];g.push(S.toJSON(e.data))}g.length>0&&(l[p]=g,u=!0)}u&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const v in l){const g=l[v];this.setAttribute(v,g.clone(i))}const u=e.morphAttributes;for(const v in u){const g=[],m=u[v];for(let x=0,S=m.length;x<S;x++)g.push(m[x].clone(i));this.morphAttributes[v]=g}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let v=0,g=h.length;v<g;v++){const m=h[v];this.addGroup(m.start,m.count,m.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const W_=new tn,ks=new ay,hu=new nm,Y_=new Y,du=new Y,pu=new Y,mu=new Y,Gd=new Y,gu=new Y,j_=new Y,vu=new Y;class Ie extends zn{constructor(e=new Ei,i=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(u&&d){gu.set(0,0,0);for(let p=0,v=u.length;p<v;p++){const g=d[p],m=u[p];g!==0&&(Gd.fromBufferAttribute(m,e),h?gu.addScaledVector(Gd,g):gu.addScaledVector(Gd.sub(i),g))}i.add(gu)}return i}raycast(e,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),hu.copy(s.boundingSphere),hu.applyMatrix4(u),ks.copy(e.ray).recast(e.near),!(hu.containsPoint(ks.origin)===!1&&(ks.intersectSphere(hu,Y_)===null||ks.origin.distanceToSquared(Y_)>(e.far-e.near)**2))&&(W_.copy(u).invert(),ks.copy(e.ray).applyMatrix4(W_),!(s.boundingBox!==null&&ks.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,ks)))}_computeIntersections(e,i,s){let l;const u=this.geometry,h=this.material,d=u.index,p=u.attributes.position,v=u.attributes.uv,g=u.attributes.uv1,m=u.attributes.normal,x=u.groups,S=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,w=x.length;E<w;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let C=U,G=L;C<G;C+=3){const z=d.getX(C),P=d.getX(C+1),F=d.getX(C+2);l=_u(this,y,e,s,v,g,m,z,P,F),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),w=Math.min(d.count,S.start+S.count);for(let M=E,y=w;M<y;M+=3){const U=d.getX(M),L=d.getX(M+1),C=d.getX(M+2);l=_u(this,h,e,s,v,g,m,U,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,w=x.length;E<w;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=U,G=L;C<G;C+=3){const z=C,P=C+1,F=C+2;l=_u(this,y,e,s,v,g,m,z,P,F),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),w=Math.min(p.count,S.start+S.count);for(let M=E,y=w;M<y;M+=3){const U=M,L=M+1,C=M+2;l=_u(this,h,e,s,v,g,m,U,L,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function bE(o,e,i,s,l,u,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,u,l,!0,d):p=s.intersectTriangle(l,u,h,e.side===gs,d),p===null)return null;vu.copy(d),vu.applyMatrix4(o.matrixWorld);const v=i.ray.origin.distanceTo(vu);return v<i.near||v>i.far?null:{distance:v,point:vu.clone(),object:o}}function _u(o,e,i,s,l,u,h,d,p,v){o.getVertexPosition(d,du),o.getVertexPosition(p,pu),o.getVertexPosition(v,mu);const g=bE(o,e,i,s,du,pu,mu,j_);if(g){const m=new Y;Li.getBarycoord(j_,du,pu,mu,m),l&&(g.uv=Li.getInterpolatedAttribute(l,d,p,v,m,new Jt)),u&&(g.uv1=Li.getInterpolatedAttribute(u,d,p,v,m,new Jt)),h&&(g.normal=Li.getInterpolatedAttribute(h,d,p,v,m,new Y),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const x={a:d,b:p,c:v,normal:new Y,materialIndex:0};Li.getNormal(du,pu,mu,x.normal),g.face=x,g.barycoord=m}return g}class ir extends Ei{constructor(e=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const p=[],v=[],g=[],m=[];let x=0,S=0;E("z","y","x",-1,-1,s,i,e,h,u,0),E("z","y","x",1,-1,s,i,-e,h,u,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,u,4),E("x","y","z",-1,-1,e,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new ln(v,3)),this.setAttribute("normal",new ln(g,3)),this.setAttribute("uv",new ln(m,2));function E(w,M,y,U,L,C,G,z,P,F,D){const A=C/P,H=G/F,Z=C/2,tt=G/2,st=z/2,ot=P+1,V=F+1;let B=0,q=0;const dt=new Y;for(let _t=0;_t<V;_t++){const Ct=_t*H-tt;for(let Kt=0;Kt<ot;Kt++){const he=Kt*A-Z;dt[w]=he*U,dt[M]=Ct*L,dt[y]=st,v.push(dt.x,dt.y,dt.z),dt[w]=0,dt[M]=0,dt[y]=z>0?1:-1,g.push(dt.x,dt.y,dt.z),m.push(Kt/P),m.push(1-_t/F),B+=1}}for(let _t=0;_t<F;_t++)for(let Ct=0;Ct<P;Ct++){const Kt=x+Ct+ot*_t,he=x+Ct+ot*(_t+1),N=x+(Ct+1)+ot*(_t+1),Q=x+(Ct+1)+ot*_t;p.push(Kt,he,Q),p.push(he,N,Q),q+=6}d.addGroup(S,q,D),S+=q,x+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function vo(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=vo(o[i]);for(const l in s)e[l]=s[l]}return e}function TE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ly(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const AE={clone:vo,merge:Yn};var wE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vs extends Nl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wE,this.fragmentShader=CE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=TE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class cy extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Ca}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const us=new Y,Z_=new Jt,K_=new Jt;class hi extends cy{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Vp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vp*2*Math.atan(Math.tan(Sd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(us.x,us.y).multiplyScalar(-e/us.z),us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(us.x,us.y).multiplyScalar(-e/us.z)}getViewSize(e,i){return this.getViewBounds(e,Z_,K_),i.subVectors(K_,Z_)}setViewOffset(e,i,s,l,u,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Sd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,v=h.fullHeight;u+=h.offsetX*l/p,i-=h.offsetY*s/v,l*=h.width/p,s*=h.height/v}const d=this.filmOffset;d!==0&&(u+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const eo=-90,no=1;class RE extends zn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new hi(eo,no,e,i);l.layers=this.layers,this.add(l);const u=new hi(eo,no,e,i);u.layers=this.layers,this.add(u);const h=new hi(eo,no,e,i);h.layers=this.layers,this.add(h);const d=new hi(eo,no,e,i);d.layers=this.layers,this.add(d);const p=new hi(eo,no,e,i);p.layers=this.layers,this.add(p);const v=new hi(eo,no,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,p]=i;for(const v of i)this.remove(v);if(e===Ca)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Lu)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,p,v,g]=this.children,m=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,u),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,v),s.texture.generateMipmaps=w,e.setRenderTarget(s,5,l),e.render(i,g),e.setRenderTarget(m,x,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class uy extends jn{constructor(e,i,s,l,u,h,d,p,v,g){e=e!==void 0?e:[],i=i!==void 0?i:fo,super(e,i,s,l,u,h,d,p,v,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DE extends nr{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new uy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ki}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new ir(5,5,5),u=new vs({name:"CubemapFromEquirect",uniforms:vo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:ps});u.uniforms.tEquirect.value=i;const h=new Ie(l,u),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=Ki),new RE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const u=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(u)}}class Pu{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=i}clone(){return new Pu(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class NE extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Vd=new Y,UE=new Y,LE=new ve;class fs{constructor(e=new Y(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Vd.subVectors(s,i).cross(UE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Vd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(e.start).addScaledVector(s,u)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||LE.getNormalMatrix(e),l=this.coplanarPoint(Vd).applyMatrix4(e),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Xs=new nm,xu=new Y;class am{constructor(e=new fs,i=new fs,s=new fs,l=new fs,u=new fs,h=new fs){this.planes=[e,i,s,l,u,h]}set(e,i,s,l,u,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Ca){const s=this.planes,l=e.elements,u=l[0],h=l[1],d=l[2],p=l[3],v=l[4],g=l[5],m=l[6],x=l[7],S=l[8],E=l[9],w=l[10],M=l[11],y=l[12],U=l[13],L=l[14],C=l[15];if(s[0].setComponents(p-u,x-v,M-S,C-y).normalize(),s[1].setComponents(p+u,x+v,M+S,C+y).normalize(),s[2].setComponents(p+h,x+g,M+E,C+U).normalize(),s[3].setComponents(p-h,x-g,M-E,C-U).normalize(),s[4].setComponents(p-d,x-m,M-w,C-L).normalize(),i===Ca)s[5].setComponents(p+d,x+m,M+w,C+L).normalize();else if(i===Lu)s[5].setComponents(d,m,w,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Xs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(e){return Xs.center.set(0,0,0),Xs.radius=.7071067811865476,Xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(xu.x=l.normal.x>0?e.max.x:e.min.x,xu.y=l.normal.y>0?e.max.y:e.min.y,xu.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(xu)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Zi extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Tl extends jn{constructor(e,i,s,l,u,h,d,p,v){super(e,i,s,l,u,h,d,p,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fy extends jn{constructor(e,i,s,l,u,h,d,p,v,g=lo){if(g!==lo&&g!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&g===lo&&(s=er),s===void 0&&g===mo&&(s=po),super(null,l,u,h,d,p,g,s,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Pi,this.minFilter=p!==void 0?p:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class $i{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),u=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),u+=s.distanceTo(l),i.push(u),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i){const s=this.getLengths();let l=0;const u=s.length;let h;i?h=i:h=e*s[u-1];let d=0,p=u-1,v;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),v=s[l]-h,v<0)d=l+1;else if(v>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(u-1);const g=s[l],x=s[l+1]-g,S=(h-g)/x;return(l+S)/(u-1)}getTangent(e,i){let l=e-1e-4,u=e+1e-4;l<0&&(l=0),u>1&&(u=1);const h=this.getPoint(l),d=this.getPoint(u),p=i||(h.isVector2?new Jt:new Y);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i){const s=new Y,l=[],u=[],h=[],d=new Y,p=new tn;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new Y)}u[0]=new Y,h[0]=new Y;let v=Number.MAX_VALUE;const g=Math.abs(l[0].x),m=Math.abs(l[0].y),x=Math.abs(l[0].z);g<=v&&(v=g,s.set(1,0,0)),m<=v&&(v=m,s.set(0,1,0)),x<=v&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),u[0].crossVectors(l[0],d),h[0].crossVectors(l[0],u[0]);for(let S=1;S<=e;S++){if(u[S]=u[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(Se(l[S-1].dot(l[S]),-1,1));u[S].applyMatrix4(p.makeRotationAxis(d,E))}h[S].crossVectors(l[S],u[S])}if(i===!0){let S=Math.acos(Se(u[0].dot(u[e]),-1,1));S/=e,l[0].dot(d.crossVectors(u[0],u[e]))>0&&(S=-S);for(let E=1;E<=e;E++)u[E].applyMatrix4(p.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],u[E])}return{tangents:l,normals:u,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class sm extends $i{constructor(e=0,i=0,s=1,l=1,u=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=u,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(e,i=new Jt){const s=i,l=Math.PI*2;let u=this.aEndAngle-this.aStartAngle;const h=Math.abs(u)<Number.EPSILON;for(;u<0;)u+=l;for(;u>l;)u-=l;u<Number.EPSILON&&(h?u=0:u=l),this.aClockwise===!0&&!h&&(u===l?u=-l:u=u-l);const d=this.aStartAngle+e*u;let p=this.aX+this.xRadius*Math.cos(d),v=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const g=Math.cos(this.aRotation),m=Math.sin(this.aRotation),x=p-this.aX,S=v-this.aY;p=x*g-S*m+this.aX,v=x*m+S*g+this.aY}return s.set(p,v)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class OE extends sm{constructor(e,i,s,l,u,h){super(e,i,s,s,l,u,h),this.isArcCurve=!0,this.type="ArcCurve"}}function rm(){let o=0,e=0,i=0,s=0;function l(u,h,d,p){o=u,e=d,i=-3*u+3*h-2*d-p,s=2*u-2*h+d+p}return{initCatmullRom:function(u,h,d,p,v){l(h,d,v*(d-u),v*(p-h))},initNonuniformCatmullRom:function(u,h,d,p,v,g,m){let x=(h-u)/v-(d-u)/(v+g)+(d-h)/g,S=(d-h)/g-(p-h)/(g+m)+(p-d)/m;x*=g,S*=g,l(h,d,x,S)},calc:function(u){const h=u*u,d=h*u;return o+e*u+i*h+s*d}}}const yu=new Y,kd=new rm,Xd=new rm,qd=new rm;class PE extends $i{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new Y){const s=i,l=this.points,u=l.length,h=(u-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/u)+1)*u:p===0&&d===u-1&&(d=u-2,p=1);let v,g;this.closed||d>0?v=l[(d-1)%u]:(yu.subVectors(l[0],l[1]).add(l[0]),v=yu);const m=l[d%u],x=l[(d+1)%u];if(this.closed||d+2<u?g=l[(d+2)%u]:(yu.subVectors(l[u-1],l[u-2]).add(l[u-1]),g=yu),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(v.distanceToSquared(m),S),w=Math.pow(m.distanceToSquared(x),S),M=Math.pow(x.distanceToSquared(g),S);w<1e-4&&(w=1),E<1e-4&&(E=w),M<1e-4&&(M=w),kd.initNonuniformCatmullRom(v.x,m.x,x.x,g.x,E,w,M),Xd.initNonuniformCatmullRom(v.y,m.y,x.y,g.y,E,w,M),qd.initNonuniformCatmullRom(v.z,m.z,x.z,g.z,E,w,M)}else this.curveType==="catmullrom"&&(kd.initCatmullRom(v.x,m.x,x.x,g.x,this.tension),Xd.initCatmullRom(v.y,m.y,x.y,g.y,this.tension),qd.initCatmullRom(v.z,m.z,x.z,g.z,this.tension));return s.set(kd.calc(p),Xd.calc(p),qd.calc(p)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new Y().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Q_(o,e,i,s,l){const u=(s-e)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*s+u+h)*p+(-3*i+3*s-2*u-h)*d+u*o+i}function zE(o,e){const i=1-o;return i*i*e}function BE(o,e){return 2*(1-o)*o*e}function IE(o,e){return o*o*e}function Ml(o,e,i,s){return zE(o,e)+BE(o,i)+IE(o,s)}function FE(o,e){const i=1-o;return i*i*i*e}function HE(o,e){const i=1-o;return 3*i*i*o*e}function GE(o,e){return 3*(1-o)*o*o*e}function VE(o,e){return o*o*o*e}function El(o,e,i,s,l){return FE(o,e)+HE(o,i)+GE(o,s)+VE(o,l)}class hy extends $i{constructor(e=new Jt,i=new Jt,s=new Jt,l=new Jt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new Jt){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(El(e,l.x,u.x,h.x,d.x),El(e,l.y,u.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class kE extends $i{constructor(e=new Y,i=new Y,s=new Y,l=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new Y){const s=i,l=this.v0,u=this.v1,h=this.v2,d=this.v3;return s.set(El(e,l.x,u.x,h.x,d.x),El(e,l.y,u.y,h.y,d.y),El(e,l.z,u.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dy extends $i{constructor(e=new Jt,i=new Jt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new Jt){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Jt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class XE extends $i{constructor(e=new Y,i=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new Y){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Y){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class py extends $i{constructor(e=new Jt,i=new Jt,s=new Jt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new Jt){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Ml(e,l.x,u.x,h.x),Ml(e,l.y,u.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class qE extends $i{constructor(e=new Y,i=new Y,s=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new Y){const s=i,l=this.v0,u=this.v1,h=this.v2;return s.set(Ml(e,l.x,u.x,h.x),Ml(e,l.y,u.y,h.y),Ml(e,l.z,u.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class my extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new Jt){const s=i,l=this.points,u=(l.length-1)*e,h=Math.floor(u),d=u-h,p=l[h===0?h:h-1],v=l[h],g=l[h>l.length-2?l.length-1:h+1],m=l[h>l.length-3?l.length-1:h+2];return s.set(Q_(d,p.x,v.x,g.x,m.x),Q_(d,p.y,v.y,g.y,m.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new Jt().fromArray(l))}return this}}var J_=Object.freeze({__proto__:null,ArcCurve:OE,CatmullRomCurve3:PE,CubicBezierCurve:hy,CubicBezierCurve3:kE,EllipseCurve:sm,LineCurve:dy,LineCurve3:XE,QuadraticBezierCurve:py,QuadraticBezierCurve3:qE,SplineCurve:my});class WE extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new J_[s](i,e))}return this}getPoint(e,i){const s=e*this.getLength(),l=this.getCurveLengths();let u=0;for(;u<l.length;){if(l[u]>=s){const h=l[u]-s,d=this.curves[u],p=d.getLength(),v=p===0?0:1-h/p;return d.getPointAt(v,i)}u++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let s=0,l=this.curves.length;s<l;s++)i+=this.curves[s].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let s;for(let l=0,u=this.curves;l<u.length;l++){const h=u[l],d=h.isEllipseCurve?e*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?e*h.points.length:e,p=h.getPoints(d);for(let v=0;v<p.length;v++){const g=p[v];s&&s.equals(g)||(i.push(g),s=g)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,s=this.curves.length;i<s;i++){const l=this.curves[i];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(new J_[l.type]().fromJSON(l))}return this}}class YE extends WE{constructor(e){super(),this.type="Path",this.currentPoint=new Jt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,s=e.length;i<s;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const s=new dy(this.currentPoint.clone(),new Jt(e,i));return this.curves.push(s),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,s,l){const u=new py(this.currentPoint.clone(),new Jt(e,i),new Jt(s,l));return this.curves.push(u),this.currentPoint.set(s,l),this}bezierCurveTo(e,i,s,l,u,h){const d=new hy(this.currentPoint.clone(),new Jt(e,i),new Jt(s,l),new Jt(u,h));return this.curves.push(d),this.currentPoint.set(u,h),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),s=new my(i);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,s,l,u,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+d,i+p,s,l,u,h),this}absarc(e,i,s,l,u,h){return this.absellipse(e,i,s,s,l,u,h),this}ellipse(e,i,s,l,u,h,d,p){const v=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(e+v,i+g,s,l,u,h,d,p),this}absellipse(e,i,s,l,u,h,d,p){const v=new sm(e,i,s,l,u,h,d,p);if(this.curves.length>0){const m=v.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(v);const g=v.getPoint(1);return this.currentPoint.copy(g),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class om extends Ei{constructor(e=[new Jt(0,-.5),new Jt(.5,0),new Jt(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=Se(l,0,Math.PI*2);const u=[],h=[],d=[],p=[],v=[],g=1/i,m=new Y,x=new Jt,S=new Y,E=new Y,w=new Y;let M=0,y=0;for(let U=0;U<=e.length-1;U++)switch(U){case 0:M=e[U+1].x-e[U].x,y=e[U+1].y-e[U].y,S.x=y*1,S.y=-M,S.z=y*0,w.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case e.length-1:p.push(w.x,w.y,w.z);break;default:M=e[U+1].x-e[U].x,y=e[U+1].y-e[U].y,S.x=y*1,S.y=-M,S.z=y*0,E.copy(S),S.x+=w.x,S.y+=w.y,S.z+=w.z,S.normalize(),p.push(S.x,S.y,S.z),w.copy(E)}for(let U=0;U<=i;U++){const L=s+U*g*l,C=Math.sin(L),G=Math.cos(L);for(let z=0;z<=e.length-1;z++){m.x=e[z].x*C,m.y=e[z].y,m.z=e[z].x*G,h.push(m.x,m.y,m.z),x.x=U/i,x.y=z/(e.length-1),d.push(x.x,x.y);const P=p[3*z+0]*C,F=p[3*z+1],D=p[3*z+0]*G;v.push(P,F,D)}}for(let U=0;U<i;U++)for(let L=0;L<e.length-1;L++){const C=L+U*e.length,G=C,z=C+e.length,P=C+e.length+1,F=C+1;u.push(G,z,F),u.push(P,F,z)}this.setIndex(u),this.setAttribute("position",new ln(h,3)),this.setAttribute("uv",new ln(d,2)),this.setAttribute("normal",new ln(v,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new om(e.points,e.segments,e.phiStart,e.phiLength)}}class lm extends om{constructor(e=1,i=1,s=4,l=8){const u=new YE;u.absarc(0,-i/2,e,Math.PI*1.5,0),u.absarc(0,i/2,e,0,Math.PI*.5),super(u.getPoints(s),l),this.type="CapsuleGeometry",this.parameters={radius:e,length:i,capSegments:s,radialSegments:l}}static fromJSON(e){return new lm(e.radius,e.length,e.capSegments,e.radialSegments)}}class cm extends Ei{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const u=[],h=[],d=[],p=[],v=new Y,g=new Jt;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let m=0,x=3;m<=i;m++,x+=3){const S=s+m/i*l;v.x=e*Math.cos(S),v.y=e*Math.sin(S),h.push(v.x,v.y,v.z),d.push(0,0,1),g.x=(h[x]/e+1)/2,g.y=(h[x+1]/e+1)/2,p.push(g.x,g.y)}for(let m=1;m<=i;m++)u.push(m,m+1,0);this.setIndex(u),this.setAttribute("position",new ln(h,3)),this.setAttribute("normal",new ln(d,3)),this.setAttribute("uv",new ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Aa extends Ei{constructor(e=1,i=1,s=1,l=32,u=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:p};const v=this;l=Math.floor(l),u=Math.floor(u);const g=[],m=[],x=[],S=[];let E=0;const w=[],M=s/2;let y=0;U(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(g),this.setAttribute("position",new ln(m,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(S,2));function U(){const C=new Y,G=new Y;let z=0;const P=(i-e)/s;for(let F=0;F<=u;F++){const D=[],A=F/u,H=A*(i-e)+e;for(let Z=0;Z<=l;Z++){const tt=Z/l,st=tt*p+d,ot=Math.sin(st),V=Math.cos(st);G.x=H*ot,G.y=-A*s+M,G.z=H*V,m.push(G.x,G.y,G.z),C.set(ot,P,V).normalize(),x.push(C.x,C.y,C.z),S.push(tt,1-A),D.push(E++)}w.push(D)}for(let F=0;F<l;F++)for(let D=0;D<u;D++){const A=w[D][F],H=w[D+1][F],Z=w[D+1][F+1],tt=w[D][F+1];(e>0||D!==0)&&(g.push(A,H,tt),z+=3),(i>0||D!==u-1)&&(g.push(H,Z,tt),z+=3)}v.addGroup(y,z,0),y+=z}function L(C){const G=E,z=new Jt,P=new Y;let F=0;const D=C===!0?e:i,A=C===!0?1:-1;for(let Z=1;Z<=l;Z++)m.push(0,M*A,0),x.push(0,A,0),S.push(.5,.5),E++;const H=E;for(let Z=0;Z<=l;Z++){const st=Z/l*p+d,ot=Math.cos(st),V=Math.sin(st);P.x=D*V,P.y=M*A,P.z=D*ot,m.push(P.x,P.y,P.z),x.push(0,A,0),z.x=ot*.5+.5,z.y=V*.5*A+.5,S.push(z.x,z.y),E++}for(let Z=0;Z<l;Z++){const tt=G+Z,st=H+Z;C===!0?g.push(st,st+1,tt):g.push(st+1,st,tt),F+=3}v.addGroup(y,F,C===!0?1:2),y+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Aa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class um extends Ei{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const u=[],h=[];d(l),v(s),g(),this.setAttribute("position",new ln(u,3)),this.setAttribute("normal",new ln(u.slice(),3)),this.setAttribute("uv",new ln(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const L=new Y,C=new Y,G=new Y;for(let z=0;z<i.length;z+=3)S(i[z+0],L),S(i[z+1],C),S(i[z+2],G),p(L,C,G,U)}function p(U,L,C,G){const z=G+1,P=[];for(let F=0;F<=z;F++){P[F]=[];const D=U.clone().lerp(C,F/z),A=L.clone().lerp(C,F/z),H=z-F;for(let Z=0;Z<=H;Z++)Z===0&&F===z?P[F][Z]=D:P[F][Z]=D.clone().lerp(A,Z/H)}for(let F=0;F<z;F++)for(let D=0;D<2*(z-F)-1;D++){const A=Math.floor(D/2);D%2===0?(x(P[F][A+1]),x(P[F+1][A]),x(P[F][A])):(x(P[F][A+1]),x(P[F+1][A+1]),x(P[F+1][A]))}}function v(U){const L=new Y;for(let C=0;C<u.length;C+=3)L.x=u[C+0],L.y=u[C+1],L.z=u[C+2],L.normalize().multiplyScalar(U),u[C+0]=L.x,u[C+1]=L.y,u[C+2]=L.z}function g(){const U=new Y;for(let L=0;L<u.length;L+=3){U.x=u[L+0],U.y=u[L+1],U.z=u[L+2];const C=M(U)/2/Math.PI+.5,G=y(U)/Math.PI+.5;h.push(C,1-G)}E(),m()}function m(){for(let U=0;U<h.length;U+=6){const L=h[U+0],C=h[U+2],G=h[U+4],z=Math.max(L,C,G),P=Math.min(L,C,G);z>.9&&P<.1&&(L<.2&&(h[U+0]+=1),C<.2&&(h[U+2]+=1),G<.2&&(h[U+4]+=1))}}function x(U){u.push(U.x,U.y,U.z)}function S(U,L){const C=U*3;L.x=e[C+0],L.y=e[C+1],L.z=e[C+2]}function E(){const U=new Y,L=new Y,C=new Y,G=new Y,z=new Jt,P=new Jt,F=new Jt;for(let D=0,A=0;D<u.length;D+=9,A+=6){U.set(u[D+0],u[D+1],u[D+2]),L.set(u[D+3],u[D+4],u[D+5]),C.set(u[D+6],u[D+7],u[D+8]),z.set(h[A+0],h[A+1]),P.set(h[A+2],h[A+3]),F.set(h[A+4],h[A+5]),G.copy(U).add(L).add(C).divideScalar(3);const H=M(G);w(z,A+0,U,H),w(P,A+2,L,H),w(F,A+4,C,H)}}function w(U,L,C,G){G<0&&U.x===1&&(h[L]=U.x-1),C.x===0&&C.z===0&&(h[L]=G/2/Math.PI+.5)}function M(U){return Math.atan2(U.z,-U.x)}function y(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new um(e.vertices,e.indices,e.radius,e.details)}}class Iu extends um{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,u=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(u,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new Iu(e.radius,e.detail)}}class Js extends Ei{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const u=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),v=d+1,g=p+1,m=e/d,x=i/p,S=[],E=[],w=[],M=[];for(let y=0;y<g;y++){const U=y*x-h;for(let L=0;L<v;L++){const C=L*m-u;E.push(C,-U,0),w.push(0,0,1),M.push(L/d),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let U=0;U<d;U++){const L=U+v*y,C=U+v*(y+1),G=U+1+v*(y+1),z=U+1+v*y;S.push(L,C,z),S.push(C,G,z)}this.setIndex(S),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(w,3)),this.setAttribute("uv",new ln(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.width,e.height,e.widthSegments,e.heightSegments)}}class $s extends Ei{constructor(e=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let v=0;const g=[],m=new Y,x=new Y,S=[],E=[],w=[],M=[];for(let y=0;y<=s;y++){const U=[],L=y/s;let C=0;y===0&&h===0?C=.5/i:y===s&&p===Math.PI&&(C=-.5/i);for(let G=0;G<=i;G++){const z=G/i;m.x=-e*Math.cos(l+z*u)*Math.sin(h+L*d),m.y=e*Math.cos(h+L*d),m.z=e*Math.sin(l+z*u)*Math.sin(h+L*d),E.push(m.x,m.y,m.z),x.copy(m).normalize(),w.push(x.x,x.y,x.z),M.push(z+C,1-L),U.push(v++)}g.push(U)}for(let y=0;y<s;y++)for(let U=0;U<i;U++){const L=g[y][U+1],C=g[y][U],G=g[y+1][U],z=g[y+1][U+1];(y!==0||h>0)&&S.push(L,C,z),(y!==s-1||p<Math.PI)&&S.push(C,G,z)}this.setIndex(S),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(w,3)),this.setAttribute("uv",new ln(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class je extends Nl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$x,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jE extends je{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ZE extends Nl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class KE extends Nl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Fu extends zn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class QE extends Fu{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Wd=new tn,$_=new Y,tx=new Y;class gy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new am,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;$_.setFromMatrixPosition(e.matrixWorld),i.position.copy($_),tx.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(tx),i.updateMatrixWorld(),Wd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Wd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ex=new tn,_l=new Y,Yd=new Y;class JE extends gy{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new Y(1,0,0),new Y(-1,0,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,1,0),new Y(0,-1,0)],this._cubeUps=[new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,1,0),new Y(0,0,1),new Y(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,u=e.distance||s.far;u!==s.far&&(s.far=u,s.updateProjectionMatrix()),_l.setFromMatrixPosition(e.matrixWorld),s.position.copy(_l),Yd.copy(s.position),Yd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(Yd),s.updateMatrixWorld(),l.makeTranslation(-_l.x,-_l.y,-_l.z),ex.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ex)}}class $E extends Fu{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new JE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class vy extends cy{constructor(e=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=v*this.view.offsetX,h=u+v*this.view.width,d-=g*this.view.offsetY,p=d-g*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class tb extends gy{constructor(){super(new vy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class eb extends Fu{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new tb}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class nb extends Fu{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class ib extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ab{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nx(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=nx();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function nx(){return performance.now()}const ix=new tn;class sb{constructor(e,i,s=0,l=1/0){this.ray=new ay(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new im,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ix.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ix),this}intersectObject(e,i=!0,s=[]){return kp(e,this,s,i),s.sort(ax),s}intersectObjects(e,i=!0,s=[]){for(let l=0,u=e.length;l<u;l++)kp(e[l],this,s,i);return s.sort(ax),s}}function ax(o,e){return o.distance-e.distance}function kp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)kp(u[h],e,i,!0)}}function sx(o,e,i,s){const l=rb(s);switch(i){case Wx:return o*e;case jx:return o*e;case Zx:return o*e*2;case Kx:return o*e/l.components*l.byteLength;case $p:return o*e/l.components*l.byteLength;case Qx:return o*e*2/l.components*l.byteLength;case tm:return o*e*2/l.components*l.byteLength;case Yx:return o*e*3/l.components*l.byteLength;case Oi:return o*e*4/l.components*l.byteLength;case em:return o*e*4/l.components*l.byteLength;case bu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case wu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:case xp:return Math.max(o,16)*Math.max(e,8)/4;case gp:case _p:return Math.max(o,8)*Math.max(e,8)/2;case yp:case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Cu:case Bp:case Ip:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Jx:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function rb(o){switch(o){case Da:case kx:return{byteLength:1,components:1};case bl:case Xx:case wl:return{byteLength:2,components:1};case Qp:case Jp:return{byteLength:2,components:4};case er:case Kp:case wa:return{byteLength:4,components:1};case qx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _y(){let o=null,e=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function ob(o){const e=new WeakMap;function i(d,p){const v=d.array,g=d.usage,m=v.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,v,g),d.onUploadCallback();let S;if(v instanceof Float32Array)S=o.FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)S=o.SHORT;else if(v instanceof Uint32Array)S=o.UNSIGNED_INT;else if(v instanceof Int32Array)S=o.INT;else if(v instanceof Int8Array)S=o.BYTE;else if(v instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:x,type:S,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:m}}function s(d,p,v){const g=p.array,m=p.updateRanges;if(o.bindBuffer(v,d),m.length===0)o.bufferSubData(v,0,g);else{m.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<m.length;S++){const E=m[x],w=m[S];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++x,m[x]=w)}m.length=x+1;for(let S=0,E=m.length;S<E;S++){const w=m[S];o.bufferSubData(v,w.start*g.BYTES_PER_ELEMENT,g,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=e.get(d);if(v===void 0)e.set(d,i(d,p));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,d,p),v.version=d.version}}return{get:l,remove:u,update:h}}var lb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cb=`#ifdef USE_ALPHAHASH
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
#endif`,ub=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,db=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pb=`#ifdef USE_AOMAP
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
#endif`,mb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gb=`#ifdef USE_BATCHING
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
#endif`,vb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sb=`#ifdef USE_IRIDESCENCE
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
#endif`,Mb=`#ifdef USE_BUMPMAP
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
#endif`,Eb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Db=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nb=`#define PI 3.141592653589793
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
} // validated`,Ub=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lb=`vec3 transformedNormal = objectNormal;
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
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ib="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hb=`#ifdef USE_ENVMAP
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
#endif`,Gb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vb=`#ifdef USE_ENVMAP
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
#endif`,kb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zb=`#ifdef USE_GRADIENTMAP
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
}`,Kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$b=`uniform bool receiveShadow;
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
#endif`,tT=`#ifdef USE_ENVMAP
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
#endif`,eT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sT=`PhysicalMaterial material;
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
#endif`,rT=`struct PhysicalMaterial {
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
}`,oT=`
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
#endif`,lT=`#if defined( RE_IndirectDiffuse )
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
#endif`,cT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,uT=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fT=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hT=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dT=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vT=`#if defined( USE_POINTS_UV )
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
#endif`,_T=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ST=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,MT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ET=`#ifdef USE_MORPHTARGETS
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
#endif`,bT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,AT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,CT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,RT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,DT=`#ifdef USE_NORMALMAP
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
#endif`,NT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,IT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,FT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,GT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,VT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,XT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,WT=`float getShadowMask() {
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
}`,YT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jT=`#ifdef USE_SKINNING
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
#endif`,ZT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,KT=`#ifdef USE_SKINNING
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
#endif`,QT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,JT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$T=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e2=`#ifdef USE_TRANSMISSION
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
#endif`,n2=`#ifdef USE_TRANSMISSION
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
#endif`,i2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const o2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l2=`uniform sampler2D t2D;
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
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,f2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`#include <common>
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
}`,p2=`#if DEPTH_PACKING == 3200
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
}`,m2=`#define DISTANCE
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
}`,g2=`#define DISTANCE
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
}`,v2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x2=`uniform float scale;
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
}`,y2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,M2=`uniform vec3 diffuse;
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
}`,E2=`#define LAMBERT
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
}`,b2=`#define LAMBERT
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
}`,T2=`#define MATCAP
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
}`,A2=`#define MATCAP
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
}`,w2=`#define NORMAL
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
}`,C2=`#define NORMAL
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
}`,R2=`#define PHONG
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
}`,D2=`#define PHONG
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
}`,N2=`#define STANDARD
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
}`,U2=`#define STANDARD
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
}`,L2=`#define TOON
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
}`,O2=`#define TOON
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
}`,P2=`uniform float size;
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
}`,z2=`uniform vec3 diffuse;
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
}`,B2=`#include <common>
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
}`,I2=`uniform vec3 color;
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
}`,F2=`uniform float rotation;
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
}`,H2=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:lb,alphahash_pars_fragment:cb,alphamap_fragment:ub,alphamap_pars_fragment:fb,alphatest_fragment:hb,alphatest_pars_fragment:db,aomap_fragment:pb,aomap_pars_fragment:mb,batching_pars_vertex:gb,batching_vertex:vb,begin_vertex:_b,beginnormal_vertex:xb,bsdfs:yb,iridescence_fragment:Sb,bumpmap_pars_fragment:Mb,clipping_planes_fragment:Eb,clipping_planes_pars_fragment:bb,clipping_planes_pars_vertex:Tb,clipping_planes_vertex:Ab,color_fragment:wb,color_pars_fragment:Cb,color_pars_vertex:Rb,color_vertex:Db,common:Nb,cube_uv_reflection_fragment:Ub,defaultnormal_vertex:Lb,displacementmap_pars_vertex:Ob,displacementmap_vertex:Pb,emissivemap_fragment:zb,emissivemap_pars_fragment:Bb,colorspace_fragment:Ib,colorspace_pars_fragment:Fb,envmap_fragment:Hb,envmap_common_pars_fragment:Gb,envmap_pars_fragment:Vb,envmap_pars_vertex:kb,envmap_physical_pars_fragment:tT,envmap_vertex:Xb,fog_vertex:qb,fog_pars_vertex:Wb,fog_fragment:Yb,fog_pars_fragment:jb,gradientmap_pars_fragment:Zb,lightmap_pars_fragment:Kb,lights_lambert_fragment:Qb,lights_lambert_pars_fragment:Jb,lights_pars_begin:$b,lights_toon_fragment:eT,lights_toon_pars_fragment:nT,lights_phong_fragment:iT,lights_phong_pars_fragment:aT,lights_physical_fragment:sT,lights_physical_pars_fragment:rT,lights_fragment_begin:oT,lights_fragment_maps:lT,lights_fragment_end:cT,logdepthbuf_fragment:uT,logdepthbuf_pars_fragment:fT,logdepthbuf_pars_vertex:hT,logdepthbuf_vertex:dT,map_fragment:pT,map_pars_fragment:mT,map_particle_fragment:gT,map_particle_pars_fragment:vT,metalnessmap_fragment:_T,metalnessmap_pars_fragment:xT,morphinstance_vertex:yT,morphcolor_vertex:ST,morphnormal_vertex:MT,morphtarget_pars_vertex:ET,morphtarget_vertex:bT,normal_fragment_begin:TT,normal_fragment_maps:AT,normal_pars_fragment:wT,normal_pars_vertex:CT,normal_vertex:RT,normalmap_pars_fragment:DT,clearcoat_normal_fragment_begin:NT,clearcoat_normal_fragment_maps:UT,clearcoat_pars_fragment:LT,iridescence_pars_fragment:OT,opaque_fragment:PT,packing:zT,premultiplied_alpha_fragment:BT,project_vertex:IT,dithering_fragment:FT,dithering_pars_fragment:HT,roughnessmap_fragment:GT,roughnessmap_pars_fragment:VT,shadowmap_pars_fragment:kT,shadowmap_pars_vertex:XT,shadowmap_vertex:qT,shadowmask_pars_fragment:WT,skinbase_vertex:YT,skinning_pars_vertex:jT,skinning_vertex:ZT,skinnormal_vertex:KT,specularmap_fragment:QT,specularmap_pars_fragment:JT,tonemapping_fragment:$T,tonemapping_pars_fragment:t2,transmission_fragment:e2,transmission_pars_fragment:n2,uv_pars_fragment:i2,uv_pars_vertex:a2,uv_vertex:s2,worldpos_vertex:r2,background_vert:o2,background_frag:l2,backgroundCube_vert:c2,backgroundCube_frag:u2,cube_vert:f2,cube_frag:h2,depth_vert:d2,depth_frag:p2,distanceRGBA_vert:m2,distanceRGBA_frag:g2,equirect_vert:v2,equirect_frag:_2,linedashed_vert:x2,linedashed_frag:y2,meshbasic_vert:S2,meshbasic_frag:M2,meshlambert_vert:E2,meshlambert_frag:b2,meshmatcap_vert:T2,meshmatcap_frag:A2,meshnormal_vert:w2,meshnormal_frag:C2,meshphong_vert:R2,meshphong_frag:D2,meshphysical_vert:N2,meshphysical_frag:U2,meshtoon_vert:L2,meshtoon_frag:O2,points_vert:P2,points_frag:z2,shadow_vert:B2,shadow_frag:I2,sprite_vert:F2,sprite_frag:H2},Yt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},ji={basic:{uniforms:Yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Me(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Yn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Yn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Yn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Me(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Yn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Yn([Yt.points,Yt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Yn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Yn([Yt.common,Yt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Yn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Yn([Yt.sprite,Yt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Yn([Yt.common,Yt.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Yn([Yt.lights,Yt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ji.physical={uniforms:Yn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Su={r:0,b:0,g:0},qs=new Ji,G2=new tn;function V2(o,e,i,s,l,u,h){const d=new Me(0);let p=u===!0?0:1,v,g,m=null,x=0,S=null;function E(L){let C=L.isScene===!0?L.background:null;return C&&C.isTexture&&(C=(L.backgroundBlurriness>0?i:e).get(C)),C}function w(L){let C=!1;const G=E(L);G===null?y(d,p):G&&G.isColor&&(y(G,1),C=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,C){const G=E(C);G&&(G.isCubeTexture||G.mapping===Bu)?(g===void 0&&(g=new Ie(new ir(1,1,1),new vs({name:"BackgroundCubeMaterial",uniforms:vo(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(z,P,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(g)),qs.copy(C.backgroundRotation),qs.x*=-1,qs.y*=-1,qs.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),g.material.uniforms.envMap.value=G,g.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(G2.makeRotationFromEuler(qs)),g.material.toneMapped=Oe.getTransfer(G.colorSpace)!==ke,(m!==G||x!==G.version||S!==o.toneMapping)&&(g.material.needsUpdate=!0,m=G,x=G.version,S=o.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null)):G&&G.isTexture&&(v===void 0&&(v=new Ie(new Js(2,2),new vs({name:"BackgroundMaterial",uniforms:vo(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(v)),v.material.uniforms.t2D.value=G,v.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,v.material.toneMapped=Oe.getTransfer(G.colorSpace)!==ke,G.matrixAutoUpdate===!0&&G.updateMatrix(),v.material.uniforms.uvTransform.value.copy(G.matrix),(m!==G||x!==G.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,m=G,x=G.version,S=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null))}function y(L,C){L.getRGB(Su,ly(o)),s.buffers.color.setClear(Su.r,Su.g,Su.b,C,h)}function U(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),v!==void 0&&(v.geometry.dispose(),v.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(L,C=1){d.set(L),p=C,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,y(d,p)},render:w,addToRenderList:M,dispose:U}}function k2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,h=!1;function d(A,H,Z,tt,st){let ot=!1;const V=m(tt,Z,H);u!==V&&(u=V,v(u.object)),ot=S(A,tt,Z,st),ot&&E(A,tt,Z,st),st!==null&&e.update(st,o.ELEMENT_ARRAY_BUFFER),(ot||h)&&(h=!1,C(A,H,Z,tt),st!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(st).buffer))}function p(){return o.createVertexArray()}function v(A){return o.bindVertexArray(A)}function g(A){return o.deleteVertexArray(A)}function m(A,H,Z){const tt=Z.wireframe===!0;let st=s[A.id];st===void 0&&(st={},s[A.id]=st);let ot=st[H.id];ot===void 0&&(ot={},st[H.id]=ot);let V=ot[tt];return V===void 0&&(V=x(p()),ot[tt]=V),V}function x(A){const H=[],Z=[],tt=[];for(let st=0;st<i;st++)H[st]=0,Z[st]=0,tt[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:Z,attributeDivisors:tt,object:A,attributes:{},index:null}}function S(A,H,Z,tt){const st=u.attributes,ot=H.attributes;let V=0;const B=Z.getAttributes();for(const q in B)if(B[q].location>=0){const _t=st[q];let Ct=ot[q];if(Ct===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(Ct=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(Ct=A.instanceColor)),_t===void 0||_t.attribute!==Ct||Ct&&_t.data!==Ct.data)return!0;V++}return u.attributesNum!==V||u.index!==tt}function E(A,H,Z,tt){const st={},ot=H.attributes;let V=0;const B=Z.getAttributes();for(const q in B)if(B[q].location>=0){let _t=ot[q];_t===void 0&&(q==="instanceMatrix"&&A.instanceMatrix&&(_t=A.instanceMatrix),q==="instanceColor"&&A.instanceColor&&(_t=A.instanceColor));const Ct={};Ct.attribute=_t,_t&&_t.data&&(Ct.data=_t.data),st[q]=Ct,V++}u.attributes=st,u.attributesNum=V,u.index=tt}function w(){const A=u.newAttributes;for(let H=0,Z=A.length;H<Z;H++)A[H]=0}function M(A){y(A,0)}function y(A,H){const Z=u.newAttributes,tt=u.enabledAttributes,st=u.attributeDivisors;Z[A]=1,tt[A]===0&&(o.enableVertexAttribArray(A),tt[A]=1),st[A]!==H&&(o.vertexAttribDivisor(A,H),st[A]=H)}function U(){const A=u.newAttributes,H=u.enabledAttributes;for(let Z=0,tt=H.length;Z<tt;Z++)H[Z]!==A[Z]&&(o.disableVertexAttribArray(Z),H[Z]=0)}function L(A,H,Z,tt,st,ot,V){V===!0?o.vertexAttribIPointer(A,H,Z,st,ot):o.vertexAttribPointer(A,H,Z,tt,st,ot)}function C(A,H,Z,tt){w();const st=tt.attributes,ot=Z.getAttributes(),V=H.defaultAttributeValues;for(const B in ot){const q=ot[B];if(q.location>=0){let dt=st[B];if(dt===void 0&&(B==="instanceMatrix"&&A.instanceMatrix&&(dt=A.instanceMatrix),B==="instanceColor"&&A.instanceColor&&(dt=A.instanceColor)),dt!==void 0){const _t=dt.normalized,Ct=dt.itemSize,Kt=e.get(dt);if(Kt===void 0)continue;const he=Kt.buffer,N=Kt.type,Q=Kt.bytesPerElement,xt=N===o.INT||N===o.UNSIGNED_INT||dt.gpuType===Kp;if(dt.isInterleavedBufferAttribute){const ft=dt.data,Nt=ft.stride,It=dt.offset;if(ft.isInstancedInterleavedBuffer){for(let Vt=0;Vt<q.locationSize;Vt++)y(q.location+Vt,ft.meshPerAttribute);A.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Vt=0;Vt<q.locationSize;Vt++)M(q.location+Vt);o.bindBuffer(o.ARRAY_BUFFER,he);for(let Vt=0;Vt<q.locationSize;Vt++)L(q.location+Vt,Ct/q.locationSize,N,_t,Nt*Q,(It+Ct/q.locationSize*Vt)*Q,xt)}else{if(dt.isInstancedBufferAttribute){for(let ft=0;ft<q.locationSize;ft++)y(q.location+ft,dt.meshPerAttribute);A.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let ft=0;ft<q.locationSize;ft++)M(q.location+ft);o.bindBuffer(o.ARRAY_BUFFER,he);for(let ft=0;ft<q.locationSize;ft++)L(q.location+ft,Ct/q.locationSize,N,_t,Ct*Q,Ct/q.locationSize*ft*Q,xt)}}else if(V!==void 0){const _t=V[B];if(_t!==void 0)switch(_t.length){case 2:o.vertexAttrib2fv(q.location,_t);break;case 3:o.vertexAttrib3fv(q.location,_t);break;case 4:o.vertexAttrib4fv(q.location,_t);break;default:o.vertexAttrib1fv(q.location,_t)}}}}U()}function G(){F();for(const A in s){const H=s[A];for(const Z in H){const tt=H[Z];for(const st in tt)g(tt[st].object),delete tt[st];delete H[Z]}delete s[A]}}function z(A){if(s[A.id]===void 0)return;const H=s[A.id];for(const Z in H){const tt=H[Z];for(const st in tt)g(tt[st].object),delete tt[st];delete H[Z]}delete s[A.id]}function P(A){for(const H in s){const Z=s[H];if(Z[A.id]===void 0)continue;const tt=Z[A.id];for(const st in tt)g(tt[st].object),delete tt[st];delete Z[A.id]}}function F(){D(),h=!0,u!==l&&(u=l,v(u.object))}function D(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:F,resetDefaultState:D,dispose:G,releaseStatesOfGeometry:z,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:M,disableUnusedAttributes:U}}function X2(o,e,i){let s;function l(v){s=v}function u(v,g){o.drawArrays(s,v,g),i.update(g,s,1)}function h(v,g,m){m!==0&&(o.drawArraysInstanced(s,v,g,m),i.update(g,s,m))}function d(v,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,g,0,m);let S=0;for(let E=0;E<m;E++)S+=g[E];i.update(S,s,1)}function p(v,g,m,x){if(m===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<v.length;E++)h(v[E],g[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(s,v,0,g,0,x,0,m);let E=0;for(let w=0;w<m;w++)E+=g[w]*x[w];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function q2(o,e,i,s){let l;function u(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Oi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const F=P===wl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Da&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==wa&&!F)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const g=p(v);g!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",g,"instead."),v=g);const m=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=E>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:m,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:C,vertexTextures:G,maxSamples:z}}function W2(o){const e=this;let i=null,s=0,l=!1,u=!1;const h=new fs,d=new ve,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(m,x){const S=m.length!==0||x||s!==0||l;return l=x,s=m.length,S},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(m,x){i=g(m,x,0)},this.setState=function(m,x,S){const E=m.clippingPlanes,w=m.clipIntersection,M=m.clipShadows,y=o.get(m);if(!l||E===null||E.length===0||u&&!M)u?g(null):v();else{const U=u?0:s,L=U*4;let C=y.clippingState||null;p.value=C,C=g(E,x,L,S);for(let G=0;G!==L;++G)C[G]=i[G];y.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=U}};function v(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(m,x,S,E){const w=m!==null?m.length:0;let M=null;if(w!==0){if(M=p.value,E!==!0||M===null){const y=S+w*4,U=x.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let L=0,C=S;L!==w;++L,C+=4)h.copy(m[L]).applyMatrix4(U,d),h.normal.toArray(M,C),M[C+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,M}}function Y2(o){let e=new WeakMap;function i(h,d){return d===dp?h.mapping=fo:d===pp&&(h.mapping=ho),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===dp||d===pp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const v=new DE(p.height);return v.fromEquirectangularTexture(o,h),e.set(h,v),h.addEventListener("dispose",l),i(v.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){e=new WeakMap}return{get:s,dispose:u}}const ro=4,rx=[.125,.215,.35,.446,.526,.582],Zs=20,jd=new vy,ox=new Me;let Zd=null,Kd=0,Qd=0,Jd=!1;const Ys=(1+Math.sqrt(5))/2,io=1/Ys,lx=[new Y(-Ys,io,0),new Y(Ys,io,0),new Y(-io,0,Ys),new Y(io,0,Ys),new Y(0,Ys,-io),new Y(0,Ys,io),new Y(-1,1,-1),new Y(1,1,-1),new Y(-1,1,1),new Y(1,1,1)];class cx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(e,s,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zd,Kd,Qd),this._renderer.xr.enabled=Jd,e.scissorTest=!1,Mu(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===fo||e.mapping===ho?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zd=this._renderer.getRenderTarget(),Kd=this._renderer.getActiveCubeFace(),Qd=this._renderer.getActiveMipmapLevel(),Jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ki,minFilter:Ki,generateMipmaps:!1,type:wl,format:Oi,colorSpace:go,depthBuffer:!1},l=ux(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ux(e,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=j2(u)),this._blurMaterial=Z2(u,e,i)}return l}_compileMaterial(e){const i=new Ie(this._lodPlanes[0],e);this._renderer.compile(i,jd)}_sceneToCubeUV(e,i,s,l){const d=new hi(90,1,i,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,m=g.autoClear,x=g.toneMapping;g.getClearColor(ox),g.toneMapping=ms,g.autoClear=!1;const S=new so({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),E=new Ie(new ir,S);let w=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,w=!0):(S.color.copy(ox),w=!0);for(let y=0;y<6;y++){const U=y%3;U===0?(d.up.set(0,p[y],0),d.lookAt(v[y],0,0)):U===1?(d.up.set(0,0,p[y]),d.lookAt(0,v[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,v[y]));const L=this._cubeSize;Mu(l,U*L,y>2?L:0,L,L),g.setRenderTarget(l),w&&g.render(E,d),g.render(e,d)}E.geometry.dispose(),E.material.dispose(),g.toneMapping=x,g.autoClear=m,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===fo||e.mapping===ho;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=hx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fx());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new Ie(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=e;const p=this._cubeSize;Mu(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,jd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=lx[(l-u-1)%lx.length];this._blur(e,u-1,u,h,d)}i.autoClear=s}_blur(e,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",u),this._halfBlur(h,e,s,s,l,"longitudinal",u)}_halfBlur(e,i,s,l,u,h,d){const p=this._renderer,v=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,m=new Ie(this._lodPlanes[l],v),x=v.uniforms,S=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*S):2*Math.PI/(2*Zs-1),w=u/E,M=isFinite(u)?1+Math.floor(g*w):Zs;M>Zs&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Zs}`);const y=[];let U=0;for(let P=0;P<Zs;++P){const F=P/w,D=Math.exp(-F*F/2);y.push(D),P===0?U+=D:P<M&&(U+=2*D)}for(let P=0;P<y.length;P++)y[P]=y[P]/U;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-s;const C=this._sizeLods[l],G=3*C*(l>L-ro?l-L+ro:0),z=4*(this._cubeSize-C);Mu(i,G,z,3*C,2*C),p.setRenderTarget(i),p.render(m,jd)}}function j2(o){const e=[],i=[],s=[];let l=o;const u=o-ro+1+rx.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-ro?p=rx[h-o+ro-1]:h===0&&(p=0),s.push(p);const v=1/(d-2),g=-v,m=1+v,x=[g,g,m,g,m,m,g,g,m,m,g,m],S=6,E=6,w=3,M=2,y=1,U=new Float32Array(w*E*S),L=new Float32Array(M*E*S),C=new Float32Array(y*E*S);for(let z=0;z<S;z++){const P=z%3*2/3-1,F=z>2?0:-1,D=[P,F,0,P+2/3,F,0,P+2/3,F+1,0,P,F,0,P+2/3,F+1,0,P,F+1,0];U.set(D,w*E*z),L.set(x,M*E*z);const A=[z,z,z,z,z,z];C.set(A,y*E*z)}const G=new Ei;G.setAttribute("position",new Qi(U,w)),G.setAttribute("uv",new Qi(L,M)),G.setAttribute("faceIndex",new Qi(C,y)),e.push(G),l>ro&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ux(o,e,i){const s=new nr(o,e,i);return s.texture.mapping=Bu,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function Mu(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function Z2(o,e,i){const s=new Float32Array(Zs),l=new Y(0,1,0);return new vs({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:fm(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function fx(){return new vs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fm(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function hx(){return new vs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function fm(){return`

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
	`}function K2(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,v=p===dp||p===pp,g=p===fo||p===ho;if(v||g){let m=e.get(d);const x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new cx(o)),m=v?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{const S=d.image;return v&&S&&S.height>0||g&&S&&l(S)?(i===null&&(i=new cx(o)),m=v?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function l(d){let p=0;const v=6;for(let g=0;g<v;g++)d[g]!==void 0&&p++;return p===v}function u(d){const p=d.target;p.removeEventListener("dispose",u);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Q2(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&ao("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function J2(o,e,i,s){const l={},u=new WeakMap;function h(m){const x=m.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const S=u.get(x);S&&(e.remove(S),u.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(m,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(m){const x=m.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function v(m){const x=[],S=m.index,E=m.attributes.position;let w=0;if(S!==null){const U=S.array;w=S.version;for(let L=0,C=U.length;L<C;L+=3){const G=U[L+0],z=U[L+1],P=U[L+2];x.push(G,z,z,P,P,G)}}else if(E!==void 0){const U=E.array;w=E.version;for(let L=0,C=U.length/3-1;L<C;L+=3){const G=L+0,z=L+1,P=L+2;x.push(G,z,z,P,P,G)}}else return;const M=new(ey(x)?oy:ry)(x,1);M.version=w;const y=u.get(m);y&&e.remove(y),u.set(m,M)}function g(m){const x=u.get(m);if(x){const S=m.index;S!==null&&x.version<S.version&&v(m)}else v(m);return u.get(m)}return{get:d,update:p,getWireframeAttribute:g}}function $2(o,e,i){let s;function l(x){s=x}let u,h;function d(x){u=x.type,h=x.bytesPerElement}function p(x,S){o.drawElements(s,S,u,x*h),i.update(S,s,1)}function v(x,S,E){E!==0&&(o.drawElementsInstanced(s,S,u,x*h,E),i.update(S,s,E))}function g(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,u,x,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,s,1)}function m(x,S,E,w){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)v(x[y]/h,S[y],w[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,u,x,0,w,0,E);let y=0;for(let U=0;U<E;U++)y+=S[U]*w[U];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=v,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function tA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function eA(o,e,i){const s=new WeakMap,l=new Xe;function u(h,d,p){const v=h.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,m=g!==void 0?g.length:0;let x=s.get(d);if(x===void 0||x.count!==m){let A=function(){F.dispose(),s.delete(d),d.removeEventListener("dispose",A)};var S=A;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),w===!0&&(C=2),M===!0&&(C=3);let G=d.attributes.position.count*C,z=1;G>e.maxTextureSize&&(z=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const P=new Float32Array(G*z*4*m),F=new iy(P,G,z,m);F.type=wa,F.needsUpdate=!0;const D=C*4;for(let H=0;H<m;H++){const Z=y[H],tt=U[H],st=L[H],ot=G*z*4*H;for(let V=0;V<Z.count;V++){const B=V*D;E===!0&&(l.fromBufferAttribute(Z,V),P[ot+B+0]=l.x,P[ot+B+1]=l.y,P[ot+B+2]=l.z,P[ot+B+3]=0),w===!0&&(l.fromBufferAttribute(tt,V),P[ot+B+4]=l.x,P[ot+B+5]=l.y,P[ot+B+6]=l.z,P[ot+B+7]=0),M===!0&&(l.fromBufferAttribute(st,V),P[ot+B+8]=l.x,P[ot+B+9]=l.y,P[ot+B+10]=l.z,P[ot+B+11]=st.itemSize===4?l.w:1)}}x={count:m,texture:F,size:new Jt(G,z)},s.set(d,x),d.addEventListener("dispose",A)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<v.length;M++)E+=v[M];const w=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function nA(o,e,i,s){let l=new WeakMap;function u(p){const v=s.render.frame,g=p.geometry,m=e.get(p,g);if(l.get(m)!==v&&(e.update(m),l.set(m,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==v&&(x.update(),l.set(x,v))}return m}function h(){l=new WeakMap}function d(p){const v=p.target;v.removeEventListener("dispose",d),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:u,dispose:h}}const xy=new jn,dx=new fy(1,1),yy=new iy,Sy=new pE,My=new uy,px=[],mx=[],gx=new Float32Array(16),vx=new Float32Array(9),_x=new Float32Array(4);function xo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let u=px[l];if(u===void 0&&(u=new Float32Array(l),px[l]=u),e!==0){s.toArray(u,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(u,d)}return u}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Hu(o,e){let i=mx[e];i===void 0&&(i=new Int32Array(e),mx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function iA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function aA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function sA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function rA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function oA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;_x.set(s),o.uniformMatrix2fv(this.addr,!1,_x),xn(i,s)}}function lA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;vx.set(s),o.uniformMatrix3fv(this.addr,!1,vx),xn(i,s)}}function cA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;gx.set(s),o.uniformMatrix4fv(this.addr,!1,gx),xn(i,s)}}function uA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function fA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function hA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function dA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function pA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function mA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function gA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function vA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function _A(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(dx.compareFunction=ty,u=dx):u=xy,i.setTexture2D(e||u,l)}function xA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||Sy,l)}function yA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||My,l)}function SA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||yy,l)}function MA(o){switch(o){case 5126:return iA;case 35664:return aA;case 35665:return sA;case 35666:return rA;case 35674:return oA;case 35675:return lA;case 35676:return cA;case 5124:case 35670:return uA;case 35667:case 35671:return fA;case 35668:case 35672:return hA;case 35669:case 35673:return dA;case 5125:return pA;case 36294:return mA;case 36295:return gA;case 36296:return vA;case 35678:case 36198:case 36298:case 36306:case 35682:return _A;case 35679:case 36299:case 36307:return xA;case 35680:case 36300:case 36308:case 36293:return yA;case 36289:case 36303:case 36311:case 36292:return SA}}function EA(o,e){o.uniform1fv(this.addr,e)}function bA(o,e){const i=xo(e,this.size,2);o.uniform2fv(this.addr,i)}function TA(o,e){const i=xo(e,this.size,3);o.uniform3fv(this.addr,i)}function AA(o,e){const i=xo(e,this.size,4);o.uniform4fv(this.addr,i)}function wA(o,e){const i=xo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function CA(o,e){const i=xo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function RA(o,e){const i=xo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function DA(o,e){o.uniform1iv(this.addr,e)}function NA(o,e){o.uniform2iv(this.addr,e)}function UA(o,e){o.uniform3iv(this.addr,e)}function LA(o,e){o.uniform4iv(this.addr,e)}function OA(o,e){o.uniform1uiv(this.addr,e)}function PA(o,e){o.uniform2uiv(this.addr,e)}function zA(o,e){o.uniform3uiv(this.addr,e)}function BA(o,e){o.uniform4uiv(this.addr,e)}function IA(o,e,i){const s=this.cache,l=e.length,u=Hu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||xy,u[h])}function FA(o,e,i){const s=this.cache,l=e.length,u=Hu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||Sy,u[h])}function HA(o,e,i){const s=this.cache,l=e.length,u=Hu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||My,u[h])}function GA(o,e,i){const s=this.cache,l=e.length,u=Hu(i,l);_n(s,u)||(o.uniform1iv(this.addr,u),xn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||yy,u[h])}function VA(o){switch(o){case 5126:return EA;case 35664:return bA;case 35665:return TA;case 35666:return AA;case 35674:return wA;case 35675:return CA;case 35676:return RA;case 5124:case 35670:return DA;case 35667:case 35671:return NA;case 35668:case 35672:return UA;case 35669:case 35673:return LA;case 5125:return OA;case 36294:return PA;case 36295:return zA;case 36296:return BA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return FA;case 35680:case 36300:case 36308:case 36293:return HA;case 36289:case 36303:case 36311:case 36292:return GA}}class kA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=MA(i.type)}}class XA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=VA(i.type)}}class qA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(e,i[d.id],s)}}}const $d=/(\w+)(\])?(\[|\.)?/g;function xx(o,e){o.seq.push(e),o.map[e.id]=e}function WA(o,e,i){const s=o.name,l=s.length;for($d.lastIndex=0;;){const u=$d.exec(s),h=$d.lastIndex;let d=u[1];const p=u[2]==="]",v=u[3];if(p&&(d=d|0),v===void 0||v==="["&&h+2===l){xx(i,v===void 0?new kA(d,o,e):new XA(d,o,e));break}else{let m=i.map[d];m===void 0&&(m=new qA(d),xx(i,m)),i=m}}}class Ru{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=e.getActiveUniform(i,l),h=e.getUniformLocation(i,u.name);WA(u,h,this)}}setValue(e,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,u=e.length;l!==u;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function yx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const YA=37297;let jA=0;function ZA(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),u=Math.min(e+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const Sx=new ve;function KA(o){Oe._getMatrix(Sx,Oe.workingColorSpace,o);const e=`mat3( ${Sx.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Uu:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function Mx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+ZA(o.getShaderSource(e),h)}else return l}function QA(o,e){const i=KA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function JA(o,e){let i;switch(e){case GM:i="Linear";break;case VM:i="Reinhard";break;case kM:i="Cineon";break;case Gx:i="ACESFilmic";break;case qM:i="AgX";break;case WM:i="Neutral";break;case XM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Eu=new Y;function $A(){Oe.getLuminanceCoefficients(Eu);const o=Eu.x.toFixed(4),e=Eu.y.toFixed(4),i=Eu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tw(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sl).join(`
`)}function ew(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function nw(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(e,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Sl(o){return o!==""}function Ex(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const iw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(o){return o.replace(iw,sw)}const aw=new Map;function sw(o,e){let i=_e[e];if(i===void 0){const s=aw.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Xp(i)}const rw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tx(o){return o.replace(rw,ow)}function ow(o,e,i,s){let l="";for(let u=parseInt(e);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function Ax(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function lw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ix?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Fx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ba&&(e="SHADOWMAP_TYPE_VSM"),e}function cw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case fo:case ho:e="ENVMAP_TYPE_CUBE";break;case Bu:e="ENVMAP_TYPE_CUBE_UV";break}return e}function uw(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case ho:e="ENVMAP_MODE_REFRACTION";break}return e}function fw(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Hx:e="ENVMAP_BLENDING_MULTIPLY";break;case FM:e="ENVMAP_BLENDING_MIX";break;case HM:e="ENVMAP_BLENDING_ADD";break}return e}function hw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function dw(o,e,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=lw(i),v=cw(i),g=uw(i),m=fw(i),x=hw(i),S=tw(i),E=ew(u),w=l.createProgram();let M,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Sl).join(`
`),y.length>0&&(y+=`
`)):(M=[Ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sl).join(`
`),y=[Ax(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",i.envMap?"#define "+m:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ms?"#define TONE_MAPPING":"",i.toneMapping!==ms?_e.tonemapping_pars_fragment:"",i.toneMapping!==ms?JA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,QA("linearToOutputTexel",i.outputColorSpace),$A(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Sl).join(`
`)),h=Xp(h),h=Ex(h,i),h=bx(h,i),d=Xp(d),d=Ex(d,i),d=bx(d,i),h=Tx(h),d=Tx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===L_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===L_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=U+M+h,C=U+y+d,G=yx(l,l.VERTEX_SHADER,L),z=yx(l,l.FRAGMENT_SHADER,C);l.attachShader(w,G),l.attachShader(w,z),i.index0AttributeName!==void 0?l.bindAttribLocation(w,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(w,0,"position"),l.linkProgram(w);function P(H){if(o.debug.checkShaderErrors){const Z=l.getProgramInfoLog(w).trim(),tt=l.getShaderInfoLog(G).trim(),st=l.getShaderInfoLog(z).trim();let ot=!0,V=!0;if(l.getProgramParameter(w,l.LINK_STATUS)===!1)if(ot=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,w,G,z);else{const B=Mx(l,G,"vertex"),q=Mx(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(w,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+Z+`
`+B+`
`+q)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(tt===""||st==="")&&(V=!1);V&&(H.diagnostics={runnable:ot,programLog:Z,vertexShader:{log:tt,prefix:M},fragmentShader:{log:st,prefix:y}})}l.deleteShader(G),l.deleteShader(z),F=new Ru(l,w),D=nw(l,w)}let F;this.getUniforms=function(){return F===void 0&&P(this),F};let D;this.getAttributes=function(){return D===void 0&&P(this),D};let A=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=l.getProgramParameter(w,YA)),A},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(w),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=jA++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=G,this.fragmentShader=z,this}let pw=0;class mw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new gw(e),i.set(e,s)),s}}class gw{constructor(e){this.id=pw++,this.code=e,this.usedTimes=0}}function vw(o,e,i,s,l,u,h){const d=new im,p=new mw,v=new Set,g=[],m=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(D){return v.add(D),D===0?"uv":`uv${D}`}function M(D,A,H,Z,tt){const st=Z.fog,ot=tt.geometry,V=D.isMeshStandardMaterial?Z.environment:null,B=(D.isMeshStandardMaterial?i:e).get(D.envMap||V),q=B&&B.mapping===Bu?B.image.height:null,dt=E[D.type];D.precision!==null&&(S=l.getMaxPrecision(D.precision),S!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",S,"instead."));const _t=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Ct=_t!==void 0?_t.length:0;let Kt=0;ot.morphAttributes.position!==void 0&&(Kt=1),ot.morphAttributes.normal!==void 0&&(Kt=2),ot.morphAttributes.color!==void 0&&(Kt=3);let he,N,Q,xt;if(dt){const Re=ji[dt];he=Re.vertexShader,N=Re.fragmentShader}else he=D.vertexShader,N=D.fragmentShader,p.update(D),Q=p.getVertexShaderID(D),xt=p.getFragmentShaderID(D);const ft=o.getRenderTarget(),Nt=o.state.buffers.depth.getReversed(),It=tt.isInstancedMesh===!0,Vt=tt.isBatchedMesh===!0,wt=!!D.map,Ut=!!D.matcap,xe=!!B,X=!!D.aoMap,At=!!D.lightMap,zt=!!D.bumpMap,Ft=!!D.normalMap,pt=!!D.displacementMap,ie=!!D.emissiveMap,Ot=!!D.metalnessMap,O=!!D.roughnessMap,T=D.anisotropy>0,nt=D.clearcoat>0,mt=D.dispersion>0,Et=D.iridescence>0,yt=D.sheen>0,bt=D.transmission>0,Rt=T&&!!D.anisotropyMap,Dt=nt&&!!D.clearcoatMap,Lt=nt&&!!D.clearcoatNormalMap,Mt=nt&&!!D.clearcoatRoughnessMap,qt=Et&&!!D.iridescenceMap,$t=Et&&!!D.iridescenceThicknessMap,ae=yt&&!!D.sheenColorMap,jt=yt&&!!D.sheenRoughnessMap,ge=!!D.specularMap,de=!!D.specularColorMap,Pe=!!D.specularIntensityMap,W=bt&&!!D.transmissionMap,kt=bt&&!!D.thicknessMap,ht=!!D.gradientMap,St=!!D.alphaMap,Xt=D.alphaTest>0,Wt=!!D.alphaHash,oe=!!D.extensions;let en=ms;D.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(en=o.toneMapping);const yn={shaderID:dt,shaderType:D.type,shaderName:D.name,vertexShader:he,fragmentShader:N,defines:D.defines,customVertexShaderID:Q,customFragmentShaderID:xt,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:S,batching:Vt,batchingColor:Vt&&tt._colorsTexture!==null,instancing:It,instancingColor:It&&tt.instanceColor!==null,instancingMorph:It&&tt.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:go,alphaToCoverage:!!D.alphaToCoverage,map:wt,matcap:Ut,envMap:xe,envMapMode:xe&&B.mapping,envMapCubeUVHeight:q,aoMap:X,lightMap:At,bumpMap:zt,normalMap:Ft,displacementMap:x&&pt,emissiveMap:ie,normalMapObjectSpace:Ft&&D.normalMapType===KM,normalMapTangentSpace:Ft&&D.normalMapType===$x,metalnessMap:Ot,roughnessMap:O,anisotropy:T,anisotropyMap:Rt,clearcoat:nt,clearcoatMap:Dt,clearcoatNormalMap:Lt,clearcoatRoughnessMap:Mt,dispersion:mt,iridescence:Et,iridescenceMap:qt,iridescenceThicknessMap:$t,sheen:yt,sheenColorMap:ae,sheenRoughnessMap:jt,specularMap:ge,specularColorMap:de,specularIntensityMap:Pe,transmission:bt,transmissionMap:W,thicknessMap:kt,gradientMap:ht,opaque:D.transparent===!1&&D.blending===oo&&D.alphaToCoverage===!1,alphaMap:St,alphaTest:Xt,alphaHash:Wt,combine:D.combine,mapUv:wt&&w(D.map.channel),aoMapUv:X&&w(D.aoMap.channel),lightMapUv:At&&w(D.lightMap.channel),bumpMapUv:zt&&w(D.bumpMap.channel),normalMapUv:Ft&&w(D.normalMap.channel),displacementMapUv:pt&&w(D.displacementMap.channel),emissiveMapUv:ie&&w(D.emissiveMap.channel),metalnessMapUv:Ot&&w(D.metalnessMap.channel),roughnessMapUv:O&&w(D.roughnessMap.channel),anisotropyMapUv:Rt&&w(D.anisotropyMap.channel),clearcoatMapUv:Dt&&w(D.clearcoatMap.channel),clearcoatNormalMapUv:Lt&&w(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&w(D.clearcoatRoughnessMap.channel),iridescenceMapUv:qt&&w(D.iridescenceMap.channel),iridescenceThicknessMapUv:$t&&w(D.iridescenceThicknessMap.channel),sheenColorMapUv:ae&&w(D.sheenColorMap.channel),sheenRoughnessMapUv:jt&&w(D.sheenRoughnessMap.channel),specularMapUv:ge&&w(D.specularMap.channel),specularColorMapUv:de&&w(D.specularColorMap.channel),specularIntensityMapUv:Pe&&w(D.specularIntensityMap.channel),transmissionMapUv:W&&w(D.transmissionMap.channel),thicknessMapUv:kt&&w(D.thicknessMap.channel),alphaMapUv:St&&w(D.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Ft||T),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!ot.attributes.uv&&(wt||St),fog:!!st,useFog:D.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:D.flatShading===!0,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Nt,skinning:tt.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Kt,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:D.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:en,decodeVideoTexture:wt&&D.map.isVideoTexture===!0&&Oe.getTransfer(D.map.colorSpace)===ke,decodeVideoTextureEmissive:ie&&D.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(D.emissiveMap.colorSpace)===ke,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===Ta,flipSided:D.side===ei,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:oe&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&D.extensions.multiDraw===!0||Vt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return yn.vertexUv1s=v.has(1),yn.vertexUv2s=v.has(2),yn.vertexUv3s=v.has(3),v.clear(),yn}function y(D){const A=[];if(D.shaderID?A.push(D.shaderID):(A.push(D.customVertexShaderID),A.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)A.push(H),A.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(U(A,D),L(A,D),A.push(o.outputColorSpace)),A.push(D.customProgramCacheKey),A.join()}function U(D,A){D.push(A.precision),D.push(A.outputColorSpace),D.push(A.envMapMode),D.push(A.envMapCubeUVHeight),D.push(A.mapUv),D.push(A.alphaMapUv),D.push(A.lightMapUv),D.push(A.aoMapUv),D.push(A.bumpMapUv),D.push(A.normalMapUv),D.push(A.displacementMapUv),D.push(A.emissiveMapUv),D.push(A.metalnessMapUv),D.push(A.roughnessMapUv),D.push(A.anisotropyMapUv),D.push(A.clearcoatMapUv),D.push(A.clearcoatNormalMapUv),D.push(A.clearcoatRoughnessMapUv),D.push(A.iridescenceMapUv),D.push(A.iridescenceThicknessMapUv),D.push(A.sheenColorMapUv),D.push(A.sheenRoughnessMapUv),D.push(A.specularMapUv),D.push(A.specularColorMapUv),D.push(A.specularIntensityMapUv),D.push(A.transmissionMapUv),D.push(A.thicknessMapUv),D.push(A.combine),D.push(A.fogExp2),D.push(A.sizeAttenuation),D.push(A.morphTargetsCount),D.push(A.morphAttributeCount),D.push(A.numDirLights),D.push(A.numPointLights),D.push(A.numSpotLights),D.push(A.numSpotLightMaps),D.push(A.numHemiLights),D.push(A.numRectAreaLights),D.push(A.numDirLightShadows),D.push(A.numPointLightShadows),D.push(A.numSpotLightShadows),D.push(A.numSpotLightShadowsWithMaps),D.push(A.numLightProbes),D.push(A.shadowMapType),D.push(A.toneMapping),D.push(A.numClippingPlanes),D.push(A.numClipIntersection),D.push(A.depthPacking)}function L(D,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),D.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),D.push(d.mask)}function C(D){const A=E[D.type];let H;if(A){const Z=ji[A];H=AE.clone(Z.uniforms)}else H=D.uniforms;return H}function G(D,A){let H;for(let Z=0,tt=g.length;Z<tt;Z++){const st=g[Z];if(st.cacheKey===A){H=st,++H.usedTimes;break}}return H===void 0&&(H=new dw(o,A,D,u),g.push(H)),H}function z(D){if(--D.usedTimes===0){const A=g.indexOf(D);g[A]=g[g.length-1],g.pop(),D.destroy()}}function P(D){p.remove(D)}function F(){p.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:C,acquireProgram:G,releaseProgram:z,releaseShaderCache:P,programs:g,dispose:F}}function _w(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function u(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:u}}function xw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function wx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Cx(){const o=[];let e=0;const i=[],s=[],l=[];function u(){e=0,i.length=0,s.length=0,l.length=0}function h(m,x,S,E,w,M){let y=o[e];return y===void 0?(y={id:m.id,object:m,geometry:x,material:S,groupOrder:E,renderOrder:m.renderOrder,z:w,group:M},o[e]=y):(y.id=m.id,y.object=m,y.geometry=x,y.material=S,y.groupOrder=E,y.renderOrder=m.renderOrder,y.z=w,y.group=M),e++,y}function d(m,x,S,E,w,M){const y=h(m,x,S,E,w,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function p(m,x,S,E,w,M){const y=h(m,x,S,E,w,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function v(m,x){i.length>1&&i.sort(m||xw),s.length>1&&s.sort(x||wx),l.length>1&&l.sort(x||wx)}function g(){for(let m=e,x=o.length;m<x;m++){const S=o[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:p,finish:g,sort:v}}function yw(){let o=new WeakMap;function e(s,l){const u=o.get(s);let h;return u===void 0?(h=new Cx,o.set(s,[h])):l>=u.length?(h=new Cx,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function Sw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new Y,color:new Me};break;case"SpotLight":i={position:new Y,direction:new Y,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Y,color:new Me,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Y,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":i={color:new Me,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return o[e.id]=i,i}}}function Mw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let Ew=0;function bw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Tw(o){const e=new Sw,i=Mw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new Y);const l=new Y,u=new tn,h=new tn;function d(v){let g=0,m=0,x=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let S=0,E=0,w=0,M=0,y=0,U=0,L=0,C=0,G=0,z=0,P=0;v.sort(bw);for(let D=0,A=v.length;D<A;D++){const H=v[D],Z=H.color,tt=H.intensity,st=H.distance,ot=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=Z.r*tt,m+=Z.g*tt,x+=Z.b*tt;else if(H.isLightProbe){for(let V=0;V<9;V++)s.probe[V].addScaledVector(H.sh.coefficients[V],tt);P++}else if(H.isDirectionalLight){const V=e.get(H);if(V.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const B=H.shadow,q=i.get(H);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,s.directionalShadow[S]=q,s.directionalShadowMap[S]=ot,s.directionalShadowMatrix[S]=H.shadow.matrix,U++}s.directional[S]=V,S++}else if(H.isSpotLight){const V=e.get(H);V.position.setFromMatrixPosition(H.matrixWorld),V.color.copy(Z).multiplyScalar(tt),V.distance=st,V.coneCos=Math.cos(H.angle),V.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),V.decay=H.decay,s.spot[w]=V;const B=H.shadow;if(H.map&&(s.spotLightMap[G]=H.map,G++,B.updateMatrices(H),H.castShadow&&z++),s.spotLightMatrix[w]=B.matrix,H.castShadow){const q=i.get(H);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,s.spotShadow[w]=q,s.spotShadowMap[w]=ot,C++}w++}else if(H.isRectAreaLight){const V=e.get(H);V.color.copy(Z).multiplyScalar(tt),V.halfWidth.set(H.width*.5,0,0),V.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=V,M++}else if(H.isPointLight){const V=e.get(H);if(V.color.copy(H.color).multiplyScalar(H.intensity),V.distance=H.distance,V.decay=H.decay,H.castShadow){const B=H.shadow,q=i.get(H);q.shadowIntensity=B.intensity,q.shadowBias=B.bias,q.shadowNormalBias=B.normalBias,q.shadowRadius=B.radius,q.shadowMapSize=B.mapSize,q.shadowCameraNear=B.camera.near,q.shadowCameraFar=B.camera.far,s.pointShadow[E]=q,s.pointShadowMap[E]=ot,s.pointShadowMatrix[E]=H.shadow.matrix,L++}s.point[E]=V,E++}else if(H.isHemisphereLight){const V=e.get(H);V.skyColor.copy(H.color).multiplyScalar(tt),V.groundColor.copy(H.groundColor).multiplyScalar(tt),s.hemi[y]=V,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Yt.LTC_FLOAT_1,s.rectAreaLTC2=Yt.LTC_FLOAT_2):(s.rectAreaLTC1=Yt.LTC_HALF_1,s.rectAreaLTC2=Yt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=m,s.ambient[2]=x;const F=s.hash;(F.directionalLength!==S||F.pointLength!==E||F.spotLength!==w||F.rectAreaLength!==M||F.hemiLength!==y||F.numDirectionalShadows!==U||F.numPointShadows!==L||F.numSpotShadows!==C||F.numSpotMaps!==G||F.numLightProbes!==P)&&(s.directional.length=S,s.spot.length=w,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=C+G-z,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=P,F.directionalLength=S,F.pointLength=E,F.spotLength=w,F.rectAreaLength=M,F.hemiLength=y,F.numDirectionalShadows=U,F.numPointShadows=L,F.numSpotShadows=C,F.numSpotMaps=G,F.numLightProbes=P,s.version=Ew++)}function p(v,g){let m=0,x=0,S=0,E=0,w=0;const M=g.matrixWorldInverse;for(let y=0,U=v.length;y<U;y++){const L=v[y];if(L.isDirectionalLight){const C=s.directional[m];C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),m++}else if(L.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),h.identity(),u.copy(L.matrixWorld),u.premultiply(M),h.extractRotation(u),C.halfWidth.set(L.width*.5,0,0),C.halfHeight.set(0,L.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const C=s.point[x];C.position.setFromMatrixPosition(L.matrixWorld),C.position.applyMatrix4(M),x++}else if(L.isHemisphereLight){const C=s.hemi[w];C.direction.setFromMatrixPosition(L.matrixWorld),C.direction.transformDirection(M),w++}}}return{setup:d,setupView:p,state:s}}function Rx(o){const e=new Tw(o),i=[],s=[];function l(g){v.camera=g,i.length=0,s.length=0}function u(g){i.push(g)}function h(g){s.push(g)}function d(){e.setup(i)}function p(g){e.setupView(i,g)}const v={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:v,setupLights:d,setupLightsView:p,pushLight:u,pushShadow:h}}function Aw(o){let e=new WeakMap;function i(l,u=0){const h=e.get(l);let d;return h===void 0?(d=new Rx(o),e.set(l,[d])):u>=h.length?(d=new Rx(o),h.push(d)):d=h[u],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const ww=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cw=`uniform sampler2D shadow_pass;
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
}`;function Rw(o,e,i){let s=new am;const l=new Jt,u=new Jt,h=new Xe,d=new ZE({depthPacking:ZM}),p=new KE,v={},g=i.maxTextureSize,m={[gs]:ei,[ei]:gs,[Ta]:Ta},x=new vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:ww,fragmentShader:Cw}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new Ei;E.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Ie(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ix;let y=this.type;this.render=function(z,P,F){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const D=o.getRenderTarget(),A=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),Z=o.state;Z.setBlending(ps),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const tt=y!==ba&&this.type===ba,st=y===ba&&this.type!==ba;for(let ot=0,V=z.length;ot<V;ot++){const B=z[ot],q=B.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const dt=q.getFrameExtents();if(l.multiply(dt),u.copy(q.mapSize),(l.x>g||l.y>g)&&(l.x>g&&(u.x=Math.floor(g/dt.x),l.x=u.x*dt.x,q.mapSize.x=u.x),l.y>g&&(u.y=Math.floor(g/dt.y),l.y=u.y*dt.y,q.mapSize.y=u.y)),q.map===null||tt===!0||st===!0){const Ct=this.type!==ba?{minFilter:Pi,magFilter:Pi}:{};q.map!==null&&q.map.dispose(),q.map=new nr(l.x,l.y,Ct),q.map.texture.name=B.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const _t=q.getViewportCount();for(let Ct=0;Ct<_t;Ct++){const Kt=q.getViewport(Ct);h.set(u.x*Kt.x,u.y*Kt.y,u.x*Kt.z,u.y*Kt.w),Z.viewport(h),q.updateMatrices(B,Ct),s=q.getFrustum(),C(P,F,q.camera,B,this.type)}q.isPointLightShadow!==!0&&this.type===ba&&U(q,F),q.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(D,A,H)};function U(z,P){const F=e.update(w);x.defines.VSM_SAMPLES!==z.blurSamples&&(x.defines.VSM_SAMPLES=z.blurSamples,S.defines.VSM_SAMPLES=z.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new nr(l.x,l.y)),x.uniforms.shadow_pass.value=z.map.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(P,null,F,x,w,null),S.uniforms.shadow_pass.value=z.mapPass.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(P,null,F,S,w,null)}function L(z,P,F,D){let A=null;const H=F.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(H!==void 0)A=H;else if(A=F.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const Z=A.uuid,tt=P.uuid;let st=v[Z];st===void 0&&(st={},v[Z]=st);let ot=st[tt];ot===void 0&&(ot=A.clone(),st[tt]=ot,P.addEventListener("dispose",G)),A=ot}if(A.visible=P.visible,A.wireframe=P.wireframe,D===ba?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:m[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,F.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const Z=o.properties.get(A);Z.light=F}return A}function C(z,P,F,D,A){if(z.visible===!1)return;if(z.layers.test(P.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&A===ba)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,z.matrixWorld);const tt=e.update(z),st=z.material;if(Array.isArray(st)){const ot=tt.groups;for(let V=0,B=ot.length;V<B;V++){const q=ot[V],dt=st[q.materialIndex];if(dt&&dt.visible){const _t=L(z,dt,D,A);z.onBeforeShadow(o,z,P,F,tt,_t,q),o.renderBufferDirect(F,null,tt,_t,z,q),z.onAfterShadow(o,z,P,F,tt,_t,q)}}}else if(st.visible){const ot=L(z,st,D,A);z.onBeforeShadow(o,z,P,F,tt,ot,null),o.renderBufferDirect(F,null,tt,ot,z,null),z.onAfterShadow(o,z,P,F,tt,ot,null)}}const Z=z.children;for(let tt=0,st=Z.length;tt<st;tt++)C(Z[tt],P,F,D,A)}function G(z){z.target.removeEventListener("dispose",G);for(const F in v){const D=v[F],A=z.target.uuid;A in D&&(D[A].dispose(),delete D[A])}}}const Dw={[rp]:op,[lp]:fp,[cp]:hp,[uo]:up,[op]:rp,[fp]:lp,[hp]:cp,[up]:uo};function Nw(o,e){function i(){let W=!1;const kt=new Xe;let ht=null;const St=new Xe(0,0,0,0);return{setMask:function(Xt){ht!==Xt&&!W&&(o.colorMask(Xt,Xt,Xt,Xt),ht=Xt)},setLocked:function(Xt){W=Xt},setClear:function(Xt,Wt,oe,en,yn){yn===!0&&(Xt*=en,Wt*=en,oe*=en),kt.set(Xt,Wt,oe,en),St.equals(kt)===!1&&(o.clearColor(Xt,Wt,oe,en),St.copy(kt))},reset:function(){W=!1,ht=null,St.set(-1,0,0,0)}}}function s(){let W=!1,kt=!1,ht=null,St=null,Xt=null;return{setReversed:function(Wt){if(kt!==Wt){const oe=e.get("EXT_clip_control");kt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const en=Xt;Xt=null,this.setClear(en)}kt=Wt},getReversed:function(){return kt},setTest:function(Wt){Wt?ft(o.DEPTH_TEST):Nt(o.DEPTH_TEST)},setMask:function(Wt){ht!==Wt&&!W&&(o.depthMask(Wt),ht=Wt)},setFunc:function(Wt){if(kt&&(Wt=Dw[Wt]),St!==Wt){switch(Wt){case rp:o.depthFunc(o.NEVER);break;case op:o.depthFunc(o.ALWAYS);break;case lp:o.depthFunc(o.LESS);break;case uo:o.depthFunc(o.LEQUAL);break;case cp:o.depthFunc(o.EQUAL);break;case up:o.depthFunc(o.GEQUAL);break;case fp:o.depthFunc(o.GREATER);break;case hp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}St=Wt}},setLocked:function(Wt){W=Wt},setClear:function(Wt){Xt!==Wt&&(kt&&(Wt=1-Wt),o.clearDepth(Wt),Xt=Wt)},reset:function(){W=!1,ht=null,St=null,Xt=null,kt=!1}}}function l(){let W=!1,kt=null,ht=null,St=null,Xt=null,Wt=null,oe=null,en=null,yn=null;return{setTest:function(Re){W||(Re?ft(o.STENCIL_TEST):Nt(o.STENCIL_TEST))},setMask:function(Re){kt!==Re&&!W&&(o.stencilMask(Re),kt=Re)},setFunc:function(Re,Je,Sn){(ht!==Re||St!==Je||Xt!==Sn)&&(o.stencilFunc(Re,Je,Sn),ht=Re,St=Je,Xt=Sn)},setOp:function(Re,Je,Sn){(Wt!==Re||oe!==Je||en!==Sn)&&(o.stencilOp(Re,Je,Sn),Wt=Re,oe=Je,en=Sn)},setLocked:function(Re){W=Re},setClear:function(Re){yn!==Re&&(o.clearStencil(Re),yn=Re)},reset:function(){W=!1,kt=null,ht=null,St=null,Xt=null,Wt=null,oe=null,en=null,yn=null}}}const u=new i,h=new s,d=new l,p=new WeakMap,v=new WeakMap;let g={},m={},x=new WeakMap,S=[],E=null,w=!1,M=null,y=null,U=null,L=null,C=null,G=null,z=null,P=new Me(0,0,0),F=0,D=!1,A=null,H=null,Z=null,tt=null,st=null;const ot=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,B=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=B>=1):q.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=B>=2);let dt=null,_t={};const Ct=o.getParameter(o.SCISSOR_BOX),Kt=o.getParameter(o.VIEWPORT),he=new Xe().fromArray(Ct),N=new Xe().fromArray(Kt);function Q(W,kt,ht,St){const Xt=new Uint8Array(4),Wt=o.createTexture();o.bindTexture(W,Wt),o.texParameteri(W,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(W,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ht;oe++)W===o.TEXTURE_3D||W===o.TEXTURE_2D_ARRAY?o.texImage3D(kt,0,o.RGBA,1,1,St,0,o.RGBA,o.UNSIGNED_BYTE,Xt):o.texImage2D(kt+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Xt);return Wt}const xt={};xt[o.TEXTURE_2D]=Q(o.TEXTURE_2D,o.TEXTURE_2D,1),xt[o.TEXTURE_CUBE_MAP]=Q(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[o.TEXTURE_2D_ARRAY]=Q(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),xt[o.TEXTURE_3D]=Q(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(uo),zt(!1),Ft(w_),ft(o.CULL_FACE),X(ps);function ft(W){g[W]!==!0&&(o.enable(W),g[W]=!0)}function Nt(W){g[W]!==!1&&(o.disable(W),g[W]=!1)}function It(W,kt){return m[W]!==kt?(o.bindFramebuffer(W,kt),m[W]=kt,W===o.DRAW_FRAMEBUFFER&&(m[o.FRAMEBUFFER]=kt),W===o.FRAMEBUFFER&&(m[o.DRAW_FRAMEBUFFER]=kt),!0):!1}function Vt(W,kt){let ht=S,St=!1;if(W){ht=x.get(kt),ht===void 0&&(ht=[],x.set(kt,ht));const Xt=W.textures;if(ht.length!==Xt.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Wt=0,oe=Xt.length;Wt<oe;Wt++)ht[Wt]=o.COLOR_ATTACHMENT0+Wt;ht.length=Xt.length,St=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,St=!0);St&&o.drawBuffers(ht)}function wt(W){return E!==W?(o.useProgram(W),E=W,!0):!1}const Ut={[js]:o.FUNC_ADD,[MM]:o.FUNC_SUBTRACT,[EM]:o.FUNC_REVERSE_SUBTRACT};Ut[bM]=o.MIN,Ut[TM]=o.MAX;const xe={[AM]:o.ZERO,[wM]:o.ONE,[CM]:o.SRC_COLOR,[ap]:o.SRC_ALPHA,[OM]:o.SRC_ALPHA_SATURATE,[UM]:o.DST_COLOR,[DM]:o.DST_ALPHA,[RM]:o.ONE_MINUS_SRC_COLOR,[sp]:o.ONE_MINUS_SRC_ALPHA,[LM]:o.ONE_MINUS_DST_COLOR,[NM]:o.ONE_MINUS_DST_ALPHA,[PM]:o.CONSTANT_COLOR,[zM]:o.ONE_MINUS_CONSTANT_COLOR,[BM]:o.CONSTANT_ALPHA,[IM]:o.ONE_MINUS_CONSTANT_ALPHA};function X(W,kt,ht,St,Xt,Wt,oe,en,yn,Re){if(W===ps){w===!0&&(Nt(o.BLEND),w=!1);return}if(w===!1&&(ft(o.BLEND),w=!0),W!==SM){if(W!==M||Re!==D){if((y!==js||C!==js)&&(o.blendEquation(o.FUNC_ADD),y=js,C=js),Re)switch(W){case oo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case C_:o.blendFunc(o.ONE,o.ONE);break;case R_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case D_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case oo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case C_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case R_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case D_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}U=null,L=null,G=null,z=null,P.set(0,0,0),F=0,M=W,D=Re}return}Xt=Xt||kt,Wt=Wt||ht,oe=oe||St,(kt!==y||Xt!==C)&&(o.blendEquationSeparate(Ut[kt],Ut[Xt]),y=kt,C=Xt),(ht!==U||St!==L||Wt!==G||oe!==z)&&(o.blendFuncSeparate(xe[ht],xe[St],xe[Wt],xe[oe]),U=ht,L=St,G=Wt,z=oe),(en.equals(P)===!1||yn!==F)&&(o.blendColor(en.r,en.g,en.b,yn),P.copy(en),F=yn),M=W,D=!1}function At(W,kt){W.side===Ta?Nt(o.CULL_FACE):ft(o.CULL_FACE);let ht=W.side===ei;kt&&(ht=!ht),zt(ht),W.blending===oo&&W.transparent===!1?X(ps):X(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),h.setFunc(W.depthFunc),h.setTest(W.depthTest),h.setMask(W.depthWrite),u.setMask(W.colorWrite);const St=W.stencilWrite;d.setTest(St),St&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ie(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):Nt(o.SAMPLE_ALPHA_TO_COVERAGE)}function zt(W){A!==W&&(W?o.frontFace(o.CW):o.frontFace(o.CCW),A=W)}function Ft(W){W!==xM?(ft(o.CULL_FACE),W!==H&&(W===w_?o.cullFace(o.BACK):W===yM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Nt(o.CULL_FACE),H=W}function pt(W){W!==Z&&(V&&o.lineWidth(W),Z=W)}function ie(W,kt,ht){W?(ft(o.POLYGON_OFFSET_FILL),(tt!==kt||st!==ht)&&(o.polygonOffset(kt,ht),tt=kt,st=ht)):Nt(o.POLYGON_OFFSET_FILL)}function Ot(W){W?ft(o.SCISSOR_TEST):Nt(o.SCISSOR_TEST)}function O(W){W===void 0&&(W=o.TEXTURE0+ot-1),dt!==W&&(o.activeTexture(W),dt=W)}function T(W,kt,ht){ht===void 0&&(dt===null?ht=o.TEXTURE0+ot-1:ht=dt);let St=_t[ht];St===void 0&&(St={type:void 0,texture:void 0},_t[ht]=St),(St.type!==W||St.texture!==kt)&&(dt!==ht&&(o.activeTexture(ht),dt=ht),o.bindTexture(W,kt||xt[W]),St.type=W,St.texture=kt)}function nt(){const W=_t[dt];W!==void 0&&W.type!==void 0&&(o.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function mt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{o.compressedTexImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{o.texSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function bt(){try{o.texSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Rt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Lt(){try{o.texStorage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Mt(){try{o.texStorage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qt(){try{o.texImage2D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $t(){try{o.texImage3D.apply(o,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(W){he.equals(W)===!1&&(o.scissor(W.x,W.y,W.z,W.w),he.copy(W))}function jt(W){N.equals(W)===!1&&(o.viewport(W.x,W.y,W.z,W.w),N.copy(W))}function ge(W,kt){let ht=v.get(kt);ht===void 0&&(ht=new WeakMap,v.set(kt,ht));let St=ht.get(W);St===void 0&&(St=o.getUniformBlockIndex(kt,W.name),ht.set(W,St))}function de(W,kt){const St=v.get(kt).get(W);p.get(kt)!==St&&(o.uniformBlockBinding(kt,St,W.__bindingPointIndex),p.set(kt,St))}function Pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),g={},dt=null,_t={},m={},x=new WeakMap,S=[],E=null,w=!1,M=null,y=null,U=null,L=null,C=null,G=null,z=null,P=new Me(0,0,0),F=0,D=!1,A=null,H=null,Z=null,tt=null,st=null,he.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:ft,disable:Nt,bindFramebuffer:It,drawBuffers:Vt,useProgram:wt,setBlending:X,setMaterial:At,setFlipSided:zt,setCullFace:Ft,setLineWidth:pt,setPolygonOffset:ie,setScissorTest:Ot,activeTexture:O,bindTexture:T,unbindTexture:nt,compressedTexImage2D:mt,compressedTexImage3D:Et,texImage2D:qt,texImage3D:$t,updateUBOMapping:ge,uniformBlockBinding:de,texStorage2D:Lt,texStorage3D:Mt,texSubImage2D:yt,texSubImage3D:bt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Dt,scissor:ae,viewport:jt,reset:Pe}}function Uw(o,e,i,s,l,u,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new Jt,g=new WeakMap;let m;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,T){return S?new OffscreenCanvas(O,T):Ou("canvas")}function w(O,T,nt){let mt=1;const Et=Ot(O);if((Et.width>nt||Et.height>nt)&&(mt=nt/Math.max(Et.width,Et.height)),mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const yt=Math.floor(mt*Et.width),bt=Math.floor(mt*Et.height);m===void 0&&(m=E(yt,bt));const Rt=T?E(yt,bt):m;return Rt.width=yt,Rt.height=bt,Rt.getContext("2d").drawImage(O,0,0,yt,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Et.width+"x"+Et.height+") to ("+yt+"x"+bt+")."),Rt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Et.width+"x"+Et.height+")."),O;return O}function M(O){return O.generateMipmaps}function y(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,T,nt,mt,Et=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let yt=T;if(T===o.RED&&(nt===o.FLOAT&&(yt=o.R32F),nt===o.HALF_FLOAT&&(yt=o.R16F),nt===o.UNSIGNED_BYTE&&(yt=o.R8)),T===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(yt=o.R8UI),nt===o.UNSIGNED_SHORT&&(yt=o.R16UI),nt===o.UNSIGNED_INT&&(yt=o.R32UI),nt===o.BYTE&&(yt=o.R8I),nt===o.SHORT&&(yt=o.R16I),nt===o.INT&&(yt=o.R32I)),T===o.RG&&(nt===o.FLOAT&&(yt=o.RG32F),nt===o.HALF_FLOAT&&(yt=o.RG16F),nt===o.UNSIGNED_BYTE&&(yt=o.RG8)),T===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(yt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(yt=o.RG16UI),nt===o.UNSIGNED_INT&&(yt=o.RG32UI),nt===o.BYTE&&(yt=o.RG8I),nt===o.SHORT&&(yt=o.RG16I),nt===o.INT&&(yt=o.RG32I)),T===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(yt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(yt=o.RGB16UI),nt===o.UNSIGNED_INT&&(yt=o.RGB32UI),nt===o.BYTE&&(yt=o.RGB8I),nt===o.SHORT&&(yt=o.RGB16I),nt===o.INT&&(yt=o.RGB32I)),T===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(yt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(yt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(yt=o.RGBA32UI),nt===o.BYTE&&(yt=o.RGBA8I),nt===o.SHORT&&(yt=o.RGBA16I),nt===o.INT&&(yt=o.RGBA32I)),T===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(yt=o.RGB9_E5),T===o.RGBA){const bt=Et?Uu:Oe.getTransfer(mt);nt===o.FLOAT&&(yt=o.RGBA32F),nt===o.HALF_FLOAT&&(yt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(yt=bt===ke?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(yt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(yt=o.RGB5_A1)}return(yt===o.R16F||yt===o.R32F||yt===o.RG16F||yt===o.RG32F||yt===o.RGBA16F||yt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),yt}function C(O,T){let nt;return O?T===null||T===er||T===po?nt=o.DEPTH24_STENCIL8:T===wa?nt=o.DEPTH32F_STENCIL8:T===bl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===er||T===po?nt=o.DEPTH_COMPONENT24:T===wa?nt=o.DEPTH_COMPONENT32F:T===bl&&(nt=o.DEPTH_COMPONENT16),nt}function G(O,T){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Pi&&O.minFilter!==Ki?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function z(O){const T=O.target;T.removeEventListener("dispose",z),F(T),T.isVideoTexture&&g.delete(T)}function P(O){const T=O.target;T.removeEventListener("dispose",P),A(T)}function F(O){const T=s.get(O);if(T.__webglInit===void 0)return;const nt=O.source,mt=x.get(nt);if(mt){const Et=mt[T.__cacheKey];Et.usedTimes--,Et.usedTimes===0&&D(O),Object.keys(mt).length===0&&x.delete(nt)}s.remove(O)}function D(O){const T=s.get(O);o.deleteTexture(T.__webglTexture);const nt=O.source,mt=x.get(nt);delete mt[T.__cacheKey],h.memory.textures--}function A(O){const T=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let Et=0;Et<T.__webglFramebuffer[mt].length;Et++)o.deleteFramebuffer(T.__webglFramebuffer[mt][Et]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const nt=O.textures;for(let mt=0,Et=nt.length;mt<Et;mt++){const yt=s.get(nt[mt]);yt.__webglTexture&&(o.deleteTexture(yt.__webglTexture),h.memory.textures--),s.remove(nt[mt])}s.remove(O)}let H=0;function Z(){H=0}function tt(){const O=H;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),H+=1,O}function st(O){const T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function ot(O,T){const nt=s.get(O);if(O.isVideoTexture&&pt(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){const mt=O.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(nt,O,T);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+T)}function V(O,T){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){N(nt,O,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+T)}function B(O,T){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){N(nt,O,T);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+T)}function q(O,T){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){Q(nt,O,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+T)}const dt={[tr]:o.REPEAT,[Ks]:o.CLAMP_TO_EDGE,[mp]:o.MIRRORED_REPEAT},_t={[Pi]:o.NEAREST,[YM]:o.NEAREST_MIPMAP_NEAREST,[nu]:o.NEAREST_MIPMAP_LINEAR,[Ki]:o.LINEAR,[yd]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},Ct={[QM]:o.NEVER,[iE]:o.ALWAYS,[JM]:o.LESS,[ty]:o.LEQUAL,[$M]:o.EQUAL,[nE]:o.GEQUAL,[tE]:o.GREATER,[eE]:o.NOTEQUAL};function Kt(O,T){if(T.type===wa&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Ki||T.magFilter===yd||T.magFilter===nu||T.magFilter===Qs||T.minFilter===Ki||T.minFilter===yd||T.minFilter===nu||T.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,dt[T.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,dt[T.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,dt[T.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,_t[T.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,_t[T.minFilter]),T.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,Ct[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Pi||T.minFilter!==nu&&T.minFilter!==Qs||T.type===wa&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function he(O,T){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",z));const mt=T.source;let Et=x.get(mt);Et===void 0&&(Et={},x.set(mt,Et));const yt=st(T);if(yt!==O.__cacheKey){Et[yt]===void 0&&(Et[yt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),Et[yt].usedTimes++;const bt=Et[O.__cacheKey];bt!==void 0&&(Et[O.__cacheKey].usedTimes--,bt.usedTimes===0&&D(T)),O.__cacheKey=yt,O.__webglTexture=Et[yt].texture}return nt}function N(O,T,nt){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const Et=he(O,T),yt=T.source;i.bindTexture(mt,O.__webglTexture,o.TEXTURE0+nt);const bt=s.get(yt);if(yt.version!==bt.__version||Et===!0){i.activeTexture(o.TEXTURE0+nt);const Rt=Oe.getPrimaries(Oe.workingColorSpace),Dt=T.colorSpace===hs?null:Oe.getPrimaries(T.colorSpace),Lt=T.colorSpace===hs||Rt===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let Mt=w(T.image,!1,l.maxTextureSize);Mt=ie(T,Mt);const qt=u.convert(T.format,T.colorSpace),$t=u.convert(T.type);let ae=L(T.internalFormat,qt,$t,T.colorSpace,T.isVideoTexture);Kt(mt,T);let jt;const ge=T.mipmaps,de=T.isVideoTexture!==!0,Pe=bt.__version===void 0||Et===!0,W=yt.dataReady,kt=G(T,Mt);if(T.isDepthTexture)ae=C(T.format===mo,T.type),Pe&&(de?i.texStorage2D(o.TEXTURE_2D,1,ae,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ae,Mt.width,Mt.height,0,qt,$t,null));else if(T.isDataTexture)if(ge.length>0){de&&Pe&&i.texStorage2D(o.TEXTURE_2D,kt,ae,ge[0].width,ge[0].height);for(let ht=0,St=ge.length;ht<St;ht++)jt=ge[ht],de?W&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,jt.width,jt.height,qt,$t,jt.data):i.texImage2D(o.TEXTURE_2D,ht,ae,jt.width,jt.height,0,qt,$t,jt.data);T.generateMipmaps=!1}else de?(Pe&&i.texStorage2D(o.TEXTURE_2D,kt,ae,Mt.width,Mt.height),W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,qt,$t,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,ae,Mt.width,Mt.height,0,qt,$t,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){de&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,ae,ge[0].width,ge[0].height,Mt.depth);for(let ht=0,St=ge.length;ht<St;ht++)if(jt=ge[ht],T.format!==Oi)if(qt!==null)if(de){if(W)if(T.layerUpdates.size>0){const Xt=sx(jt.width,jt.height,T.format,T.type);for(const Wt of T.layerUpdates){const oe=jt.data.subarray(Wt*Xt/jt.data.BYTES_PER_ELEMENT,(Wt+1)*Xt/jt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,Wt,jt.width,jt.height,1,qt,oe)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,jt.width,jt.height,Mt.depth,qt,jt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,ae,jt.width,jt.height,Mt.depth,0,jt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?W&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,jt.width,jt.height,Mt.depth,qt,$t,jt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,ae,jt.width,jt.height,Mt.depth,0,qt,$t,jt.data)}else{de&&Pe&&i.texStorage2D(o.TEXTURE_2D,kt,ae,ge[0].width,ge[0].height);for(let ht=0,St=ge.length;ht<St;ht++)jt=ge[ht],T.format!==Oi?qt!==null?de?W&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,jt.width,jt.height,qt,jt.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,ae,jt.width,jt.height,0,jt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?W&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,jt.width,jt.height,qt,$t,jt.data):i.texImage2D(o.TEXTURE_2D,ht,ae,jt.width,jt.height,0,qt,$t,jt.data)}else if(T.isDataArrayTexture)if(de){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,kt,ae,Mt.width,Mt.height,Mt.depth),W)if(T.layerUpdates.size>0){const ht=sx(Mt.width,Mt.height,T.format,T.type);for(const St of T.layerUpdates){const Xt=Mt.data.subarray(St*ht/Mt.data.BYTES_PER_ELEMENT,(St+1)*ht/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,St,Mt.width,Mt.height,1,qt,$t,Xt)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,$t,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ae,Mt.width,Mt.height,Mt.depth,0,qt,$t,Mt.data);else if(T.isData3DTexture)de?(Pe&&i.texStorage3D(o.TEXTURE_3D,kt,ae,Mt.width,Mt.height,Mt.depth),W&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,qt,$t,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ae,Mt.width,Mt.height,Mt.depth,0,qt,$t,Mt.data);else if(T.isFramebufferTexture){if(Pe)if(de)i.texStorage2D(o.TEXTURE_2D,kt,ae,Mt.width,Mt.height);else{let ht=Mt.width,St=Mt.height;for(let Xt=0;Xt<kt;Xt++)i.texImage2D(o.TEXTURE_2D,Xt,ae,ht,St,0,qt,$t,null),ht>>=1,St>>=1}}else if(ge.length>0){if(de&&Pe){const ht=Ot(ge[0]);i.texStorage2D(o.TEXTURE_2D,kt,ae,ht.width,ht.height)}for(let ht=0,St=ge.length;ht<St;ht++)jt=ge[ht],de?W&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,qt,$t,jt):i.texImage2D(o.TEXTURE_2D,ht,ae,qt,$t,jt);T.generateMipmaps=!1}else if(de){if(Pe){const ht=Ot(Mt);i.texStorage2D(o.TEXTURE_2D,kt,ae,ht.width,ht.height)}W&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,qt,$t,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ae,qt,$t,Mt);M(T)&&y(mt),bt.__version=yt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function Q(O,T,nt){if(T.image.length!==6)return;const mt=he(O,T),Et=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+nt);const yt=s.get(Et);if(Et.version!==yt.__version||mt===!0){i.activeTexture(o.TEXTURE0+nt);const bt=Oe.getPrimaries(Oe.workingColorSpace),Rt=T.colorSpace===hs?null:Oe.getPrimaries(T.colorSpace),Dt=T.colorSpace===hs||bt===Rt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Lt=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,qt=[];for(let St=0;St<6;St++)!Lt&&!Mt?qt[St]=w(T.image[St],!0,l.maxCubemapSize):qt[St]=Mt?T.image[St].image:T.image[St],qt[St]=ie(T,qt[St]);const $t=qt[0],ae=u.convert(T.format,T.colorSpace),jt=u.convert(T.type),ge=L(T.internalFormat,ae,jt,T.colorSpace),de=T.isVideoTexture!==!0,Pe=yt.__version===void 0||mt===!0,W=Et.dataReady;let kt=G(T,$t);Kt(o.TEXTURE_CUBE_MAP,T);let ht;if(Lt){de&&Pe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,ge,$t.width,$t.height);for(let St=0;St<6;St++){ht=qt[St].mipmaps;for(let Xt=0;Xt<ht.length;Xt++){const Wt=ht[Xt];T.format!==Oi?ae!==null?de?W&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,0,0,Wt.width,Wt.height,ae,Wt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,ge,Wt.width,Wt.height,0,Wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,0,0,Wt.width,Wt.height,ae,jt,Wt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt,ge,Wt.width,Wt.height,0,ae,jt,Wt.data)}}}else{if(ht=T.mipmaps,de&&Pe){ht.length>0&&kt++;const St=Ot(qt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,kt,ge,St.width,St.height)}for(let St=0;St<6;St++)if(Mt){de?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,qt[St].width,qt[St].height,ae,jt,qt[St].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ge,qt[St].width,qt[St].height,0,ae,jt,qt[St].data);for(let Xt=0;Xt<ht.length;Xt++){const oe=ht[Xt].image[St].image;de?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,0,0,oe.width,oe.height,ae,jt,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,ge,oe.width,oe.height,0,ae,jt,oe.data)}}else{de?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ae,jt,qt[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,ge,ae,jt,qt[St]);for(let Xt=0;Xt<ht.length;Xt++){const Wt=ht[Xt];de?W&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,0,0,ae,jt,Wt.image[St]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+St,Xt+1,ge,ae,jt,Wt.image[St])}}}M(T)&&y(o.TEXTURE_CUBE_MAP),yt.__version=Et.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function xt(O,T,nt,mt,Et,yt){const bt=u.convert(nt.format,nt.colorSpace),Rt=u.convert(nt.type),Dt=L(nt.internalFormat,bt,Rt,nt.colorSpace),Lt=s.get(T),Mt=s.get(nt);if(Mt.__renderTarget=T,!Lt.__hasExternalTextures){const qt=Math.max(1,T.width>>yt),$t=Math.max(1,T.height>>yt);Et===o.TEXTURE_3D||Et===o.TEXTURE_2D_ARRAY?i.texImage3D(Et,yt,Dt,qt,$t,T.depth,0,bt,Rt,null):i.texImage2D(Et,yt,Dt,qt,$t,0,bt,Rt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,Et,Mt.__webglTexture,0,zt(T)):(Et===o.TEXTURE_2D||Et>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&Et<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,Et,Mt.__webglTexture,yt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(O,T,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),T.depthBuffer){const mt=T.depthTexture,Et=mt&&mt.isDepthTexture?mt.type:null,yt=C(T.stencilBuffer,Et),bt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=zt(T);Ft(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt,yt,T.width,T.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt,yt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,yt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,bt,o.RENDERBUFFER,O)}else{const mt=T.textures;for(let Et=0;Et<mt.length;Et++){const yt=mt[Et],bt=u.convert(yt.format,yt.colorSpace),Rt=u.convert(yt.type),Dt=L(yt.internalFormat,bt,Rt,yt.colorSpace),Lt=zt(T);nt&&Ft(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,Dt,T.width,T.height):Ft(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,Dt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Dt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Nt(O,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ot(T.depthTexture,0);const Et=mt.__webglTexture,yt=zt(T);if(T.depthTexture.format===lo)Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,Et,0);else if(T.depthTexture.format===mo)Ft(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0,yt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,Et,0);else throw new Error("Unknown depthTexture format")}function It(O){const T=s.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){const mt=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const Et=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",Et)};mt.addEventListener("dispose",Et),T.__depthDisposeCallback=Et}T.__boundDepthTexture=mt}if(O.depthTexture&&!T.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Nt(T.__webglFramebuffer,O)}else if(nt){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),ft(T.__webglDepthbuffer[mt],O,!1);else{const Et=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,Et,o.RENDERBUFFER,yt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ft(T.__webglDepthbuffer,O,!1);else{const mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Et=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,Et),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,Et)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Vt(O,T,nt){const mt=s.get(O);T!==void 0&&xt(mt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&It(O)}function wt(O){const T=O.texture,nt=s.get(O),mt=s.get(T);O.addEventListener("dispose",P);const Et=O.textures,yt=O.isWebGLCubeRenderTarget===!0,bt=Et.length>1;if(bt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,h.memory.textures++),yt){nt.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer[Rt]=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)nt.__webglFramebuffer[Rt][Dt]=o.createFramebuffer()}else nt.__webglFramebuffer[Rt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Rt=0;Rt<T.mipmaps.length;Rt++)nt.__webglFramebuffer[Rt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(bt)for(let Rt=0,Dt=Et.length;Rt<Dt;Rt++){const Lt=s.get(Et[Rt]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Ft(O)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Rt=0;Rt<Et.length;Rt++){const Dt=Et[Rt];nt.__webglColorRenderbuffer[Rt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Rt]);const Lt=u.convert(Dt.format,Dt.colorSpace),Mt=u.convert(Dt.type),qt=L(Dt.internalFormat,Lt,Mt,Dt.colorSpace,O.isXRRenderTarget===!0),$t=zt(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,$t,qt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Rt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Rt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(nt.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(yt){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),Kt(o.TEXTURE_CUBE_MAP,T);for(let Rt=0;Rt<6;Rt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)xt(nt.__webglFramebuffer[Rt][Dt],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Dt);else xt(nt.__webglFramebuffer[Rt],O,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);M(T)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(bt){for(let Rt=0,Dt=Et.length;Rt<Dt;Rt++){const Lt=Et[Rt],Mt=s.get(Lt);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),Kt(o.TEXTURE_2D,Lt),xt(nt.__webglFramebuffer,O,Lt,o.COLOR_ATTACHMENT0+Rt,o.TEXTURE_2D,0),M(Lt)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Rt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Rt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Rt,mt.__webglTexture),Kt(Rt,T),T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)xt(nt.__webglFramebuffer[Dt],O,T,o.COLOR_ATTACHMENT0,Rt,Dt);else xt(nt.__webglFramebuffer,O,T,o.COLOR_ATTACHMENT0,Rt,0);M(T)&&y(Rt),i.unbindTexture()}O.depthBuffer&&It(O)}function Ut(O){const T=O.textures;for(let nt=0,mt=T.length;nt<mt;nt++){const Et=T[nt];if(M(Et)){const yt=U(O),bt=s.get(Et).__webglTexture;i.bindTexture(yt,bt),y(yt),i.unbindTexture()}}}const xe=[],X=[];function At(O){if(O.samples>0){if(Ft(O)===!1){const T=O.textures,nt=O.width,mt=O.height;let Et=o.COLOR_BUFFER_BIT;const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,bt=s.get(O),Rt=T.length>1;if(Rt)for(let Dt=0;Dt<T.length;Dt++)i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Et|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Et|=o.STENCIL_BUFFER_BIT)),Rt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,bt.__webglColorRenderbuffer[Dt]);const Lt=s.get(T[Dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Lt,0)}o.blitFramebuffer(0,0,nt,mt,0,0,nt,mt,Et,o.NEAREST),p===!0&&(xe.length=0,X.length=0,xe.push(o.COLOR_ATTACHMENT0+Dt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(xe.push(yt),X.push(yt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,X)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,xe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Rt)for(let Dt=0;Dt<T.length;Dt++){i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,bt.__webglColorRenderbuffer[Dt]);const Lt=s.get(T[Dt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,Lt,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const T=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function zt(O){return Math.min(l.maxSamples,O.samples)}function Ft(O){const T=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pt(O){const T=h.render.frame;g.get(O)!==T&&(g.set(O,T),O.update())}function ie(O,T){const nt=O.colorSpace,mt=O.format,Et=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==go&&nt!==hs&&(Oe.getTransfer(nt)===ke?(mt!==Oi||Et!==Da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),T}function Ot(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(v.width=O.naturalWidth||O.width,v.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(v.width=O.displayWidth,v.height=O.displayHeight):(v.width=O.width,v.height=O.height),v}this.allocateTextureUnit=tt,this.resetTextureUnits=Z,this.setTexture2D=ot,this.setTexture2DArray=V,this.setTexture3D=B,this.setTextureCube=q,this.rebindTextures=Vt,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=Ft}function Lw(o,e){function i(s,l=hs){let u;const h=Oe.getTransfer(l);if(s===Da)return o.UNSIGNED_BYTE;if(s===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Jp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===qx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===kx)return o.BYTE;if(s===Xx)return o.SHORT;if(s===bl)return o.UNSIGNED_SHORT;if(s===Kp)return o.INT;if(s===er)return o.UNSIGNED_INT;if(s===wa)return o.FLOAT;if(s===wl)return o.HALF_FLOAT;if(s===Wx)return o.ALPHA;if(s===Yx)return o.RGB;if(s===Oi)return o.RGBA;if(s===jx)return o.LUMINANCE;if(s===Zx)return o.LUMINANCE_ALPHA;if(s===lo)return o.DEPTH_COMPONENT;if(s===mo)return o.DEPTH_STENCIL;if(s===Kx)return o.RED;if(s===$p)return o.RED_INTEGER;if(s===Qx)return o.RG;if(s===tm)return o.RG_INTEGER;if(s===em)return o.RGBA_INTEGER;if(s===bu||s===Tu||s===Au||s===wu)if(h===ke)if(u=e.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===bu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Tu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Au)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===wu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=e.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===bu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Tu)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Au)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===wu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===gp||s===vp||s===_p||s===xp)if(u=e.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===gp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===vp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===_p)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===xp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===yp||s===Sp||s===Mp)if(u=e.get("WEBGL_compressed_texture_etc"),u!==null){if(s===yp||s===Sp)return h===ke?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Mp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Ep||s===bp||s===Tp||s===Ap||s===wp||s===Cp||s===Rp||s===Dp||s===Np||s===Up||s===Lp||s===Op||s===Pp||s===zp)if(u=e.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Ep)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===bp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Tp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ap)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===wp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Cp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Rp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Dp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Np)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Up)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Lp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Op)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Pp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===zp)return h===ke?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Cu||s===Bp||s===Ip)if(u=e.get("EXT_texture_compression_bptc"),u!==null){if(s===Cu)return h===ke?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Bp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Ip)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Jx||s===Fp||s===Hp||s===Gp)if(u=e.get("EXT_texture_compression_rgtc"),u!==null){if(s===Cu)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Fp)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Hp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Gp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===po?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const Ow={type:"move"};class tp{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,u=null,h=null;const d=this._targetRay,p=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){h=!0;for(const w of e.hand.values()){const M=i.getJointPose(w,s),y=this._getHandJoint(v,w);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const g=v.joints["index-finger-tip"],m=v.joints["thumb-tip"],x=g.position.distanceTo(m.position),S=.02,E=.005;v.inputState.pinching&&x>S+E?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&x<=S-E&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(u=i.getPose(e.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Ow)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=u!==null),v!==null&&(v.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Zi;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Pw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zw=`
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

}`;class Bw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new jn,u=e.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new vs({vertexShader:Pw,fragmentShader:zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ie(new Js(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Iw extends _o{constructor(e,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",p=1,v=null,g=null,m=null,x=null,S=null,E=null;const w=new Bw,M=i.getContextAttributes();let y=null,U=null;const L=[],C=[],G=new Jt;let z=null;const P=new hi;P.viewport=new Xe;const F=new hi;F.viewport=new Xe;const D=[P,F],A=new ib;let H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Q=L[N];return Q===void 0&&(Q=new tp,L[N]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(N){let Q=L[N];return Q===void 0&&(Q=new tp,L[N]=Q),Q.getGripSpace()},this.getHand=function(N){let Q=L[N];return Q===void 0&&(Q=new tp,L[N]=Q),Q.getHandSpace()};function tt(N){const Q=C.indexOf(N.inputSource);if(Q===-1)return;const xt=L[Q];xt!==void 0&&(xt.update(N.inputSource,N.frame,v||h),xt.dispatchEvent({type:N.type,data:N.inputSource}))}function st(){l.removeEventListener("select",tt),l.removeEventListener("selectstart",tt),l.removeEventListener("selectend",tt),l.removeEventListener("squeeze",tt),l.removeEventListener("squeezestart",tt),l.removeEventListener("squeezeend",tt),l.removeEventListener("end",st),l.removeEventListener("inputsourceschange",ot);for(let N=0;N<L.length;N++){const Q=C[N];Q!==null&&(C[N]=null,L[N].disconnect(Q))}H=null,Z=null,w.reset(),e.setRenderTarget(y),S=null,x=null,m=null,l=null,U=null,he.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(G.width,G.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){u=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||h},this.setReferenceSpace=function(N){v=N},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return m},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",tt),l.addEventListener("selectstart",tt),l.addEventListener("selectend",tt),l.addEventListener("squeeze",tt),l.addEventListener("squeezestart",tt),l.addEventListener("squeezeend",tt),l.addEventListener("end",st),l.addEventListener("inputsourceschange",ot),M.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(G),l.enabledFeatures!==void 0&&l.enabledFeatures.includes("layers")){let xt=null,ft=null,Nt=null;M.depth&&(Nt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,xt=M.stencil?mo:lo,ft=M.stencil?po:er);const It={colorFormat:i.RGBA8,depthFormat:Nt,scaleFactor:u};m=new XRWebGLBinding(l,i),x=m.createProjectionLayer(It),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),U=new nr(x.textureWidth,x.textureHeight,{format:Oi,type:Da,depthTexture:new fy(x.textureWidth,x.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const xt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:u};S=new XRWebGLLayer(l,i,xt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new nr(S.framebufferWidth,S.framebufferHeight,{format:Oi,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}U.isXRRenderTarget=!0,this.setFoveation(p),v=null,h=await l.requestReferenceSpace(d),he.setContext(l),he.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ot(N){for(let Q=0;Q<N.removed.length;Q++){const xt=N.removed[Q],ft=C.indexOf(xt);ft>=0&&(C[ft]=null,L[ft].disconnect(xt))}for(let Q=0;Q<N.added.length;Q++){const xt=N.added[Q];let ft=C.indexOf(xt);if(ft===-1){for(let It=0;It<L.length;It++)if(It>=C.length){C.push(xt),ft=It;break}else if(C[It]===null){C[It]=xt,ft=It;break}if(ft===-1)break}const Nt=L[ft];Nt&&Nt.connect(xt)}}const V=new Y,B=new Y;function q(N,Q,xt){V.setFromMatrixPosition(Q.matrixWorld),B.setFromMatrixPosition(xt.matrixWorld);const ft=V.distanceTo(B),Nt=Q.projectionMatrix.elements,It=xt.projectionMatrix.elements,Vt=Nt[14]/(Nt[10]-1),wt=Nt[14]/(Nt[10]+1),Ut=(Nt[9]+1)/Nt[5],xe=(Nt[9]-1)/Nt[5],X=(Nt[8]-1)/Nt[0],At=(It[8]+1)/It[0],zt=Vt*X,Ft=Vt*At,pt=ft/(-X+At),ie=pt*-X;if(Q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ie),N.translateZ(pt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Nt[10]===-1)N.projectionMatrix.copy(Q.projectionMatrix),N.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const Ot=Vt+pt,O=wt+pt,T=zt-ie,nt=Ft+(ft-ie),mt=Ut*wt/O*Ot,Et=xe*wt/O*Ot;N.projectionMatrix.makePerspective(T,nt,mt,Et,Ot,O),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function dt(N,Q){Q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let Q=N.near,xt=N.far;w.texture!==null&&(w.depthNear>0&&(Q=w.depthNear),w.depthFar>0&&(xt=w.depthFar)),A.near=F.near=P.near=Q,A.far=F.far=P.far=xt,(H!==A.near||Z!==A.far)&&(l.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,Z=A.far),P.layers.mask=N.layers.mask|2,F.layers.mask=N.layers.mask|4,A.layers.mask=P.layers.mask|F.layers.mask;const ft=N.parent,Nt=A.cameras;dt(A,ft);for(let It=0;It<Nt.length;It++)dt(Nt[It],ft);Nt.length===2?q(A,P,F):A.projectionMatrix.copy(P.projectionMatrix),_t(N,A,ft)};function _t(N,Q,xt){xt===null?N.matrix.copy(Q.matrixWorld):(N.matrix.copy(xt.matrixWorld),N.matrix.invert(),N.matrix.multiply(Q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Q.projectionMatrix),N.projectionMatrixInverse.copy(Q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Vp*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(N){p=N,x!==null&&(x.fixedFoveation=N),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=N)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(A)};let Ct=null;function Kt(N,Q){if(g=Q.getViewerPose(v||h),E=Q,g!==null){const xt=g.views;S!==null&&(e.setRenderTargetFramebuffer(U,S.framebuffer),e.setRenderTarget(U));let ft=!1;xt.length!==A.cameras.length&&(A.cameras.length=0,ft=!0);for(let It=0;It<xt.length;It++){const Vt=xt[It];let wt=null;if(S!==null)wt=S.getViewport(Vt);else{const xe=m.getViewSubImage(x,Vt);wt=xe.viewport,It===0&&(e.setRenderTargetTextures(U,xe.colorTexture,x.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(U))}let Ut=D[It];Ut===void 0&&(Ut=new hi,Ut.layers.enable(It),Ut.viewport=new Xe,D[It]=Ut),Ut.matrix.fromArray(Vt.transform.matrix),Ut.matrix.decompose(Ut.position,Ut.quaternion,Ut.scale),Ut.projectionMatrix.fromArray(Vt.projectionMatrix),Ut.projectionMatrixInverse.copy(Ut.projectionMatrix).invert(),Ut.viewport.set(wt.x,wt.y,wt.width,wt.height),It===0&&(A.matrix.copy(Ut.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),ft===!0&&A.cameras.push(Ut)}const Nt=l.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")){const It=m.getDepthInformation(xt[0]);It&&It.isValid&&It.texture&&w.init(e,It,l.renderState)}}for(let xt=0;xt<L.length;xt++){const ft=C[xt],Nt=L[xt];ft!==null&&Nt!==void 0&&Nt.update(ft,Q,v||h)}Ct&&Ct(N,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),E=null}const he=new _y;he.setAnimationLoop(Kt),this.setAnimationLoop=function(N){Ct=N},this.dispose=function(){}}}const Ws=new Ji,Fw=new tn;function Hw(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,ly(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,U,L,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(M,y):y.isMeshToonMaterial?(u(M,y),m(M,y)):y.isMeshPhongMaterial?(u(M,y),g(M,y)):y.isMeshStandardMaterial?(u(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,C)):y.isMeshMatcapMaterial?(u(M,y),E(M,y)):y.isMeshDepthMaterial?u(M,y):y.isMeshDistanceMaterial?(u(M,y),w(M,y)):y.isMeshNormalMaterial?u(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?p(M,y,U,L):y.isSpriteMaterial?v(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ei&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ei&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=e.get(y),L=U.envMap,C=U.envMapRotation;L&&(M.envMap.value=L,Ws.copy(C),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),M.envMapRotation.value.setFromMatrix4(Fw.makeRotationFromEuler(Ws)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,U,L){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=L*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function g(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function m(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function w(M,y){const U=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Gw(o,e,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,L){const C=L.program;s.uniformBlockBinding(U,C)}function v(U,L){let C=l[U.id];C===void 0&&(E(U),C=g(U),l[U.id]=C,U.addEventListener("dispose",M));const G=L.program;s.updateUBOMapping(U,G);const z=e.render.frame;u[U.id]!==z&&(x(U),u[U.id]=z)}function g(U){const L=m();U.__bindingPointIndex=L;const C=o.createBuffer(),G=U.__size,z=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,G,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,C),C}function m(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const L=l[U.id],C=U.uniforms,G=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let z=0,P=C.length;z<P;z++){const F=Array.isArray(C[z])?C[z]:[C[z]];for(let D=0,A=F.length;D<A;D++){const H=F[D];if(S(H,z,D,G)===!0){const Z=H.__offset,tt=Array.isArray(H.value)?H.value:[H.value];let st=0;for(let ot=0;ot<tt.length;ot++){const V=tt[ot],B=w(V);typeof V=="number"||typeof V=="boolean"?(H.__data[0]=V,o.bufferSubData(o.UNIFORM_BUFFER,Z+st,H.__data)):V.isMatrix3?(H.__data[0]=V.elements[0],H.__data[1]=V.elements[1],H.__data[2]=V.elements[2],H.__data[3]=0,H.__data[4]=V.elements[3],H.__data[5]=V.elements[4],H.__data[6]=V.elements[5],H.__data[7]=0,H.__data[8]=V.elements[6],H.__data[9]=V.elements[7],H.__data[10]=V.elements[8],H.__data[11]=0):(V.toArray(H.__data,st),st+=B.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Z,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,L,C,G){const z=U.value,P=L+"_"+C;if(G[P]===void 0)return typeof z=="number"||typeof z=="boolean"?G[P]=z:G[P]=z.clone(),!0;{const F=G[P];if(typeof z=="number"||typeof z=="boolean"){if(F!==z)return G[P]=z,!0}else if(F.equals(z)===!1)return F.copy(z),!0}return!1}function E(U){const L=U.uniforms;let C=0;const G=16;for(let P=0,F=L.length;P<F;P++){const D=Array.isArray(L[P])?L[P]:[L[P]];for(let A=0,H=D.length;A<H;A++){const Z=D[A],tt=Array.isArray(Z.value)?Z.value:[Z.value];for(let st=0,ot=tt.length;st<ot;st++){const V=tt[st],B=w(V),q=C%G,dt=q%B.boundary,_t=q+dt;C+=dt,_t!==0&&G-_t<B.storage&&(C+=G-_t),Z.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=C,C+=B.storage}}}const z=C%G;return z>0&&(C+=G-z),U.__size=C,U.__cache={},this}function w(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const C=h.indexOf(L.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete u[L.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},u={}}return{bind:p,update:v,dispose:y}}class Vw{constructor(e={}){const{canvas:i=sE(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),w=new Int32Array(4);let M=null,y=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=ms,this.toneMappingExposure=1;const C=this;let G=!1,z=0,P=0,F=null,D=-1,A=null;const H=new Xe,Z=new Xe;let tt=null;const st=new Me(0);let ot=0,V=i.width,B=i.height,q=1,dt=null,_t=null;const Ct=new Xe(0,0,V,B),Kt=new Xe(0,0,V,B);let he=!1;const N=new am;let Q=!1,xt=!1;this.transmissionResolutionScale=1;const ft=new tn,Nt=new tn,It=new Y,Vt=new Xe,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ut=!1;function xe(){return F===null?q:1}let X=s;function At(R,$){return i.getContext(R,$)}try{const R={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Zp}`),i.addEventListener("webglcontextlost",St,!1),i.addEventListener("webglcontextrestored",Xt,!1),i.addEventListener("webglcontextcreationerror",Wt,!1),X===null){const $="webgl2";if(X=At($,R),X===null)throw At($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let zt,Ft,pt,ie,Ot,O,T,nt,mt,Et,yt,bt,Rt,Dt,Lt,Mt,qt,$t,ae,jt,ge,de,Pe,W;function kt(){zt=new Q2(X),zt.init(),de=new Lw(X,zt),Ft=new q2(X,zt,e,de),pt=new Nw(X,zt),Ft.reverseDepthBuffer&&x&&pt.buffers.depth.setReversed(!0),ie=new tA(X),Ot=new _w,O=new Uw(X,zt,pt,Ot,Ft,de,ie),T=new Y2(C),nt=new K2(C),mt=new ob(X),Pe=new k2(X,mt),Et=new J2(X,mt,ie,Pe),yt=new nA(X,Et,mt,ie),ae=new eA(X,Ft,O),Mt=new W2(Ot),bt=new vw(C,T,nt,zt,Ft,Pe,Mt),Rt=new Hw(C,Ot),Dt=new yw,Lt=new Aw(zt),$t=new V2(C,T,nt,pt,yt,S,p),qt=new Rw(C,yt,Ft),W=new Gw(X,ie,Ft,pt),jt=new X2(X,zt,ie),ge=new $2(X,zt,ie),ie.programs=bt.programs,C.capabilities=Ft,C.extensions=zt,C.properties=Ot,C.renderLists=Dt,C.shadowMap=qt,C.state=pt,C.info=ie}kt();const ht=new Iw(C,X);this.xr=ht,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const R=zt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=zt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(R){R!==void 0&&(q=R,this.setSize(V,B,!1))},this.getSize=function(R){return R.set(V,B)},this.setSize=function(R,$,ct=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,B=$,i.width=Math.floor(R*q),i.height=Math.floor($*q),ct===!0&&(i.style.width=R+"px",i.style.height=$+"px"),this.setViewport(0,0,R,$)},this.getDrawingBufferSize=function(R){return R.set(V*q,B*q).floor()},this.setDrawingBufferSize=function(R,$,ct){V=R,B=$,q=ct,i.width=Math.floor(R*ct),i.height=Math.floor($*ct),this.setViewport(0,0,R,$)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(Ct)},this.setViewport=function(R,$,ct,ut){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,$,ct,ut),pt.viewport(H.copy(Ct).multiplyScalar(q).round())},this.getScissor=function(R){return R.copy(Kt)},this.setScissor=function(R,$,ct,ut){R.isVector4?Kt.set(R.x,R.y,R.z,R.w):Kt.set(R,$,ct,ut),pt.scissor(Z.copy(Kt).multiplyScalar(q).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(R){pt.setScissorTest(he=R)},this.setOpaqueSort=function(R){dt=R},this.setTransparentSort=function(R){_t=R},this.getClearColor=function(R){return R.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor.apply($t,arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha.apply($t,arguments)},this.clear=function(R=!0,$=!0,ct=!0){let ut=0;if(R){let et=!1;if(F!==null){const Tt=F.texture.format;et=Tt===em||Tt===tm||Tt===$p}if(et){const Tt=F.texture.type,Bt=Tt===Da||Tt===er||Tt===bl||Tt===po||Tt===Qp||Tt===Jp,Pt=$t.getClearColor(),Gt=$t.getClearAlpha(),le=Pt.r,ue=Pt.g,se=Pt.b;Bt?(E[0]=le,E[1]=ue,E[2]=se,E[3]=Gt,X.clearBufferuiv(X.COLOR,0,E)):(w[0]=le,w[1]=ue,w[2]=se,w[3]=Gt,X.clearBufferiv(X.COLOR,0,w))}else ut|=X.COLOR_BUFFER_BIT}$&&(ut|=X.DEPTH_BUFFER_BIT),ct&&(ut|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",St,!1),i.removeEventListener("webglcontextrestored",Xt,!1),i.removeEventListener("webglcontextcreationerror",Wt,!1),$t.dispose(),Dt.dispose(),Lt.dispose(),Ot.dispose(),T.dispose(),nt.dispose(),yt.dispose(),Pe.dispose(),W.dispose(),bt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Bn),ht.removeEventListener("sessionend",Ul),ta.stop()};function St(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Xt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const R=ie.autoReset,$=qt.enabled,ct=qt.autoUpdate,ut=qt.needsUpdate,et=qt.type;kt(),ie.autoReset=R,qt.enabled=$,qt.autoUpdate=ct,qt.needsUpdate=ut,qt.type=et}function Wt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function oe(R){const $=R.target;$.removeEventListener("dispose",oe),en($)}function en(R){yn(R),Ot.remove(R)}function yn(R){const $=Ot.get(R).programs;$!==void 0&&($.forEach(function(ct){bt.releaseProgram(ct)}),R.isShaderMaterial&&bt.releaseShaderCache(R))}this.renderBufferDirect=function(R,$,ct,ut,et,Tt){$===null&&($=wt);const Bt=et.isMesh&&et.matrixWorld.determinant()<0,Pt=Gu(R,$,ct,ut,et);pt.setMaterial(ut,Bt);let Gt=ct.index,le=1;if(ut.wireframe===!0){if(Gt=Et.getWireframeAttribute(ct),Gt===void 0)return;le=2}const ue=ct.drawRange,se=ct.attributes.position;let De=ue.start*le,Ue=(ue.start+ue.count)*le;Tt!==null&&(De=Math.max(De,Tt.start*le),Ue=Math.min(Ue,(Tt.start+Tt.count)*le)),Gt!==null?(De=Math.max(De,0),Ue=Math.min(Ue,Gt.count)):se!=null&&(De=Math.max(De,0),Ue=Math.min(Ue,se.count));const Ze=Ue-De;if(Ze<0||Ze===1/0)return;Pe.setup(et,ut,Pt,ct,Gt);let qe,Ee=jt;if(Gt!==null&&(qe=mt.get(Gt),Ee=ge,Ee.setIndex(qe)),et.isMesh)ut.wireframe===!0?(pt.setLineWidth(ut.wireframeLinewidth*xe()),Ee.setMode(X.LINES)):Ee.setMode(X.TRIANGLES);else if(et.isLine){let ee=ut.linewidth;ee===void 0&&(ee=1),pt.setLineWidth(ee*xe()),et.isLineSegments?Ee.setMode(X.LINES):et.isLineLoop?Ee.setMode(X.LINE_LOOP):Ee.setMode(X.LINE_STRIP)}else et.isPoints?Ee.setMode(X.POINTS):et.isSprite&&Ee.setMode(X.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Ee.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(zt.get("WEBGL_multi_draw"))Ee.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const ee=et._multiDrawStarts,nn=et._multiDrawCounts,Ae=et._multiDrawCount,Mn=Gt?mt.get(Gt).bytesPerElement:1,$e=Ot.get(ut).currentProgram.getUniforms();for(let In=0;In<Ae;In++)$e.setValue(X,"_gl_DrawID",In),Ee.render(ee[In]/Mn,nn[In])}else if(et.isInstancedMesh)Ee.renderInstances(De,Ze,et.count);else if(ct.isInstancedBufferGeometry){const ee=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,nn=Math.min(ct.instanceCount,ee);Ee.renderInstances(De,Ze,nn)}else Ee.render(De,Ze)};function Re(R,$,ct){R.transparent===!0&&R.side===Ta&&R.forceSinglePass===!1?(R.side=ei,R.needsUpdate=!0,na(R,$,ct),R.side=gs,R.needsUpdate=!0,na(R,$,ct),R.side=Ta):na(R,$,ct)}this.compile=function(R,$,ct=null){ct===null&&(ct=R),y=Lt.get(ct),y.init($),L.push(y),ct.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),R!==ct&&R.traverseVisible(function(et){et.isLight&&et.layers.test($.layers)&&(y.pushLight(et),et.castShadow&&y.pushShadow(et))}),y.setupLights();const ut=new Set;return R.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Tt=et.material;if(Tt)if(Array.isArray(Tt))for(let Bt=0;Bt<Tt.length;Bt++){const Pt=Tt[Bt];Re(Pt,ct,et),ut.add(Pt)}else Re(Tt,ct,et),ut.add(Tt)}),L.pop(),y=null,ut},this.compileAsync=function(R,$,ct=null){const ut=this.compile(R,$,ct);return new Promise(et=>{function Tt(){if(ut.forEach(function(Bt){Ot.get(Bt).currentProgram.isReady()&&ut.delete(Bt)}),ut.size===0){et(R);return}setTimeout(Tt,10)}zt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Je=null;function Sn(R){Je&&Je(R)}function Bn(){ta.stop()}function Ul(){ta.start()}const ta=new _y;ta.setAnimationLoop(Sn),typeof self<"u"&&ta.setContext(self),this.setAnimationLoop=function(R){Je=R,ht.setAnimationLoop(R),R===null?ta.stop():ta.start()},ht.addEventListener("sessionstart",Bn),ht.addEventListener("sessionend",Ul),this.render=function(R,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera($),$=ht.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,$,F),y=Lt.get(R,L.length),y.init($),L.push(y),Nt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N.setFromProjectionMatrix(Nt),xt=this.localClippingEnabled,Q=Mt.init(this.clippingPlanes,xt),M=Dt.get(R,U.length),M.init(),U.push(M),ht.enabled===!0&&ht.isPresenting===!0){const Tt=C.xr.getDepthSensingMesh();Tt!==null&&yo(Tt,$,-1/0,C.sortObjects)}yo(R,$,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(dt,_t),Ut=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Ut&&$t.addToRenderList(M,R),this.info.render.frame++,Q===!0&&Mt.beginShadows();const ct=y.state.shadowsArray;qt.render(ct,R,$),Q===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,et=M.transmissive;if(y.setupLights(),$.isArrayCamera){const Tt=$.cameras;if(et.length>0)for(let Bt=0,Pt=Tt.length;Bt<Pt;Bt++){const Gt=Tt[Bt];xs(ut,et,R,Gt)}Ut&&$t.render(R);for(let Bt=0,Pt=Tt.length;Bt<Pt;Bt++){const Gt=Tt[Bt];_s(M,R,Gt,Gt.viewport)}}else et.length>0&&xs(ut,et,R,$),Ut&&$t.render(R),_s(M,R,$);F!==null&&P===0&&(O.updateMultisampleRenderTarget(F),O.updateRenderTargetMipmap(F)),R.isScene===!0&&R.onAfterRender(C,R,$),Pe.resetDefaultState(),D=-1,A=null,L.pop(),L.length>0?(y=L[L.length-1],Q===!0&&Mt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function yo(R,$,ct,ut){if(R.visible===!1)return;if(R.layers.test($.layers)){if(R.isGroup)ct=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update($);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||N.intersectsSprite(R)){ut&&Vt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Nt);const Bt=yt.update(R),Pt=R.material;Pt.visible&&M.push(R,Bt,Pt,ct,Vt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||N.intersectsObject(R))){const Bt=yt.update(R),Pt=R.material;if(ut&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Vt.copy(R.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Vt.copy(Bt.boundingSphere.center)),Vt.applyMatrix4(R.matrixWorld).applyMatrix4(Nt)),Array.isArray(Pt)){const Gt=Bt.groups;for(let le=0,ue=Gt.length;le<ue;le++){const se=Gt[le],De=Pt[se.materialIndex];De&&De.visible&&M.push(R,Bt,De,ct,Vt.z,se)}}else Pt.visible&&M.push(R,Bt,Pt,ct,Vt.z,null)}}const Tt=R.children;for(let Bt=0,Pt=Tt.length;Bt<Pt;Bt++)yo(Tt[Bt],$,ct,ut)}function _s(R,$,ct,ut){const et=R.opaque,Tt=R.transmissive,Bt=R.transparent;y.setupLightsView(ct),Q===!0&&Mt.setGlobalState(C.clippingPlanes,ct),ut&&pt.viewport(H.copy(ut)),et.length>0&&ea(et,$,ct),Tt.length>0&&ea(Tt,$,ct),Bt.length>0&&ea(Bt,$,ct),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function xs(R,$,ct,ut){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ut.id]===void 0&&(y.state.transmissionRenderTarget[ut.id]=new nr(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")||zt.has("EXT_color_buffer_float")?wl:Da,minFilter:Qs,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Tt=y.state.transmissionRenderTarget[ut.id],Bt=ut.viewport||H;Tt.setSize(Bt.z*C.transmissionResolutionScale,Bt.w*C.transmissionResolutionScale);const Pt=C.getRenderTarget();C.setRenderTarget(Tt),C.getClearColor(st),ot=C.getClearAlpha(),ot<1&&C.setClearColor(16777215,.5),C.clear(),Ut&&$t.render(ct);const Gt=C.toneMapping;C.toneMapping=ms;const le=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),y.setupLightsView(ut),Q===!0&&Mt.setGlobalState(C.clippingPlanes,ut),ea(R,ct,ut),O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt),zt.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let se=0,De=$.length;se<De;se++){const Ue=$[se],Ze=Ue.object,qe=Ue.geometry,Ee=Ue.material,ee=Ue.group;if(Ee.side===Ta&&Ze.layers.test(ut.layers)){const nn=Ee.side;Ee.side=ei,Ee.needsUpdate=!0,zi(Ze,ct,ut,qe,Ee,ee),Ee.side=nn,Ee.needsUpdate=!0,ue=!0}}ue===!0&&(O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt))}C.setRenderTarget(Pt),C.setClearColor(st,ot),le!==void 0&&(ut.viewport=le),C.toneMapping=Gt}function ea(R,$,ct){const ut=$.isScene===!0?$.overrideMaterial:null;for(let et=0,Tt=R.length;et<Tt;et++){const Bt=R[et],Pt=Bt.object,Gt=Bt.geometry,le=ut===null?Bt.material:ut,ue=Bt.group;Pt.layers.test(ct.layers)&&zi(Pt,$,ct,Gt,le,ue)}}function zi(R,$,ct,ut,et,Tt){R.onBeforeRender(C,$,ct,ut,et,Tt),R.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),et.onBeforeRender(C,$,ct,ut,R,Tt),et.transparent===!0&&et.side===Ta&&et.forceSinglePass===!1?(et.side=ei,et.needsUpdate=!0,C.renderBufferDirect(ct,$,ut,et,R,Tt),et.side=gs,et.needsUpdate=!0,C.renderBufferDirect(ct,$,ut,et,R,Tt),et.side=Ta):C.renderBufferDirect(ct,$,ut,et,R,Tt),R.onAfterRender(C,$,ct,ut,et,Tt)}function na(R,$,ct){$.isScene!==!0&&($=wt);const ut=Ot.get(R),et=y.state.lights,Tt=y.state.shadowsArray,Bt=et.state.version,Pt=bt.getParameters(R,et.state,Tt,$,ct),Gt=bt.getProgramCacheKey(Pt);let le=ut.programs;ut.environment=R.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(R.isMeshStandardMaterial?nt:T).get(R.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&R.envMap===null?$.environmentRotation:R.envMapRotation,le===void 0&&(R.addEventListener("dispose",oe),le=new Map,ut.programs=le);let ue=le.get(Gt);if(ue!==void 0){if(ut.currentProgram===ue&&ut.lightsStateVersion===Bt)return So(R,Pt),ue}else Pt.uniforms=bt.getUniforms(R),R.onBeforeCompile(Pt,C),ue=bt.acquireProgram(Pt,Gt),le.set(Gt,ue),ut.uniforms=Pt.uniforms;const se=ut.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(se.clippingPlanes=Mt.uniform),So(R,Pt),ut.needsLights=Mo(R),ut.lightsStateVersion=Bt,ut.needsLights&&(se.ambientLightColor.value=et.state.ambient,se.lightProbe.value=et.state.probe,se.directionalLights.value=et.state.directional,se.directionalLightShadows.value=et.state.directionalShadow,se.spotLights.value=et.state.spot,se.spotLightShadows.value=et.state.spotShadow,se.rectAreaLights.value=et.state.rectArea,se.ltc_1.value=et.state.rectAreaLTC1,se.ltc_2.value=et.state.rectAreaLTC2,se.pointLights.value=et.state.point,se.pointLightShadows.value=et.state.pointShadow,se.hemisphereLights.value=et.state.hemi,se.directionalShadowMap.value=et.state.directionalShadowMap,se.directionalShadowMatrix.value=et.state.directionalShadowMatrix,se.spotShadowMap.value=et.state.spotShadowMap,se.spotLightMatrix.value=et.state.spotLightMatrix,se.spotLightMap.value=et.state.spotLightMap,se.pointShadowMap.value=et.state.pointShadowMap,se.pointShadowMatrix.value=et.state.pointShadowMatrix),ut.currentProgram=ue,ut.uniformsList=null,ue}function Na(R){if(R.uniformsList===null){const $=R.currentProgram.getUniforms();R.uniformsList=Ru.seqWithValue($.seq,R.uniforms)}return R.uniformsList}function So(R,$){const ct=Ot.get(R);ct.outputColorSpace=$.outputColorSpace,ct.batching=$.batching,ct.batchingColor=$.batchingColor,ct.instancing=$.instancing,ct.instancingColor=$.instancingColor,ct.instancingMorph=$.instancingMorph,ct.skinning=$.skinning,ct.morphTargets=$.morphTargets,ct.morphNormals=$.morphNormals,ct.morphColors=$.morphColors,ct.morphTargetsCount=$.morphTargetsCount,ct.numClippingPlanes=$.numClippingPlanes,ct.numIntersection=$.numClipIntersection,ct.vertexAlphas=$.vertexAlphas,ct.vertexTangents=$.vertexTangents,ct.toneMapping=$.toneMapping}function Gu(R,$,ct,ut,et){$.isScene!==!0&&($=wt),O.resetTextureUnits();const Tt=$.fog,Bt=ut.isMeshStandardMaterial?$.environment:null,Pt=F===null?C.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:go,Gt=(ut.isMeshStandardMaterial?nt:T).get(ut.envMap||Bt),le=ut.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ue=!!ct.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),se=!!ct.morphAttributes.position,De=!!ct.morphAttributes.normal,Ue=!!ct.morphAttributes.color;let Ze=ms;ut.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(Ze=C.toneMapping);const qe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ee=qe!==void 0?qe.length:0,ee=Ot.get(ut),nn=y.state.lights;if(Q===!0&&(xt===!0||R!==A)){const wn=R===A&&ut.id===D;Mt.setState(ut,R,wn)}let Ae=!1;ut.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==nn.state.version||ee.outputColorSpace!==Pt||et.isBatchedMesh&&ee.batching===!1||!et.isBatchedMesh&&ee.batching===!0||et.isBatchedMesh&&ee.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&ee.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&ee.instancing===!1||!et.isInstancedMesh&&ee.instancing===!0||et.isSkinnedMesh&&ee.skinning===!1||!et.isSkinnedMesh&&ee.skinning===!0||et.isInstancedMesh&&ee.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ee.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ee.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ee.instancingMorph===!1&&et.morphTexture!==null||ee.envMap!==Gt||ut.fog===!0&&ee.fog!==Tt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==Mt.numPlanes||ee.numIntersection!==Mt.numIntersection)||ee.vertexAlphas!==le||ee.vertexTangents!==ue||ee.morphTargets!==se||ee.morphNormals!==De||ee.morphColors!==Ue||ee.toneMapping!==Ze||ee.morphTargetsCount!==Ee)&&(Ae=!0):(Ae=!0,ee.__version=ut.version);let Mn=ee.currentProgram;Ae===!0&&(Mn=na(ut,$,et));let $e=!1,In=!1,Ua=!1;const We=Mn.getUniforms(),un=ee.uniforms;if(pt.useProgram(Mn.program)&&($e=!0,In=!0,Ua=!0),ut.id!==D&&(D=ut.id,In=!0),$e||A!==R){pt.buffers.depth.getReversed()?(ft.copy(R.projectionMatrix),oE(ft),lE(ft),We.setValue(X,"projectionMatrix",ft)):We.setValue(X,"projectionMatrix",R.projectionMatrix),We.setValue(X,"viewMatrix",R.matrixWorldInverse);const Cn=We.map.cameraPosition;Cn!==void 0&&Cn.setValue(X,It.setFromMatrixPosition(R.matrixWorld)),Ft.logarithmicDepthBuffer&&We.setValue(X,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&We.setValue(X,"isOrthographic",R.isOrthographicCamera===!0),A!==R&&(A=R,In=!0,Ua=!0)}if(et.isSkinnedMesh){We.setOptional(X,et,"bindMatrix"),We.setOptional(X,et,"bindMatrixInverse");const wn=et.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),We.setValue(X,"boneTexture",wn.boneTexture,O))}et.isBatchedMesh&&(We.setOptional(X,et,"batchingTexture"),We.setValue(X,"batchingTexture",et._matricesTexture,O),We.setOptional(X,et,"batchingIdTexture"),We.setValue(X,"batchingIdTexture",et._indirectTexture,O),We.setOptional(X,et,"batchingColorTexture"),et._colorsTexture!==null&&We.setValue(X,"batchingColorTexture",et._colorsTexture,O));const gn=ct.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ae.update(et,ct,Mn),(In||ee.receiveShadow!==et.receiveShadow)&&(ee.receiveShadow=et.receiveShadow,We.setValue(X,"receiveShadow",et.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(un.envMap.value=Gt,un.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),In&&(We.setValue(X,"toneMappingExposure",C.toneMappingExposure),ee.needsLights&&Ll(un,Ua),Tt&&ut.fog===!0&&Rt.refreshFogUniforms(un,Tt),Rt.refreshMaterialUniforms(un,ut,q,B,y.state.transmissionRenderTarget[R.id]),Ru.upload(X,Na(ee),un,O)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Ru.upload(X,Na(ee),un,O),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&We.setValue(X,"center",et.center),We.setValue(X,"modelViewMatrix",et.modelViewMatrix),We.setValue(X,"normalMatrix",et.normalMatrix),We.setValue(X,"modelMatrix",et.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const wn=ut.uniformsGroups;for(let Cn=0,ar=wn.length;Cn<ar;Cn++){const ia=wn[Cn];W.update(ia,Mn),W.bind(ia,Mn)}}return Mn}function Ll(R,$){R.ambientLightColor.needsUpdate=$,R.lightProbe.needsUpdate=$,R.directionalLights.needsUpdate=$,R.directionalLightShadows.needsUpdate=$,R.pointLights.needsUpdate=$,R.pointLightShadows.needsUpdate=$,R.spotLights.needsUpdate=$,R.spotLightShadows.needsUpdate=$,R.rectAreaLights.needsUpdate=$,R.hemisphereLights.needsUpdate=$}function Mo(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(R,$,ct){Ot.get(R.texture).__webglTexture=$,Ot.get(R.depthTexture).__webglTexture=ct;const ut=Ot.get(R);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=ct===void 0,ut.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,$){const ct=Ot.get(R);ct.__webglFramebuffer=$,ct.__useDefaultFramebuffer=$===void 0};const ys=X.createFramebuffer();this.setRenderTarget=function(R,$=0,ct=0){F=R,z=$,P=ct;let ut=!0,et=null,Tt=!1,Bt=!1;if(R){const Gt=Ot.get(R);if(Gt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(X.FRAMEBUFFER,null),ut=!1;else if(Gt.__webglFramebuffer===void 0)O.setupRenderTarget(R);else if(Gt.__hasExternalTextures)O.rebindTextures(R,Ot.get(R.texture).__webglTexture,Ot.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const se=R.depthTexture;if(Gt.__boundDepthTexture!==se){if(se!==null&&Ot.has(se)&&(R.width!==se.image.width||R.height!==se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(R)}}const le=R.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Bt=!0);const ue=Ot.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ue[$])?et=ue[$][ct]:et=ue[$],Tt=!0):R.samples>0&&O.useMultisampledRTT(R)===!1?et=Ot.get(R).__webglMultisampledFramebuffer:Array.isArray(ue)?et=ue[ct]:et=ue,H.copy(R.viewport),Z.copy(R.scissor),tt=R.scissorTest}else H.copy(Ct).multiplyScalar(q).floor(),Z.copy(Kt).multiplyScalar(q).floor(),tt=he;if(ct!==0&&(et=ys),pt.bindFramebuffer(X.FRAMEBUFFER,et)&&ut&&pt.drawBuffers(R,et),pt.viewport(H),pt.scissor(Z),pt.setScissorTest(tt),Tt){const Gt=Ot.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+$,Gt.__webglTexture,ct)}else if(Bt){const Gt=Ot.get(R.texture),le=$;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,Gt.__webglTexture,ct,le)}else if(R!==null&&ct!==0){const Gt=Ot.get(R.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Gt.__webglTexture,ct)}D=-1},this.readRenderTargetPixels=function(R,$,ct,ut,et,Tt,Bt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Pt){pt.bindFramebuffer(X.FRAMEBUFFER,Pt);try{const Gt=R.texture,le=Gt.format,ue=Gt.type;if(!Ft.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ft.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=R.width-ut&&ct>=0&&ct<=R.height-et&&X.readPixels($,ct,ut,et,de.convert(le),de.convert(ue),Tt)}finally{const Gt=F!==null?Ot.get(F).__webglFramebuffer:null;pt.bindFramebuffer(X.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(R,$,ct,ut,et,Tt,Bt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Ot.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Bt!==void 0&&(Pt=Pt[Bt]),Pt){const Gt=R.texture,le=Gt.format,ue=Gt.type;if(!Ft.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ft.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=R.width-ut&&ct>=0&&ct<=R.height-et){pt.bindFramebuffer(X.FRAMEBUFFER,Pt);const se=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,se),X.bufferData(X.PIXEL_PACK_BUFFER,Tt.byteLength,X.STREAM_READ),X.readPixels($,ct,ut,et,de.convert(le),de.convert(ue),0);const De=F!==null?Ot.get(F).__webglFramebuffer:null;pt.bindFramebuffer(X.FRAMEBUFFER,De);const Ue=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await rE(X,Ue,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,se),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Tt),X.deleteBuffer(se),X.deleteSync(Ue),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,$=null,ct=0){R.isTexture!==!0&&(ao("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,R=arguments[1]);const ut=Math.pow(2,-ct),et=Math.floor(R.image.width*ut),Tt=Math.floor(R.image.height*ut),Bt=$!==null?$.x:0,Pt=$!==null?$.y:0;O.setTexture2D(R,0),X.copyTexSubImage2D(X.TEXTURE_2D,ct,0,0,Bt,Pt,et,Tt),pt.unbindTexture()};const Vu=X.createFramebuffer(),Ol=X.createFramebuffer();this.copyTextureToTexture=function(R,$,ct=null,ut=null,et=0,Tt=null){R.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,R=arguments[1],$=arguments[2],Tt=arguments[3]||0,ct=null),Tt===null&&(et!==0?(ao("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=et,et=0):Tt=0);let Bt,Pt,Gt,le,ue,se,De,Ue,Ze;const qe=R.isCompressedTexture?R.mipmaps[Tt]:R.image;if(ct!==null)Bt=ct.max.x-ct.min.x,Pt=ct.max.y-ct.min.y,Gt=ct.isBox3?ct.max.z-ct.min.z:1,le=ct.min.x,ue=ct.min.y,se=ct.isBox3?ct.min.z:0;else{const gn=Math.pow(2,-et);Bt=Math.floor(qe.width*gn),Pt=Math.floor(qe.height*gn),R.isDataArrayTexture?Gt=qe.depth:R.isData3DTexture?Gt=Math.floor(qe.depth*gn):Gt=1,le=0,ue=0,se=0}ut!==null?(De=ut.x,Ue=ut.y,Ze=ut.z):(De=0,Ue=0,Ze=0);const Ee=de.convert($.format),ee=de.convert($.type);let nn;$.isData3DTexture?(O.setTexture3D($,0),nn=X.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),nn=X.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),nn=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,$.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,$.unpackAlignment);const Ae=X.getParameter(X.UNPACK_ROW_LENGTH),Mn=X.getParameter(X.UNPACK_IMAGE_HEIGHT),$e=X.getParameter(X.UNPACK_SKIP_PIXELS),In=X.getParameter(X.UNPACK_SKIP_ROWS),Ua=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,qe.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,qe.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,le),X.pixelStorei(X.UNPACK_SKIP_ROWS,ue),X.pixelStorei(X.UNPACK_SKIP_IMAGES,se);const We=R.isDataArrayTexture||R.isData3DTexture,un=$.isDataArrayTexture||$.isData3DTexture;if(R.isDepthTexture){const gn=Ot.get(R),wn=Ot.get($),Cn=Ot.get(gn.__renderTarget),ar=Ot.get(wn.__renderTarget);pt.bindFramebuffer(X.READ_FRAMEBUFFER,Cn.__webglFramebuffer),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,ar.__webglFramebuffer);for(let ia=0;ia<Gt;ia++)We&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ot.get(R).__webglTexture,et,se+ia),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ot.get($).__webglTexture,Tt,Ze+ia)),X.blitFramebuffer(le,ue,Bt,Pt,De,Ue,Bt,Pt,X.DEPTH_BUFFER_BIT,X.NEAREST);pt.bindFramebuffer(X.READ_FRAMEBUFFER,null),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(et!==0||R.isRenderTargetTexture||Ot.has(R)){const gn=Ot.get(R),wn=Ot.get($);pt.bindFramebuffer(X.READ_FRAMEBUFFER,Vu),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Ol);for(let Cn=0;Cn<Gt;Cn++)We?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,gn.__webglTexture,et,se+Cn):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,gn.__webglTexture,et),un?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,wn.__webglTexture,Tt,Ze+Cn):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,wn.__webglTexture,Tt),et!==0?X.blitFramebuffer(le,ue,Bt,Pt,De,Ue,Bt,Pt,X.COLOR_BUFFER_BIT,X.NEAREST):un?X.copyTexSubImage3D(nn,Tt,De,Ue,Ze+Cn,le,ue,Bt,Pt):X.copyTexSubImage2D(nn,Tt,De,Ue,le,ue,Bt,Pt);pt.bindFramebuffer(X.READ_FRAMEBUFFER,null),pt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else un?R.isDataTexture||R.isData3DTexture?X.texSubImage3D(nn,Tt,De,Ue,Ze,Bt,Pt,Gt,Ee,ee,qe.data):$.isCompressedArrayTexture?X.compressedTexSubImage3D(nn,Tt,De,Ue,Ze,Bt,Pt,Gt,Ee,qe.data):X.texSubImage3D(nn,Tt,De,Ue,Ze,Bt,Pt,Gt,Ee,ee,qe):R.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Tt,De,Ue,Bt,Pt,Ee,ee,qe.data):R.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Tt,De,Ue,qe.width,qe.height,Ee,qe.data):X.texSubImage2D(X.TEXTURE_2D,Tt,De,Ue,Bt,Pt,Ee,ee,qe);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ae),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Mn),X.pixelStorei(X.UNPACK_SKIP_PIXELS,$e),X.pixelStorei(X.UNPACK_SKIP_ROWS,In),X.pixelStorei(X.UNPACK_SKIP_IMAGES,Ua),Tt===0&&$.generateMipmaps&&X.generateMipmap(nn),pt.unbindTexture()},this.copyTextureToTexture3D=function(R,$,ct=null,ut=null,et=0){return R.isTexture!==!0&&(ao("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,ut=arguments[1]||null,R=arguments[2],$=arguments[3],et=arguments[4]||0),ao('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,$,ct,ut,et)},this.initRenderTarget=function(R){Ot.get(R).__webglFramebuffer===void 0&&O.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?O.setTextureCube(R,0):R.isData3DTexture?O.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?O.setTexture2DArray(R,0):O.setTexture2D(R,0),pt.unbindTexture()},this.resetState=function(){z=0,P=0,F=null,pt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ca}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const kw=[{id:"bot-atlas",name:"Atlas",role:"Chief Operations Lead",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#3b82f6",deskPosition:[-2.8,0,-5.8],currentTask:"Monitoring multi-agent pipeline health"},{id:"bot-nova",name:"Nova",role:"Systems Architect",department:"Engineering Wing",roomId:"dept-engineering",defaultStatus:"active",color:"#10b981",deskPosition:[10.4,0,-7.2],currentTask:"Running automated TypeScript & build checks"},{id:"bot-sage",name:"Sage",role:"Knowledge & Research Analyst",department:"Research & Ops Wing",roomId:"dept-research",defaultStatus:"idle",color:"#8b5cf6",deskPosition:[10.4,0,4.8],currentTask:"Standing by for research briefs"},{id:"bot-spark",name:"Spark",role:"Automation Runner",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#f59e0b",deskPosition:[2.8,0,-5.8],currentTask:"Dispatching scheduled background jobs"}],Al={roster:kw},Dx={active:"#34d399",idle:"#fbbf24",paused:"#f97316",offline:"#64748b"};function Xw(){const i=document.createElement("canvas");i.width=1024,i.height=512;const s=i.getContext("2d"),l=new Tl(i);l.colorSpace=Pn;const u=document.createElement("canvas");u.width=1024,u.height=512;const h=u.getContext("2d"),d=new Tl(u);d.colorSpace=Pn;const p=(g,m,x)=>{g.fillStyle="#070d18",g.fillRect(0,0,1024,512),g.strokeStyle=x,g.lineWidth=6,g.strokeRect(12,12,1e3,488),g.fillStyle=x,g.font="bold 36px system-ui, sans-serif",g.fillText(m,36,62),g.strokeStyle="rgba(148, 163, 184, 0.28)",g.lineWidth=2,g.beginPath(),g.moveTo(32,84),g.lineTo(992,84),g.stroke()};return{leftTex:l,rightTex:d,update:(g,m)=>{const x=Al.roster,S=g.filter(E=>E.status==="active").length;p(s,`LIVE FLEET STATUS   •   ${S} / ${x.length} ACTIVE`,"#38bdf8"),x.forEach((E,w)=>{const M=g.find(C=>C.id===E.id),y=(M==null?void 0:M.status)??E.defaultStatus,U=(M==null?void 0:M.currentTask)??E.currentTask,L=128+w*92;s.fillStyle="rgba(30, 41, 59, 0.65)",s.fillRect(32,L-32,960,76),s.fillStyle=Dx[y]||"#94a3b8",s.beginPath(),s.arc(62,L+6,11,0,Math.PI*2),s.fill(),s.fillStyle="#f8fafc",s.font="bold 28px system-ui, sans-serif",s.fillText(E.name,90,L+2),s.fillStyle="#94a3b8",s.font="20px system-ui, sans-serif",s.fillText(`${E.role} • ${E.department}`,90,L+30),s.fillStyle=Dx[y]||"#94a3b8",s.font="bold 22px ui-monospace, monospace",s.fillText(y.toUpperCase(),380,L+4),s.fillStyle="#e2e8f0",s.font="22px ui-monospace, monospace",s.fillText(U,515,L+6,464)}),l.needsUpdate=!0,p(h,"COMMAND OPS FEED   •   LIVE TELEMETRY","#60a5fa"),m.length?m.slice(0,4).forEach((E,w)=>{const M=x.find(C=>C.id===E.botId),y=M?M.name:E.botId,U=new Date(E.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),L=128+w*92;h.fillStyle="rgba(30, 41, 59, 0.55)",h.fillRect(32,L-32,960,76),h.fillStyle="#38bdf8",h.font="bold 24px ui-monospace, monospace",h.fillText(U,52,L+4),h.fillStyle="#f8fafc",h.font="bold 26px system-ui, sans-serif",h.fillText(`${y}  →  ${E.action.toUpperCase()}`,185,L+4),E.note&&(h.fillStyle="#cbd5e1",h.font="20px ui-monospace, monospace",h.fillText(E.note,185,L+32,794))}):(h.fillStyle="#94a3b8",h.font="26px ui-monospace, monospace",h.fillText("No recent dispatches yet.",40,150),h.fillText("Click any bot or open Ops Roster to",40,200),h.fillText("ping, pause, resume, or assign a task.",40,244)),d.needsUpdate=!0},dispose:()=>{l.dispose(),d.dispose()}}}const qw={position:[0,0,9.2],yaw:0},Ww=[{id:"lobby",name:"Front Lobby",wing:"Central",description:"Glass reception, welcome desk, and courtyard view.",center:[0,0,7.5],bounds:{minX:-5.5,maxX:5.5,minZ:4,maxZ:11.5},accentColor:"#38bdf8",decorSlots:["reception-desk","planter-east","planter-west","seasonal-tree"]},{id:"command-center",name:"Command Center",wing:"North Core",description:"Live operations floor with wall monitors ready for Phase 2 telemetry.",center:[0,0,-5.5],bounds:{minX:-6.5,maxX:6.5,minZ:-11.5,maxZ:-1},accentColor:"#60a5fa",decorSlots:["monitor-wall-main","ops-console-left","ops-console-right"]},{id:"owner-office",name:"Owner's Executive Office",wing:"West Wing",description:"Private corner suite with executive desk, credenza, and courtyard windows.",center:[-10.5,0,-5.5],bounds:{minX:-15.5,maxX:-7,minZ:-11.5,maxZ:.5},accentColor:"#f59e0b",decorSlots:["exec-desk","bookshelf-north","lounge-chair"]},{id:"dept-engineering",name:"Engineering Wing",wing:"East Wing North",description:"Dual-workstation pod for build, QA, and deployment bots.",center:[11,0,-6.5],bounds:{minX:7,maxX:15.5,minZ:-11.5,maxZ:-1.5},accentColor:"#34d399",decorSlots:["pod-desk-1","pod-desk-2","whiteboard-east"]},{id:"dept-research",name:"Research & Ops Wing",wing:"East Wing South",description:"Analysis & knowledge workstations overlooking the south lawn.",center:[11,0,5.5],bounds:{minX:7,maxX:15.5,minZ:1,maxZ:11.5},accentColor:"#a78bfa",decorSlots:["pod-desk-3","pod-desk-4","plant-corner"]},{id:"break-room",name:"Break Room & Lounge",wing:"West Wing South",description:"Warm wood cafe counter, espresso bar, sofa lounge, and Phase 4 hangout spot.",center:[-10.5,0,6.2],bounds:{minX:-15.5,maxX:-7,minZ:1.5,maxZ:11.5},accentColor:"#fb7185",decorSlots:["espresso-counter","cafe-table","lounge-sofa","coffee-table"]},{id:"mezzanine",name:"2nd-Floor Mezzanine",wing:"Warehouse Overlook",description:"Elevated steel overlook above the East Warehouse expansion bay.",center:[22,4.2,-6.5],bounds:{minX:16.5,maxX:27.5,minZ:-11.5,maxZ:-2},accentColor:"#f59e0b",decorSlots:["safety-railing","overlook-bench"]}],Du={spawn:qw,rooms:Ww},zu=Du.rooms;function qp(o){return zu.find(e=>e.id===o)}function ep(o,e){return zu.find(i=>o>=i.bounds.minX&&o<=i.bounds.maxX&&e>=i.bounds.minZ&&e<=i.bounds.maxZ)}function Nx(o,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.fillStyle=o,s.fillRect(0,0,256,256),s.strokeStyle=e,s.globalAlpha=.24;for(let u=0;u<42;u++){s.lineWidth=1+u%3,s.beginPath();const h=u/42*256;s.moveTo(0,h),s.bezierCurveTo(85,h+Math.sin(u)*6,170,h-Math.cos(u)*6,256,h),s.stroke()}const l=new Tl(i);return l.wrapS=tr,l.wrapT=tr,l.colorSpace=Pn,l}function Yw(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#e7e2d8",e.fillRect(0,0,256,256),e.strokeStyle="#d1cabd",e.lineWidth=3,e.strokeRect(0,0,128,128),e.strokeRect(128,0,128,128),e.strokeRect(0,128,128,128),e.strokeRect(128,128,128,128);const i=new Tl(o);return i.wrapS=tr,i.wrapT=tr,i.repeat.set(12,10),i.colorSpace=Pn,i}function jw(o){const e=Nx("#6b442a","#3d2210"),i=Nx("#b88b5a","#8c6239"),s=Yw(),l=new je({map:e,roughness:.48,metalness:.05}),u=new je({map:i,roughness:.56,metalness:.04}),h=new je({color:"#94a3b8",roughness:o?.45:.26,metalness:.82}),d=new je({color:"#f2eee6",roughness:.92,metalness:.01}),p=new je({color:"#d8d2c7",roughness:.9,metalness:.01}),v=new je({color:"#64748b",roughness:.9,metalness:.05}),g=new je({map:s,roughness:o?.72:.42,metalness:.05}),m=new je({color:"#475569",roughness:.94,metalness:0}),x=new je({color:"#1e293b",roughness:.92,metalness:.02}),S=new je({color:"#9a4a24",roughness:.92,metalness:0}),E=new je({color:"#d97706",roughness:.88,metalness:0}),w=new jE({color:"#e0f2fe",transparent:!0,opacity:.22,roughness:.06,metalness:.1}),M=new je({color:"#1e293b",roughness:.42,metalness:.55}),y=new je({color:"#334155",roughness:.5,metalness:.7}),U=new je({color:"#d4a359",roughness:.3,metalness:.8});return{walnutWood:l,oakWood:u,brushedMetal:h,drywall:d,drywallAccent:p,warehouseConcrete:v,floorTile:g,carpetLobby:m,carpetOps:x,fabricSofa:S,pillowAccent:E,windowGlass:w,darkFrame:M,steelBeam:y,brassAccent:U,dispose:()=>{e.dispose(),i.dispose(),s.dispose(),l.dispose(),u.dispose(),h.dispose(),d.dispose(),p.dispose(),v.dispose(),g.dispose(),m.dispose(),x.dispose(),S.dispose(),E.dispose(),w.dispose(),M.dispose(),y.dispose(),U.dispose()}}}const Zw={material:"walnut-wood",position:[-11.5,0,-6.2]},Kw={guestChairColor:"#9a3412"},Qw={rugColor:"#7c2d12",rugSize:[4.2,3]},ds={desk:Zw,seating:Kw,decor:Qw},Jw={displayName:"Dad Bot",primaryColor:"#2563eb",accentColor:"#f59e0b",visorColor:"#38bdf8"},$w=[{id:"family-slot-1",displayName:"Co-Pilot Bot",role:"Family Guest Slot",enabled:!1,primaryColor:"#ec4899",homeRoomId:"break-room"},{id:"family-slot-2",displayName:"Junior Builder Bot",role:"Family Guest Slot",enabled:!1,primaryColor:"#22c55e",homeRoomId:"lobby"}],Nu={ownerAvatar:Jw,familyBots:$w};function tC(o){const e=document.createElement("canvas");e.width=256,e.height=192;const i=e.getContext("2d");i.fillStyle=o[0],i.fillRect(0,0,256,192),i.fillStyle=o[1],i.beginPath(),i.arc(88,92,54,0,Math.PI*2),i.fill(),i.fillStyle=o[2],i.fillRect(130,42,84,112),i.fillStyle=o[3],i.beginPath(),i.moveTo(28,168),i.lineTo(148,86),i.lineTo(228,168),i.closePath(),i.fill();const s=new Tl(e);return s.colorSpace=Pn,s}function Zt(o,e,i,s,l,u,h,d,p=!0,v=!0){const g=new Ie(new ir(e,i,s),d);return g.position.set(l,u,h),g.castShadow=p,g.receiveShadow=v,o.add(g),g}function xl(o,e,i,s,l,u,h=1){const d=new Ie(new Aa(.22*h,.16*h,.36*h,12),l);d.position.set(e,i+.18*h,s),d.castShadow=!0,o.add(d);const p=new Ie(new Iu(.32*h,1),u);p.position.set(e,i+.56*h,s),p.castShadow=!0,o.add(p)}function np(o,e,i,s){const l=new Zi;l.name=o;const u=new je({color:e,roughness:.35,metalness:.25}),h=new je({color:"#e2e8f0",roughness:.3,metalness:.2}),d=new je({color:i,emissive:i,emissiveIntensity:.7,roughness:.2}),p=new je({color:s,roughness:.4,metalness:.5}),v=new Ie(new lm(.28,.52,8,16),u);v.position.y=.78,v.castShadow=!0,l.add(v);const g=new Ie(new $s(.24,16,16),h);g.position.y=1.44,g.castShadow=!0,l.add(g);const m=new Ie(new ir(.32,.11,.12),d);m.position.set(0,1.45,-.18),l.add(m);const x=new Ie(new Aa(.015,.015,.18,8),p);x.position.set(0,1.73,0),l.add(x);const S=new Ie(new $s(.04,8,8),d);return S.position.set(0,1.83,0),l.add(S),l.userData.bodyMat=u,l.userData.visorMat=d,l}function yl(o,e,i){o.userData.interactable=e,i.push(o)}function eC(o,e){const i=new Zi,s=jw(o),l=[],u=[],h=new Map,d=[],p=[],v=[],g=8.5,m=4.2,x=.28,S=(At,zt,Ft,pt,ie,Ot,O=s.drywall)=>{const T=Zt(i,At,zt,Ft,pt,ie,Ot,O);return Zt(i,At+.02,.12,Ft+.02,pt,.06,Ot,s.darkFrame,!1,!0),l.push({minX:pt-At/2,maxX:pt+At/2,minZ:Ot-Ft/2,maxZ:Ot+Ft/2}),T},E=new je({color:e.courtyardGround,roughness:.95}),w=new Ie(new cm(56,48),E);w.rotation.x=-Math.PI/2,w.position.y=-.02,w.receiveShadow=!0,i.add(w),Zt(i,4.4,.04,14,0,0,18.5,s.floorTile,!1,!0),Zt(i,32,.14,24,0,-.06,0,s.floorTile,!1,!0),Zt(i,12,.14,24,22,-.06,0,s.warehouseConcrete,!1,!0);const M=new je({color:"#eab308",roughness:.7});v.push(M),Zt(i,.16,.015,22,16.4,.015,0,M,!1,!0),Zt(i,1.4,.9,1.4,24.5,.45,-7.5,s.oakWood),Zt(i,1.4,.9,1.4,24.5,.45,-5.6,s.walnutWood),Zt(i,1.2,.75,1.2,24.5,1.28,-6.5,s.oakWood),Zt(i,12.6,.02,10.2,0,.02,-6.2,s.carpetOps,!1,!0),Zt(i,6.2,.02,4.4,0,.02,7.6,s.carpetLobby,!1,!0);const y=new je({color:ds.decor.rugColor,roughness:.95});v.push(y),Zt(i,ds.decor.rugSize[0],.025,ds.decor.rugSize[1],-11.2,.02,-5.8,y,!1,!0);const U=new je({color:"#78350f",roughness:.95});v.push(U),Zt(i,4.2,.022,3.2,-10.5,.02,5.5,U,!1,!0),S(32,g,x,0,g/2,-12,s.drywall),S(12,g,x,22,g/2,-12,s.warehouseConcrete),S(10,g,x,-11,g/2,12,s.drywall),S(10,g,x,11,g/2,12,s.drywall),S(12,g,x,22,g/2,12,s.warehouseConcrete),Zt(i,4,2.8,.08,-4,1.5,12,s.windowGlass,!1,!1),Zt(i,4,2.8,.08,4,1.5,12,s.windowGlass,!1,!1),Zt(i,12,5.3,x,0,5.85,12,s.darkFrame),l.push({minX:-6,maxX:-2,minZ:11.85,maxZ:12.15}),l.push({minX:2,maxX:6,minZ:11.85,maxZ:12.15}),S(x,g,6,-16,g/2,-9,s.drywall),S(x,g,6,-16,g/2,9,s.drywall),Zt(i,x,1,12,-16,.5,0,s.drywall),Zt(i,x,4.9,12,-16,6.05,0,s.drywall),Zt(i,.08,2.6,12,-16,2.3,0,s.windowGlass,!1,!1),l.push({minX:-16.2,maxX:-15.8,minZ:-6,maxZ:6}),S(x,g,24,28,g/2,0,s.warehouseConcrete),Zt(i,.12,4.4,6,27.82,2.2,0,s.brushedMetal,!1,!0),[[-15.6,-11.6],[0,-11.6],[16,-11.6],[27.6,-11.6],[-15.6,0],[16,0],[27.6,0],[-15.6,11.6],[0,11.6],[16,11.6],[27.6,11.6]].forEach(([At,zt])=>{Zt(i,.36,g,.36,At,g/2,zt,s.steelBeam)}),S(.24,m,6.8,-6.8,m/2,-8.5),S(.24,m,7.6,-6.8,m/2,.8),S(.24,m,4.6,-6.8,m/2,9.6),Zt(i,.24,1.2,2.2,-6.8,3.6,-4,s.drywall),Zt(i,.24,1.2,2.2,-6.8,3.6,6,s.drywall),S(.24,m,6.8,6.8,m/2,-8.5),S(.24,m,7.2,6.8,m/2,.7),S(.24,m,5.1,6.8,m/2,9.4),Zt(i,.24,1.2,2.2,6.8,3.6,-4,s.drywall),Zt(i,.24,1.2,2.2,6.8,3.6,5.5,s.drywall),S(.26,m,9.5,16,m/2,-7.25),S(.26,m,9.5,16,m/2,7.25),Zt(i,.26,1.1,5,16,3.65,0,s.drywall),S(8.8,m,.24,11.4,m/2,.8),S(8.8,m,.24,-11.4,m/2,1),S(4.3,m,.24,-4.55,m/2,-.8),S(4.3,m,.24,4.55,m/2,-.8),Zt(i,4.8,1,.24,0,3.7,-.8,s.drywall);const C=new Zi;Zt(C,44.4,.28,24.4,6,g+.14,0,s.darkFrame,!1,!0);for(let At=-12;At<=24;At+=9)Zt(C,.28,.45,23.6,At,g-.3,0,s.steelBeam,!1,!1);i.add(C),Zt(i,3.8,1.05,.9,0,.525,4.2,s.walnutWood),Zt(i,3.9,.08,1,0,1.08,4.2,s.brushedMetal);for(let At=-1.6;At<=1.6;At+=.32)Zt(i,.1,2.9,.06,At,1.6,-.65,s.walnutWood,!1,!0);Zt(i,1,.72,.95,4.4,.36,7.6,s.fabricSofa),Zt(i,.45,.32,.2,4.4,.78,7.9,s.pillowAccent);const G=Xw(),z=Zt(i,11.2,3.2,.22,0,3.2,-11.65,s.darkFrame),P=new Ie(new Js(5.2,2.65),new so({map:G.leftTex}));P.position.set(-2.72,3.2,-11.52),i.add(P);const F=new Ie(new Js(5.2,2.65),new so({map:G.rightTex}));F.position.set(2.72,3.2,-11.52),i.add(F),yl(z,{id:"monitor-wall-main",kind:"monitor-wall",label:"Command Center Monitor Wall",subtitle:"Live bot fleet status & operations feed",roomId:"command-center"},u);const D=(At,zt,Ft=1)=>{Zt(i,2,.08,.95,At,.76,zt,s.oakWood),Zt(i,.08,.74,.8,At-.88,.37,zt,s.darkFrame),Zt(i,.08,.74,.8,At+.88,.37,zt,s.darkFrame),Zt(i,.9,.52,.05,At,1.12,zt-.25*Ft,s.darkFrame)};D(-2.8,-6.5,1),D(2.8,-6.5,1),D(10.4,-7.9,1),D(12.8,-7.9,1),D(10.4,4.1,1),D(12.8,4.1,1),Zt(i,.06,1.5,3,15.82,2.1,-6.5,s.darkFrame),Zt(i,.08,1.38,2.86,15.8,2.1,-6.5,s.drywall);const[A,,H]=ds.desk.position,Z=Zt(i,2.8,.82,1.2,A,.41,H,s.walnutWood);Zt(i,1,.55,.06,A-.55,1.15,H-.35,s.darkFrame),Zt(i,1,.55,.06,A+.55,1.15,H-.35,s.darkFrame);const tt=new je({color:ds.seating.guestChairColor,roughness:.9});v.push(tt),Zt(i,.7,.6,.7,A-.7,.3,H+1.45,tt),Zt(i,.7,.6,.7,A+.7,.3,H+1.45,tt),Zt(i,2.4,2.2,.45,-14.8,1.1,-9.2,s.walnutWood);const st=new Ie(new $s(.18,14,14),s.brassAccent);st.position.set(-14.6,2.38,-9.2),i.add(st),Zt(i,2.6,.08,.36,-11.4,2.25,-11.68,s.oakWood),Zt(i,.3,.32,.22,-12.1,2.45,-11.68,s.fabricSofa),Zt(i,.22,.36,.22,-11.78,2.47,-11.68,s.brassAccent);const ot=new Ie(new Aa(.03,.03,1.7,10),s.brassAccent);ot.position.set(-14.8,.85,-1.8),i.add(ot);const V=new Ie(new Aa(.22,.3,.32,16),s.drywall);V.position.set(-14.8,1.75,-1.8),i.add(V),yl(Z,{id:"exec-desk",kind:"exec-desk",label:"Owner's Executive Desk",subtitle:"Customizable executive layout via src/config/ownerOffice.json",roomId:"owner-office"},u);const B=Zt(i,3.8,1,.95,-13.4,.5,9.6,s.oakWood);Zt(i,.78,.55,.55,-14.2,1.28,9.6,s.brushedMetal),Zt(i,.14,.16,.14,-12.6,1.08,9.5,s.drywall),Zt(i,.14,.16,.14,-12.3,1.08,9.65,s.pillowAccent),Zt(i,2.8,.75,1.05,-10.5,.375,4.4,s.fabricSofa),Zt(i,.45,.35,.2,-11.4,.78,4.75,s.pillowAccent),Zt(i,.45,.35,.2,-9.6,.78,4.75,s.drywallAccent),Zt(i,1.5,.42,.85,-10.5,.21,6.2,s.walnutWood);const q=new Ie(new Aa(.78,.78,.06,20),s.oakWood);q.position.set(-8.6,.76,9.2),q.castShadow=!0,i.add(q);const dt=new Ie(new Aa(.08,.28,.74,12),s.darkFrame);dt.position.set(-8.6,.37,9.2),i.add(dt),yl(B,{id:"espresso-counter",kind:"breakroom-espresso",label:"Break Room Espresso Bar",subtitle:"Phase 4 interactive lounge & mini-games hub",roomId:"break-room"},u),Zt(i,11,.22,9.5,22,4.09,-6.75,s.steelBeam,!0,!0),Zt(i,.26,4.1,.26,16.7,2.05,-2.2,s.steelBeam),Zt(i,.26,4.1,.26,27.3,2.05,-2.2,s.steelBeam),Zt(i,.08,1.05,9.5,16.56,4.72,-6.75,s.brushedMetal,!1,!1),Zt(i,7.8,1.05,.08,23.6,4.72,-2.06,s.brushedMetal,!1,!1),Zt(i,.9,1.05,.08,17,4.72,-2.06,s.brushedMetal,!1,!1),Zt(i,2.4,.48,.7,22.5,4.44,-4,s.oakWood);const _t=14;for(let At=0;At<_t;At++){const zt=(At+1)/_t,Ft=zt*4.2,pt=6-zt*8;Zt(i,2.1,.14,.62,18.5,Ft-.07,pt,s.steelBeam,!0,!0)}Zt(i,.08,.18,9.1,17.45,2.2,2,s.brushedMetal,!1,!1).rotation.x=.48,Zt(i,.08,.18,9.1,19.55,2.2,2,s.brushedMetal,!1,!1).rotation.x=.48;const Ct=(At,zt,Ft,pt,ie,Ot=1.6,O=1.15)=>{const T=tC(ie);p.push(T);const nt=new Zi;nt.position.set(At,zt,Ft),nt.rotation.y=pt,Zt(nt,Ot+.12,O+.12,.05,0,0,0,s.walnutWood,!1,!0);const mt=new Ie(new Js(Ot,O),new so({map:T}));mt.position.z=.032,nt.add(mt),i.add(nt)};Ct(-4.5,2.25,-.64,0,["#f5efe6","#d97706","#1e3a8a","#34d399"]),Ct(4.5,2.25,-.64,0,["#f1f5f9","#e11d48","#0f172a","#f59e0b"]),Ct(-11.4,2.2,.84,Math.PI,["#fef3c7","#b45309","#1e293b","#059669"],1.8,1.2),Ct(-10.5,2.3,1.16,0,["#ffedd5","#ea580c","#7c2d12","#fbbf24"],2,1.3),Ct(-15.82,2.3,6.2,Math.PI/2,["#e0f2fe","#0284c7","#1e293b","#f59e0b"],1.8,1.2);const Kt=new je({color:e.foliagePrimary,roughness:.82}),he=new je({color:e.foliageSecondary,roughness:.82}),N=new je({color:e.interiorAccent,roughness:.5});[[-10,17,!1],[10,17,!0],[-21,-4,!1],[33,-4,!0],[0,-19,!1]].forEach(([At,zt,Ft])=>{const pt=new Ie(new Aa(.24,.35,2.2,10),s.walnutWood);pt.position.set(At,1.1,zt),pt.castShadow=!0,i.add(pt);const ie=new Ie(new Iu(1.55,1),Ft?he:Kt);ie.position.set(At,3,zt),ie.castShadow=!0,i.add(ie)}),xl(i,-4.6,0,9.8,s.walnutWood,Kt,1.2),xl(i,4.6,0,9.8,s.walnutWood,Kt,1.1),xl(i,-14.8,0,-10.8,s.oakWood,Kt,1.15),xl(i,-7.8,0,2.4,s.oakWood,Kt,1.1),xl(i,14.6,0,10.4,s.walnutWood,Kt,1.15),Zt(i,.9,.55,.9,-2.6,.275,4.2,s.walnutWood);const xt=new Ie(new $s(.45,12,12),N);xt.position.set(-2.6,.78,4.2),i.add(xt);const ft=new Zi,Nt=["#ef4444","#22c55e","#facc15","#38bdf8"];for(let At=-7;At<=12;At++){const zt=Nt[Math.abs(At)%Nt.length],Ft=new Ie(new $s(.09,8,8),new so({color:zt}));Ft.position.set(At*1.8,g-.25,12.22),ft.add(Ft)}ft.visible=e.holidayLights,i.add(ft),[[0,3.6,7.5],[0,4.2,-5.5],[-11,3.6,-5.5],[11,3.6,-6.5],[11,3.6,5.5],[-11,3.6,6.2],[22,7.2,0]].forEach(([At,zt,Ft])=>{const pt=new $E("#fff7ed",.7,22,1.35);pt.position.set(At,zt,Ft),i.add(pt),d.push(pt)}),Al.roster.forEach(At=>{const zt=np(At.name,At.color,"#38bdf8","#94a3b8");zt.position.set(At.deskPosition[0],0,At.deskPosition[2]),i.add(zt),h.set(At.id,zt),yl(zt,{id:At.id,kind:"bot-station",label:At.name,subtitle:`${At.role} • ${At.department}`,roomId:At.roomId},u)});const Vt=Nu.ownerAvatar,wt=np(Vt.displayName,Vt.primaryColor,Vt.visorColor,Vt.accentColor);i.add(wt);const Ut=new Map,xe=new Zi;return i.add(xe),{root:i,materials:s,colliders:l,interactableMeshes:u,botGroups:h,dadBotGroup:wt,courtyardGroundMat:E,foliagePrimaryMat:Kt,foliageSecondaryMat:he,seasonalAccentMat:N,holidayLightGroup:ft,interiorPointLights:d,roofGroup:C,applySeason:At=>{E.color.set(At.courtyardGround),Kt.color.set(At.foliagePrimary),he.color.set(At.foliageSecondary),N.color.set(At.interiorAccent),ft.visible=At.holidayLights},applyOwnerOffice:At=>{Z.material=At.deskMaterial==="oak-wood"?s.oakWood:At.deskMaterial==="matte-slate"?s.darkFrame:s.walnutWood,y.color.set(At.rugColor),tt.color.set(At.guestChairColor)},applyFamilyAvatars:At=>{const zt=wt.userData.bodyMat,Ft=wt.userData.visorMat;zt&&zt.color.set(At.ownerPrimaryColor),Ft&&(Ft.color.set(At.ownerVisorColor),Ft.emissive.set(At.ownerVisorColor)),Ut.forEach(pt=>{xe.remove(pt);const ie=u.indexOf(pt);ie>=0&&u.splice(ie,1)}),Ut.clear(),At.familyBots.forEach((pt,ie)=>{if(!pt.enabled)return;const Ot=qp(pt.homeRoomId),O=Ot?Ot.center[0]+(ie%2===0?-1.4:1.4):-10.5,T=Ot?Ot.center[2]+.8:6.2,nt=Ot?Ot.center[1]:0,mt=np(pt.displayName,pt.primaryColor,"#38bdf8","#f59e0b");mt.position.set(O,nt,T),xe.add(mt),Ut.set(pt.id,mt),yl(mt,{id:pt.id,kind:"family-bot",label:pt.displayName,subtitle:`${pt.role} • Hanging out in ${(Ot==null?void 0:Ot.name)||pt.homeRoomId}`,roomId:pt.homeRoomId},u)})},updateBots:(At,zt)=>{At.forEach((pt,ie)=>{const Ot=h.get(pt.id);if(!Ot)return;const O=pt.status==="active"?2.4:pt.status==="idle"?.9:.2,T=pt.status==="paused"||pt.status==="offline"?.01:.04;Ot.position.y=Math.sin(zt*O+ie*1.3)*T;const nt=Ot.userData.visorMat;if(nt){const mt=pt.status==="active"?"#34d399":pt.status==="idle"?"#fbbf24":pt.status==="paused"?"#f97316":"#64748b";nt.color.set(mt),nt.emissive.set(mt),nt.emissiveIntensity=pt.status==="active"?.85:pt.status==="offline"?.15:.5}});let Ft=0;Ut.forEach(pt=>{const ie=pt.position.y>2.5?4.2:0;pt.position.y=ie+Math.sin(zt*1.4+Ft*1.7)*.035,Ft++})},updateMonitorWall:(At,zt)=>{G.update(At,zt)},dispose:()=>{s.dispose(),G.dispose(),p.forEach(At=>At.dispose()),v.forEach(At=>At.dispose()),E.dispose(),Kt.dispose(),he.dispose(),N.dispose()}}}const nC={spring:{id:"spring",label:"Spring Blossom",courtyardGround:"#4d7c4f",foliagePrimary:"#4ade80",foliageSecondary:"#f9a8d4",interiorAccent:"#34d399",skyHorizon:"#bae6fd",skyZenith:"#38bdf8",ambientTint:"#e0f2fe",holidayLights:!1},summer:{id:"summer",label:"Summer Sun",courtyardGround:"#3f7d3a",foliagePrimary:"#22c55e",foliageSecondary:"#16a34a",interiorAccent:"#38bdf8",skyHorizon:"#93c5fd",skyZenith:"#1d4ed8",ambientTint:"#fef9c3",holidayLights:!1},fall:{id:"fall",label:"Autumn Maple",courtyardGround:"#6b643b",foliagePrimary:"#ea580c",foliageSecondary:"#eab308",interiorAccent:"#f59e0b",skyHorizon:"#fed7aa",skyZenith:"#3b82f6",ambientTint:"#ffedd5",holidayLights:!1},winter:{id:"winter",label:"Winter / Holiday",courtyardGround:"#dce6ef",foliagePrimary:"#166534",foliageSecondary:"#e2e8f0",interiorAccent:"#ef4444",skyHorizon:"#cbd5e1",skyZenith:"#334155",ambientTint:"#e2e8f0",holidayLights:!0}};function iC(o=new Date){const e=o.getMonth()+1;return e===12||e<=2?"winter":e>=3&&e<=5?"spring":e>=6&&e<=8?"summer":"fall"}function Wp(o,e=new Date){const i=o==="auto"?iC(e):o;return nC[i]}function Yp(o=new Date,e){const i=o.getHours()+o.getMinutes()/60,s=i<5.75||i>=19.5,l=i>=5.75&&i<8,u=i>=17&&i<19.5,d=Math.max(0,Math.min(1,(i-5.5)/14))*Math.PI,p=Math.cos(d)*28,v=s?12:Math.max(4,Math.sin(d)*28),g=14;return s?{phaseLabel:"Night",hourDecimal:i,sunPosition:[-14,18,-12],sunColor:"#93c5fd",sunIntensity:.42,ambientIntensity:.45,skyTopColor:"#060c1a",skyBottomColor:"#172554",isNight:!0,interiorLampBoost:1.25}:l?{phaseLabel:"Dawn",hourDecimal:i,sunPosition:[p,v,g],sunColor:"#fdba74",sunIntensity:1.15,ambientIntensity:.62,skyTopColor:"#1e3a8a",skyBottomColor:"#fda4af",isNight:!1,interiorLampBoost:.85}:u?{phaseLabel:"Golden Hour",hourDecimal:i,sunPosition:[p,v,g],sunColor:"#fb923c",sunIntensity:1.25,ambientIntensity:.6,skyTopColor:"#1e293b",skyBottomColor:"#fb7185",isNight:!1,interiorLampBoost:.95}:{phaseLabel:"Daylight",hourDecimal:i,sunPosition:[p,v,g],sunColor:"#fffbeb",sunIntensity:1.65,ambientIntensity:.72,skyTopColor:e.skyZenith,skyBottomColor:e.skyHorizon,isNight:!1,interiorLampBoost:.5}}function aC(o,e,i){return o>=17.3&&o<=19.7&&e>=-2.2&&e<=6.2?Math.max(0,Math.min(4.2,(6-e)/8*4.2)):i>2.2&&o>=16.5&&o<=27.5&&e>=-11.5&&e<=-2?4.2:0}function Ux(o,e,i,s){for(let l=0;l<s.length;l++){const u=s[l];if(o+i>u.minX&&o-i<u.maxX&&e+i>u.minZ&&e-i<u.maxZ)return!0}return!1}const Ey=re.forwardRef(({cameraMode:o,liteMode:e,seasonSetting:i,ownerOffice:s,familyAvatars:l,botStates:u,actionLogs:h,moveStick:d,lookStick:p,onRoomChange:v,onInteract:g,onJumpComplete:m,onLookHoldChange:x},S)=>{const E=re.useRef(null),w=re.useRef(o);w.current=o;const M=re.useRef(u);M.current=u;const y=re.useRef(h);y.current=h;const U=re.useRef(d);U.current=d;const L=re.useRef(p);L.current=p;const C=re.useRef(i);C.current=i;const G=re.useRef(s);G.current=s;const z=re.useRef(l);z.current=l;const P=re.useRef({x:Du.spawn.position[0],y:0,z:Du.spawn.position[2],yaw:Du.spawn.yaw,pitch:-.05}),F=re.useRef(null),D=re.useRef(null),A=re.useRef(null),H=re.useRef(null);return re.useImperativeHandle(S,()=>({jumpToRoom:Z=>{const tt=qp(Z);tt&&(P.current.x=tt.center[0],P.current.y=tt.center[1]||0,P.current.z=tt.center[2],v(tt),m==null||m())}})),re.useEffect(()=>{const Z=F.current,tt=D.current,st=A.current,ot=H.current;if(!Z||!tt||!st||!ot)return;const V=Wp(i),B=Yp(new Date,V);Z.applySeason(V),tt.background=new Me(B.skyBottomColor),tt.fog=new Pu(B.skyBottomColor,.011),st.position.set(B.sunPosition[0],B.sunPosition[1],B.sunPosition[2]),st.color.set(B.sunColor),st.intensity=B.sunIntensity,ot.color.set(V.ambientTint),ot.intensity=B.ambientIntensity,Z.interiorPointLights.forEach(q=>{q.intensity=.65*B.interiorLampBoost})},[i]),re.useEffect(()=>{var Z;(Z=F.current)==null||Z.updateMonitorWall(u,h)},[u,h]),re.useEffect(()=>{var Z;(Z=F.current)==null||Z.applyOwnerOffice(s)},[s]),re.useEffect(()=>{var Z;(Z=F.current)==null||Z.applyFamilyAvatars(l)},[l]),re.useEffect(()=>{var yt;const Z=E.current;if(!Z)return;const tt=new NE;D.current=tt;const st=Wp(C.current),ot=Yp(new Date,st);tt.background=new Me(ot.skyBottomColor),tt.fog=new Pu(ot.skyBottomColor,.011);const V=new hi(62,Z.clientWidth/Math.max(Z.clientHeight,1),.1,140),B=new Vw({antialias:!e,powerPreference:e?"low-power":"high-performance"});B.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:2)),B.setSize(Z.clientWidth,Z.clientHeight),B.shadowMap.enabled=!e,B.shadowMap.type=Fx,B.toneMapping=Gx,B.toneMappingExposure=1.05,Z.innerHTML="",Z.appendChild(B.domElement);const q=new nb(st.ambientTint,ot.ambientIntensity);tt.add(q),H.current=q;const dt=new QE("#ffffff","#334155",.45);tt.add(dt);const _t=new eb(ot.sunColor,ot.sunIntensity);if(_t.position.set(ot.sunPosition[0],ot.sunPosition[1],ot.sunPosition[2]),_t.castShadow=!e,!e){_t.shadow.mapSize.set(1024,1024),_t.shadow.camera.near=2,_t.shadow.camera.far=70;const bt=24;_t.shadow.camera.left=-bt,_t.shadow.camera.right=bt,_t.shadow.camera.top=bt,_t.shadow.camera.bottom=-bt,_t.shadow.bias=-8e-4}tt.add(_t),A.current=_t;const Ct=eC(e,st);F.current=Ct,tt.add(Ct.root),Ct.updateMonitorWall(M.current,y.current),Ct.applyOwnerOffice(G.current),Ct.applyFamilyAvatars(z.current),Ct.interiorPointLights.forEach(bt=>{bt.intensity=.65*ot.interiorLampBoost});const Kt=new Set;let he=!1,N=!1,Q=0,xt=0,ft=0,Nt=0,It=0,Vt=0;const wt=bt=>{document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)||Kt.add(bt.code)},Ut=bt=>Kt.delete(bt.code),xe=new sb,X=new Jt,At=(bt,Rt)=>{const Dt=B.domElement.getBoundingClientRect();X.x=(bt-Dt.left)/Dt.width*2-1,X.y=-((Rt-Dt.top)/Dt.height)*2+1,xe.setFromCamera(X,V);const Lt=xe.intersectObjects(Ct.interactableMeshes,!0);if(Lt.length>0){let Mt=Lt[0].object;for(;Mt&&!Mt.userData.interactable;)Mt=Mt.parent;if(Mt&&Mt.userData.interactable){g(Mt.userData.interactable);return}}if(w.current==="overview"){const Mt=new fs(new Y(0,1,0),0),qt=new Y;if(xe.ray.intersectPlane(Mt,qt)){const $t=ep(qt.x,qt.z);$t&&(P.current.x=$t.center[0],P.current.y=$t.center[1]||0,P.current.z=$t.center[2],v($t),m==null||m())}}},zt=bt=>{const Rt=performance.now(),Dt=Math.hypot(bt.clientX-It,bt.clientY-Vt),Lt=Rt-Nt<=320&&Dt<=34;he=!0,Q=bt.clientX,xt=bt.clientY,ft=0,Lt&&w.current!=="overview"?(N=!0,x==null||x(!0)):(N=!1,x==null||x(!1)),Nt=Rt,It=bt.clientX,Vt=bt.clientY},Ft=bt=>{if(!he||w.current==="overview")return;const Rt=bt.clientX-Q,Dt=bt.clientY-xt;Q=bt.clientX,xt=bt.clientY,ft+=Math.hypot(Rt,Dt);const Lt=N?.0058:.0042;P.current.yaw-=Rt*Lt,P.current.pitch=Math.max(-.65,Math.min(.55,P.current.pitch-Dt*(Lt*.78)))},pt=bt=>{if(!he)return;const Rt=N;he=!1,N=!1,x==null||x(!1),!Rt&&ft<8&&At(bt.clientX,bt.clientY)},ie=()=>{if(!Z)return;const bt=Z.clientWidth,Rt=Math.max(Z.clientHeight,1);V.aspect=bt/Rt,V.updateProjectionMatrix(),B.setSize(bt,Rt)};window.addEventListener("keydown",wt),window.addEventListener("keyup",Ut),window.addEventListener("resize",ie),B.domElement.addEventListener("pointerdown",zt),window.addEventListener("pointermove",Ft),window.addEventListener("pointerup",pt);let Ot=(yt=ep(P.current.x,P.current.z))==null?void 0:yt.id;v(qp(Ot||"lobby"));let O=0;const T=new ab,nt=new Y,mt=new Y,Et=()=>{O=requestAnimationFrame(Et);const bt=Math.min(T.getDelta(),.05),Rt=T.elapsedTime,Dt=w.current,Lt=P.current;if(Dt!=="overview"){const Mt=L.current;(Math.abs(Mt.x)>.05||Math.abs(Mt.y)>.05)&&(Lt.yaw-=Mt.x*2.1*bt,Lt.pitch=Math.max(-.65,Math.min(.55,Lt.pitch-Mt.y*1.4*bt)));let qt=0,$t=0;(Kt.has("KeyW")||Kt.has("ArrowUp"))&&(qt+=1),(Kt.has("KeyS")||Kt.has("ArrowDown"))&&(qt-=1),(Kt.has("KeyD")||Kt.has("ArrowRight"))&&($t+=1),(Kt.has("KeyA")||Kt.has("ArrowLeft"))&&($t-=1);const ae=U.current;(Math.abs(ae.x)>.05||Math.abs(ae.y)>.05)&&($t+=ae.x,qt-=ae.y);const jt=Math.hypot(qt,$t);if(jt>.01){const ge=qt/Math.max(1,jt),de=$t/Math.max(1,jt),Pe=5.4,W=Math.sin(Lt.yaw),kt=Math.cos(Lt.yaw),ht=(-W*ge+kt*de)*Pe*bt,St=(-kt*ge-W*de)*Pe*bt,Xt=Math.max(-24,Math.min(34,Lt.x+ht)),Wt=Math.max(-20,Math.min(22,Lt.z+St));Ux(Xt,Lt.z,.42,Ct.colliders)||(Lt.x=Xt),Ux(Lt.x,Wt,.42,Ct.colliders)||(Lt.z=Wt),Lt.y=aC(Lt.x,Lt.z,Lt.y);const oe=ep(Lt.x,Lt.z);(oe==null?void 0:oe.id)!==Ot&&(Ot=oe==null?void 0:oe.id,v(oe))}}if(Ct.dadBotGroup.visible=Dt!=="first-person",Ct.dadBotGroup.position.set(Lt.x,Lt.y,Lt.z),Ct.dadBotGroup.rotation.y=Lt.yaw,Ct.roofGroup.visible=Dt!=="overview",Ct.updateBots(M.current,Rt),Dt==="first-person"){V.position.set(Lt.x,Lt.y+1.62,Lt.z);const Mt=4;mt.set(Lt.x-Math.sin(Lt.yaw)*Math.cos(Lt.pitch)*Mt,Lt.y+1.62+Math.sin(Lt.pitch)*Mt,Lt.z-Math.cos(Lt.yaw)*Math.cos(Lt.pitch)*Mt),V.lookAt(mt)}else Dt==="third-person"?(nt.set(Lt.x+Math.sin(Lt.yaw)*3.6,Lt.y+2.35-Lt.pitch*1.4,Lt.z+Math.cos(Lt.yaw)*3.6),V.position.lerp(nt,.18),V.lookAt(Lt.x,Lt.y+1.3,Lt.z)):(nt.set(4,33,27),V.position.lerp(nt,.1),V.lookAt(4,0,-1));B.render(tt,V)};return Et(),()=>{cancelAnimationFrame(O),x==null||x(!1),window.removeEventListener("keydown",wt),window.removeEventListener("keyup",Ut),window.removeEventListener("resize",ie),B.domElement.removeEventListener("pointerdown",zt),window.removeEventListener("pointermove",Ft),window.removeEventListener("pointerup",pt),Ct.dispose(),B.dispose()}},[e,g,m,v]),at.jsx("div",{ref:E,className:"fixed inset-0 h-full w-full cursor-grab active:cursor-grabbing","aria-label":"Bot Office v2 3D Virtual Headquarters"})});Ey.displayName="OfficeCanvas";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sC=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),by=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rC={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oC=re.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:h,...d},p)=>re.createElement("svg",{ref:p,...rC,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:by("lucide",l),...d},[...h.map(([v,g])=>re.createElement(v,g)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=(o,e)=>{const i=re.forwardRef(({className:s,...l},u)=>re.createElement(oC,{ref:u,iconNode:e,className:by(`lucide-${sC(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=Vn("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lC=Vn("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cC=Vn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uC=Vn("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fC=Vn("Coffee",[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hC=Vn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dC=Vn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pC=Vn("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mC=Vn("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gC=Vn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vC=Vn("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _C=Vn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xC=Vn("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yC=Vn("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=Vn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SC=Vn("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),MC="AetherWorks HQ",EC={sessionLabel:"Local Demo Workspace"},Ox={companyName:MC,auth:EC},bC=({cameraMode:o,onCameraModeChange:e,currentRoom:i,liteMode:s,onToggleLiteMode:l,seasonSetting:u,onSeasonChange:h,onJumpToRoom:d,selectedInteractable:p,onCloseInteractable:v,botStates:g,actionLogs:m,lookHoldActive:x,ownerOffice:S,onUpdateOwnerOffice:E,familyAvatars:w,onUpdateFamilyAvatars:M,onBotAction:y})=>{const[U,L]=re.useState(!1),[C,G]=re.useState(!1),[z,P]=re.useState(!1),[F,D]=re.useState(""),A=Al.roster,H=g.filter(B=>B.status==="active").length,Z=Wp(u),tt=Yp(new Date,Z),st=(p==null?void 0:p.kind)==="bot-station"?Al.roster.find(B=>B.id===p.id):void 0,ot=st?g.find(B=>B.id===st.id):void 0,V=()=>{e(o==="first-person"?"third-person":"first-person")};return at.jsxs(at.Fragment,{children:[at.jsxs("header",{className:"pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col gap-2 px-3 pt-[calc(10px+env(safe-area-inset-top))] sm:px-5",children:[at.jsxs("div",{className:"flex items-start justify-between gap-2",children:[at.jsxs("div",{className:"pointer-events-auto flex max-w-[62vw] flex-col gap-1 rounded-2xl border border-white/15 bg-slate-900/70 px-3.5 py-2.5 text-slate-100 shadow-xl backdrop-blur-md sm:max-w-sm",children:[at.jsxs("div",{className:"flex items-center gap-2",children:[at.jsx(lC,{className:"h-4 w-4 shrink-0 text-sky-400"}),at.jsx("span",{className:"truncate text-sm font-bold tracking-tight",children:Ox.companyName}),at.jsx("span",{className:"hidden rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-300 sm:inline-block",children:Ox.auth.sessionLabel})]}),!U&&at.jsxs("div",{className:"flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300",children:[at.jsxs("span",{className:"inline-flex items-center gap-1 font-medium text-white",children:[at.jsx(mC,{className:"h-3.5 w-3.5 text-emerald-400"}),i?i.name:"Courtyard"]}),at.jsxs("span",{className:"inline-flex items-center gap-1 text-slate-300/90",children:[at.jsx(xC,{className:"h-3.5 w-3.5 text-amber-300"}),tt.phaseLabel," · ",Z.label]})]})]}),at.jsxs("div",{className:"pointer-events-auto flex flex-wrap items-center justify-end gap-1.5",children:[at.jsx("button",{type:"button",onClick:V,className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",title:"Toggle First-Person / Third-Person",children:o==="first-person"?at.jsxs(at.Fragment,{children:[at.jsx(dC,{className:"h-4 w-4 text-sky-400"}),at.jsx("span",{className:"hidden sm:inline",children:"1st Person"})]}):at.jsxs(at.Fragment,{children:[at.jsx(yC,{className:"h-4 w-4 text-amber-400"}),at.jsx("span",{className:"hidden sm:inline",children:"3rd Person"})]})}),at.jsxs("button",{type:"button",onClick:()=>e(o==="overview"?"third-person":"overview"),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${o==="overview"?"border-sky-400/60 bg-sky-500/85 text-white":"border-white/15 bg-slate-900/75 text-white hover:bg-slate-800/90"}`,title:"Command Overview Mode",children:[at.jsx(pC,{className:"h-4 w-4"}),at.jsx("span",{className:"hidden sm:inline",children:"Overview"})]}),at.jsxs("button",{type:"button",onClick:()=>P(B=>!B),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${z?"border-emerald-400/60 bg-emerald-600/85 text-white":"border-white/15 bg-slate-900/75 text-emerald-200 hover:bg-slate-800/90"}`,title:"Open Live Ops Roster & Activity Feed",children:[at.jsx(Lx,{className:"h-4 w-4 text-emerald-400"}),at.jsxs("span",{children:[H,"/",A.length]})]}),at.jsxs("button",{type:"button",onClick:()=>d("break-room"),className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-400/30 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-rose-200 shadow-lg backdrop-blur-md transition hover:bg-rose-950/60 active:scale-95",title:"Quick-jump to Break Room",children:[at.jsx(fC,{className:"h-4 w-4 text-rose-400"}),at.jsx("span",{className:"hidden md:inline",children:"Break Room"})]}),at.jsxs("button",{type:"button",onClick:l,className:`inline-flex min-h-[42px] items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${s?"border-emerald-400/50 bg-emerald-600/80 text-white":"border-white/15 bg-slate-900/75 text-slate-200 hover:bg-slate-800/90"}`,title:"Toggle Lite Mode for smoother mobile performance",children:[at.jsx(SC,{className:"h-4 w-4"}),at.jsx("span",{className:"hidden lg:inline",children:s?"Lite On":"Lite"})]}),at.jsx("button",{type:"button",onClick:()=>G(!0),"aria-label":"Open Settings",className:"inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-100 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",children:at.jsx(vC,{className:"h-4 w-4"})}),at.jsx("button",{type:"button",onClick:()=>L(B=>!B),"aria-label":U?"Expand HUD":"Collapse HUD",className:"inline-flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-300 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90",children:U?at.jsx(cC,{className:"h-4 w-4"}):at.jsx(uC,{className:"h-4 w-4"})})]})]}),!U&&(o==="overview"||!0)&&at.jsx("div",{className:`pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-1 ${o==="overview"?"flex":"hidden sm:flex"}`,children:zu.map(B=>{const q=(i==null?void 0:i.id)===B.id;return at.jsx("button",{type:"button",onClick:()=>d(B.id),className:`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition active:scale-95 ${q?"border-sky-400/70 bg-sky-500/80 text-white shadow":"border-white/15 bg-slate-900/60 text-slate-200 hover:bg-slate-800/80"}`,children:B.name},B.id)})})]}),x&&at.jsx("div",{className:"pointer-events-none fixed left-1/2 top-24 z-30 -translate-x-1/2 rounded-full border border-sky-400/50 bg-sky-600/85 px-4 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md",children:"Look-Around Active • Drag to steer"}),!U&&at.jsxs("div",{className:"pointer-events-none fixed bottom-4 left-4 z-20 hidden rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 text-xs text-slate-300 backdrop-blur-md md:block",children:[at.jsx("span",{className:"font-semibold text-white",children:"Walk:"})," WASD / Arrows ·"," ",at.jsx("span",{className:"font-semibold text-white",children:"Look:"})," Drag or Double-tap & hold ·"," ",at.jsx("span",{className:"font-semibold text-white",children:"Inspect:"})," Click bot / monitor"]}),p&&at.jsxs("div",{className:"pointer-events-auto fixed inset-x-3 bottom-[calc(18px+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-2xl border border-white/20 bg-slate-900/85 p-4 text-slate-100 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96",children:[at.jsxs("div",{className:"flex items-start justify-between gap-3",children:[at.jsxs("div",{children:[at.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-sky-400",children:p.kind.replace("-"," ")}),at.jsx("h3",{className:"text-base font-bold text-white",children:p.label}),at.jsx("p",{className:"text-xs text-slate-300",children:p.subtitle})]}),at.jsx("button",{type:"button",onClick:v,"aria-label":"Close inspector",className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white",children:at.jsx(ip,{className:"h-4 w-4"})})]}),st&&ot&&at.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[at.jsxs("div",{className:"flex items-center justify-between text-xs",children:[at.jsx("span",{className:"text-slate-300",children:"Live Status (Local Mock)"}),at.jsx("span",{className:`rounded-full px-2.5 py-0.5 font-semibold capitalize ${ot.status==="active"?"bg-emerald-500/20 text-emerald-300":ot.status==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-200"}`,children:ot.status})]}),at.jsx("p",{className:"rounded-lg bg-slate-950/60 px-3 py-2 text-xs text-slate-200",children:ot.currentTask}),at.jsxs("div",{className:"flex gap-2",children:[at.jsx("button",{type:"button",onClick:()=>y(st.id,"ping"),className:"flex-1 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-500",children:"Ping Bot"}),at.jsx("button",{type:"button",onClick:()=>y(st.id,ot.status==="paused"?"resume":"pause"),className:"flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20",children:ot.status==="paused"?"Resume":"Pause"})]}),at.jsxs("form",{className:"flex gap-2",onSubmit:B=>{B.preventDefault();const q=F.trim();q&&(y(st.id,"assign-task",q),D(""))},children:[at.jsx("input",{type:"text",value:F,onChange:B=>D(B.target.value),placeholder:"Assign new task...",className:"min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-950/80 px-2.5 py-2 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none sm:text-xs"}),at.jsxs("button",{type:"submit",className:"inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500",children:[at.jsx(gC,{className:"h-3.5 w-3.5"}),"Assign"]})]})]}),p.kind==="exec-desk"&&at.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[at.jsx("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-amber-300",children:"Customize Executive Office"}),at.jsxs("div",{children:[at.jsx("label",{className:"mb-1 block text-xs text-slate-300",children:"Desk Wood Finish"}),at.jsx("div",{className:"grid grid-cols-3 gap-1.5",children:[["walnut-wood","Walnut"],["oak-wood","Warm Oak"],["matte-slate","Slate"]].map(([B,q])=>at.jsx("button",{type:"button",onClick:()=>E({...S,deskMaterial:B}),className:`rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${S.deskMaterial===B?"border-amber-400 bg-amber-500/25 text-amber-200":"border-white/15 bg-slate-800/70 text-slate-300"}`,children:q},B))})]}),at.jsxs("div",{className:"flex items-center justify-between gap-2",children:[at.jsx("span",{className:"text-xs text-slate-300",children:"Area Rug"}),at.jsx("div",{className:"flex gap-1.5",children:["#7c2d12","#14532d","#1e3a8a","#334155"].map(B=>at.jsx("button",{type:"button","aria-label":`Rug color ${B}`,onClick:()=>E({...S,rugColor:B}),className:`h-7 w-7 rounded-full border-2 ${S.rugColor===B?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:B}},B))})]}),at.jsxs("div",{className:"flex items-center justify-between gap-2",children:[at.jsx("span",{className:"text-xs text-slate-300",children:"Guest Chairs"}),at.jsx("div",{className:"flex gap-1.5",children:["#9a3412","#b45309","#047857","#334155"].map(B=>at.jsx("button",{type:"button","aria-label":`Chair color ${B}`,onClick:()=>E({...S,guestChairColor:B}),className:`h-7 w-7 rounded-full border-2 ${S.guestChairColor===B?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:B}},B))})]})]}),p.kind==="monitor-wall"&&at.jsxs("div",{className:"mt-3 space-y-2 border-t border-white/10 pt-3",children:[at.jsxs("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-400",children:["Recent Operations Feed (",m.length,")"]}),m.length===0?at.jsx("p",{className:"text-xs text-slate-400",children:"No dispatches yet — tap any bot or open Ops Feed."}):at.jsx("div",{className:"max-h-36 space-y-1.5 overflow-y-auto pr-1",children:m.slice(0,6).map(B=>{const q=A.find(dt=>dt.id===B.botId);return at.jsxs("div",{className:"rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-xs",children:[at.jsx("span",{className:"font-semibold text-sky-300",children:(q==null?void 0:q.name)||B.botId})," ",at.jsxs("span",{className:"text-slate-300",children:["→ ",B.action]}),B.note&&at.jsx("p",{className:"truncate text-[11px] text-slate-400",children:B.note})]},B.id)})})]})]}),z&&at.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center",onClick:()=>P(!1),children:at.jsxs("div",{className:"w-full max-w-lg rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:B=>B.stopPropagation(),children:[at.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[at.jsxs("div",{className:"flex items-center gap-2",children:[at.jsx(Lx,{className:"h-5 w-5 text-emerald-400"}),at.jsx("h2",{className:"text-base font-bold",children:"Live Operations Roster"})]}),at.jsx("button",{type:"button",onClick:()=>P(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close Ops Roster",children:at.jsx(ip,{className:"h-5 w-5"})})]}),at.jsx("div",{className:"mt-3 max-h-[62vh] space-y-2.5 overflow-y-auto pr-1",children:A.map(B=>{const q=g.find(Ct=>Ct.id===B.id),dt=(q==null?void 0:q.status)??B.defaultStatus,_t=(q==null?void 0:q.currentTask)??B.currentTask;return at.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-800/60 p-3",children:[at.jsxs("div",{className:"flex items-center justify-between gap-2",children:[at.jsxs("div",{children:[at.jsx("p",{className:"text-sm font-bold text-white",children:B.name}),at.jsxs("p",{className:"text-xs text-slate-400",children:[B.role," · ",B.department]})]}),at.jsx("span",{className:`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${dt==="active"?"bg-emerald-500/20 text-emerald-300":dt==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-300"}`,children:dt})]}),at.jsx("p",{className:"mt-1.5 text-xs text-slate-200",children:_t}),at.jsxs("div",{className:"mt-2.5 flex gap-2",children:[at.jsx("button",{type:"button",onClick:()=>{d(B.roomId),P(!1)},className:"rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20",children:"Go to Desk"}),at.jsx("button",{type:"button",onClick:()=>y(B.id,"ping"),className:"rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-500",children:"Ping"}),at.jsx("button",{type:"button",onClick:()=>y(B.id,dt==="paused"?"resume":"pause"),className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15",children:dt==="paused"?"Resume":"Pause"})]})]},B.id)})})]})}),C&&at.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center",onClick:()=>G(!1),children:at.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:B=>B.stopPropagation(),children:[at.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[at.jsxs("div",{className:"flex items-center gap-2",children:[at.jsx(_C,{className:"h-5 w-5 text-sky-400"}),at.jsx("h2",{className:"text-base font-bold",children:"HQ Settings & Theme"})]}),at.jsx("button",{type:"button",onClick:()=>G(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close settings",children:at.jsx(ip,{className:"h-5 w-5"})})]}),at.jsxs("div",{className:"mt-4 max-h-[70vh] space-y-4 overflow-y-auto pr-1",children:[at.jsxs("div",{children:[at.jsx("label",{className:"mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400",children:"Seasonal Theme Override"}),at.jsxs("select",{value:u,onChange:B=>h(B.target.value),className:"w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2.5 text-base text-white outline-none focus:border-sky-400",children:[at.jsx("option",{value:"auto",children:"Auto (Calendar Season)"}),at.jsx("option",{value:"spring",children:"Spring Blossom"}),at.jsx("option",{value:"summer",children:"Summer Sun"}),at.jsx("option",{value:"fall",children:"Autumn Maple"}),at.jsx("option",{value:"winter",children:"Winter / Holiday"})]})]}),at.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-800/60 p-3.5 space-y-3",children:[at.jsx("p",{className:"text-xs font-semibold uppercase tracking-wider text-sky-400",children:"Dad Bot & Family Avatars (Phase 3)"}),at.jsxs("div",{className:"flex items-center justify-between gap-2",children:[at.jsx("span",{className:"text-xs text-slate-200",children:"Dad Bot Armor Color"}),at.jsx("div",{className:"flex gap-1.5",children:["#2563eb","#059669","#d97706","#7c3aed","#e11d48"].map(B=>at.jsx("button",{type:"button","aria-label":`Dad Bot color ${B}`,onClick:()=>M({...w,ownerPrimaryColor:B}),className:`h-7 w-7 rounded-full border-2 ${w.ownerPrimaryColor===B?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:B}},B))})]}),w.familyBots.map((B,q)=>at.jsxs("div",{className:"rounded-lg border border-white/10 bg-slate-900/70 p-2.5 space-y-2",children:[at.jsxs("div",{className:"flex items-center justify-between gap-2",children:[at.jsx("input",{type:"text",value:B.displayName,onChange:dt=>{const _t=[...w.familyBots];_t[q]={...B,displayName:dt.target.value},M({...w,familyBots:_t})},className:"min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-800 px-2.5 py-1 text-base text-white sm:text-xs"}),at.jsx("button",{type:"button",onClick:()=>{const dt=[...w.familyBots];dt[q]={...B,enabled:!B.enabled},M({...w,familyBots:dt})},className:`rounded-full px-3 py-1 text-xs font-bold ${B.enabled?"bg-emerald-500 text-slate-950":"bg-slate-700 text-slate-300"}`,children:B.enabled?"Active":"Off"})]}),at.jsxs("div",{className:"flex items-center justify-between gap-2",children:[at.jsx("select",{value:B.homeRoomId,onChange:dt=>{const _t=[...w.familyBots];_t[q]={...B,homeRoomId:dt.target.value},M({...w,familyBots:_t})},className:"flex-1 rounded-lg border border-white/15 bg-slate-800 px-2 py-1 text-base text-slate-200 sm:text-xs",children:zu.map(dt=>at.jsx("option",{value:dt.id,children:dt.name},dt.id))}),at.jsx("div",{className:"flex gap-1",children:["#ec4899","#22c55e","#38bdf8","#f59e0b"].map(dt=>at.jsx("button",{type:"button",onClick:()=>{const _t=[...w.familyBots];_t[q]={...B,primaryColor:dt},M({...w,familyBots:_t})},className:`h-6 w-6 rounded-full border ${B.primaryColor===dt?"border-white scale-110":"border-white/25"}`,style:{backgroundColor:dt}},dt))})]})]},B.id))]}),at.jsxs("div",{className:"flex items-center justify-between rounded-xl border border-white/10 bg-slate-800/60 px-3.5 py-3",children:[at.jsxs("div",{children:[at.jsx("p",{className:"text-sm font-semibold text-white",children:"Lite Mode (Mobile Boost)"}),at.jsx("p",{className:"text-xs text-slate-400",children:"Reduces shadow & reflection cost for smooth frame rates."})]}),at.jsx("button",{type:"button",onClick:l,className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${s?"bg-emerald-500 text-slate-950":"bg-slate-700 text-slate-200 hover:bg-slate-600"}`,children:s?"ON":"OFF"})]}),at.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-300",children:[at.jsxs("div",{className:"mb-1 flex items-center gap-1.5 font-semibold text-white",children:[at.jsx(hC,{className:"h-3.5 w-3.5 text-sky-400"}),"Phase 1 Architecture Status"]}),at.jsxs("p",{children:["Adapter: ",at.jsx("span",{className:"text-emerald-400",children:"Local Mock Mode"})," · Schemas: ",at.jsx("code",{className:"text-sky-300",children:"src/config/*.json"})]})]})]})]})})]})},Px=({label:o,side:e,onChange:i})=>{const s=re.useRef(null),l=re.useRef(null),[u,h]=re.useState({x:0,y:0}),d=34,p=(g,m)=>{const x=s.current;if(!x)return;const S=x.getBoundingClientRect(),E=S.left+S.width/2,w=S.top+S.height/2,M=g-E,y=m-w,U=Math.hypot(M,y),L=Math.min(U,d),C=Math.atan2(y,M),G=Math.cos(C)*L,z=Math.sin(C)*L;h({x:G,y:z}),i({x:G/d,y:z/d})},v=()=>{l.current=null,h({x:0,y:0}),i({x:0,y:0})};return at.jsxs("div",{ref:s,role:"application","aria-label":o,onPointerDown:g=>{g.stopPropagation(),l.current=g.pointerId,g.currentTarget.setPointerCapture(g.pointerId),p(g.clientX,g.clientY)},onPointerMove:g=>{l.current===g.pointerId&&(g.stopPropagation(),p(g.clientX,g.clientY))},onPointerUp:g=>{l.current===g.pointerId&&v()},onPointerCancel:g=>{l.current===g.pointerId&&v()},className:`pointer-events-auto relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-white/25 bg-slate-900/45 backdrop-blur-md shadow-lg ${e==="left"?"ml-2":"mr-2"}`,children:[at.jsx("div",{className:"h-10 w-10 rounded-full border border-white/40 bg-white/30 shadow-md transition-transform duration-75",style:{transform:`translate(${u.x}px, ${u.y}px)`}}),at.jsx("span",{className:"pointer-events-none absolute -top-5 text-[10px] font-semibold uppercase tracking-wider text-slate-200/80",children:o})]})},TC=({visible:o,onMoveChange:e,onLookChange:i})=>o?at.jsxs("div",{className:"pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-3 pb-[calc(16px+env(safe-area-inset-bottom))] md:hidden",children:[at.jsx(Px,{label:"Move",side:"left",onChange:e}),at.jsx(Px,{label:"Look",side:"right",onChange:i})]}):null,zx="bot_office_v2_statuses";class AC{constructor(){eu(this,"mode","local-mock");eu(this,"listeners",new Set)}loadStates(){try{const i=localStorage.getItem(zx);if(i){const s=JSON.parse(i);if(Array.isArray(s)&&s.length>0)return s}}catch{}const e=Al.roster.map(i=>({id:i.id,status:i.defaultStatus,currentTask:i.currentTask,updatedAt:new Date().toISOString()}));return this.saveStates(e),e}saveStates(e){try{localStorage.setItem(zx,JSON.stringify(e))}catch{}}async getAllBotStatuses(){return this.loadStates()}async updateBotStatus(e,i,s){const l=this.loadStates(),u=new Date().toISOString(),h=l.findIndex(p=>p.id===e),d={id:e,status:i,currentTask:s??(h>=0?l[h].currentTask:"Ready"),updatedAt:u};return h>=0?l[h]=d:l.push(d),this.saveStates(l),this.listeners.forEach(p=>p(l)),d}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}const Bx="bot_office_v2_action_logs";class wC{constructor(){eu(this,"mode","local-mock")}readLogs(){try{const e=localStorage.getItem(Bx);if(!e)return[];const i=JSON.parse(e);return Array.isArray(i)?i:[]}catch{return[]}}async dispatchAction(e,i,s){const l={id:`act-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,botId:e,action:i,note:s,timestamp:new Date().toISOString()},u=[l,...this.readLogs()].slice(0,50);try{localStorage.setItem(Bx,JSON.stringify(u))}catch{}return l}async getRecentLogs(){return this.readLogs()}}const Ea={status:new AC,actions:new wC},Ty="bot_office_v2_owner_office",Ay="bot_office_v2_family_avatars";function CC(){try{const o=localStorage.getItem(Ty);if(o)return JSON.parse(o)}catch{}return{deskMaterial:ds.desk.material,rugColor:ds.decor.rugColor,guestChairColor:ds.seating.guestChairColor}}function RC(){try{const o=localStorage.getItem(Ay);if(o)return JSON.parse(o)}catch{}return{ownerPrimaryColor:Nu.ownerAvatar.primaryColor,ownerVisorColor:Nu.ownerAvatar.visorColor,familyBots:Nu.familyBots}}function DC(){const o=re.useRef(null),[e,i]=re.useState("third-person"),[s,l]=re.useState(()=>typeof window<"u"?window.innerWidth<768:!1),[u,h]=re.useState("auto"),[d,p]=re.useState(void 0),[v,g]=re.useState(null),[m,x]=re.useState([]),[S,E]=re.useState([]),[w,M]=re.useState(!1),[y,U]=re.useState(CC),[L,C]=re.useState(RC),[G,z]=re.useState({x:0,y:0}),[P,F]=re.useState({x:0,y:0}),D=re.useCallback(st=>{U(st);try{localStorage.setItem(Ty,JSON.stringify(st))}catch{}},[]),A=re.useCallback(st=>{C(st);try{localStorage.setItem(Ay,JSON.stringify(st))}catch{}},[]);re.useEffect(()=>{let st=!0;Ea.status.getAllBotStatuses().then(V=>{st&&x(V)}),Ea.actions.getRecentLogs().then(V=>{st&&E(V)});const ot=Ea.status.subscribe(V=>{st&&x(V)});return()=>{st=!1,ot()}},[]);const H=re.useCallback(st=>{var ot;(ot=o.current)==null||ot.jumpToRoom(st),i(V=>V==="overview"?"third-person":V)},[]),Z=re.useCallback(()=>{i(st=>st==="overview"?"third-person":st)},[]),tt=re.useCallback(async(st,ot,V)=>{await Ea.actions.dispatchAction(st,ot,V),ot==="pause"?await Ea.status.updateBotStatus(st,"paused","Paused from HQ inspector"):ot==="resume"?await Ea.status.updateBotStatus(st,"active","Resumed operations"):ot==="assign-task"&&V?await Ea.status.updateBotStatus(st,"active",V):await Ea.status.updateBotStatus(st,"active","Ping acknowledged — standing by");const B=await Ea.actions.getRecentLogs();E(B)},[]);return at.jsxs("div",{className:"relative h-dvh w-screen overflow-hidden bg-slate-950",children:[at.jsx(Ey,{ref:o,cameraMode:e,liteMode:s,seasonSetting:u,ownerOffice:y,familyAvatars:L,botStates:m,actionLogs:S,moveStick:G,lookStick:P,onRoomChange:p,onInteract:g,onJumpComplete:Z,onLookHoldChange:M}),at.jsx(bC,{cameraMode:e,onCameraModeChange:i,currentRoom:d,liteMode:s,onToggleLiteMode:()=>l(st=>!st),seasonSetting:u,onSeasonChange:h,onJumpToRoom:H,selectedInteractable:v,onCloseInteractable:()=>g(null),botStates:m,actionLogs:S,lookHoldActive:w,ownerOffice:y,onUpdateOwnerOffice:D,familyAvatars:L,onUpdateFamilyAvatars:A,onBotAction:tt}),at.jsx(TC,{visible:e!=="overview"&&!v,onMoveChange:z,onLookChange:F})]})}_M.createRoot(document.getElementById("root")).render(at.jsx(re.StrictMode,{children:at.jsx(DC,{})}));
