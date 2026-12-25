var aM=Object.defineProperty;var sM=(o,e,i)=>e in o?aM(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var $u=(o,e,i)=>sM(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var hd={exports:{}},cl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p_;function rM(){if(p_)return cl;p_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return cl.Fragment=e,cl.jsx=i,cl.jsxs=i,cl}var m_;function oM(){return m_||(m_=1,hd.exports=rM()),hd.exports}var ht=oM(),dd={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function lM(){if(g_)return oe;g_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),v=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(N){return N===null||typeof N!="object"?null:(N=S&&N[S]||N["@@iterator"],typeof N=="function"?N:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function L(N,Q,_t){this.props=N,this.context=Q,this.refs=y,this.updater=_t||R}L.prototype.isReactComponent={},L.prototype.setState=function(N,Q){if(typeof N!="object"&&typeof N!="function"&&N!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,N,Q,"setState")},L.prototype.forceUpdate=function(N){this.updater.enqueueForceUpdate(this,N,"forceUpdate")};function U(){}U.prototype=L.prototype;function C(N,Q,_t){this.props=N,this.context=Q,this.refs=y,this.updater=_t||R}var H=C.prototype=new U;H.constructor=C,M(H,L.prototype),H.isPureReactComponent=!0;var I=Array.isArray;function z(){}var O={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function b(N,Q,_t){var dt=_t.ref;return{$$typeof:o,type:N,key:Q,ref:dt!==void 0?dt:null,props:_t}}function F(N,Q){return b(N.type,Q,N.props)}function et(N){return typeof N=="object"&&N!==null&&N.$$typeof===o}function V(N){var Q={"=":"=0",":":"=2"};return"$"+N.replace(/[=:]/g,function(_t){return Q[_t]})}var ut=/\/+/g;function ct(N,Q){return typeof N=="object"&&N!==null&&N.key!=null?V(""+N.key):Q.toString(36)}function X(N){switch(N.status){case"fulfilled":return N.value;case"rejected":throw N.reason;default:switch(typeof N.status=="string"?N.then(z,z):(N.status="pending",N.then(function(Q){N.status==="pending"&&(N.status="fulfilled",N.value=Q)},function(Q){N.status==="pending"&&(N.status="rejected",N.reason=Q)})),N.status){case"fulfilled":return N.value;case"rejected":throw N.reason}}throw N}function it(N,Q,_t,dt,Rt){var Ct=typeof N;(Ct==="undefined"||Ct==="boolean")&&(N=null);var pt=!1;if(N===null)pt=!0;else switch(Ct){case"bigint":case"string":case"number":pt=!0;break;case"object":switch(N.$$typeof){case o:case e:pt=!0;break;case m:return pt=N._init,it(pt(N._payload),Q,_t,dt,Rt)}}if(pt)return Rt=Rt(N),pt=dt===""?"."+ct(N,0):dt,I(Rt)?(_t="",pt!=null&&(_t=pt.replace(ut,"$&/")+"/"),it(Rt,Q,_t,"",function(ae){return ae})):Rt!=null&&(et(Rt)&&(Rt=F(Rt,_t+(Rt.key==null||N&&N.key===Rt.key?"":(""+Rt.key).replace(ut,"$&/")+"/")+pt)),Q.push(Rt)),1;pt=0;var yt=dt===""?".":dt+":";if(I(N))for(var Et=0;Et<N.length;Et++)dt=N[Et],Ct=yt+ct(dt,Et),pt+=it(dt,Q,_t,Ct,Rt);else if(Et=E(N),typeof Et=="function")for(N=Et.call(N),Et=0;!(dt=N.next()).done;)dt=dt.value,Ct=yt+ct(dt,Et++),pt+=it(dt,Q,_t,Ct,Rt);else if(Ct==="object"){if(typeof N.then=="function")return it(X(N),Q,_t,dt,Rt);throw Q=String(N),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(N).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return pt}function Z(N,Q,_t){if(N==null)return N;var dt=[],Rt=0;return it(N,dt,"","",function(Ct){return Q.call(_t,Ct,Rt++)}),dt}function Mt(N){if(N._status===-1){var Q=N._result,_t=Q();_t.then(function(dt){(N._status===0||N._status===-1)&&(N._status=1,N._result=dt,_t.status===void 0&&(_t.status="fulfilled",_t.value=dt))},function(dt){(N._status===0||N._status===-1)&&(N._status=2,N._result=dt,_t.status===void 0&&(_t.status="rejected",_t.reason=dt))}),N._status===-1&&(N._status=0,N._result=_t)}if(N._status===1)return N._result.default;throw N._result}var St=typeof reportError=="function"?reportError:function(N){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof N=="object"&&N!==null&&typeof N.message=="string"?String(N.message):String(N),error:N});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",N);return}console.error(N)};function Ft(N){var Q=O.T,_t={};_t.types=Q!==null?Q.types:null,O.T=_t;try{var dt=N(),Rt=O.S;Rt!==null&&Rt(_t,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(z,St)}catch(Ct){St(Ct)}finally{Q!==null&&_t.types!==null&&(Q.types=_t.types),O.T=Q}}function Jt(N){var Q=O.T;if(Q!==null){var _t=Q.types;_t===null?Q.types=[N]:_t.indexOf(N)===-1&&_t.push(N)}else Ft(Jt.bind(null,N))}var ve={map:Z,forEach:function(N,Q,_t){Z(N,function(){Q.apply(this,arguments)},_t)},count:function(N){var Q=0;return Z(N,function(){Q++}),Q},toArray:function(N){return Z(N,function(Q){return Q})||[]},only:function(N){if(!et(N))throw Error("React.Children.only expected to receive a single React element child.");return N}};return oe.Activity=g,oe.Children=ve,oe.Component=L,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=C,oe.StrictMode=s,oe.Suspense=p,oe.ViewTransition=x,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,oe.__COMPILER_RUNTIME={__proto__:null,c:function(N){return O.H.useMemoCache(N)}},oe.addTransitionType=Jt,oe.cache=function(N){return function(){return N.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(N,Q,_t){if(N==null)throw Error("The argument must be a React element, but you passed "+N+".");var dt=M({},N.props),Rt=N.key;if(Q!=null)for(Ct in Q.key!==void 0&&(Rt=""+Q.key),Q)!w.call(Q,Ct)||Ct==="key"||Ct==="__self"||Ct==="__source"||Ct==="ref"&&Q.ref===void 0||(dt[Ct]=Q[Ct]);var Ct=arguments.length-2;if(Ct===1)dt.children=_t;else if(1<Ct){for(var pt=Array(Ct),yt=0;yt<Ct;yt++)pt[yt]=arguments[yt+2];dt.children=pt}return b(N.type,Rt,dt)},oe.createContext=function(N){return N={$$typeof:h,_currentValue:N,_currentValue2:N,_threadCount:0,Provider:null,Consumer:null},N.Provider=N,N.Consumer={$$typeof:c,_context:N},N},oe.createElement=function(N,Q,_t){var dt,Rt={},Ct=null;if(Q!=null)for(dt in Q.key!==void 0&&(Ct=""+Q.key),Q)w.call(Q,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Rt[dt]=Q[dt]);var pt=arguments.length-2;if(pt===1)Rt.children=_t;else if(1<pt){for(var yt=Array(pt),Et=0;Et<pt;Et++)yt[Et]=arguments[Et+2];Rt.children=yt}if(N&&N.defaultProps)for(dt in pt=N.defaultProps,pt)Rt[dt]===void 0&&(Rt[dt]=pt[dt]);return b(N,Ct,Rt)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(N){return{$$typeof:d,render:N}},oe.isValidElement=et,oe.lazy=function(N){return{$$typeof:m,_payload:{_status:-1,_result:N},_init:Mt}},oe.memo=function(N,Q){return{$$typeof:v,type:N,compare:Q===void 0?null:Q}},oe.startTransition=Ft,oe.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},oe.use=function(N){return O.H.use(N)},oe.useActionState=function(N,Q,_t){return O.H.useActionState(N,Q,_t)},oe.useCallback=function(N,Q){return O.H.useCallback(N,Q)},oe.useContext=function(N){return O.H.useContext(N)},oe.useDebugValue=function(){},oe.useDeferredValue=function(N,Q){return O.H.useDeferredValue(N,Q)},oe.useEffect=function(N,Q){return O.H.useEffect(N,Q)},oe.useEffectEvent=function(N){return O.H.useEffectEvent(N)},oe.useId=function(){return O.H.useId()},oe.useImperativeHandle=function(N,Q,_t){return O.H.useImperativeHandle(N,Q,_t)},oe.useInsertionEffect=function(N,Q){return O.H.useInsertionEffect(N,Q)},oe.useLayoutEffect=function(N,Q){return O.H.useLayoutEffect(N,Q)},oe.useMemo=function(N,Q){return O.H.useMemo(N,Q)},oe.useOptimistic=function(N,Q){return O.H.useOptimistic(N,Q)},oe.useReducer=function(N,Q,_t){return O.H.useReducer(N,Q,_t)},oe.useRef=function(N){return O.H.useRef(N)},oe.useState=function(N){return O.H.useState(N)},oe.useSyncExternalStore=function(N,Q,_t){return O.H.useSyncExternalStore(N,Q,_t)},oe.useTransition=function(){return O.H.useTransition()},oe.version="19.3.1",oe}var v_;function Xp(){return v_||(v_=1,dd.exports=lM()),dd.exports}var le=Xp(),pd={exports:{}},fl={},md={exports:{}},gd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function uM(){return __||(__=1,(function(o){function e(X,it){var Z=X.length;X.push(it);t:for(;0<Z;){var Mt=Z-1>>>1,St=X[Mt];if(0<l(St,it))X[Mt]=it,X[Z]=St,Z=Mt;else break t}}function i(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var it=X[0],Z=X.pop();if(Z!==it){X[0]=Z;t:for(var Mt=0,St=X.length,Ft=St>>>1;Mt<Ft;){var Jt=2*(Mt+1)-1,ve=X[Jt],N=Jt+1,Q=X[N];if(0>l(ve,Z))N<St&&0>l(Q,ve)?(X[Mt]=Q,X[N]=Z,Mt=N):(X[Mt]=ve,X[Jt]=Z,Mt=Jt);else if(N<St&&0>l(Q,Z))X[Mt]=Q,X[N]=Z,Mt=N;else break t}}return it}function l(X,it){var Z=X.sortIndex-it.sortIndex;return Z!==0?Z:X.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],v=[],m=1,g=null,x=3,S=!1,E=!1,R=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,L=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function C(X){for(var it=i(v);it!==null;){if(it.callback===null)s(v);else if(it.startTime<=X)s(v),it.sortIndex=it.expirationTime,e(p,it);else break;it=i(v)}}function H(X){if(R=!1,C(X),!E)if(i(p)!==null)E=!0,I||(I=!0,et());else{var it=i(v);it!==null&&ct(H,it.startTime-X)}}var I=!1,z=-1,O=5,w=-1;function b(){return M?!0:!(o.unstable_now()-w<O)}function F(){if(M=!1,I){var X=o.unstable_now();w=X;var it=!0;try{t:{E=!1,R&&(R=!1,L(z),z=-1),S=!0;var Z=x;try{e:{for(C(X),g=i(p);g!==null&&!(g.expirationTime>X&&b());){var Mt=g.callback;if(typeof Mt=="function"){g.callback=null,x=g.priorityLevel;var St=Mt(g.expirationTime<=X);if(X=o.unstable_now(),typeof St=="function"){g.callback=St,C(X),it=!0;break e}g===i(p)&&s(p),C(X)}else s(p);g=i(p)}if(g!==null)it=!0;else{var Ft=i(v);Ft!==null&&ct(H,Ft.startTime-X),it=!1}}break t}finally{g=null,x=Z,S=!1}it=void 0}}finally{it?et():I=!1}}}var et;if(typeof U=="function")et=function(){U(F)};else if(typeof MessageChannel<"u"){var V=new MessageChannel,ut=V.port2;V.port1.onmessage=F,et=function(){ut.postMessage(null)}}else et=function(){y(F,0)};function ct(X,it){z=y(function(){X(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(X){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var Z=x;x=it;try{return X()}finally{x=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(X,it){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var Z=x;x=X;try{return it()}finally{x=Z}},o.unstable_scheduleCallback=function(X,it,Z){var Mt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?Mt+Z:Mt):Z=Mt,X){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,X={id:m++,callback:it,priorityLevel:X,startTime:Z,expirationTime:St,sortIndex:-1},Z>Mt?(X.sortIndex=Z,e(v,X),i(p)===null&&X===i(v)&&(R?(L(z),z=-1):R=!0,ct(H,Z-Mt))):(X.sortIndex=St,e(p,X),E||S||(E=!0,I||(I=!0,et()))),X},o.unstable_shouldYield=b,o.unstable_wrapCallback=function(X){var it=x;return function(){var Z=x;x=it;try{return X.apply(this,arguments)}finally{x=Z}}}})(gd)),gd}var x_;function cM(){return x_||(x_=1,md.exports=uM()),md.exports}var vd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function fM(){if(y_)return On;y_=1;var o=Xp();function e(m){var g="https://react.dev/errors/"+m;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+m+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(m,g,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:m,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function v(m,g){if(m==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(m){return{$$typeof:c,_reason:m}},On.createPortal=function(m,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(m,g,null,x)},On.flushSync=function(m){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,m)return m()}finally{p.T=g,s.p=x,s.d.f()}},On.preconnect=function(m,g){typeof m=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(m,g))},On.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},On.preinit=function(m,g){if(typeof m=="string"&&g&&typeof g.as=="string"){var x=g.as,S=v(x,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(m,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:R}):x==="script"&&s.d.X(m,{crossOrigin:S,integrity:E,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},On.preinitModule=function(m,g){if(typeof m=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=v(g.as,g.crossOrigin);s.d.M(m,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(m)},On.preload=function(m,g){if(typeof m=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,S=v(x,g.crossOrigin);s.d.L(m,x,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},On.preloadModule=function(m,g){if(typeof m=="string")if(g){var x=v(g.as,g.crossOrigin);s.d.m(m,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(m)},On.requestFormReset=function(m){s.d.r(m)},On.unstable_batchedUpdates=function(m,g){return m(g)},On.useFormState=function(m,g,x){return p.H.useFormState(m,g,x)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var S_;function hM(){if(S_)return vd.exports;S_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=fM(),vd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M_;function dM(){if(M_)return fl;M_=1;var o=cM(),e=Xp(),i=hM();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function v(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,T=u.child;T;){if(T===a){_=!0,a=u,r=f;break}if(T===r){_=!0,r=u,a=f;break}T=T.sibling}if(!_){for(T=f.child;T;){if(T===a){_=!0,a=f,r=u;break}if(T===r){_=!0,r=f,a=u;break}T=T.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function m(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=m(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,L=null;function U(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function C(t,n,a){return t===a?(L=t,!1):t===n?(L!==null&&(y=t),!0):!1}function H(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,O=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),V=Symbol.for("react.profiler"),ut=Symbol.for("react.consumer"),ct=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ft=Symbol.for("react.activity"),Jt=Symbol.for("react.legacy_hidden"),ve=Symbol.for("react.memo_cache_sentinel"),N=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),_t=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=_t&&t[_t]||t["@@iterator"],typeof t=="function"?t:null)}var Rt=Symbol.for("react.client.reference");function Ct(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Rt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case V:return"Profiler";case et:return"StrictMode";case it:return"Suspense";case Z:return"SuspenseList";case Ft:return"Activity";case N:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case ct:return t.displayName||"Context";case ut:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:Ct(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return Ct(t(n))}catch{}}return null}var pt=Array.isArray,yt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Et=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae={pending:!1,data:null,method:null,action:null},G=[],Ue=-1;function $t(t){return{current:t}}function Wt(t){0>Ue||(t.current=G[Ue],G[Ue]=null,Ue--)}function wt(t,n){Ue++,G[Ue]=t.current,t.current=n}var ue=$t(null),jt=$t(null),P=$t(null),A=$t(null);function Y(t,n){switch(wt(P,n),wt(jt,t),wt(ue,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Ev(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Ev(n),t=Tv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Wt(ue),wt(ue,t)}function mt(){Wt(ue),Wt(jt),Wt(P)}function xt(t){var n=t.memoizedState;n!==null&&(Hr._currentValue=n.memoizedState,wt(A,t)),n=ue.current;var a=Tv(n,t.type);n!==a&&(wt(jt,t),wt(ue,a))}function st(t){jt.current===t&&(Wt(ue),Wt(jt)),A.current===t&&(Wt(A),Hr._currentValue=ae)}var Ot,Dt;function Nt(t){if(Ot===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ot=n&&n[1]||"",Dt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ot+t+Dt}var he=!1;function bt(t,n){if(!t||he)return"";he=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(Pt){var j=Pt}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(Pt){j=Pt}vt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Pt){j=Pt}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(Pt){if(Pt&&j&&typeof Pt.stack=="string")return[Pt.stack,j.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],T=f[1];if(_&&T){var B=_.split(`
`),J=T.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===J.length)for(r=B.length-1,u=J.length-1;1<=r&&0<=u&&B[r]!==J[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==J[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==J[u]){var rt=`
`+B[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=u);break}}}finally{he=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Nt(a):""}function kt(t,n){switch(t.tag){case 26:case 27:case 5:return Nt(t.type);case 16:return Nt("Lazy");case 13:return t.child!==n&&n!==null?Nt("Suspense Fallback"):Nt("Suspense");case 19:return Nt("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return Nt("Activity");case 30:return Nt("ViewTransition");default:return""}}function te(t){try{var n="",a=null;do n+=kt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ne=Object.prototype.hasOwnProperty,Vt=o.unstable_scheduleCallback,me=o.unstable_cancelCallback,ce=o.unstable_shouldYield,ze=o.unstable_requestPaint,q=o.unstable_now,It=o.unstable_getCurrentPriorityLevel,ft=o.unstable_ImmediatePriority,Tt=o.unstable_UserBlockingPriority,Ht=o.unstable_NormalPriority,Gt=o.unstable_LowPriority,fe=o.unstable_IdlePriority,en=o.log,yn=o.unstable_setDisableYieldValue,Re=null,Je=null;function Sn(t){if(typeof en=="function"&&yn(t),Je&&typeof Je.setStrictMode=="function")try{Je.setStrictMode(Re,t)}catch{}}var In=Math.clz32?Math.clz32:xo,Dl=Math.log,$i=Math.LN2;function xo(t){return t>>>=0,t===0?32:31-(Dl(t)/$i|0)|0}var vs=256,_s=262144,ta=4194304;function zi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?u=zi(r):(_&=T,_!==0?u=zi(_):a||(a=T&~t,a!==0&&(u=zi(a))))):(T=r&~f,T!==0?u=zi(T):_!==0?u=zi(_):a||(a=r&~t,a!==0&&(u=zi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Na(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function yo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-In(a),u=1<<r;n|=t[r],a&=~u}return n}function Fc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nl(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function So(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function xs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Hc(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,B=t.expirationTimes,J=t.hiddenUpdates;for(a=_&~a;0<a;){var rt=31-In(a),vt=1<<rt;T[rt]=0,B[rt]=-1;var j=J[rt];if(j!==null)for(J[rt]=null,rt=0;rt<j.length;rt++){var at=j[rt];at!==null&&(at.lane&=-536870913)}a&=~vt}r!==0&&Ul(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Ul(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-In(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function D(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-In(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function lt(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=Et.p;return t!==0?t:(t=window.event,t===void 0?32:o_(t.type))}function At(t,n){var a=Et.p;try{return Et.p=t,n()}finally{Et.p=a}}var Lt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Lt,zt="__reactProps$"+Lt,ie="__reactContainer$"+Lt,re="__reactEvents$"+Lt,ee="__reactListeners$"+Lt,Ce="__reactHandles$"+Lt,Ne="__reactResources$"+Lt,je="__reactMarker$"+Lt,qe="__reactLoad$"+Lt;function Me(t){delete t[Ut],delete t[zt],delete t[ee],delete t[Ce]}function Qt(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Gv(t);t!==null;){if(a=t[Ut])return a;t=Gv(t)}return n}t=a,a=t.parentNode}return null}function nn(t){if(t=t[Ut]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function be(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Mn(t){var n=t[Ne];return n||(n=t[Ne]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function $e(t){t[je]=!0}function Bn(t){t[qe]=void 0}var Ua=new Set,We={};function cn(t,n){gn(t,n),gn(t+"Capture",n)}function gn(t,n){for(We[t]=n,t=0;t<n.length;t++)Ua.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},ir={};function na(t){return ne.call(ir,t)?!0:ne.call(Rn,t)?!1:wn.test(t)?ir[t]=!0:(Rn[t]=!0,!1)}var Le=!1;function um(){var t=Le;return Le=!1,t}function Ll(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ol(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function cm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ty(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Gc(t){if(!t._valueTracker){var n=cm(t)?"checked":"value";t._valueTracker=Ty(t,n,""+t[n])}}function fm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=cm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var by=/[\n"\\]/g;function di(t){return t.replace(by,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Vc(t,n,a,r,u,f,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?kc(t,ni(t.value)):kc(t,ni(n)):a!=null?kc(t,ni(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ni(T):t.removeAttribute("name")}function hm(t,n,a,r,u,f,_,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Gc(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Gc(t)}function kc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ar(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function dm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function pm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(pt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Gc(t)}function sr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ay=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function mm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Ay.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function gm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Le=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(mm(t,u,r),Le=!0)}else for(var f in n)n.hasOwnProperty(f)&&mm(t,f,n[f])}function Xc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ry=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Pl(t){return Ry.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var qc=null;function Wc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var rr=null,or=null;function vm(t){var n=nn(t);if(n&&(t=n.stateNode)){var a=t[zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Vc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[zt]||null;if(!u)throw Error(s(90));Vc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&fm(r)}break t;case"textarea":dm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&ar(t,!!a.multiple,n,!1)}}}var Yc=!1;function _m(t,n,a){if(Yc)return t(n,a);Yc=!0;try{var r=t(n);return r}finally{if(Yc=!1,(rr!==null||or!==null)&&(Pu(),rr&&(n=rr,t=or,or=rr=null,vm(n),t)))for(n=0;n<t.length;n++)vm(t[n])}}function Mo(t,n){var a=t.stateNode;if(a===null)return null;var r=a[zt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jc=!1;if(aa)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){jc=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{jc=!1}var La=null,Zc=null,zl=null;function xm(){if(zl)return zl;var t,n=Zc,a=n.length,r,u="value"in La?La.value:La.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return zl=u.slice(t,1<r?1-r:void 0)}function Il(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Bl(){return!0}function ym(){return!1}function kn(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Bl:ym,this.isPropagationStopped=ym,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Bl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Bl)},persist:function(){},isPersistent:Bl}),n}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fl=kn(Oa),To=z({},Oa,{view:0,detail:0}),Cy=kn(To),Qc,Kc,bo,Hl=z({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$c,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(Qc=t.screenX-bo.screenX,Kc=t.screenY-bo.screenY):Kc=Qc=0,bo=t),Qc)},movementY:function(t){return"movementY"in t?t.movementY:Kc}}),Sm=kn(Hl),Dy=z({},Hl,{dataTransfer:0}),Ny=kn(Dy),Uy=z({},To,{relatedTarget:0}),Jc=kn(Uy),Ly=z({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),Oy=kn(Ly),Py=z({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zy=kn(Py),Iy=z({},Oa,{data:0}),Mm=kn(Iy),By={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Hy[t])?!!n[t]:!1}function $c(){return Gy}var Vy=z({},To,{key:function(t){if(t.key){var n=By[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Il(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Fy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$c,charCode:function(t){return t.type==="keypress"?Il(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Il(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ky=kn(Vy),Xy=z({},Hl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Em=kn(Xy),qy=z({},Oa,{submitter:0}),Wy=kn(qy),Yy=z({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$c}),jy=kn(Yy),Zy=z({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qy=kn(Zy),Ky=z({},Hl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Jy=kn(Ky),$y=z({},Oa,{newState:0,oldState:0,source:0}),tS=kn($y),eS=[9,13,27,32],tf=aa&&"CompositionEvent"in window,Ao=null;aa&&"documentMode"in document&&(Ao=document.documentMode);var nS=aa&&"TextEvent"in window&&!Ao,Tm=aa&&(!tf||Ao&&8<Ao&&11>=Ao),bm=" ",Am=!1;function wm(t,n){switch(t){case"keyup":return eS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var lr=!1;function iS(t,n){switch(t){case"compositionend":return Rm(n);case"keypress":return n.which!==32?null:(Am=!0,bm);case"textInput":return t=n.data,t===bm&&Am?null:t;default:return null}}function aS(t,n){if(lr)return t==="compositionend"||!tf&&wm(t,n)?(t=xm(),zl=Zc=La=null,lr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Tm&&n.locale!=="ko"?null:n.data;default:return null}}var sS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!sS[t.type]:n==="textarea"}function Dm(t,n,a,r){rr?or?or.push(r):or=[r]:rr=r,n=Gu(n,"onChange"),0<n.length&&(a=new Fl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var wo=null,Ro=null;function rS(t){vv(t,0)}function Gl(t){var n=be(t);if(fm(n))return t}function Nm(t,n){if(t==="change")return n}var Um=!1;if(aa){var ef;if(aa){var nf="oninput"in document;if(!nf){var Lm=document.createElement("div");Lm.setAttribute("oninput","return;"),nf=typeof Lm.oninput=="function"}ef=nf}else ef=!1;Um=ef&&(!document.documentMode||9<document.documentMode)}function Om(){wo&&(wo.detachEvent("onpropertychange",Pm),Ro=wo=null)}function Pm(t){if(t.propertyName==="value"&&Gl(Ro)){var n=[];Dm(n,Ro,t,Wc(t)),_m(rS,n)}}function oS(t,n,a){t==="focusin"?(Om(),wo=n,Ro=a,wo.attachEvent("onpropertychange",Pm)):t==="focusout"&&Om()}function lS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gl(Ro)}function uS(t,n){if(t==="click")return Gl(n)}function cS(t,n){if(t==="input"||t==="change")return Gl(n)}function fS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:fS;function Co(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ne.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function af(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function zm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Im(t,n){var a=zm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=zm(a)}}function Bm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Bm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Fm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=af(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=af(t.document)}return n}function sf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var hS=aa&&"documentMode"in document&&11>=document.documentMode,ur=null,rf=null,Do=null,of=!1;function Hm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;of||ur==null||ur!==af(r)||(r=ur,"selectionStart"in r&&sf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Do&&Co(Do,r)||(Do=r,r=Gu(rf,"onSelect"),0<r.length&&(n=new Fl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=ur)))}function ys(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var cr={animationend:ys("Animation","AnimationEnd"),animationiteration:ys("Animation","AnimationIteration"),animationstart:ys("Animation","AnimationStart"),transitionrun:ys("Transition","TransitionRun"),transitionstart:ys("Transition","TransitionStart"),transitioncancel:ys("Transition","TransitionCancel"),transitionend:ys("Transition","TransitionEnd")},lf={},Gm={};aa&&(Gm=document.createElement("div").style,"AnimationEvent"in window||(delete cr.animationend.animation,delete cr.animationiteration.animation,delete cr.animationstart.animation),"TransitionEvent"in window||delete cr.transitionend.transition);function Ss(t){if(lf[t])return lf[t];if(!cr[t])return t;var n=cr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Gm)return lf[t]=n[a];return t}var Vm=Ss("animationend"),km=Ss("animationiteration"),Xm=Ss("animationstart"),dS=Ss("transitionrun"),pS=Ss("transitionstart"),mS=Ss("transitioncancel"),qm=Ss("transitionend"),Wm=new Map,uf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");uf.push("scrollEnd");function Ti(t,n){Wm.set(t,n),cn(n,[t])}var gS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=gS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Ym(t){if(t==null||typeof t=="string")return t;var n=null,a=Dr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ra(t,n){return t=Ym(t),n=Ym(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Vl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],fr=0,cf=0;function kl(){for(var t=fr,n=cf=fr=0;n<t;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var u=pi[n];pi[n++]=null;var f=pi[n];if(pi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&jm(a,u,f)}}function Xl(t,n,a,r){pi[fr++]=t,pi[fr++]=n,pi[fr++]=a,pi[fr++]=r,cf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function ff(t,n,a,r){return Xl(t,n,a,r),ql(t)}function Ms(t,n){return Xl(t,null,null,n),ql(t)}function jm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-In(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function ql(t){if(50<Jo)throw Jo=0,Ou=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var hr={};function vS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new vS(t,n,a,r)}function hf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Zm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Wl(t,n,a,r,u,f){var _=0;if(r=t,typeof r=="function")hf(r)&&(_=1);else if(typeof r=="string")_=q1(t,a,ue.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ft:return t=Zn(31,a,n,u),t.elementType=Ft,t.lanes=f,t;case F:return Es(a.children,u,f,n);case et:_=8,u|=24;break;case V:return t=Zn(12,a,n,u|2),t.elementType=V,t.lanes=f,t;case it:return t=Zn(13,a,n,u),t.elementType=it,t.lanes=f,t;case Z:return t=Zn(19,a,n,u),t.elementType=Z,t.lanes=f,t;case Jt:case N:return t=u|32,t=Zn(30,a,n,t),t.elementType=N,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ct:_=10;break t;case ut:_=9;break t;case X:_=11;break t;case Mt:_=14;break t;case St:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Es(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function df(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Qm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function pf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Km=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=Km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:te(n)},Km.set(t,n),n)}return{value:t,source:n,stack:te(n)}}var dr=[],pr=0,Yl=null,No=0,gi=[],vi=0,Pa=null,Bi=1,Fi="";function la(t,n){dr[pr++]=No,dr[pr++]=Yl,Yl=t,No=n}function Jm(t,n,a){gi[vi++]=Bi,gi[vi++]=Fi,gi[vi++]=Pa,Pa=t;var r=Bi;t=Fi;var u=32-In(r)-1;r&=~(1<<u),a+=1;var f=32-In(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Bi=1<<32-In(n)+u|a<<u|r,Fi=f+t}else Bi=1<<f|a<<u|r,Fi=t}function jl(t){t.return!==null&&(la(t,1),Jm(t,1,0))}function mf(t){for(;t===Yl;)Yl=dr[--pr],dr[pr]=null,No=dr[--pr],dr[pr]=null;for(;t===Pa;)Pa=gi[--vi],gi[vi]=null,Fi=gi[--vi],gi[vi]=null,Bi=gi[--vi],gi[vi]=null}function $m(t,n){gi[vi++]=Bi,gi[vi++]=Fi,gi[vi++]=Pa,Bi=n.id,Fi=n.overflow,Pa=t}var En=null,Ze=null,xe=!1,za=null,_i=!1,gf=Error(s(519));function Ia(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Uo(mi(n,t)),gf}function t0(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[zt]=r,a){case"dialog":Te("cancel",n),Te("close",n);break;case"iframe":case"object":case"embed":Te("load",n);break;case"video":case"audio":for(a=0;a<tl.length;a++)Te(tl[a],n);break;case"source":Te("error",n);break;case"img":case"image":case"link":Te("error",n),Te("load",n);break;case"details":Te("toggle",n);break;case"input":Te("invalid",n),hm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Te("invalid",n);break;case"textarea":Te("invalid",n),pm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||Sv(n.textContent,a)?(r.popover!=null&&(Te("beforetoggle",n),Te("toggle",n)),r.onScroll!=null&&Te("scroll",n),r.onScrollEnd!=null&&Te("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Ia(t,!0)}function Zl(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:En=En.return}}function mr(t){if(t!==En)return!1;if(!xe)return Zl(t),xe=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Wh(t.type,t.memoizedProps)),a=!a),a&&Ze&&Ia(t),Zl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=Hv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ze=Hv(t)}else n===27?(n=Ze,$a(t.type)?(t=ed,ed=null,Ze=t):Ze=n):Ze=En?yi(t.stateNode.nextSibling):null;return!0}function Ts(){Ze=En=null,xe=!1}function vf(){var t=za;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),za=null),t}function Uo(t){za===null?za=[t]:za.push(t)}var _f=$t(null),bs=null,ua=null;function Ba(t,n,a){wt(_f,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=_f.current,Wt(_f)}function Ql(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function xf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var B=0;B<n.length;B++)if(T.context===n[B]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),Ql(f.return,a,t),r||(_=null);break t}f=T.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Ql(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),Ql(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function As(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=u.type;ii(u.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(u===A.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Hr):t=[Hr])}u=u.return}return t!==null&&xf(n,t,a,r),n.flags|=262144,t!==null}function Kl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ws(t){bs=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return e0(bs,t)}function Jl(t,n){return bs===null&&ws(t),e0(t,n)}function e0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var _S=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},xS=o.unstable_scheduleCallback,yS=o.unstable_NormalPriority,fn={$$typeof:ct,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function yf(){return{controller:new _S,data:new Map,refCount:0}}function Lo(t){t.refCount--,t.refCount===0&&xS(yS,function(){t.controller.abort()})}function n0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Oo=null;function SS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Po=null,Sf=0,Rs=0,gr=null;function MS(t,n){if(Po===null){var a=Po=[];Sf=0,Rs=Ih(),gr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Sf++,n.then(i0,i0),n}function i0(){if(--Sf===0&&(Oo=null,Po!==null)){gr!==null&&(gr.status="fulfilled");var t=Po;Po=null,Rs=0,gr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function ES(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var a0=yt.S;yt.S=function(t,n){if(Qg=q(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&MS(t,n),Oo!==null)for(var a=Or;a!==null;)n0(a,Oo),a=a.next;if(a=t.types,a!==null){for(var r=Or;r!==null;)n0(r,a),r=r.next;if(Rs!==0){r=Oo,r===null&&(r=Oo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}a0!==null&&a0(t,n)};var Cs=$t(null);function Mf(){var t=Cs.current;return t!==null?t:Ye.pooledCache}function $l(t,n){n===null?wt(Cs,Cs.current):wt(Cs,n.pool)}function s0(){var t=Mf();return t===null?null:{parent:fn._currentValue,pool:t}}var vr=Error(s(460)),Ef=Error(s(474)),tu=Error(s(542)),eu={then:function(){}};function r0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function o0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,u0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=Ye,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,u0(t),t}throw Ns=n,vr}}function Ds(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ns=a,vr):a}}var Ns=null;function l0(){if(Ns===null)throw Error(s(459));var t=Ns;return Ns=null,t}function u0(t){if(t===vr||t===tu)throw Error(s(483))}var _r=null,zo=0;function nu(t){var n=zo;return zo+=1,_r===null&&(_r=[]),o0(_r,t,n)}function Fa(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function iu(t,n){throw n.$$typeof===O?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function c0(t){function n(K,k){if(t){var nt=K.deletions;nt===null?(K.deletions=[k],K.flags|=16):nt.push(k)}}function a(K,k){if(!t)return null;for(;k!==null;)n(K,k),k=k.sibling;return null}function r(K){for(var k=new Map;K!==null;)K.key===null?k.set(K.index,K):k.set(K.key,K),K=K.sibling;return k}function u(K,k){return K=oa(K,k),K.index=0,K.sibling=null,K}function f(K,k,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<k?(K.flags|=2,k):nt):(K.flags|=134217730,k)):(K.flags|=1048576,k)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function T(K,k,nt,gt){return k===null||k.tag!==6?(k=df(nt,K.mode,gt),k.return=K,k):(k=u(k,nt),k.return=K,k)}function B(K,k,nt,gt){var Xt=nt.type;return Xt===F?(K=rt(K,k,nt.props.children,gt,nt.key),Fa(K,nt),K):k!==null&&(k.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===St&&Ds(Xt)===k.type)?(k=u(k,nt.props),Fa(k,nt),k.return=K,k):(k=Wl(nt.type,nt.key,nt.props,null,K.mode,gt),Fa(k,nt),k.return=K,k)}function J(K,k,nt,gt){return k===null||k.tag!==4||k.stateNode.containerInfo!==nt.containerInfo||k.stateNode.implementation!==nt.implementation?(k=pf(nt,K.mode,gt),k.return=K,k):(k=u(k,nt.children||[]),k.return=K,k)}function rt(K,k,nt,gt,Xt){return k===null||k.tag!==7?(k=Es(nt,K.mode,gt,Xt),k.return=K,k):(k=u(k,nt),k.return=K,k)}function vt(K,k,nt){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=df(""+k,K.mode,nt),k.return=K,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case w:return nt=Wl(k.type,k.key,k.props,null,K.mode,nt),Fa(nt,k),nt.return=K,nt;case b:return k=pf(k,K.mode,nt),k.return=K,k;case St:return k=Ds(k),vt(K,k,nt)}if(pt(k)||dt(k))return k=Es(k,K.mode,nt,null),k.return=K,k;if(typeof k.then=="function")return vt(K,nu(k),nt);if(k.$$typeof===ct)return vt(K,Jl(K,k),nt);iu(K,k)}return null}function j(K,k,nt,gt){var Xt=k!==null?k.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return Xt!==null?null:T(K,k,""+nt,gt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:return nt.key===Xt?B(K,k,nt,gt):null;case b:return nt.key===Xt?J(K,k,nt,gt):null;case St:return nt=Ds(nt),j(K,k,nt,gt)}if(pt(nt)||dt(nt))return Xt!==null?null:rt(K,k,nt,gt,null);if(typeof nt.then=="function")return j(K,k,nu(nt),gt);if(nt.$$typeof===ct)return j(K,k,Jl(K,nt),gt);iu(K,nt)}return null}function at(K,k,nt,gt,Xt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(nt)||null,T(k,K,""+gt,Xt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case w:return K=K.get(gt.key===null?nt:gt.key)||null,B(k,K,gt,Xt);case b:return K=K.get(gt.key===null?nt:gt.key)||null,J(k,K,gt,Xt);case St:return gt=Ds(gt),at(K,k,nt,gt,Xt)}if(pt(gt)||dt(gt))return K=K.get(nt)||null,rt(k,K,gt,Xt,null);if(typeof gt.then=="function")return at(K,k,nt,nu(gt),Xt);if(gt.$$typeof===ct)return at(K,k,nt,Jl(k,gt),Xt);iu(k,gt)}return null}function Pt(K,k,nt,gt){for(var Xt=null,we=null,Kt=k,se=k=0,pn=null;Kt!==null&&se<nt.length;se++){Kt.index>se?(pn=Kt,Kt=null):pn=Kt.sibling;var De=j(K,Kt,nt[se],gt);if(De===null){Kt===null&&(Kt=pn);break}t&&Kt&&De.alternate===null&&n(K,Kt),k=f(De,k,se),we===null?Xt=De:we.sibling=De,we=De,Kt=pn}if(se===nt.length)return a(K,Kt),xe&&la(K,se),Xt;if(Kt===null){for(;se<nt.length;se++)Kt=vt(K,nt[se],gt),Kt!==null&&(k=f(Kt,k,se),we===null?Xt=Kt:we.sibling=Kt,we=Kt);return xe&&la(K,se),Xt}for(Kt=r(Kt);se<nt.length;se++)pn=at(Kt,K,se,nt[se],gt),pn!==null&&(t&&(De=pn.alternate,De!==null&&Kt.delete(De.key===null?se:De.key)),k=f(pn,k,se),we===null?Xt=pn:we.sibling=pn,we=pn);return t&&Kt.forEach(function(as){return n(K,as)}),xe&&la(K,se),Xt}function Yt(K,k,nt,gt){if(nt==null)throw Error(s(151));for(var Xt=null,we=null,Kt=k,se=k=0,pn=null,De=nt.next();Kt!==null&&!De.done;se++,De=nt.next()){Kt.index>se?(pn=Kt,Kt=null):pn=Kt.sibling;var as=j(K,Kt,De.value,gt);if(as===null){Kt===null&&(Kt=pn);break}t&&Kt&&as.alternate===null&&n(K,Kt),k=f(as,k,se),we===null?Xt=as:we.sibling=as,we=as,Kt=pn}if(De.done)return a(K,Kt),xe&&la(K,se),Xt;if(Kt===null){for(;!De.done;se++,De=nt.next())De=vt(K,De.value,gt),De!==null&&(k=f(De,k,se),we===null?Xt=De:we.sibling=De,we=De);return xe&&la(K,se),Xt}for(Kt=r(Kt);!De.done;se++,De=nt.next())De=at(Kt,K,se,De.value,gt),De!==null&&(t&&(pn=De.alternate,pn!==null&&Kt.delete(pn.key===null?se:pn.key)),k=f(De,k,se),we===null?Xt=De:we.sibling=De,we=De);return t&&Kt.forEach(function(iM){return n(K,iM)}),xe&&la(K,se),Xt}function pe(K,k,nt,gt){if(typeof nt=="object"&&nt!==null&&nt.type===F&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:t:{for(var Xt=nt.key;k!==null;){if(k.key===Xt){if(Xt=nt.type,Xt===F){if(k.tag===7){a(K,k.sibling),gt=u(k,nt.props.children),Fa(gt,nt),gt.return=K,K=gt;break t}}else if(k.elementType===Xt||typeof Xt=="object"&&Xt!==null&&Xt.$$typeof===St&&Ds(Xt)===k.type){a(K,k.sibling),gt=u(k,nt.props),Fa(gt,nt),gt.return=K,K=gt;break t}a(K,k);break}else n(K,k);k=k.sibling}nt.type===F?(gt=Es(nt.props.children,K.mode,gt,nt.key),Fa(gt,nt),gt.return=K,K=gt):(gt=Wl(nt.type,nt.key,nt.props,null,K.mode,gt),Fa(gt,nt),gt.return=K,K=gt)}return _(K);case b:t:{for(Xt=nt.key;k!==null;){if(k.key===Xt)if(k.tag===4&&k.stateNode.containerInfo===nt.containerInfo&&k.stateNode.implementation===nt.implementation){a(K,k.sibling),gt=u(k,nt.children||[]),gt.return=K,K=gt;break t}else{a(K,k);break}else n(K,k);k=k.sibling}gt=pf(nt,K.mode,gt),gt.return=K,K=gt}return _(K);case St:return nt=Ds(nt),pe(K,k,nt,gt)}if(pt(nt))return Pt(K,k,nt,gt);if(dt(nt)){if(Xt=dt(nt),typeof Xt!="function")throw Error(s(150));return nt=Xt.call(nt),Yt(K,k,nt,gt)}if(typeof nt.then=="function")return pe(K,k,nu(nt),gt);if(nt.$$typeof===ct)return pe(K,k,Jl(K,nt),gt);iu(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,k!==null&&k.tag===6?(a(K,k.sibling),gt=u(k,nt),gt.return=K,K=gt):(a(K,k),gt=df(nt,K.mode,gt),gt.return=K,K=gt),_(K)):a(K,k)}return function(K,k,nt,gt){try{zo=0;var Xt=pe(K,k,nt,gt);return _r=null,Xt}catch(Kt){if(Kt===vr||Kt===tu)throw Kt;var we=Zn(29,Kt,null,K.mode);return we.lanes=gt,we.return=K,we}finally{}}}var Us=c0(!0),f0=c0(!1),Ha=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ga(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Va(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Pe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=ql(t),jm(t,null,a),n}return Xl(t,r,n,a),ql(t)}function Io(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}function Af(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var wf=!1;function Bo(){if(wf){var t=gr;if(t!==null)throw t}}function Fo(t,n,a,r){wf=!1;var u=t.updateQueue;Ha=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var B=T,J=B.next;B.next=null,_===null?f=J:_.next=J,_=B;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,T=rt.lastBaseUpdate,T!==_&&(T===null?rt.firstBaseUpdate=J:T.next=J,rt.lastBaseUpdate=B))}if(f!==null){var vt=u.baseState;_=0,rt=J=B=null,T=f;do{var j=T.lane&-536870913,at=j!==T.lane;if(at?(Ae&j)===j:(r&j)===j){j!==0&&j===Rs&&(wf=!0),rt!==null&&(rt=rt.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var Pt=t,Yt=T;j=n;var pe=a;switch(Yt.tag){case 1:if(Pt=Yt.payload,typeof Pt=="function"){vt=Pt.call(pe,vt,j);break t}vt=Pt;break t;case 3:Pt.flags=Pt.flags&-65537|128;case 0:if(Pt=Yt.payload,j=typeof Pt=="function"?Pt.call(pe,vt,j):Pt,j==null)break t;vt=z({},vt,j);break t;case 2:Ha=!0}}j=T.callback,j!==null&&(t.flags|=64,at&&(t.flags|=8192),at=u.callbacks,at===null?u.callbacks=[j]:at.push(j))}else at={lane:j,tag:T.tag,payload:T.payload,callback:T.callback,next:null},rt===null?(J=rt=at,B=vt):rt=rt.next=at,_|=j;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;at=T,T=at.next,at.next=null,u.lastBaseUpdate=at,u.shared.pending=null}}while(!0);rt===null&&(B=vt),u.baseState=B,u.firstBaseUpdate=J,u.lastBaseUpdate=rt,f===null&&(u.shared.lanes=0),Za|=_,t.lanes=_,t.memoizedState=vt}}function h0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function d0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)h0(a[t],n)}var ka=$t(null),au=$t(0);function p0(t,n){t=ma,wt(au,t),wt(ka,n),ma=t|n.baseLanes}function Rf(){wt(au,ma),wt(ka,ka.current)}function Cf(){ma=au.current,Wt(ka),Wt(au)}var Dn=$t(null),Fn=null;function Xa(t){var n=t.alternate;wt(Nn,Nn.current&1),wt(Dn,t),Fn===null&&(n===null||ka.current!==null||n.memoizedState!==null)&&(Fn=t)}function Df(t){wt(Nn,Nn.current),wt(Dn,t),Fn===null&&(Fn=t)}function m0(t){t.tag===22?(wt(Nn,Nn.current),wt(Dn,t),Fn===null&&(Fn=t)):qa()}function qa(){wt(Nn,Nn.current),wt(Dn,Dn.current)}function ai(t){Wt(Dn),Fn===t&&(Fn=null),Wt(Nn)}var Nn=$t(0);function Ho(t,n){wt(Dn,Dn.current),wt(Nn,n)}function Nf(t){Wt(Nn),Wt(Dn),Fn===t&&(Fn=null)}function su(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||$h(a)||td(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,de=null,Ve=null,hn=null,ru=!1,xr=!1,Ls=!1,ou=0,Go=0,yr=null,TS=0;function rn(){throw Error(s(321))}function Uf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Lf(t,n,a,r,u,f){return fa=f,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,yt.H=t===null||t.memoizedState===null?J0:$0,Ls=!1,f=a(r,u),Ls=!1,xr&&(f=v0(n,a,r,u)),g0(t),f}function g0(t){yt.H=pu;var n=Ve!==null&&Ve.next!==null;if(fa=0,hn=Ve=de=null,ru=!1,Go=0,yr=null,n)throw Error(s(300));t===null||dn||(t=t.dependencies,t!==null&&Kl(t)&&(dn=!0))}function v0(t,n,a,r){de=t;var u=0;do{if(xr&&(yr=null),Go=0,xr=!1,25<=u)throw Error(s(301));if(u+=1,hn=Ve=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}yt.H=US,f=n(a,r)}while(xr);return f}function bS(){var t=yt.H,n=t.useState()[0];return n=typeof n.then=="function"?Vo(n):n,t=t.useState()[0],(Ve!==null?Ve.memoizedState:null)!==t&&(de.flags|=1024),n}function Of(){var t=ou!==0;return ou=0,t}function Pf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function zf(t){if(ru){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}ru=!1}fa=0,hn=Ve=de=null,xr=!1,Go=ou=0,yr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?de.memoizedState=hn=t:hn=hn.next=t,hn}function un(){if(Ve===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=Ve.next;var n=hn===null?de.memoizedState:hn.next;if(n!==null)hn=n,Ve=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));Ve=t,t={memoizedState:Ve.memoizedState,baseState:Ve.baseState,baseQueue:Ve.baseQueue,queue:Ve.queue,next:null},hn===null?de.memoizedState=hn=t:hn=hn.next=t}return hn}function lu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var n=Go;return Go+=1,yr===null&&(yr=[]),t=o0(yr,t,n),n=de,(hn===null?n.memoizedState:hn.next)===null&&(n=n.alternate,yt.H=n===null||n.memoizedState===null?J0:$0),t}function uu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===Q)return;if(t.$$typeof===ct)return Cn(t)}throw Error(s(438,String(t)))}function If(t){var n=null,a=de.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=lu(),de.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=ve;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function cu(t){var n=un();return Bf(n,Ve,t)}function Bf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=_=null,B=null,J=n,rt=!1;do{var vt=J.lane&-536870913;if(vt!==J.lane?(Ae&vt)===vt:(fa&vt)===vt){var j=J.revertLane;if(j===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),vt===Rs&&(rt=!0);else if((fa&j)===j){J=J.next,j===Rs&&(rt=!0);continue}else vt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(T=B=vt,_=f):B=B.next=vt,de.lanes|=j,Za|=j;vt=J.action,Ls&&a(f,vt),f=J.hasEagerState?J.eagerState:a(f,vt)}else j={lane:vt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(T=B=j,_=f):B=B.next=j,de.lanes|=vt,Za|=vt;J=J.next}while(J!==null&&J!==n);if(B===null?_=f:B.next=T,!ii(f,t.memoizedState)&&(dn=!0,rt&&(a=gr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=B,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Ff(t){var n=un(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ii(f,n.memoizedState)||(dn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function _0(t,n,a){var r=de,u=un(),f=xe;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((Ve||u).memoizedState,a);if(_&&(u.memoizedState=a,dn=!0),u=u.queue,Vf(S0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||hn!==null&&(hn.memoizedState.tag&1)!==0,Sr(t?9:8,{destroy:void 0},y0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,Ye===null)throw Error(s(349));f||(fa&127)!==0||x0(r,n,a)}return a}function x0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=de.updateQueue,n===null?(n=lu(),de.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function y0(t,n,a,r){n.value=a,n.getSnapshot=r,M0(n)&&E0(t)}function S0(t,n,a){return a(function(){M0(n)&&E0(t)})}function M0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function E0(t){var n=Ms(t,2);n!==null&&$n(n,t,2)}function Hf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Ls){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function T0(t,n,a,r){return t.baseState=a,Bf(t,Ve,typeof r=="function"?r:ha)}function AS(t,n,a,r,u){if(du(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};yt.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,b0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function b0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=yt.T,_={};_.types=f!==null?f.types:null,yt.T=_;try{var T=a(u,r),B=yt.S;B!==null&&B(_,T),A0(t,n,T)}catch(J){Gf(t,n,J)}finally{f!==null&&_.types!==null&&(f.types=_.types),yt.T=f}}else try{f=a(u,r),A0(t,n,f)}catch(J){Gf(t,n,J)}}function A0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){w0(t,n,r)},function(r){return Gf(t,n,r)}):w0(t,n,a)}function w0(t,n,a){n.status="fulfilled",n.value=a,R0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,b0(t,a)))}function Gf(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,R0(n),n=n.next;while(n!==r)}t.action=null}function R0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function C0(t,n){return n}function D0(t,n){if(xe){var a=Ye.formState;if(a!==null){t:{var r=de;if(xe){if(Ze){e:{for(var u=Ze,f=_i;u.nodeType!==8;){if(!f){u=null;break e}if(u=yi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Ze=yi(u.nextSibling),r=u.data==="F!";break t}}Ia(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:C0,lastRenderedState:n},a.queue=r,a=Z0.bind(null,de,r),r.dispatch=a,r=Hf(!1),f=Yf.bind(null,de,!1,r.queue),r=Xn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=AS.bind(null,de,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function N0(t){var n=un();return U0(n,Ve,t)}function U0(t,n,a){if(n=Bf(t,n,C0)[0],t=cu(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Vo(n)}catch(_){throw _===vr?tu:_}else r=n;n=un();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(de.flags|=2048,Sr(9,{destroy:void 0},wS.bind(null,u,a),null)),[r,f,t]}function wS(t,n){t.action=n}function L0(t){var n=un(),a=Ve;if(a!==null)return U0(n,a,t);un(),n=n.memoizedState,a=un();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function Sr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=lu(),de.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function O0(){return un().memoizedState}function fu(t,n,a,r){var u=Xn();de.flags|=t,u.memoizedState=Sr(1|n,{destroy:void 0},a,r===void 0?null:r)}function hu(t,n,a,r){var u=un();r=r===void 0?null:r;var f=u.memoizedState.inst;Ve!==null&&r!==null&&Uf(r,Ve.memoizedState.deps)?u.memoizedState=Sr(n,f,a,r):(de.flags|=t,u.memoizedState=Sr(1|n,f,a,r))}function P0(t,n){fu(8390656,8,t,n)}function Vf(t,n){hu(2048,8,t,n)}function RS(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=lu(),de.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function z0(t){var n=un().memoizedState;return RS({ref:n,nextImpl:t}),function(){if((Pe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function I0(t,n){return hu(4,2,t,n)}function B0(t,n){return hu(4,4,t,n)}function F0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function H0(t,n,a){a=a!=null?a.concat([t]):null,hu(4,4,F0.bind(null,n,t),a)}function kf(){}function G0(t,n){var a=un();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Uf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function V0(t,n){var a=un();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Uf(n,r[1]))return r[0];if(r=t(),Ls){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function Xf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Ae&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Jg(),de.lanes|=t,Za|=t,a)}function k0(t,n,a,r){return ii(a,n)?a:ka.current!==null?(t=Xf(t,a,r),ii(t,n)||(dn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Ae&261930)===0?(dn=!0,t.memoizedState=a):(t=Jg(),de.lanes|=t,Za|=t,n)}function X0(t,n,a,r,u){var f=Et.p;Et.p=f!==0&&8>f?f:8;var _=yt.T,T={};T.types=_!==null?_.types:null,yt.T=T,Yf(t,!1,n,a);try{var B=u(),J=yt.S;if(J!==null&&J(T,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var rt=ES(B,r);ko(t,n,rt,li(t))}else ko(t,n,r,li(t))}catch(vt){ko(t,n,{then:function(){},status:"rejected",reason:vt},li())}finally{Et.p=f,_!==null&&T.types!==null&&(_.types=T.types),yt.T=_}}function CS(){}function qf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=q0(t).queue;X0(t,u,n,ae,a===null?CS:function(){return W0(t),a(r)})}function q0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ae,baseState:ae,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:ae},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function W0(t){var n=q0(t);n.next===null&&(n=t.alternate.memoizedState),ko(t,n.next.queue,{},li())}function Wf(){return Cn(Hr)}function Y0(){return un().memoizedState}function j0(){return un().memoizedState}function DS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ga(a);var r=Va(n,t,a);r!==null&&($n(r,n,a),Io(r,n,a)),n={cache:yf()},t.payload=n;return}n=n.return}}function NS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},du(t)?Q0(n,a):(a=ff(t,n,a,r),a!==null&&($n(a,t,r),K0(a,n,r)))}function Z0(t,n,a){var r=li();ko(t,n,a,r)}function ko(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(du(t))Q0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,T=f(_,a);if(u.hasEagerState=!0,u.eagerState=T,ii(T,_))return Xl(t,n,u,0),Ye===null&&kl(),!1}catch{}finally{}if(a=ff(t,n,u,r),a!==null)return $n(a,t,r),K0(a,n,r),!0}return!1}function Yf(t,n,a,r){if(r={lane:2,revertLane:Ih(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},du(t)){if(n)throw Error(s(479))}else n=ff(t,a,r,2),n!==null&&$n(n,t,2)}function du(t){var n=t.alternate;return t===de||n!==null&&n===de}function Q0(t,n){xr=ru=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function K0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,D(t,a)}}var pu={readContext:Cn,use:uu,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn,useEffectEvent:rn},J0={readContext:Cn,use:uu,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:P0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,fu(4194308,4,F0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return fu(4194308,4,t,n)},useInsertionEffect:function(t,n){fu(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var r=t();if(Ls){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Xn();if(a!==void 0){var u=a(n);if(Ls){Sn(!0);try{a(n)}finally{Sn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=NS.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Hf(t);var n=t.queue,a=Z0.bind(null,de,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:kf,useDeferredValue:function(t,n){var a=Xn();return Xf(a,t,n)},useTransition:function(){var t=Hf(!1);return t=X0.bind(null,de,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=de,u=Xn();if(xe){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Ye===null)throw Error(s(349));(Ae&127)!==0||x0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,P0(S0.bind(null,r,f,t),[t]),r.flags|=2048,Sr(9,{destroy:void 0},y0.bind(null,r,f,a,n),null),a},useId:function(){var t=Xn(),n=Ye.identifierPrefix;if(xe){var a=Fi,r=Bi;a=(r&~(1<<32-In(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ou++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=TS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Wf,useFormState:D0,useActionState:D0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Yf.bind(null,de,!0,a),a.dispatch=n,[t,n]},useMemoCache:If,useCacheRefresh:function(){return Xn().memoizedState=DS.bind(null,de)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Pe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},$0={readContext:Cn,use:uu,useCallback:G0,useContext:Cn,useEffect:Vf,useImperativeHandle:H0,useInsertionEffect:I0,useLayoutEffect:B0,useMemo:V0,useReducer:cu,useRef:O0,useState:function(){return cu(ha)},useDebugValue:kf,useDeferredValue:function(t,n){var a=un();return k0(a,Ve.memoizedState,t,n)},useTransition:function(){var t=cu(ha)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:_0,useId:Y0,useHostTransitionStatus:Wf,useFormState:N0,useActionState:N0,useOptimistic:function(t,n){var a=un();return T0(a,Ve,t,n)},useMemoCache:If,useCacheRefresh:j0,useEffectEvent:z0},US={readContext:Cn,use:uu,useCallback:G0,useContext:Cn,useEffect:Vf,useImperativeHandle:H0,useInsertionEffect:I0,useLayoutEffect:B0,useMemo:V0,useReducer:Ff,useRef:O0,useState:function(){return Ff(ha)},useDebugValue:kf,useDeferredValue:function(t,n){var a=un();return Ve===null?Xf(a,t,n):k0(a,Ve.memoizedState,t,n)},useTransition:function(){var t=Ff(ha)[0],n=un().memoizedState;return[typeof t=="boolean"?t:Vo(t),n]},useSyncExternalStore:_0,useId:Y0,useHostTransitionStatus:Wf,useFormState:L0,useActionState:L0,useOptimistic:function(t,n){var a=un();return Ve!==null?T0(a,Ve,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:If,useCacheRefresh:j0,useEffectEvent:z0};function jf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Zf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),u=Ga(r);u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&($n(n,t,r),Io(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),u=Ga(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Va(t,u,r),n!==null&&($n(n,t,r),Io(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ga(a);r.tag=2,n!=null&&(r.callback=n),n=Va(t,r,a),n!==null&&($n(n,t,a),Io(n,t,a))}};function tg(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Co(a,r)||!Co(u,f):!0}function eg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Zf.enqueueReplaceState(n,n.state,null)}function Os(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function ng(t){Vl(t)}function ig(t){console.error(t)}function ag(t){Vl(t)}function mu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function sg(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Qf(t,n,a){return a=Ga(a),a.tag=3,a.payload={element:null},a.callback=function(){mu(t,n)},a}function rg(t){return t=Ga(t),t.tag=3,t}function og(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){sg(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){sg(n,a,r),typeof u!="function"&&(Qa===null?Qa=new Set([this]):Qa.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function LS(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&As(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Fn===null?zu():a.alternate===null&&on===0&&(on=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===eu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Oh(t,r,u)),!1;case 22:return a.flags|=65536,r===eu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Oh(t,r,u)),!1}throw Error(s(435,a.tag))}return Oh(t,r,u),zu(),!1}if(xe)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==gf&&(t=Error(s(422),{cause:r}),Uo(mi(t,a)))):(r!==gf&&(n=Error(s(423),{cause:r}),Uo(mi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=mi(r,a),u=Qf(t.stateNode,r,u),Af(t,u),on!==4&&(on=2)),!1;var f=Error(s(520),{cause:r});if(f=mi(f,a),Ko===null?Ko=[f]:Ko.push(f),on!==4&&(on=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Qf(a.stateNode,r,t),Af(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Qa===null||!Qa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=rg(u),og(u,t,a,r),Af(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Kf=Error(s(461)),dn=!1;function vn(t,n,a,r){n.child=t===null?f0(n,null,a,r):Us(n,t.child,a,r)}function lg(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return ws(n),r=Lf(t,n,a,_,f,u),T=Of(),t!==null&&!dn?(Pf(t,n,u),da(t,n,u)):(xe&&T&&jl(n),n.flags|=1,vn(t,n,r,u),n.child)}function ug(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!hf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,cg(t,n,f,r,u)):(t=Wl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!sh(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Co,a(_,r)&&t.ref===n.ref)return da(t,n,u)}return n.flags|=1,t=oa(f,r),t.ref=n.ref,t.return=n,n.child=t}function cg(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Co(f,r)&&t.ref===n.ref)if(dn=!1,n.pendingProps=r=f,sh(t,u))(t.flags&131072)!==0&&(dn=!0);else return n.lanes=t.lanes,da(t,n,u)}return Jf(t,n,a,r,u)}function fg(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return hg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&$l(n,f!==null?f.cachePool:null),f!==null?p0(n,f):Rf(),m0(n);else return r=n.lanes=536870912,hg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?($l(n,f.cachePool),p0(n,f),qa(),n.memoizedState=null):(t!==null&&$l(n,null),Rf(),qa());return vn(t,n,u,a),n.child}function Xo(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function hg(t,n,a,r,u){var f=Mf();return f=f===null?null:{parent:fn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&$l(n,null),Rf(),m0(n),t!==null&&As(t,n,r,!0),n.childLanes=u,null}function gu(t,n){return n=vu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function dg(t,n,a){return Us(n,t.child,null,a),t=gu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function OS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(xe){if(r.mode==="hidden")return t=gu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Xo(null,t);if(Df(n),(t=Ze)?(t=Fv(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,En=n,Ze=null)):t=null,t===null)throw Ia(n);return n.lanes=536870912,null}return gu(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Df(n),u)if(n.flags&256)n.flags&=-257,n=dg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(dn||As(t,n,a,!1),u=(a&t.childLanes)!==0,dn||u){if(ka.current===null){if(r=Ye,r!==null&&(_=$(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ms(t,_),$n(r,t,_),Kf;zu()}n=dg(t,n,a)}else t=f.treeContext,Ze=yi(_.nextSibling),En=n,xe=!0,za=null,_i=!1,t!==null&&$m(n,t),n=gu(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Mr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Jf(t,n,a,r,u){return ws(n),a=Lf(t,n,a,r,void 0,u),r=Of(),t!==null&&!dn?(Pf(t,n,u),da(t,n,u)):(xe&&r&&jl(n),n.flags|=1,vn(t,n,a,u),n.child)}function pg(t,n,a,r,u,f){return ws(n),n.updateQueue=null,a=v0(n,r,a,u),g0(t),r=Of(),t!==null&&!dn?(Pf(t,n,f),da(t,n,f)):(xe&&r&&jl(n),n.flags|=1,vn(t,n,a,f),n.child)}function mg(t,n,a,r,u){if(ws(n),n.stateNode===null){var f=hr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Cn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Zf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Tf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Cn(_):hr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(jf(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Zf.enqueueReplaceState(f,f.state,null),Fo(n,r,f,u),Bo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,B=Os(a,T);f.props=B;var J=f.context,rt=a.contextType;_=hr,typeof rt=="object"&&rt!==null&&(_=Cn(rt));var vt=a.getDerivedStateFromProps;rt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,rt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||J!==_)&&eg(n,f,r,_),Ha=!1;var j=n.memoizedState;f.state=j,Fo(n,r,f,u),Bo(),J=n.memoizedState,T||j!==J||Ha?(typeof vt=="function"&&(jf(n,a,vt,r),J=n.memoizedState),(B=Ha||tg(n,a,B,r,j,J,_))?(rt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=_,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,bf(t,n),_=n.memoizedProps,rt=Os(a,_),f.props=rt,vt=n.pendingProps,j=f.context,J=a.contextType,B=hr,typeof J=="object"&&J!==null&&(B=Cn(J)),T=a.getDerivedStateFromProps,(J=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==vt||j!==B)&&eg(n,f,r,B),Ha=!1,j=n.memoizedState,f.state=j,Fo(n,r,f,u),Bo();var at=n.memoizedState;_!==vt||j!==at||Ha||t!==null&&t.dependencies!==null&&Kl(t.dependencies)?(typeof T=="function"&&(jf(n,a,T,r),at=n.memoizedState),(rt=Ha||tg(n,a,rt,r,j,at,B)||t!==null&&t.dependencies!==null&&Kl(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,at,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,at,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),f.props=r,f.state=at,f.context=B,r=rt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&j===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,Mr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Us(n,t.child,null,u),n.child=Us(n,null,a,u)):vn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=da(t,n,u),t}function gg(t,n,a,r){return Ts(),n.flags|=256,vn(t,n,a,r),n.child}var $f={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function th(t){return{baseLanes:t,cachePool:s0()}}function eh(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function vg(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(xe){if(u?Xa(n):qa(),(t=Ze)?(t=Fv(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Qm(t),a.return=n,n.child=a,En=n,Ze=null)):t=null,t===null)throw Ia(n);return td(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(qa(),u=n.mode,f=vu({mode:"hidden",children:f},u),r=Es(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=th(a),r.childLanes=eh(t,_,a),n.memoizedState=$f,Xo(null,r)):(Xa(n),nh(n,f))}var T=t.memoizedState;if(T!==null){var B=T.dehydrated;if(B!==null)return PS(t,n,f,_,r,B,T,a)}return u?(qa(),u=r.fallback,f=n.mode,T=t.child,B=T.sibling,r=oa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,B!==null?u=oa(B,u):(u=Es(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,Xo(null,r),r=n.child,u=t.child.memoizedState,u===null?u=th(a):(f=u.cachePool,f!==null?(T=fn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=s0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=eh(t,_,a),n.memoizedState=$f,Xo(t.child,r)):(Xa(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function nh(t,n){return n=vu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function vu(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function _u(t,n,a){return Us(n,t.child,null,a),t=nh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function PS(t,n,a,r,u,f,_,T){if(a)return n.flags&256?(Xa(n),n.flags&=-257,_u(t,n,T)):n.memoizedState!==null?(qa(),n.child=t.child,n.flags|=128,null):(qa(),f=u.fallback,_=n.mode,u=vu({mode:"visible",children:u.children},_),f=Es(f,_,T,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Us(n,t.child,null,T),u=n.child,u.memoizedState=th(T),u.childLanes=eh(t,r,T),n.memoizedState=$f,Xo(null,u));if(Xa(n),td(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,Uo({value:u,source:null,stack:null})),_u(t,n,T)}if(dn||As(t,n,T,!1),r=(T&t.childLanes)!==0,dn||r){if(ka.current!==null)return _u(t,n,T);if(r=Ye,r!==null&&(u=$(r,T),u!==0&&u!==_.retryLane))throw _.retryLane=u,Ms(t,u),$n(r,t,u),Kf;return $h(f)||zu(),_u(t,n,T)}return $h(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Ze=yi(f.nextSibling),En=n,xe=!0,za=null,_i=!1,t!==null&&$m(n,t),n=nh(n,u.children),n.flags|=134221824,n)}function _g(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Ql(t.return,n,a)}function xg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&su(a)===null&&(n=t),t=t.sibling}return n}function xu(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function ih(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function ah(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=Nn.current;if(n.flags&128)return Ho(n,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,Ho(n,_),u==="backwards"&&t!==null?(ih(t),vn(t,n,r,a),ih(t)):vn(t,n,r,a),r=xe?No:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&_g(t,a,n);else if(t.tag===19)_g(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=xg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,ih(n)),xu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&su(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}xu(n,!0,a,null,f,r);break;case"together":xu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=xg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),xu(n,!1,u,a,f,r)}return n.child}function yg(t,n,a){var r=n.pendingProps;return Ba(n,n.type,r.value),vn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Za|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(As(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function sh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Kl(t)))}function zS(t,n,a){switch(n.tag){case 3:Y(n,n.stateNode.containerInfo),Ba(n,fn,t.memoizedState.cache),Ts();break;case 27:case 5:xt(n);break;case 4:Y(n,n.stateNode.containerInfo);break;case 10:Ba(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Df(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Xa(n),n.flags|=128,null;r=As(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?vg(t,n,a):(Xa(n),t=da(t,n,a),t!==null?t.sibling:null)}Xa(n);break;case 19:if(n.flags&128)return ah(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(As(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return ah(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Ho(n,Nn.current),r)break;return null;case 22:return n.lanes=0,fg(t,n,a,n.pendingProps);case 24:Ba(n,fn,t.memoizedState.cache)}return da(t,n,a)}function Sg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)dn=!0;else{if(!sh(t,a)&&(n.flags&128)===0)return dn=!1,zS(t,n,a);dn=(t.flags&131072)!==0}else dn=!1,xe&&(n.flags&1048576)!==0&&Jm(n,No,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Ds(n.elementType),n.type=t,typeof t=="function")hf(t)?(r=Os(t,r),n.tag=1,n=mg(null,n,t,r,a)):(n.tag=0,n=Jf(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===X){n.tag=11,n=lg(null,n,t,r,a);break t}else if(u===Mt){n.tag=14,n=ug(null,n,t,r,a);break t}else if(u===ct){n.tag=10,n.type=t,n=yg(null,n,a);break t}}throw n=Ct(t)||t,Error(s(306,n,""))}}return n;case 0:return Jf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Os(r,n.pendingProps),mg(t,n,r,u,a);case 3:t:{if(Y(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,bf(t,n),Fo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ba(n,fn,r),r!==f.cache&&xf(n,[fn],a,!0),Bo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=gg(t,n,r,a);break t}else if(r!==u){u=mi(Error(s(424)),n),Uo(u),n=gg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ze=yi(t.firstChild),En=n,xe=!0,za=null,_i=!0,a=f0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ts(),r===u){n=da(t,n,a);break t}vn(t,n,r,a)}n=n.child}return n;case 26:return Mr(t,n),t===null?(a=Wv(n.type,null,n.pendingProps,null))?n.memoizedState=a:xe||(n.stateNode=bv(n.type,n.pendingProps,P.current,n)):n.memoizedState=Wv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return xt(n),t===null&&xe&&(r=n.stateNode=Vv(n.type,n.pendingProps,P.current),En=n,_i=!0,u=Ze,$a(n.type)?(ed=u,Ze=yi(r.firstChild)):Ze=u),vn(t,n,n.pendingProps.children,a),Mr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&xe&&((u=r=Ze)&&(r=D1(r,n.type,n.pendingProps,_i),r!==null?(n.stateNode=r,En=n,Ze=yi(r.firstChild),_i=!1,u=!0):u=!1),u||Ia(n)),xt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,Wh(u,f)?r=null:_!==null&&Wh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Lf(t,n,bS,null,null,a),Hr._currentValue=u),Mr(t,n),vn(t,n,r,a),n.child;case 6:return t===null&&xe&&((t=a=Ze)&&(a=N1(a,n.pendingProps,_i),a!==null?(n.stateNode=a,En=n,Ze=null,t=!0):t=!1),t||Ia(n)),null;case 13:return vg(t,n,a);case 4:return Y(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Us(n,null,r,a):vn(t,n,r,a),n.child;case 11:return lg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Mr(t,n),vn(t,n,r,a),n.child;case 8:return vn(t,n,n.pendingProps.children,a),n.child;case 12:return vn(t,n,n.pendingProps.children,a),n.child;case 10:return yg(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,ws(n),u=Cn(u),r=r(u),n.flags|=1,vn(t,n,r,a),n.child;case 14:return ug(t,n,n.type,n.pendingProps,a);case 15:return cg(t,n,n.type,n.pendingProps,a);case 19:return ah(t,n,a);case 31:return OS(t,n,a);case 22:return fg(t,n,a,n.pendingProps);case 24:return ws(n),r=Cn(fn),t===null?(u=Mf(),u===null&&(u=Ye,f=yf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Tf(n),Ba(n,fn,u)):((t.lanes&a)!==0&&(bf(t,n),Fo(n,null,null,a),Bo()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ba(n,fn,r)):(r=f.cache,Ba(n,fn,r),r!==u.cache&&xf(n,[fn],a,!0))),vn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:xe&&jl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Mr(t,n),vn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function rh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Qv(n,r):Qv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(nv())t.flags|=8192;else throw Ns=eu,Ef}else t.flags&=-16777217}function Mg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Kv(n))if(nv())t.flags|=8192;else throw Ns=eu,Ef}function yu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Nl():536870912,t.lanes|=n,wr|=n)}function qo(t,n){if(!xe)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function Qe(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function IS(t,n,a){var r=n.pendingProps;switch(mf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qe(n),null;case 1:return Qe(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(fn),mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(mr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,vf())),Qe(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(pa(n),f!==null?(Qe(n),Mg(n,f)):(Qe(n),rh(n,u,null,r,a))):f?f!==t.memoizedState?(pa(n),Qe(n),Mg(n,f)):(Qe(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),Qe(n),rh(n,u,t,r,a)),null;case 27:if(st(n),a=P.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}t=ue.current,mr(n)?t0(n):(t=Vv(u,r,a),n.stateNode=t,pa(n))}return Qe(n),n.subtreeFlags&=-33554433,null;case 5:if(st(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Qe(n),n.subtreeFlags&=-33554433,null}if(f=ue.current,mr(n))t0(n);else{var _=nl(P.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[Ut]=n,f[zt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Ln(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return Qe(n),n.subtreeFlags&=-33554433,rh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=P.current,mr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=En,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||Sv(t.nodeValue,a)),t||Ia(n,!0)}else t=nl(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return Qe(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=mr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),t=!1}else a=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Qe(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=mr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ut]=n}else Ts(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Qe(n),u=!1}else u=vf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),yu(n,n.updateQueue),Qe(n),null);case 4:return mt(),t===null&&Gh(n.stateNode.containerInfo),n.flags|=67108864,Qe(n),null;case 10:return ca(n.type),Qe(n),null;case 19:if(Nf(n),r=n.memoizedState,r===null)return Qe(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)qo(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=su(t),f!==null){for(n.flags|=128,qo(r,!1),t=f.updateQueue,n.updateQueue=t,yu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Zm(a,t),a=a.sibling;return Ho(n,Nn.current&1|2),xe&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&q()>Uu&&(n.flags|=128,u=!0,qo(r,!1),n.lanes=4194304)}else{if(!u)if(t=su(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,yu(n,t),qo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!xe)return Qe(n),null}else 2*q()-r.renderingStartTime>Uu&&a!==536870912&&(n.flags|=128,u=!0,qo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=q(),t.sibling=null,f=Nn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||xe?Ho(n,f):(a=f,wt(Dn,n),wt(Nn,a),Fn===null&&(Fn=n)),xe&&la(n,r.treeForkCount),t}return Qe(n),null;case 22:case 23:return ai(n),Cf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(Qe(n),n.subtreeFlags&6&&(n.flags|=8192)):Qe(n),a=n.updateQueue,a!==null&&yu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Wt(Cs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(fn),Qe(n),null;case 25:return null;case 30:return n.flags|=33554432,Qe(n),null}throw Error(s(156,n.tag))}function BS(t,n){switch(mf(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(fn),mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return st(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ts()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Nf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return mt(),null;case 10:return ca(n.type),null;case 22:case 23:return ai(n),Cf(),t!==null&&Wt(Cs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(fn),null;case 25:return null;default:return null}}function Eg(t,n){switch(mf(n),n.tag){case 3:ca(fn),mt();break;case 26:case 27:case 5:st(n);break;case 4:mt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Nf(n);break;case 10:ca(n.type);break;case 22:case 23:ai(n),Cf(),t!==null&&Wt(Cs);break;case 24:ca(fn)}}function Wo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(T){He(n,n.return,T)}}function Wa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,u=n;var B=a,J=T;try{J()}catch(rt){He(u,B,rt)}}}r=r.next}while(r!==f)}}catch(rt){He(n,n.return,rt)}}function Tg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{d0(n,a)}catch(r){He(t,t.return,r)}}}function bg(t,n,a){a.props=Os(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){He(t,n,r)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Uv(f)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);g(t.child,!1,R1,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){He(t,n,T)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){He(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){He(t,n,u)}else a.current=null}function Su(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Bv(t.stateNode,n[a])}function Ag(t){for(var n=t.return;n!==null&&(lh(n)&&Bv(t.stateNode,n.stateNode),!oh(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(lh(n)&&C1(t.stateNode,n.stateNode),!oh(n));)n=n.return}function oh(t){return t.tag===5||t.tag===3||t.tag===27}function lh(t){return t&&t.tag===7&&t.stateNode!==null}function uh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){He(t,t.return,u)}}function ch(t,n,a){try{var r=t.stateNode;c1(r,t.type,a,n),r[zt]=n}catch(u){He(t,t.return,u)}}function wg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&$a(t.type)||t.tag===4}function fh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||wg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&$a(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function hh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii)),Su(t,r),Le=!0;else if(u!==4&&(u===27&&(Su(t,r),r=null,$a(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(hh(t,n,a,r),t=t.sibling;t!==null;)hh(t,n,a,r),t=t.sibling}function Mu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),Su(t,r),Le=!0;else if(u!==4&&(u===27&&(Su(t,r),r=null,$a(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mu(t,n,a,r),t=t.sibling;t!==null;)Mu(t,n,a,r),t=t.sibling}function Rg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,r,a),n[Ut]=t,n[zt]=a}catch(f){He(t,t.return,f)}}var Eu=!1,si=null;function Cg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Eu=!0)}var Gi=null;function Dg(){var t=Gi;return Gi=null,t}var Qn=0;function Er(t,n,a,r,u){return Qn=0,Ng(t.child,n,a,r,u)}function Ng(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=Zh(_);r.push(T),T.view&&(f=!0)}else f||Zh(_).view&&(f=!0);Eu=!0,Dv(_,Qn===0?n:n+"_"+Qn,a),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Ng(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Vi(t,n){for(;t!==null;)t.tag===5?Nv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function Tu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Tu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(Er(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function dh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=sa(r,a),f=ra(r.default,a.paired?r.share:r.enter);f!=="none"?Er(t,u,f,null,!1)?(Tu(t),a.paired||n||Nr(t,r.onEnter)):Vi(t.child,!1):Tu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dh(t,n),t=t.sibling;else Tu(t)}function ph(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ra(a.default,a.share);if(f!=="none"&&(Er(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Nr(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}ph(t)}t=t.sibling}}}function mh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=si!==null?si.get(a):void 0,u=ra(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(Er(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,si.delete(a),Nr(t,n.onShare)):Nr(t,n.onExit):Vi(t.child,!1)),si!==null&&ph(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)mh(t),t=t.sibling;else si!==null&&ph(t)}function Ug(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&Er(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Ug(t);t=t.sibling}}function gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}gh(t)}t=t.sibling}}function bu(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)bu(t),t=t.sibling;else gh(t)}function Lg(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Lg(t),t=t.sibling}function vh(t,n,a,r,u,f,_){for(var T=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&Qn<f.length){var J=f[Qn],rt=Zh(B);(J.view||rt.view)&&(T=!0);var vt;if(vt=(t.flags&4)===0)if(rt.clip)vt=!0;else{vt=J.rect;var j=rt.rect;vt=vt.y!==j.y||vt.x!==j.x||vt.height!==j.height||vt.width!==j.width}vt&&(t.flags|=4),rt.abs?rt=!J.abs:(J=J.rect,rt=rt.rect,rt=J.height!==rt.height||J.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Dv(B,Qn===0?a:a+"_"+Qn,u),T&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(B,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:vh(t,n.child,a,r,u,f,_)&&(T=!0));n=n.sibling}return T}function Og(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=sa(a,r),f=ra(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Qn=0,u=vh(r,T,u,u,f,_,!1),(t.flags&4)!==0&&u&&Nr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Og(t);t=t.sibling}}var Tn=!1,Ie=!1,ki=!1,_h=!1,Pg=typeof WeakSet=="function"?WeakSet:Set,bn=null,Xi=!1,jo=!1,Au=!1,xh=!1;function FS(t,n,a){if(t=t.containerInfo,Xh=Gr,t=Fm(t),sf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,B=-1,J=-1,rt=0,vt=0,j=t,at=null;e:for(;;){for(var Pt;j!==r||f!==0&&j.nodeType!==3||(B=T+f),j!==_||u!==0&&j.nodeType!==3||(J=T+u),j.nodeType===3&&(T+=j.nodeValue.length),(Pt=j.firstChild)!==null;)at=j,j=Pt;for(;;){if(j===t)break e;if(at===r&&++rt===f&&(B=T),at===_&&++vt===u&&(J=T),(Pt=j.nextSibling)!==null)break;j=at,at=j.parentNode}j=Pt}r=B===-1||J===-1?null:{start:B,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(qh={focusedElem:t,selectionRange:r},Gr=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&mh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Cg(t),wu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&mh(r),wu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Cg(t),wu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&Ug(t),wu(a))}}si=null}function wu(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Os(n.type,u);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){He(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Jh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Jh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ra(u.default,u.update),u!=="none"&&Er(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function zg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&Wo(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){He(a,a.return,_)}else{var u=Os(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){He(a,a.return,_)}}r&64&&Tg(a),r&512&&Hi(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{d0(t,n)}catch(_){He(a,a.return,_)}}break;case 27:n===null&&r&4&&Rg(a);case 26:case 5:qi(t,a),n===null&&r&4&&uh(a),r&512&&Hi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&Hg(t,a);break;case 13:qi(t,a),r&4&&Gg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=KS.bind(null,a),U1(t,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var f=n!==null&&n.memoizedState!==null||Ie;n=Tn,u=Ie,Tn=r,(Ie=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),wi(t,a,r)):qi(t,a),Tn=n,Ie=u}break;case 30:qi(t,a),r&512&&Hi(a,a.return);break;case 7:r&512&&Hi(a,a.return);default:qi(t,a)}}function yh(t,n){for(t=t.child;t!==null;)Ig(t,n),t=t.sibling}function Ig(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(B){He(t,t.return,B)}Sh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Le=!0}catch(B){He(t,t.return,B)}break;case 18:try{var T=t.stateNode;n?Cv(T,!0):Cv(t.stateNode,!1)}catch(B){He(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&yh(t,n);break;default:yh(t,n)}}function Sh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Ig(a,r);break t;case 22:a.memoizedState===null&&Sh(a,r);break t;default:Sh(a,r)}}t=t.sibling}}function Bg(t){var n=t.alternate;n!==null&&(t.alternate=null,Bg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Me(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,Kn=!1;function bi(t,n,a){for(a=a.child;a!==null;)Fg(t,n,a),a=a.sibling}function Fg(t,n,a){if(Je&&typeof Je.onCommitFiberUnmount=="function")try{Je.onCommitFiberUnmount(Re,a)}catch{}switch(a.tag){case 26:Ie||Un(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ie&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ie||Un(a,n),Yo(a);var r=an,u=Kn;$a(a.type)&&(an=a.stateNode,Kn=!1),bi(t,n,a),kv(a.stateNode,a.type,a.memoizedProps),an=r,Kn=u;break;case 5:Ie||Un(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),r=an,u=Kn,an=null,bi(t,n,a),an=r,Kn=u,an!==null)if(Kn)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(a.stateNode),Le=!0}catch(f){He(a,n,f)}else try{an.removeChild(a.stateNode),Le=!0}catch(f){He(a,n,f)}break;case 18:an!==null&&(Kn?(t=an,Rv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Vr(t)):Rv(an,a.stateNode));break;case 4:r=an,u=Kn,an=a.stateNode.containerInfo,Kn=!0,bi(t,n,a),an=r,Kn=u;break;case 0:case 11:case 14:case 15:Wa(2,a,n),Ie||Wa(4,a,n),bi(t,n,a);break;case 1:Ie||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&bg(a,n,r)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:Ie=(r=Ie)||a.memoizedState!==null,bi(t,n,a),Ie=r;break;case 30:Un(a,n),bi(t,n,a);break;case 7:Ie||Un(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function Hg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Vr(t)}catch(a){He(n,n.return,a)}}}function Gg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Vr(t)}catch(a){He(n,n.return,a)}}function HS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Pg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Pg),n;default:throw Error(s(435,t.tag))}}function Ru(t,n){var a=HS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=JS.bind(null,t,r);r.then(u,u)}})}function qn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],_=t,T=n,B=T;t:for(;B!==null;){switch(B.tag){case 27:if($a(B.type)){an=B.stateNode,Kn=!1;break t}break;case 5:an=B.stateNode,Kn=!1;break t;case 3:case 4:an=B.stateNode.containerInfo,Kn=!0;break t}B=B.return}if(an===null)throw Error(s(160));Fg(_,T,f),an=null,Kn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Vg(n,t,a),n=n.sibling}var Ai=null;function Vg(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}qn(n,t,a),Wn(t),u&4&&(Wa(3,t,t.return),Wo(3,t),Wa(5,t,t.return));break;case 1:qn(n,t,a),Wn(t),u&512&&(Ie||r===null||Un(r,r.return)),u&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ai,qn(n,t,a),Wn(t),u&512&&(Ie||r===null||Un(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=bv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[je]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Ln(r,n,a),r[Ut]=t,$e(r),n=r;break t;case"link":if(f=Zv("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;case"meta":if(f=Zv("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,$e(r),n=r}t.stateNode=n}else Tn||sd(f,t.type,t.stateNode);else t.stateNode=jv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):u.count--,a===null?Tn||sd(f,t.type,t.stateNode):jv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&ch(t,t.memoizedProps,r.memoizedProps);break;case 27:qn(n,t,a),Wn(t),u&512&&(Ie||r===null||Un(r,r.return)),r!==null&&u&4&&ch(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ki,ki=!1,qn(n,t,a),ki=f,Wn(t),u&512&&(Ie||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{sr(n,""),Le=!0}catch(rt){He(t,t.return,rt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,ch(t,n,r!==null?r.memoizedProps:n)),u&1024&&(_h=!0);break;case 6:if(qn(n,t,a),Wn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Le=!0}catch(rt){He(t,t.return,rt)}}break;case 3:if(Le=!1,ku=null,f=Ai,Ai=il(n.containerInfo),qn(n,t,a),Ai=f,Wn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Vr(n.containerInfo)}catch(rt){He(t,t.return,rt)}_h&&(_h=!1,kg(t)),Le=!1;break;case 4:u=ki,ki=Tn,r=um(),f=Ai,Ai=il(t.stateNode.containerInfo),qn(n,t,a),Wn(t),Ai=f,Le&&jo&&(Au=!0),Le=r,ki=u;break;case 12:qn(n,t,a),Wn(t);break;case 31:qn(n,t,a),Wn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ru(t,n)));break;case 13:qn(n,t,a),Wn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Nu=q()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ru(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=Tn,B=Ie,J=ki;Tn=T||f,ki=J||f,Ie=B||_,qn(n,t,a),Ie=B,ki=J,Tn=T,Wn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||Tn||Ie||(n=_||Ie,a=Tn,r=Ie,Tn=f||Tn,Ie=n,Ya(t,2),Tn=a,Ie=r),!f&&ki||yh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Ru(t,a))));break;case 19:qn(n,t,a),Wn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Ru(t,n)));break;case 30:u&512&&(Ie||r===null||Un(r,r.return)),u=um(),f=jo,_=(a&335544064)===a,T=t.memoizedProps,jo=_&&ra(T.default,T.update)!=="none",qn(n,t,a),Wn(t),_&&r!==null&&Le&&(t.flags|=4),jo=f,Le=u;break;case 21:break;case 7:u&512&&(Ie||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:qn(n,t,a),Wn(t)}}function Wn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(wg(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(lh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(oh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,B=fh(t);Mu(t,B,T,_);break;case 5:var J=a.stateNode;a.flags&32&&(sr(J,""),a.flags&=-33);var rt=fh(t);Mu(t,rt,J,_);break;case 3:case 4:var vt=a.stateNode.containerInfo,j=fh(t);hh(t,j,vt,_);break;default:throw Error(s(161))}}catch(at){He(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function kg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;kg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Gr=!0,n.reset(),Gr=!1),t=t.sibling}}function Tr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Xg(n,t),n=n.sibling;else Og(n)}function Xg(t,n){var a=t.alternate;if(a===null)dh(t,!1);else switch(t.tag){case 3:if(xh=Xi=!1,Dg(),Tr(n,t),!Xi&&!Au){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Nv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),xh=!0}Gi=null;break;case 5:Tr(n,t);break;case 4:r=Xi,Xi=!1,Tr(n,t),Xi&&(Au=!0),Xi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?dh(t,!1):Tr(n,t));break;case 30:r=Xi,u=Dg(),Xi=!1,Tr(n,t),Xi&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=sa(f,_),_=sa(a.memoizedProps,_);var T=ra(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Qn=0,n=vh(t,a,n,_,T,f,!0),Qn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Nr(t,t.memoizedProps.onUpdate),Gi=u):u!==null&&(u.push.apply(u,Gi),Gi=u),Xi=(t.flags&32)!==0?!0:r;break;default:Tr(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)zg(t,n.alternate,n),n=n.sibling}function Ya(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Wa(4,a,a.return),Ya(a,r);break;case 1:Un(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&bg(a,a.return,u),Ya(a,r);break;case 27:(r&2)!==0&&kv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Ya(a,r);break;case 6:Yo(a);break;case 26:Un(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Ie||u.parentNode.removeChild(u),Ya(a,r);break;case 22:a.memoizedState===null&&Ya(a,r);break;case 30:Un(a,a.return),Ya(a,r);break;case 7:Un(a,a.return);default:Ya(a,r)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:wi(u,f,a),Wo(4,f);break;case 1:if(wi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(rt){He(r,r.return,rt)}if(r=f,u=r.updateQueue,u!==null){var B=r.stateNode;try{var J=u.shared.hiddenCallbacks;if(J!==null)for(u.shared.hiddenCallbacks=null,u=0;u<J.length;u++)h0(J[u],B)}catch(rt){He(r,r.return,rt)}}T&&_&64&&Tg(f),Hi(f,f.return);break;case 27:(a&2)!==0&&Rg(f);case 5:f.tag!==5&&f.tag!==27||Ag(f),wi(u,f,a),T&&r===null&&_&4&&uh(f),Hi(f,f.return);break;case 6:Ag(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Tn||sd(il(B.ownerDocument),f.type,B),wi(u,f,a),T&&r===null&&_&4&&uh(f),Hi(f,f.return);break;case 12:wi(u,f,a);break;case 31:wi(u,f,a),T&&_&4&&Hg(u,f);break;case 13:wi(u,f,a),T&&_&4&&Gg(u,f);break;case 22:f.memoizedState===null&&wi(u,f,a),Hi(f,f.return);break;case 30:wi(u,f,a),Hi(f,f.return);break;case 7:Hi(f,f.return);default:wi(u,f,a)}n=n.sibling}}function Mh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Lo(a))}function Eh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Lo(t))}function xi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)qg(t,n,a,r),n=n.sibling;else u&&Lg(n)}function qg(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&bu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,r),f&2048&&Wo(9,n);break;case 1:xi(t,n,a,r);break;case 3:xi(t,n,a,r),u&&xh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Lo(f)));break;case 12:if(f&2048){xi(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,T=_.id,B=_.onPostCommit;typeof B=="function"&&B(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){He(n,n.return,J)}}else xi(t,n,a,r);break;case 31:xi(t,n,a,r);break;case 13:xi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&bu(T),_._visibility&2?xi(t,n,a,r):Zo(t,n)):(u&&T!==null&&T.memoizedState!==null&&bu(n),_._visibility&2?xi(t,n,a,r):(_._visibility|=2,br(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&Mh(T,n);break;case 24:xi(t,n,a,r),f&2048&&Eh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Vi(f.child,!0),Vi(n.child,!0))),xi(t,n,a,r);break;default:xi(t,n,a,r)}}function br(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,T=a,B=r,J=_.flags;switch(_.tag){case 0:case 11:case 15:br(f,_,T,B,u),Wo(8,_);break;case 23:break;case 22:var rt=_.stateNode;_.memoizedState!==null?rt._visibility&2?br(f,_,T,B,u):Zo(f,_):(rt._visibility|=2,br(f,_,T,B,u)),u&&J&2048&&Mh(_.alternate,_);break;case 24:br(f,_,T,B,u),u&&J&2048&&Eh(_.alternate,_);break;default:br(f,_,T,B,u)}n=n.sibling}}function Zo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:Zo(a,r),u&2048&&Mh(r.alternate,r);break;case 24:Zo(a,r),u&2048&&Eh(r.alternate,r);break;default:Zo(a,r)}n=n.sibling}}var Ps=8192;function zs(t,n,a){if(t.subtreeFlags&Ps)for(t=t.child;t!==null;)Wg(t,n,a),t=t.sibling}function Wg(t,n,a){switch(t.tag){case 26:zs(t,n,a),t.flags&Ps&&(t.memoizedState!==null?W1(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&$v(a,t)));break;case 5:zs(t,n,a),t.flags&Ps&&(t=t.stateNode,(n&335544128)===n&&$v(a,t));break;case 3:case 4:var r=Ai;Ai=il(t.stateNode.containerInfo),zs(t,n,a),Ai=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ps,Ps=16777216,zs(t,n,a),Ps=r):zs(t,n,a));break;case 30:if((t.flags&Ps)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(r,u)}zs(t,n,a);break;default:zs(t,n,a)}}function Yg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Qo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Zg(r,t)}Yg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)jg(t),t=t.sibling}function jg(t){switch(t.tag){case 0:case 11:case 15:Qo(t),t.flags&2048&&Wa(9,t,t.return);break;case 3:Qo(t);break;case 12:Qo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Cu(t)):Qo(t);break;default:Qo(t)}}function Cu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Zg(r,t)}Yg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Wa(8,n,n.return),Cu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Cu(n));break;default:Cu(n)}t=t.sibling}}function Zg(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Wa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Lo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var u=r.sibling,f=r.return;if(Bg(r),r===a){bn=null;break t}if(u!==null){u.return=f,bn=u;break t}bn=f}}}var GS={getCacheForType:function(t){var n=Cn(fn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(fn).controller.signal}},VS=typeof WeakMap=="function"?WeakMap:Map,Pe=0,Ye=null,Ee=null,Ae=0,Fe=0,ri=null,ja=!1,Ar=!1,Th=!1,ma=0,on=0,Za=0,Is=0,Du=0,oi=0,wr=0,Ko=null,Jn=null,bh=!1,Nu=0,Qg=0,Uu=1/0,Lu=null,Qa=null,sn=0,Ri=null,Bs=null,Wi=0,Ah=0,wh=null,Kg=null,Rr=null,Cr=null,Dr=null,Jo=0,Ou=null;function li(){return(Pe&2)!==0&&Ae!==0?Ae&-Ae:yt.T!==null?Ih():tt()}function Jg(){if(oi===0)if((Ae&536870912)===0||xe){var t=_s;_s<<=1,(_s&3932160)===0&&(_s=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function Nr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Uv(sa(t.memoizedProps,a))),Cr===null&&(Cr=[]),Cr.push(n.bind(null,r))}}function $n(t,n,a){(t===Ye&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)&&(Ur(t,0),Ka(t,Ae,oi,!1)),xs(t,a),((Pe&2)===0||t!==Ye)&&(t===Ye&&((Pe&2)===0&&(Is|=a),on===4&&Ka(t,Ae,oi,!1)),Yi(t))}function $g(t,n,a){if((Pe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Na(t,n),u=r?qS(t,n):Ch(t,n,!0),f=r;do{if(u===0){Ar&&!r&&Ka(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!kS(a)){u=Ch(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var T=t;u=Ko;var B=T.current.memoizedState.isDehydrated;if(B&&(Ur(T,_).flags|=256),_=Ch(T,_,!1),_!==2&&_!==6){if(Th&&!B){T.errorRecoveryDisabledLanes|=f,Is|=f,u=4;break t}f=Jn,Jn=u,f!==null&&(Jn===null?Jn=f:Jn.push.apply(Jn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Ur(t,0),Ka(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Ka(r,n,oi,!ja);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Nu+300-q(),10<u)){if(Ka(r,n,oi,!ja),ea(r,0,!0)!==0)break t;Wi=n,r.timeoutHandle=jh(tv.bind(null,r,a,Jn,Lu,bh,n,oi,Is,wr,ja,f,"Throttled",-0,0),u);break t}tv(r,a,Jn,Lu,bh,n,oi,Is,wr,ja,f,null,-0,0)}}break}while(!0);Yi(t)}function tv(t,n,a,r,u,f,_,T,B,J,rt,vt,j,at){t.timeoutHandle=-1;var Pt=n.subtreeFlags,Yt=(f&335544064)===f;if(vt=null,(Yt||Pt&8192||(Pt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},si=null,Wg(n,f,vt),Yt&&(Pt=vt,Yt=t.containerInfo,Yt=(Yt.nodeType===9?Yt:Yt.ownerDocument).__reactViewTransition,Yt!=null&&(Pt.count++,Pt.waitingForViewTransition=!0,Pt=rl.bind(Pt),Yt.finished.then(Pt,Pt))),Pt=(f&62914560)===f?Nu-q():(f&4194048)===f?Qg-q():0,Pt=Y1(vt,Pt),Pt!==null)){Wi=f,t.cancelPendingCommit=Pt(lv.bind(null,t,n,f,a,r,u,_,T,B,J,rt,vt,null,j,at)),Ka(t,f,_,!J);return}lv(t,n,f,a,r,u,_,T,B,J,rt,vt)}function kS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ii(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ka(t,n,a,r){n=yo(t,n),n&=~Du,n&=~Is,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-In(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Ul(t,a,n)}function Pu(){return(Pe&6)===0?($o(0),!1):!0}function Rh(){if(Ee!==null){if(Fe===0)var t=Ee.return;else t=Ee,ua=bs=null,zf(t),_r=null,zo=0,t=Ee;for(;t!==null;)Eg(t.alternate,t),t=t.return;Ee=null}}function Ur(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,d1(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Wi=0,Rh(),Ye=t,Ee=a=oa(t.current,null),Ae=n,Fe=0,ri=null,ja=!1,Ar=Na(t,n),Th=!1,wr=oi=Du=Is=Za=on=0,Jn=Ko=null,bh=!1,ma=yo(t,n),kl(),a}function ev(t,n){de=null,yt.H=pu,n===vr||n===tu?(n=l0(),Fe=3):n===Ef?(n=l0(),Fe=4):Fe=n===Kf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Ee===null&&(on=1,mu(t,mi(n,t.current)))}function nv(){var t=Dn.current;return t===null?!0:(Ae&4194048)===Ae?Fn===null:(Ae&62914560)===Ae||(Ae&536870912)!==0?t===Fn:!1}function iv(){var t=yt.H;return yt.H=pu,t===null?pu:t}function av(){var t=yt.A;return yt.A=GS,t}function zu(){on=4,ja||(Ae&4194048)!==Ae&&Dn.current!==null||(Ar=!0),(Za&134217727)===0&&(Is&134217727)===0||Ye===null||Ka(Ye,Ae,oi,!1)}function Ch(t,n,a){var r=Pe;Pe|=2;var u=iv(),f=av();(Ye!==t||Ae!==n)&&(Lu=null,Ur(t,n)),n=!1;var _=on;t:do try{if(Fe!==0&&Ee!==null){var T=Ee,B=ri;switch(Fe){case 8:Rh(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var J=Fe;if(Fe=0,ri=null,Lr(t,T,B,J),a&&Ar){_=0;break t}break;default:J=Fe,Fe=0,ri=null,Lr(t,T,B,J)}}XS(),_=on;break}catch(rt){ev(t,rt)}while(!0);return n&&t.shellSuspendCounter++,ua=bs=null,Pe=r,yt.H=u,yt.A=f,Ee===null&&(Ye=null,Ae=0,kl()),_}function XS(){for(;Ee!==null;)sv(Ee)}function qS(t,n){var a=Pe;Pe|=2;var r=iv(),u=av();Ye!==t||Ae!==n?(Lu=null,Uu=q()+500,Ur(t,n)):Ar=Na(t,n);t:do try{if(Fe!==0&&Ee!==null){n=Ee;var f=ri;e:switch(Fe){case 1:Fe=0,ri=null,Lr(t,n,f,1);break;case 2:case 9:if(r0(f)){Fe=0,ri=null,rv(n);break}n=function(){Fe!==2&&Fe!==9||Ye!==t||(Fe=7),Yi(t)},f.then(n,n);break t;case 3:Fe=7;break t;case 4:Fe=5;break t;case 7:r0(f)?(Fe=0,ri=null,rv(n)):(Fe=0,ri=null,Lr(t,n,f,7));break;case 5:var _=null;switch(Ee.tag){case 26:_=Ee.memoizedState;case 5:case 27:var T=Ee;if(_?Kv(_):T.stateNode.complete){Fe=0,ri=null;var B=T.sibling;if(B!==null)Ee=B;else{var J=T.return;J!==null?(Ee=J,Iu(J)):Ee=null}break e}}Fe=0,ri=null,Lr(t,n,f,5);break;case 6:Fe=0,ri=null,Lr(t,n,f,6);break;case 8:Rh(),on=6;break t;default:throw Error(s(462))}}WS();break}catch(rt){ev(t,rt)}while(!0);return ua=bs=null,yt.H=r,yt.A=u,Pe=a,Ee!==null?0:(Ye=null,Ae=0,kl(),on)}function WS(){for(;Ee!==null&&!ce();)sv(Ee)}function sv(t){var n=Sg(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Iu(t):Ee=n}function rv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=pg(a,n,n.pendingProps,n.type,void 0,Ae);break;case 11:n=pg(a,n,n.pendingProps,n.type.render,n.ref,Ae);break;case 5:zf(n);var r=n;r===En&&(xe?(Zl(r),r.tag===5&&r.stateNode!=null&&(Ze=r.stateNode)):(Zl(r),xe=!0));default:Eg(a,n),n=Ee=Zm(n,ma),n=Sg(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Iu(t):Ee=n}function Lr(t,n,a,r){ua=bs=null,zf(n),_r=null,zo=0;var u=n.return;try{if(LS(t,u,n,a,Ae)){on=1,mu(t,mi(a,t.current)),Ee=null;return}}catch(f){if(u!==null)throw Ee=u,f;on=1,mu(t,mi(a,t.current)),Ee=null;return}n.flags&32768?(xe||r===1?t=!0:Ar||(Ae&536870912)!==0?t=!1:(ja=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),ov(n,t)):Iu(n)}function Iu(t){var n=t;do{if((n.flags&32768)!==0){ov(n,ja);return}t=n.return;var a=IS(n.alternate,n,ma);if(a!==null){Ee=a;return}if(n=n.sibling,n!==null){Ee=n;return}Ee=n=t}while(n!==null);on===0&&(on=5)}function ov(t,n){do{var a=BS(t.alternate,t);if(a!==null){a.flags&=32767,Ee=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ee=t;return}Ee=t=a}while(t!==null);on=6,Ee=null}function lv(t,n,a,r,u,f,_,T,B,J,rt,vt){t.cancelPendingCommit=null;do Bu();while(sn!==0);if((Pe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===Ye&&(Ee=Ye=null,Ae=0),Bs=n,Ri=t,Wi=a,wh=u,Kg=r,YS(t,n,a,_,T,B,vt)}}function YS(t,n,a,r,u,f,_){var T=n.lanes|n.childLanes;if(Ah=T,T|=cf,Hc(t,a,T,r,u,f),Cr=null,(a&335544064)===a?(Dr=SS(t),r=10262):(Dr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,$S(Ht,function(){return Lh(),null})):(t.callbackNode=null,t.callbackPriority=0),Eu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null,u=Et.p,Et.p=2,f=Pe,Pe|=4;try{FS(t,n,a)}finally{Pe=f,Et.p=u,yt.T=r}}sn=1,Eu?Rr=x1(_,t.containerInfo,Dr,Dh,Nh,ZS,Uh,Lh,jS):(Dh(),Nh(),Uh())}function jS(t){if(sn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function ZS(){sn===3&&(sn=0,Xg(Bs,Ri),sn=4)}function Dh(){if(sn===1){sn=0;var t=Ri,n=Bs,a=Wi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=yt.T,yt.T=null;var u=Et.p;Et.p=2;var f=Pe;Pe|=4;try{jo=Au=!1,Vg(n,t,a),a=qh;var _=Fm(t.containerInfo),T=a.focusedElem,B=a.selectionRange;if(_!==T&&T&&T.ownerDocument&&Bm(T.ownerDocument.documentElement,T)){if(B!==null&&sf(T)){var J=B.start,rt=B.end;if(rt===void 0&&(rt=J),"selectionStart"in T)T.selectionStart=J,T.selectionEnd=Math.min(rt,T.value.length);else{var vt=T.ownerDocument||document,j=vt&&vt.defaultView||window;if(j.getSelection){var at=j.getSelection(),Pt=T.textContent.length,Yt=Math.min(B.start,Pt),pe=B.end===void 0?Yt:Math.min(B.end,Pt);!at.extend&&Yt>pe&&(_=pe,pe=Yt,Yt=_);var K=Im(T,Yt),k=Im(T,pe);if(K&&k&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==k.node||at.focusOffset!==k.offset)){var nt=vt.createRange();nt.setStart(K.node,K.offset),at.removeAllRanges(),Yt>pe?(at.addRange(nt),at.extend(k.node,k.offset)):(nt.setEnd(k.node,k.offset),at.addRange(nt))}}}}for(vt=[],at=T;at=at.parentNode;)at.nodeType===1&&vt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<vt.length;T++){var gt=vt[T];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Gr=!!Xh,qh=Xh=null}finally{Pe=f,Et.p=u,yt.T=r}}t.current=n,sn=2}}function Nh(){if(sn===2){sn=0;var t=Ri,n=Bs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=yt.T,yt.T=null;var r=Et.p;Et.p=2;var u=Pe;Pe|=4;try{zg(t,n.alternate,n)}finally{Pe=u,Et.p=r,yt.T=a}}sn=3}}function Uh(){if(sn===4||sn===3){sn=0;var t=Rr;Rr=null,ze();var n=Ri,a=Bs,r=Wi,u=Kg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?sn=5:(sn=0,Bs=Ri=null,uv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Qa=null),lt(r),a=a.stateNode,Je&&typeof Je.onCommitFiberRoot=="function")try{Je.onCommitFiberRoot(Re,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=yt.T,f=Et.p,Et.p=2,yt.T=null;try{for(var _=n.onRecoverableError,T=0;T<u.length;T++){var B=u[T];_(B.value,{componentStack:B.stack})}}finally{yt.T=a,Et.p=f}}if(u=Cr,_=Dr,Dr=null,u!==null&&(Cr=null,_===null&&(_=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(_),a!==void 0&&t.finished.finally(a);(Wi&3)!==0&&Bu(),Yi(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Ou?Jo++:(Jo=0,Ou=n):(Jo=0,Ou=null),$o(0)}}function uv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Lo(n)))}function Bu(){return Rr!==null&&(Rr.skipTransition(),Rr=null),Dh(),Nh(),Uh(),Lh()}function Lh(){if(sn!==5)return!1;var t=Ri,n=Ah;Ah=0;var a=lt(Wi),r=yt.T,u=Et.p;try{Et.p=32>a?32:a,yt.T=null,a=wh,wh=null;var f=Ri,_=Wi;if(sn=0,Bs=Ri=null,Wi=0,(Pe&6)!==0)throw Error(s(331));var T=Pe;if(Pe|=4,jg(f.current),qg(f,f.current,_,a),Pe=T,$o(0,!1),Je&&typeof Je.onPostCommitFiberRoot=="function")try{Je.onPostCommitFiberRoot(Re,f)}catch{}return!0}finally{Et.p=u,yt.T=r,uv(t,n)}}function cv(t,n,a){n=mi(a,n),n=Qf(t.stateNode,n,2),t=Va(t,n,2),t!==null&&(xs(t,2),Yi(t))}function He(t,n,a){if(t.tag===3)cv(t,t,a);else for(;n!==null;){if(n.tag===3){cv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Qa===null||!Qa.has(r))){t=mi(a,t),a=rg(2),r=Va(n,a,2),r!==null&&(og(a,r,n,t),xs(r,2),Yi(r));break}}n=n.return}}function Oh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new VS;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Th=!0,u.add(a),t=QS.bind(null,t,n,a),n.then(t,t))}function QS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Ye===t&&(Ae&a)===a&&((on===4||on===3&&(Ae&62914560)===Ae&&300>q()-Nu)&&(Pe&2)===0?Ur(t,0):Du|=a,wr===Ae&&(wr=0)),Yi(t)}function fv(t,n){n===0&&(n=Nl()),t=Ms(t,n),t!==null&&(xs(t,n),Yi(t))}function KS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),fv(t,a)}function JS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),fv(t,a)}function $S(t,n){return Vt(t,n)}var Or=null,Pr=null,Ph=!1,Fu=!1,zh=!1,Ja=0;function Yi(t){t!==Pr&&t.next===null&&(Pr===null?Or=Pr=t:Pr=Pr.next=t),Fu=!0,Ph||(Ph=!0,e1())}function $o(t,n){if(!zh&&Fu){zh=!0;do for(var a=!1,r=Or;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-In(42|t)+1)-1,f&=u&~(_&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,mv(r,f))}else f=Ae,f=ea(r,r===Ye?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Na(r,f)||(a=!0,mv(r,f));r=r.next}while(a);zh=!1}}function t1(){hv()}function hv(){Fu=Ph=!1;var t=0;Ja!==0&&h1()&&(t=Ja);for(var n=q(),a=null,r=Or;r!==null;){var u=r.next,f=dv(r,n);f===0?(r.next=null,a===null?Or=u:a.next=u,u===null&&(Pr=a)):(a=r,(t!==0||(f&3)!==0)&&(Fu=!0)),r=u}sn!==0&&sn!==5||$o(t),Ja!==0&&(Ja=0)}function dv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-In(f),T=1<<_,B=u[_];B===-1?((T&a)===0||(T&r)!==0)&&(u[_]=Fc(T,n)):B<=n&&(t.expiredLanes|=T),f&=~T}if(n=Ye,a=Ae,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Fe===2||Fe===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&me(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Na(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&me(r),lt(a)){case 2:case 8:a=Tt;break;case 32:a=Ht;break;case 268435456:a=fe;break;default:a=Ht}return r=pv.bind(null,t),a=Vt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&me(r),t.callbackPriority=2,t.callbackNode=null,2}function pv(t,n){if(sn!==0&&sn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Bu()&&t.callbackNode!==a)return null;var r=Ae;return r=ea(t,t===Ye?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:($g(t,r,n),dv(t,q()),t.callbackNode!=null&&t.callbackNode===a?pv.bind(null,t):null)}function mv(t,n){if(Bu())return null;$g(t,n,!0)}function e1(){p1(function(){(Pe&6)!==0?Vt(ft,t1):hv()})}function Ih(){if(Ja===0){var t=Rs;t===0&&(t=vs,vs<<=1,(vs&261888)===0&&(vs=256)),Ja=t}return Ja}function gv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Pl(t)}function n1(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=gv((u[zt]||null).action),_=r.submitter;_&&(n=(n=_[zt]||null)?gv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var T=new Fl("action","action",null,r,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ja!==0){var B=new FormData(u,_);qf(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(T.preventDefault(),B=new FormData(u,_),qf(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var Bh=0;Bh<uf.length;Bh++){var Fh=uf[Bh],i1=Fh.toLowerCase(),a1=Fh[0].toUpperCase()+Fh.slice(1);Ti(i1,"on"+a1)}Ti(Vm,"onAnimationEnd"),Ti(km,"onAnimationIteration"),Ti(Xm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(dS,"onTransitionRun"),Ti(pS,"onTransitionStart"),Ti(mS,"onTransitionCancel"),Ti(qm,"onTransitionEnd"),gn("onMouseEnter",["mouseout","mouseover"]),gn("onMouseLeave",["mouseout","mouseover"]),gn("onPointerEnter",["pointerout","pointerover"]),gn("onPointerLeave",["pointerout","pointerover"]),cn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),cn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),cn("onBeforeInput",["compositionend","keypress","textInput","paste"]),cn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),cn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),s1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function vv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],B=T.instance,J=T.currentTarget;if(T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=J;try{f(u)}catch(rt){Vl(rt)}u.currentTarget=null,f=B}else for(_=0;_<r.length;_++){if(T=r[_],B=T.instance,J=T.currentTarget,T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=J;try{f(u)}catch(rt){Vl(rt)}u.currentTarget=null,f=B}}}}function Te(t,n){var a=n[re];a===void 0&&(a=n[re]=new Set);var r=t+"__bubble";a.has(r)||(_v(n,t,2,!1),a.add(r))}function Hh(t,n,a){var r=0;n&&(r|=4),_v(a,t,r,n)}var Hu="_reactListening"+Math.random().toString(36).slice(2);function Gh(t){if(!t[Hu]){t[Hu]=!0,Ua.forEach(function(a){a!=="selectionchange"&&(s1.has(a)||Hh(a,!1,t),Hh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Hu]||(n[Hu]=!0,Hh("selectionchange",!1,n))}}function _v(t,n,a,r){switch(o_(n)){case 2:var u=K1;break;case 8:u=J1;break;default:u=od}a=u.bind(null,n,a,t),u=void 0,!jc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Vh(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===u)break;if(_===4)for(_=r.return;_!==null;){var B=_.tag;if((B===3||B===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;T!==null;){if(_=Qt(T),_===null)return;if(B=_.tag,B===5||B===6||B===26||B===27){r=f=_;continue t}T=T.parentNode}}r=r.return}_m(function(){var J=f,rt=Wc(a),vt=[];t:{var j=Wm.get(t);if(j!==void 0){var at=Fl,Pt=t;switch(t){case"keypress":if(Il(a)===0)break t;case"keydown":case"keyup":at=ky;break;case"focusin":Pt="focus",at=Jc;break;case"focusout":Pt="blur",at=Jc;break;case"beforeblur":case"afterblur":at=Jc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=Sm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Ny;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=jy;break;case Vm:case km:case Xm:at=Oy;break;case qm:at=Qy;break;case"scroll":case"scrollend":at=Cy;break;case"wheel":at=Jy;break;case"copy":case"cut":case"paste":at=zy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Em;break;case"submit":at=Wy;break;case"toggle":case"beforetoggle":at=tS}var Yt=(n&4)!==0,pe=!Yt&&(t==="scroll"||t==="scrollend"),K=Yt?j!==null?j+"Capture":null:j;Yt=[];for(var k=J,nt;k!==null;){var gt=k;if(nt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||nt===null||K===null||(gt=Mo(k,K),gt!=null&&Yt.push(el(k,gt,nt))),pe)break;k=k.return}0<Yt.length&&(j=new at(j,Pt,null,a,rt),vt.push({event:j,listeners:Yt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",j=t==="mouseout"||t==="pointerout",at&&a!==qc&&(Pt=a.relatedTarget||a.fromElement)&&(Qt(Pt)||Pt[ie]))break t;(j||at)&&(Pt=rt.window===rt?rt:(at=rt.ownerDocument)?at.defaultView||at.parentWindow:window,j?(at=a.relatedTarget||a.toElement,j=J,at=at?Qt(at):null,at!==null&&(pe=c(at),Yt=at.tag,at!==pe||Yt!==5&&Yt!==27&&Yt!==6)&&(at=null)):(j=null,at=J),j!==at&&(Yt=Sm,gt="onMouseLeave",K="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(Yt=Em,gt="onPointerLeave",K="onPointerEnter",k="pointer"),pe=j==null?Pt:be(j),nt=at==null?Pt:be(at),Pt=new Yt(gt,k+"leave",j,a,rt),Pt.target=pe,Pt.relatedTarget=nt,gt=null,Qt(rt)===J&&(Yt=new Yt(K,k+"enter",at,a,rt),Yt.target=nt,Yt.relatedTarget=pe,gt=Yt),pe=gt,Yt=j&&at?I(j,at,r1):null,j!==null&&xv(vt,Pt,j,Yt,!1),at!==null&&pe!==null&&xv(vt,pe,at,Yt,!0)))}t:{if(j=J?be(J):window,at=j.nodeName&&j.nodeName.toLowerCase(),at==="select"||at==="input"&&j.type==="file")var Xt=Nm;else if(Cm(j))if(Um)Xt=cS;else{Xt=lS;var we=oS}else at=j.nodeName,!at||at.toLowerCase()!=="input"||j.type!=="checkbox"&&j.type!=="radio"?J&&Xc(J.elementType)&&(Xt=Nm):Xt=uS;if(Xt&&(Xt=Xt(t,J))){Dm(vt,Xt,a,rt);break t}we&&we(t,j,J)}switch(we=J?be(J):window,t){case"focusin":(Cm(we)||we.contentEditable==="true")&&(ur=we,rf=J,Do=null);break;case"focusout":Do=rf=ur=null;break;case"mousedown":of=!0;break;case"contextmenu":case"mouseup":case"dragend":of=!1,Hm(vt,a,rt);break;case"selectionchange":if(hS)break;case"keydown":case"keyup":Hm(vt,a,rt)}var Kt;if(tf)t:{switch(t){case"compositionstart":var se="onCompositionStart";break t;case"compositionend":se="onCompositionEnd";break t;case"compositionupdate":se="onCompositionUpdate";break t}se=void 0}else lr?wm(t,a)&&(se="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(se="onCompositionStart");se&&(Tm&&a.locale!=="ko"&&(lr||se!=="onCompositionStart"?se==="onCompositionEnd"&&lr&&(Kt=xm()):(La=rt,Zc="value"in La?La.value:La.textContent,lr=!0)),we=Gu(J,se),0<we.length&&(se=new Mm(se,t,null,a,rt),vt.push({event:se,listeners:we}),Kt?se.data=Kt:(Kt=Rm(a),Kt!==null&&(se.data=Kt)))),(Kt=nS?iS(t,a):aS(t,a))&&(se=Gu(J,"onBeforeInput"),0<se.length&&(we=new Mm("onBeforeInput","beforeinput",null,a,rt),vt.push({event:we,listeners:se}),we.data=Kt)),n1(vt,t,J,a,rt)}vv(vt,n)})}function el(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Gu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Mo(t,a),u!=null&&r.unshift(el(t,u,f)),u=Mo(t,n),u!=null&&r.push(el(t,u,f))),t.tag===3)return r;t=t.return}return[]}function r1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function xv(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var T=a,B=T.alternate,J=T.stateNode;if(T=T.tag,B!==null&&B===r)break;T!==5&&T!==26&&T!==27||J===null||(B=J,u?(J=Mo(a,f),J!=null&&_.unshift(el(a,J,B))):u||(J=Mo(a,f),J!=null&&_.push(el(a,J,B)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var o1=/\r\n?/g,l1=/\u0000|\uFFFD/g;function yv(t){return(typeof t=="string"?t:""+t).replace(o1,`
`).replace(l1,"")}function Sv(t,n){return n=yv(n),yv(t)===n}function Ge(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||sr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&sr(t,""+r);else return;break;case"className":Ol(t,"class",r);break;case"tabIndex":Ol(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ol(t,a,r);break;case"style":gm(t,r,f);return;case"data":if(n!=="object"){Ol(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Pl(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Ge(t,n,"name",u.name,u,null),Ge(t,n,"formEncType",u.formEncType,u,null),Ge(t,n,"formMethod",u.formMethod,u,null),Ge(t,n,"formTarget",u.formTarget,u,null)):(Ge(t,n,"encType",u.encType,u,null),Ge(t,n,"method",u.method,u,null),Ge(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Pl(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ii);return;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Pl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Te("beforetoggle",t),Te("toggle",t),Ll(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ll(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wy.get(a)||a,Ll(t,a,r);else return}Le=!0}function kh(t,n,a,r,u,f){switch(a){case"style":gm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")sr(t,r);else if(typeof r=="number"||typeof r=="bigint")sr(t,""+r);else return;break;case"onScroll":r!=null&&Te("scroll",t);return;case"onScrollEnd":r!=null&&Te("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!We.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[zt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Le=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Ll(t,a,r)}return}Le=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Te("error",t),Te("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,f,_,a,null)}}u&&Ge(t,n,"srcSet",a.srcSet,a,null),r&&Ge(t,n,"src",a.src,a,null);return;case"input":Te("invalid",t);var T=f=_=u=null,B=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":u=rt;break;case"type":_=rt;break;case"checked":B=rt;break;case"defaultChecked":J=rt;break;case"value":f=rt;break;case"defaultValue":T=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:Ge(t,n,r,rt,a,null)}}hm(t,f,T,B,J,_,u,!1);return;case"select":Te("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Ge(t,n,u,T,a,null)}n=f,a=_,t.multiple=!!r,n!=null?ar(t,!!r,n,!1):a!=null&&ar(t,!!r,a,!0);return;case"textarea":Te("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(T=a[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Ge(t,n,_,T,a,null)}pm(t,r,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ge(t,n,B,r,a,null)}return;case"dialog":Te("beforetoggle",t),Te("toggle",t),Te("cancel",t),Te("close",t);break;case"iframe":case"object":Te("load",t);break;case"video":case"audio":for(r=0;r<tl.length;r++)Te(tl[r],t);break;case"image":Te("error",t),Te("load",t);break;case"details":Te("toggle",t);break;case"embed":case"source":case"link":Te("error",t),Te("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ge(t,n,J,r,a,null)}return;default:if(Xc(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&kh(t,n,rt,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Ge(t,n,T,r,a,null))}var u1={};function c1(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,T=null,B=null,J=null,rt=null;for(at in a){var vt=a[at];if(a.hasOwnProperty(at)&&vt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":B=vt;default:r.hasOwnProperty(at)||Ge(t,n,at,null,r,vt)}}for(var j in r){var at=r[j];if(vt=a[j],r.hasOwnProperty(j)&&(at!=null||vt!=null))switch(j){case"type":at!==vt&&(Le=!0),f=at;break;case"name":at!==vt&&(Le=!0),u=at;break;case"checked":at!==vt&&(Le=!0),J=at;break;case"defaultChecked":at!==vt&&(Le=!0),rt=at;break;case"value":at!==vt&&(Le=!0),_=at;break;case"defaultValue":at!==vt&&(Le=!0),T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==vt&&Ge(t,n,j,at,r,vt)}}Vc(t,_,T,B,J,rt,f,u);return;case"select":at=_=T=j=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":at=B;default:r.hasOwnProperty(f)||Ge(t,n,f,null,r,B)}for(u in r)if(f=r[u],B=a[u],r.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(Le=!0),j=f;break;case"defaultValue":f!==B&&(Le=!0),T=f;break;case"multiple":f!==B&&(Le=!0),_=f;default:f!==B&&Ge(t,n,u,f,r,B)}n=T,a=_,r=at,j!=null?ar(t,!!a,j,!1):!!r!=!!a&&(n!=null?ar(t,!!a,n,!0):ar(t,!!a,a?[]:"",!1));return;case"textarea":at=j=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Ge(t,n,T,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Le=!0),j=u;break;case"defaultValue":u!==f&&(Le=!0),at=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Ge(t,n,_,u,r,f)}dm(t,j,at);return;case"option":for(var Pt in a)if(j=a[Pt],a.hasOwnProperty(Pt)&&j!=null&&!r.hasOwnProperty(Pt))switch(Pt){case"selected":t.selected=!1;break;default:Ge(t,n,Pt,null,r,j)}for(B in r)if(j=r[B],at=a[B],r.hasOwnProperty(B)&&j!==at&&(j!=null||at!=null))switch(B){case"selected":j!==at&&(Le=!0),t.selected=j&&typeof j!="function"&&typeof j!="symbol";break;default:Ge(t,n,B,j,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Yt in a)j=a[Yt],a.hasOwnProperty(Yt)&&j!=null&&!r.hasOwnProperty(Yt)&&Ge(t,n,Yt,null,r,j);for(J in r)if(j=r[J],at=a[J],r.hasOwnProperty(J)&&j!==at&&(j!=null||at!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(j!=null)throw Error(s(137,n));break;default:Ge(t,n,J,j,r,at)}return;default:if(Xc(n)){for(var pe in a)j=a[pe],a.hasOwnProperty(pe)&&j!==void 0&&!r.hasOwnProperty(pe)&&kh(t,n,pe,void 0,r,j);for(rt in r)j=r[rt],at=a[rt],!r.hasOwnProperty(rt)||j===at||j===void 0&&at===void 0||kh(t,n,rt,j,r,at);return}}for(var K in a)j=a[K],a.hasOwnProperty(K)&&j!=null&&!r.hasOwnProperty(K)&&Ge(t,n,K,null,r,j);for(vt in r)j=r[vt],at=a[vt],!r.hasOwnProperty(vt)||j===at||j==null&&at==null||Ge(t,n,vt,j,r,at)}function Mv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function f1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,T=u.duration;if(f&&T&&Mv(_)){for(_=0,T=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],J=B.startTime;if(J>T)break;var rt=B.transferSize,vt=B.initiatorType;rt&&Mv(vt)&&(B=B.responseEnd,_+=rt*(B<T?1:(T-J)/(B-J)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xh=null,qh=null;function nl(t){return t.nodeType===9?t:t.ownerDocument}function Ev(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Tv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function bv(t,n,a,r){return a=nl(a).createElement(t),a[Ut]=r,a[zt]=n,Ln(a,t,n),$e(a),a}function Wh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Yh=null;function h1(){var t=window.event;return t&&t.type==="popstate"?t===Yh?!1:(Yh=t,!0):(Yh=null,!1)}var jh=typeof setTimeout=="function"?setTimeout:void 0,d1=typeof clearTimeout=="function"?clearTimeout:void 0,Av=typeof Promise=="function"?Promise:void 0,wv=typeof requestAnimationFrame=="function"?requestAnimationFrame:jh,p1=typeof queueMicrotask=="function"?queueMicrotask:typeof Av<"u"?function(t){return Av.resolve(null).then(t).catch(m1)}:jh;function m1(t){setTimeout(function(){throw t})}function $a(t){return t==="head"}function Rv(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Vr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")nd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,nd(a);for(var f=a.firstChild;f;){var _=f.nextSibling,T=f.nodeName;f[je]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&nd(t.ownerDocument.body);a=u}while(a);Vr(n)}function Cv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Dv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Nv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function g1(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Zh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return g1(n,a,t)}function v1(t){return t.documentElement.clientHeight}function _1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function x1(t,n,a,r,u,f,_,T,B){var J=n.nodeType===9?n:n.ownerDocument;try{var rt=J.startViewTransition({update:function(){var j=J.defaultView,at=j.navigation&&j.navigation.transition,Pt=J.fonts.status;r();var Yt=[];if(Pt==="loaded"&&(v1(J),J.fonts.status==="loading"&&Yt.push(J.fonts.ready)),Pt=Yt.length,t!==null)for(var pe=t.suspenseyImages,K=0,k=0;k<pe.length;k++){var nt=pe[k];if(!nt.complete){var gt=nt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<j.innerHeight&&gt.left<j.innerWidth){if(K+=Jv(nt),K>Xu){Yt.length=Pt;break}nt=new Promise(_1.bind(nt)),Yt.push(nt)}}}if(0<Yt.length)return j=Promise.race([Promise.all(Yt),new Promise(function(Xt){return setTimeout(Xt,500)})]).then(u,u),(at?Promise.allSettled([at.finished,j]):j).then(f,f);if(u(),at)return at.finished.then(f,f);f()},types:a});J.__reactViewTransition=rt;var vt=[];return rt.ready.then(function(){for(var j=J.documentElement.getAnimations({subtree:!0}),at=0;at<j.length;at++){var Pt=j[at],Yt=Pt.effect,pe=Yt.pseudoElement;if(pe!=null&&pe.startsWith("::view-transition")){vt.push(Pt),Pt=Yt.getKeyframes();for(var K=pe=void 0,k=!0,nt=0;nt<Pt.length;nt++){var gt=Pt[nt],Xt=gt.width;if(pe===void 0)pe=Xt;else if(pe!==Xt){k=!1;break}if(Xt=gt.height,K===void 0)K=Xt;else if(K!==Xt){k=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}k&&pe!==void 0&&K!==void 0&&(Yt.setKeyframes(Pt),k=getComputedStyle(Yt.target,Yt.pseudoElement),k.width!==pe||k.height!==K)&&(k=Pt[0],k.width=pe,k.height=K,k=Pt[Pt.length-1],k.width=pe,k.height=K,Yt.setKeyframes(Pt))}}_()},function(j){J.__reactViewTransition===rt&&(J.__reactViewTransition=null);try{if(typeof j=="object"&&j!==null)switch(j.name){case"InvalidStateError":(j.message==="View transition was skipped because document visibility state is hidden."||j.message==="Skipping view transition because document visibility state has become hidden."||j.message==="Skipping view transition because viewport size changed."||j.message==="Transition was aborted because of invalid state")&&(j=null)}j!==null&&B(j)}finally{r(),u(),_()}}),rt.finished.finally(function(){for(var j=0;j<vt.length;j++)vt[j].cancel();J.__reactViewTransition===rt&&(J.__reactViewTransition=null),T()}),rt}catch{return r(),u(),_(),null}}function Fs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Fs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Fs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Fs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Uv(t){return{name:t,group:new Fs("group",t),imagePair:new Fs("image-pair",t),old:new Fs("old",t),new:new Fs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Ov(f,t,n,a)===-1){var _=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(B){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=zr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),g(this._fragmentFiber.child,!1,y1,t,T,r)}this._eventListeners=f}};function y1(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Ov(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=zr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,S1,t,a,u),r.splice(n,1),f!==null&&f()}};function S1(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function zr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Lv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Ov(t,n,a,r){if(t.length===0)return-1;r=Lv(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Lv(f.optionsOrUseCapture)===r)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,zr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,zr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Pv,t,void 0,void 0)};function Pv(t,n){return t.tag===6?!1:(t=M(t),L1(t,n))}ui.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Qh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Pv(n[a],t);a--);};function Qh(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=nl(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,M1,t,void 0,void 0))};function M1(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,E1,t,void 0,void 0)};function E1(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,T1,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function T1(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ci=[],Kh=!1;function b1(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),Kh||(Kh=!0,O1(function(){Kh=!1;var r=Ci;Ci=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,A1,t,void 0,void 0),t};function A1(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Qh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),B=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||B||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||w1(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function w1(t,n,a,r,u){var f=Qt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=I(a,f,H),n===null?n=!1:(g(n,!0,U,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=I(r,f,H),n===null?n=!1:(g(n,!0,C,f,r),f=y,L=y=null,n=f!==null)),n):!1}function zv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Qh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),zv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),zv(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function R1(t,n){return t=M(t),Iv(t,n),!1}function Iv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Bv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,T=0;T<Ci.length;T++){var B=Ci[T];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Ci[_++]=B)}Ci.length=_,f.observe(t)}),Iv(t,n))}function C1(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,zr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?b1(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Jh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Jh(a),Me(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function D1(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[je])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function N1(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Fv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function $h(t){return t.data==="$?"||t.data==="$~"}function td(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function U1(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ed=null;function Hv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Gv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function L1(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function O1(t){wv(function(){wv(function(n){return t(n)})})}function Vv(t,n,a){switch(n=nl(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function kv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Ge(t,n,r,null,u1,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),Me(t)}function nd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Me(t)}var Si=new Map,Xv=new Set;function il(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=Et.d;Et.d={f:P1,r:z1,D:I1,C:B1,L:F1,m:H1,X:V1,S:G1,M:k1};function P1(){var t=ga.f(),n=Pu();return t||n}function z1(t){var n=nn(t);n!==null&&n.tag===5&&n.type==="form"?W0(n):ga.r(t)}var Ir=typeof document>"u"?null:document;function qv(t,n,a){var r=Ir;if(r&&typeof n=="string"&&n){var u=di(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Xv.has(u)||(Xv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Ln(n,"link",t),$e(n),r.head.appendChild(n)))}}function I1(t){ga.D(t),qv("dns-prefetch",t,null)}function B1(t,n){ga.C(t,n),qv("preconnect",t,n)}function F1(t,n,a){ga.L(t,n,a);var r=Ir;if(r&&t&&n){var u='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+di(a.imageSizes)+'"]')):u+='[href="'+di(t)+'"]';var f=u;switch(n){case"style":f=Br(t);break;case"script":f=Fr(t)}if(!(Si.has(f)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(al(f))||n==="script"&&r.querySelector(sl(f))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[qe]=!0,_.onload=_.onerror=function(){Bn(_)}),$e(_),r.head.appendChild(_)}}}function H1(t,n){ga.m(t,n);var a=Ir;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+di(r)+'"][href="'+di(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Fr(t)}if(!Si.has(f)&&(t=z({rel:"modulepreload",href:t},n),Si.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(sl(f)))return}r=a.createElement("link"),Ln(r,"link",t),$e(r),a.head.appendChild(r)}}}function G1(t,n,a){ga.S(t,n,a);var r=Ir;if(r&&t){var u=Mn(r).hoistableStyles,f=Br(t);n=n||"default";var _=u.get(f);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(al(f)))T.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(f))&&id(t,a);var B=_=r.createElement("link");$e(B),Ln(B,"link",t),B._p=new Promise(function(J,rt){B.onload=J,B.onerror=rt}),B.addEventListener("load",function(){T.loading|=1}),B.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Vu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},u.set(f,_)}}}function V1(t,n){ga.X(t,n);var a=Ir;if(a&&t){var r=Mn(a).hoistableScripts,u=Fr(t),f=r.get(u);f||(f=a.querySelector(sl(u)),f||(t=z({src:t,async:!0},n),(n=Si.get(u))&&ad(t,n),f=a.createElement("script"),$e(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function k1(t,n){ga.M(t,n);var a=Ir;if(a&&t){var r=Mn(a).hoistableScripts,u=Fr(t),f=r.get(u);f||(f=a.querySelector(sl(u)),f||(t=z({src:t,async:!0,type:"module"},n),(n=Si.get(u))&&ad(t,n),f=a.createElement("script"),$e(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Wv(t,n,a,r){var u=(u=P.current)?il(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Br(a.href),n=Mn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Br(a.href);var f=Mn(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(al(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Si.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,f)),X1(u,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Fr(a),n=Mn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Br(t){return'href="'+di(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function Yv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function X1(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[qe]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[qe]=!0,n.onload=n.onerror=Bn.bind(null,n),Ln(n,"link",a),$e(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Fr(t){return'[src="'+di(t)+'"]'}function sl(t){return"script[async]"+t}function jv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(r)return n.instance=r,$e(r),r;var u=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),$e(r),Ln(r,"style",u),Vu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Br(a.href);var f=t.querySelector(al(u));if(f)return n.state.loading|=4,n.instance=f,$e(f),f;r=Yv(a),(u=Si.get(u))&&id(r,u),f=(t.ownerDocument||t).createElement("link"),$e(f);var _=f;return _._p=new Promise(function(T,B){_.onload=T,_.onerror=B}),Ln(f,"link",r),n.state.loading|=4,Vu(f,a.precedence,t),n.instance=f;case"script":return f=Fr(a.src),(u=t.querySelector(sl(f)))?(n.instance=u,$e(u),u):(r=a,(u=Si.get(f))&&(r=z({},a),ad(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),$e(u),Ln(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Vu(r,a.precedence,t));return n.instance}function Vu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function id(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function ad(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var ku=null;function Zv(t,n,a){if(ku===null){var r=new Map,u=ku=new Map;u.set(a,r)}else u=ku,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[je]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var T=r.get(_);T?T.push(f):r.set(_,[f])}}return r}function sd(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function q1(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Qv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Kv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Jv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $v(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Jv(n),t.suspenseyImages.push(n)),t=j1.bind(t),n.decode().then(t,t))}function W1(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Br(r.href),f=n.querySelector(al(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=rl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,$e(f);return}f=n.ownerDocument||n,r=Yv(r),(u=Si.get(u))&&id(r,u),f=f.createElement("link"),$e(f);var _=f;_._p=new Promise(function(T,B){_.onload=T,_.onerror=B}),Ln(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=rl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Xu=0;function Y1(t,n){return t.stylesheets&&t.count===0&&Wu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Wu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Xu===0&&(Xu=62500*f1());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Wu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Xu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function t_(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Wu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function rl(){this.count--,t_(this)}function j1(){this.imgCount--,t_(this)}var qu=null;function Wu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,qu=new Map,n.forEach(Z1,t),qu=null,rl.call(t))}function Z1(t,n){if(!(n.state.loading&4)){var a=qu.get(t);if(a)var r=a.get(null);else{a=new Map,qu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=rl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Hr={$$typeof:ct,Provider:null,Consumer:null,_currentValue:ae,_currentValue2:ae,_threadCount:0};function Q1(t,n,a,r,u,f,_,T,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=So(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=So(0),this.hiddenUpdates=So(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function e_(t,n,a,r,u,f,_,T,B,J,rt,vt){return t=new Q1(t,n,a,_,B,J,rt,vt,T),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=yf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Tf(f),t}function n_(t){return t?(t=hr,t):hr}function i_(t,n,a,r,u,f){u=n_(u),r.context===null?r.context=u:r.pendingContext=u,r=Ga(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Va(t,r,n),a!==null&&($n(a,t,n),Io(a,t,n))}function a_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function rd(t,n){a_(t,n),(t=t.alternate)&&a_(t,n)}function s_(t){if(t.tag===13||t.tag===31){var n=Ms(t,67108864);n!==null&&$n(n,t,67108864),rd(t,67108864)}}function r_(t){if(t.tag===13||t.tag===31){var n=li();n=ot(n);var a=Ms(t,n);a!==null&&$n(a,t,n),rd(t,n)}}var Gr=!0;function K1(t,n,a,r){var u=yt.T;yt.T=null;var f=Et.p;try{Et.p=2,od(t,n,a,r)}finally{Et.p=f,yt.T=u}}function J1(t,n,a,r){var u=yt.T;yt.T=null;var f=Et.p;try{Et.p=8,od(t,n,a,r)}finally{Et.p=f,yt.T=u}}function od(t,n,a,r){if(Gr){var u=ld(r);if(u===null)Vh(t,n,r,Yu,a),l_(t,r);else if(tM(u,t,n,a,r))r.stopPropagation();else if(l_(t,r),n&4&&-1<$1.indexOf(t)){for(;u!==null;){var f=nn(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=zi(f.pendingLanes);if(_!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var B=1<<31-In(_);T.entanglements[1]|=B,_&=~B}Yi(f),(Pe&6)===0&&(Uu=q()+500,$o(0))}}break;case 31:case 13:T=Ms(f,2),T!==null&&$n(T,f,2),Pu(),rd(f,2)}if(f=ld(r),f===null&&Vh(t,n,r,Yu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Vh(t,n,r,null,a)}}function ld(t){return t=Wc(t),ud(t)}var Yu=null;function ud(t){if(Yu=null,t=Qt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Yu=t,null}function o_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(It()){case ft:return 2;case Tt:return 8;case Ht:case Gt:return 32;case fe:return 268435456;default:return 32}default:return 32}}var cd=!1,ts=null,es=null,ns=null,ol=new Map,ll=new Map,is=[],$1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function l_(t,n){switch(t){case"focusin":case"focusout":ts=null;break;case"dragenter":case"dragleave":es=null;break;case"mouseover":case"mouseout":ns=null;break;case"pointerover":case"pointerout":ol.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(n.pointerId)}}function ul(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=nn(n),n!==null&&s_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function tM(t,n,a,r,u){switch(n){case"focusin":return ts=ul(ts,t,n,a,r,u),!0;case"dragenter":return es=ul(es,t,n,a,r,u),!0;case"mouseover":return ns=ul(ns,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return ol.set(f,ul(ol.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,ll.set(f,ul(ll.get(f)||null,t,n,a,r,u)),!0}return!1}function u_(t){var n=Qt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,At(t.priority,function(){r_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,At(t.priority,function(){r_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ju(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ld(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);qc=r,a.target.dispatchEvent(r),qc=null}else return n=nn(a),n!==null&&s_(n),t.blockedOn=a,!1;n.shift()}return!0}function c_(t,n,a){ju(t)&&a.delete(n)}function eM(){cd=!1,ts!==null&&ju(ts)&&(ts=null),es!==null&&ju(es)&&(es=null),ns!==null&&ju(ns)&&(ns=null),ol.forEach(c_),ll.forEach(c_)}function Zu(t,n){t.blockedOn===n&&(t.blockedOn=null,cd||(cd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,eM)))}var Qu=null;function f_(t){Qu!==t&&(Qu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Qu===t&&(Qu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(ud(r||a)===null)continue;break}var f=nn(a);f!==null&&(t.splice(n,3),n-=3,qf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Vr(t){function n(B){return Zu(B,t)}ts!==null&&Zu(ts,t),es!==null&&Zu(es,t),ns!==null&&Zu(ns,t),ol.forEach(n),ll.forEach(n);for(var a=0;a<is.length;a++){var r=is[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<is.length&&(a=is[0],a.blockedOn===null);)u_(a),a.blockedOn===null&&is.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[zt]||null;if(typeof f=="function")_||f_(a);else if(_){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[zt]||null)T=_.formAction;else if(ud(u)!==null)continue}else T=_.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),f_(a)}}}function h_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function fd(t){this._internalRoot=t}Ku.prototype.render=fd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();i_(a,r,t,n,null,null)},Ku.prototype.unmount=fd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;i_(t.current,2,null,t,null,null),Pu(),n[ie]=null}};function Ku(t){this._internalRoot=t}Ku.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<is.length&&n!==0&&n<is[a].priority;a++);is.splice(a,0,t),a===0&&u_(t)}};var d_=e.version;if(d_!=="19.3.1")throw Error(s(527,d_,"19.3.1"));Et.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=v(n),t=t!==null?m(t):null,t=t===null?null:t.stateNode,t};var nM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:yt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ju.isDisabled&&Ju.supportsFiber)try{Re=Ju.inject(nM),Je=Ju}catch{}}return fl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=ng,f=ig,_=ag;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=e_(t,1,!1,null,null,a,r,null,u,f,_,h_),t[ie]=n.current,Gh(t),new fd(n)},fl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=ng,_=ig,T=ag,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=e_(t,1,!0,n,a??null,r,u,B,f,_,T,h_),n.context=n_(null),a=n.current,r=li(),r=ot(r),u=Ga(r),u.callback=null,Va(a,u,r),a=r,n.current.lanes=a,xs(n,a),Yi(n),t[ie]=n.current,Gh(t),new Ku(n)},fl.version="19.3.1",fl}var E_;function pM(){if(E_)return pd.exports;E_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),pd.exports=dM(),pd.exports}var mM=pM();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qp="172",gM=0,T_=1,vM=2,Ix=1,Bx=2,Ea=3,ms=0,ei=1,Ta=2,ds=0,ro=1,b_=2,A_=3,w_=4,_M=5,Ys=100,xM=101,yM=102,SM=103,MM=104,EM=200,TM=201,bM=202,AM=203,ep=204,np=205,wM=206,RM=207,CM=208,DM=209,NM=210,UM=211,LM=212,OM=213,PM=214,ip=0,ap=1,sp=2,uo=3,rp=4,op=5,lp=6,up=7,Fx=0,zM=1,IM=2,ps=0,BM=1,FM=2,HM=3,Hx=4,GM=5,VM=6,kM=7,Gx=300,co=301,fo=302,cp=303,fp=304,Pc=306,$s=1e3,Zs=1001,hp=1002,Pi=1003,XM=1004,tc=1005,Zi=1006,_d=1007,Qs=1008,Da=1009,Vx=1010,kx=1011,Ml=1012,Wp=1013,tr=1014,Aa=1015,bl=1016,Yp=1017,jp=1018,ho=1020,Xx=35902,qx=1021,Wx=1022,Oi=1023,Yx=1024,jx=1025,oo=1026,po=1027,Zx=1028,Zp=1029,Qx=1030,Qp=1031,Kp=1033,Tc=33776,bc=33777,Ac=33778,wc=33779,dp=35840,pp=35841,mp=35842,gp=35843,vp=36196,_p=37492,xp=37496,yp=37808,Sp=37809,Mp=37810,Ep=37811,Tp=37812,bp=37813,Ap=37814,wp=37815,Rp=37816,Cp=37817,Dp=37818,Np=37819,Up=37820,Lp=37821,Rc=36492,Op=36494,Pp=36495,Kx=36283,zp=36284,Ip=36285,Bp=36286,qM=3200,WM=3201,Jx=0,YM=1,hs="",Pn="srgb",mo="srgb-linear",Nc="linear",ke="srgb",kr=7680,R_=519,jM=512,ZM=513,QM=514,$x=515,KM=516,JM=517,$M=518,tE=519,C_=35044,D_="300 es",wa=2e3,Uc=2001;class vo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xd=Math.PI/180,Fp=180/Math.PI;function Al(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Hn[o&255]+Hn[o>>8&255]+Hn[o>>16&255]+Hn[o>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[i&63|128]+Hn[i>>8&255]+"-"+Hn[i>>16&255]+Hn[i>>24&255]+Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]).toLowerCase()}function ye(o,e,i){return Math.max(e,Math.min(i,o))}function eE(o,e){return(o%e+e)%e}function yd(o,e,i){return(1-i)*o+i*e}function hl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class qt{constructor(e=0,i=0){qt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ge{constructor(e,i,s,l,c,h,d,p,v){ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,v)}set(e,i,s,l,c,h,d,p,v){const m=this.elements;return m[0]=e,m[1]=l,m[2]=d,m[3]=i,m[4]=c,m[5]=p,m[6]=s,m[7]=h,m[8]=v,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],v=s[1],m=s[4],g=s[7],x=s[2],S=s[5],E=s[8],R=l[0],M=l[3],y=l[6],L=l[1],U=l[4],C=l[7],H=l[2],I=l[5],z=l[8];return c[0]=h*R+d*L+p*H,c[3]=h*M+d*U+p*I,c[6]=h*y+d*C+p*z,c[1]=v*R+m*L+g*H,c[4]=v*M+m*U+g*I,c[7]=v*y+m*C+g*z,c[2]=x*R+S*L+E*H,c[5]=x*M+S*U+E*I,c[8]=x*y+S*C+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],v=e[7],m=e[8];return i*h*m-i*d*v-s*c*m+s*d*p+l*c*v-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],v=e[7],m=e[8],g=m*h-d*v,x=d*p-m*c,S=v*c-h*p,E=i*g+s*x+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=g*R,e[1]=(l*v-m*s)*R,e[2]=(d*s-l*h)*R,e[3]=x*R,e[4]=(m*i-l*p)*R,e[5]=(l*c-d*i)*R,e[6]=S*R,e[7]=(s*p-v*i)*R,e[8]=(h*i-s*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const p=Math.cos(c),v=Math.sin(c);return this.set(s*p,s*v,-s*(p*h+v*d)+h+e,-l*v,l*p,-l*(-v*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Sd.makeScale(e,i)),this}rotate(e){return this.premultiply(Sd.makeRotation(-e)),this}translate(e,i){return this.premultiply(Sd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Sd=new ge;function ty(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Lc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function nE(){const o=Lc("canvas");return o.style.display="block",o}const N_={};function io(o){o in N_||(N_[o]=!0,console.warn(o))}function iE(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function aE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const U_=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),L_=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rE(){const o={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===ke&&(l.r=Ca(l.r),l.g=Ca(l.g),l.b=Ca(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===ke&&(l.r=lo(l.r),l.g=lo(l.g),l.b=lo(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===hs?Nc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[mo]:{primaries:e,whitePoint:s,transfer:Nc,toXYZ:U_,fromXYZ:L_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:s,transfer:ke,toXYZ:U_,fromXYZ:L_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),o}const Oe=rE();function Ca(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function lo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Xr;class oE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Xr===void 0&&(Xr=Lc("canvas")),Xr.width=e.width,Xr.height=e.height;const s=Xr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Xr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Lc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Ca(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Ca(i[s]/255)*255):i[s]=Ca(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lE=0;class ey{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=Al(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(Md(l[h].image)):c.push(Md(l[h]))}else c=Md(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function Md(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?oE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uE=0;class jn extends vo{constructor(e=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,s=Zs,l=Zs,c=Zi,h=Qs,d=Oi,p=Da,v=jn.DEFAULT_ANISOTROPY,m=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=Al(),this.name="",this.source=new ey(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=v,this.format=d,this.internalFormat=null,this.type=p,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case Zs:e.x=e.x<0?0:1;break;case hp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case Zs:e.y=e.y<0?0:1;break;case hp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Gx;jn.DEFAULT_ANISOTROPY=1;class Xe{constructor(e=0,i=0,s=0,l=1){Xe.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,v=p[0],m=p[4],g=p[8],x=p[1],S=p[5],E=p[9],R=p[2],M=p[6],y=p[10];if(Math.abs(m-x)<.01&&Math.abs(g-R)<.01&&Math.abs(E-M)<.01){if(Math.abs(m+x)<.1&&Math.abs(g+R)<.1&&Math.abs(E+M)<.1&&Math.abs(v+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(v+1)/2,C=(S+1)/2,H=(y+1)/2,I=(m+x)/4,z=(g+R)/4,O=(E+M)/4;return U>C&&U>H?U<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(U),l=I/s,c=z/s):C>H?C<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(C),s=I/l,c=O/l):H<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(H),s=z/c,l=O/c),this.set(s,l,c,i),this}let L=Math.sqrt((M-E)*(M-E)+(g-R)*(g-R)+(x-m)*(x-m));return Math.abs(L)<.001&&(L=1),this.x=(M-E)/L,this.y=(g-R)/L,this.z=(x-m)/L,this.w=Math.acos((v+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this.w=ye(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this.w=ye(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cE extends vo{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Xe(0,0,e,i),this.scissorTest=!1,this.viewport=new Xe(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new jn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new ey(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class er extends cE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class ny extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fE extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let p=s[l+0],v=s[l+1],m=s[l+2],g=s[l+3];const x=c[h+0],S=c[h+1],E=c[h+2],R=c[h+3];if(d===0){e[i+0]=p,e[i+1]=v,e[i+2]=m,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=S,e[i+2]=E,e[i+3]=R;return}if(g!==R||p!==x||v!==S||m!==E){let M=1-d;const y=p*x+v*S+m*E+g*R,L=y>=0?1:-1,U=1-y*y;if(U>Number.EPSILON){const H=Math.sqrt(U),I=Math.atan2(H,y*L);M=Math.sin(M*I)/H,d=Math.sin(d*I)/H}const C=d*L;if(p=p*M+x*C,v=v*M+S*C,m=m*M+E*C,g=g*M+R*C,M===1-d){const H=1/Math.sqrt(p*p+v*v+m*m+g*g);p*=H,v*=H,m*=H,g*=H}}e[i]=p,e[i+1]=v,e[i+2]=m,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],p=s[l+1],v=s[l+2],m=s[l+3],g=c[h],x=c[h+1],S=c[h+2],E=c[h+3];return e[i]=d*E+m*g+p*S-v*x,e[i+1]=p*E+m*x+v*g-d*S,e[i+2]=v*E+m*S+d*x-p*g,e[i+3]=m*E-d*g-p*x-v*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,v=d(s/2),m=d(l/2),g=d(c/2),x=p(s/2),S=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=x*m*g+v*S*E,this._y=v*S*g-x*m*E,this._z=v*m*E+x*S*g,this._w=v*m*g-x*S*E;break;case"YXZ":this._x=x*m*g+v*S*E,this._y=v*S*g-x*m*E,this._z=v*m*E-x*S*g,this._w=v*m*g+x*S*E;break;case"ZXY":this._x=x*m*g-v*S*E,this._y=v*S*g+x*m*E,this._z=v*m*E+x*S*g,this._w=v*m*g-x*S*E;break;case"ZYX":this._x=x*m*g-v*S*E,this._y=v*S*g+x*m*E,this._z=v*m*E-x*S*g,this._w=v*m*g+x*S*E;break;case"YZX":this._x=x*m*g+v*S*E,this._y=v*S*g+x*m*E,this._z=v*m*E-x*S*g,this._w=v*m*g-x*S*E;break;case"XZY":this._x=x*m*g-v*S*E,this._y=v*S*g-x*m*E,this._z=v*m*E+x*S*g,this._w=v*m*g+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],v=i[2],m=i[6],g=i[10],x=s+d+g;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(m-p)*S,this._y=(c-v)*S,this._z=(h-l)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(m-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+v)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(c-v)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+m)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(h-l)/S,this._x=(c+v)/S,this._y=(p+m)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,v=i._z,m=i._w;return this._x=s*m+h*d+l*v-c*p,this._y=l*m+h*p+c*d-s*v,this._z=c*m+h*v+s*p-l*d,this._w=h*m-s*d-l*p-c*v,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const v=Math.sqrt(p),m=Math.atan2(v,d),g=Math.sin((1-i)*m)/v,x=Math.sin(i*m)/v;return this._w=h*g+this._w*x,this._x=s*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,i=0,s=0){W.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(O_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(O_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,v=2*(h*l-d*s),m=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+p*v+h*g-d*m,this.y=s+p*m+d*v-c*g,this.z=l+p*g+c*m-h*v,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ye(this.x,e.x,i.x),this.y=ye(this.y,e.y,i.y),this.z=ye(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ye(this.x,e,i),this.y=ye(this.y,e,i),this.z=ye(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Ed.copy(this).projectOnVector(e),this.sub(Ed)}reflect(e){return this.sub(Ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ed=new W,O_=new wl;class Rl{constructor(e=new W(1/0,1/0,1/0),i=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(c,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ec.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ec.copy(s.boundingBox)),ec.applyMatrix4(e.matrixWorld),this.union(ec)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dl),nc.subVectors(this.max,dl),qr.subVectors(e.a,dl),Wr.subVectors(e.b,dl),Yr.subVectors(e.c,dl),ss.subVectors(Wr,qr),rs.subVectors(Yr,Wr),Hs.subVectors(qr,Yr);let i=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Hs.z,Hs.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Hs.z,0,-Hs.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Hs.y,Hs.x,0];return!Td(i,qr,Wr,Yr,nc)||(i=[1,0,0,0,1,0,0,0,1],!Td(i,qr,Wr,Yr,nc))?!1:(ic.crossVectors(ss,rs),i=[ic.x,ic.y,ic.z],Td(i,qr,Wr,Yr,nc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new W,new W,new W,new W,new W,new W,new W,new W],Di=new W,ec=new Rl,qr=new W,Wr=new W,Yr=new W,ss=new W,rs=new W,Hs=new W,dl=new W,nc=new W,ic=new W,Gs=new W;function Td(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Gs.fromArray(o,c);const d=l.x*Math.abs(Gs.x)+l.y*Math.abs(Gs.y)+l.z*Math.abs(Gs.z),p=e.dot(Gs),v=i.dot(Gs),m=s.dot(Gs);if(Math.max(-Math.max(p,v,m),Math.min(p,v,m))>d)return!1}return!0}const hE=new Rl,pl=new W,bd=new W;class Jp{constructor(e=new W,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):hE.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pl.subVectors(e,this.center);const i=pl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(pl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pl.copy(e.center).add(bd)),this.expandByPoint(pl.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new W,Ad=new W,ac=new W,os=new W,wd=new W,sc=new W,Rd=new W;class iy{constructor(e=new W,i=new W(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Ad.copy(e).add(i).multiplyScalar(.5),ac.copy(i).sub(e).normalize(),os.copy(this.origin).sub(Ad);const c=e.distanceTo(i)*.5,h=-this.direction.dot(ac),d=os.dot(this.direction),p=-os.dot(ac),v=os.lengthSq(),m=Math.abs(1-h*h);let g,x,S,E;if(m>0)if(g=h*p-d,x=h*d-p,E=c*m,g>=0)if(x>=-E)if(x<=E){const R=1/m;g*=R,x*=R,S=g*(g+h*x+2*d)+x*(h*g+x+2*p)+v}else x=c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+v;else x=-c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+v;else x<=-E?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+x*(x+2*p)+v):x<=E?(g=0,x=Math.min(Math.max(-c,-p),c),S=x*(x+2*p)+v):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+x*(x+2*p)+v);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+v;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Ad).addScaledVector(ac,x),S}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const s=_a.dot(this.direction),l=_a.dot(_a)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,p;const v=1/this.direction.x,m=1/this.direction.y,g=1/this.direction.z,x=this.origin;return v>=0?(s=(e.min.x-x.x)*v,l=(e.max.x-x.x)*v):(s=(e.max.x-x.x)*v,l=(e.min.x-x.x)*v),m>=0?(c=(e.min.y-x.y)*m,h=(e.max.y-x.y)*m):(c=(e.max.y-x.y)*m,h=(e.min.y-x.y)*m),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,s,l,c){wd.subVectors(i,e),sc.subVectors(s,e),Rd.crossVectors(wd,sc);let h=this.direction.dot(Rd),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;os.subVectors(this.origin,e);const p=d*this.direction.dot(sc.crossVectors(os,sc));if(p<0)return null;const v=d*this.direction.dot(wd.cross(os));if(v<0||p+v>h)return null;const m=-d*os.dot(Rd);return m<0?null:this.at(m/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,i,s,l,c,h,d,p,v,m,g,x,S,E,R,M){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,v,m,g,x,S,E,R,M)}set(e,i,s,l,c,h,d,p,v,m,g,x,S,E,R,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=p,y[2]=v,y[6]=m,y[10]=g,y[14]=x,y[3]=S,y[7]=E,y[11]=R,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/jr.setFromMatrixColumn(e,0).length(),c=1/jr.setFromMatrixColumn(e,1).length(),h=1/jr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),v=Math.sin(l),m=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const x=h*m,S=h*g,E=d*m,R=d*g;i[0]=p*m,i[4]=-p*g,i[8]=v,i[1]=S+E*v,i[5]=x-R*v,i[9]=-d*p,i[2]=R-x*v,i[6]=E+S*v,i[10]=h*p}else if(e.order==="YXZ"){const x=p*m,S=p*g,E=v*m,R=v*g;i[0]=x+R*d,i[4]=E*d-S,i[8]=h*v,i[1]=h*g,i[5]=h*m,i[9]=-d,i[2]=S*d-E,i[6]=R+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*m,S=p*g,E=v*m,R=v*g;i[0]=x-R*d,i[4]=-h*g,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*m,i[9]=R-x*d,i[2]=-h*v,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*m,S=h*g,E=d*m,R=d*g;i[0]=p*m,i[4]=E*v-S,i[8]=x*v+R,i[1]=p*g,i[5]=R*v+x,i[9]=S*v-E,i[2]=-v,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,S=h*v,E=d*p,R=d*v;i[0]=p*m,i[4]=R-x*g,i[8]=E*g+S,i[1]=g,i[5]=h*m,i[9]=-d*m,i[2]=-v*m,i[6]=S*g+E,i[10]=x-R*g}else if(e.order==="XZY"){const x=h*p,S=h*v,E=d*p,R=d*v;i[0]=p*m,i[4]=-g,i[8]=v*m,i[1]=x*g+R,i[5]=h*m,i[9]=S*g-E,i[2]=E*g-S,i[6]=d*m,i[10]=R*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dE,e,pE)}lookAt(e,i,s){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ls.crossVectors(s,ci),ls.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ls.crossVectors(s,ci)),ls.normalize(),rc.crossVectors(ci,ls),l[0]=ls.x,l[4]=rc.x,l[8]=ci.x,l[1]=ls.y,l[5]=rc.y,l[9]=ci.y,l[2]=ls.z,l[6]=rc.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],v=s[12],m=s[1],g=s[5],x=s[9],S=s[13],E=s[2],R=s[6],M=s[10],y=s[14],L=s[3],U=s[7],C=s[11],H=s[15],I=l[0],z=l[4],O=l[8],w=l[12],b=l[1],F=l[5],et=l[9],V=l[13],ut=l[2],ct=l[6],X=l[10],it=l[14],Z=l[3],Mt=l[7],St=l[11],Ft=l[15];return c[0]=h*I+d*b+p*ut+v*Z,c[4]=h*z+d*F+p*ct+v*Mt,c[8]=h*O+d*et+p*X+v*St,c[12]=h*w+d*V+p*it+v*Ft,c[1]=m*I+g*b+x*ut+S*Z,c[5]=m*z+g*F+x*ct+S*Mt,c[9]=m*O+g*et+x*X+S*St,c[13]=m*w+g*V+x*it+S*Ft,c[2]=E*I+R*b+M*ut+y*Z,c[6]=E*z+R*F+M*ct+y*Mt,c[10]=E*O+R*et+M*X+y*St,c[14]=E*w+R*V+M*it+y*Ft,c[3]=L*I+U*b+C*ut+H*Z,c[7]=L*z+U*F+C*ct+H*Mt,c[11]=L*O+U*et+C*X+H*St,c[15]=L*w+U*V+C*it+H*Ft,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],v=e[13],m=e[2],g=e[6],x=e[10],S=e[14],E=e[3],R=e[7],M=e[11],y=e[15];return E*(+c*p*g-l*v*g-c*d*x+s*v*x+l*d*S-s*p*S)+R*(+i*p*S-i*v*x+c*h*x-l*h*S+l*v*m-c*p*m)+M*(+i*v*g-i*d*S-c*h*g+s*h*S+c*d*m-s*v*m)+y*(-l*d*m-i*p*g+i*d*x+l*h*g-s*h*x+s*p*m)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],v=e[7],m=e[8],g=e[9],x=e[10],S=e[11],E=e[12],R=e[13],M=e[14],y=e[15],L=g*M*v-R*x*v+R*p*S-d*M*S-g*p*y+d*x*y,U=E*x*v-m*M*v-E*p*S+h*M*S+m*p*y-h*x*y,C=m*R*v-E*g*v+E*d*S-h*R*S-m*d*y+h*g*y,H=E*g*p-m*R*p-E*d*x+h*R*x+m*d*M-h*g*M,I=i*L+s*U+l*C+c*H;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return e[0]=L*z,e[1]=(R*x*c-g*M*c-R*l*S+s*M*S+g*l*y-s*x*y)*z,e[2]=(d*M*c-R*p*c+R*l*v-s*M*v-d*l*y+s*p*y)*z,e[3]=(g*p*c-d*x*c-g*l*v+s*x*v+d*l*S-s*p*S)*z,e[4]=U*z,e[5]=(m*M*c-E*x*c+E*l*S-i*M*S-m*l*y+i*x*y)*z,e[6]=(E*p*c-h*M*c-E*l*v+i*M*v+h*l*y-i*p*y)*z,e[7]=(h*x*c-m*p*c+m*l*v-i*x*v-h*l*S+i*p*S)*z,e[8]=C*z,e[9]=(E*g*c-m*R*c-E*s*S+i*R*S+m*s*y-i*g*y)*z,e[10]=(h*R*c-E*d*c+E*s*v-i*R*v-h*s*y+i*d*y)*z,e[11]=(m*d*c-h*g*c-m*s*v+i*g*v+h*s*S-i*d*S)*z,e[12]=H*z,e[13]=(m*R*l-E*g*l+E*s*x-i*R*x-m*s*M+i*g*M)*z,e[14]=(E*d*l-h*R*l-E*s*p+i*R*p+h*s*M-i*d*M)*z,e[15]=(h*g*l-m*d*l+m*s*p-i*g*p-h*s*x+i*d*x)*z,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,p=e.z,v=c*h,m=c*d;return this.set(v*h+s,v*d-l*p,v*p+l*d,0,v*d+l*p,m*d+s,m*p-l*h,0,v*p-l*d,m*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,v=c+c,m=h+h,g=d+d,x=c*v,S=c*m,E=c*g,R=h*m,M=h*g,y=d*g,L=p*v,U=p*m,C=p*g,H=s.x,I=s.y,z=s.z;return l[0]=(1-(R+y))*H,l[1]=(S+C)*H,l[2]=(E-U)*H,l[3]=0,l[4]=(S-C)*I,l[5]=(1-(x+y))*I,l[6]=(M+L)*I,l[7]=0,l[8]=(E+U)*z,l[9]=(M-L)*z,l[10]=(1-(x+R))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=jr.set(l[0],l[1],l[2]).length();const h=jr.set(l[4],l[5],l[6]).length(),d=jr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ni.copy(this);const v=1/c,m=1/h,g=1/d;return Ni.elements[0]*=v,Ni.elements[1]*=v,Ni.elements[2]*=v,Ni.elements[4]*=m,Ni.elements[5]*=m,Ni.elements[6]*=m,Ni.elements[8]*=g,Ni.elements[9]*=g,Ni.elements[10]*=g,i.setFromRotationMatrix(Ni),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=wa){const p=this.elements,v=2*c/(i-e),m=2*c/(s-l),g=(i+e)/(i-e),x=(s+l)/(s-l);let S,E;if(d===wa)S=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(d===Uc)S=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=m,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=wa){const p=this.elements,v=1/(i-e),m=1/(s-l),g=1/(h-c),x=(i+e)*v,S=(s+l)*m;let E,R;if(d===wa)E=(h+c)*g,R=-2*g;else if(d===Uc)E=c*g,R=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*v,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*m,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=R,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const jr=new W,Ni=new tn,dE=new W(0,0,0),pE=new W(1,1,1),ls=new W,rc=new W,ci=new W,P_=new tn,z_=new wl;class Ki{constructor(e=0,i=0,s=0,l=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],v=l[5],m=l[9],g=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,v),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,v)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(ye(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,v)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-ye(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,v));break;case"YZX":this._z=Math.asin(ye(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-m,v),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,v),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-m,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return P_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z_.setFromEuler(this),this.setFromQuaternion(z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";let $p=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mE=0;const I_=new W,Zr=new wl,xa=new tn,oc=new W,ml=new W,gE=new W,vE=new wl,B_=new W(1,0,0),F_=new W(0,1,0),H_=new W(0,0,1),G_={type:"added"},_E={type:"removed"},Qr={type:"childadded",child:null},Cd={type:"childremoved",child:null};class zn extends vo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=Al(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zn.DEFAULT_UP.clone();const e=new W,i=new Ki,s=new wl,l=new W(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new tn},normalMatrix:{value:new ge}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $p,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.multiply(Zr),this}rotateOnWorldAxis(e,i){return Zr.setFromAxisAngle(e,i),this.quaternion.premultiply(Zr),this}rotateX(e){return this.rotateOnAxis(B_,e)}rotateY(e){return this.rotateOnAxis(F_,e)}rotateZ(e){return this.rotateOnAxis(H_,e)}translateOnAxis(e,i){return I_.copy(e).applyQuaternion(this.quaternion),this.position.add(I_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(B_,e)}translateY(e){return this.translateOnAxis(F_,e)}translateZ(e){return this.translateOnAxis(H_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?oc.copy(e):oc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),ml.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(ml,oc,this.up):xa.lookAt(oc,ml,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),Zr.setFromRotationMatrix(xa),this.quaternion.premultiply(Zr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(G_),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(_E),Cd.child=e,this.dispatchEvent(Cd),Cd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(G_),Qr.child=e,this.dispatchEvent(Qr),Qr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,e,gE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ml,vE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let v=0,m=p.length;v<m;v++){const g=p[v];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,v=this.material.length;p<v;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),v=h(e.textures),m=h(e.images),g=h(e.shapes),x=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),v.length>0&&(s.textures=v),m.length>0&&(s.images=m),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const v in d){const m=d[v];delete m.metadata,p.push(m)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}zn.DEFAULT_UP=new W(0,1,0);zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new W,ya=new W,Dd=new W,Sa=new W,Kr=new W,Jr=new W,V_=new W,Nd=new W,Ud=new W,Ld=new W,Od=new Xe,Pd=new Xe,zd=new Xe;class Li{constructor(e=new W,i=new W,s=new W){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ui.subVectors(e,i),l.cross(Ui);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ui.subVectors(l,i),ya.subVectors(s,i),Dd.subVectors(e,i);const h=Ui.dot(Ui),d=Ui.dot(ya),p=Ui.dot(Dd),v=ya.dot(ya),m=ya.dot(Dd),g=h*v-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,S=(v*p-d*m)*x,E=(h*m-d*p)*x;return c.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,s,l,c,h,d,p){return this.getBarycoord(e,i,s,l,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Sa.x),p.addScaledVector(h,Sa.y),p.addScaledVector(d,Sa.z),p)}static getInterpolatedAttribute(e,i,s,l,c,h){return Od.setScalar(0),Pd.setScalar(0),zd.setScalar(0),Od.fromBufferAttribute(e,i),Pd.fromBufferAttribute(e,s),zd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Od,c.x),h.addScaledVector(Pd,c.y),h.addScaledVector(zd,c.z),h}static isFrontFacing(e,i,s,l){return Ui.subVectors(s,i),ya.subVectors(e,i),Ui.cross(ya).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Ui.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;Kr.subVectors(l,s),Jr.subVectors(c,s),Nd.subVectors(e,s);const p=Kr.dot(Nd),v=Jr.dot(Nd);if(p<=0&&v<=0)return i.copy(s);Ud.subVectors(e,l);const m=Kr.dot(Ud),g=Jr.dot(Ud);if(m>=0&&g<=m)return i.copy(l);const x=p*g-m*v;if(x<=0&&p>=0&&m<=0)return h=p/(p-m),i.copy(s).addScaledVector(Kr,h);Ld.subVectors(e,c);const S=Kr.dot(Ld),E=Jr.dot(Ld);if(E>=0&&S<=E)return i.copy(c);const R=S*v-p*E;if(R<=0&&v>=0&&E<=0)return d=v/(v-E),i.copy(s).addScaledVector(Jr,d);const M=m*E-S*g;if(M<=0&&g-m>=0&&S-E>=0)return V_.subVectors(c,l),d=(g-m)/(g-m+(S-E)),i.copy(l).addScaledVector(V_,d);const y=1/(M+R+x);return h=R*y,d=x*y,i.copy(s).addScaledVector(Kr,h).addScaledVector(Jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ay={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},lc={h:0,s:0,l:0};function Id(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Se{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Oe.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Oe.workingColorSpace){return this.r=e,this.g=i,this.b=s,Oe.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Oe.workingColorSpace){if(e=eE(e,1),i=ye(i,0,1),s=ye(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Id(h,c,e+1/3),this.g=Id(h,c,e),this.b=Id(h,c,e-1/3)}return Oe.toWorkingColorSpace(this,l),this}setStyle(e,i=Pn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Pn){const s=ay[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ca(e.r),this.g=Ca(e.g),this.b=Ca(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return Oe.fromWorkingColorSpace(Gn.copy(this),e),Math.round(ye(Gn.r*255,0,255))*65536+Math.round(ye(Gn.g*255,0,255))*256+Math.round(ye(Gn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Gn.copy(this),i);const s=Gn.r,l=Gn.g,c=Gn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,v;const m=(d+h)/2;if(d===h)p=0,v=0;else{const g=h-d;switch(v=m<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=v,e.l=m,e}getRGB(e,i=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Gn.copy(this),i),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Pn){Oe.fromWorkingColorSpace(Gn.copy(this),e);const i=Gn.r,s=Gn.g,l=Gn.b;return e!==Pn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(us),this.setHSL(us.h+e,us.s+i,us.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(us),e.getHSL(lc);const s=yd(us.h,lc.h,i),l=yd(us.s,lc.s,i),c=yd(us.l,lc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Se;Se.NAMES=ay;let xE=0;class Cl extends vo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=Al(),this.name="",this.type="Material",this.blending=ro,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ep,this.blendDst=np,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(s.blending=this.blending),this.side!==ms&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==ep&&(s.blendSrc=this.blendSrc),this.blendDst!==np&&(s.blendDst=this.blendDst),this.blendEquation!==Ys&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==R_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==kr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==kr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==kr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ao extends Cl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new W,uc=new qt;class Qi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=C_,this.updateRanges=[],this.gpuType=Aa,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)uc.fromBufferAttribute(this,i),uc.applyMatrix3(e),this.setXY(i,uc.x,uc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix3(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyMatrix4(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.applyNormalMatrix(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)mn.fromBufferAttribute(this,i),mn.transformDirection(e),this.setXYZ(i,mn.x,mn.y,mn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=hl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ti(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=hl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=hl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=hl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=hl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array),c=ti(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==C_&&(e.usage=this.usage),e}}class sy extends Qi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ry extends Qi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class ln extends Qi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let yE=0;const Mi=new tn,Bd=new zn,$r=new W,fi=new Rl,gl=new Rl,An=new W;class Ei extends vo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=Al(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ty(e)?ry:sy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new ge().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,s){return Mi.makeTranslation(e,i,s),this.applyMatrix4(Mi),this}scale(e,i,s){return Mi.makeScale(e,i,s),this.applyMatrix4(Mi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($r).negate(),this.translate($r.x,$r.y,$r.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new ln(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];fi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];gl.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,gl.min),fi.expandByPoint(An),An.addVectors(fi.max,gl.max),fi.expandByPoint(An)):(fi.expandByPoint(gl.min),fi.expandByPoint(gl.max))}fi.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)An.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(An));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let v=0,m=d.count;v<m;v++)An.fromBufferAttribute(d,v),p&&($r.fromBufferAttribute(e,v),An.add($r)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let O=0;O<s.count;O++)d[O]=new W,p[O]=new W;const v=new W,m=new W,g=new W,x=new qt,S=new qt,E=new qt,R=new W,M=new W;function y(O,w,b){v.fromBufferAttribute(s,O),m.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),x.fromBufferAttribute(c,O),S.fromBufferAttribute(c,w),E.fromBufferAttribute(c,b),m.sub(v),g.sub(v),S.sub(x),E.sub(x);const F=1/(S.x*E.y-E.x*S.y);isFinite(F)&&(R.copy(m).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(F),M.copy(g).multiplyScalar(S.x).addScaledVector(m,-E.x).multiplyScalar(F),d[O].add(R),d[w].add(R),d[b].add(R),p[O].add(M),p[w].add(M),p[b].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let O=0,w=L.length;O<w;++O){const b=L[O],F=b.start,et=b.count;for(let V=F,ut=F+et;V<ut;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const U=new W,C=new W,H=new W,I=new W;function z(O){H.fromBufferAttribute(l,O),I.copy(H);const w=d[O];U.copy(w),U.sub(H.multiplyScalar(H.dot(w))).normalize(),C.crossVectors(I,w);const F=C.dot(p[O])<0?-1:1;h.setXYZW(O,U.x,U.y,U.z,F)}for(let O=0,w=L.length;O<w;++O){const b=L[O],F=b.start,et=b.count;for(let V=F,ut=F+et;V<ut;V+=3)z(e.getX(V+0)),z(e.getX(V+1)),z(e.getX(V+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new W,c=new W,h=new W,d=new W,p=new W,v=new W,m=new W,g=new W;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),R=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),m.subVectors(h,c),g.subVectors(l,c),m.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,R),v.fromBufferAttribute(s,M),d.add(m),p.add(m),v.add(m),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(M,v.x,v.y,v.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),m.subVectors(h,c),g.subVectors(l,c),m.cross(g),s.setXYZ(x+0,m.x,m.y,m.z),s.setXYZ(x+1,m.x,m.y,m.z),s.setXYZ(x+2,m.x,m.y,m.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,p){const v=d.array,m=d.itemSize,g=d.normalized,x=new v.constructor(p.length*m);let S=0,E=0;for(let R=0,M=p.length;R<M;R++){d.isInterleavedBufferAttribute?S=p[R]*d.data.stride+d.offset:S=p[R]*m;for(let y=0;y<m;y++)x[E++]=v[S++]}return new Qi(x,m,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ei,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],v=e(p,s);i.setAttribute(d,v)}const c=this.morphAttributes;for(const d in c){const p=[],v=c[d];for(let m=0,g=v.length;m<g;m++){const x=v[m],S=e(x,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const v=h[d];i.addGroup(v.start,v.count,v.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const v in p)p[v]!==void 0&&(e[v]=p[v]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const v=s[p];e.data.attributes[p]=v.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const v=this.morphAttributes[p],m=[];for(let g=0,x=v.length;g<x;g++){const S=v[g];m.push(S.toJSON(e.data))}m.length>0&&(l[p]=m,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const v in l){const m=l[v];this.setAttribute(v,m.clone(i))}const c=e.morphAttributes;for(const v in c){const m=[],g=c[v];for(let x=0,S=g.length;x<S;x++)m.push(g[x].clone(i));this.morphAttributes[v]=m}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let v=0,m=h.length;v<m;v++){const g=h[v];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const k_=new tn,Vs=new iy,cc=new Jp,X_=new W,fc=new W,hc=new W,dc=new W,Fd=new W,pc=new W,q_=new W,mc=new W;class Be extends zn{constructor(e=new Ei,i=new ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){pc.set(0,0,0);for(let p=0,v=c.length;p<v;p++){const m=d[p],g=c[p];m!==0&&(Fd.fromBufferAttribute(g,e),h?pc.addScaledVector(Fd,m):pc.addScaledVector(Fd.sub(i),m))}i.add(pc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cc.copy(s.boundingSphere),cc.applyMatrix4(c),Vs.copy(e.ray).recast(e.near),!(cc.containsPoint(Vs.origin)===!1&&(Vs.intersectSphere(cc,X_)===null||Vs.origin.distanceToSquared(X_)>(e.far-e.near)**2))&&(k_.copy(c).invert(),Vs.copy(e.ray).applyMatrix4(k_),!(s.boundingBox!==null&&Vs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Vs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,v=c.attributes.uv,m=c.attributes.uv1,g=c.attributes.normal,x=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,R=x.length;E<R;E++){const M=x[E],y=h[M.materialIndex],L=Math.max(M.start,S.start),U=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let C=L,H=U;C<H;C+=3){const I=d.getX(C),z=d.getX(C+1),O=d.getX(C+2);l=gc(this,y,e,s,v,m,g,I,z,O),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(d.count,S.start+S.count);for(let M=E,y=R;M<y;M+=3){const L=d.getX(M),U=d.getX(M+1),C=d.getX(M+2);l=gc(this,h,e,s,v,m,g,L,U,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,R=x.length;E<R;E++){const M=x[E],y=h[M.materialIndex],L=Math.max(M.start,S.start),U=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let C=L,H=U;C<H;C+=3){const I=C,z=C+1,O=C+2;l=gc(this,y,e,s,v,m,g,I,z,O),l&&(l.faceIndex=Math.floor(C/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(p.count,S.start+S.count);for(let M=E,y=R;M<y;M+=3){const L=M,U=M+1,C=M+2;l=gc(this,h,e,s,v,m,g,L,U,C),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function SE(o,e,i,s,l,c,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,e.side===ms,d),p===null)return null;mc.copy(d),mc.applyMatrix4(o.matrixWorld);const v=i.ray.origin.distanceTo(mc);return v<i.near||v>i.far?null:{distance:v,point:mc.clone(),object:o}}function gc(o,e,i,s,l,c,h,d,p,v){o.getVertexPosition(d,fc),o.getVertexPosition(p,hc),o.getVertexPosition(v,dc);const m=SE(o,e,i,s,fc,hc,dc,q_);if(m){const g=new W;Li.getBarycoord(q_,fc,hc,dc,g),l&&(m.uv=Li.getInterpolatedAttribute(l,d,p,v,g,new qt)),c&&(m.uv1=Li.getInterpolatedAttribute(c,d,p,v,g,new qt)),h&&(m.normal=Li.getInterpolatedAttribute(h,d,p,v,g,new W),m.normal.dot(s.direction)>0&&m.normal.multiplyScalar(-1));const x={a:d,b:p,c:v,normal:new W,materialIndex:0};Li.getNormal(fc,hc,dc,x.normal),m.face=x,m.barycoord=g}return m}class nr extends Ei{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],v=[],m=[],g=[];let x=0,S=0;E("z","y","x",-1,-1,s,i,e,h,c,0),E("z","y","x",1,-1,s,i,-e,h,c,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new ln(v,3)),this.setAttribute("normal",new ln(m,3)),this.setAttribute("uv",new ln(g,2));function E(R,M,y,L,U,C,H,I,z,O,w){const b=C/z,F=H/O,et=C/2,V=H/2,ut=I/2,ct=z+1,X=O+1;let it=0,Z=0;const Mt=new W;for(let St=0;St<X;St++){const Ft=St*F-V;for(let Jt=0;Jt<ct;Jt++){const ve=Jt*b-et;Mt[R]=ve*L,Mt[M]=Ft*U,Mt[y]=ut,v.push(Mt.x,Mt.y,Mt.z),Mt[R]=0,Mt[M]=0,Mt[y]=I>0?1:-1,m.push(Mt.x,Mt.y,Mt.z),g.push(Jt/z),g.push(1-St/O),it+=1}}for(let St=0;St<O;St++)for(let Ft=0;Ft<z;Ft++){const Jt=x+Ft+ct*St,ve=x+Ft+ct*(St+1),N=x+(Ft+1)+ct*(St+1),Q=x+(Ft+1)+ct*St;p.push(Jt,ve,Q),p.push(ve,N,Q),Z+=6}d.addGroup(S,Z,w),S+=Z,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function go(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Yn(o){const e={};for(let i=0;i<o.length;i++){const s=go(o[i]);for(const l in s)e[l]=s[l]}return e}function ME(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function oy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Oe.workingColorSpace}const EE={clone:go,merge:Yn};var TE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gs extends Cl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TE,this.fragmentShader=bE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=go(e.uniforms),this.uniformsGroups=ME(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ly extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=wa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new W,W_=new qt,Y_=new qt;class hi extends ly{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Fp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fp*2*Math.atan(Math.tan(xd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cs.x,cs.y).multiplyScalar(-e/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(cs.x,cs.y).multiplyScalar(-e/cs.z)}getViewSize(e,i){return this.getViewBounds(e,W_,Y_),i.subVectors(Y_,W_)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(xd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,v=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/v,l*=h.width/p,s*=h.height/v}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const to=-90,eo=1;class AE extends zn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new hi(to,eo,e,i);l.layers=this.layers,this.add(l);const c=new hi(to,eo,e,i);c.layers=this.layers,this.add(c);const h=new hi(to,eo,e,i);h.layers=this.layers,this.add(h);const d=new hi(to,eo,e,i);d.layers=this.layers,this.add(d);const p=new hi(to,eo,e,i);p.layers=this.layers,this.add(p);const v=new hi(to,eo,e,i);v.layers=this.layers,this.add(v)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const v of i)this.remove(v);if(e===wa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Uc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const v of i)this.add(v),v.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,v,m]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,v),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,m),e.setRenderTarget(g,x,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class uy extends jn{constructor(e,i,s,l,c,h,d,p,v,m){e=e!==void 0?e:[],i=i!==void 0?i:co,super(e,i,s,l,c,h,d,p,v,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wE extends er{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new uy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Zi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new nr(5,5,5),c=new gs({name:"CubemapFromEquirect",uniforms:go(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:ds});c.uniforms.tEquirect.value=i;const h=new Be(l,c),d=i.minFilter;return i.minFilter===Qs&&(i.minFilter=Zi),new AE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class Oc{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=i}clone(){return new Oc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class RE extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Hd=new W,CE=new W,DE=new ge;class fs{constructor(e=new W(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Hd.subVectors(s,i).cross(CE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Hd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||DE.getNormalMatrix(e),l=this.coplanarPoint(Hd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ks=new Jp,vc=new W;class tm{constructor(e=new fs,i=new fs,s=new fs,l=new fs,c=new fs,h=new fs){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=wa){const s=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],v=l[4],m=l[5],g=l[6],x=l[7],S=l[8],E=l[9],R=l[10],M=l[11],y=l[12],L=l[13],U=l[14],C=l[15];if(s[0].setComponents(p-c,x-v,M-S,C-y).normalize(),s[1].setComponents(p+c,x+v,M+S,C+y).normalize(),s[2].setComponents(p+h,x+m,M+E,C+L).normalize(),s[3].setComponents(p-h,x-m,M-E,C-L).normalize(),s[4].setComponents(p-d,x-g,M-R,C-U).normalize(),i===wa)s[5].setComponents(p+d,x+g,M+R,C+U).normalize();else if(i===Uc)s[5].setComponents(d,g,R,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),ks.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(e){return ks.center.set(0,0,0),ks.radius=.7071067811865476,ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(vc.x=l.normal.x>0?e.max.x:e.min.x,vc.y=l.normal.y>0?e.max.y:e.min.y,vc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(vc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ra extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class El extends jn{constructor(e,i,s,l,c,h,d,p,v){super(e,i,s,l,c,h,d,p,v),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cy extends jn{constructor(e,i,s,l,c,h,d,p,v,m=oo){if(m!==oo&&m!==po)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&m===oo&&(s=tr),s===void 0&&m===po&&(s=ho),super(null,l,c,h,d,p,m,s,v),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Pi,this.minFilter=p!==void 0?p:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=e*s[c-1];let d=0,p=c-1,v;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),v=s[l]-h,v<0)d=l+1;else if(v>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(c-1);const m=s[l],x=s[l+1]-m,S=(h-m)/x;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new qt:new W);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i){const s=new W,l=[],c=[],h=[],d=new W,p=new tn;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new W)}c[0]=new W,h[0]=new W;let v=Number.MAX_VALUE;const m=Math.abs(l[0].x),g=Math.abs(l[0].y),x=Math.abs(l[0].z);m<=v&&(v=m,s.set(1,0,0)),g<=v&&(v=g,s.set(0,1,0)),x<=v&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(ye(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(ye(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(p.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class em extends Ji{constructor(e=0,i=0,s=1,l=1,c=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(e,i=new qt){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let p=this.aX+this.xRadius*Math.cos(d),v=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const m=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=p-this.aX,S=v-this.aY;p=x*m-S*g+this.aX,v=x*g+S*m+this.aY}return s.set(p,v)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class NE extends em{constructor(e,i,s,l,c,h){super(e,i,s,s,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function nm(){let o=0,e=0,i=0,s=0;function l(c,h,d,p){o=c,e=d,i=-3*c+3*h-2*d-p,s=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,v){l(h,d,v*(d-c),v*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,v,m,g){let x=(h-c)/v-(d-c)/(v+m)+(d-h)/m,S=(d-h)/m-(p-h)/(m+g)+(p-d)/g;x*=m,S*=m,l(h,d,x,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+s*d}}}const _c=new W,Gd=new nm,Vd=new nm,kd=new nm;class UE extends Ji{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new W){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let v,m;this.closed||d>0?v=l[(d-1)%c]:(_c.subVectors(l[0],l[1]).add(l[0]),v=_c);const g=l[d%c],x=l[(d+1)%c];if(this.closed||d+2<c?m=l[(d+2)%c]:(_c.subVectors(l[c-1],l[c-2]).add(l[c-1]),m=_c),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(v.distanceToSquared(g),S),R=Math.pow(g.distanceToSquared(x),S),M=Math.pow(x.distanceToSquared(m),S);R<1e-4&&(R=1),E<1e-4&&(E=R),M<1e-4&&(M=R),Gd.initNonuniformCatmullRom(v.x,g.x,x.x,m.x,E,R,M),Vd.initNonuniformCatmullRom(v.y,g.y,x.y,m.y,E,R,M),kd.initNonuniformCatmullRom(v.z,g.z,x.z,m.z,E,R,M)}else this.curveType==="catmullrom"&&(Gd.initCatmullRom(v.x,g.x,x.x,m.x,this.tension),Vd.initCatmullRom(v.y,g.y,x.y,m.y,this.tension),kd.initCatmullRom(v.z,g.z,x.z,m.z,this.tension));return s.set(Gd.calc(p),Vd.calc(p),kd.calc(p)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new W().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function j_(o,e,i,s,l){const c=(s-e)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*s+c+h)*p+(-3*i+3*s-2*c-h)*d+c*o+i}function LE(o,e){const i=1-o;return i*i*e}function OE(o,e){return 2*(1-o)*o*e}function PE(o,e){return o*o*e}function yl(o,e,i,s){return LE(o,e)+OE(o,i)+PE(o,s)}function zE(o,e){const i=1-o;return i*i*i*e}function IE(o,e){const i=1-o;return 3*i*i*o*e}function BE(o,e){return 3*(1-o)*o*o*e}function FE(o,e){return o*o*o*e}function Sl(o,e,i,s,l){return zE(o,e)+IE(o,i)+BE(o,s)+FE(o,l)}class fy extends Ji{constructor(e=new qt,i=new qt,s=new qt,l=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new qt){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(Sl(e,l.x,c.x,h.x,d.x),Sl(e,l.y,c.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class HE extends Ji{constructor(e=new W,i=new W,s=new W,l=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new W){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(Sl(e,l.x,c.x,h.x,d.x),Sl(e,l.y,c.y,h.y,d.y),Sl(e,l.z,c.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hy extends Ji{constructor(e=new qt,i=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new qt){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new qt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class GE extends Ji{constructor(e=new W,i=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new W){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new W){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dy extends Ji{constructor(e=new qt,i=new qt,s=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new qt){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(yl(e,l.x,c.x,h.x),yl(e,l.y,c.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class VE extends Ji{constructor(e=new W,i=new W,s=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new W){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(yl(e,l.x,c.x,h.x),yl(e,l.y,c.y,h.y),yl(e,l.z,c.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class py extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new qt){const s=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,p=l[h===0?h:h-1],v=l[h],m=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return s.set(j_(d,p.x,v.x,m.x,g.x),j_(d,p.y,v.y,m.y,g.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new qt().fromArray(l))}return this}}var Z_=Object.freeze({__proto__:null,ArcCurve:NE,CatmullRomCurve3:UE,CubicBezierCurve:fy,CubicBezierCurve3:HE,EllipseCurve:em,LineCurve:hy,LineCurve3:GE,QuadraticBezierCurve:dy,QuadraticBezierCurve3:VE,SplineCurve:py});class kE extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Z_[s](i,e))}return this}getPoint(e,i){const s=e*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=s){const h=l[c]-s,d=this.curves[c],p=d.getLength(),v=p===0?0:1-h/p;return d.getPointAt(v,i)}c++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let s=0,l=this.curves.length;s<l;s++)i+=this.curves[s].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let s;for(let l=0,c=this.curves;l<c.length;l++){const h=c[l],d=h.isEllipseCurve?e*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?e*h.points.length:e,p=h.getPoints(d);for(let v=0;v<p.length;v++){const m=p[v];s&&s.equals(m)||(i.push(m),s=m)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,s=this.curves.length;i<s;i++){const l=this.curves[i];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(new Z_[l.type]().fromJSON(l))}return this}}class XE extends kE{constructor(e){super(),this.type="Path",this.currentPoint=new qt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,s=e.length;i<s;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const s=new hy(this.currentPoint.clone(),new qt(e,i));return this.curves.push(s),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,s,l){const c=new dy(this.currentPoint.clone(),new qt(e,i),new qt(s,l));return this.curves.push(c),this.currentPoint.set(s,l),this}bezierCurveTo(e,i,s,l,c,h){const d=new fy(this.currentPoint.clone(),new qt(e,i),new qt(s,l),new qt(c,h));return this.curves.push(d),this.currentPoint.set(c,h),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),s=new py(i);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,s,l,c,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+d,i+p,s,l,c,h),this}absarc(e,i,s,l,c,h){return this.absellipse(e,i,s,s,l,c,h),this}ellipse(e,i,s,l,c,h,d,p){const v=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+v,i+m,s,l,c,h,d,p),this}absellipse(e,i,s,l,c,h,d,p){const v=new em(e,i,s,l,c,h,d,p);if(this.curves.length>0){const g=v.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(v);const m=v.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class im extends Ei{constructor(e=[new qt(0,-.5),new qt(.5,0),new qt(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=ye(l,0,Math.PI*2);const c=[],h=[],d=[],p=[],v=[],m=1/i,g=new W,x=new qt,S=new W,E=new W,R=new W;let M=0,y=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:M=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,S.x=y*1,S.y=-M,S.z=y*0,R.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case e.length-1:p.push(R.x,R.y,R.z);break;default:M=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,S.x=y*1,S.y=-M,S.z=y*0,E.copy(S),S.x+=R.x,S.y+=R.y,S.z+=R.z,S.normalize(),p.push(S.x,S.y,S.z),R.copy(E)}for(let L=0;L<=i;L++){const U=s+L*m*l,C=Math.sin(U),H=Math.cos(U);for(let I=0;I<=e.length-1;I++){g.x=e[I].x*C,g.y=e[I].y,g.z=e[I].x*H,h.push(g.x,g.y,g.z),x.x=L/i,x.y=I/(e.length-1),d.push(x.x,x.y);const z=p[3*I+0]*C,O=p[3*I+1],w=p[3*I+0]*H;v.push(z,O,w)}}for(let L=0;L<i;L++)for(let U=0;U<e.length-1;U++){const C=U+L*e.length,H=C,I=C+e.length,z=C+e.length+1,O=C+1;c.push(H,I,O),c.push(z,O,I)}this.setIndex(c),this.setAttribute("position",new ln(h,3)),this.setAttribute("uv",new ln(d,2)),this.setAttribute("normal",new ln(v,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new im(e.points,e.segments,e.phiStart,e.phiLength)}}class am extends im{constructor(e=1,i=1,s=4,l=8){const c=new XE;c.absarc(0,-i/2,e,Math.PI*1.5,0),c.absarc(0,i/2,e,0,Math.PI*.5),super(c.getPoints(s),l),this.type="CapsuleGeometry",this.parameters={radius:e,length:i,capSegments:s,radialSegments:l}}static fromJSON(e){return new am(e.radius,e.length,e.capSegments,e.radialSegments)}}class sm extends Ei{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],p=[],v=new W,m=new qt;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let g=0,x=3;g<=i;g++,x+=3){const S=s+g/i*l;v.x=e*Math.cos(S),v.y=e*Math.sin(S),h.push(v.x,v.y,v.z),d.push(0,0,1),m.x=(h[x]/e+1)/2,m.y=(h[x+1]/e+1)/2,p.push(m.x,m.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new ln(h,3)),this.setAttribute("normal",new ln(d,3)),this.setAttribute("uv",new ln(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ba extends Ei{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const v=this;l=Math.floor(l),c=Math.floor(c);const m=[],g=[],x=[],S=[];let E=0;const R=[],M=s/2;let y=0;L(),h===!1&&(e>0&&U(!0),i>0&&U(!1)),this.setIndex(m),this.setAttribute("position",new ln(g,3)),this.setAttribute("normal",new ln(x,3)),this.setAttribute("uv",new ln(S,2));function L(){const C=new W,H=new W;let I=0;const z=(i-e)/s;for(let O=0;O<=c;O++){const w=[],b=O/c,F=b*(i-e)+e;for(let et=0;et<=l;et++){const V=et/l,ut=V*p+d,ct=Math.sin(ut),X=Math.cos(ut);H.x=F*ct,H.y=-b*s+M,H.z=F*X,g.push(H.x,H.y,H.z),C.set(ct,z,X).normalize(),x.push(C.x,C.y,C.z),S.push(V,1-b),w.push(E++)}R.push(w)}for(let O=0;O<l;O++)for(let w=0;w<c;w++){const b=R[w][O],F=R[w+1][O],et=R[w+1][O+1],V=R[w][O+1];(e>0||w!==0)&&(m.push(b,F,V),I+=3),(i>0||w!==c-1)&&(m.push(F,et,V),I+=3)}v.addGroup(y,I,0),y+=I}function U(C){const H=E,I=new qt,z=new W;let O=0;const w=C===!0?e:i,b=C===!0?1:-1;for(let et=1;et<=l;et++)g.push(0,M*b,0),x.push(0,b,0),S.push(.5,.5),E++;const F=E;for(let et=0;et<=l;et++){const ut=et/l*p+d,ct=Math.cos(ut),X=Math.sin(ut);z.x=w*X,z.y=M*b,z.z=w*ct,g.push(z.x,z.y,z.z),x.push(0,b,0),I.x=ct*.5+.5,I.y=X*.5*b+.5,S.push(I.x,I.y),E++}for(let et=0;et<l;et++){const V=H+et,ut=F+et;C===!0?m.push(ut,ut+1,V):m.push(ut+1,ut,V),O+=3}v.addGroup(y,O,C===!0?1:2),y+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rm extends Ei{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const c=[],h=[];d(l),v(s),m(),this.setAttribute("position",new ln(c,3)),this.setAttribute("normal",new ln(c.slice(),3)),this.setAttribute("uv",new ln(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(L){const U=new W,C=new W,H=new W;for(let I=0;I<i.length;I+=3)S(i[I+0],U),S(i[I+1],C),S(i[I+2],H),p(U,C,H,L)}function p(L,U,C,H){const I=H+1,z=[];for(let O=0;O<=I;O++){z[O]=[];const w=L.clone().lerp(C,O/I),b=U.clone().lerp(C,O/I),F=I-O;for(let et=0;et<=F;et++)et===0&&O===I?z[O][et]=w:z[O][et]=w.clone().lerp(b,et/F)}for(let O=0;O<I;O++)for(let w=0;w<2*(I-O)-1;w++){const b=Math.floor(w/2);w%2===0?(x(z[O][b+1]),x(z[O+1][b]),x(z[O][b])):(x(z[O][b+1]),x(z[O+1][b+1]),x(z[O+1][b]))}}function v(L){const U=new W;for(let C=0;C<c.length;C+=3)U.x=c[C+0],U.y=c[C+1],U.z=c[C+2],U.normalize().multiplyScalar(L),c[C+0]=U.x,c[C+1]=U.y,c[C+2]=U.z}function m(){const L=new W;for(let U=0;U<c.length;U+=3){L.x=c[U+0],L.y=c[U+1],L.z=c[U+2];const C=M(L)/2/Math.PI+.5,H=y(L)/Math.PI+.5;h.push(C,1-H)}E(),g()}function g(){for(let L=0;L<h.length;L+=6){const U=h[L+0],C=h[L+2],H=h[L+4],I=Math.max(U,C,H),z=Math.min(U,C,H);I>.9&&z<.1&&(U<.2&&(h[L+0]+=1),C<.2&&(h[L+2]+=1),H<.2&&(h[L+4]+=1))}}function x(L){c.push(L.x,L.y,L.z)}function S(L,U){const C=L*3;U.x=e[C+0],U.y=e[C+1],U.z=e[C+2]}function E(){const L=new W,U=new W,C=new W,H=new W,I=new qt,z=new qt,O=new qt;for(let w=0,b=0;w<c.length;w+=9,b+=6){L.set(c[w+0],c[w+1],c[w+2]),U.set(c[w+3],c[w+4],c[w+5]),C.set(c[w+6],c[w+7],c[w+8]),I.set(h[b+0],h[b+1]),z.set(h[b+2],h[b+3]),O.set(h[b+4],h[b+5]),H.copy(L).add(U).add(C).divideScalar(3);const F=M(H);R(I,b+0,L,F),R(z,b+2,U,F),R(O,b+4,C,F)}}function R(L,U,C,H){H<0&&L.x===1&&(h[U]=L.x-1),C.x===0&&C.z===0&&(h[U]=H/2/Math.PI+.5)}function M(L){return Math.atan2(L.z,-L.x)}function y(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rm(e.vertices,e.indices,e.radius,e.details)}}class zc extends rm{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new zc(e.radius,e.detail)}}class Ks extends Ei{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),v=d+1,m=p+1,g=e/d,x=i/p,S=[],E=[],R=[],M=[];for(let y=0;y<m;y++){const L=y*x-h;for(let U=0;U<v;U++){const C=U*g-c;E.push(C,-L,0),R.push(0,0,1),M.push(U/d),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let L=0;L<d;L++){const U=L+v*y,C=L+v*(y+1),H=L+1+v*(y+1),I=L+1+v*y;S.push(U,C,I),S.push(C,H,I)}this.setIndex(S),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(R,3)),this.setAttribute("uv",new ln(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.width,e.height,e.widthSegments,e.heightSegments)}}class Js extends Ei{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let v=0;const m=[],g=new W,x=new W,S=[],E=[],R=[],M=[];for(let y=0;y<=s;y++){const L=[],U=y/s;let C=0;y===0&&h===0?C=.5/i:y===s&&p===Math.PI&&(C=-.5/i);for(let H=0;H<=i;H++){const I=H/i;g.x=-e*Math.cos(l+I*c)*Math.sin(h+U*d),g.y=e*Math.cos(h+U*d),g.z=e*Math.sin(l+I*c)*Math.sin(h+U*d),E.push(g.x,g.y,g.z),x.copy(g).normalize(),R.push(x.x,x.y,x.z),M.push(I+C,1-U),L.push(v++)}m.push(L)}for(let y=0;y<s;y++)for(let L=0;L<i;L++){const U=m[y][L+1],C=m[y][L],H=m[y+1][L],I=m[y+1][L+1];(y!==0||h>0)&&S.push(U,C,I),(y!==s-1||p<Math.PI)&&S.push(C,H,I)}this.setIndex(S),this.setAttribute("position",new ln(E,3)),this.setAttribute("normal",new ln(R,3)),this.setAttribute("uv",new ln(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ke extends Cl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jx,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class qE extends Ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class WE extends Cl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class YE extends Cl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ic extends zn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class jE extends Ic{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Xd=new tn,Q_=new W,K_=new W;class my{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new tn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tm,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Q_.setFromMatrixPosition(e.matrixWorld),i.position.copy(Q_),K_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(K_),i.updateMatrixWorld(),Xd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Xd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const J_=new tn,vl=new W,qd=new W;class ZE extends my{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new Xe(2,1,1,1),new Xe(0,1,1,1),new Xe(3,1,1,1),new Xe(1,1,1,1),new Xe(3,0,1,1),new Xe(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),vl.setFromMatrixPosition(e.matrixWorld),s.position.copy(vl),qd.copy(s.position),qd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(qd),s.updateMatrixWorld(),l.makeTranslation(-vl.x,-vl.y,-vl.z),J_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(J_)}}class QE extends Ic{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new ZE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gy extends ly{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const v=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=v*this.view.offsetX,h=c+v*this.view.width,d-=m*this.view.offsetY,p=d-m*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class KE extends my{constructor(){super(new gy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class JE extends Ic{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new KE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $E extends Ic{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class tT extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class eT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=$_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function $_(){return performance.now()}const tx=new tn;class nT{constructor(e,i,s=0,l=1/0){this.ray=new iy(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new $p,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return tx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tx),this}intersectObject(e,i=!0,s=[]){return Hp(e,this,s,i),s.sort(ex),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)Hp(e[l],this,s,i);return s.sort(ex),s}}function ex(o,e){return o.distance-e.distance}function Hp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Hp(c[h],e,i,!0)}}function nx(o,e,i,s){const l=iT(s);switch(i){case qx:return o*e;case Yx:return o*e;case jx:return o*e*2;case Zx:return o*e/l.components*l.byteLength;case Zp:return o*e/l.components*l.byteLength;case Qx:return o*e*2/l.components*l.byteLength;case Qp:return o*e*2/l.components*l.byteLength;case Wx:return o*e*3/l.components*l.byteLength;case Oi:return o*e*4/l.components*l.byteLength;case Kp:return o*e*4/l.components*l.byteLength;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ac:case wc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case pp:case gp:return Math.max(o,16)*Math.max(e,8)/4;case dp:case mp:return Math.max(o,8)*Math.max(e,8)/2;case vp:case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case xp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Sp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case Mp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ep:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Up:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Lp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Rc:case Op:case Pp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Kx:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ip:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function iT(o){switch(o){case Da:case Vx:return{byteLength:1,components:1};case Ml:case kx:case bl:return{byteLength:2,components:1};case Yp:case jp:return{byteLength:2,components:4};case tr:case Wp:case Aa:return{byteLength:4,components:1};case Xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vy(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function aT(o){const e=new WeakMap;function i(d,p){const v=d.array,m=d.usage,g=v.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,v,m),d.onUploadCallback();let S;if(v instanceof Float32Array)S=o.FLOAT;else if(v instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(v instanceof Int16Array)S=o.SHORT;else if(v instanceof Uint32Array)S=o.UNSIGNED_INT;else if(v instanceof Int32Array)S=o.INT;else if(v instanceof Int8Array)S=o.BYTE;else if(v instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:x,type:S,bytesPerElement:v.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,v){const m=p.array,g=p.updateRanges;if(o.bindBuffer(v,d),g.length===0)o.bufferSubData(v,0,m);else{g.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<g.length;S++){const E=g[x],R=g[S];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++x,g[x]=R)}g.length=x+1;for(let S=0,E=g.length;S<E;S++){const R=g[S];o.bufferSubData(v,R.start*m.BYTES_PER_ELEMENT,m,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const m=e.get(d);(!m||m.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const v=e.get(d);if(v===void 0)e.set(d,i(d,p));else if(v.version<d.version){if(v.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(v.buffer,d,p),v.version=d.version}}return{get:l,remove:c,update:h}}var sT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rT=`#ifdef USE_ALPHAHASH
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
#endif`,oT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fT=`#ifdef USE_AOMAP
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
#endif`,hT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dT=`#ifdef USE_BATCHING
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
#endif`,pT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_T=`#ifdef USE_IRIDESCENCE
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
#endif`,xT=`#ifdef USE_BUMPMAP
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
#endif`,yT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ET=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,TT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,AT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,RT=`#define PI 3.141592653589793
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
} // validated`,CT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,DT=`vec3 transformedNormal = objectNormal;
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
#endif`,NT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,UT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,OT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,PT="gl_FragColor = linearToOutputTexel( gl_FragColor );",zT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,IT=`#ifdef USE_ENVMAP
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
#endif`,BT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,FT=`#ifdef USE_ENVMAP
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
#endif`,HT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,GT=`#ifdef USE_ENVMAP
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
#endif`,VT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,XT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,WT=`#ifdef USE_GRADIENTMAP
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
}`,YT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ZT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,QT=`uniform bool receiveShadow;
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
#endif`,KT=`#ifdef USE_ENVMAP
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
#endif`,JT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,tb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nb=`PhysicalMaterial material;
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
#endif`,ib=`struct PhysicalMaterial {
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
}`,ab=`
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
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
#endif`,rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ob=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,db=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pb=`#if defined( USE_POINTS_UV )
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
#endif`,mb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_b=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yb=`#ifdef USE_MORPHTARGETS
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
#endif`,Sb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ab=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wb=`#ifdef USE_NORMALMAP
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
#endif`,Rb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Db=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ob=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ib=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,kb=`float getShadowMask() {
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
}`,Xb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yb=`#ifdef USE_SKINNING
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
#endif`,jb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#ifdef USE_TRANSMISSION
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
#endif`,t2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const a2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s2=`uniform sampler2D t2D;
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,l2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c2=`#include <common>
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
}`,f2=`#if DEPTH_PACKING == 3200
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
}`,h2=`#define DISTANCE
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
}`,d2=`#define DISTANCE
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
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`uniform float scale;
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
}`,v2=`uniform vec3 diffuse;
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
}`,_2=`#include <common>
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
}`,x2=`uniform vec3 diffuse;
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
}`,y2=`#define LAMBERT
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
}`,S2=`#define LAMBERT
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
}`,M2=`#define MATCAP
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
}`,E2=`#define MATCAP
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
}`,T2=`#define NORMAL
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
}`,b2=`#define NORMAL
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
}`,A2=`#define PHONG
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
}`,w2=`#define PHONG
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
}`,R2=`#define STANDARD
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
}`,C2=`#define STANDARD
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
}`,D2=`#define TOON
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
}`,N2=`#define TOON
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
}`,U2=`uniform float size;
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
}`,L2=`uniform vec3 diffuse;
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
}`,O2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,z2=`uniform float rotation;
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
}`,I2=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:sT,alphahash_pars_fragment:rT,alphamap_fragment:oT,alphamap_pars_fragment:lT,alphatest_fragment:uT,alphatest_pars_fragment:cT,aomap_fragment:fT,aomap_pars_fragment:hT,batching_pars_vertex:dT,batching_vertex:pT,begin_vertex:mT,beginnormal_vertex:gT,bsdfs:vT,iridescence_fragment:_T,bumpmap_pars_fragment:xT,clipping_planes_fragment:yT,clipping_planes_pars_fragment:ST,clipping_planes_pars_vertex:MT,clipping_planes_vertex:ET,color_fragment:TT,color_pars_fragment:bT,color_pars_vertex:AT,color_vertex:wT,common:RT,cube_uv_reflection_fragment:CT,defaultnormal_vertex:DT,displacementmap_pars_vertex:NT,displacementmap_vertex:UT,emissivemap_fragment:LT,emissivemap_pars_fragment:OT,colorspace_fragment:PT,colorspace_pars_fragment:zT,envmap_fragment:IT,envmap_common_pars_fragment:BT,envmap_pars_fragment:FT,envmap_pars_vertex:HT,envmap_physical_pars_fragment:KT,envmap_vertex:GT,fog_vertex:VT,fog_pars_vertex:kT,fog_fragment:XT,fog_pars_fragment:qT,gradientmap_pars_fragment:WT,lightmap_pars_fragment:YT,lights_lambert_fragment:jT,lights_lambert_pars_fragment:ZT,lights_pars_begin:QT,lights_toon_fragment:JT,lights_toon_pars_fragment:$T,lights_phong_fragment:tb,lights_phong_pars_fragment:eb,lights_physical_fragment:nb,lights_physical_pars_fragment:ib,lights_fragment_begin:ab,lights_fragment_maps:sb,lights_fragment_end:rb,logdepthbuf_fragment:ob,logdepthbuf_pars_fragment:lb,logdepthbuf_pars_vertex:ub,logdepthbuf_vertex:cb,map_fragment:fb,map_pars_fragment:hb,map_particle_fragment:db,map_particle_pars_fragment:pb,metalnessmap_fragment:mb,metalnessmap_pars_fragment:gb,morphinstance_vertex:vb,morphcolor_vertex:_b,morphnormal_vertex:xb,morphtarget_pars_vertex:yb,morphtarget_vertex:Sb,normal_fragment_begin:Mb,normal_fragment_maps:Eb,normal_pars_fragment:Tb,normal_pars_vertex:bb,normal_vertex:Ab,normalmap_pars_fragment:wb,clearcoat_normal_fragment_begin:Rb,clearcoat_normal_fragment_maps:Cb,clearcoat_pars_fragment:Db,iridescence_pars_fragment:Nb,opaque_fragment:Ub,packing:Lb,premultiplied_alpha_fragment:Ob,project_vertex:Pb,dithering_fragment:zb,dithering_pars_fragment:Ib,roughnessmap_fragment:Bb,roughnessmap_pars_fragment:Fb,shadowmap_pars_fragment:Hb,shadowmap_pars_vertex:Gb,shadowmap_vertex:Vb,shadowmask_pars_fragment:kb,skinbase_vertex:Xb,skinning_pars_vertex:qb,skinning_vertex:Wb,skinnormal_vertex:Yb,specularmap_fragment:jb,specularmap_pars_fragment:Zb,tonemapping_fragment:Qb,tonemapping_pars_fragment:Kb,transmission_fragment:Jb,transmission_pars_fragment:$b,uv_pars_fragment:t2,uv_pars_vertex:e2,uv_vertex:n2,worldpos_vertex:i2,background_vert:a2,background_frag:s2,backgroundCube_vert:r2,backgroundCube_frag:o2,cube_vert:l2,cube_frag:u2,depth_vert:c2,depth_frag:f2,distanceRGBA_vert:h2,distanceRGBA_frag:d2,equirect_vert:p2,equirect_frag:m2,linedashed_vert:g2,linedashed_frag:v2,meshbasic_vert:_2,meshbasic_frag:x2,meshlambert_vert:y2,meshlambert_frag:S2,meshmatcap_vert:M2,meshmatcap_frag:E2,meshnormal_vert:T2,meshnormal_frag:b2,meshphong_vert:A2,meshphong_frag:w2,meshphysical_vert:R2,meshphysical_frag:C2,meshtoon_vert:D2,meshtoon_frag:N2,points_vert:U2,points_frag:L2,shadow_vert:O2,shadow_frag:P2,sprite_vert:z2,sprite_frag:I2},Bt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},ji={basic:{uniforms:Yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:Yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:Yn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:Yn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:Yn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Se(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:Yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:Yn([Bt.points,Bt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:Yn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:Yn([Bt.common,Bt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:Yn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:Yn([Bt.sprite,Bt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:Yn([Bt.common,Bt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:Yn([Bt.lights,Bt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ji.physical={uniforms:Yn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const xc={r:0,b:0,g:0},Xs=new Ki,B2=new tn;function F2(o,e,i,s,l,c,h){const d=new Se(0);let p=c===!0?0:1,v,m,g=null,x=0,S=null;function E(U){let C=U.isScene===!0?U.background:null;return C&&C.isTexture&&(C=(U.backgroundBlurriness>0?i:e).get(C)),C}function R(U){let C=!1;const H=E(U);H===null?y(d,p):H&&H.isColor&&(y(H,1),C=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||C)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(U,C){const H=E(C);H&&(H.isCubeTexture||H.mapping===Pc)?(m===void 0&&(m=new Be(new nr(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:go(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(I,z,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(m)),Xs.copy(C.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.material.uniforms.envMap.value=H,m.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(B2.makeRotationFromEuler(Xs)),m.material.toneMapped=Oe.getTransfer(H.colorSpace)!==ke,(g!==H||x!==H.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=H,x=H.version,S=o.toneMapping),m.layers.enableAll(),U.unshift(m,m.geometry,m.material,0,0,null)):H&&H.isTexture&&(v===void 0&&(v=new Be(new Ks(2,2),new gs({name:"BackgroundMaterial",uniforms:go(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),Object.defineProperty(v.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(v)),v.material.uniforms.t2D.value=H,v.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,v.material.toneMapped=Oe.getTransfer(H.colorSpace)!==ke,H.matrixAutoUpdate===!0&&H.updateMatrix(),v.material.uniforms.uvTransform.value.copy(H.matrix),(g!==H||x!==H.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,g=H,x=H.version,S=o.toneMapping),v.layers.enableAll(),U.unshift(v,v.geometry,v.material,0,0,null))}function y(U,C){U.getRGB(xc,oy(o)),s.buffers.color.setClear(xc.r,xc.g,xc.b,C,h)}function L(){m!==void 0&&(m.geometry.dispose(),m.material.dispose()),v!==void 0&&(v.geometry.dispose(),v.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(U,C=1){d.set(U),p=C,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,y(d,p)},render:R,addToRenderList:M,dispose:L}}function H2(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,h=!1;function d(b,F,et,V,ut){let ct=!1;const X=g(V,et,F);c!==X&&(c=X,v(c.object)),ct=S(b,V,et,ut),ct&&E(b,V,et,ut),ut!==null&&e.update(ut,o.ELEMENT_ARRAY_BUFFER),(ct||h)&&(h=!1,C(b,F,et,V),ut!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ut).buffer))}function p(){return o.createVertexArray()}function v(b){return o.bindVertexArray(b)}function m(b){return o.deleteVertexArray(b)}function g(b,F,et){const V=et.wireframe===!0;let ut=s[b.id];ut===void 0&&(ut={},s[b.id]=ut);let ct=ut[F.id];ct===void 0&&(ct={},ut[F.id]=ct);let X=ct[V];return X===void 0&&(X=x(p()),ct[V]=X),X}function x(b){const F=[],et=[],V=[];for(let ut=0;ut<i;ut++)F[ut]=0,et[ut]=0,V[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:et,attributeDivisors:V,object:b,attributes:{},index:null}}function S(b,F,et,V){const ut=c.attributes,ct=F.attributes;let X=0;const it=et.getAttributes();for(const Z in it)if(it[Z].location>=0){const St=ut[Z];let Ft=ct[Z];if(Ft===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Ft=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Ft=b.instanceColor)),St===void 0||St.attribute!==Ft||Ft&&St.data!==Ft.data)return!0;X++}return c.attributesNum!==X||c.index!==V}function E(b,F,et,V){const ut={},ct=F.attributes;let X=0;const it=et.getAttributes();for(const Z in it)if(it[Z].location>=0){let St=ct[Z];St===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));const Ft={};Ft.attribute=St,St&&St.data&&(Ft.data=St.data),ut[Z]=Ft,X++}c.attributes=ut,c.attributesNum=X,c.index=V}function R(){const b=c.newAttributes;for(let F=0,et=b.length;F<et;F++)b[F]=0}function M(b){y(b,0)}function y(b,F){const et=c.newAttributes,V=c.enabledAttributes,ut=c.attributeDivisors;et[b]=1,V[b]===0&&(o.enableVertexAttribArray(b),V[b]=1),ut[b]!==F&&(o.vertexAttribDivisor(b,F),ut[b]=F)}function L(){const b=c.newAttributes,F=c.enabledAttributes;for(let et=0,V=F.length;et<V;et++)F[et]!==b[et]&&(o.disableVertexAttribArray(et),F[et]=0)}function U(b,F,et,V,ut,ct,X){X===!0?o.vertexAttribIPointer(b,F,et,ut,ct):o.vertexAttribPointer(b,F,et,V,ut,ct)}function C(b,F,et,V){R();const ut=V.attributes,ct=et.getAttributes(),X=F.defaultAttributeValues;for(const it in ct){const Z=ct[it];if(Z.location>=0){let Mt=ut[it];if(Mt===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),Mt!==void 0){const St=Mt.normalized,Ft=Mt.itemSize,Jt=e.get(Mt);if(Jt===void 0)continue;const ve=Jt.buffer,N=Jt.type,Q=Jt.bytesPerElement,_t=N===o.INT||N===o.UNSIGNED_INT||Mt.gpuType===Wp;if(Mt.isInterleavedBufferAttribute){const dt=Mt.data,Rt=dt.stride,Ct=Mt.offset;if(dt.isInstancedInterleavedBuffer){for(let pt=0;pt<Z.locationSize;pt++)y(Z.location+pt,dt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let pt=0;pt<Z.locationSize;pt++)M(Z.location+pt);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let pt=0;pt<Z.locationSize;pt++)U(Z.location+pt,Ft/Z.locationSize,N,St,Rt*Q,(Ct+Ft/Z.locationSize*pt)*Q,_t)}else{if(Mt.isInstancedBufferAttribute){for(let dt=0;dt<Z.locationSize;dt++)y(Z.location+dt,Mt.meshPerAttribute);b.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let dt=0;dt<Z.locationSize;dt++)M(Z.location+dt);o.bindBuffer(o.ARRAY_BUFFER,ve);for(let dt=0;dt<Z.locationSize;dt++)U(Z.location+dt,Ft/Z.locationSize,N,St,Ft*Q,Ft/Z.locationSize*dt*Q,_t)}}else if(X!==void 0){const St=X[it];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}L()}function H(){O();for(const b in s){const F=s[b];for(const et in F){const V=F[et];for(const ut in V)m(V[ut].object),delete V[ut];delete F[et]}delete s[b]}}function I(b){if(s[b.id]===void 0)return;const F=s[b.id];for(const et in F){const V=F[et];for(const ut in V)m(V[ut].object),delete V[ut];delete F[et]}delete s[b.id]}function z(b){for(const F in s){const et=s[F];if(et[b.id]===void 0)continue;const V=et[b.id];for(const ut in V)m(V[ut].object),delete V[ut];delete et[b.id]}}function O(){w(),h=!0,c!==l&&(c=l,v(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:O,resetDefaultState:w,dispose:H,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:M,disableUnusedAttributes:L}}function G2(o,e,i){let s;function l(v){s=v}function c(v,m){o.drawArrays(s,v,m),i.update(m,s,1)}function h(v,m,g){g!==0&&(o.drawArraysInstanced(s,v,m,g),i.update(m,s,g))}function d(v,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,v,0,m,0,g);let S=0;for(let E=0;E<g;E++)S+=m[E];i.update(S,s,1)}function p(v,m,g,x){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<v.length;E++)h(v[E],m[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(s,v,0,m,0,x,0,g);let E=0;for(let R=0;R<g;R++)E+=m[R]*x[R];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function V2(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==Oi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const O=z===bl&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Da&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==Aa&&!O)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let v=i.precision!==void 0?i.precision:"highp";const m=p(v);m!==v&&(console.warn("THREE.WebGLRenderer:",v,"not supported, using",m,"instead."),v=m);const g=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),L=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),C=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),H=E>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:v,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:L,maxVaryings:U,maxFragmentUniforms:C,vertexTextures:H,maxSamples:I}}function k2(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new fs,d=new ge,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const S=g.length!==0||x||s!==0||l;return l=x,s=g.length,S},this.beginShadows=function(){c=!0,m(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=m(g,x,0)},this.setState=function(g,x,S){const E=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,y=o.get(g);if(!l||E===null||E.length===0||c&&!M)c?m(null):v();else{const L=c?0:s,U=L*4;let C=y.clippingState||null;p.value=C,C=m(E,x,U,S);for(let H=0;H!==U;++H)C[H]=i[H];y.clippingState=C,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=L}};function v(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function m(g,x,S,E){const R=g!==null?g.length:0;let M=null;if(R!==0){if(M=p.value,E!==!0||M===null){const y=S+R*4,L=x.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<y)&&(M=new Float32Array(y));for(let U=0,C=S;U!==R;++U,C+=4)h.copy(g[U]).applyMatrix4(L,d),h.normal.toArray(M,C),M[C+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function X2(o){let e=new WeakMap;function i(h,d){return d===cp?h.mapping=co:d===fp&&(h.mapping=fo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===cp||d===fp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const v=new wE(p.height);return v.fromEquirectangularTexture(o,h),e.set(h,v),h.addEventListener("dispose",l),i(v.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const so=4,ix=[.125,.215,.35,.446,.526,.582],js=20,Wd=new gy,ax=new Se;let Yd=null,jd=0,Zd=0,Qd=!1;const Ws=(1+Math.sqrt(5))/2,no=1/Ws,sx=[new W(-Ws,no,0),new W(Ws,no,0),new W(-no,0,Ws),new W(no,0,Ws),new W(0,Ws,-no),new W(0,Ws,no),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class rx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){Yd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Zd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Yd,jd,Zd),this._renderer.xr.enabled=Qd,e.scissorTest=!1,yc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===co||e.mapping===fo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Yd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Zd=this._renderer.getActiveMipmapLevel(),Qd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:bl,format:Oi,colorSpace:mo,depthBuffer:!1},l=ox(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ox(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q2(c)),this._blurMaterial=W2(c,e,i)}return l}_compileMaterial(e){const i=new Be(this._lodPlanes[0],e);this._renderer.compile(i,Wd)}_sceneToCubeUV(e,i,s,l){const d=new hi(90,1,i,s),p=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],m=this._renderer,g=m.autoClear,x=m.toneMapping;m.getClearColor(ax),m.toneMapping=ps,m.autoClear=!1;const S=new ao({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),E=new Be(new nr,S);let R=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,R=!0):(S.color.copy(ax),R=!0);for(let y=0;y<6;y++){const L=y%3;L===0?(d.up.set(0,p[y],0),d.lookAt(v[y],0,0)):L===1?(d.up.set(0,0,p[y]),d.lookAt(0,v[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,v[y]));const U=this._cubeSize;yc(l,L*U,y>2?U:0,U,U),m.setRenderTarget(l),R&&m.render(E,d),m.render(e,d)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=x,m.autoClear=g,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===co||e.mapping===fo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new Be(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;yc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Wd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=sx[(l-c-1)%sx.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const p=this._renderer,v=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,g=new Be(this._lodPlanes[l],v),x=v.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*js-1),R=c/E,M=isFinite(c)?1+Math.floor(m*R):js;M>js&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${js}`);const y=[];let L=0;for(let z=0;z<js;++z){const O=z/R,w=Math.exp(-O*O/2);y.push(w),z===0?L+=w:z<M&&(L+=2*w)}for(let z=0;z<y.length;z++)y[z]=y[z]/L;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:U}=this;x.dTheta.value=E,x.mipInt.value=U-s;const C=this._sizeLods[l],H=3*C*(l>U-so?l-U+so:0),I=4*(this._cubeSize-C);yc(i,H,I,3*C,2*C),p.setRenderTarget(i),p.render(g,Wd)}}function q2(o){const e=[],i=[],s=[];let l=o;const c=o-so+1+ix.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-so?p=ix[h-o+so-1]:h===0&&(p=0),s.push(p);const v=1/(d-2),m=-v,g=1+v,x=[m,m,g,m,g,g,m,m,g,g,m,g],S=6,E=6,R=3,M=2,y=1,L=new Float32Array(R*E*S),U=new Float32Array(M*E*S),C=new Float32Array(y*E*S);for(let I=0;I<S;I++){const z=I%3*2/3-1,O=I>2?0:-1,w=[z,O,0,z+2/3,O,0,z+2/3,O+1,0,z,O,0,z+2/3,O+1,0,z,O+1,0];L.set(w,R*E*I),U.set(x,M*E*I);const b=[I,I,I,I,I,I];C.set(b,y*E*I)}const H=new Ei;H.setAttribute("position",new Qi(L,R)),H.setAttribute("uv",new Qi(U,M)),H.setAttribute("faceIndex",new Qi(C,y)),e.push(H),l>so&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ox(o,e,i){const s=new er(o,e,i);return s.texture.mapping=Pc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function yc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function W2(o,e,i){const s=new Float32Array(js),l=new W(0,1,0);return new gs({name:"SphericalGaussianBlur",defines:{n:js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:om(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function lx(){return new gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:om(),fragmentShader:`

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
		`,blending:ds,depthTest:!1,depthWrite:!1})}function ux(){return new gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:om(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ds,depthTest:!1,depthWrite:!1})}function om(){return`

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
	`}function Y2(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,v=p===cp||p===fp,m=p===co||p===fo;if(v||m){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new rx(o)),g=v?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return v&&S&&S.height>0||m&&S&&l(S)?(i===null&&(i=new rx(o)),g=v?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const v=6;for(let m=0;m<v;m++)d[m]!==void 0&&p++;return p===v}function c(d){const p=d.target;p.removeEventListener("dispose",c);const v=e.get(p);v!==void 0&&(e.delete(p),v.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function j2(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&io("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function Z2(o,e,i,s){const l={},c=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const S=c.get(x);S&&(e.remove(S),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function v(g){const x=[],S=g.index,E=g.attributes.position;let R=0;if(S!==null){const L=S.array;R=S.version;for(let U=0,C=L.length;U<C;U+=3){const H=L[U+0],I=L[U+1],z=L[U+2];x.push(H,I,I,z,z,H)}}else if(E!==void 0){const L=E.array;R=E.version;for(let U=0,C=L.length/3-1;U<C;U+=3){const H=U+0,I=U+1,z=U+2;x.push(H,I,I,z,z,H)}}else return;const M=new(ty(x)?ry:sy)(x,1);M.version=R;const y=c.get(g);y&&e.remove(y),c.set(g,M)}function m(g){const x=c.get(g);if(x){const S=g.index;S!==null&&x.version<S.version&&v(g)}else v(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:m}}function Q2(o,e,i){let s;function l(x){s=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function p(x,S){o.drawElements(s,S,c,x*h),i.update(S,s,1)}function v(x,S,E){E!==0&&(o.drawElementsInstanced(s,S,c,x*h,E),i.update(S,s,E))}function m(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,x,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,s,1)}function g(x,S,E,R){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)v(x[y]/h,S[y],R[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,x,0,R,0,E);let y=0;for(let L=0;L<E;L++)y+=S[L]*R[L];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=v,this.renderMultiDraw=m,this.renderMultiDrawInstances=g}function K2(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function J2(o,e,i){const s=new WeakMap,l=new Xe;function c(h,d,p){const v=h.morphTargetInfluences,m=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=m!==void 0?m.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let b=function(){O.dispose(),s.delete(d),d.removeEventListener("dispose",b)};var S=b;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),R===!0&&(C=2),M===!0&&(C=3);let H=d.attributes.position.count*C,I=1;H>e.maxTextureSize&&(I=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const z=new Float32Array(H*I*4*g),O=new ny(z,H,I,g);O.type=Aa,O.needsUpdate=!0;const w=C*4;for(let F=0;F<g;F++){const et=y[F],V=L[F],ut=U[F],ct=H*I*4*F;for(let X=0;X<et.count;X++){const it=X*w;E===!0&&(l.fromBufferAttribute(et,X),z[ct+it+0]=l.x,z[ct+it+1]=l.y,z[ct+it+2]=l.z,z[ct+it+3]=0),R===!0&&(l.fromBufferAttribute(V,X),z[ct+it+4]=l.x,z[ct+it+5]=l.y,z[ct+it+6]=l.z,z[ct+it+7]=0),M===!0&&(l.fromBufferAttribute(ut,X),z[ct+it+8]=l.x,z[ct+it+9]=l.y,z[ct+it+10]=l.z,z[ct+it+11]=ut.itemSize===4?l.w:1)}}x={count:g,texture:O,size:new qt(H,I)},s.set(d,x),d.addEventListener("dispose",b)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<v.length;M++)E+=v[M];const R=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",v)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function $2(o,e,i,s){let l=new WeakMap;function c(p){const v=s.render.frame,m=p.geometry,g=e.get(p,m);if(l.get(g)!==v&&(e.update(g),l.set(g,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==v&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==v&&(x.update(),l.set(x,v))}return g}function h(){l=new WeakMap}function d(p){const v=p.target;v.removeEventListener("dispose",d),i.remove(v.instanceMatrix),v.instanceColor!==null&&i.remove(v.instanceColor)}return{update:c,dispose:h}}const _y=new jn,cx=new cy(1,1),xy=new ny,yy=new fE,Sy=new uy,fx=[],hx=[],dx=new Float32Array(16),px=new Float32Array(9),mx=new Float32Array(4);function _o(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=fx[l];if(c===void 0&&(c=new Float32Array(l),fx[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Bc(o,e){let i=hx[e];i===void 0&&(i=new Int32Array(e),hx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function tA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function eA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function nA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function iA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function aA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;mx.set(s),o.uniformMatrix2fv(this.addr,!1,mx),xn(i,s)}}function sA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;px.set(s),o.uniformMatrix3fv(this.addr,!1,px),xn(i,s)}}function rA(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;dx.set(s),o.uniformMatrix4fv(this.addr,!1,dx),xn(i,s)}}function oA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function lA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function uA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function cA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function fA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function hA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function dA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function pA(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function mA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(cx.compareFunction=$x,c=cx):c=_y,i.setTexture2D(e||c,l)}function gA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||yy,l)}function vA(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Sy,l)}function _A(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||xy,l)}function xA(o){switch(o){case 5126:return tA;case 35664:return eA;case 35665:return nA;case 35666:return iA;case 35674:return aA;case 35675:return sA;case 35676:return rA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return uA;case 35669:case 35673:return cA;case 5125:return fA;case 36294:return hA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return _A}}function yA(o,e){o.uniform1fv(this.addr,e)}function SA(o,e){const i=_o(e,this.size,2);o.uniform2fv(this.addr,i)}function MA(o,e){const i=_o(e,this.size,3);o.uniform3fv(this.addr,i)}function EA(o,e){const i=_o(e,this.size,4);o.uniform4fv(this.addr,i)}function TA(o,e){const i=_o(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function bA(o,e){const i=_o(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function AA(o,e){const i=_o(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function wA(o,e){o.uniform1iv(this.addr,e)}function RA(o,e){o.uniform2iv(this.addr,e)}function CA(o,e){o.uniform3iv(this.addr,e)}function DA(o,e){o.uniform4iv(this.addr,e)}function NA(o,e){o.uniform1uiv(this.addr,e)}function UA(o,e){o.uniform2uiv(this.addr,e)}function LA(o,e){o.uniform3uiv(this.addr,e)}function OA(o,e){o.uniform4uiv(this.addr,e)}function PA(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||_y,c[h])}function zA(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||yy,c[h])}function IA(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Sy,c[h])}function BA(o,e,i){const s=this.cache,l=e.length,c=Bc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||xy,c[h])}function FA(o){switch(o){case 5126:return yA;case 35664:return SA;case 35665:return MA;case 35666:return EA;case 35674:return TA;case 35675:return bA;case 35676:return AA;case 5124:case 35670:return wA;case 35667:case 35671:return RA;case 35668:case 35672:return CA;case 35669:case 35673:return DA;case 5125:return NA;case 36294:return UA;case 36295:return LA;case 36296:return OA;case 35678:case 36198:case 36298:case 36306:case 35682:return PA;case 35679:case 36299:case 36307:return zA;case 35680:case 36300:case 36308:case 36293:return IA;case 36289:case 36303:case 36311:case 36292:return BA}}class HA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=xA(i.type)}}class GA{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=FA(i.type)}}class VA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const Kd=/(\w+)(\])?(\[|\.)?/g;function gx(o,e){o.seq.push(e),o.map[e.id]=e}function kA(o,e,i){const s=o.name,l=s.length;for(Kd.lastIndex=0;;){const c=Kd.exec(s),h=Kd.lastIndex;let d=c[1];const p=c[2]==="]",v=c[3];if(p&&(d=d|0),v===void 0||v==="["&&h+2===l){gx(i,v===void 0?new HA(d,o,e):new GA(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new VA(d),gx(i,g)),i=g}}}class Cc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);kA(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function vx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const XA=37297;let qA=0;function WA(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const _x=new ge;function YA(o){Oe._getMatrix(_x,Oe.workingColorSpace,o);const e=`mat3( ${_x.elements.map(i=>i.toFixed(4))} )`;switch(Oe.getTransfer(o)){case Nc:return[e,"LinearTransferOETF"];case ke:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function xx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+WA(o.getShaderSource(e),h)}else return l}function jA(o,e){const i=YA(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function ZA(o,e){let i;switch(e){case BM:i="Linear";break;case FM:i="Reinhard";break;case HM:i="Cineon";break;case Hx:i="ACESFilmic";break;case VM:i="AgX";break;case kM:i="Neutral";break;case GM:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Sc=new W;function QA(){Oe.getLuminanceCoefficients(Sc);const o=Sc.x.toFixed(4),e=Sc.y.toFixed(4),i=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KA(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xl).join(`
`)}function JA(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function $A(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function xl(o){return o!==""}function yx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gp(o){return o.replace(tw,nw)}const ew=new Map;function nw(o,e){let i=_e[e];if(i===void 0){const s=ew.get(e);if(s!==void 0)i=_e[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Gp(i)}const iw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mx(o){return o.replace(iw,aw)}function aw(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Ex(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function sw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ix?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Bx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function rw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case co:case fo:e="ENVMAP_TYPE_CUBE";break;case Pc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ow(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case fo:e="ENVMAP_MODE_REFRACTION";break}return e}function lw(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Fx:e="ENVMAP_BLENDING_MULTIPLY";break;case zM:e="ENVMAP_BLENDING_MIX";break;case IM:e="ENVMAP_BLENDING_ADD";break}return e}function uw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function cw(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=sw(i),v=rw(i),m=ow(i),g=lw(i),x=uw(i),S=KA(i),E=JA(c),R=l.createProgram();let M,y,L=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(xl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(xl).join(`
`),y.length>0&&(y+=`
`)):(M=[Ex(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xl).join(`
`),y=[Ex(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.envMap?"#define "+m:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ps?"#define TONE_MAPPING":"",i.toneMapping!==ps?_e.tonemapping_pars_fragment:"",i.toneMapping!==ps?ZA("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,jA("linearToOutputTexel",i.outputColorSpace),QA(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(xl).join(`
`)),h=Gp(h),h=yx(h,i),h=Sx(h,i),d=Gp(d),d=yx(d,i),d=Sx(d,i),h=Mx(h),d=Mx(d),i.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===D_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===D_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const U=L+M+h,C=L+y+d,H=vx(l,l.VERTEX_SHADER,U),I=vx(l,l.FRAGMENT_SHADER,C);l.attachShader(R,H),l.attachShader(R,I),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function z(F){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(R).trim(),V=l.getShaderInfoLog(H).trim(),ut=l.getShaderInfoLog(I).trim();let ct=!0,X=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(ct=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,H,I);else{const it=xx(l,H,"vertex"),Z=xx(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+et+`
`+it+`
`+Z)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(V===""||ut==="")&&(X=!1);X&&(F.diagnostics={runnable:ct,programLog:et,vertexShader:{log:V,prefix:M},fragmentShader:{log:ut,prefix:y}})}l.deleteShader(H),l.deleteShader(I),O=new Cc(l,R),w=$A(l,R)}let O;this.getUniforms=function(){return O===void 0&&z(this),O};let w;this.getAttributes=function(){return w===void 0&&z(this),w};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=l.getProgramParameter(R,XA)),b},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=qA++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=H,this.fragmentShader=I,this}let fw=0;class hw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new dw(e),i.set(e,s)),s}}class dw{constructor(e){this.id=fw++,this.code=e,this.usedTimes=0}}function pw(o,e,i,s,l,c,h){const d=new $p,p=new hw,v=new Set,m=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return v.add(w),w===0?"uv":`uv${w}`}function M(w,b,F,et,V){const ut=et.fog,ct=V.geometry,X=w.isMeshStandardMaterial?et.environment:null,it=(w.isMeshStandardMaterial?i:e).get(w.envMap||X),Z=it&&it.mapping===Pc?it.image.height:null,Mt=E[w.type];w.precision!==null&&(S=l.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const St=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ft=St!==void 0?St.length:0;let Jt=0;ct.morphAttributes.position!==void 0&&(Jt=1),ct.morphAttributes.normal!==void 0&&(Jt=2),ct.morphAttributes.color!==void 0&&(Jt=3);let ve,N,Q,_t;if(Mt){const Re=ji[Mt];ve=Re.vertexShader,N=Re.fragmentShader}else ve=w.vertexShader,N=w.fragmentShader,p.update(w),Q=p.getVertexShaderID(w),_t=p.getFragmentShaderID(w);const dt=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),Ct=V.isInstancedMesh===!0,pt=V.isBatchedMesh===!0,yt=!!w.map,Et=!!w.matcap,ae=!!it,G=!!w.aoMap,Ue=!!w.lightMap,$t=!!w.bumpMap,Wt=!!w.normalMap,wt=!!w.displacementMap,ue=!!w.emissiveMap,jt=!!w.metalnessMap,P=!!w.roughnessMap,A=w.anisotropy>0,Y=w.clearcoat>0,mt=w.dispersion>0,xt=w.iridescence>0,st=w.sheen>0,Ot=w.transmission>0,Dt=A&&!!w.anisotropyMap,Nt=Y&&!!w.clearcoatMap,he=Y&&!!w.clearcoatNormalMap,bt=Y&&!!w.clearcoatRoughnessMap,kt=xt&&!!w.iridescenceMap,te=xt&&!!w.iridescenceThicknessMap,ne=st&&!!w.sheenColorMap,Vt=st&&!!w.sheenRoughnessMap,me=!!w.specularMap,ce=!!w.specularColorMap,ze=!!w.specularIntensityMap,q=Ot&&!!w.transmissionMap,It=Ot&&!!w.thicknessMap,ft=!!w.gradientMap,Tt=!!w.alphaMap,Ht=w.alphaTest>0,Gt=!!w.alphaHash,fe=!!w.extensions;let en=ps;w.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(en=o.toneMapping);const yn={shaderID:Mt,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:N,defines:w.defines,customVertexShaderID:Q,customFragmentShaderID:_t,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:pt,batchingColor:pt&&V._colorsTexture!==null,instancing:Ct,instancingColor:Ct&&V.instanceColor!==null,instancingMorph:Ct&&V.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:mo,alphaToCoverage:!!w.alphaToCoverage,map:yt,matcap:Et,envMap:ae,envMapMode:ae&&it.mapping,envMapCubeUVHeight:Z,aoMap:G,lightMap:Ue,bumpMap:$t,normalMap:Wt,displacementMap:x&&wt,emissiveMap:ue,normalMapObjectSpace:Wt&&w.normalMapType===YM,normalMapTangentSpace:Wt&&w.normalMapType===Jx,metalnessMap:jt,roughnessMap:P,anisotropy:A,anisotropyMap:Dt,clearcoat:Y,clearcoatMap:Nt,clearcoatNormalMap:he,clearcoatRoughnessMap:bt,dispersion:mt,iridescence:xt,iridescenceMap:kt,iridescenceThicknessMap:te,sheen:st,sheenColorMap:ne,sheenRoughnessMap:Vt,specularMap:me,specularColorMap:ce,specularIntensityMap:ze,transmission:Ot,transmissionMap:q,thicknessMap:It,gradientMap:ft,opaque:w.transparent===!1&&w.blending===ro&&w.alphaToCoverage===!1,alphaMap:Tt,alphaTest:Ht,alphaHash:Gt,combine:w.combine,mapUv:yt&&R(w.map.channel),aoMapUv:G&&R(w.aoMap.channel),lightMapUv:Ue&&R(w.lightMap.channel),bumpMapUv:$t&&R(w.bumpMap.channel),normalMapUv:Wt&&R(w.normalMap.channel),displacementMapUv:wt&&R(w.displacementMap.channel),emissiveMapUv:ue&&R(w.emissiveMap.channel),metalnessMapUv:jt&&R(w.metalnessMap.channel),roughnessMapUv:P&&R(w.roughnessMap.channel),anisotropyMapUv:Dt&&R(w.anisotropyMap.channel),clearcoatMapUv:Nt&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:te&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&R(w.sheenRoughnessMap.channel),specularMapUv:me&&R(w.specularMap.channel),specularColorMapUv:ce&&R(w.specularColorMap.channel),specularIntensityMapUv:ze&&R(w.specularIntensityMap.channel),transmissionMapUv:q&&R(w.transmissionMap.channel),thicknessMapUv:It&&R(w.thicknessMap.channel),alphaMapUv:Tt&&R(w.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Wt||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!ct.attributes.uv&&(yt||Tt),fog:!!ut,useFog:w.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Rt,skinning:V.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ft,morphTextureStride:Jt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:en,decodeVideoTexture:yt&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===ke,decodeVideoTextureEmissive:ue&&w.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(w.emissiveMap.colorSpace)===ke,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ta,flipSided:w.side===ei,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:fe&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&w.extensions.multiDraw===!0||pt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return yn.vertexUv1s=v.has(1),yn.vertexUv2s=v.has(2),yn.vertexUv3s=v.has(3),v.clear(),yn}function y(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(L(b,w),U(b,w),b.push(o.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function L(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function U(w,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),w.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),w.push(d.mask)}function C(w){const b=E[w.type];let F;if(b){const et=ji[b];F=EE.clone(et.uniforms)}else F=w.uniforms;return F}function H(w,b){let F;for(let et=0,V=m.length;et<V;et++){const ut=m[et];if(ut.cacheKey===b){F=ut,++F.usedTimes;break}}return F===void 0&&(F=new cw(o,b,w,c),m.push(F)),F}function I(w){if(--w.usedTimes===0){const b=m.indexOf(w);m[b]=m[m.length-1],m.pop(),w.destroy()}}function z(w){p.remove(w)}function O(){p.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:C,acquireProgram:H,releaseProgram:I,releaseShaderCache:z,programs:m,dispose:O}}function mw(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function gw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Tx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function bx(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(g,x,S,E,R,M){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:x,material:S,groupOrder:E,renderOrder:g.renderOrder,z:R,group:M},o[e]=y):(y.id=g.id,y.object=g,y.geometry=x,y.material=S,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=R,y.group=M),e++,y}function d(g,x,S,E,R,M){const y=h(g,x,S,E,R,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function p(g,x,S,E,R,M){const y=h(g,x,S,E,R,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function v(g,x){i.length>1&&i.sort(g||gw),s.length>1&&s.sort(x||Tx),l.length>1&&l.sort(x||Tx)}function m(){for(let g=e,x=o.length;g<x;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:m,sort:v}}function vw(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new bx,o.set(s,[h])):l>=c.length?(h=new bx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function _w(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new W,color:new Se};break;case"SpotLight":i={position:new W,direction:new W,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new W,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new W,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new W,halfWidth:new W,halfHeight:new W};break}return o[e.id]=i,i}}}function xw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let yw=0;function Sw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Mw(o){const e=new _w,i=xw(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let v=0;v<9;v++)s.probe.push(new W);const l=new W,c=new tn,h=new tn;function d(v){let m=0,g=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let S=0,E=0,R=0,M=0,y=0,L=0,U=0,C=0,H=0,I=0,z=0;v.sort(Sw);for(let w=0,b=v.length;w<b;w++){const F=v[w],et=F.color,V=F.intensity,ut=F.distance,ct=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)m+=et.r*V,g+=et.g*V,x+=et.b*V;else if(F.isLightProbe){for(let X=0;X<9;X++)s.probe[X].addScaledVector(F.sh.coefficients[X],V);z++}else if(F.isDirectionalLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const it=F.shadow,Z=i.get(F);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=ct,s.directionalShadowMatrix[S]=F.shadow.matrix,L++}s.directional[S]=X,S++}else if(F.isSpotLight){const X=e.get(F);X.position.setFromMatrixPosition(F.matrixWorld),X.color.copy(et).multiplyScalar(V),X.distance=ut,X.coneCos=Math.cos(F.angle),X.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),X.decay=F.decay,s.spot[R]=X;const it=F.shadow;if(F.map&&(s.spotLightMap[H]=F.map,H++,it.updateMatrices(F),F.castShadow&&I++),s.spotLightMatrix[R]=it.matrix,F.castShadow){const Z=i.get(F);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.spotShadow[R]=Z,s.spotShadowMap[R]=ct,C++}R++}else if(F.isRectAreaLight){const X=e.get(F);X.color.copy(et).multiplyScalar(V),X.halfWidth.set(F.width*.5,0,0),X.halfHeight.set(0,F.height*.5,0),s.rectArea[M]=X,M++}else if(F.isPointLight){const X=e.get(F);if(X.color.copy(F.color).multiplyScalar(F.intensity),X.distance=F.distance,X.decay=F.decay,F.castShadow){const it=F.shadow,Z=i.get(F);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,Z.shadowCameraNear=it.camera.near,Z.shadowCameraFar=it.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=ct,s.pointShadowMatrix[E]=F.shadow.matrix,U++}s.point[E]=X,E++}else if(F.isHemisphereLight){const X=e.get(F);X.skyColor.copy(F.color).multiplyScalar(V),X.groundColor.copy(F.groundColor).multiplyScalar(V),s.hemi[y]=X,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=m,s.ambient[1]=g,s.ambient[2]=x;const O=s.hash;(O.directionalLength!==S||O.pointLength!==E||O.spotLength!==R||O.rectAreaLength!==M||O.hemiLength!==y||O.numDirectionalShadows!==L||O.numPointShadows!==U||O.numSpotShadows!==C||O.numSpotMaps!==H||O.numLightProbes!==z)&&(s.directional.length=S,s.spot.length=R,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=L,s.directionalShadowMap.length=L,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=C,s.spotShadowMap.length=C,s.directionalShadowMatrix.length=L,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=C+H-I,s.spotLightMap.length=H,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=z,O.directionalLength=S,O.pointLength=E,O.spotLength=R,O.rectAreaLength=M,O.hemiLength=y,O.numDirectionalShadows=L,O.numPointShadows=U,O.numSpotShadows=C,O.numSpotMaps=H,O.numLightProbes=z,s.version=yw++)}function p(v,m){let g=0,x=0,S=0,E=0,R=0;const M=m.matrixWorldInverse;for(let y=0,L=v.length;y<L;y++){const U=v[y];if(U.isDirectionalLight){const C=s.directional[g];C.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),g++}else if(U.isSpotLight){const C=s.spot[S];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(M),C.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),C.direction.sub(l),C.direction.transformDirection(M),S++}else if(U.isRectAreaLight){const C=s.rectArea[E];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(M),h.identity(),c.copy(U.matrixWorld),c.premultiply(M),h.extractRotation(c),C.halfWidth.set(U.width*.5,0,0),C.halfHeight.set(0,U.height*.5,0),C.halfWidth.applyMatrix4(h),C.halfHeight.applyMatrix4(h),E++}else if(U.isPointLight){const C=s.point[x];C.position.setFromMatrixPosition(U.matrixWorld),C.position.applyMatrix4(M),x++}else if(U.isHemisphereLight){const C=s.hemi[R];C.direction.setFromMatrixPosition(U.matrixWorld),C.direction.transformDirection(M),R++}}}return{setup:d,setupView:p,state:s}}function Ax(o){const e=new Mw(o),i=[],s=[];function l(m){v.camera=m,i.length=0,s.length=0}function c(m){i.push(m)}function h(m){s.push(m)}function d(){e.setup(i)}function p(m){e.setupView(i,m)}const v={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:v,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function Ew(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Ax(o),e.set(l,[d])):c>=h.length?(d=new Ax(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const Tw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bw=`uniform sampler2D shadow_pass;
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
}`;function Aw(o,e,i){let s=new tm;const l=new qt,c=new qt,h=new Xe,d=new WE({depthPacking:WM}),p=new YE,v={},m=i.maxTextureSize,g={[ms]:ei,[ei]:ms,[Ta]:Ta},x=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Tw,fragmentShader:bw}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new Ei;E.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new Be(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ix;let y=this.type;this.render=function(I,z,O){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const w=o.getRenderTarget(),b=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),et=o.state;et.setBlending(ds),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const V=y!==Ea&&this.type===Ea,ut=y===Ea&&this.type!==Ea;for(let ct=0,X=I.length;ct<X;ct++){const it=I[ct],Z=it.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const Mt=Z.getFrameExtents();if(l.multiply(Mt),c.copy(Z.mapSize),(l.x>m||l.y>m)&&(l.x>m&&(c.x=Math.floor(m/Mt.x),l.x=c.x*Mt.x,Z.mapSize.x=c.x),l.y>m&&(c.y=Math.floor(m/Mt.y),l.y=c.y*Mt.y,Z.mapSize.y=c.y)),Z.map===null||V===!0||ut===!0){const Ft=this.type!==Ea?{minFilter:Pi,magFilter:Pi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new er(l.x,l.y,Ft),Z.map.texture.name=it.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Ft=0;Ft<St;Ft++){const Jt=Z.getViewport(Ft);h.set(c.x*Jt.x,c.y*Jt.y,c.x*Jt.z,c.y*Jt.w),et.viewport(h),Z.updateMatrices(it,Ft),s=Z.getFrustum(),C(z,O,Z.camera,it,this.type)}Z.isPointLightShadow!==!0&&this.type===Ea&&L(Z,O),Z.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(w,b,F)};function L(I,z){const O=e.update(R);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new er(l.x,l.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(z,null,O,x,R,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(z,null,O,S,R,null)}function U(I,z,O,w){let b=null;const F=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)b=F;else if(b=O.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const et=b.uuid,V=z.uuid;let ut=v[et];ut===void 0&&(ut={},v[et]=ut);let ct=ut[V];ct===void 0&&(ct=b.clone(),ut[V]=ct,z.addEventListener("dispose",H)),b=ct}if(b.visible=z.visible,b.wireframe=z.wireframe,w===Ea?b.side=z.shadowSide!==null?z.shadowSide:z.side:b.side=z.shadowSide!==null?z.shadowSide:g[z.side],b.alphaMap=z.alphaMap,b.alphaTest=z.alphaTest,b.map=z.map,b.clipShadows=z.clipShadows,b.clippingPlanes=z.clippingPlanes,b.clipIntersection=z.clipIntersection,b.displacementMap=z.displacementMap,b.displacementScale=z.displacementScale,b.displacementBias=z.displacementBias,b.wireframeLinewidth=z.wireframeLinewidth,b.linewidth=z.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const et=o.properties.get(b);et.light=O}return b}function C(I,z,O,w,b){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===Ea)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);const V=e.update(I),ut=I.material;if(Array.isArray(ut)){const ct=V.groups;for(let X=0,it=ct.length;X<it;X++){const Z=ct[X],Mt=ut[Z.materialIndex];if(Mt&&Mt.visible){const St=U(I,Mt,w,b);I.onBeforeShadow(o,I,z,O,V,St,Z),o.renderBufferDirect(O,null,V,St,I,Z),I.onAfterShadow(o,I,z,O,V,St,Z)}}}else if(ut.visible){const ct=U(I,ut,w,b);I.onBeforeShadow(o,I,z,O,V,ct,null),o.renderBufferDirect(O,null,V,ct,I,null),I.onAfterShadow(o,I,z,O,V,ct,null)}}const et=I.children;for(let V=0,ut=et.length;V<ut;V++)C(et[V],z,O,w,b)}function H(I){I.target.removeEventListener("dispose",H);for(const O in v){const w=v[O],b=I.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const ww={[ip]:ap,[sp]:lp,[rp]:up,[uo]:op,[ap]:ip,[lp]:sp,[up]:rp,[op]:uo};function Rw(o,e){function i(){let q=!1;const It=new Xe;let ft=null;const Tt=new Xe(0,0,0,0);return{setMask:function(Ht){ft!==Ht&&!q&&(o.colorMask(Ht,Ht,Ht,Ht),ft=Ht)},setLocked:function(Ht){q=Ht},setClear:function(Ht,Gt,fe,en,yn){yn===!0&&(Ht*=en,Gt*=en,fe*=en),It.set(Ht,Gt,fe,en),Tt.equals(It)===!1&&(o.clearColor(Ht,Gt,fe,en),Tt.copy(It))},reset:function(){q=!1,ft=null,Tt.set(-1,0,0,0)}}}function s(){let q=!1,It=!1,ft=null,Tt=null,Ht=null;return{setReversed:function(Gt){if(It!==Gt){const fe=e.get("EXT_clip_control");It?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT);const en=Ht;Ht=null,this.setClear(en)}It=Gt},getReversed:function(){return It},setTest:function(Gt){Gt?dt(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Gt){ft!==Gt&&!q&&(o.depthMask(Gt),ft=Gt)},setFunc:function(Gt){if(It&&(Gt=ww[Gt]),Tt!==Gt){switch(Gt){case ip:o.depthFunc(o.NEVER);break;case ap:o.depthFunc(o.ALWAYS);break;case sp:o.depthFunc(o.LESS);break;case uo:o.depthFunc(o.LEQUAL);break;case rp:o.depthFunc(o.EQUAL);break;case op:o.depthFunc(o.GEQUAL);break;case lp:o.depthFunc(o.GREATER);break;case up:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Tt=Gt}},setLocked:function(Gt){q=Gt},setClear:function(Gt){Ht!==Gt&&(It&&(Gt=1-Gt),o.clearDepth(Gt),Ht=Gt)},reset:function(){q=!1,ft=null,Tt=null,Ht=null,It=!1}}}function l(){let q=!1,It=null,ft=null,Tt=null,Ht=null,Gt=null,fe=null,en=null,yn=null;return{setTest:function(Re){q||(Re?dt(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(Re){It!==Re&&!q&&(o.stencilMask(Re),It=Re)},setFunc:function(Re,Je,Sn){(ft!==Re||Tt!==Je||Ht!==Sn)&&(o.stencilFunc(Re,Je,Sn),ft=Re,Tt=Je,Ht=Sn)},setOp:function(Re,Je,Sn){(Gt!==Re||fe!==Je||en!==Sn)&&(o.stencilOp(Re,Je,Sn),Gt=Re,fe=Je,en=Sn)},setLocked:function(Re){q=Re},setClear:function(Re){yn!==Re&&(o.clearStencil(Re),yn=Re)},reset:function(){q=!1,It=null,ft=null,Tt=null,Ht=null,Gt=null,fe=null,en=null,yn=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,v=new WeakMap;let m={},g={},x=new WeakMap,S=[],E=null,R=!1,M=null,y=null,L=null,U=null,C=null,H=null,I=null,z=new Se(0,0,0),O=0,w=!1,b=null,F=null,et=null,V=null,ut=null;const ct=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,it=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),X=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),X=it>=2);let Mt=null,St={};const Ft=o.getParameter(o.SCISSOR_BOX),Jt=o.getParameter(o.VIEWPORT),ve=new Xe().fromArray(Ft),N=new Xe().fromArray(Jt);function Q(q,It,ft,Tt){const Ht=new Uint8Array(4),Gt=o.createTexture();o.bindTexture(q,Gt),o.texParameteri(q,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(q,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let fe=0;fe<ft;fe++)q===o.TEXTURE_3D||q===o.TEXTURE_2D_ARRAY?o.texImage3D(It,0,o.RGBA,1,1,Tt,0,o.RGBA,o.UNSIGNED_BYTE,Ht):o.texImage2D(It+fe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ht);return Gt}const _t={};_t[o.TEXTURE_2D]=Q(o.TEXTURE_2D,o.TEXTURE_2D,1),_t[o.TEXTURE_CUBE_MAP]=Q(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[o.TEXTURE_2D_ARRAY]=Q(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),_t[o.TEXTURE_3D]=Q(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),dt(o.DEPTH_TEST),h.setFunc(uo),$t(!1),Wt(T_),dt(o.CULL_FACE),G(ds);function dt(q){m[q]!==!0&&(o.enable(q),m[q]=!0)}function Rt(q){m[q]!==!1&&(o.disable(q),m[q]=!1)}function Ct(q,It){return g[q]!==It?(o.bindFramebuffer(q,It),g[q]=It,q===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=It),q===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=It),!0):!1}function pt(q,It){let ft=S,Tt=!1;if(q){ft=x.get(It),ft===void 0&&(ft=[],x.set(It,ft));const Ht=q.textures;if(ft.length!==Ht.length||ft[0]!==o.COLOR_ATTACHMENT0){for(let Gt=0,fe=Ht.length;Gt<fe;Gt++)ft[Gt]=o.COLOR_ATTACHMENT0+Gt;ft.length=Ht.length,Tt=!0}}else ft[0]!==o.BACK&&(ft[0]=o.BACK,Tt=!0);Tt&&o.drawBuffers(ft)}function yt(q){return E!==q?(o.useProgram(q),E=q,!0):!1}const Et={[Ys]:o.FUNC_ADD,[xM]:o.FUNC_SUBTRACT,[yM]:o.FUNC_REVERSE_SUBTRACT};Et[SM]=o.MIN,Et[MM]=o.MAX;const ae={[EM]:o.ZERO,[TM]:o.ONE,[bM]:o.SRC_COLOR,[ep]:o.SRC_ALPHA,[NM]:o.SRC_ALPHA_SATURATE,[CM]:o.DST_COLOR,[wM]:o.DST_ALPHA,[AM]:o.ONE_MINUS_SRC_COLOR,[np]:o.ONE_MINUS_SRC_ALPHA,[DM]:o.ONE_MINUS_DST_COLOR,[RM]:o.ONE_MINUS_DST_ALPHA,[UM]:o.CONSTANT_COLOR,[LM]:o.ONE_MINUS_CONSTANT_COLOR,[OM]:o.CONSTANT_ALPHA,[PM]:o.ONE_MINUS_CONSTANT_ALPHA};function G(q,It,ft,Tt,Ht,Gt,fe,en,yn,Re){if(q===ds){R===!0&&(Rt(o.BLEND),R=!1);return}if(R===!1&&(dt(o.BLEND),R=!0),q!==_M){if(q!==M||Re!==w){if((y!==Ys||C!==Ys)&&(o.blendEquation(o.FUNC_ADD),y=Ys,C=Ys),Re)switch(q){case ro:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case b_:o.blendFunc(o.ONE,o.ONE);break;case A_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case w_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case ro:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case b_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case A_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case w_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}L=null,U=null,H=null,I=null,z.set(0,0,0),O=0,M=q,w=Re}return}Ht=Ht||It,Gt=Gt||ft,fe=fe||Tt,(It!==y||Ht!==C)&&(o.blendEquationSeparate(Et[It],Et[Ht]),y=It,C=Ht),(ft!==L||Tt!==U||Gt!==H||fe!==I)&&(o.blendFuncSeparate(ae[ft],ae[Tt],ae[Gt],ae[fe]),L=ft,U=Tt,H=Gt,I=fe),(en.equals(z)===!1||yn!==O)&&(o.blendColor(en.r,en.g,en.b,yn),z.copy(en),O=yn),M=q,w=!1}function Ue(q,It){q.side===Ta?Rt(o.CULL_FACE):dt(o.CULL_FACE);let ft=q.side===ei;It&&(ft=!ft),$t(ft),q.blending===ro&&q.transparent===!1?G(ds):G(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),h.setFunc(q.depthFunc),h.setTest(q.depthTest),h.setMask(q.depthWrite),c.setMask(q.colorWrite);const Tt=q.stencilWrite;d.setTest(Tt),Tt&&(d.setMask(q.stencilWriteMask),d.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),d.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ue(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function $t(q){b!==q&&(q?o.frontFace(o.CW):o.frontFace(o.CCW),b=q)}function Wt(q){q!==gM?(dt(o.CULL_FACE),q!==F&&(q===T_?o.cullFace(o.BACK):q===vM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),F=q}function wt(q){q!==et&&(X&&o.lineWidth(q),et=q)}function ue(q,It,ft){q?(dt(o.POLYGON_OFFSET_FILL),(V!==It||ut!==ft)&&(o.polygonOffset(It,ft),V=It,ut=ft)):Rt(o.POLYGON_OFFSET_FILL)}function jt(q){q?dt(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function P(q){q===void 0&&(q=o.TEXTURE0+ct-1),Mt!==q&&(o.activeTexture(q),Mt=q)}function A(q,It,ft){ft===void 0&&(Mt===null?ft=o.TEXTURE0+ct-1:ft=Mt);let Tt=St[ft];Tt===void 0&&(Tt={type:void 0,texture:void 0},St[ft]=Tt),(Tt.type!==q||Tt.texture!==It)&&(Mt!==ft&&(o.activeTexture(ft),Mt=ft),o.bindTexture(q,It||_t[q]),Tt.type=q,Tt.texture=It)}function Y(){const q=St[Mt];q!==void 0&&q.type!==void 0&&(o.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function mt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function st(){try{o.texSubImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ot(){try{o.texSubImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Dt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Nt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function he(){try{o.texStorage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{o.texImage2D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function te(){try{o.texImage3D.apply(o,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ne(q){ve.equals(q)===!1&&(o.scissor(q.x,q.y,q.z,q.w),ve.copy(q))}function Vt(q){N.equals(q)===!1&&(o.viewport(q.x,q.y,q.z,q.w),N.copy(q))}function me(q,It){let ft=v.get(It);ft===void 0&&(ft=new WeakMap,v.set(It,ft));let Tt=ft.get(q);Tt===void 0&&(Tt=o.getUniformBlockIndex(It,q.name),ft.set(q,Tt))}function ce(q,It){const Tt=v.get(It).get(q);p.get(It)!==Tt&&(o.uniformBlockBinding(It,Tt,q.__bindingPointIndex),p.set(It,Tt))}function ze(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),m={},Mt=null,St={},g={},x=new WeakMap,S=[],E=null,R=!1,M=null,y=null,L=null,U=null,C=null,H=null,I=null,z=new Se(0,0,0),O=0,w=!1,b=null,F=null,et=null,V=null,ut=null,ve.set(0,0,o.canvas.width,o.canvas.height),N.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:dt,disable:Rt,bindFramebuffer:Ct,drawBuffers:pt,useProgram:yt,setBlending:G,setMaterial:Ue,setFlipSided:$t,setCullFace:Wt,setLineWidth:wt,setPolygonOffset:ue,setScissorTest:jt,activeTexture:P,bindTexture:A,unbindTexture:Y,compressedTexImage2D:mt,compressedTexImage3D:xt,texImage2D:kt,texImage3D:te,updateUBOMapping:me,uniformBlockBinding:ce,texStorage2D:he,texStorage3D:bt,texSubImage2D:st,texSubImage3D:Ot,compressedTexSubImage2D:Dt,compressedTexSubImage3D:Nt,scissor:ne,viewport:Vt,reset:ze}}function Cw(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),v=new qt,m=new WeakMap;let g;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,A){return S?new OffscreenCanvas(P,A):Lc("canvas")}function R(P,A,Y){let mt=1;const xt=jt(P);if((xt.width>Y||xt.height>Y)&&(mt=Y/Math.max(xt.width,xt.height)),mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const st=Math.floor(mt*xt.width),Ot=Math.floor(mt*xt.height);g===void 0&&(g=E(st,Ot));const Dt=A?E(st,Ot):g;return Dt.width=st,Dt.height=Ot,Dt.getContext("2d").drawImage(P,0,0,st,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xt.width+"x"+xt.height+") to ("+st+"x"+Ot+")."),Dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xt.width+"x"+xt.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function L(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(P,A,Y,mt,xt=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let st=A;if(A===o.RED&&(Y===o.FLOAT&&(st=o.R32F),Y===o.HALF_FLOAT&&(st=o.R16F),Y===o.UNSIGNED_BYTE&&(st=o.R8)),A===o.RED_INTEGER&&(Y===o.UNSIGNED_BYTE&&(st=o.R8UI),Y===o.UNSIGNED_SHORT&&(st=o.R16UI),Y===o.UNSIGNED_INT&&(st=o.R32UI),Y===o.BYTE&&(st=o.R8I),Y===o.SHORT&&(st=o.R16I),Y===o.INT&&(st=o.R32I)),A===o.RG&&(Y===o.FLOAT&&(st=o.RG32F),Y===o.HALF_FLOAT&&(st=o.RG16F),Y===o.UNSIGNED_BYTE&&(st=o.RG8)),A===o.RG_INTEGER&&(Y===o.UNSIGNED_BYTE&&(st=o.RG8UI),Y===o.UNSIGNED_SHORT&&(st=o.RG16UI),Y===o.UNSIGNED_INT&&(st=o.RG32UI),Y===o.BYTE&&(st=o.RG8I),Y===o.SHORT&&(st=o.RG16I),Y===o.INT&&(st=o.RG32I)),A===o.RGB_INTEGER&&(Y===o.UNSIGNED_BYTE&&(st=o.RGB8UI),Y===o.UNSIGNED_SHORT&&(st=o.RGB16UI),Y===o.UNSIGNED_INT&&(st=o.RGB32UI),Y===o.BYTE&&(st=o.RGB8I),Y===o.SHORT&&(st=o.RGB16I),Y===o.INT&&(st=o.RGB32I)),A===o.RGBA_INTEGER&&(Y===o.UNSIGNED_BYTE&&(st=o.RGBA8UI),Y===o.UNSIGNED_SHORT&&(st=o.RGBA16UI),Y===o.UNSIGNED_INT&&(st=o.RGBA32UI),Y===o.BYTE&&(st=o.RGBA8I),Y===o.SHORT&&(st=o.RGBA16I),Y===o.INT&&(st=o.RGBA32I)),A===o.RGB&&Y===o.UNSIGNED_INT_5_9_9_9_REV&&(st=o.RGB9_E5),A===o.RGBA){const Ot=xt?Nc:Oe.getTransfer(mt);Y===o.FLOAT&&(st=o.RGBA32F),Y===o.HALF_FLOAT&&(st=o.RGBA16F),Y===o.UNSIGNED_BYTE&&(st=Ot===ke?o.SRGB8_ALPHA8:o.RGBA8),Y===o.UNSIGNED_SHORT_4_4_4_4&&(st=o.RGBA4),Y===o.UNSIGNED_SHORT_5_5_5_1&&(st=o.RGB5_A1)}return(st===o.R16F||st===o.R32F||st===o.RG16F||st===o.RG32F||st===o.RGBA16F||st===o.RGBA32F)&&e.get("EXT_color_buffer_float"),st}function C(P,A){let Y;return P?A===null||A===tr||A===ho?Y=o.DEPTH24_STENCIL8:A===Aa?Y=o.DEPTH32F_STENCIL8:A===Ml&&(Y=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===tr||A===ho?Y=o.DEPTH_COMPONENT24:A===Aa?Y=o.DEPTH_COMPONENT32F:A===Ml&&(Y=o.DEPTH_COMPONENT16),Y}function H(P,A){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pi&&P.minFilter!==Zi?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function I(P){const A=P.target;A.removeEventListener("dispose",I),O(A),A.isVideoTexture&&m.delete(A)}function z(P){const A=P.target;A.removeEventListener("dispose",z),b(A)}function O(P){const A=s.get(P);if(A.__webglInit===void 0)return;const Y=P.source,mt=x.get(Y);if(mt){const xt=mt[A.__cacheKey];xt.usedTimes--,xt.usedTimes===0&&w(P),Object.keys(mt).length===0&&x.delete(Y)}s.remove(P)}function w(P){const A=s.get(P);o.deleteTexture(A.__webglTexture);const Y=P.source,mt=x.get(Y);delete mt[A.__cacheKey],h.memory.textures--}function b(P){const A=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(A.__webglFramebuffer[mt]))for(let xt=0;xt<A.__webglFramebuffer[mt].length;xt++)o.deleteFramebuffer(A.__webglFramebuffer[mt][xt]);else o.deleteFramebuffer(A.__webglFramebuffer[mt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let mt=0;mt<A.__webglFramebuffer.length;mt++)o.deleteFramebuffer(A.__webglFramebuffer[mt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let mt=0;mt<A.__webglColorRenderbuffer.length;mt++)A.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[mt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Y=P.textures;for(let mt=0,xt=Y.length;mt<xt;mt++){const st=s.get(Y[mt]);st.__webglTexture&&(o.deleteTexture(st.__webglTexture),h.memory.textures--),s.remove(Y[mt])}s.remove(P)}let F=0;function et(){F=0}function V(){const P=F;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),F+=1,P}function ut(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ct(P,A){const Y=s.get(P);if(P.isVideoTexture&&wt(P),P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){const mt=P.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(Y,P,A);return}}i.bindTexture(o.TEXTURE_2D,Y.__webglTexture,o.TEXTURE0+A)}function X(P,A){const Y=s.get(P);if(P.version>0&&Y.__version!==P.version){N(Y,P,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,Y.__webglTexture,o.TEXTURE0+A)}function it(P,A){const Y=s.get(P);if(P.version>0&&Y.__version!==P.version){N(Y,P,A);return}i.bindTexture(o.TEXTURE_3D,Y.__webglTexture,o.TEXTURE0+A)}function Z(P,A){const Y=s.get(P);if(P.version>0&&Y.__version!==P.version){Q(Y,P,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,Y.__webglTexture,o.TEXTURE0+A)}const Mt={[$s]:o.REPEAT,[Zs]:o.CLAMP_TO_EDGE,[hp]:o.MIRRORED_REPEAT},St={[Pi]:o.NEAREST,[XM]:o.NEAREST_MIPMAP_NEAREST,[tc]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[_d]:o.LINEAR_MIPMAP_NEAREST,[Qs]:o.LINEAR_MIPMAP_LINEAR},Ft={[jM]:o.NEVER,[tE]:o.ALWAYS,[ZM]:o.LESS,[$x]:o.LEQUAL,[QM]:o.EQUAL,[$M]:o.GEQUAL,[KM]:o.GREATER,[JM]:o.NOTEQUAL};function Jt(P,A){if(A.type===Aa&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Zi||A.magFilter===_d||A.magFilter===tc||A.magFilter===Qs||A.minFilter===Zi||A.minFilter===_d||A.minFilter===tc||A.minFilter===Qs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,Mt[A.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,Mt[A.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,Mt[A.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,St[A.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Ft[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pi||A.minFilter!==tc&&A.minFilter!==Qs||A.type===Aa&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ve(P,A){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I));const mt=A.source;let xt=x.get(mt);xt===void 0&&(xt={},x.set(mt,xt));const st=ut(A);if(st!==P.__cacheKey){xt[st]===void 0&&(xt[st]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,Y=!0),xt[st].usedTimes++;const Ot=xt[P.__cacheKey];Ot!==void 0&&(xt[P.__cacheKey].usedTimes--,Ot.usedTimes===0&&w(A)),P.__cacheKey=st,P.__webglTexture=xt[st].texture}return Y}function N(P,A,Y){let mt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=o.TEXTURE_3D);const xt=ve(P,A),st=A.source;i.bindTexture(mt,P.__webglTexture,o.TEXTURE0+Y);const Ot=s.get(st);if(st.version!==Ot.__version||xt===!0){i.activeTexture(o.TEXTURE0+Y);const Dt=Oe.getPrimaries(Oe.workingColorSpace),Nt=A.colorSpace===hs?null:Oe.getPrimaries(A.colorSpace),he=A.colorSpace===hs||Dt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let bt=R(A.image,!1,l.maxTextureSize);bt=ue(A,bt);const kt=c.convert(A.format,A.colorSpace),te=c.convert(A.type);let ne=U(A.internalFormat,kt,te,A.colorSpace,A.isVideoTexture);Jt(mt,A);let Vt;const me=A.mipmaps,ce=A.isVideoTexture!==!0,ze=Ot.__version===void 0||xt===!0,q=st.dataReady,It=H(A,bt);if(A.isDepthTexture)ne=C(A.format===po,A.type),ze&&(ce?i.texStorage2D(o.TEXTURE_2D,1,ne,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,ne,bt.width,bt.height,0,kt,te,null));else if(A.isDataTexture)if(me.length>0){ce&&ze&&i.texStorage2D(o.TEXTURE_2D,It,ne,me[0].width,me[0].height);for(let ft=0,Tt=me.length;ft<Tt;ft++)Vt=me[ft],ce?q&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,kt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ft,ne,Vt.width,Vt.height,0,kt,te,Vt.data);A.generateMipmaps=!1}else ce?(ze&&i.texStorage2D(o.TEXTURE_2D,It,ne,bt.width,bt.height),q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,kt,te,bt.data)):i.texImage2D(o.TEXTURE_2D,0,ne,bt.width,bt.height,0,kt,te,bt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ne,me[0].width,me[0].height,bt.depth);for(let ft=0,Tt=me.length;ft<Tt;ft++)if(Vt=me[ft],A.format!==Oi)if(kt!==null)if(ce){if(q)if(A.layerUpdates.size>0){const Ht=nx(Vt.width,Vt.height,A.format,A.type);for(const Gt of A.layerUpdates){const fe=Vt.data.subarray(Gt*Ht/Vt.data.BYTES_PER_ELEMENT,(Gt+1)*Ht/Vt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,Gt,Vt.width,Vt.height,1,kt,fe)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Vt.width,Vt.height,bt.depth,kt,Vt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Vt.width,Vt.height,bt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?q&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ft,0,0,0,Vt.width,Vt.height,bt.depth,kt,te,Vt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ft,ne,Vt.width,Vt.height,bt.depth,0,kt,te,Vt.data)}else{ce&&ze&&i.texStorage2D(o.TEXTURE_2D,It,ne,me[0].width,me[0].height);for(let ft=0,Tt=me.length;ft<Tt;ft++)Vt=me[ft],A.format!==Oi?kt!==null?ce?q&&i.compressedTexSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,kt,Vt.data):i.compressedTexImage2D(o.TEXTURE_2D,ft,ne,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?q&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,Vt.width,Vt.height,kt,te,Vt.data):i.texImage2D(o.TEXTURE_2D,ft,ne,Vt.width,Vt.height,0,kt,te,Vt.data)}else if(A.isDataArrayTexture)if(ce){if(ze&&i.texStorage3D(o.TEXTURE_2D_ARRAY,It,ne,bt.width,bt.height,bt.depth),q)if(A.layerUpdates.size>0){const ft=nx(bt.width,bt.height,A.format,A.type);for(const Tt of A.layerUpdates){const Ht=bt.data.subarray(Tt*ft/bt.data.BYTES_PER_ELEMENT,(Tt+1)*ft/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Tt,bt.width,bt.height,1,kt,te,Ht)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,kt,te,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ne,bt.width,bt.height,bt.depth,0,kt,te,bt.data);else if(A.isData3DTexture)ce?(ze&&i.texStorage3D(o.TEXTURE_3D,It,ne,bt.width,bt.height,bt.depth),q&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,kt,te,bt.data)):i.texImage3D(o.TEXTURE_3D,0,ne,bt.width,bt.height,bt.depth,0,kt,te,bt.data);else if(A.isFramebufferTexture){if(ze)if(ce)i.texStorage2D(o.TEXTURE_2D,It,ne,bt.width,bt.height);else{let ft=bt.width,Tt=bt.height;for(let Ht=0;Ht<It;Ht++)i.texImage2D(o.TEXTURE_2D,Ht,ne,ft,Tt,0,kt,te,null),ft>>=1,Tt>>=1}}else if(me.length>0){if(ce&&ze){const ft=jt(me[0]);i.texStorage2D(o.TEXTURE_2D,It,ne,ft.width,ft.height)}for(let ft=0,Tt=me.length;ft<Tt;ft++)Vt=me[ft],ce?q&&i.texSubImage2D(o.TEXTURE_2D,ft,0,0,kt,te,Vt):i.texImage2D(o.TEXTURE_2D,ft,ne,kt,te,Vt);A.generateMipmaps=!1}else if(ce){if(ze){const ft=jt(bt);i.texStorage2D(o.TEXTURE_2D,It,ne,ft.width,ft.height)}q&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,kt,te,bt)}else i.texImage2D(o.TEXTURE_2D,0,ne,kt,te,bt);M(A)&&y(mt),Ot.__version=st.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function Q(P,A,Y){if(A.image.length!==6)return;const mt=ve(P,A),xt=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+Y);const st=s.get(xt);if(xt.version!==st.__version||mt===!0){i.activeTexture(o.TEXTURE0+Y);const Ot=Oe.getPrimaries(Oe.workingColorSpace),Dt=A.colorSpace===hs?null:Oe.getPrimaries(A.colorSpace),Nt=A.colorSpace===hs||Ot===Dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);const he=A.isCompressedTexture||A.image[0].isCompressedTexture,bt=A.image[0]&&A.image[0].isDataTexture,kt=[];for(let Tt=0;Tt<6;Tt++)!he&&!bt?kt[Tt]=R(A.image[Tt],!0,l.maxCubemapSize):kt[Tt]=bt?A.image[Tt].image:A.image[Tt],kt[Tt]=ue(A,kt[Tt]);const te=kt[0],ne=c.convert(A.format,A.colorSpace),Vt=c.convert(A.type),me=U(A.internalFormat,ne,Vt,A.colorSpace),ce=A.isVideoTexture!==!0,ze=st.__version===void 0||mt===!0,q=xt.dataReady;let It=H(A,te);Jt(o.TEXTURE_CUBE_MAP,A);let ft;if(he){ce&&ze&&i.texStorage2D(o.TEXTURE_CUBE_MAP,It,me,te.width,te.height);for(let Tt=0;Tt<6;Tt++){ft=kt[Tt].mipmaps;for(let Ht=0;Ht<ft.length;Ht++){const Gt=ft[Ht];A.format!==Oi?ne!==null?ce?q&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,0,0,Gt.width,Gt.height,ne,Gt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,me,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,0,0,Gt.width,Gt.height,ne,Vt,Gt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht,me,Gt.width,Gt.height,0,ne,Vt,Gt.data)}}}else{if(ft=A.mipmaps,ce&&ze){ft.length>0&&It++;const Tt=jt(kt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,It,me,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(bt){ce?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,kt[Tt].width,kt[Tt].height,ne,Vt,kt[Tt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,me,kt[Tt].width,kt[Tt].height,0,ne,Vt,kt[Tt].data);for(let Ht=0;Ht<ft.length;Ht++){const fe=ft[Ht].image[Tt].image;ce?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,0,0,fe.width,fe.height,ne,Vt,fe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,me,fe.width,fe.height,0,ne,Vt,fe.data)}}else{ce?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,ne,Vt,kt[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,me,ne,Vt,kt[Tt]);for(let Ht=0;Ht<ft.length;Ht++){const Gt=ft[Ht];ce?q&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,0,0,ne,Vt,Gt.image[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Ht+1,me,ne,Vt,Gt.image[Tt])}}}M(A)&&y(o.TEXTURE_CUBE_MAP),st.__version=xt.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function _t(P,A,Y,mt,xt,st){const Ot=c.convert(Y.format,Y.colorSpace),Dt=c.convert(Y.type),Nt=U(Y.internalFormat,Ot,Dt,Y.colorSpace),he=s.get(A),bt=s.get(Y);if(bt.__renderTarget=A,!he.__hasExternalTextures){const kt=Math.max(1,A.width>>st),te=Math.max(1,A.height>>st);xt===o.TEXTURE_3D||xt===o.TEXTURE_2D_ARRAY?i.texImage3D(xt,st,Nt,kt,te,A.depth,0,Ot,Dt,null):i.texImage2D(xt,st,Nt,kt,te,0,Ot,Dt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Wt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,xt,bt.__webglTexture,0,$t(A)):(xt===o.TEXTURE_2D||xt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,xt,bt.__webglTexture,st),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(P,A,Y){if(o.bindRenderbuffer(o.RENDERBUFFER,P),A.depthBuffer){const mt=A.depthTexture,xt=mt&&mt.isDepthTexture?mt.type:null,st=C(A.stencilBuffer,xt),Ot=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Dt=$t(A);Wt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Dt,st,A.width,A.height):Y?o.renderbufferStorageMultisample(o.RENDERBUFFER,Dt,st,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,st,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ot,o.RENDERBUFFER,P)}else{const mt=A.textures;for(let xt=0;xt<mt.length;xt++){const st=mt[xt],Ot=c.convert(st.format,st.colorSpace),Dt=c.convert(st.type),Nt=U(st.internalFormat,Ot,Dt,st.colorSpace),he=$t(A);Y&&Wt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,he,Nt,A.width,A.height):Wt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,he,Nt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Nt,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(A.depthTexture);mt.__renderTarget=A,(!mt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ct(A.depthTexture,0);const xt=mt.__webglTexture,st=$t(A);if(A.depthTexture.format===oo)Wt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0,st):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,xt,0);else if(A.depthTexture.format===po)Wt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0,st):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,xt,0);else throw new Error("Unknown depthTexture format")}function Ct(P){const A=s.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const mt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){const xt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",xt)};mt.addEventListener("dispose",xt),A.__depthDisposeCallback=xt}A.__boundDepthTexture=mt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Rt(A.__webglFramebuffer,P)}else if(Y){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=o.createRenderbuffer(),dt(A.__webglDepthbuffer[mt],P,!1);else{const xt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,st=A.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,st),o.framebufferRenderbuffer(o.FRAMEBUFFER,xt,o.RENDERBUFFER,st)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),dt(A.__webglDepthbuffer,P,!1);else{const mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,xt=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,xt),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,xt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function pt(P,A,Y){const mt=s.get(P);A!==void 0&&_t(mt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Y!==void 0&&Ct(P)}function yt(P){const A=P.texture,Y=s.get(P),mt=s.get(A);P.addEventListener("dispose",z);const xt=P.textures,st=P.isWebGLCubeRenderTarget===!0,Ot=xt.length>1;if(Ot||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=A.version,h.memory.textures++),st){Y.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer[Dt]=[];for(let Nt=0;Nt<A.mipmaps.length;Nt++)Y.__webglFramebuffer[Dt][Nt]=o.createFramebuffer()}else Y.__webglFramebuffer[Dt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Dt=0;Dt<A.mipmaps.length;Dt++)Y.__webglFramebuffer[Dt]=o.createFramebuffer()}else Y.__webglFramebuffer=o.createFramebuffer();if(Ot)for(let Dt=0,Nt=xt.length;Dt<Nt;Dt++){const he=s.get(xt[Dt]);he.__webglTexture===void 0&&(he.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Wt(P)===!1){Y.__webglMultisampledFramebuffer=o.createFramebuffer(),Y.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Dt=0;Dt<xt.length;Dt++){const Nt=xt[Dt];Y.__webglColorRenderbuffer[Dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Y.__webglColorRenderbuffer[Dt]);const he=c.convert(Nt.format,Nt.colorSpace),bt=c.convert(Nt.type),kt=U(Nt.internalFormat,he,bt,Nt.colorSpace,P.isXRRenderTarget===!0),te=$t(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,te,kt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,Y.__webglColorRenderbuffer[Dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(Y.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(st){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),Jt(o.TEXTURE_CUBE_MAP,A);for(let Dt=0;Dt<6;Dt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)_t(Y.__webglFramebuffer[Dt][Nt],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,Nt);else _t(Y.__webglFramebuffer[Dt],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);M(A)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Ot){for(let Dt=0,Nt=xt.length;Dt<Nt;Dt++){const he=xt[Dt],bt=s.get(he);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),Jt(o.TEXTURE_2D,he),_t(Y.__webglFramebuffer,P,he,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,0),M(he)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Dt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Dt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Dt,mt.__webglTexture),Jt(Dt,A),A.mipmaps&&A.mipmaps.length>0)for(let Nt=0;Nt<A.mipmaps.length;Nt++)_t(Y.__webglFramebuffer[Nt],P,A,o.COLOR_ATTACHMENT0,Dt,Nt);else _t(Y.__webglFramebuffer,P,A,o.COLOR_ATTACHMENT0,Dt,0);M(A)&&y(Dt),i.unbindTexture()}P.depthBuffer&&Ct(P)}function Et(P){const A=P.textures;for(let Y=0,mt=A.length;Y<mt;Y++){const xt=A[Y];if(M(xt)){const st=L(P),Ot=s.get(xt).__webglTexture;i.bindTexture(st,Ot),y(st),i.unbindTexture()}}}const ae=[],G=[];function Ue(P){if(P.samples>0){if(Wt(P)===!1){const A=P.textures,Y=P.width,mt=P.height;let xt=o.COLOR_BUFFER_BIT;const st=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ot=s.get(P),Dt=A.length>1;if(Dt)for(let Nt=0;Nt<A.length;Nt++)i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Nt=0;Nt<A.length;Nt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(xt|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(xt|=o.STENCIL_BUFFER_BIT)),Dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const he=s.get(A[Nt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,he,0)}o.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,xt,o.NEAREST),p===!0&&(ae.length=0,G.length=0,ae.push(o.COLOR_ATTACHMENT0+Nt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ae.push(st),G.push(st),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,G)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,ae))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Dt)for(let Nt=0;Nt<A.length;Nt++){i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,Ot.__webglColorRenderbuffer[Nt]);const he=s.get(A[Nt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ot.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,he,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const A=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function $t(P){return Math.min(l.maxSamples,P.samples)}function Wt(P){const A=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function wt(P){const A=h.render.frame;m.get(P)!==A&&(m.set(P,A),P.update())}function ue(P,A){const Y=P.colorSpace,mt=P.format,xt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==mo&&Y!==hs&&(Oe.getTransfer(Y)===ke?(mt!==Oi||xt!==Da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),A}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(v.width=P.naturalWidth||P.width,v.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(v.width=P.displayWidth,v.height=P.displayHeight):(v.width=P.width,v.height=P.height),v}this.allocateTextureUnit=V,this.resetTextureUnits=et,this.setTexture2D=ct,this.setTexture2DArray=X,this.setTexture3D=it,this.setTextureCube=Z,this.rebindTextures=pt,this.setupRenderTarget=yt,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Wt}function Dw(o,e){function i(s,l=hs){let c;const h=Oe.getTransfer(l);if(s===Da)return o.UNSIGNED_BYTE;if(s===Yp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===jp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Xx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Vx)return o.BYTE;if(s===kx)return o.SHORT;if(s===Ml)return o.UNSIGNED_SHORT;if(s===Wp)return o.INT;if(s===tr)return o.UNSIGNED_INT;if(s===Aa)return o.FLOAT;if(s===bl)return o.HALF_FLOAT;if(s===qx)return o.ALPHA;if(s===Wx)return o.RGB;if(s===Oi)return o.RGBA;if(s===Yx)return o.LUMINANCE;if(s===jx)return o.LUMINANCE_ALPHA;if(s===oo)return o.DEPTH_COMPONENT;if(s===po)return o.DEPTH_STENCIL;if(s===Zx)return o.RED;if(s===Zp)return o.RED_INTEGER;if(s===Qx)return o.RG;if(s===Qp)return o.RG_INTEGER;if(s===Kp)return o.RGBA_INTEGER;if(s===Tc||s===bc||s===Ac||s===wc)if(h===ke)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Tc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ac)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Tc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ac)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===wc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===dp||s===pp||s===mp||s===gp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===dp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===pp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===mp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===gp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===vp||s===_p||s===xp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===vp||s===_p)return h===ke?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===xp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===yp||s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===wp||s===Rp||s===Cp||s===Dp||s===Np||s===Up||s===Lp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===yp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Sp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Mp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ep)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Tp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===bp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ap)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===wp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Rp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Cp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Dp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Np)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Up)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Lp)return h===ke?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rc||s===Op||s===Pp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Rc)return h===ke?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Op)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Pp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Kx||s===zp||s===Ip||s===Bp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Rc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===zp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ip)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Bp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ho?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const Nw={type:"move"};class Jd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ra,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ra,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ra,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,v=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(v&&e.hand){h=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),y=this._getHandJoint(v,R);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const m=v.joints["index-finger-tip"],g=v.joints["thumb-tip"],x=m.position.distanceTo(g.position),S=.02,E=.005;v.inputState.pinching&&x>S+E?(v.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!v.inputState.pinching&&x<=S-E&&(v.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Nw)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),v!==null&&(v.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new Ra;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Uw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lw=`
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

}`;class Ow{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new jn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new gs({vertexShader:Uw,fragmentShader:Lw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Be(new Ks(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Pw extends vo{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,v=null,m=null,g=null,x=null,S=null,E=null;const R=new Ow,M=i.getContextAttributes();let y=null,L=null;const U=[],C=[],H=new qt;let I=null;const z=new hi;z.viewport=new Xe;const O=new hi;O.viewport=new Xe;const w=[z,O],b=new tT;let F=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Q=U[N];return Q===void 0&&(Q=new Jd,U[N]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(N){let Q=U[N];return Q===void 0&&(Q=new Jd,U[N]=Q),Q.getGripSpace()},this.getHand=function(N){let Q=U[N];return Q===void 0&&(Q=new Jd,U[N]=Q),Q.getHandSpace()};function V(N){const Q=C.indexOf(N.inputSource);if(Q===-1)return;const _t=U[Q];_t!==void 0&&(_t.update(N.inputSource,N.frame,v||h),_t.dispatchEvent({type:N.type,data:N.inputSource}))}function ut(){l.removeEventListener("select",V),l.removeEventListener("selectstart",V),l.removeEventListener("selectend",V),l.removeEventListener("squeeze",V),l.removeEventListener("squeezestart",V),l.removeEventListener("squeezeend",V),l.removeEventListener("end",ut),l.removeEventListener("inputsourceschange",ct);for(let N=0;N<U.length;N++){const Q=C[N];Q!==null&&(C[N]=null,U[N].disconnect(Q))}F=null,et=null,R.reset(),e.setRenderTarget(y),S=null,x=null,g=null,l=null,L=null,ve.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(H.width,H.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){c=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){d=N,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return v||h},this.setReferenceSpace=function(N){v=N},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(N){if(l=N,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",V),l.addEventListener("selectstart",V),l.addEventListener("selectend",V),l.addEventListener("squeeze",V),l.addEventListener("squeezestart",V),l.addEventListener("squeezeend",V),l.addEventListener("end",ut),l.addEventListener("inputsourceschange",ct),M.xrCompatible!==!0&&await i.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(H),l.enabledFeatures!==void 0&&l.enabledFeatures.includes("layers")){let _t=null,dt=null,Rt=null;M.depth&&(Rt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,_t=M.stencil?po:oo,dt=M.stencil?ho:tr);const Ct={colorFormat:i.RGBA8,depthFormat:Rt,scaleFactor:c};g=new XRWebGLBinding(l,i),x=g.createProjectionLayer(Ct),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),L=new er(x.textureWidth,x.textureHeight,{format:Oi,type:Da,depthTexture:new cy(x.textureWidth,x.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,_t),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),L=new er(S.framebufferWidth,S.framebufferHeight,{format:Oi,type:Da,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}L.isXRRenderTarget=!0,this.setFoveation(p),v=null,h=await l.requestReferenceSpace(d),ve.setContext(l),ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function ct(N){for(let Q=0;Q<N.removed.length;Q++){const _t=N.removed[Q],dt=C.indexOf(_t);dt>=0&&(C[dt]=null,U[dt].disconnect(_t))}for(let Q=0;Q<N.added.length;Q++){const _t=N.added[Q];let dt=C.indexOf(_t);if(dt===-1){for(let Ct=0;Ct<U.length;Ct++)if(Ct>=C.length){C.push(_t),dt=Ct;break}else if(C[Ct]===null){C[Ct]=_t,dt=Ct;break}if(dt===-1)break}const Rt=U[dt];Rt&&Rt.connect(_t)}}const X=new W,it=new W;function Z(N,Q,_t){X.setFromMatrixPosition(Q.matrixWorld),it.setFromMatrixPosition(_t.matrixWorld);const dt=X.distanceTo(it),Rt=Q.projectionMatrix.elements,Ct=_t.projectionMatrix.elements,pt=Rt[14]/(Rt[10]-1),yt=Rt[14]/(Rt[10]+1),Et=(Rt[9]+1)/Rt[5],ae=(Rt[9]-1)/Rt[5],G=(Rt[8]-1)/Rt[0],Ue=(Ct[8]+1)/Ct[0],$t=pt*G,Wt=pt*Ue,wt=dt/(-G+Ue),ue=wt*-G;if(Q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ue),N.translateZ(wt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),Rt[10]===-1)N.projectionMatrix.copy(Q.projectionMatrix),N.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const jt=pt+wt,P=yt+wt,A=$t-ue,Y=Wt+(dt-ue),mt=Et*yt/P*jt,xt=ae*yt/P*jt;N.projectionMatrix.makePerspective(A,Y,mt,xt,jt,P),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function Mt(N,Q){Q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(l===null)return;let Q=N.near,_t=N.far;R.texture!==null&&(R.depthNear>0&&(Q=R.depthNear),R.depthFar>0&&(_t=R.depthFar)),b.near=O.near=z.near=Q,b.far=O.far=z.far=_t,(F!==b.near||et!==b.far)&&(l.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,et=b.far),z.layers.mask=N.layers.mask|2,O.layers.mask=N.layers.mask|4,b.layers.mask=z.layers.mask|O.layers.mask;const dt=N.parent,Rt=b.cameras;Mt(b,dt);for(let Ct=0;Ct<Rt.length;Ct++)Mt(Rt[Ct],dt);Rt.length===2?Z(b,z,O):b.projectionMatrix.copy(z.projectionMatrix),St(N,b,dt)};function St(N,Q,_t){_t===null?N.matrix.copy(Q.matrixWorld):(N.matrix.copy(_t.matrixWorld),N.matrix.invert(),N.matrix.multiply(Q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Q.projectionMatrix),N.projectionMatrixInverse.copy(Q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Fp*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(N){p=N,x!==null&&(x.fixedFoveation=N),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=N)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(b)};let Ft=null;function Jt(N,Q){if(m=Q.getViewerPose(v||h),E=Q,m!==null){const _t=m.views;S!==null&&(e.setRenderTargetFramebuffer(L,S.framebuffer),e.setRenderTarget(L));let dt=!1;_t.length!==b.cameras.length&&(b.cameras.length=0,dt=!0);for(let Ct=0;Ct<_t.length;Ct++){const pt=_t[Ct];let yt=null;if(S!==null)yt=S.getViewport(pt);else{const ae=g.getViewSubImage(x,pt);yt=ae.viewport,Ct===0&&(e.setRenderTargetTextures(L,ae.colorTexture,x.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(L))}let Et=w[Ct];Et===void 0&&(Et=new hi,Et.layers.enable(Ct),Et.viewport=new Xe,w[Ct]=Et),Et.matrix.fromArray(pt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(pt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(yt.x,yt.y,yt.width,yt.height),Ct===0&&(b.matrix.copy(Et.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),dt===!0&&b.cameras.push(Et)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Ct=g.getDepthInformation(_t[0]);Ct&&Ct.isValid&&Ct.texture&&R.init(e,Ct,l.renderState)}}for(let _t=0;_t<U.length;_t++){const dt=C[_t],Rt=U[_t];dt!==null&&Rt!==void 0&&Rt.update(dt,Q,v||h)}Ft&&Ft(N,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),E=null}const ve=new vy;ve.setAnimationLoop(Jt),this.setAnimationLoop=function(N){Ft=N},this.dispose=function(){}}}const qs=new Ki,zw=new tn;function Iw(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,oy(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,L,U,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),g(M,y)):y.isMeshPhongMaterial?(c(M,y),m(M,y)):y.isMeshStandardMaterial?(c(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,C)):y.isMeshMatcapMaterial?(c(M,y),E(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),R(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?p(M,y,L,U):y.isSpriteMaterial?v(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ei&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ei&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const L=e.get(y),U=L.envMap,C=L.envMapRotation;U&&(M.envMap.value=U,qs.copy(C),qs.x*=-1,qs.y*=-1,qs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(qs.y*=-1,qs.z*=-1),M.envMapRotation.value.setFromMatrix4(zw.makeRotationFromEuler(qs)),M.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,L,U){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*L,M.scale.value=U*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,L){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function R(M,y){const L=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Bw(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(L,U){const C=U.program;s.uniformBlockBinding(L,C)}function v(L,U){let C=l[L.id];C===void 0&&(E(L),C=m(L),l[L.id]=C,L.addEventListener("dispose",M));const H=U.program;s.updateUBOMapping(L,H);const I=e.render.frame;c[L.id]!==I&&(x(L),c[L.id]=I)}function m(L){const U=g();L.__bindingPointIndex=U;const C=o.createBuffer(),H=L.__size,I=L.usage;return o.bindBuffer(o.UNIFORM_BUFFER,C),o.bufferData(o.UNIFORM_BUFFER,H,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,C),C}function g(){for(let L=0;L<d;L++)if(h.indexOf(L)===-1)return h.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(L){const U=l[L.id],C=L.uniforms,H=L.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let I=0,z=C.length;I<z;I++){const O=Array.isArray(C[I])?C[I]:[C[I]];for(let w=0,b=O.length;w<b;w++){const F=O[w];if(S(F,I,w,H)===!0){const et=F.__offset,V=Array.isArray(F.value)?F.value:[F.value];let ut=0;for(let ct=0;ct<V.length;ct++){const X=V[ct],it=R(X);typeof X=="number"||typeof X=="boolean"?(F.__data[0]=X,o.bufferSubData(o.UNIFORM_BUFFER,et+ut,F.__data)):X.isMatrix3?(F.__data[0]=X.elements[0],F.__data[1]=X.elements[1],F.__data[2]=X.elements[2],F.__data[3]=0,F.__data[4]=X.elements[3],F.__data[5]=X.elements[4],F.__data[6]=X.elements[5],F.__data[7]=0,F.__data[8]=X.elements[6],F.__data[9]=X.elements[7],F.__data[10]=X.elements[8],F.__data[11]=0):(X.toArray(F.__data,ut),ut+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(L,U,C,H){const I=L.value,z=U+"_"+C;if(H[z]===void 0)return typeof I=="number"||typeof I=="boolean"?H[z]=I:H[z]=I.clone(),!0;{const O=H[z];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return H[z]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function E(L){const U=L.uniforms;let C=0;const H=16;for(let z=0,O=U.length;z<O;z++){const w=Array.isArray(U[z])?U[z]:[U[z]];for(let b=0,F=w.length;b<F;b++){const et=w[b],V=Array.isArray(et.value)?et.value:[et.value];for(let ut=0,ct=V.length;ut<ct;ut++){const X=V[ut],it=R(X),Z=C%H,Mt=Z%it.boundary,St=Z+Mt;C+=Mt,St!==0&&H-St<it.storage&&(C+=H-St),et.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=C,C+=it.storage}}}const I=C%H;return I>0&&(C+=H-I),L.__size=C,L.__cache={},this}function R(L){const U={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(U.boundary=4,U.storage=4):L.isVector2?(U.boundary=8,U.storage=8):L.isVector3||L.isColor?(U.boundary=16,U.storage=12):L.isVector4?(U.boundary=16,U.storage=16):L.isMatrix3?(U.boundary=48,U.storage=48):L.isMatrix4?(U.boundary=64,U.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),U}function M(L){const U=L.target;U.removeEventListener("dispose",M);const C=h.indexOf(U.__bindingPointIndex);h.splice(C,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete c[U.id]}function y(){for(const L in l)o.deleteBuffer(l[L]);h=[],l={},c={}}return{bind:p,update:v,dispose:y}}class Fw{constructor(e={}){const{canvas:i=nE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:v=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),R=new Int32Array(4);let M=null,y=null;const L=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pn,this.toneMapping=ps,this.toneMappingExposure=1;const C=this;let H=!1,I=0,z=0,O=null,w=-1,b=null;const F=new Xe,et=new Xe;let V=null;const ut=new Se(0);let ct=0,X=i.width,it=i.height,Z=1,Mt=null,St=null;const Ft=new Xe(0,0,X,it),Jt=new Xe(0,0,X,it);let ve=!1;const N=new tm;let Q=!1,_t=!1;this.transmissionResolutionScale=1;const dt=new tn,Rt=new tn,Ct=new W,pt=new Xe,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Et=!1;function ae(){return O===null?Z:1}let G=s;function Ue(D,$){return i.getContext(D,$)}try{const D={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:v,powerPreference:m,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${qp}`),i.addEventListener("webglcontextlost",Tt,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",Gt,!1),G===null){const $="webgl2";if(G=Ue($,D),G===null)throw Ue($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let $t,Wt,wt,ue,jt,P,A,Y,mt,xt,st,Ot,Dt,Nt,he,bt,kt,te,ne,Vt,me,ce,ze,q;function It(){$t=new j2(G),$t.init(),ce=new Dw(G,$t),Wt=new V2(G,$t,e,ce),wt=new Rw(G,$t),Wt.reverseDepthBuffer&&x&&wt.buffers.depth.setReversed(!0),ue=new K2(G),jt=new mw,P=new Cw(G,$t,wt,jt,Wt,ce,ue),A=new X2(C),Y=new Y2(C),mt=new aT(G),ze=new H2(G,mt),xt=new Z2(G,mt,ue,ze),st=new $2(G,xt,mt,ue),ne=new J2(G,Wt,P),bt=new k2(jt),Ot=new pw(C,A,Y,$t,Wt,ze,bt),Dt=new Iw(C,jt),Nt=new vw,he=new Ew($t),te=new F2(C,A,Y,wt,st,S,p),kt=new Aw(C,st,Wt),q=new Bw(G,ue,Wt,wt),Vt=new G2(G,$t,ue),me=new Q2(G,$t,ue),ue.programs=Ot.programs,C.capabilities=Wt,C.extensions=$t,C.properties=jt,C.renderLists=Nt,C.shadowMap=kt,C.state=wt,C.info=ue}It();const ft=new Pw(C,G);this.xr=ft,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const D=$t.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=$t.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(D){D!==void 0&&(Z=D,this.setSize(X,it,!1))},this.getSize=function(D){return D.set(X,it)},this.setSize=function(D,$,ot=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=D,it=$,i.width=Math.floor(D*Z),i.height=Math.floor($*Z),ot===!0&&(i.style.width=D+"px",i.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(X*Z,it*Z).floor()},this.setDrawingBufferSize=function(D,$,ot){X=D,it=$,Z=ot,i.width=Math.floor(D*ot),i.height=Math.floor($*ot),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(Ft)},this.setViewport=function(D,$,ot,lt){D.isVector4?Ft.set(D.x,D.y,D.z,D.w):Ft.set(D,$,ot,lt),wt.viewport(F.copy(Ft).multiplyScalar(Z).round())},this.getScissor=function(D){return D.copy(Jt)},this.setScissor=function(D,$,ot,lt){D.isVector4?Jt.set(D.x,D.y,D.z,D.w):Jt.set(D,$,ot,lt),wt.scissor(et.copy(Jt).multiplyScalar(Z).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(D){wt.setScissorTest(ve=D)},this.setOpaqueSort=function(D){Mt=D},this.setTransparentSort=function(D){St=D},this.getClearColor=function(D){return D.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(D=!0,$=!0,ot=!0){let lt=0;if(D){let tt=!1;if(O!==null){const At=O.texture.format;tt=At===Kp||At===Qp||At===Zp}if(tt){const At=O.texture.type,Lt=At===Da||At===tr||At===Ml||At===ho||At===Yp||At===jp,Ut=te.getClearColor(),zt=te.getClearAlpha(),ie=Ut.r,re=Ut.g,ee=Ut.b;Lt?(E[0]=ie,E[1]=re,E[2]=ee,E[3]=zt,G.clearBufferuiv(G.COLOR,0,E)):(R[0]=ie,R[1]=re,R[2]=ee,R[3]=zt,G.clearBufferiv(G.COLOR,0,R))}else lt|=G.COLOR_BUFFER_BIT}$&&(lt|=G.DEPTH_BUFFER_BIT),ot&&(lt|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Tt,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",Gt,!1),te.dispose(),Nt.dispose(),he.dispose(),jt.dispose(),A.dispose(),Y.dispose(),st.dispose(),ze.dispose(),q.dispose(),Ot.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",In),ft.removeEventListener("sessionend",Dl),$i.stop()};function Tt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const D=ue.autoReset,$=kt.enabled,ot=kt.autoUpdate,lt=kt.needsUpdate,tt=kt.type;It(),ue.autoReset=D,kt.enabled=$,kt.autoUpdate=ot,kt.needsUpdate=lt,kt.type=tt}function Gt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function fe(D){const $=D.target;$.removeEventListener("dispose",fe),en($)}function en(D){yn(D),jt.remove(D)}function yn(D){const $=jt.get(D).programs;$!==void 0&&($.forEach(function(ot){Ot.releaseProgram(ot)}),D.isShaderMaterial&&Ot.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,ot,lt,tt,At){$===null&&($=yt);const Lt=tt.isMesh&&tt.matrixWorld.determinant()<0,Ut=Fc(D,$,ot,lt,tt);wt.setMaterial(lt,Lt);let zt=ot.index,ie=1;if(lt.wireframe===!0){if(zt=xt.getWireframeAttribute(ot),zt===void 0)return;ie=2}const re=ot.drawRange,ee=ot.attributes.position;let Ce=re.start*ie,Ne=(re.start+re.count)*ie;At!==null&&(Ce=Math.max(Ce,At.start*ie),Ne=Math.min(Ne,(At.start+At.count)*ie)),zt!==null?(Ce=Math.max(Ce,0),Ne=Math.min(Ne,zt.count)):ee!=null&&(Ce=Math.max(Ce,0),Ne=Math.min(Ne,ee.count));const je=Ne-Ce;if(je<0||je===1/0)return;ze.setup(tt,lt,Ut,ot,zt);let qe,Me=Vt;if(zt!==null&&(qe=mt.get(zt),Me=me,Me.setIndex(qe)),tt.isMesh)lt.wireframe===!0?(wt.setLineWidth(lt.wireframeLinewidth*ae()),Me.setMode(G.LINES)):Me.setMode(G.TRIANGLES);else if(tt.isLine){let Qt=lt.linewidth;Qt===void 0&&(Qt=1),wt.setLineWidth(Qt*ae()),tt.isLineSegments?Me.setMode(G.LINES):tt.isLineLoop?Me.setMode(G.LINE_LOOP):Me.setMode(G.LINE_STRIP)}else tt.isPoints?Me.setMode(G.POINTS):tt.isSprite&&Me.setMode(G.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)Me.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))Me.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Qt=tt._multiDrawStarts,nn=tt._multiDrawCounts,be=tt._multiDrawCount,Mn=zt?mt.get(zt).bytesPerElement:1,$e=jt.get(lt).currentProgram.getUniforms();for(let Bn=0;Bn<be;Bn++)$e.setValue(G,"_gl_DrawID",Bn),Me.render(Qt[Bn]/Mn,nn[Bn])}else if(tt.isInstancedMesh)Me.renderInstances(Ce,je,tt.count);else if(ot.isInstancedBufferGeometry){const Qt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,nn=Math.min(ot.instanceCount,Qt);Me.renderInstances(Ce,je,nn)}else Me.render(Ce,je)};function Re(D,$,ot){D.transparent===!0&&D.side===Ta&&D.forceSinglePass===!1?(D.side=ei,D.needsUpdate=!0,ea(D,$,ot),D.side=ms,D.needsUpdate=!0,ea(D,$,ot),D.side=Ta):ea(D,$,ot)}this.compile=function(D,$,ot=null){ot===null&&(ot=D),y=he.get(ot),y.init($),U.push(y),ot.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),D!==ot&&D.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const lt=new Set;return D.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const At=tt.material;if(At)if(Array.isArray(At))for(let Lt=0;Lt<At.length;Lt++){const Ut=At[Lt];Re(Ut,ot,tt),lt.add(Ut)}else Re(At,ot,tt),lt.add(At)}),U.pop(),y=null,lt},this.compileAsync=function(D,$,ot=null){const lt=this.compile(D,$,ot);return new Promise(tt=>{function At(){if(lt.forEach(function(Lt){jt.get(Lt).currentProgram.isReady()&&lt.delete(Lt)}),lt.size===0){tt(D);return}setTimeout(At,10)}$t.get("KHR_parallel_shader_compile")!==null?At():setTimeout(At,10)})};let Je=null;function Sn(D){Je&&Je(D)}function In(){$i.stop()}function Dl(){$i.start()}const $i=new vy;$i.setAnimationLoop(Sn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(D){Je=D,ft.setAnimationLoop(D),D===null?$i.stop():$i.start()},ft.addEventListener("sessionstart",In),ft.addEventListener("sessionend",Dl),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera($),$=ft.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,$,O),y=he.get(D,U.length),y.init($),U.push(y),Rt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),N.setFromProjectionMatrix(Rt),_t=this.localClippingEnabled,Q=bt.init(this.clippingPlanes,_t),M=Nt.get(D,L.length),M.init(),L.push(M),ft.enabled===!0&&ft.isPresenting===!0){const At=C.xr.getDepthSensingMesh();At!==null&&xo(At,$,-1/0,C.sortObjects)}xo(D,$,0,C.sortObjects),M.finish(),C.sortObjects===!0&&M.sort(Mt,St),Et=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Et&&te.addToRenderList(M,D),this.info.render.frame++,Q===!0&&bt.beginShadows();const ot=y.state.shadowsArray;kt.render(ot,D,$),Q===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=M.opaque,tt=M.transmissive;if(y.setupLights(),$.isArrayCamera){const At=$.cameras;if(tt.length>0)for(let Lt=0,Ut=At.length;Lt<Ut;Lt++){const zt=At[Lt];_s(lt,tt,D,zt)}Et&&te.render(D);for(let Lt=0,Ut=At.length;Lt<Ut;Lt++){const zt=At[Lt];vs(M,D,zt,zt.viewport)}}else tt.length>0&&_s(lt,tt,D,$),Et&&te.render(D),vs(M,D,$);O!==null&&z===0&&(P.updateMultisampleRenderTarget(O),P.updateRenderTargetMipmap(O)),D.isScene===!0&&D.onAfterRender(C,D,$),ze.resetDefaultState(),w=-1,b=null,U.pop(),U.length>0?(y=U[U.length-1],Q===!0&&bt.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function xo(D,$,ot,lt){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)ot=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||N.intersectsSprite(D)){lt&&pt.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Rt);const Lt=st.update(D),Ut=D.material;Ut.visible&&M.push(D,Lt,Ut,ot,pt.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||N.intersectsObject(D))){const Lt=st.update(D),Ut=D.material;if(lt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),pt.copy(D.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),pt.copy(Lt.boundingSphere.center)),pt.applyMatrix4(D.matrixWorld).applyMatrix4(Rt)),Array.isArray(Ut)){const zt=Lt.groups;for(let ie=0,re=zt.length;ie<re;ie++){const ee=zt[ie],Ce=Ut[ee.materialIndex];Ce&&Ce.visible&&M.push(D,Lt,Ce,ot,pt.z,ee)}}else Ut.visible&&M.push(D,Lt,Ut,ot,pt.z,null)}}const At=D.children;for(let Lt=0,Ut=At.length;Lt<Ut;Lt++)xo(At[Lt],$,ot,lt)}function vs(D,$,ot,lt){const tt=D.opaque,At=D.transmissive,Lt=D.transparent;y.setupLightsView(ot),Q===!0&&bt.setGlobalState(C.clippingPlanes,ot),lt&&wt.viewport(F.copy(lt)),tt.length>0&&ta(tt,$,ot),At.length>0&&ta(At,$,ot),Lt.length>0&&ta(Lt,$,ot),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function _s(D,$,ot,lt){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[lt.id]===void 0&&(y.state.transmissionRenderTarget[lt.id]=new er(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?bl:Da,minFilter:Qs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const At=y.state.transmissionRenderTarget[lt.id],Lt=lt.viewport||F;At.setSize(Lt.z*C.transmissionResolutionScale,Lt.w*C.transmissionResolutionScale);const Ut=C.getRenderTarget();C.setRenderTarget(At),C.getClearColor(ut),ct=C.getClearAlpha(),ct<1&&C.setClearColor(16777215,.5),C.clear(),Et&&te.render(ot);const zt=C.toneMapping;C.toneMapping=ps;const ie=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),y.setupLightsView(lt),Q===!0&&bt.setGlobalState(C.clippingPlanes,lt),ta(D,ot,lt),P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At),$t.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let ee=0,Ce=$.length;ee<Ce;ee++){const Ne=$[ee],je=Ne.object,qe=Ne.geometry,Me=Ne.material,Qt=Ne.group;if(Me.side===Ta&&je.layers.test(lt.layers)){const nn=Me.side;Me.side=ei,Me.needsUpdate=!0,zi(je,ot,lt,qe,Me,Qt),Me.side=nn,Me.needsUpdate=!0,re=!0}}re===!0&&(P.updateMultisampleRenderTarget(At),P.updateRenderTargetMipmap(At))}C.setRenderTarget(Ut),C.setClearColor(ut,ct),ie!==void 0&&(lt.viewport=ie),C.toneMapping=zt}function ta(D,$,ot){const lt=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,At=D.length;tt<At;tt++){const Lt=D[tt],Ut=Lt.object,zt=Lt.geometry,ie=lt===null?Lt.material:lt,re=Lt.group;Ut.layers.test(ot.layers)&&zi(Ut,$,ot,zt,ie,re)}}function zi(D,$,ot,lt,tt,At){D.onBeforeRender(C,$,ot,lt,tt,At),D.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),tt.onBeforeRender(C,$,ot,lt,D,At),tt.transparent===!0&&tt.side===Ta&&tt.forceSinglePass===!1?(tt.side=ei,tt.needsUpdate=!0,C.renderBufferDirect(ot,$,lt,tt,D,At),tt.side=ms,tt.needsUpdate=!0,C.renderBufferDirect(ot,$,lt,tt,D,At),tt.side=Ta):C.renderBufferDirect(ot,$,lt,tt,D,At),D.onAfterRender(C,$,ot,lt,tt,At)}function ea(D,$,ot){$.isScene!==!0&&($=yt);const lt=jt.get(D),tt=y.state.lights,At=y.state.shadowsArray,Lt=tt.state.version,Ut=Ot.getParameters(D,tt.state,At,$,ot),zt=Ot.getProgramCacheKey(Ut);let ie=lt.programs;lt.environment=D.isMeshStandardMaterial?$.environment:null,lt.fog=$.fog,lt.envMap=(D.isMeshStandardMaterial?Y:A).get(D.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,ie===void 0&&(D.addEventListener("dispose",fe),ie=new Map,lt.programs=ie);let re=ie.get(zt);if(re!==void 0){if(lt.currentProgram===re&&lt.lightsStateVersion===Lt)return yo(D,Ut),re}else Ut.uniforms=Ot.getUniforms(D),D.onBeforeCompile(Ut,C),re=Ot.acquireProgram(Ut,zt),ie.set(zt,re),lt.uniforms=Ut.uniforms;const ee=lt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ee.clippingPlanes=bt.uniform),yo(D,Ut),lt.needsLights=So(D),lt.lightsStateVersion=Lt,lt.needsLights&&(ee.ambientLightColor.value=tt.state.ambient,ee.lightProbe.value=tt.state.probe,ee.directionalLights.value=tt.state.directional,ee.directionalLightShadows.value=tt.state.directionalShadow,ee.spotLights.value=tt.state.spot,ee.spotLightShadows.value=tt.state.spotShadow,ee.rectAreaLights.value=tt.state.rectArea,ee.ltc_1.value=tt.state.rectAreaLTC1,ee.ltc_2.value=tt.state.rectAreaLTC2,ee.pointLights.value=tt.state.point,ee.pointLightShadows.value=tt.state.pointShadow,ee.hemisphereLights.value=tt.state.hemi,ee.directionalShadowMap.value=tt.state.directionalShadowMap,ee.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,ee.spotShadowMap.value=tt.state.spotShadowMap,ee.spotLightMatrix.value=tt.state.spotLightMatrix,ee.spotLightMap.value=tt.state.spotLightMap,ee.pointShadowMap.value=tt.state.pointShadowMap,ee.pointShadowMatrix.value=tt.state.pointShadowMatrix),lt.currentProgram=re,lt.uniformsList=null,re}function Na(D){if(D.uniformsList===null){const $=D.currentProgram.getUniforms();D.uniformsList=Cc.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function yo(D,$){const ot=jt.get(D);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Fc(D,$,ot,lt,tt){$.isScene!==!0&&($=yt),P.resetTextureUnits();const At=$.fog,Lt=lt.isMeshStandardMaterial?$.environment:null,Ut=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:mo,zt=(lt.isMeshStandardMaterial?Y:A).get(lt.envMap||Lt),ie=lt.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,re=!!ot.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),ee=!!ot.morphAttributes.position,Ce=!!ot.morphAttributes.normal,Ne=!!ot.morphAttributes.color;let je=ps;lt.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(je=C.toneMapping);const qe=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Me=qe!==void 0?qe.length:0,Qt=jt.get(lt),nn=y.state.lights;if(Q===!0&&(_t===!0||D!==b)){const wn=D===b&&lt.id===w;bt.setState(lt,D,wn)}let be=!1;lt.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==nn.state.version||Qt.outputColorSpace!==Ut||tt.isBatchedMesh&&Qt.batching===!1||!tt.isBatchedMesh&&Qt.batching===!0||tt.isBatchedMesh&&Qt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Qt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Qt.instancing===!1||!tt.isInstancedMesh&&Qt.instancing===!0||tt.isSkinnedMesh&&Qt.skinning===!1||!tt.isSkinnedMesh&&Qt.skinning===!0||tt.isInstancedMesh&&Qt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Qt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Qt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Qt.instancingMorph===!1&&tt.morphTexture!==null||Qt.envMap!==zt||lt.fog===!0&&Qt.fog!==At||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==bt.numPlanes||Qt.numIntersection!==bt.numIntersection)||Qt.vertexAlphas!==ie||Qt.vertexTangents!==re||Qt.morphTargets!==ee||Qt.morphNormals!==Ce||Qt.morphColors!==Ne||Qt.toneMapping!==je||Qt.morphTargetsCount!==Me)&&(be=!0):(be=!0,Qt.__version=lt.version);let Mn=Qt.currentProgram;be===!0&&(Mn=ea(lt,$,tt));let $e=!1,Bn=!1,Ua=!1;const We=Mn.getUniforms(),cn=Qt.uniforms;if(wt.useProgram(Mn.program)&&($e=!0,Bn=!0,Ua=!0),lt.id!==w&&(w=lt.id,Bn=!0),$e||b!==D){wt.buffers.depth.getReversed()?(dt.copy(D.projectionMatrix),aE(dt),sE(dt),We.setValue(G,"projectionMatrix",dt)):We.setValue(G,"projectionMatrix",D.projectionMatrix),We.setValue(G,"viewMatrix",D.matrixWorldInverse);const Rn=We.map.cameraPosition;Rn!==void 0&&Rn.setValue(G,Ct.setFromMatrixPosition(D.matrixWorld)),Wt.logarithmicDepthBuffer&&We.setValue(G,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&We.setValue(G,"isOrthographic",D.isOrthographicCamera===!0),b!==D&&(b=D,Bn=!0,Ua=!0)}if(tt.isSkinnedMesh){We.setOptional(G,tt,"bindMatrix"),We.setOptional(G,tt,"bindMatrixInverse");const wn=tt.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),We.setValue(G,"boneTexture",wn.boneTexture,P))}tt.isBatchedMesh&&(We.setOptional(G,tt,"batchingTexture"),We.setValue(G,"batchingTexture",tt._matricesTexture,P),We.setOptional(G,tt,"batchingIdTexture"),We.setValue(G,"batchingIdTexture",tt._indirectTexture,P),We.setOptional(G,tt,"batchingColorTexture"),tt._colorsTexture!==null&&We.setValue(G,"batchingColorTexture",tt._colorsTexture,P));const gn=ot.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&ne.update(tt,ot,Mn),(Bn||Qt.receiveShadow!==tt.receiveShadow)&&(Qt.receiveShadow=tt.receiveShadow,We.setValue(G,"receiveShadow",tt.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(cn.envMap.value=zt,cn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&$.environment!==null&&(cn.envMapIntensity.value=$.environmentIntensity),Bn&&(We.setValue(G,"toneMappingExposure",C.toneMappingExposure),Qt.needsLights&&Nl(cn,Ua),At&&lt.fog===!0&&Dt.refreshFogUniforms(cn,At),Dt.refreshMaterialUniforms(cn,lt,Z,it,y.state.transmissionRenderTarget[D.id]),Cc.upload(G,Na(Qt),cn,P)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(Cc.upload(G,Na(Qt),cn,P),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&We.setValue(G,"center",tt.center),We.setValue(G,"modelViewMatrix",tt.modelViewMatrix),We.setValue(G,"normalMatrix",tt.normalMatrix),We.setValue(G,"modelMatrix",tt.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const wn=lt.uniformsGroups;for(let Rn=0,ir=wn.length;Rn<ir;Rn++){const na=wn[Rn];q.update(na,Mn),q.bind(na,Mn)}}return Mn}function Nl(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function So(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(D,$,ot){jt.get(D.texture).__webglTexture=$,jt.get(D.depthTexture).__webglTexture=ot;const lt=jt.get(D);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ot===void 0,lt.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,$){const ot=jt.get(D);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0};const xs=G.createFramebuffer();this.setRenderTarget=function(D,$=0,ot=0){O=D,I=$,z=ot;let lt=!0,tt=null,At=!1,Lt=!1;if(D){const zt=jt.get(D);if(zt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(G.FRAMEBUFFER,null),lt=!1;else if(zt.__webglFramebuffer===void 0)P.setupRenderTarget(D);else if(zt.__hasExternalTextures)P.rebindTextures(D,jt.get(D.texture).__webglTexture,jt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ee=D.depthTexture;if(zt.__boundDepthTexture!==ee){if(ee!==null&&jt.has(ee)&&(D.width!==ee.image.width||D.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(D)}}const ie=D.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Lt=!0);const re=jt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(re[$])?tt=re[$][ot]:tt=re[$],At=!0):D.samples>0&&P.useMultisampledRTT(D)===!1?tt=jt.get(D).__webglMultisampledFramebuffer:Array.isArray(re)?tt=re[ot]:tt=re,F.copy(D.viewport),et.copy(D.scissor),V=D.scissorTest}else F.copy(Ft).multiplyScalar(Z).floor(),et.copy(Jt).multiplyScalar(Z).floor(),V=ve;if(ot!==0&&(tt=xs),wt.bindFramebuffer(G.FRAMEBUFFER,tt)&&lt&&wt.drawBuffers(D,tt),wt.viewport(F),wt.scissor(et),wt.setScissorTest(V),At){const zt=jt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,zt.__webglTexture,ot)}else if(Lt){const zt=jt.get(D.texture),ie=$;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.__webglTexture,ot,ie)}else if(D!==null&&ot!==0){const zt=jt.get(D.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,zt.__webglTexture,ot)}w=-1},this.readRenderTargetPixels=function(D,$,ot,lt,tt,At,Lt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=jt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){wt.bindFramebuffer(G.FRAMEBUFFER,Ut);try{const zt=D.texture,ie=zt.format,re=zt.type;if(!Wt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Wt.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-lt&&ot>=0&&ot<=D.height-tt&&G.readPixels($,ot,lt,tt,ce.convert(ie),ce.convert(re),At)}finally{const zt=O!==null?jt.get(O).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(D,$,ot,lt,tt,At,Lt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=jt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){const zt=D.texture,ie=zt.format,re=zt.type;if(!Wt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Wt.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=D.width-lt&&ot>=0&&ot<=D.height-tt){wt.bindFramebuffer(G.FRAMEBUFFER,Ut);const ee=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ee),G.bufferData(G.PIXEL_PACK_BUFFER,At.byteLength,G.STREAM_READ),G.readPixels($,ot,lt,tt,ce.convert(ie),ce.convert(re),0);const Ce=O!==null?jt.get(O).__webglFramebuffer:null;wt.bindFramebuffer(G.FRAMEBUFFER,Ce);const Ne=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await iE(G,Ne,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ee),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,At),G.deleteBuffer(ee),G.deleteSync(Ne),At}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,$=null,ot=0){D.isTexture!==!0&&(io("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,D=arguments[1]);const lt=Math.pow(2,-ot),tt=Math.floor(D.image.width*lt),At=Math.floor(D.image.height*lt),Lt=$!==null?$.x:0,Ut=$!==null?$.y:0;P.setTexture2D(D,0),G.copyTexSubImage2D(G.TEXTURE_2D,ot,0,0,Lt,Ut,tt,At),wt.unbindTexture()};const Hc=G.createFramebuffer(),Ul=G.createFramebuffer();this.copyTextureToTexture=function(D,$,ot=null,lt=null,tt=0,At=null){D.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,D=arguments[1],$=arguments[2],At=arguments[3]||0,ot=null),At===null&&(tt!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),At=tt,tt=0):At=0);let Lt,Ut,zt,ie,re,ee,Ce,Ne,je;const qe=D.isCompressedTexture?D.mipmaps[At]:D.image;if(ot!==null)Lt=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,zt=ot.isBox3?ot.max.z-ot.min.z:1,ie=ot.min.x,re=ot.min.y,ee=ot.isBox3?ot.min.z:0;else{const gn=Math.pow(2,-tt);Lt=Math.floor(qe.width*gn),Ut=Math.floor(qe.height*gn),D.isDataArrayTexture?zt=qe.depth:D.isData3DTexture?zt=Math.floor(qe.depth*gn):zt=1,ie=0,re=0,ee=0}lt!==null?(Ce=lt.x,Ne=lt.y,je=lt.z):(Ce=0,Ne=0,je=0);const Me=ce.convert($.format),Qt=ce.convert($.type);let nn;$.isData3DTexture?(P.setTexture3D($,0),nn=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),nn=G.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),nn=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);const be=G.getParameter(G.UNPACK_ROW_LENGTH),Mn=G.getParameter(G.UNPACK_IMAGE_HEIGHT),$e=G.getParameter(G.UNPACK_SKIP_PIXELS),Bn=G.getParameter(G.UNPACK_SKIP_ROWS),Ua=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,qe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,qe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ie),G.pixelStorei(G.UNPACK_SKIP_ROWS,re),G.pixelStorei(G.UNPACK_SKIP_IMAGES,ee);const We=D.isDataArrayTexture||D.isData3DTexture,cn=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){const gn=jt.get(D),wn=jt.get($),Rn=jt.get(gn.__renderTarget),ir=jt.get(wn.__renderTarget);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Rn.__webglFramebuffer),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let na=0;na<zt;na++)We&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get(D).__webglTexture,tt,ee+na),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,jt.get($).__webglTexture,At,je+na)),G.blitFramebuffer(ie,re,Lt,Ut,Ce,Ne,Lt,Ut,G.DEPTH_BUFFER_BIT,G.NEAREST);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(tt!==0||D.isRenderTargetTexture||jt.has(D)){const gn=jt.get(D),wn=jt.get($);wt.bindFramebuffer(G.READ_FRAMEBUFFER,Hc),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ul);for(let Rn=0;Rn<zt;Rn++)We?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gn.__webglTexture,tt,ee+Rn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gn.__webglTexture,tt),cn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wn.__webglTexture,At,je+Rn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wn.__webglTexture,At),tt!==0?G.blitFramebuffer(ie,re,Lt,Ut,Ce,Ne,Lt,Ut,G.COLOR_BUFFER_BIT,G.NEAREST):cn?G.copyTexSubImage3D(nn,At,Ce,Ne,je+Rn,ie,re,Lt,Ut):G.copyTexSubImage2D(nn,At,Ce,Ne,ie,re,Lt,Ut);wt.bindFramebuffer(G.READ_FRAMEBUFFER,null),wt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else cn?D.isDataTexture||D.isData3DTexture?G.texSubImage3D(nn,At,Ce,Ne,je,Lt,Ut,zt,Me,Qt,qe.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(nn,At,Ce,Ne,je,Lt,Ut,zt,Me,qe.data):G.texSubImage3D(nn,At,Ce,Ne,je,Lt,Ut,zt,Me,Qt,qe):D.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,At,Ce,Ne,Lt,Ut,Me,Qt,qe.data):D.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,At,Ce,Ne,qe.width,qe.height,Me,qe.data):G.texSubImage2D(G.TEXTURE_2D,At,Ce,Ne,Lt,Ut,Me,Qt,qe);G.pixelStorei(G.UNPACK_ROW_LENGTH,be),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Mn),G.pixelStorei(G.UNPACK_SKIP_PIXELS,$e),G.pixelStorei(G.UNPACK_SKIP_ROWS,Bn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ua),At===0&&$.generateMipmaps&&G.generateMipmap(nn),wt.unbindTexture()},this.copyTextureToTexture3D=function(D,$,ot=null,lt=null,tt=0){return D.isTexture!==!0&&(io("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,lt=arguments[1]||null,D=arguments[2],$=arguments[3],tt=arguments[4]||0),io('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,$,ot,lt,tt)},this.initRenderTarget=function(D){jt.get(D).__webglFramebuffer===void 0&&P.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?P.setTextureCube(D,0):D.isData3DTexture?P.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?P.setTexture2DArray(D,0):P.setTexture2D(D,0),wt.unbindTexture()},this.resetState=function(){I=0,z=0,O=null,wt.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Oe._getDrawingBufferColorSpace(e),i.unpackColorSpace=Oe._getUnpackColorSpace()}}const Hw=[{id:"bot-atlas",name:"Atlas",role:"Chief Operations Lead",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#3b82f6",deskPosition:[-2.8,0,-5.8],currentTask:"Monitoring multi-agent pipeline health"},{id:"bot-nova",name:"Nova",role:"Systems Architect",department:"Engineering Wing",roomId:"dept-engineering",defaultStatus:"active",color:"#10b981",deskPosition:[10.4,0,-7.2],currentTask:"Running automated TypeScript & build checks"},{id:"bot-sage",name:"Sage",role:"Knowledge & Research Analyst",department:"Research & Ops Wing",roomId:"dept-research",defaultStatus:"idle",color:"#8b5cf6",deskPosition:[10.4,0,4.8],currentTask:"Standing by for research briefs"},{id:"bot-spark",name:"Spark",role:"Automation Runner",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#f59e0b",deskPosition:[2.8,0,-5.8],currentTask:"Dispatching scheduled background jobs"}],Tl={roster:Hw},wx={active:"#34d399",idle:"#fbbf24",paused:"#f97316",offline:"#64748b"};function Gw(){const i=document.createElement("canvas");i.width=1024,i.height=512;const s=i.getContext("2d"),l=new El(i);l.colorSpace=Pn;const c=document.createElement("canvas");c.width=1024,c.height=512;const h=c.getContext("2d"),d=new El(c);d.colorSpace=Pn;const p=(m,g,x)=>{m.fillStyle="#070d18",m.fillRect(0,0,1024,512),m.strokeStyle=x,m.lineWidth=6,m.strokeRect(12,12,1e3,488),m.fillStyle=x,m.font="bold 36px system-ui, sans-serif",m.fillText(g,36,62),m.strokeStyle="rgba(148, 163, 184, 0.28)",m.lineWidth=2,m.beginPath(),m.moveTo(32,84),m.lineTo(992,84),m.stroke()};return{leftTex:l,rightTex:d,update:(m,g)=>{const x=Tl.roster,S=m.filter(E=>E.status==="active").length;p(s,`LIVE FLEET STATUS   •   ${S} / ${x.length} ACTIVE`,"#38bdf8"),x.forEach((E,R)=>{const M=m.find(C=>C.id===E.id),y=(M==null?void 0:M.status)??E.defaultStatus,L=(M==null?void 0:M.currentTask)??E.currentTask,U=128+R*92;s.fillStyle="rgba(30, 41, 59, 0.65)",s.fillRect(32,U-32,960,76),s.fillStyle=wx[y]||"#94a3b8",s.beginPath(),s.arc(62,U+6,11,0,Math.PI*2),s.fill(),s.fillStyle="#f8fafc",s.font="bold 28px system-ui, sans-serif",s.fillText(E.name,90,U+2),s.fillStyle="#94a3b8",s.font="20px system-ui, sans-serif",s.fillText(`${E.role} • ${E.department}`,90,U+30),s.fillStyle=wx[y]||"#94a3b8",s.font="bold 22px ui-monospace, monospace",s.fillText(y.toUpperCase(),380,U+4),s.fillStyle="#e2e8f0",s.font="22px ui-monospace, monospace",s.fillText(L,515,U+6,464)}),l.needsUpdate=!0,p(h,"COMMAND OPS FEED   •   LIVE TELEMETRY","#60a5fa"),g.length?g.slice(0,4).forEach((E,R)=>{const M=x.find(C=>C.id===E.botId),y=M?M.name:E.botId,L=new Date(E.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),U=128+R*92;h.fillStyle="rgba(30, 41, 59, 0.55)",h.fillRect(32,U-32,960,76),h.fillStyle="#38bdf8",h.font="bold 24px ui-monospace, monospace",h.fillText(L,52,U+4),h.fillStyle="#f8fafc",h.font="bold 26px system-ui, sans-serif",h.fillText(`${y}  →  ${E.action.toUpperCase()}`,185,U+4),E.note&&(h.fillStyle="#cbd5e1",h.font="20px ui-monospace, monospace",h.fillText(E.note,185,U+32,794))}):(h.fillStyle="#94a3b8",h.font="26px ui-monospace, monospace",h.fillText("No recent dispatches yet.",40,150),h.fillText("Click any bot or open Ops Roster to",40,200),h.fillText("ping, pause, resume, or assign a task.",40,244)),d.needsUpdate=!0},dispose:()=>{l.dispose(),d.dispose()}}}function Rx(o,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.fillStyle=o,s.fillRect(0,0,256,256),s.strokeStyle=e,s.globalAlpha=.24;for(let c=0;c<42;c++){s.lineWidth=1+c%3,s.beginPath();const h=c/42*256;s.moveTo(0,h),s.bezierCurveTo(85,h+Math.sin(c)*6,170,h-Math.cos(c)*6,256,h),s.stroke()}const l=new El(i);return l.wrapS=$s,l.wrapT=$s,l.colorSpace=Pn,l}function Vw(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#e7e2d8",e.fillRect(0,0,256,256),e.strokeStyle="#d1cabd",e.lineWidth=3,e.strokeRect(0,0,128,128),e.strokeRect(128,0,128,128),e.strokeRect(0,128,128,128),e.strokeRect(128,128,128,128);const i=new El(o);return i.wrapS=$s,i.wrapT=$s,i.repeat.set(12,10),i.colorSpace=Pn,i}function kw(o){const e=Rx("#6b442a","#3d2210"),i=Rx("#b88b5a","#8c6239"),s=Vw(),l=new Ke({map:e,roughness:.48,metalness:.05}),c=new Ke({map:i,roughness:.56,metalness:.04}),h=new Ke({color:"#94a3b8",roughness:o?.45:.26,metalness:.82}),d=new Ke({color:"#f2eee6",roughness:.92,metalness:.01}),p=new Ke({color:"#d8d2c7",roughness:.9,metalness:.01}),v=new Ke({color:"#64748b",roughness:.9,metalness:.05}),m=new Ke({map:s,roughness:o?.72:.42,metalness:.05}),g=new Ke({color:"#475569",roughness:.94,metalness:0}),x=new Ke({color:"#1e293b",roughness:.92,metalness:.02}),S=new Ke({color:"#9a4a24",roughness:.92,metalness:0}),E=new Ke({color:"#d97706",roughness:.88,metalness:0}),R=new qE({color:"#e0f2fe",transparent:!0,opacity:.22,roughness:.06,metalness:.1}),M=new Ke({color:"#1e293b",roughness:.42,metalness:.55}),y=new Ke({color:"#334155",roughness:.5,metalness:.7}),L=new Ke({color:"#d4a359",roughness:.3,metalness:.8});return{walnutWood:l,oakWood:c,brushedMetal:h,drywall:d,drywallAccent:p,warehouseConcrete:v,floorTile:m,carpetLobby:g,carpetOps:x,fabricSofa:S,pillowAccent:E,windowGlass:R,darkFrame:M,steelBeam:y,brassAccent:L,dispose:()=>{e.dispose(),i.dispose(),s.dispose(),l.dispose(),c.dispose(),h.dispose(),d.dispose(),p.dispose(),v.dispose(),m.dispose(),g.dispose(),x.dispose(),S.dispose(),E.dispose(),R.dispose(),M.dispose(),y.dispose(),L.dispose()}}}const Xw={position:[-11.5,0,-6.2]},qw={rugColor:"#7c2d12",rugSize:[4.2,3]},Mc={desk:Xw,decor:qw},Ww={displayName:"Dad Bot",primaryColor:"#2563eb",accentColor:"#f59e0b",visorColor:"#38bdf8"},Yw={ownerAvatar:Ww};function jw(o){const e=document.createElement("canvas");e.width=256,e.height=192;const i=e.getContext("2d");i.fillStyle=o[0],i.fillRect(0,0,256,192),i.fillStyle=o[1],i.beginPath(),i.arc(88,92,54,0,Math.PI*2),i.fill(),i.fillStyle=o[2],i.fillRect(130,42,84,112),i.fillStyle=o[3],i.beginPath(),i.moveTo(28,168),i.lineTo(148,86),i.lineTo(228,168),i.closePath(),i.fill();const s=new El(e);return s.colorSpace=Pn,s}function Zt(o,e,i,s,l,c,h,d,p=!0,v=!0){const m=new Be(new nr(e,i,s),d);return m.position.set(l,c,h),m.castShadow=p,m.receiveShadow=v,o.add(m),m}function _l(o,e,i,s,l,c,h=1){const d=new Be(new ba(.22*h,.16*h,.36*h,12),l);d.position.set(e,i+.18*h,s),d.castShadow=!0,o.add(d);const p=new Be(new zc(.32*h,1),c);p.position.set(e,i+.56*h,s),p.castShadow=!0,o.add(p)}function Cx(o,e,i,s){const l=new Ra;l.name=o;const c=new Ke({color:e,roughness:.35,metalness:.25}),h=new Ke({color:"#e2e8f0",roughness:.3,metalness:.2}),d=new Ke({color:i,emissive:i,emissiveIntensity:.7,roughness:.2}),p=new Ke({color:s,roughness:.4,metalness:.5}),v=new Be(new am(.28,.52,8,16),c);v.position.y=.78,v.castShadow=!0,l.add(v);const m=new Be(new Js(.24,16,16),h);m.position.y=1.44,m.castShadow=!0,l.add(m);const g=new Be(new nr(.32,.11,.12),d);g.position.set(0,1.45,-.18),l.add(g);const x=new Be(new ba(.015,.015,.18,8),p);x.position.set(0,1.73,0),l.add(x);const S=new Be(new Js(.04,8,8),d);return S.position.set(0,1.83,0),l.add(S),l.userData.visorMat=d,l}function Ec(o,e,i){o.userData.interactable=e,i.push(o)}function Zw(o,e){const i=new Ra,s=kw(o),l=[],c=[],h=new Map,d=[],p=[],v=[],m=8.5,g=4.2,x=.28,S=(pt,yt,Et,ae,G,Ue,$t=s.drywall)=>{const Wt=Zt(i,pt,yt,Et,ae,G,Ue,$t);return Zt(i,pt+.02,.12,Et+.02,ae,.06,Ue,s.darkFrame,!1,!0),l.push({minX:ae-pt/2,maxX:ae+pt/2,minZ:Ue-Et/2,maxZ:Ue+Et/2}),Wt},E=new Ke({color:e.courtyardGround,roughness:.95}),R=new Be(new sm(56,48),E);R.rotation.x=-Math.PI/2,R.position.y=-.02,R.receiveShadow=!0,i.add(R),Zt(i,4.4,.04,14,0,0,18.5,s.floorTile,!1,!0),Zt(i,32,.14,24,0,-.06,0,s.floorTile,!1,!0),Zt(i,12,.14,24,22,-.06,0,s.warehouseConcrete,!1,!0);const M=new Ke({color:"#eab308",roughness:.7});v.push(M),Zt(i,.16,.015,22,16.4,.015,0,M,!1,!0),Zt(i,1.4,.9,1.4,24.5,.45,-7.5,s.oakWood),Zt(i,1.4,.9,1.4,24.5,.45,-5.6,s.walnutWood),Zt(i,1.2,.75,1.2,24.5,1.28,-6.5,s.oakWood),Zt(i,12.6,.02,10.2,0,.02,-6.2,s.carpetOps,!1,!0),Zt(i,6.2,.02,4.4,0,.02,7.6,s.carpetLobby,!1,!0);const y=new Ke({color:Mc.decor.rugColor,roughness:.95});v.push(y),Zt(i,Mc.decor.rugSize[0],.025,Mc.decor.rugSize[1],-11.2,.02,-5.8,y,!1,!0);const L=new Ke({color:"#78350f",roughness:.95});v.push(L),Zt(i,4.2,.022,3.2,-10.5,.02,5.5,L,!1,!0),S(32,m,x,0,m/2,-12,s.drywall),S(12,m,x,22,m/2,-12,s.warehouseConcrete),S(10,m,x,-11,m/2,12,s.drywall),S(10,m,x,11,m/2,12,s.drywall),S(12,m,x,22,m/2,12,s.warehouseConcrete),Zt(i,4,2.8,.08,-4,1.5,12,s.windowGlass,!1,!1),Zt(i,4,2.8,.08,4,1.5,12,s.windowGlass,!1,!1),Zt(i,12,5.3,x,0,5.85,12,s.darkFrame),l.push({minX:-6,maxX:-2,minZ:11.85,maxZ:12.15}),l.push({minX:2,maxX:6,minZ:11.85,maxZ:12.15}),S(x,m,6,-16,m/2,-9,s.drywall),S(x,m,6,-16,m/2,9,s.drywall),Zt(i,x,1,12,-16,.5,0,s.drywall),Zt(i,x,4.9,12,-16,6.05,0,s.drywall),Zt(i,.08,2.6,12,-16,2.3,0,s.windowGlass,!1,!1),l.push({minX:-16.2,maxX:-15.8,minZ:-6,maxZ:6}),S(x,m,24,28,m/2,0,s.warehouseConcrete),Zt(i,.12,4.4,6,27.82,2.2,0,s.brushedMetal,!1,!0),[[-15.6,-11.6],[0,-11.6],[16,-11.6],[27.6,-11.6],[-15.6,0],[16,0],[27.6,0],[-15.6,11.6],[0,11.6],[16,11.6],[27.6,11.6]].forEach(([pt,yt])=>{Zt(i,.36,m,.36,pt,m/2,yt,s.steelBeam)}),S(.24,g,6.8,-6.8,g/2,-8.5),S(.24,g,7.6,-6.8,g/2,.8),S(.24,g,4.6,-6.8,g/2,9.6),Zt(i,.24,1.2,2.2,-6.8,3.6,-4,s.drywall),Zt(i,.24,1.2,2.2,-6.8,3.6,6,s.drywall),S(.24,g,6.8,6.8,g/2,-8.5),S(.24,g,7.2,6.8,g/2,.7),S(.24,g,5.1,6.8,g/2,9.4),Zt(i,.24,1.2,2.2,6.8,3.6,-4,s.drywall),Zt(i,.24,1.2,2.2,6.8,3.6,5.5,s.drywall),S(.26,g,9.5,16,g/2,-7.25),S(.26,g,9.5,16,g/2,7.25),Zt(i,.26,1.1,5,16,3.65,0,s.drywall),S(8.8,g,.24,11.4,g/2,.8),S(8.8,g,.24,-11.4,g/2,1),S(4.3,g,.24,-4.55,g/2,-.8),S(4.3,g,.24,4.55,g/2,-.8),Zt(i,4.8,1,.24,0,3.7,-.8,s.drywall);const C=new Ra;Zt(C,44.4,.28,24.4,6,m+.14,0,s.darkFrame,!1,!0);for(let pt=-12;pt<=24;pt+=9)Zt(C,.28,.45,23.6,pt,m-.3,0,s.steelBeam,!1,!1);i.add(C),Zt(i,3.8,1.05,.9,0,.525,4.2,s.walnutWood),Zt(i,3.9,.08,1,0,1.08,4.2,s.brushedMetal);for(let pt=-1.6;pt<=1.6;pt+=.32)Zt(i,.1,2.9,.06,pt,1.6,-.65,s.walnutWood,!1,!0);Zt(i,1,.72,.95,4.4,.36,7.6,s.fabricSofa),Zt(i,.45,.32,.2,4.4,.78,7.9,s.pillowAccent);const H=Gw(),I=Zt(i,11.2,3.2,.22,0,3.2,-11.65,s.darkFrame),z=new Be(new Ks(5.2,2.65),new ao({map:H.leftTex}));z.position.set(-2.72,3.2,-11.52),i.add(z);const O=new Be(new Ks(5.2,2.65),new ao({map:H.rightTex}));O.position.set(2.72,3.2,-11.52),i.add(O),Ec(I,{id:"monitor-wall-main",kind:"monitor-wall",label:"Command Center Monitor Wall",subtitle:"Live bot fleet status & operations feed",roomId:"command-center"},c);const w=(pt,yt,Et=1)=>{Zt(i,2,.08,.95,pt,.76,yt,s.oakWood),Zt(i,.08,.74,.8,pt-.88,.37,yt,s.darkFrame),Zt(i,.08,.74,.8,pt+.88,.37,yt,s.darkFrame),Zt(i,.9,.52,.05,pt,1.12,yt-.25*Et,s.darkFrame)};w(-2.8,-6.5,1),w(2.8,-6.5,1),w(10.4,-7.9,1),w(12.8,-7.9,1),w(10.4,4.1,1),w(12.8,4.1,1),Zt(i,.06,1.5,3,15.82,2.1,-6.5,s.darkFrame),Zt(i,.08,1.38,2.86,15.8,2.1,-6.5,s.drywall);const[b,,F]=Mc.desk.position,et=Zt(i,2.8,.82,1.2,b,.41,F,s.walnutWood);Zt(i,1,.55,.06,b-.55,1.15,F-.35,s.darkFrame),Zt(i,1,.55,.06,b+.55,1.15,F-.35,s.darkFrame),Zt(i,.7,.6,.7,b-.7,.3,F+1.45,s.fabricSofa),Zt(i,.7,.6,.7,b+.7,.3,F+1.45,s.fabricSofa),Zt(i,2.4,2.2,.45,-14.8,1.1,-9.2,s.walnutWood);const V=new Be(new Js(.18,14,14),s.brassAccent);V.position.set(-14.6,2.38,-9.2),i.add(V),Zt(i,2.6,.08,.36,-11.4,2.25,-11.68,s.oakWood),Zt(i,.3,.32,.22,-12.1,2.45,-11.68,s.fabricSofa),Zt(i,.22,.36,.22,-11.78,2.47,-11.68,s.brassAccent);const ut=new Be(new ba(.03,.03,1.7,10),s.brassAccent);ut.position.set(-14.8,.85,-1.8),i.add(ut);const ct=new Be(new ba(.22,.3,.32,16),s.drywall);ct.position.set(-14.8,1.75,-1.8),i.add(ct),Ec(et,{id:"exec-desk",kind:"exec-desk",label:"Owner's Executive Desk",subtitle:"Customizable executive layout via src/config/ownerOffice.json",roomId:"owner-office"},c);const X=Zt(i,3.8,1,.95,-13.4,.5,9.6,s.oakWood);Zt(i,.78,.55,.55,-14.2,1.28,9.6,s.brushedMetal),Zt(i,.14,.16,.14,-12.6,1.08,9.5,s.drywall),Zt(i,.14,.16,.14,-12.3,1.08,9.65,s.pillowAccent),Zt(i,2.8,.75,1.05,-10.5,.375,4.4,s.fabricSofa),Zt(i,.45,.35,.2,-11.4,.78,4.75,s.pillowAccent),Zt(i,.45,.35,.2,-9.6,.78,4.75,s.drywallAccent),Zt(i,1.5,.42,.85,-10.5,.21,6.2,s.walnutWood);const it=new Be(new ba(.78,.78,.06,20),s.oakWood);it.position.set(-8.6,.76,9.2),it.castShadow=!0,i.add(it);const Z=new Be(new ba(.08,.28,.74,12),s.darkFrame);Z.position.set(-8.6,.37,9.2),i.add(Z),Ec(X,{id:"espresso-counter",kind:"breakroom-espresso",label:"Break Room Espresso Bar",subtitle:"Phase 4 interactive lounge & mini-games hub",roomId:"break-room"},c);const Mt=(pt,yt,Et,ae,G,Ue=1.6,$t=1.15)=>{const Wt=jw(G);p.push(Wt);const wt=new Ra;wt.position.set(pt,yt,Et),wt.rotation.y=ae,Zt(wt,Ue+.12,$t+.12,.05,0,0,0,s.walnutWood,!1,!0);const ue=new Be(new Ks(Ue,$t),new ao({map:Wt}));ue.position.z=.032,wt.add(ue),i.add(wt)};Mt(-4.5,2.25,-.64,0,["#f5efe6","#d97706","#1e3a8a","#34d399"]),Mt(4.5,2.25,-.64,0,["#f1f5f9","#e11d48","#0f172a","#f59e0b"]),Mt(-11.4,2.2,.84,Math.PI,["#fef3c7","#b45309","#1e293b","#059669"],1.8,1.2),Mt(-10.5,2.3,1.16,0,["#ffedd5","#ea580c","#7c2d12","#fbbf24"],2,1.3),Mt(-15.82,2.3,6.2,Math.PI/2,["#e0f2fe","#0284c7","#1e293b","#f59e0b"],1.8,1.2);const St=new Ke({color:e.foliagePrimary,roughness:.82}),Ft=new Ke({color:e.foliageSecondary,roughness:.82}),Jt=new Ke({color:e.interiorAccent,roughness:.5});[[-10,17,!1],[10,17,!0],[-21,-4,!1],[33,-4,!0],[0,-19,!1]].forEach(([pt,yt,Et])=>{const ae=new Be(new ba(.24,.35,2.2,10),s.walnutWood);ae.position.set(pt,1.1,yt),ae.castShadow=!0,i.add(ae);const G=new Be(new zc(1.55,1),Et?Ft:St);G.position.set(pt,3,yt),G.castShadow=!0,i.add(G)}),_l(i,-4.6,0,9.8,s.walnutWood,St,1.2),_l(i,4.6,0,9.8,s.walnutWood,St,1.1),_l(i,-14.8,0,-10.8,s.oakWood,St,1.15),_l(i,-7.8,0,2.4,s.oakWood,St,1.1),_l(i,14.6,0,10.4,s.walnutWood,St,1.15),Zt(i,.9,.55,.9,-2.6,.275,4.2,s.walnutWood);const N=new Be(new Js(.45,12,12),Jt);N.position.set(-2.6,.78,4.2),i.add(N);const Q=new Ra,_t=["#ef4444","#22c55e","#facc15","#38bdf8"];for(let pt=-7;pt<=12;pt++){const yt=_t[Math.abs(pt)%_t.length],Et=new Be(new Js(.09,8,8),new ao({color:yt}));Et.position.set(pt*1.8,m-.25,12.22),Q.add(Et)}Q.visible=e.holidayLights,i.add(Q),[[0,3.6,7.5],[0,4.2,-5.5],[-11,3.6,-5.5],[11,3.6,-6.5],[11,3.6,5.5],[-11,3.6,6.2],[22,7.2,0]].forEach(([pt,yt,Et])=>{const ae=new QE("#fff7ed",.7,22,1.35);ae.position.set(pt,yt,Et),i.add(ae),d.push(ae)}),Tl.roster.forEach(pt=>{const yt=Cx(pt.name,pt.color,"#38bdf8","#94a3b8");yt.position.set(pt.deskPosition[0],0,pt.deskPosition[2]),i.add(yt),h.set(pt.id,yt),Ec(yt,{id:pt.id,kind:"bot-station",label:pt.name,subtitle:`${pt.role} • ${pt.department}`,roomId:pt.roomId},c)});const Rt=Yw.ownerAvatar,Ct=Cx(Rt.displayName,Rt.primaryColor,Rt.visorColor,Rt.accentColor);return i.add(Ct),{root:i,materials:s,colliders:l,interactableMeshes:c,botGroups:h,dadBotGroup:Ct,courtyardGroundMat:E,foliagePrimaryMat:St,foliageSecondaryMat:Ft,seasonalAccentMat:Jt,holidayLightGroup:Q,interiorPointLights:d,roofGroup:C,applySeason:pt=>{E.color.set(pt.courtyardGround),St.color.set(pt.foliagePrimary),Ft.color.set(pt.foliageSecondary),Jt.color.set(pt.interiorAccent),Q.visible=pt.holidayLights},updateBots:(pt,yt)=>{pt.forEach((Et,ae)=>{const G=h.get(Et.id);if(!G)return;const Ue=Et.status==="active"?2.4:Et.status==="idle"?.9:.2,$t=Et.status==="paused"||Et.status==="offline"?.01:.04;G.position.y=Math.sin(yt*Ue+ae*1.3)*$t;const Wt=G.userData.visorMat;if(Wt){const wt=Et.status==="active"?"#34d399":Et.status==="idle"?"#fbbf24":Et.status==="paused"?"#f97316":"#64748b";Wt.color.set(wt),Wt.emissive.set(wt),Wt.emissiveIntensity=Et.status==="active"?.85:Et.status==="offline"?.15:.5}})},updateMonitorWall:(pt,yt)=>{H.update(pt,yt)},dispose:()=>{s.dispose(),H.dispose(),p.forEach(pt=>pt.dispose()),v.forEach(pt=>pt.dispose()),E.dispose(),St.dispose(),Ft.dispose(),Jt.dispose()}}}const Qw={spring:{id:"spring",label:"Spring Blossom",courtyardGround:"#4d7c4f",foliagePrimary:"#4ade80",foliageSecondary:"#f9a8d4",interiorAccent:"#34d399",skyHorizon:"#bae6fd",skyZenith:"#38bdf8",ambientTint:"#e0f2fe",holidayLights:!1},summer:{id:"summer",label:"Summer Sun",courtyardGround:"#3f7d3a",foliagePrimary:"#22c55e",foliageSecondary:"#16a34a",interiorAccent:"#38bdf8",skyHorizon:"#93c5fd",skyZenith:"#1d4ed8",ambientTint:"#fef9c3",holidayLights:!1},fall:{id:"fall",label:"Autumn Maple",courtyardGround:"#6b643b",foliagePrimary:"#ea580c",foliageSecondary:"#eab308",interiorAccent:"#f59e0b",skyHorizon:"#fed7aa",skyZenith:"#3b82f6",ambientTint:"#ffedd5",holidayLights:!1},winter:{id:"winter",label:"Winter / Holiday",courtyardGround:"#dce6ef",foliagePrimary:"#166534",foliageSecondary:"#e2e8f0",interiorAccent:"#ef4444",skyHorizon:"#cbd5e1",skyZenith:"#334155",ambientTint:"#e2e8f0",holidayLights:!0}};function Kw(o=new Date){const e=o.getMonth()+1;return e===12||e<=2?"winter":e>=3&&e<=5?"spring":e>=6&&e<=8?"summer":"fall"}function Vp(o,e=new Date){const i=o==="auto"?Kw(e):o;return Qw[i]}function kp(o=new Date,e){const i=o.getHours()+o.getMinutes()/60,s=i<5.75||i>=19.5,l=i>=5.75&&i<8,c=i>=17&&i<19.5,d=Math.max(0,Math.min(1,(i-5.5)/14))*Math.PI,p=Math.cos(d)*28,v=s?12:Math.max(4,Math.sin(d)*28),m=14;return s?{phaseLabel:"Night",hourDecimal:i,sunPosition:[-14,18,-12],sunColor:"#93c5fd",sunIntensity:.42,ambientIntensity:.45,skyTopColor:"#060c1a",skyBottomColor:"#172554",isNight:!0,interiorLampBoost:1.25}:l?{phaseLabel:"Dawn",hourDecimal:i,sunPosition:[p,v,m],sunColor:"#fdba74",sunIntensity:1.15,ambientIntensity:.62,skyTopColor:"#1e3a8a",skyBottomColor:"#fda4af",isNight:!1,interiorLampBoost:.85}:c?{phaseLabel:"Golden Hour",hourDecimal:i,sunPosition:[p,v,m],sunColor:"#fb923c",sunIntensity:1.25,ambientIntensity:.6,skyTopColor:"#1e293b",skyBottomColor:"#fb7185",isNight:!1,interiorLampBoost:.95}:{phaseLabel:"Daylight",hourDecimal:i,sunPosition:[p,v,m],sunColor:"#fffbeb",sunIntensity:1.65,ambientIntensity:.72,skyTopColor:e.skyZenith,skyBottomColor:e.skyHorizon,isNight:!1,interiorLampBoost:.5}}const Jw={position:[0,0,9.2],yaw:0},$w=[{id:"lobby",name:"Front Lobby",wing:"Central",description:"Glass reception, welcome desk, and courtyard view.",center:[0,0,7.5],bounds:{minX:-5.5,maxX:5.5,minZ:4,maxZ:11.5},accentColor:"#38bdf8",decorSlots:["reception-desk","planter-east","planter-west","seasonal-tree"]},{id:"command-center",name:"Command Center",wing:"North Core",description:"Live operations floor with wall monitors ready for Phase 2 telemetry.",center:[0,0,-5.5],bounds:{minX:-6.5,maxX:6.5,minZ:-11.5,maxZ:-1},accentColor:"#60a5fa",decorSlots:["monitor-wall-main","ops-console-left","ops-console-right"]},{id:"owner-office",name:"Owner's Executive Office",wing:"West Wing",description:"Private corner suite with executive desk, credenza, and courtyard windows.",center:[-10.5,0,-5.5],bounds:{minX:-15.5,maxX:-7,minZ:-11.5,maxZ:.5},accentColor:"#f59e0b",decorSlots:["exec-desk","bookshelf-north","lounge-chair"]},{id:"dept-engineering",name:"Engineering Wing",wing:"East Wing North",description:"Dual-workstation pod for build, QA, and deployment bots.",center:[11,0,-6.5],bounds:{minX:7,maxX:15.5,minZ:-11.5,maxZ:-1.5},accentColor:"#34d399",decorSlots:["pod-desk-1","pod-desk-2","whiteboard-east"]},{id:"dept-research",name:"Research & Ops Wing",wing:"East Wing South",description:"Analysis & knowledge workstations overlooking the south lawn.",center:[11,0,5.5],bounds:{minX:7,maxX:15.5,minZ:1,maxZ:11.5},accentColor:"#a78bfa",decorSlots:["pod-desk-3","pod-desk-4","plant-corner"]},{id:"break-room",name:"Break Room & Lounge",wing:"West Wing South",description:"Warm wood cafe counter, espresso bar, sofa lounge, and Phase 4 hangout spot.",center:[-10.5,0,6.2],bounds:{minX:-15.5,maxX:-7,minZ:1.5,maxZ:11.5},accentColor:"#fb7185",decorSlots:["espresso-counter","cafe-table","lounge-sofa","coffee-table"]}],Dc={spawn:Jw,rooms:$w},lm=Dc.rooms;function Dx(o){return lm.find(e=>e.id===o)}function $d(o,e){return lm.find(i=>o>=i.bounds.minX&&o<=i.bounds.maxX&&e>=i.bounds.minZ&&e<=i.bounds.maxZ)}function Nx(o,e,i,s){for(let l=0;l<s.length;l++){const c=s[l];if(o+i>c.minX&&o-i<c.maxX&&e+i>c.minZ&&e-i<c.maxZ)return!0}return!1}const My=le.forwardRef(({cameraMode:o,liteMode:e,seasonSetting:i,botStates:s,actionLogs:l,moveStick:c,lookStick:h,onRoomChange:d,onInteract:p,onJumpComplete:v,onLookHoldChange:m},g)=>{const x=le.useRef(null),S=le.useRef(o);S.current=o;const E=le.useRef(s);E.current=s;const R=le.useRef(l);R.current=l;const M=le.useRef(c);M.current=c;const y=le.useRef(h);y.current=h;const L=le.useRef(i);L.current=i;const U=le.useRef({x:Dc.spawn.position[0],z:Dc.spawn.position[2],yaw:Dc.spawn.yaw,pitch:-.05}),C=le.useRef(null),H=le.useRef(null),I=le.useRef(null),z=le.useRef(null);return le.useImperativeHandle(g,()=>({jumpToRoom:O=>{const w=Dx(O);w&&(U.current.x=w.center[0],U.current.z=w.center[2],d(w),v==null||v())}})),le.useEffect(()=>{const O=C.current,w=H.current,b=I.current,F=z.current;if(!O||!w||!b||!F)return;const et=Vp(i),V=kp(new Date,et);O.applySeason(et),w.background=new Se(V.skyBottomColor),w.fog=new Oc(V.skyBottomColor,.011),b.position.set(V.sunPosition[0],V.sunPosition[1],V.sunPosition[2]),b.color.set(V.sunColor),b.intensity=V.sunIntensity,F.color.set(et.ambientTint),F.intensity=V.ambientIntensity,O.interiorPointLights.forEach(ut=>{ut.intensity=.65*V.interiorLampBoost})},[i]),le.useEffect(()=>{var O;(O=C.current)==null||O.updateMonitorWall(s,l)},[s,l]),le.useEffect(()=>{var A;const O=x.current;if(!O)return;const w=new RE;H.current=w;const b=Vp(L.current),F=kp(new Date,b);w.background=new Se(F.skyBottomColor),w.fog=new Oc(F.skyBottomColor,.011);const et=new hi(62,O.clientWidth/Math.max(O.clientHeight,1),.1,140),V=new Fw({antialias:!e,powerPreference:e?"low-power":"high-performance"});V.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:2)),V.setSize(O.clientWidth,O.clientHeight),V.shadowMap.enabled=!e,V.shadowMap.type=Bx,V.toneMapping=Hx,V.toneMappingExposure=1.05,O.innerHTML="",O.appendChild(V.domElement);const ut=new $E(b.ambientTint,F.ambientIntensity);w.add(ut),z.current=ut;const ct=new jE("#ffffff","#334155",.45);w.add(ct);const X=new JE(F.sunColor,F.sunIntensity);if(X.position.set(F.sunPosition[0],F.sunPosition[1],F.sunPosition[2]),X.castShadow=!e,!e){X.shadow.mapSize.set(1024,1024),X.shadow.camera.near=2,X.shadow.camera.far=70;const Y=24;X.shadow.camera.left=-Y,X.shadow.camera.right=Y,X.shadow.camera.top=Y,X.shadow.camera.bottom=-Y,X.shadow.bias=-8e-4}w.add(X),I.current=X;const it=Zw(e,b);C.current=it,w.add(it.root),it.updateMonitorWall(E.current,R.current),it.interiorPointLights.forEach(Y=>{Y.intensity=.65*F.interiorLampBoost});const Z=new Set;let Mt=!1,St=!1,Ft=0,Jt=0,ve=0,N=0,Q=0,_t=0;const dt=Y=>{document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)||Z.add(Y.code)},Rt=Y=>Z.delete(Y.code),Ct=new nT,pt=new qt,yt=(Y,mt)=>{const xt=V.domElement.getBoundingClientRect();pt.x=(Y-xt.left)/xt.width*2-1,pt.y=-((mt-xt.top)/xt.height)*2+1,Ct.setFromCamera(pt,et);const st=Ct.intersectObjects(it.interactableMeshes,!0);if(st.length>0){let Ot=st[0].object;for(;Ot&&!Ot.userData.interactable;)Ot=Ot.parent;if(Ot&&Ot.userData.interactable){p(Ot.userData.interactable);return}}if(S.current==="overview"){const Ot=new fs(new W(0,1,0),0),Dt=new W;if(Ct.ray.intersectPlane(Ot,Dt)){const Nt=$d(Dt.x,Dt.z);Nt&&(U.current.x=Nt.center[0],U.current.z=Nt.center[2],d(Nt),v==null||v())}}},Et=Y=>{const mt=performance.now(),xt=Math.hypot(Y.clientX-Q,Y.clientY-_t),st=mt-N<=320&&xt<=34;Mt=!0,Ft=Y.clientX,Jt=Y.clientY,ve=0,st&&S.current!=="overview"?(St=!0,m==null||m(!0)):(St=!1,m==null||m(!1)),N=mt,Q=Y.clientX,_t=Y.clientY},ae=Y=>{if(!Mt||S.current==="overview")return;const mt=Y.clientX-Ft,xt=Y.clientY-Jt;Ft=Y.clientX,Jt=Y.clientY,ve+=Math.hypot(mt,xt);const st=St?.0058:.0042;U.current.yaw-=mt*st,U.current.pitch=Math.max(-.65,Math.min(.55,U.current.pitch-xt*(st*.78)))},G=Y=>{if(!Mt)return;const mt=St;Mt=!1,St=!1,m==null||m(!1),!mt&&ve<8&&yt(Y.clientX,Y.clientY)},Ue=()=>{if(!O)return;const Y=O.clientWidth,mt=Math.max(O.clientHeight,1);et.aspect=Y/mt,et.updateProjectionMatrix(),V.setSize(Y,mt)};window.addEventListener("keydown",dt),window.addEventListener("keyup",Rt),window.addEventListener("resize",Ue),V.domElement.addEventListener("pointerdown",Et),window.addEventListener("pointermove",ae),window.addEventListener("pointerup",G);let $t=(A=$d(U.current.x,U.current.z))==null?void 0:A.id;d(Dx($t||"lobby"));let Wt=0;const wt=new eT,ue=new W,jt=new W,P=()=>{Wt=requestAnimationFrame(P);const Y=Math.min(wt.getDelta(),.05),mt=wt.elapsedTime,xt=S.current,st=U.current;if(xt!=="overview"){const Ot=y.current;(Math.abs(Ot.x)>.05||Math.abs(Ot.y)>.05)&&(st.yaw-=Ot.x*2.1*Y,st.pitch=Math.max(-.65,Math.min(.55,st.pitch-Ot.y*1.4*Y)));let Dt=0,Nt=0;(Z.has("KeyW")||Z.has("ArrowUp"))&&(Dt+=1),(Z.has("KeyS")||Z.has("ArrowDown"))&&(Dt-=1),(Z.has("KeyD")||Z.has("ArrowRight"))&&(Nt+=1),(Z.has("KeyA")||Z.has("ArrowLeft"))&&(Nt-=1);const he=M.current;(Math.abs(he.x)>.05||Math.abs(he.y)>.05)&&(Nt+=he.x,Dt-=he.y);const bt=Math.hypot(Dt,Nt);if(bt>.01){const kt=Dt/Math.max(1,bt),te=Nt/Math.max(1,bt),ne=5.4,Vt=Math.sin(st.yaw),me=Math.cos(st.yaw),ce=(-Vt*kt+me*te)*ne*Y,ze=(-me*kt-Vt*te)*ne*Y,q=Math.max(-24,Math.min(34,st.x+ce)),It=Math.max(-20,Math.min(22,st.z+ze));Nx(q,st.z,.42,it.colliders)||(st.x=q),Nx(st.x,It,.42,it.colliders)||(st.z=It);const ft=$d(st.x,st.z);(ft==null?void 0:ft.id)!==$t&&($t=ft==null?void 0:ft.id,d(ft))}}if(it.dadBotGroup.visible=xt!=="first-person",it.dadBotGroup.position.set(st.x,0,st.z),it.dadBotGroup.rotation.y=st.yaw,it.roofGroup.visible=xt!=="overview",it.updateBots(E.current,mt),xt==="first-person"){et.position.set(st.x,1.62,st.z);const Ot=4;jt.set(st.x-Math.sin(st.yaw)*Math.cos(st.pitch)*Ot,1.62+Math.sin(st.pitch)*Ot,st.z-Math.cos(st.yaw)*Math.cos(st.pitch)*Ot),et.lookAt(jt)}else xt==="third-person"?(ue.set(st.x+Math.sin(st.yaw)*3.6,2.35-st.pitch*1.4,st.z+Math.cos(st.yaw)*3.6),et.position.lerp(ue,.18),et.lookAt(st.x,1.3,st.z)):(ue.set(4,33,27),et.position.lerp(ue,.1),et.lookAt(4,0,-1));V.render(w,et)};return P(),()=>{cancelAnimationFrame(Wt),m==null||m(!1),window.removeEventListener("keydown",dt),window.removeEventListener("keyup",Rt),window.removeEventListener("resize",Ue),V.domElement.removeEventListener("pointerdown",Et),window.removeEventListener("pointermove",ae),window.removeEventListener("pointerup",G),it.dispose(),V.dispose()}},[e,p,v,d]),ht.jsx("div",{ref:x,className:"fixed inset-0 h-full w-full cursor-grab active:cursor-grabbing","aria-label":"Bot Office v2 3D Virtual Headquarters"})});My.displayName="OfficeCanvas";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tR=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ey=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var eR={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nR=le.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...d},p)=>le.createElement("svg",{ref:p,...eR,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Ey("lucide",l),...d},[...h.map(([v,m])=>le.createElement(v,m)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=(o,e)=>{const i=le.forwardRef(({className:s,...l},c)=>le.createElement(nR,{ref:c,iconNode:e,className:Ey(`lucide-${tR(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=Vn("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iR=Vn("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aR=Vn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sR=Vn("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rR=Vn("Coffee",[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oR=Vn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lR=Vn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uR=Vn("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cR=Vn("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fR=Vn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hR=Vn("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dR=Vn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pR=Vn("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mR=Vn("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=Vn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gR=Vn("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),vR="AetherWorks HQ",_R={sessionLabel:"Local Demo Workspace"},Lx={companyName:vR,auth:_R},xR=({cameraMode:o,onCameraModeChange:e,currentRoom:i,liteMode:s,onToggleLiteMode:l,seasonSetting:c,onSeasonChange:h,onJumpToRoom:d,selectedInteractable:p,onCloseInteractable:v,botStates:m,actionLogs:g,lookHoldActive:x,onBotAction:S})=>{const[E,R]=le.useState(!1),[M,y]=le.useState(!1),[L,U]=le.useState(!1),[C,H]=le.useState(""),I=Tl.roster,z=m.filter(V=>V.status==="active").length,O=Vp(c),w=kp(new Date,O),b=(p==null?void 0:p.kind)==="bot-station"?Tl.roster.find(V=>V.id===p.id):void 0,F=b?m.find(V=>V.id===b.id):void 0,et=()=>{e(o==="first-person"?"third-person":"first-person")};return ht.jsxs(ht.Fragment,{children:[ht.jsxs("header",{className:"pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col gap-2 px-3 pt-[calc(10px+env(safe-area-inset-top))] sm:px-5",children:[ht.jsxs("div",{className:"flex items-start justify-between gap-2",children:[ht.jsxs("div",{className:"pointer-events-auto flex max-w-[62vw] flex-col gap-1 rounded-2xl border border-white/15 bg-slate-900/70 px-3.5 py-2.5 text-slate-100 shadow-xl backdrop-blur-md sm:max-w-sm",children:[ht.jsxs("div",{className:"flex items-center gap-2",children:[ht.jsx(iR,{className:"h-4 w-4 shrink-0 text-sky-400"}),ht.jsx("span",{className:"truncate text-sm font-bold tracking-tight",children:Lx.companyName}),ht.jsx("span",{className:"hidden rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-300 sm:inline-block",children:Lx.auth.sessionLabel})]}),!E&&ht.jsxs("div",{className:"flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300",children:[ht.jsxs("span",{className:"inline-flex items-center gap-1 font-medium text-white",children:[ht.jsx(cR,{className:"h-3.5 w-3.5 text-emerald-400"}),i?i.name:"Courtyard"]}),ht.jsxs("span",{className:"inline-flex items-center gap-1 text-slate-300/90",children:[ht.jsx(pR,{className:"h-3.5 w-3.5 text-amber-300"}),w.phaseLabel," · ",O.label]})]})]}),ht.jsxs("div",{className:"pointer-events-auto flex flex-wrap items-center justify-end gap-1.5",children:[ht.jsx("button",{type:"button",onClick:et,className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",title:"Toggle First-Person / Third-Person",children:o==="first-person"?ht.jsxs(ht.Fragment,{children:[ht.jsx(lR,{className:"h-4 w-4 text-sky-400"}),ht.jsx("span",{className:"hidden sm:inline",children:"1st Person"})]}):ht.jsxs(ht.Fragment,{children:[ht.jsx(mR,{className:"h-4 w-4 text-amber-400"}),ht.jsx("span",{className:"hidden sm:inline",children:"3rd Person"})]})}),ht.jsxs("button",{type:"button",onClick:()=>e(o==="overview"?"third-person":"overview"),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${o==="overview"?"border-sky-400/60 bg-sky-500/85 text-white":"border-white/15 bg-slate-900/75 text-white hover:bg-slate-800/90"}`,title:"Command Overview Mode",children:[ht.jsx(uR,{className:"h-4 w-4"}),ht.jsx("span",{className:"hidden sm:inline",children:"Overview"})]}),ht.jsxs("button",{type:"button",onClick:()=>U(V=>!V),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${L?"border-emerald-400/60 bg-emerald-600/85 text-white":"border-white/15 bg-slate-900/75 text-emerald-200 hover:bg-slate-800/90"}`,title:"Open Live Ops Roster & Activity Feed",children:[ht.jsx(Ux,{className:"h-4 w-4 text-emerald-400"}),ht.jsxs("span",{children:[z,"/",I.length]})]}),ht.jsxs("button",{type:"button",onClick:()=>d("break-room"),className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-400/30 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-rose-200 shadow-lg backdrop-blur-md transition hover:bg-rose-950/60 active:scale-95",title:"Quick-jump to Break Room",children:[ht.jsx(rR,{className:"h-4 w-4 text-rose-400"}),ht.jsx("span",{className:"hidden md:inline",children:"Break Room"})]}),ht.jsxs("button",{type:"button",onClick:l,className:`inline-flex min-h-[42px] items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${s?"border-emerald-400/50 bg-emerald-600/80 text-white":"border-white/15 bg-slate-900/75 text-slate-200 hover:bg-slate-800/90"}`,title:"Toggle Lite Mode for smoother mobile performance",children:[ht.jsx(gR,{className:"h-4 w-4"}),ht.jsx("span",{className:"hidden lg:inline",children:s?"Lite On":"Lite"})]}),ht.jsx("button",{type:"button",onClick:()=>y(!0),"aria-label":"Open Settings",className:"inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-100 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",children:ht.jsx(hR,{className:"h-4 w-4"})}),ht.jsx("button",{type:"button",onClick:()=>R(V=>!V),"aria-label":E?"Expand HUD":"Collapse HUD",className:"inline-flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-300 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90",children:E?ht.jsx(aR,{className:"h-4 w-4"}):ht.jsx(sR,{className:"h-4 w-4"})})]})]}),!E&&(o==="overview"||!0)&&ht.jsx("div",{className:`pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-1 ${o==="overview"?"flex":"hidden sm:flex"}`,children:lm.map(V=>{const ut=(i==null?void 0:i.id)===V.id;return ht.jsx("button",{type:"button",onClick:()=>d(V.id),className:`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition active:scale-95 ${ut?"border-sky-400/70 bg-sky-500/80 text-white shadow":"border-white/15 bg-slate-900/60 text-slate-200 hover:bg-slate-800/80"}`,children:V.name},V.id)})})]}),x&&ht.jsx("div",{className:"pointer-events-none fixed left-1/2 top-24 z-30 -translate-x-1/2 rounded-full border border-sky-400/50 bg-sky-600/85 px-4 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md",children:"Look-Around Active • Drag to steer"}),!E&&ht.jsxs("div",{className:"pointer-events-none fixed bottom-4 left-4 z-20 hidden rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 text-xs text-slate-300 backdrop-blur-md md:block",children:[ht.jsx("span",{className:"font-semibold text-white",children:"Walk:"})," WASD / Arrows ·"," ",ht.jsx("span",{className:"font-semibold text-white",children:"Look:"})," Drag or Double-tap & hold ·"," ",ht.jsx("span",{className:"font-semibold text-white",children:"Inspect:"})," Click bot / monitor"]}),p&&ht.jsxs("div",{className:"pointer-events-auto fixed inset-x-3 bottom-[calc(18px+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-2xl border border-white/20 bg-slate-900/85 p-4 text-slate-100 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96",children:[ht.jsxs("div",{className:"flex items-start justify-between gap-3",children:[ht.jsxs("div",{children:[ht.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-sky-400",children:p.kind.replace("-"," ")}),ht.jsx("h3",{className:"text-base font-bold text-white",children:p.label}),ht.jsx("p",{className:"text-xs text-slate-300",children:p.subtitle})]}),ht.jsx("button",{type:"button",onClick:v,"aria-label":"Close inspector",className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white",children:ht.jsx(tp,{className:"h-4 w-4"})})]}),b&&F&&ht.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[ht.jsxs("div",{className:"flex items-center justify-between text-xs",children:[ht.jsx("span",{className:"text-slate-300",children:"Live Status (Local Mock)"}),ht.jsx("span",{className:`rounded-full px-2.5 py-0.5 font-semibold capitalize ${F.status==="active"?"bg-emerald-500/20 text-emerald-300":F.status==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-200"}`,children:F.status})]}),ht.jsx("p",{className:"rounded-lg bg-slate-950/60 px-3 py-2 text-xs text-slate-200",children:F.currentTask}),ht.jsxs("div",{className:"flex gap-2",children:[ht.jsx("button",{type:"button",onClick:()=>S(b.id,"ping"),className:"flex-1 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-500",children:"Ping Bot"}),ht.jsx("button",{type:"button",onClick:()=>S(b.id,F.status==="paused"?"resume":"pause"),className:"flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20",children:F.status==="paused"?"Resume":"Pause"})]}),ht.jsxs("form",{className:"flex gap-2",onSubmit:V=>{V.preventDefault();const ut=C.trim();ut&&(S(b.id,"assign-task",ut),H(""))},children:[ht.jsx("input",{type:"text",value:C,onChange:V=>H(V.target.value),placeholder:"Assign new task...",className:"min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-950/80 px-2.5 py-2 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none sm:text-xs"}),ht.jsxs("button",{type:"submit",className:"inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500",children:[ht.jsx(fR,{className:"h-3.5 w-3.5"}),"Assign"]})]})]}),p.kind==="monitor-wall"&&ht.jsxs("div",{className:"mt-3 space-y-2 border-t border-white/10 pt-3",children:[ht.jsxs("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-400",children:["Recent Operations Feed (",g.length,")"]}),g.length===0?ht.jsx("p",{className:"text-xs text-slate-400",children:"No dispatches yet — tap any bot or open Ops Feed."}):ht.jsx("div",{className:"max-h-36 space-y-1.5 overflow-y-auto pr-1",children:g.slice(0,6).map(V=>{const ut=I.find(ct=>ct.id===V.botId);return ht.jsxs("div",{className:"rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-xs",children:[ht.jsx("span",{className:"font-semibold text-sky-300",children:(ut==null?void 0:ut.name)||V.botId})," ",ht.jsxs("span",{className:"text-slate-300",children:["→ ",V.action]}),V.note&&ht.jsx("p",{className:"truncate text-[11px] text-slate-400",children:V.note})]},V.id)})})]})]}),L&&ht.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center",onClick:()=>U(!1),children:ht.jsxs("div",{className:"w-full max-w-lg rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:V=>V.stopPropagation(),children:[ht.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[ht.jsxs("div",{className:"flex items-center gap-2",children:[ht.jsx(Ux,{className:"h-5 w-5 text-emerald-400"}),ht.jsx("h2",{className:"text-base font-bold",children:"Live Operations Roster"})]}),ht.jsx("button",{type:"button",onClick:()=>U(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close Ops Roster",children:ht.jsx(tp,{className:"h-5 w-5"})})]}),ht.jsx("div",{className:"mt-3 max-h-[62vh] space-y-2.5 overflow-y-auto pr-1",children:I.map(V=>{const ut=m.find(it=>it.id===V.id),ct=(ut==null?void 0:ut.status)??V.defaultStatus,X=(ut==null?void 0:ut.currentTask)??V.currentTask;return ht.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-800/60 p-3",children:[ht.jsxs("div",{className:"flex items-center justify-between gap-2",children:[ht.jsxs("div",{children:[ht.jsx("p",{className:"text-sm font-bold text-white",children:V.name}),ht.jsxs("p",{className:"text-xs text-slate-400",children:[V.role," · ",V.department]})]}),ht.jsx("span",{className:`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${ct==="active"?"bg-emerald-500/20 text-emerald-300":ct==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-300"}`,children:ct})]}),ht.jsx("p",{className:"mt-1.5 text-xs text-slate-200",children:X}),ht.jsxs("div",{className:"mt-2.5 flex gap-2",children:[ht.jsx("button",{type:"button",onClick:()=>{d(V.roomId),U(!1)},className:"rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20",children:"Go to Desk"}),ht.jsx("button",{type:"button",onClick:()=>S(V.id,"ping"),className:"rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-500",children:"Ping"}),ht.jsx("button",{type:"button",onClick:()=>S(V.id,ct==="paused"?"resume":"pause"),className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15",children:ct==="paused"?"Resume":"Pause"})]})]},V.id)})})]})}),M&&ht.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center",onClick:()=>y(!1),children:ht.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:V=>V.stopPropagation(),children:[ht.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[ht.jsxs("div",{className:"flex items-center gap-2",children:[ht.jsx(dR,{className:"h-5 w-5 text-sky-400"}),ht.jsx("h2",{className:"text-base font-bold",children:"HQ Settings & Theme"})]}),ht.jsx("button",{type:"button",onClick:()=>y(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close settings",children:ht.jsx(tp,{className:"h-5 w-5"})})]}),ht.jsxs("div",{className:"mt-4 space-y-4",children:[ht.jsxs("div",{children:[ht.jsx("label",{className:"mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400",children:"Seasonal Theme Override"}),ht.jsxs("select",{value:c,onChange:V=>h(V.target.value),className:"w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2.5 text-base text-white outline-none focus:border-sky-400",children:[ht.jsx("option",{value:"auto",children:"Auto (Calendar Season)"}),ht.jsx("option",{value:"spring",children:"Spring Blossom"}),ht.jsx("option",{value:"summer",children:"Summer Sun"}),ht.jsx("option",{value:"fall",children:"Autumn Maple"}),ht.jsx("option",{value:"winter",children:"Winter / Holiday"})]})]}),ht.jsxs("div",{className:"flex items-center justify-between rounded-xl border border-white/10 bg-slate-800/60 px-3.5 py-3",children:[ht.jsxs("div",{children:[ht.jsx("p",{className:"text-sm font-semibold text-white",children:"Lite Mode (Mobile Boost)"}),ht.jsx("p",{className:"text-xs text-slate-400",children:"Reduces shadow & reflection cost for smooth frame rates."})]}),ht.jsx("button",{type:"button",onClick:l,className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${s?"bg-emerald-500 text-slate-950":"bg-slate-700 text-slate-200 hover:bg-slate-600"}`,children:s?"ON":"OFF"})]}),ht.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-300",children:[ht.jsxs("div",{className:"mb-1 flex items-center gap-1.5 font-semibold text-white",children:[ht.jsx(oR,{className:"h-3.5 w-3.5 text-sky-400"}),"Phase 1 Architecture Status"]}),ht.jsxs("p",{children:["Adapter: ",ht.jsx("span",{className:"text-emerald-400",children:"Local Mock Mode"})," · Schemas: ",ht.jsx("code",{className:"text-sky-300",children:"src/config/*.json"})]})]})]})]})})]})},Ox=({label:o,side:e,onChange:i})=>{const s=le.useRef(null),l=le.useRef(null),[c,h]=le.useState({x:0,y:0}),d=34,p=(m,g)=>{const x=s.current;if(!x)return;const S=x.getBoundingClientRect(),E=S.left+S.width/2,R=S.top+S.height/2,M=m-E,y=g-R,L=Math.hypot(M,y),U=Math.min(L,d),C=Math.atan2(y,M),H=Math.cos(C)*U,I=Math.sin(C)*U;h({x:H,y:I}),i({x:H/d,y:I/d})},v=()=>{l.current=null,h({x:0,y:0}),i({x:0,y:0})};return ht.jsxs("div",{ref:s,role:"application","aria-label":o,onPointerDown:m=>{m.stopPropagation(),l.current=m.pointerId,m.currentTarget.setPointerCapture(m.pointerId),p(m.clientX,m.clientY)},onPointerMove:m=>{l.current===m.pointerId&&(m.stopPropagation(),p(m.clientX,m.clientY))},onPointerUp:m=>{l.current===m.pointerId&&v()},onPointerCancel:m=>{l.current===m.pointerId&&v()},className:`pointer-events-auto relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-white/25 bg-slate-900/45 backdrop-blur-md shadow-lg ${e==="left"?"ml-2":"mr-2"}`,children:[ht.jsx("div",{className:"h-10 w-10 rounded-full border border-white/40 bg-white/30 shadow-md transition-transform duration-75",style:{transform:`translate(${c.x}px, ${c.y}px)`}}),ht.jsx("span",{className:"pointer-events-none absolute -top-5 text-[10px] font-semibold uppercase tracking-wider text-slate-200/80",children:o})]})},yR=({visible:o,onMoveChange:e,onLookChange:i})=>o?ht.jsxs("div",{className:"pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-3 pb-[calc(16px+env(safe-area-inset-bottom))] md:hidden",children:[ht.jsx(Ox,{label:"Move",side:"left",onChange:e}),ht.jsx(Ox,{label:"Look",side:"right",onChange:i})]}):null,Px="bot_office_v2_statuses";class SR{constructor(){$u(this,"mode","local-mock");$u(this,"listeners",new Set)}loadStates(){try{const i=localStorage.getItem(Px);if(i){const s=JSON.parse(i);if(Array.isArray(s)&&s.length>0)return s}}catch{}const e=Tl.roster.map(i=>({id:i.id,status:i.defaultStatus,currentTask:i.currentTask,updatedAt:new Date().toISOString()}));return this.saveStates(e),e}saveStates(e){try{localStorage.setItem(Px,JSON.stringify(e))}catch{}}async getAllBotStatuses(){return this.loadStates()}async updateBotStatus(e,i,s){const l=this.loadStates(),c=new Date().toISOString(),h=l.findIndex(p=>p.id===e),d={id:e,status:i,currentTask:s??(h>=0?l[h].currentTask:"Ready"),updatedAt:c};return h>=0?l[h]=d:l.push(d),this.saveStates(l),this.listeners.forEach(p=>p(l)),d}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}const zx="bot_office_v2_action_logs";class MR{constructor(){$u(this,"mode","local-mock")}readLogs(){try{const e=localStorage.getItem(zx);if(!e)return[];const i=JSON.parse(e);return Array.isArray(i)?i:[]}catch{return[]}}async dispatchAction(e,i,s){const l={id:`act-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,botId:e,action:i,note:s,timestamp:new Date().toISOString()},c=[l,...this.readLogs()].slice(0,50);try{localStorage.setItem(zx,JSON.stringify(c))}catch{}return l}async getRecentLogs(){return this.readLogs()}}const Ma={status:new SR,actions:new MR};function ER(){const o=le.useRef(null),[e,i]=le.useState("third-person"),[s,l]=le.useState(()=>typeof window<"u"?window.innerWidth<768:!1),[c,h]=le.useState("auto"),[d,p]=le.useState(void 0),[v,m]=le.useState(null),[g,x]=le.useState([]),[S,E]=le.useState([]),[R,M]=le.useState(!1),[y,L]=le.useState({x:0,y:0}),[U,C]=le.useState({x:0,y:0});le.useEffect(()=>{let O=!0;Ma.status.getAllBotStatuses().then(b=>{O&&x(b)}),Ma.actions.getRecentLogs().then(b=>{O&&E(b)});const w=Ma.status.subscribe(b=>{O&&x(b)});return()=>{O=!1,w()}},[]);const H=le.useCallback(O=>{var w;(w=o.current)==null||w.jumpToRoom(O),i(b=>b==="overview"?"third-person":b)},[]),I=le.useCallback(()=>{i(O=>O==="overview"?"third-person":O)},[]),z=le.useCallback(async(O,w,b)=>{await Ma.actions.dispatchAction(O,w,b),w==="pause"?await Ma.status.updateBotStatus(O,"paused","Paused from HQ inspector"):w==="resume"?await Ma.status.updateBotStatus(O,"active","Resumed operations"):w==="assign-task"&&b?await Ma.status.updateBotStatus(O,"active",b):await Ma.status.updateBotStatus(O,"active","Ping acknowledged — standing by");const F=await Ma.actions.getRecentLogs();E(F)},[]);return ht.jsxs("div",{className:"relative h-dvh w-screen overflow-hidden bg-slate-950",children:[ht.jsx(My,{ref:o,cameraMode:e,liteMode:s,seasonSetting:c,botStates:g,actionLogs:S,moveStick:y,lookStick:U,onRoomChange:p,onInteract:m,onJumpComplete:I,onLookHoldChange:M}),ht.jsx(xR,{cameraMode:e,onCameraModeChange:i,currentRoom:d,liteMode:s,onToggleLiteMode:()=>l(O=>!O),seasonSetting:c,onSeasonChange:h,onJumpToRoom:H,selectedInteractable:v,onCloseInteractable:()=>m(null),botStates:g,actionLogs:S,lookHoldActive:R,onBotAction:z}),ht.jsx(yR,{visible:e!=="overview"&&!v,onMoveChange:L,onLookChange:C})]})}mM.createRoot(document.getElementById("root")).render(ht.jsx(le.StrictMode,{children:ht.jsx(ER,{})}));
