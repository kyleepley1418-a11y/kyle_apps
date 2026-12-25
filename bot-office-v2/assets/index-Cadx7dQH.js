var a1=Object.defineProperty;var s1=(o,e,i)=>e in o?a1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var Ku=(o,e,i)=>s1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var cd={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d_;function r1(){if(d_)return ul;d_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var p_;function o1(){return p_||(p_=1,cd.exports=r1()),cd.exports}var dt=o1(),fd={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function l1(){if(m_)return re;m_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),S=Symbol.iterator;function E(C){return C===null||typeof C!="object"?null:(C=S&&C[S]||C["@@iterator"],typeof C=="function"?C:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function U(C,X,pt){this.props=C,this.context=X,this.refs=y,this.updater=pt||R}U.prototype.isReactComponent={},U.prototype.setState=function(C,X){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,X,"setState")},U.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function L(){}L.prototype=U.prototype;function D(C,X,pt){this.props=C,this.context=X,this.refs=y,this.updater=pt||R}var G=D.prototype=new L;G.constructor=D,M(G,U.prototype),G.isPureReactComponent=!0;var I=Array.isArray;function z(){}var O={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function b(C,X,pt){var ct=pt.ref;return{$$typeof:o,type:C,key:X,ref:ct!==void 0?ct:null,props:pt}}function F(C,X){return b(C.type,X,C.props)}function et(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function H(C){var X={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(pt){return X[pt]})}var lt=/\/+/g;function ft(C,X){return typeof C=="object"&&C!==null&&C.key!=null?H(""+C.key):X.toString(36)}function q(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(z,z):(C.status="pending",C.then(function(X){C.status==="pending"&&(C.status="fulfilled",C.value=X)},function(X){C.status==="pending"&&(C.status="rejected",C.reason=X)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function it(C,X,pt,ct,Tt){var wt=typeof C;(wt==="undefined"||wt==="boolean")&&(C=null);var Ot=!1;if(C===null)Ot=!0;else switch(wt){case"bigint":case"string":case"number":Ot=!0;break;case"object":switch(C.$$typeof){case o:case e:Ot=!0;break;case v:return Ot=C._init,it(Ot(C._payload),X,pt,ct,Tt)}}if(Ot)return Tt=Tt(C),Ot=ct===""?"."+ft(C,0):ct,I(Tt)?(pt="",Ot!=null&&(pt=Ot.replace(lt,"$&/")+"/"),it(Tt,X,pt,"",function(Re){return Re})):Tt!=null&&(et(Tt)&&(Tt=F(Tt,pt+(Tt.key==null||C&&C.key===Tt.key?"":(""+Tt.key).replace(lt,"$&/")+"/")+Ot)),X.push(Tt)),1;Ot=0;var At=ct===""?".":ct+":";if(I(C))for(var Dt=0;Dt<C.length;Dt++)ct=C[Dt],wt=At+ft(ct,Dt),Ot+=it(ct,X,pt,wt,Tt);else if(Dt=E(C),typeof Dt=="function")for(C=Dt.call(C),Dt=0;!(ct=C.next()).done;)ct=ct.value,wt=At+ft(ct,Dt++),Ot+=it(ct,X,pt,wt,Tt);else if(wt==="object"){if(typeof C.then=="function")return it(q(C),X,pt,ct,Tt);throw X=String(C),Error("Objects are not valid as a React child (found: "+(X==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":X)+"). If you meant to render a collection of children, use an array instead.")}return Ot}function Z(C,X,pt){if(C==null)return C;var ct=[],Tt=0;return it(C,ct,"","",function(wt){return X.call(pt,wt,Tt++)}),ct}function yt(C){if(C._status===-1){var X=C._result,pt=X();pt.then(function(ct){(C._status===0||C._status===-1)&&(C._status=1,C._result=ct,pt.status===void 0&&(pt.status="fulfilled",pt.value=ct))},function(ct){(C._status===0||C._status===-1)&&(C._status=2,C._result=ct,pt.status===void 0&&(pt.status="rejected",pt.reason=ct))}),C._status===-1&&(C._status=0,C._result=pt)}if(C._status===1)return C._result.default;throw C._result}var St=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var X=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(X))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function Ht(C){var X=O.T,pt={};pt.types=X!==null?X.types:null,O.T=pt;try{var ct=C(),Tt=O.S;Tt!==null&&Tt(pt,ct),typeof ct=="object"&&ct!==null&&typeof ct.then=="function"&&ct.then(z,St)}catch(wt){St(wt)}finally{X!==null&&pt.types!==null&&(X.types=pt.types),O.T=X}}function $t(C){var X=O.T;if(X!==null){var pt=X.types;pt===null?X.types=[C]:pt.indexOf(C)===-1&&pt.push(C)}else Ht($t.bind(null,C))}var bt={map:Z,forEach:function(C,X,pt){Z(C,function(){X.apply(this,arguments)},pt)},count:function(C){var X=0;return Z(C,function(){X++}),X},toArray:function(C){return Z(C,function(X){return X})||[]},only:function(C){if(!et(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return re.Activity=g,re.Children=bt,re.Component=U,re.Fragment=i,re.Profiler=l,re.PureComponent=D,re.StrictMode=s,re.Suspense=p,re.ViewTransition=x,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,re.__COMPILER_RUNTIME={__proto__:null,c:function(C){return O.H.useMemoCache(C)}},re.addTransitionType=$t,re.cache=function(C){return function(){return C.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(C,X,pt){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var ct=M({},C.props),Tt=C.key;if(X!=null)for(wt in X.key!==void 0&&(Tt=""+X.key),X)!w.call(X,wt)||wt==="key"||wt==="__self"||wt==="__source"||wt==="ref"&&X.ref===void 0||(ct[wt]=X[wt]);var wt=arguments.length-2;if(wt===1)ct.children=pt;else if(1<wt){for(var Ot=Array(wt),At=0;At<wt;At++)Ot[At]=arguments[At+2];ct.children=Ot}return b(C.type,Tt,ct)},re.createContext=function(C){return C={$$typeof:h,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:c,_context:C},C},re.createElement=function(C,X,pt){var ct,Tt={},wt=null;if(X!=null)for(ct in X.key!==void 0&&(wt=""+X.key),X)w.call(X,ct)&&ct!=="key"&&ct!=="__self"&&ct!=="__source"&&(Tt[ct]=X[ct]);var Ot=arguments.length-2;if(Ot===1)Tt.children=pt;else if(1<Ot){for(var At=Array(Ot),Dt=0;Dt<Ot;Dt++)At[Dt]=arguments[Dt+2];Tt.children=At}if(C&&C.defaultProps)for(ct in Ot=C.defaultProps,Ot)Tt[ct]===void 0&&(Tt[ct]=Ot[ct]);return b(C,wt,Tt)},re.createRef=function(){return{current:null}},re.forwardRef=function(C){return{$$typeof:d,render:C}},re.isValidElement=et,re.lazy=function(C){return{$$typeof:v,_payload:{_status:-1,_result:C},_init:yt}},re.memo=function(C,X){return{$$typeof:m,type:C,compare:X===void 0?null:X}},re.startTransition=Ht,re.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},re.use=function(C){return O.H.use(C)},re.useActionState=function(C,X,pt){return O.H.useActionState(C,X,pt)},re.useCallback=function(C,X){return O.H.useCallback(C,X)},re.useContext=function(C){return O.H.useContext(C)},re.useDebugValue=function(){},re.useDeferredValue=function(C,X){return O.H.useDeferredValue(C,X)},re.useEffect=function(C,X){return O.H.useEffect(C,X)},re.useEffectEvent=function(C){return O.H.useEffectEvent(C)},re.useId=function(){return O.H.useId()},re.useImperativeHandle=function(C,X,pt){return O.H.useImperativeHandle(C,X,pt)},re.useInsertionEffect=function(C,X){return O.H.useInsertionEffect(C,X)},re.useLayoutEffect=function(C,X){return O.H.useLayoutEffect(C,X)},re.useMemo=function(C,X){return O.H.useMemo(C,X)},re.useOptimistic=function(C,X){return O.H.useOptimistic(C,X)},re.useReducer=function(C,X,pt){return O.H.useReducer(C,X,pt)},re.useRef=function(C){return O.H.useRef(C)},re.useState=function(C){return O.H.useState(C)},re.useSyncExternalStore=function(C,X,pt){return O.H.useSyncExternalStore(C,X,pt)},re.useTransition=function(){return O.H.useTransition()},re.version="19.3.1",re}var g_;function Vp(){return g_||(g_=1,fd.exports=l1()),fd.exports}var oe=Vp(),hd={exports:{}},cl={},dd={exports:{}},pd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function u1(){return v_||(v_=1,(function(o){function e(q,it){var Z=q.length;q.push(it);t:for(;0<Z;){var yt=Z-1>>>1,St=q[yt];if(0<l(St,it))q[yt]=it,q[Z]=St,Z=yt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var it=q[0],Z=q.pop();if(Z!==it){q[0]=Z;t:for(var yt=0,St=q.length,Ht=St>>>1;yt<Ht;){var $t=2*(yt+1)-1,bt=q[$t],C=$t+1,X=q[C];if(0>l(bt,Z))C<St&&0>l(X,bt)?(q[yt]=X,q[C]=Z,yt=C):(q[yt]=bt,q[$t]=Z,yt=$t);else if(C<St&&0>l(X,Z))q[yt]=X,q[C]=Z,yt=C;else break t}}return it}function l(q,it){var Z=q.sortIndex-it.sortIndex;return Z!==0?Z:q.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,x=3,S=!1,E=!1,R=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var it=i(m);it!==null;){if(it.callback===null)s(m);else if(it.startTime<=q)s(m),it.sortIndex=it.expirationTime,e(p,it);else break;it=i(m)}}function G(q){if(R=!1,D(q),!E)if(i(p)!==null)E=!0,I||(I=!0,et());else{var it=i(m);it!==null&&ft(G,it.startTime-q)}}var I=!1,z=-1,O=5,w=-1;function b(){return M?!0:!(o.unstable_now()-w<O)}function F(){if(M=!1,I){var q=o.unstable_now();w=q;var it=!0;try{t:{E=!1,R&&(R=!1,U(z),z=-1),S=!0;var Z=x;try{e:{for(D(q),g=i(p);g!==null&&!(g.expirationTime>q&&b());){var yt=g.callback;if(typeof yt=="function"){g.callback=null,x=g.priorityLevel;var St=yt(g.expirationTime<=q);if(q=o.unstable_now(),typeof St=="function"){g.callback=St,D(q),it=!0;break e}g===i(p)&&s(p),D(q)}else s(p);g=i(p)}if(g!==null)it=!0;else{var Ht=i(m);Ht!==null&&ft(G,Ht.startTime-q),it=!1}}break t}finally{g=null,x=Z,S=!1}it=void 0}}finally{it?et():I=!1}}}var et;if(typeof L=="function")et=function(){L(F)};else if(typeof MessageChannel<"u"){var H=new MessageChannel,lt=H.port2;H.port1.onmessage=F,et=function(){lt.postMessage(null)}}else et=function(){y(F,0)};function ft(q,it){z=y(function(){q(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):O=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(q){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var Z=x;x=it;try{return q()}finally{x=Z}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,it){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Z=x;x=q;try{return it()}finally{x=Z}},o.unstable_scheduleCallback=function(q,it,Z){var yt=o.unstable_now();switch(typeof Z=="object"&&Z!==null?(Z=Z.delay,Z=typeof Z=="number"&&0<Z?yt+Z:yt):Z=yt,q){case 1:var St=-1;break;case 2:St=250;break;case 5:St=1073741823;break;case 4:St=1e4;break;default:St=5e3}return St=Z+St,q={id:v++,callback:it,priorityLevel:q,startTime:Z,expirationTime:St,sortIndex:-1},Z>yt?(q.sortIndex=Z,e(m,q),i(p)===null&&q===i(m)&&(R?(U(z),z=-1):R=!0,ft(G,Z-yt))):(q.sortIndex=St,e(p,q),E||S||(E=!0,I||(I=!0,et()))),q},o.unstable_shouldYield=b,o.unstable_wrapCallback=function(q){var it=x;return function(){var Z=x;x=it;try{return q.apply(this,arguments)}finally{x=Z}}}})(pd)),pd}var __;function c1(){return __||(__=1,dd.exports=u1()),dd.exports}var md={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function f1(){if(x_)return On;x_=1;var o=Vp();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,x){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(v){return{$$typeof:c,_reason:v}},On.createPortal=function(v,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(v,g,null,x)},On.flushSync=function(v){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=x,s.d.f()}},On.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},On.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},On.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var x=g.as,S=m(x,g.crossOrigin),E=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:E,fetchPriority:R}):x==="script"&&s.d.X(v,{crossOrigin:S,integrity:E,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},On.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=m(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},On.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,S=m(x,g.crossOrigin);s.d.L(v,x,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},On.preloadModule=function(v,g){if(typeof v=="string")if(g){var x=m(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},On.requestFormReset=function(v){s.d.r(v)},On.unstable_batchedUpdates=function(v,g){return v(g)},On.useFormState=function(v,g,x){return p.H.useFormState(v,g,x)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var y_;function h1(){if(y_)return md.exports;y_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),md.exports=f1(),md.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function d1(){if(S_)return cl;S_=1;var o=c1(),e=Vp(),i=h1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,T=u.child;T;){if(T===a){_=!0,a=u,r=f;break}if(T===r){_=!0,r=u,a=f;break}T=T.sibling}if(!_){for(T=f.child;T;){if(T===a){_=!0,a=f,r=u;break}if(T===r){_=!0,r=f,a=u;break}T=T.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function E(t){var n=[null,null],a=x(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var y=null,U=null;function L(t,n,a){return t===a?!0:t===n?(y=t,!0):!1}function D(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(y=t),!0):!1}function G(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function I(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var z=Object.assign,O=Symbol.for("react.element"),w=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),et=Symbol.for("react.strict_mode"),H=Symbol.for("react.profiler"),lt=Symbol.for("react.consumer"),ft=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),yt=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),$t=Symbol.for("react.legacy_hidden"),bt=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),X=Symbol.for("react.recoverable"),pt=Symbol.iterator;function ct(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function wt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case H:return"Profiler";case et:return"StrictMode";case it:return"Suspense";case Z:return"SuspenseList";case Ht:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case ft:return t.displayName||"Context";case lt:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yt:return n=t.displayName||null,n!==null?n:wt(t.type)||"Memo";case St:n=t._payload,t=t._init;try{return wt(t(n))}catch{}}return null}var Ot=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Dt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Re={pending:!1,data:null,method:null,action:null},k=[],an=-1;function ae(t){return{current:t}}function Kt(t){0>an||(t.current=k[an],k[an]=null,an--)}function Nt(t,n){an++,k[an]=t.current,t.current=n}var de=ae(null),jt=ae(null),P=ae(null),A=ae(null);function j(t,n){switch(Nt(P,n),Nt(jt,t),Nt(de,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Mv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Mv(n),t=Ev(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(de),Nt(de,t)}function mt(){Kt(de),Kt(jt),Kt(P)}function _t(t){var n=t.memoizedState;n!==null&&(Ir._currentValue=n.memoizedState,Nt(A,t)),n=de.current;var a=Ev(n,t.type);n!==a&&(Nt(jt,t),Nt(de,a))}function st(t){jt.current===t&&(Kt(de),Kt(jt)),A.current===t&&(Kt(A),Ir._currentValue=Re)}var Pt,Rt;function Ct(t){if(Pt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Pt=n&&n[1]||"",Rt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Pt+t+Rt}var ce=!1;function Mt(t,n){if(!t||ce)return"";ce=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(zt){var Q=zt}Reflect.construct(t,[],vt)}else{try{vt.call()}catch(zt){Q=zt}vt=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),vt=!0,new t}finally{vt&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(zt){Q=zt}(vt=t())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(zt){if(zt&&Q&&typeof zt.stack=="string")return[zt.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],T=f[1];if(_&&T){var B=_.split(`
`),J=T.split(`
`);for(u=r=0;r<B.length&&!B[r].includes("DetermineComponentFrameRoot");)r++;for(;u<J.length&&!J[u].includes("DetermineComponentFrameRoot");)u++;if(r===B.length||u===J.length)for(r=B.length-1,u=J.length-1;1<=r&&0<=u&&B[r]!==J[u];)u--;for(;1<=r&&0<=u;r--,u--)if(B[r]!==J[u]){if(r!==1||u!==1)do if(r--,u--,0>u||B[r]!==J[u]){var rt=`
`+B[r].replace(" at new "," at ");return t.displayName&&rt.includes("<anonymous>")&&(rt=rt.replace("<anonymous>",t.displayName)),rt}while(1<=r&&0<=u);break}}}finally{ce=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Ct(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return Ct(t.type);case 16:return Ct("Lazy");case 13:return t.child!==n&&n!==null?Ct("Suspense Fallback"):Ct("Suspense");case 19:return Ct("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return Ct("Activity");case 30:return Ct("ViewTransition");default:return""}}function Jt(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ee=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,pe=o.unstable_cancelCallback,le=o.unstable_shouldYield,Pe=o.unstable_requestPaint,Y=o.unstable_now,Bt=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,xt=o.unstable_UserBlockingPriority,Gt=o.unstable_NormalPriority,Vt=o.unstable_LowPriority,ue=o.unstable_IdlePriority,Je=o.log,yn=o.unstable_setDisableYieldValue,Ae=null,Ze=null;function Sn(t){if(typeof Je=="function"&&yn(t),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Ae,t)}catch{}}var zn=Math.clz32?Math.clz32:_o,Rl=Math.log,$i=Math.LN2;function _o(t){return t>>>=0,t===0?32:31-(Rl(t)/$i|0)|0}var gs=256,vs=262144,ta=4194304;function zi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var T=r&134217727;return T!==0?(r=T&~f,r!==0?u=zi(r):(_&=T,_!==0?u=zi(_):a||(a=T&~t,a!==0&&(u=zi(a))))):(T=r&~f,T!==0?u=zi(T):_!==0?u=zi(_):a||(a=r&~t,a!==0&&(u=zi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Ca(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function xo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-zn(a),u=1<<r;n|=t[r],a&=~u}return n}function Ic(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Cl(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function yo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function _s(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Bc(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var T=t.entanglements,B=t.expirationTimes,J=t.hiddenUpdates;for(a=_&~a;0<a;){var rt=31-zn(a),vt=1<<rt;T[rt]=0,B[rt]=-1;var Q=J[rt];if(Q!==null)for(J[rt]=null,rt=0;rt<Q.length;rt++){var at=Q[rt];at!==null&&(at.lane&=-536870913)}a&=~vt}r!==0&&Dl(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Dl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-zn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function N(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-zn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function $(t,n){var a=n&-n;return a=(a&42)!==0?1:ot(a),(a&(t.suspendedLanes|n))!==0?0:a}function ot(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ut(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function tt(){var t=Dt.p;return t!==0?t:(t=window.event,t===void 0?32:r_(t.type))}function Et(t,n){var a=Dt.p;try{return Dt.p=t,n()}finally{Dt.p=a}}var Lt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Lt,It="__reactProps$"+Lt,ne="__reactContainer$"+Lt,se="__reactEvents$"+Lt,te="__reactListeners$"+Lt,we="__reactHandles$"+Lt,De="__reactResources$"+Lt,Ye="__reactMarker$"+Lt,ke="__reactLoad$"+Lt;function ye(t){delete t[Ut],delete t[It],delete t[te],delete t[we]}function Zt(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[ne]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Hv(t);t!==null;){if(a=t[Ut])return a;t=Hv(t)}return n}t=a,a=t.parentNode}return null}function $e(t){if(t=t[Ut]||t[ne]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Mn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Qe(t){t[Ye]=!0}function In(t){t[ke]=void 0}var Da=new Set,Xe={};function un(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Da.add(n[t])}var wn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rn={},tr={};function na(t){return ee.call(tr,t)?!0:ee.call(Rn,t)?!1:wn.test(t)?tr[t]=!0:(Rn[t]=!0,!1)}var Ue=!1;function lm(){var t=Ue;return Ue=!1,t}function Nl(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Ul(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function um(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ty(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Fc(t){if(!t._valueTracker){var n=um(t)?"checked":"value";t._valueTracker=Ty(t,n,""+t[n])}}function cm(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=um(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var by=/[\n"\\]/g;function di(t){return t.replace(by,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Hc(t,n,a,r,u,f,_,T){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Gc(t,ni(t.value)):Gc(t,ni(n)):a!=null?Gc(t,ni(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),T!=null&&typeof T!="function"&&typeof T!="symbol"&&typeof T!="boolean"?t.name=""+ni(T):t.removeAttribute("name")}function fm(t,n,a,r,u,f,_,T){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Fc(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,T||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=T?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Fc(t)}function Gc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function er(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function hm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function dm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Ot(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Fc(t)}function nr(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ay=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||Ay.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function mm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(pm(t,u,r),Ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&pm(t,f,n[f])}function Vc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Ry=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ll(t){return Ry.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var kc=null;function Xc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ir=null,ar=null;function gm(t){var n=$e(t);if(n&&(t=n.stateNode)){var a=t[It]||null;t:switch(t=n.stateNode,n.type){case"input":if(Hc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[It]||null;if(!u)throw Error(s(90));Hc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&cm(r)}break t;case"textarea":hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&er(t,!!a.multiple,n,!1)}}}var qc=!1;function vm(t,n,a){if(qc)return t(n,a);qc=!0;try{var r=t(n);return r}finally{if(qc=!1,(ir!==null||ar!==null)&&(Lu(),ir&&(n=ir,t=ar,ar=ir=null,gm(n),t)))for(n=0;n<t.length;n++)gm(t[n])}}function So(t,n){var a=t.stateNode;if(a===null)return null;var r=a[It]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yc=!1;if(aa)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){Yc=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{Yc=!1}var Na=null,Wc=null,Ol=null;function _m(){if(Ol)return Ol;var t,n=Wc,a=n.length,r,u="value"in Na?Na.value:Na.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return Ol=u.slice(t,1<r?1-r:void 0)}function Pl(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function zl(){return!0}function xm(){return!1}function kn(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var T in t)t.hasOwnProperty(T)&&(a=t[T],this[T]=a?a(f):f[T]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?zl:xm,this.isPropagationStopped=xm,this}return z(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=zl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=zl)},persist:function(){},isPersistent:zl}),n}var Ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Il=kn(Ua),Eo=z({},Ua,{view:0,detail:0}),Cy=kn(Eo),jc,Zc,To,Bl=z({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(jc=t.screenX-To.screenX,Zc=t.screenY-To.screenY):Zc=jc=0,To=t),jc)},movementY:function(t){return"movementY"in t?t.movementY:Zc}}),ym=kn(Bl),Dy=z({},Bl,{dataTransfer:0}),Ny=kn(Dy),Uy=z({},Eo,{relatedTarget:0}),Qc=kn(Uy),Ly=z({},Ua,{animationName:0,elapsedTime:0,pseudoElement:0}),Oy=kn(Ly),Py=z({},Ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),zy=kn(Py),Iy=z({},Ua,{data:0}),Sm=kn(Iy),By={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Fy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Hy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Gy(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Hy[t])?!!n[t]:!1}function Kc(){return Gy}var Vy=z({},Eo,{key:function(t){if(t.key){var n=By[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Pl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Fy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(t){return t.type==="keypress"?Pl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Pl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),ky=kn(Vy),Xy=z({},Bl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mm=kn(Xy),qy=z({},Ua,{submitter:0}),Yy=kn(qy),Wy=z({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),jy=kn(Wy),Zy=z({},Ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),Qy=kn(Zy),Ky=z({},Bl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Jy=kn(Ky),$y=z({},Ua,{newState:0,oldState:0,source:0}),tS=kn($y),eS=[9,13,27,32],Jc=aa&&"CompositionEvent"in window,bo=null;aa&&"documentMode"in document&&(bo=document.documentMode);var nS=aa&&"TextEvent"in window&&!bo,Em=aa&&(!Jc||bo&&8<bo&&11>=bo),Tm=" ",bm=!1;function Am(t,n){switch(t){case"keyup":return eS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var sr=!1;function iS(t,n){switch(t){case"compositionend":return wm(n);case"keypress":return n.which!==32?null:(bm=!0,Tm);case"textInput":return t=n.data,t===Tm&&bm?null:t;default:return null}}function aS(t,n){if(sr)return t==="compositionend"||!Jc&&Am(t,n)?(t=_m(),Ol=Wc=Na=null,sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Em&&n.locale!=="ko"?null:n.data;default:return null}}var sS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!sS[t.type]:n==="textarea"}function Cm(t,n,a,r){ir?ar?ar.push(r):ar=[r]:ir=r,n=Fu(n,"onChange"),0<n.length&&(a=new Il("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ao=null,wo=null;function rS(t){gv(t,0)}function Fl(t){var n=Ee(t);if(cm(n))return t}function Dm(t,n){if(t==="change")return n}var Nm=!1;if(aa){var $c;if(aa){var tf="oninput"in document;if(!tf){var Um=document.createElement("div");Um.setAttribute("oninput","return;"),tf=typeof Um.oninput=="function"}$c=tf}else $c=!1;Nm=$c&&(!document.documentMode||9<document.documentMode)}function Lm(){Ao&&(Ao.detachEvent("onpropertychange",Om),wo=Ao=null)}function Om(t){if(t.propertyName==="value"&&Fl(wo)){var n=[];Cm(n,wo,t,Xc(t)),vm(rS,n)}}function oS(t,n,a){t==="focusin"?(Lm(),Ao=n,wo=a,Ao.attachEvent("onpropertychange",Om)):t==="focusout"&&Lm()}function lS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Fl(wo)}function uS(t,n){if(t==="click")return Fl(n)}function cS(t,n){if(t==="input"||t==="change")return Fl(n)}function fS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:fS;function Ro(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!ee.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function ef(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function zm(t,n){var a=Pm(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Pm(a)}}function Im(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Im(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=ef(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=ef(t.document)}return n}function nf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var hS=aa&&"documentMode"in document&&11>=document.documentMode,rr=null,af=null,Co=null,sf=!1;function Fm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;sf||rr==null||rr!==ef(r)||(r=rr,"selectionStart"in r&&nf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Co&&Ro(Co,r)||(Co=r,r=Fu(af,"onSelect"),0<r.length&&(n=new Il("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=rr)))}function xs(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var or={animationend:xs("Animation","AnimationEnd"),animationiteration:xs("Animation","AnimationIteration"),animationstart:xs("Animation","AnimationStart"),transitionrun:xs("Transition","TransitionRun"),transitionstart:xs("Transition","TransitionStart"),transitioncancel:xs("Transition","TransitionCancel"),transitionend:xs("Transition","TransitionEnd")},rf={},Hm={};aa&&(Hm=document.createElement("div").style,"AnimationEvent"in window||(delete or.animationend.animation,delete or.animationiteration.animation,delete or.animationstart.animation),"TransitionEvent"in window||delete or.transitionend.transition);function ys(t){if(rf[t])return rf[t];if(!or[t])return t;var n=or[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Hm)return rf[t]=n[a];return t}var Gm=ys("animationend"),Vm=ys("animationiteration"),km=ys("animationstart"),dS=ys("transitionrun"),pS=ys("transitionstart"),mS=ys("transitioncancel"),Xm=ys("transitionend"),qm=new Map,of="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");of.push("scrollEnd");function Ti(t,n){qm.set(t,n),un(n,[t])}var gS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ri.identifierPrefix;var a=gS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Ym(t){if(t==null||typeof t=="string")return t;var n=null,a=wr;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ra(t,n){return t=Ym(t),n=Ym(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Hl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],lr=0,lf=0;function Gl(){for(var t=lr,n=lf=lr=0;n<t;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var u=pi[n];pi[n++]=null;var f=pi[n];if(pi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&Wm(a,u,f)}}function Vl(t,n,a,r){pi[lr++]=t,pi[lr++]=n,pi[lr++]=a,pi[lr++]=r,lf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function uf(t,n,a,r){return Vl(t,n,a,r),kl(t)}function Ss(t,n){return Vl(t,null,null,n),kl(t)}function Wm(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-zn(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function kl(t){if(50<Ko)throw Ko=0,Uu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var ur={};function vS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Zn(t,n,a,r){return new vS(t,n,a,r)}function cf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=Zn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function jm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function Xl(t,n,a,r,u,f){var _=0;if(r=t,typeof r=="function")cf(r)&&(_=1);else if(typeof r=="string")_=qM(t,a,de.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=Zn(31,a,n,u),t.elementType=Ht,t.lanes=f,t;case F:return Ms(a.children,u,f,n);case et:_=8,u|=24;break;case H:return t=Zn(12,a,n,u|2),t.elementType=H,t.lanes=f,t;case it:return t=Zn(13,a,n,u),t.elementType=it,t.lanes=f,t;case Z:return t=Zn(19,a,n,u),t.elementType=Z,t.lanes=f,t;case $t:case C:return t=u|32,t=Zn(30,a,n,t),t.elementType=C,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ft:_=10;break t;case lt:_=9;break t;case q:_=11;break t;case yt:_=14;break t;case St:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Zn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Ms(t,n,a,r){return t=Zn(7,t,r,n),t.lanes=a,t}function ff(t,n,a){return t=Zn(6,t,null,n),t.lanes=a,t}function Zm(t){var n=Zn(18,null,null,0);return n.stateNode=t,n}function hf(t,n,a){return n=Zn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Qm=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=Qm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:Jt(n)},Qm.set(t,n),n)}return{value:t,source:n,stack:Jt(n)}}var cr=[],fr=0,ql=null,Do=0,gi=[],vi=0,La=null,Bi=1,Fi="";function la(t,n){cr[fr++]=Do,cr[fr++]=ql,ql=t,Do=n}function Km(t,n,a){gi[vi++]=Bi,gi[vi++]=Fi,gi[vi++]=La,La=t;var r=Bi;t=Fi;var u=32-zn(r)-1;r&=~(1<<u),a+=1;var f=32-zn(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Bi=1<<32-zn(n)+u|a<<u|r,Fi=f+t}else Bi=1<<f|a<<u|r,Fi=t}function Yl(t){t.return!==null&&(la(t,1),Km(t,1,0))}function df(t){for(;t===ql;)ql=cr[--fr],cr[fr]=null,Do=cr[--fr],cr[fr]=null;for(;t===La;)La=gi[--vi],gi[vi]=null,Fi=gi[--vi],gi[vi]=null,Bi=gi[--vi],gi[vi]=null}function Jm(t,n){gi[vi++]=Bi,gi[vi++]=Fi,gi[vi++]=La,Bi=n.id,Fi=n.overflow,La=t}var En=null,We=null,ve=!1,Oa=null,_i=!1,pf=Error(s(519));function Pa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(mi(n,t)),pf}function $m(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ut]=t,n[It]=r,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Me($o[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),fm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),dm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||yv(n.textContent,a)?(r.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),r.onScroll!=null&&Me("scroll",n),r.onScrollEnd!=null&&Me("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Pa(t,!0)}function Wl(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:En=En.return}}function hr(t){if(t!==En)return!1;if(!ve)return Wl(t),ve=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Xh(t.type,t.memoizedProps)),a=!a),a&&We&&Pa(t),Wl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=Fv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=Fv(t)}else n===27?(n=We,Ka(t.type)?(t=$h,$h=null,We=t):We=n):We=En?yi(t.stateNode.nextSibling):null;return!0}function Es(){We=En=null,ve=!1}function mf(){var t=Oa;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Oa=null),t}function No(t){Oa===null?Oa=[t]:Oa.push(t)}var gf=ae(null),Ts=null,ua=null;function za(t,n,a){Nt(gf,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=gf.current,Kt(gf)}function jl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function vf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var T=f;f=u;for(var B=0;B<n.length;B++)if(T.context===n[B]){f.lanes|=a,T=f.alternate,T!==null&&(T.lanes|=a),jl(f.return,a,t),r||(_=null);break t}f=T.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),jl(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),jl(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function bs(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var T=u.type;ii(u.pendingProps.value,_.value)||(t!==null?t.push(T):t=[T])}}else if(u===A.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Ir):t=[Ir])}u=u.return}return t!==null&&vf(n,t,a,r),n.flags|=262144,t!==null}function Zl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function As(t){Ts=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return t0(Ts,t)}function Ql(t,n){return Ts===null&&As(t),t0(t,n)}function t0(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var _S=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},xS=o.unstable_scheduleCallback,yS=o.unstable_NormalPriority,cn={$$typeof:ft,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _f(){return{controller:new _S,data:new Map,refCount:0}}function Uo(t){t.refCount--,t.refCount===0&&xS(yS,function(){t.controller.abort()})}function e0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Lo=null;function SS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,xf=0,ws=0,dr=null;function MS(t,n){if(Oo===null){var a=Oo=[];xf=0,ws=Ph(),dr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return xf++,n.then(n0,n0),n}function n0(){if(--xf===0&&(Lo=null,Oo!==null)){dr!==null&&(dr.status="fulfilled");var t=Oo;Oo=null,ws=0,dr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function ES(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var i0=At.S;At.S=function(t,n){if(Zg=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&MS(t,n),Lo!==null)for(var a=Nr;a!==null;)e0(a,Lo),a=a.next;if(a=t.types,a!==null){for(var r=Nr;r!==null;)e0(r,a),r=r.next;if(ws!==0){r=Lo,r===null&&(r=Lo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}i0!==null&&i0(t,n)};var Rs=ae(null);function yf(){var t=Rs.current;return t!==null?t:qe.pooledCache}function Kl(t,n){n===null?Nt(Rs,Rs.current):Nt(Rs,n.pool)}function a0(){var t=yf();return t===null?null:{parent:cn._currentValue,pool:t}}var pr=Error(s(460)),Sf=Error(s(474)),Jl=Error(s(542)),$l={then:function(){}};function s0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function r0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,l0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,l0(t),t}throw Ds=n,pr}}function Cs(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Ds=a,pr):a}}var Ds=null;function o0(){if(Ds===null)throw Error(s(459));var t=Ds;return Ds=null,t}function l0(t){if(t===pr||t===Jl)throw Error(s(483))}var mr=null,Po=0;function tu(t){var n=Po;return Po+=1,mr===null&&(mr=[]),r0(mr,t,n)}function Ia(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function eu(t,n){throw n.$$typeof===O?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function u0(t){function n(K,V){if(t){var nt=K.deletions;nt===null?(K.deletions=[V],K.flags|=16):nt.push(V)}}function a(K,V){if(!t)return null;for(;V!==null;)n(K,V),V=V.sibling;return null}function r(K){for(var V=new Map;K!==null;)K.key===null?V.set(K.index,K):V.set(K.key,K),K=K.sibling;return V}function u(K,V){return K=oa(K,V),K.index=0,K.sibling=null,K}function f(K,V,nt){return K.index=nt,t?(nt=K.alternate,nt!==null?(nt=nt.index,nt<V?(K.flags|=2,V):nt):(K.flags|=134217730,V)):(K.flags|=1048576,V)}function _(K){return t&&K.alternate===null&&(K.flags|=134217730),K}function T(K,V,nt,gt){return V===null||V.tag!==6?(V=ff(nt,K.mode,gt),V.return=K,V):(V=u(V,nt),V.return=K,V)}function B(K,V,nt,gt){var qt=nt.type;return qt===F?(K=rt(K,V,nt.props.children,gt,nt.key),Ia(K,nt),K):V!==null&&(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===St&&Cs(qt)===V.type)?(V=u(V,nt.props),Ia(V,nt),V.return=K,V):(V=Xl(nt.type,nt.key,nt.props,null,K.mode,gt),Ia(V,nt),V.return=K,V)}function J(K,V,nt,gt){return V===null||V.tag!==4||V.stateNode.containerInfo!==nt.containerInfo||V.stateNode.implementation!==nt.implementation?(V=hf(nt,K.mode,gt),V.return=K,V):(V=u(V,nt.children||[]),V.return=K,V)}function rt(K,V,nt,gt,qt){return V===null||V.tag!==7?(V=Ms(nt,K.mode,gt,qt),V.return=K,V):(V=u(V,nt),V.return=K,V)}function vt(K,V,nt){if(typeof V=="string"&&V!==""||typeof V=="number"||typeof V=="bigint")return V=ff(""+V,K.mode,nt),V.return=K,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case w:return nt=Xl(V.type,V.key,V.props,null,K.mode,nt),Ia(nt,V),nt.return=K,nt;case b:return V=hf(V,K.mode,nt),V.return=K,V;case St:return V=Cs(V),vt(K,V,nt)}if(Ot(V)||ct(V))return V=Ms(V,K.mode,nt,null),V.return=K,V;if(typeof V.then=="function")return vt(K,tu(V),nt);if(V.$$typeof===ft)return vt(K,Ql(K,V),nt);eu(K,V)}return null}function Q(K,V,nt,gt){var qt=V!==null?V.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return qt!==null?null:T(K,V,""+nt,gt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:return nt.key===qt?B(K,V,nt,gt):null;case b:return nt.key===qt?J(K,V,nt,gt):null;case St:return nt=Cs(nt),Q(K,V,nt,gt)}if(Ot(nt)||ct(nt))return qt!==null?null:rt(K,V,nt,gt,null);if(typeof nt.then=="function")return Q(K,V,tu(nt),gt);if(nt.$$typeof===ft)return Q(K,V,Ql(K,nt),gt);eu(K,nt)}return null}function at(K,V,nt,gt,qt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return K=K.get(nt)||null,T(V,K,""+gt,qt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case w:return K=K.get(gt.key===null?nt:gt.key)||null,B(V,K,gt,qt);case b:return K=K.get(gt.key===null?nt:gt.key)||null,J(V,K,gt,qt);case St:return gt=Cs(gt),at(K,V,nt,gt,qt)}if(Ot(gt)||ct(gt))return K=K.get(nt)||null,rt(V,K,gt,qt,null);if(typeof gt.then=="function")return at(K,V,nt,tu(gt),qt);if(gt.$$typeof===ft)return at(K,V,nt,Ql(V,gt),qt);eu(V,gt)}return null}function zt(K,V,nt,gt){for(var qt=null,be=null,Qt=V,ie=V=0,dn=null;Qt!==null&&ie<nt.length;ie++){Qt.index>ie?(dn=Qt,Qt=null):dn=Qt.sibling;var Ce=Q(K,Qt,nt[ie],gt);if(Ce===null){Qt===null&&(Qt=dn);break}t&&Qt&&Ce.alternate===null&&n(K,Qt),V=f(Ce,V,ie),be===null?qt=Ce:be.sibling=Ce,be=Ce,Qt=dn}if(ie===nt.length)return a(K,Qt),ve&&la(K,ie),qt;if(Qt===null){for(;ie<nt.length;ie++)Qt=vt(K,nt[ie],gt),Qt!==null&&(V=f(Qt,V,ie),be===null?qt=Qt:be.sibling=Qt,be=Qt);return ve&&la(K,ie),qt}for(Qt=r(Qt);ie<nt.length;ie++)dn=at(Qt,K,ie,nt[ie],gt),dn!==null&&(t&&(Ce=dn.alternate,Ce!==null&&Qt.delete(Ce.key===null?ie:Ce.key)),V=f(dn,V,ie),be===null?qt=dn:be.sibling=dn,be=dn);return t&&Qt.forEach(function(ns){return n(K,ns)}),ve&&la(K,ie),qt}function Wt(K,V,nt,gt){if(nt==null)throw Error(s(151));for(var qt=null,be=null,Qt=V,ie=V=0,dn=null,Ce=nt.next();Qt!==null&&!Ce.done;ie++,Ce=nt.next()){Qt.index>ie?(dn=Qt,Qt=null):dn=Qt.sibling;var ns=Q(K,Qt,Ce.value,gt);if(ns===null){Qt===null&&(Qt=dn);break}t&&Qt&&ns.alternate===null&&n(K,Qt),V=f(ns,V,ie),be===null?qt=ns:be.sibling=ns,be=ns,Qt=dn}if(Ce.done)return a(K,Qt),ve&&la(K,ie),qt;if(Qt===null){for(;!Ce.done;ie++,Ce=nt.next())Ce=vt(K,Ce.value,gt),Ce!==null&&(V=f(Ce,V,ie),be===null?qt=Ce:be.sibling=Ce,be=Ce);return ve&&la(K,ie),qt}for(Qt=r(Qt);!Ce.done;ie++,Ce=nt.next())Ce=at(Qt,K,ie,Ce.value,gt),Ce!==null&&(t&&(dn=Ce.alternate,dn!==null&&Qt.delete(dn.key===null?ie:dn.key)),V=f(Ce,V,ie),be===null?qt=Ce:be.sibling=Ce,be=Ce);return t&&Qt.forEach(function(i1){return n(K,i1)}),ve&&la(K,ie),qt}function he(K,V,nt,gt){if(typeof nt=="object"&&nt!==null&&nt.type===F&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case w:t:{for(var qt=nt.key;V!==null;){if(V.key===qt){if(qt=nt.type,qt===F){if(V.tag===7){a(K,V.sibling),gt=u(V,nt.props.children),Ia(gt,nt),gt.return=K,K=gt;break t}}else if(V.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===St&&Cs(qt)===V.type){a(K,V.sibling),gt=u(V,nt.props),Ia(gt,nt),gt.return=K,K=gt;break t}a(K,V);break}else n(K,V);V=V.sibling}nt.type===F?(gt=Ms(nt.props.children,K.mode,gt,nt.key),Ia(gt,nt),gt.return=K,K=gt):(gt=Xl(nt.type,nt.key,nt.props,null,K.mode,gt),Ia(gt,nt),gt.return=K,K=gt)}return _(K);case b:t:{for(qt=nt.key;V!==null;){if(V.key===qt)if(V.tag===4&&V.stateNode.containerInfo===nt.containerInfo&&V.stateNode.implementation===nt.implementation){a(K,V.sibling),gt=u(V,nt.children||[]),gt.return=K,K=gt;break t}else{a(K,V);break}else n(K,V);V=V.sibling}gt=hf(nt,K.mode,gt),gt.return=K,K=gt}return _(K);case St:return nt=Cs(nt),he(K,V,nt,gt)}if(Ot(nt))return zt(K,V,nt,gt);if(ct(nt)){if(qt=ct(nt),typeof qt!="function")throw Error(s(150));return nt=qt.call(nt),Wt(K,V,nt,gt)}if(typeof nt.then=="function")return he(K,V,tu(nt),gt);if(nt.$$typeof===ft)return he(K,V,Ql(K,nt),gt);eu(K,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,V!==null&&V.tag===6?(a(K,V.sibling),gt=u(V,nt),gt.return=K,K=gt):(a(K,V),gt=ff(nt,K.mode,gt),gt.return=K,K=gt),_(K)):a(K,V)}return function(K,V,nt,gt){try{Po=0;var qt=he(K,V,nt,gt);return mr=null,qt}catch(Qt){if(Qt===pr||Qt===Jl)throw Qt;var be=Zn(29,Qt,null,K.mode);return be.lanes=gt,be.return=K,be}finally{}}}var Ns=u0(!0),c0=u0(!1),Ba=!1;function Mf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ef(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Fa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Ha(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=kl(t),Wm(t,null,a),n}return Vl(t,r,n,a),kl(t)}function zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,N(t,a)}}function Tf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var bf=!1;function Io(){if(bf){var t=dr;if(t!==null)throw t}}function Bo(t,n,a,r){bf=!1;var u=t.updateQueue;Ba=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,T=u.shared.pending;if(T!==null){u.shared.pending=null;var B=T,J=B.next;B.next=null,_===null?f=J:_.next=J,_=B;var rt=t.alternate;rt!==null&&(rt=rt.updateQueue,T=rt.lastBaseUpdate,T!==_&&(T===null?rt.firstBaseUpdate=J:T.next=J,rt.lastBaseUpdate=B))}if(f!==null){var vt=u.baseState;_=0,rt=J=B=null,T=f;do{var Q=T.lane&-536870913,at=Q!==T.lane;if(at?(Te&Q)===Q:(r&Q)===Q){Q!==0&&Q===ws&&(bf=!0),rt!==null&&(rt=rt.next={lane:0,tag:T.tag,payload:T.payload,callback:null,next:null});t:{var zt=t,Wt=T;Q=n;var he=a;switch(Wt.tag){case 1:if(zt=Wt.payload,typeof zt=="function"){vt=zt.call(he,vt,Q);break t}vt=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Wt.payload,Q=typeof zt=="function"?zt.call(he,vt,Q):zt,Q==null)break t;vt=z({},vt,Q);break t;case 2:Ba=!0}}Q=T.callback,Q!==null&&(t.flags|=64,at&&(t.flags|=8192),at=u.callbacks,at===null?u.callbacks=[Q]:at.push(Q))}else at={lane:Q,tag:T.tag,payload:T.payload,callback:T.callback,next:null},rt===null?(J=rt=at,B=vt):rt=rt.next=at,_|=Q;if(T=T.next,T===null){if(T=u.shared.pending,T===null)break;at=T,T=at.next,at.next=null,u.lastBaseUpdate=at,u.shared.pending=null}}while(!0);rt===null&&(B=vt),u.baseState=B,u.firstBaseUpdate=J,u.lastBaseUpdate=rt,f===null&&(u.shared.lanes=0),Wa|=_,t.lanes=_,t.memoizedState=vt}}function f0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function h0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)f0(a[t],n)}var Ga=ae(null),nu=ae(0);function d0(t,n){t=ma,Nt(nu,t),Nt(Ga,n),ma=t|n.baseLanes}function Af(){Nt(nu,ma),Nt(Ga,Ga.current)}function wf(){ma=nu.current,Kt(Ga),Kt(nu)}var Dn=ae(null),Bn=null;function Va(t){var n=t.alternate;Nt(Nn,Nn.current&1),Nt(Dn,t),Bn===null&&(n===null||Ga.current!==null||n.memoizedState!==null)&&(Bn=t)}function Rf(t){Nt(Nn,Nn.current),Nt(Dn,t),Bn===null&&(Bn=t)}function p0(t){t.tag===22?(Nt(Nn,Nn.current),Nt(Dn,t),Bn===null&&(Bn=t)):ka()}function ka(){Nt(Nn,Nn.current),Nt(Dn,Dn.current)}function ai(t){Kt(Dn),Bn===t&&(Bn=null),Kt(Nn)}var Nn=ae(0);function Fo(t,n){Nt(Dn,Dn.current),Nt(Nn,n)}function Cf(t){Kt(Nn),Kt(Dn),Bn===t&&(Bn=null)}function iu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Kh(a)||Jh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,fe=null,He=null,fn=null,au=!1,gr=!1,Us=!1,su=0,Ho=0,vr=null,TS=0;function sn(){throw Error(s(321))}function Df(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Nf(t,n,a,r,u,f){return fa=f,fe=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?K0:J0,Us=!1,f=a(r,u),Us=!1,gr&&(f=g0(n,a,r,u)),m0(t),f}function m0(t){At.H=hu;var n=He!==null&&He.next!==null;if(fa=0,fn=He=fe=null,au=!1,Ho=0,vr=null,n)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&Zl(t)&&(hn=!0))}function g0(t,n,a,r){fe=t;var u=0;do{if(gr&&(vr=null),Ho=0,gr=!1,25<=u)throw Error(s(301));if(u+=1,fn=He=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}At.H=US,f=n(a,r)}while(gr);return f}function bS(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(fe.flags|=1024),n}function Uf(){var t=su!==0;return su=0,t}function Lf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Of(t){if(au){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}au=!1}fa=0,fn=He=fe=null,gr=!1,Ho=su=0,vr=null}function Xn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?fe.memoizedState=fn=t:fn=fn.next=t,fn}function ln(){if(He===null){var t=fe.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=fn===null?fe.memoizedState:fn.next;if(n!==null)fn=n,He=t;else{if(t===null)throw fe.alternate===null?Error(s(467)):Error(s(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},fn===null?fe.memoizedState=fn=t:fn=fn.next=t}return fn}function ru(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,vr===null&&(vr=[]),t=r0(vr,t,n),n=fe,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?K0:J0),t}function ou(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===X)return;if(t.$$typeof===ft)return Cn(t)}throw Error(s(438,String(t)))}function Pf(t){var n=null,a=fe.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=fe.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=ru(),fe.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=bt;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function lu(t){var n=ln();return zf(n,He,t)}function zf(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var T=_=null,B=null,J=n,rt=!1;do{var vt=J.lane&-536870913;if(vt!==J.lane?(Te&vt)===vt:(fa&vt)===vt){var Q=J.revertLane;if(Q===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),vt===ws&&(rt=!0);else if((fa&Q)===Q){J=J.next,Q===ws&&(rt=!0);continue}else vt={lane:0,revertLane:J.revertLane,gesture:null,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(T=B=vt,_=f):B=B.next=vt,fe.lanes|=Q,Wa|=Q;vt=J.action,Us&&a(f,vt),f=J.hasEagerState?J.eagerState:a(f,vt)}else Q={lane:vt,revertLane:J.revertLane,gesture:J.gesture,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},B===null?(T=B=Q,_=f):B=B.next=Q,fe.lanes|=vt,Wa|=vt;J=J.next}while(J!==null&&J!==n);if(B===null?_=f:B.next=T,!ii(f,t.memoizedState)&&(hn=!0,rt&&(a=dr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=B,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function If(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ii(f,n.memoizedState)||(hn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function v0(t,n,a){var r=fe,u=ln(),f=ve;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((He||u).memoizedState,a);if(_&&(u.memoizedState=a,hn=!0),u=u.queue,Hf(y0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||fn!==null&&(fn.memoizedState.tag&1)!==0,_r(t?9:8,{destroy:void 0},x0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,qe===null)throw Error(s(349));f||(fa&127)!==0||_0(r,n,a)}return a}function _0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=fe.updateQueue,n===null?(n=ru(),fe.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function x0(t,n,a,r){n.value=a,n.getSnapshot=r,S0(n)&&M0(t)}function y0(t,n,a){return a(function(){S0(n)&&M0(t)})}function S0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function M0(t){var n=Ss(t,2);n!==null&&$n(n,t,2)}function Bf(t){var n=Xn();if(typeof t=="function"){var a=t;if(t=a(),Us){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function E0(t,n,a,r){return t.baseState=a,zf(t,He,typeof r=="function"?r:ha)}function AS(t,n,a,r,u){if(fu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};At.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,T0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function T0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=At.T,_={};_.types=f!==null?f.types:null,At.T=_;try{var T=a(u,r),B=At.S;B!==null&&B(_,T),b0(t,n,T)}catch(J){Ff(t,n,J)}finally{f!==null&&_.types!==null&&(f.types=_.types),At.T=f}}else try{f=a(u,r),b0(t,n,f)}catch(J){Ff(t,n,J)}}function b0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){A0(t,n,r)},function(r){return Ff(t,n,r)}):A0(t,n,a)}function A0(t,n,a){n.status="fulfilled",n.value=a,w0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,T0(t,a)))}function Ff(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,w0(n),n=n.next;while(n!==r)}t.action=null}function w0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function R0(t,n){return n}function C0(t,n){if(ve){var a=qe.formState;if(a!==null){t:{var r=fe;if(ve){if(We){e:{for(var u=We,f=_i;u.nodeType!==8;){if(!f){u=null;break e}if(u=yi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){We=yi(u.nextSibling),r=u.data==="F!";break t}}Pa(r)}r=!1}r&&(n=a[0])}}return a=Xn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:R0,lastRenderedState:n},a.queue=r,a=j0.bind(null,fe,r),r.dispatch=a,r=Bf(!1),f=qf.bind(null,fe,!1,r.queue),r=Xn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=AS.bind(null,fe,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function D0(t){var n=ln();return N0(n,He,t)}function N0(t,n,a){if(n=zf(t,n,R0)[0],t=lu(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Go(n)}catch(_){throw _===pr?Jl:_}else r=n;n=ln();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(fe.flags|=2048,_r(9,{destroy:void 0},wS.bind(null,u,a),null)),[r,f,t]}function wS(t,n){t.action=n}function U0(t){var n=ln(),a=He;if(a!==null)return N0(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function _r(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=fe.updateQueue,n===null&&(n=ru(),fe.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function L0(){return ln().memoizedState}function uu(t,n,a,r){var u=Xn();fe.flags|=t,u.memoizedState=_r(1|n,{destroy:void 0},a,r===void 0?null:r)}function cu(t,n,a,r){var u=ln();r=r===void 0?null:r;var f=u.memoizedState.inst;He!==null&&r!==null&&Df(r,He.memoizedState.deps)?u.memoizedState=_r(n,f,a,r):(fe.flags|=t,u.memoizedState=_r(1|n,f,a,r))}function O0(t,n){uu(8390656,8,t,n)}function Hf(t,n){cu(2048,8,t,n)}function RS(t){fe.flags|=4;var n=fe.updateQueue;if(n===null)n=ru(),fe.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function P0(t){var n=ln().memoizedState;return RS({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function z0(t,n){return cu(4,2,t,n)}function I0(t,n){return cu(4,4,t,n)}function B0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function F0(t,n,a){a=a!=null?a.concat([t]):null,cu(4,4,B0.bind(null,n,t),a)}function Gf(){}function H0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Df(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function G0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Df(n,r[1]))return r[0];if(r=t(),Us){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function Vf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Kg(),fe.lanes|=t,Wa|=t,a)}function V0(t,n,a,r){return ii(a,n)?a:Ga.current!==null?(t=Vf(t,a,r),ii(t,n)||(hn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Te&261930)===0?(hn=!0,t.memoizedState=a):(t=Kg(),fe.lanes|=t,Wa|=t,n)}function k0(t,n,a,r,u){var f=Dt.p;Dt.p=f!==0&&8>f?f:8;var _=At.T,T={};T.types=_!==null?_.types:null,At.T=T,qf(t,!1,n,a);try{var B=u(),J=At.S;if(J!==null&&J(T,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var rt=ES(B,r);Vo(t,n,rt,li(t))}else Vo(t,n,r,li(t))}catch(vt){Vo(t,n,{then:function(){},status:"rejected",reason:vt},li())}finally{Dt.p=f,_!==null&&T.types!==null&&(_.types=T.types),At.T=_}}function CS(){}function kf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=X0(t).queue;k0(t,u,n,Re,a===null?CS:function(){return q0(t),a(r)})}function X0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:Re,baseState:Re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:Re},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function q0(t){var n=X0(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},li())}function Xf(){return Cn(Ir)}function Y0(){return ln().memoizedState}function W0(){return ln().memoizedState}function DS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Fa(a);var r=Ha(n,t,a);r!==null&&($n(r,n,a),zo(r,n,a)),n={cache:_f()},t.payload=n;return}n=n.return}}function NS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},fu(t)?Z0(n,a):(a=uf(t,n,a,r),a!==null&&($n(a,t,r),Q0(a,n,r)))}function j0(t,n,a){var r=li();Vo(t,n,a,r)}function Vo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(fu(t))Z0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,T=f(_,a);if(u.hasEagerState=!0,u.eagerState=T,ii(T,_))return Vl(t,n,u,0),qe===null&&Gl(),!1}catch{}finally{}if(a=uf(t,n,u,r),a!==null)return $n(a,t,r),Q0(a,n,r),!0}return!1}function qf(t,n,a,r){if(r={lane:2,revertLane:Ph(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},fu(t)){if(n)throw Error(s(479))}else n=uf(t,a,r,2),n!==null&&$n(n,t,2)}function fu(t){var n=t.alternate;return t===fe||n!==null&&n===fe}function Z0(t,n){gr=au=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Q0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,N(t,a)}}var hu={readContext:Cn,use:ou,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},K0={readContext:Cn,use:ou,useCallback:function(t,n){return Xn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:O0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,uu(4194308,4,B0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return uu(4194308,4,t,n)},useInsertionEffect:function(t,n){uu(4,2,t,n)},useMemo:function(t,n){var a=Xn();n=n===void 0?null:n;var r=t();if(Us){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Xn();if(a!==void 0){var u=a(n);if(Us){Sn(!0);try{a(n)}finally{Sn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=NS.bind(null,fe,t),[r.memoizedState,t]},useRef:function(t){var n=Xn();return t={current:t},n.memoizedState=t},useState:function(t){t=Bf(t);var n=t.queue,a=j0.bind(null,fe,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Gf,useDeferredValue:function(t,n){var a=Xn();return Vf(a,t,n)},useTransition:function(){var t=Bf(!1);return t=k0.bind(null,fe,t.queue,!0,!1),Xn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=fe,u=Xn();if(ve){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),qe===null)throw Error(s(349));(Te&127)!==0||_0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,O0(y0.bind(null,r,f,t),[t]),r.flags|=2048,_r(9,{destroy:void 0},x0.bind(null,r,f,a,n),null),a},useId:function(){var t=Xn(),n=qe.identifierPrefix;if(ve){var a=Fi,r=Bi;a=(r&~(1<<32-zn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=su++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=TS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Xf,useFormState:C0,useActionState:C0,useOptimistic:function(t){var n=Xn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=qf.bind(null,fe,!0,a),a.dispatch=n,[t,n]},useMemoCache:Pf,useCacheRefresh:function(){return Xn().memoizedState=DS.bind(null,fe)},useEffectEvent:function(t){var n=Xn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},J0={readContext:Cn,use:ou,useCallback:H0,useContext:Cn,useEffect:Hf,useImperativeHandle:F0,useInsertionEffect:z0,useLayoutEffect:I0,useMemo:G0,useReducer:lu,useRef:L0,useState:function(){return lu(ha)},useDebugValue:Gf,useDeferredValue:function(t,n){var a=ln();return V0(a,He.memoizedState,t,n)},useTransition:function(){var t=lu(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:v0,useId:Y0,useHostTransitionStatus:Xf,useFormState:D0,useActionState:D0,useOptimistic:function(t,n){var a=ln();return E0(a,He,t,n)},useMemoCache:Pf,useCacheRefresh:W0,useEffectEvent:P0},US={readContext:Cn,use:ou,useCallback:H0,useContext:Cn,useEffect:Hf,useImperativeHandle:F0,useInsertionEffect:z0,useLayoutEffect:I0,useMemo:G0,useReducer:If,useRef:L0,useState:function(){return If(ha)},useDebugValue:Gf,useDeferredValue:function(t,n){var a=ln();return He===null?Vf(a,t,n):V0(a,He.memoizedState,t,n)},useTransition:function(){var t=If(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:v0,useId:Y0,useHostTransitionStatus:Xf,useFormState:U0,useActionState:U0,useOptimistic:function(t,n){var a=ln();return He!==null?E0(a,He,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Pf,useCacheRefresh:W0,useEffectEvent:P0};function Yf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:z({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Wf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),u=Fa(r);u.payload=n,a!=null&&(u.callback=a),n=Ha(t,u,r),n!==null&&($n(n,t,r),zo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),u=Fa(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Ha(t,u,r),n!==null&&($n(n,t,r),zo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Fa(a);r.tag=2,n!=null&&(r.callback=n),n=Ha(t,r,a),n!==null&&($n(n,t,a),zo(n,t,a))}};function $0(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Ro(a,r)||!Ro(u,f):!0}function tg(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&Wf.enqueueReplaceState(n,n.state,null)}function Ls(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=z({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function eg(t){Hl(t)}function ng(t){console.error(t)}function ig(t){Hl(t)}function du(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function ag(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function jf(t,n,a){return a=Fa(a),a.tag=3,a.payload={element:null},a.callback=function(){du(t,n)},a}function sg(t){return t=Fa(t),t.tag=3,t}function rg(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){ag(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){ag(n,a,r),typeof u!="function"&&(ja===null?ja=new Set([this]):ja.add(this));var T=r.stack;this.componentDidCatch(r.value,{componentStack:T!==null?T:""})})}function LS(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&bs(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Ou():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===$l?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Uh(t,r,u)),!1;case 22:return a.flags|=65536,r===$l?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Uh(t,r,u)),!1}throw Error(s(435,a.tag))}return Uh(t,r,u),Ou(),!1}if(ve)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==pf&&(t=Error(s(422),{cause:r}),No(mi(t,a)))):(r!==pf&&(n=Error(s(423),{cause:r}),No(mi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=mi(r,a),u=jf(t.stateNode,r,u),Tf(t,u),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=mi(f,a),Qo===null?Qo=[f]:Qo.push(f),rn!==4&&(rn=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=jf(a.stateNode,r,t),Tf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(ja===null||!ja.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=sg(u),rg(u,t,a,r),Tf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Zf=Error(s(461)),hn=!1;function gn(t,n,a,r){n.child=t===null?c0(n,null,a,r):Ns(n,t.child,a,r)}function og(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var T in r)T!=="ref"&&(_[T]=r[T])}else _=r;return As(n),r=Nf(t,n,a,_,f,u),T=Uf(),t!==null&&!hn?(Lf(t,n,u),da(t,n,u)):(ve&&T&&Yl(n),n.flags|=1,gn(t,n,r,u),n.child)}function lg(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!cf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,ug(t,n,f,r,u)):(t=Xl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!ih(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Ro,a(_,r)&&t.ref===n.ref)return da(t,n,u)}return n.flags|=1,t=oa(f,r),t.ref=n.ref,t.return=n,n.child=t}function ug(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(Ro(f,r)&&t.ref===n.ref)if(hn=!1,n.pendingProps=r=f,ih(t,u))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,da(t,n,u)}return Qf(t,n,a,r,u)}function cg(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return fg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kl(n,f!==null?f.cachePool:null),f!==null?d0(n,f):Af(),p0(n);else return r=n.lanes=536870912,fg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Kl(n,f.cachePool),d0(n,f),ka(),n.memoizedState=null):(t!==null&&Kl(n,null),Af(),ka());return gn(t,n,u,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function fg(t,n,a,r,u){var f=yf();return f=f===null?null:{parent:cn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Kl(n,null),Af(),p0(n),t!==null&&bs(t,n,r,!0),n.childLanes=u,null}function pu(t,n){return n=mu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function hg(t,n,a){return Ns(n,t.child,null,a),t=pu(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function OS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(ve){if(r.mode==="hidden")return t=pu(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(Rf(n),(t=We)?(t=Bv(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,En=n,We=null)):t=null,t===null)throw Pa(n);return n.lanes=536870912,null}return pu(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Rf(n),u)if(n.flags&256)n.flags&=-257,n=hg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(hn||bs(t,n,a,!1),u=(a&t.childLanes)!==0,hn||u){if(Ga.current===null){if(r=qe,r!==null&&(_=$(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ss(t,_),$n(r,t,_),Zf;Ou()}n=hg(t,n,a)}else t=f.treeContext,We=yi(_.nextSibling),En=n,ve=!0,Oa=null,_i=!1,t!==null&&Jm(n,t),n=pu(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function xr(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function Qf(t,n,a,r,u){return As(n),a=Nf(t,n,a,r,void 0,u),r=Uf(),t!==null&&!hn?(Lf(t,n,u),da(t,n,u)):(ve&&r&&Yl(n),n.flags|=1,gn(t,n,a,u),n.child)}function dg(t,n,a,r,u,f){return As(n),n.updateQueue=null,a=g0(n,r,a,u),m0(t),r=Uf(),t!==null&&!hn?(Lf(t,n,f),da(t,n,f)):(ve&&r&&Yl(n),n.flags|=1,gn(t,n,a,f),n.child)}function pg(t,n,a,r,u){if(As(n),n.stateNode===null){var f=ur,_=a.contextType;typeof _=="object"&&_!==null&&(f=Cn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Wf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Mf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Cn(_):ur,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Yf(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Wf.enqueueReplaceState(f,f.state,null),Bo(n,r,f,u),Io(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var T=n.memoizedProps,B=Ls(a,T);f.props=B;var J=f.context,rt=a.contextType;_=ur,typeof rt=="object"&&rt!==null&&(_=Cn(rt));var vt=a.getDerivedStateFromProps;rt=typeof vt=="function"||typeof f.getSnapshotBeforeUpdate=="function",T=n.pendingProps!==T,rt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(T||J!==_)&&tg(n,f,r,_),Ba=!1;var Q=n.memoizedState;f.state=Q,Bo(n,r,f,u),Io(),J=n.memoizedState,T||Q!==J||Ba?(typeof vt=="function"&&(Yf(n,a,vt,r),J=n.memoizedState),(B=Ba||$0(n,a,B,r,Q,J,_))?(rt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=J),f.props=r,f.state=J,f.context=_,r=B):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Ef(t,n),_=n.memoizedProps,rt=Ls(a,_),f.props=rt,vt=n.pendingProps,Q=f.context,J=a.contextType,B=ur,typeof J=="object"&&J!==null&&(B=Cn(J)),T=a.getDerivedStateFromProps,(J=typeof T=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==vt||Q!==B)&&tg(n,f,r,B),Ba=!1,Q=n.memoizedState,f.state=Q,Bo(n,r,f,u),Io();var at=n.memoizedState;_!==vt||Q!==at||Ba||t!==null&&t.dependencies!==null&&Zl(t.dependencies)?(typeof T=="function"&&(Yf(n,a,T,r),at=n.memoizedState),(rt=Ba||$0(n,a,rt,r,Q,at,B)||t!==null&&t.dependencies!==null&&Zl(t.dependencies))?(J||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,at,B),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,at,B)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),f.props=r,f.state=at,f.context=B,r=rt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Q===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,xr(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ns(n,t.child,null,u),n.child=Ns(n,null,a,u)):gn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=da(t,n,u),t}function mg(t,n,a,r){return Es(),n.flags|=256,gn(t,n,a,r),n.child}var Kf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Jf(t){return{baseLanes:t,cachePool:a0()}}function $f(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function gg(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(ve){if(u?Va(n):ka(),(t=We)?(t=Bv(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:La!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=Zm(t),a.return=n,n.child=a,En=n,We=null)):t=null,t===null)throw Pa(n);return Jh(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(ka(),u=n.mode,f=mu({mode:"hidden",children:f},u),r=Ms(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Jf(a),r.childLanes=$f(t,_,a),n.memoizedState=Kf,ko(null,r)):(Va(n),th(n,f))}var T=t.memoizedState;if(T!==null){var B=T.dehydrated;if(B!==null)return PS(t,n,f,_,r,B,T,a)}return u?(ka(),u=r.fallback,f=n.mode,T=t.child,B=T.sibling,r=oa(T,{mode:"hidden",children:r.children}),r.subtreeFlags=T.subtreeFlags&1206910976,B!==null?u=oa(B,u):(u=Ms(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,ko(null,r),r=n.child,u=t.child.memoizedState,u===null?u=Jf(a):(f=u.cachePool,f!==null?(T=cn._currentValue,f=f.parent!==T?{parent:T,pool:T}:f):f=a0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=$f(t,_,a),n.memoizedState=Kf,ko(t.child,r)):(Va(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function th(t,n){return n=mu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function mu(t,n){return t=Zn(22,t,null,n),t.lanes=0,t}function gu(t,n,a){return Ns(n,t.child,null,a),t=th(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function PS(t,n,a,r,u,f,_,T){if(a)return n.flags&256?(Va(n),n.flags&=-257,gu(t,n,T)):n.memoizedState!==null?(ka(),n.child=t.child,n.flags|=128,null):(ka(),f=u.fallback,_=n.mode,u=mu({mode:"visible",children:u.children},_),f=Ms(f,_,T,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ns(n,t.child,null,T),u=n.child,u.memoizedState=Jf(T),u.childLanes=$f(t,r,T),n.memoizedState=Kf,ko(null,u));if(Va(n),Jh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var B=r.dgst;return r=B,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,No({value:u,source:null,stack:null})),gu(t,n,T)}if(hn||bs(t,n,T,!1),r=(T&t.childLanes)!==0,hn||r){if(Ga.current!==null)return gu(t,n,T);if(r=qe,r!==null&&(u=$(r,T),u!==0&&u!==_.retryLane))throw _.retryLane=u,Ss(t,u),$n(r,t,u),Zf;return Kh(f)||Ou(),gu(t,n,T)}return Kh(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,We=yi(f.nextSibling),En=n,ve=!0,Oa=null,_i=!1,t!==null&&Jm(n,t),n=th(n,u.children),n.flags|=134221824,n)}function vg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),jl(t.return,n,a)}function _g(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&iu(a)===null&&(n=t),t=t.sibling}return n}function vu(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function eh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function nh(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=Nn.current;if(n.flags&128)return Fo(n,_),null;var T=(_&2)!==0;if(T?(_=_&1|2,n.flags|=128):_&=1,Fo(n,_),u==="backwards"&&t!==null?(eh(t),gn(t,n,r,a),eh(t)):gn(t,n,r,a),r=ve?Do:0,!T&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&vg(t,a,n);else if(t.tag===19)vg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=_g(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,eh(n)),vu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&iu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}vu(n,!0,a,null,f,r);break;case"together":vu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=_g(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),vu(n,!1,u,a,f,r)}return n.child}function xg(t,n,a){var r=n.pendingProps;return za(n,n.type,r.value),gn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Wa|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(bs(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function ih(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Zl(t)))}function zS(t,n,a){switch(n.tag){case 3:j(n,n.stateNode.containerInfo),za(n,cn,t.memoizedState.cache),Es();break;case 27:case 5:_t(n);break;case 4:j(n,n.stateNode.containerInfo);break;case 10:za(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Rf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Va(n),n.flags|=128,null;r=bs(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?gg(t,n,a):(Va(n),t=da(t,n,a),t!==null?t.sibling:null)}Va(n);break;case 19:if(n.flags&128)return nh(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(bs(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return nh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Fo(n,Nn.current),r)break;return null;case 22:return n.lanes=0,cg(t,n,a,n.pendingProps);case 24:za(n,cn,t.memoizedState.cache)}return da(t,n,a)}function yg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!ih(t,a)&&(n.flags&128)===0)return hn=!1,zS(t,n,a);hn=(t.flags&131072)!==0}else hn=!1,ve&&(n.flags&1048576)!==0&&Km(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Cs(n.elementType),n.type=t,typeof t=="function")cf(t)?(r=Ls(t,r),n.tag=1,n=pg(null,n,t,r,a)):(n.tag=0,n=Qf(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=og(null,n,t,r,a);break t}else if(u===yt){n.tag=14,n=lg(null,n,t,r,a);break t}else if(u===ft){n.tag=10,n.type=t,n=xg(null,n,a);break t}}throw n=wt(t)||t,Error(s(306,n,""))}}return n;case 0:return Qf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Ls(r,n.pendingProps),pg(t,n,r,u,a);case 3:t:{if(j(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Ef(t,n),Bo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,za(n,cn,r),r!==f.cache&&vf(n,[cn],a,!0),Io(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=mg(t,n,r,a);break t}else if(r!==u){u=mi(Error(s(424)),n),No(u),n=mg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=yi(t.firstChild),En=n,ve=!0,Oa=null,_i=!0,a=c0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Es(),r===u){n=da(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return xr(t,n),t===null?(a=qv(n.type,null,n.pendingProps,null))?n.memoizedState=a:ve||(n.stateNode=Tv(n.type,n.pendingProps,P.current,n)):n.memoizedState=qv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return _t(n),t===null&&ve&&(r=n.stateNode=Gv(n.type,n.pendingProps,P.current),En=n,_i=!0,u=We,Ka(n.type)?($h=u,We=yi(r.firstChild)):We=u),gn(t,n,n.pendingProps.children,a),xr(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&ve&&((u=r=We)&&(r=DM(r,n.type,n.pendingProps,_i),r!==null?(n.stateNode=r,En=n,We=yi(r.firstChild),_i=!1,u=!0):u=!1),u||Pa(n)),_t(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,Xh(u,f)?r=null:_!==null&&Xh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Nf(t,n,bS,null,null,a),Ir._currentValue=u),xr(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&ve&&((t=a=We)&&(a=NM(a,n.pendingProps,_i),a!==null?(n.stateNode=a,En=n,We=null,t=!0):t=!1),t||Pa(n)),null;case 13:return gg(t,n,a);case 4:return j(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ns(n,null,r,a):gn(t,n,r,a),n.child;case 11:return og(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,xr(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return xg(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,As(n),u=Cn(u),r=r(u),n.flags|=1,gn(t,n,r,a),n.child;case 14:return lg(t,n,n.type,n.pendingProps,a);case 15:return ug(t,n,n.type,n.pendingProps,a);case 19:return nh(t,n,a);case 31:return OS(t,n,a);case 22:return cg(t,n,a,n.pendingProps);case 24:return As(n),r=Cn(cn),t===null?(u=yf(),u===null&&(u=qe,f=_f(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Mf(n),za(n,cn,u)):((t.lanes&a)!==0&&(Ef(t,n),Bo(n,null,null,a),Io()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),za(n,cn,r)):(r=f.cache,za(n,cn,r),r!==u.cache&&vf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:ve&&Yl(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:xr(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function ah(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?Zv(n,r):Zv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(ev())t.flags|=8192;else throw Ds=$l,Sf}else t.flags&=-16777217}function Sg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Qv(n))if(ev())t.flags|=8192;else throw Ds=$l,Sf}function _u(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Cl():536870912,t.lanes|=n,Tr|=n)}function Xo(t,n){if(!ve)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function IS(t,n,a){var r=n.pendingProps;switch(df(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(cn),mt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(hr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,mf())),je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(pa(n),f!==null?(je(n),Sg(n,f)):(je(n),ah(n,u,null,r,a))):f?f!==t.memoizedState?(pa(n),je(n),Sg(n,f)):(je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),je(n),ah(n,u,t,r,a)),null;case 27:if(st(n),a=P.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}t=de.current,hr(n)?$m(n):(t=Gv(u,r,a),n.stateNode=t,pa(n))}return je(n),n.subtreeFlags&=-33554433,null;case 5:if(st(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}if(f=de.current,hr(n))$m(n);else{var _=el(P.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[Ut]=n,f[It]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Ln(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return je(n),n.subtreeFlags&=-33554433,ah(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=P.current,hr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=En,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||yv(t.nodeValue,a)),t||Pa(n,!0)}else t=el(t).createTextNode(r),t[Ut]=n,n.stateNode=t}return je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=hr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ut]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),t=!1}else a=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=hr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ut]=n}else Es(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),u=!1}else u=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),_u(n,n.updateQueue),je(n),null);case 4:return mt(),t===null&&Fh(n.stateNode.containerInfo),n.flags|=67108864,je(n),null;case 10:return ca(n.type),je(n),null;case 19:if(Cf(n),r=n.memoizedState,r===null)return je(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Xo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=iu(t),f!==null){for(n.flags|=128,Xo(r,!1),t=f.updateQueue,n.updateQueue=t,_u(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)jm(a,t),a=a.sibling;return Fo(n,Nn.current&1|2),ve&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Du&&(n.flags|=128,u=!0,Xo(r,!1),n.lanes=4194304)}else{if(!u)if(t=iu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,_u(n,t),Xo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!ve)return je(n),null}else 2*Y()-r.renderingStartTime>Du&&a!==536870912&&(n.flags|=128,u=!0,Xo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,f=Nn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||ve?Fo(n,f):(a=f,Nt(Dn,n),Nt(Nn,a),Bn===null&&(Bn=n)),ve&&la(n,r.treeForkCount),t}return je(n),null;case 22:case 23:return ai(n),wf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&_u(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Kt(Rs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(cn),je(n),null;case 25:return null;case 30:return n.flags|=33554432,je(n),null}throw Error(s(156,n.tag))}function BS(t,n){switch(df(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(cn),mt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return st(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Es()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Cf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return mt(),null;case 10:return ca(n.type),null;case 22:case 23:return ai(n),wf(),t!==null&&Kt(Rs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(cn),null;case 25:return null;default:return null}}function Mg(t,n){switch(df(n),n.tag){case 3:ca(cn),mt();break;case 26:case 27:case 5:st(n);break;case 4:mt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Cf(n);break;case 10:ca(n.type);break;case 22:case 23:ai(n),wf(),t!==null&&Kt(Rs);break;case 24:ca(cn)}}function qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(T){Be(n,n.return,T)}}function Xa(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,T=_.destroy;if(T!==void 0){_.destroy=void 0,u=n;var B=a,J=T;try{J()}catch(rt){Be(u,B,rt)}}}r=r.next}while(r!==f)}}catch(rt){Be(n,n.return,rt)}}function Eg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{h0(n,a)}catch(r){Be(t,t.return,r)}}}function Tg(t,n,a){a.props=Ls(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Be(t,n,r)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Nv(f)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);g(t.child,!1,RM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(T){Be(t,n,T)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Be(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Be(t,n,u)}else a.current=null}function xu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Iv(t.stateNode,n[a])}function bg(t){for(var n=t.return;n!==null&&(rh(n)&&Iv(t.stateNode,n.stateNode),!sh(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(rh(n)&&CM(t.stateNode,n.stateNode),!sh(n));)n=n.return}function sh(t){return t.tag===5||t.tag===3||t.tag===27}function rh(t){return t&&t.tag===7&&t.stateNode!==null}function oh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Be(t,t.return,u)}}function lh(t,n,a){try{var r=t.stateNode;cM(r,t.type,a,n),r[It]=n}catch(u){Be(t,t.return,u)}}function Ag(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ka(t.type)||t.tag===4}function uh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Ag(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ka(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ch(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii)),xu(t,r),Ue=!0;else if(u!==4&&(u===27&&(xu(t,r),r=null,Ka(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(ch(t,n,a,r),t=t.sibling;t!==null;)ch(t,n,a,r),t=t.sibling}function yu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),xu(t,r),Ue=!0;else if(u!==4&&(u===27&&(xu(t,r),r=null,Ka(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(yu(t,n,a,r),t=t.sibling;t!==null;)yu(t,n,a,r),t=t.sibling}function wg(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,r,a),n[Ut]=t,n[It]=a}catch(f){Be(t,t.return,f)}}var Su=!1,si=null;function Rg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Su=!0)}var Gi=null;function Cg(){var t=Gi;return Gi=null,t}var Qn=0;function yr(t,n,a,r,u){return Qn=0,Dg(t.child,n,a,r,u)}function Dg(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var T=Wh(_);r.push(T),T.view&&(f=!0)}else f||Wh(_).view&&(f=!0);Su=!0,Cv(_,Qn===0?n:n+"_"+Qn,a),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Dg(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Vi(t,n){for(;t!==null;)t.tag===5?Dv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function Mu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Mu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(yr(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function fh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=sa(r,a),f=ra(r.default,a.paired?r.share:r.enter);f!=="none"?yr(t,u,f,null,!1)?(Mu(t),a.paired||n||Rr(t,r.onEnter)):Vi(t.child,!1):Mu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)fh(t,n),t=t.sibling;else Mu(t)}function hh(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ra(a.default,a.share);if(f!=="none"&&(yr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Rr(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}hh(t)}t=t.sibling}}}function dh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=si!==null?si.get(a):void 0,u=ra(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(yr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,si.delete(a),Rr(t,n.onShare)):Rr(t,n.onExit):Vi(t.child,!1)),si!==null&&hh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)dh(t),t=t.sibling;else si!==null&&hh(t)}function Ng(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&yr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Ng(t);t=t.sibling}}function ph(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}ph(t)}t=t.sibling}}function Eu(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),ph(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Eu(t),t=t.sibling;else ph(t)}function Ug(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ug(t),t=t.sibling}function mh(t,n,a,r,u,f,_){for(var T=!1;n!==null;){if(n.tag===5){var B=n.stateNode;if(f!==null&&Qn<f.length){var J=f[Qn],rt=Wh(B);(J.view||rt.view)&&(T=!0);var vt;if(vt=(t.flags&4)===0)if(rt.clip)vt=!0;else{vt=J.rect;var Q=rt.rect;vt=vt.y!==Q.y||vt.x!==Q.x||vt.height!==Q.height||vt.width!==Q.width}vt&&(t.flags|=4),rt.abs?rt=!J.abs:(J=J.rect,rt=rt.rect,rt=J.height!==rt.height||J.width!==rt.width),rt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&Cv(B,Qn===0?a:a+"_"+Qn,u),T&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(B,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:mh(t,n.child,a,r,u,f,_)&&(T=!0));n=n.sibling}return T}function Lg(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=sa(a,r),f=ra(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var T=t.child;Qn=0,u=mh(r,T,u,u,f,_,!1),(t.flags&4)!==0&&u&&Rr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Lg(t);t=t.sibling}}var Tn=!1,ze=!1,ki=!1,gh=!1,Og=typeof WeakSet=="function"?WeakSet:Set,bn=null,Xi=!1,Wo=!1,Tu=!1,vh=!1;function FS(t,n,a){if(t=t.containerInfo,Vh=Br,t=Bm(t),nf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var T=0,B=-1,J=-1,rt=0,vt=0,Q=t,at=null;e:for(;;){for(var zt;Q!==r||f!==0&&Q.nodeType!==3||(B=T+f),Q!==_||u!==0&&Q.nodeType!==3||(J=T+u),Q.nodeType===3&&(T+=Q.nodeValue.length),(zt=Q.firstChild)!==null;)at=Q,Q=zt;for(;;){if(Q===t)break e;if(at===r&&++rt===f&&(B=T),at===_&&++vt===u&&(J=T),(zt=Q.nextSibling)!==null)break;Q=at,at=Q.parentNode}Q=zt}r=B===-1||J===-1?null:{start:B,end:J}}else r=null}r=r||{start:0,end:0}}else r=null;for(kh={focusedElem:t,selectionRange:r},Br=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&dh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Rg(t),bu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&dh(r),bu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Rg(t),bu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&Ng(t),bu(a))}}si=null}function bu(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Ls(n.type,u);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(T){Be(n,n.return,T)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)Qh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Qh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ra(u.default,u.update),u!=="none"&&yr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function Pg(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&qo(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Be(a,a.return,_)}else{var u=Ls(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Be(a,a.return,_)}}r&64&&Eg(a),r&512&&Hi(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{h0(t,n)}catch(_){Be(a,a.return,_)}}break;case 27:n===null&&r&4&&wg(a);case 26:case 5:qi(t,a),n===null&&r&4&&oh(a),r&512&&Hi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&Fg(t,a);break;case 13:qi(t,a),r&4&&Hg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=KS.bind(null,a),UM(t,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var f=n!==null&&n.memoizedState!==null||ze;n=Tn,u=ze,Tn=r,(ze=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),wi(t,a,r)):qi(t,a),Tn=n,ze=u}break;case 30:qi(t,a),r&512&&Hi(a,a.return);break;case 7:r&512&&Hi(a,a.return);default:qi(t,a)}}function _h(t,n){for(t=t.child;t!==null;)zg(t,n),t=t.sibling}function zg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(B){Be(t,t.return,B)}xh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(B){Be(t,t.return,B)}break;case 18:try{var T=t.stateNode;n?Rv(T,!0):Rv(t.stateNode,!1)}catch(B){Be(t,t.return,B)}break;case 22:case 23:t.memoizedState===null&&_h(t,n);break;default:_h(t,n)}}function xh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:zg(a,r);break t;case 22:a.memoizedState===null&&xh(a,r);break t;default:xh(a,r)}}t=t.sibling}}function Ig(t){var n=t.alternate;n!==null&&(t.alternate=null,Ig(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&ye(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Kn=!1;function bi(t,n,a){for(a=a.child;a!==null;)Bg(t,n,a),a=a.sibling}function Bg(t,n,a){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:ze||Un(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!ze&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:ze||Un(a,n),Yo(a);var r=tn,u=Kn;Ka(a.type)&&(tn=a.stateNode,Kn=!1),bi(t,n,a),Vv(a.stateNode,a.type,a.memoizedProps),tn=r,Kn=u;break;case 5:ze||Un(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),r=tn,u=Kn,tn=null,bi(t,n,a),tn=r,Kn=u,tn!==null)if(Kn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Ue=!0}catch(f){Be(a,n,f)}else try{tn.removeChild(a.stateNode),Ue=!0}catch(f){Be(a,n,f)}break;case 18:tn!==null&&(Kn?(t=tn,wv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Fr(t)):wv(tn,a.stateNode));break;case 4:r=tn,u=Kn,tn=a.stateNode.containerInfo,Kn=!0,bi(t,n,a),tn=r,Kn=u;break;case 0:case 11:case 14:case 15:Xa(2,a,n),ze||Xa(4,a,n),bi(t,n,a);break;case 1:ze||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Tg(a,n,r)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:ze=(r=ze)||a.memoizedState!==null,bi(t,n,a),ze=r;break;case 30:Un(a,n),bi(t,n,a);break;case 7:ze||Un(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function Fg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Fr(t)}catch(a){Be(n,n.return,a)}}}function Hg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Fr(t)}catch(a){Be(n,n.return,a)}}function HS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Og),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Og),n;default:throw Error(s(435,t.tag))}}function Au(t,n){var a=HS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=JS.bind(null,t,r);r.then(u,u)}})}function qn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],_=t,T=n,B=T;t:for(;B!==null;){switch(B.tag){case 27:if(Ka(B.type)){tn=B.stateNode,Kn=!1;break t}break;case 5:tn=B.stateNode,Kn=!1;break t;case 3:case 4:tn=B.stateNode.containerInfo,Kn=!0;break t}B=B.return}if(tn===null)throw Error(s(160));Bg(_,T,f),tn=null,Kn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Gg(n,t,a),n=n.sibling}var Ai=null;function Gg(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}qn(n,t,a),Yn(t),u&4&&(Xa(3,t,t.return),qo(3,t),Xa(5,t,t.return));break;case 1:qn(n,t,a),Yn(t),u&512&&(ze||r===null||Un(r,r.return)),u&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ai,qn(n,t,a),Yn(t),u&512&&(ze||r===null||Un(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=Tv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ye]||r[Ut]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Ln(r,n,a),r[Ut]=t,Qe(r),n=r;break t;case"link":if(f=jv("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;case"meta":if(f=jv("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ut]=t,Qe(r),n=r}t.stateNode=n}else Tn||id(f,t.type,t.stateNode);else t.stateNode=Wv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||ze||n.parentNode.removeChild(n)):u.count--,a===null?Tn||id(f,t.type,t.stateNode):Wv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&lh(t,t.memoizedProps,r.memoizedProps);break;case 27:qn(n,t,a),Yn(t),u&512&&(ze||r===null||Un(r,r.return)),r!==null&&u&4&&lh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ki,ki=!1,qn(n,t,a),ki=f,Yn(t),u&512&&(ze||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{nr(n,""),Ue=!0}catch(rt){Be(t,t.return,rt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,lh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(gh=!0);break;case 6:if(qn(n,t,a),Yn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(rt){Be(t,t.return,rt)}}break;case 3:if(Ue=!1,Gu=null,f=Ai,Ai=nl(n.containerInfo),qn(n,t,a),Ai=f,Yn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Fr(n.containerInfo)}catch(rt){Be(t,t.return,rt)}gh&&(gh=!1,Vg(t)),Ue=!1;break;case 4:u=ki,ki=Tn,r=lm(),f=Ai,Ai=nl(t.stateNode.containerInfo),qn(n,t,a),Yn(t),Ai=f,Ue&&Wo&&(Tu=!0),Ue=r,ki=u;break;case 12:qn(n,t,a),Yn(t);break;case 31:qn(n,t,a),Yn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Au(t,n)));break;case 13:qn(n,t,a),Yn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Cu=Y()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Au(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var T=Tn,B=ze,J=ki;Tn=T||f,ki=J||f,ze=B||_,qn(n,t,a),ze=B,ki=J,Tn=T,Yn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||Tn||ze||(n=_||ze,a=Tn,r=ze,Tn=f||Tn,ze=n,qa(t,2),Tn=a,ze=r),!f&&ki||_h(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Au(t,a))));break;case 19:qn(n,t,a),Yn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Au(t,n)));break;case 30:u&512&&(ze||r===null||Un(r,r.return)),u=lm(),f=Wo,_=(a&335544064)===a,T=t.memoizedProps,Wo=_&&ra(T.default,T.update)!=="none",qn(n,t,a),Yn(t),_&&r!==null&&Ue&&(t.flags|=4),Wo=f,Ue=u;break;case 21:break;case 7:u&512&&(ze||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:qn(n,t,a),Yn(t)}}function Yn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(Ag(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(rh(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(sh(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var T=a.stateNode,B=uh(t);yu(t,B,T,_);break;case 5:var J=a.stateNode;a.flags&32&&(nr(J,""),a.flags&=-33);var rt=uh(t);yu(t,rt,J,_);break;case 3:case 4:var vt=a.stateNode.containerInfo,Q=uh(t);ch(t,Q,vt,_);break;default:throw Error(s(161))}}catch(at){Be(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Vg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Vg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Br=!0,n.reset(),Br=!1),t=t.sibling}}function Sr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)kg(n,t),n=n.sibling;else Lg(n)}function kg(t,n){var a=t.alternate;if(a===null)fh(t,!1);else switch(t.tag){case 3:if(vh=Xi=!1,Cg(),Sr(n,t),!Xi&&!Tu){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Dv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vh=!0}Gi=null;break;case 5:Sr(n,t);break;case 4:r=Xi,Xi=!1,Sr(n,t),Xi&&(Tu=!0),Xi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?fh(t,!1):Sr(n,t));break;case 30:r=Xi,u=Cg(),Xi=!1,Sr(n,t),Xi&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=sa(f,_),_=sa(a.memoizedProps,_);var T=ra(f.default,f.update);T==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Qn=0,n=mh(t,a,n,_,T,f,!0),Qn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rr(t,t.memoizedProps.onUpdate),Gi=u):u!==null&&(u.push.apply(u,Gi),Gi=u),Xi=(t.flags&32)!==0?!0:r;break;default:Sr(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Pg(t,n.alternate,n),n=n.sibling}function qa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:Xa(4,a,a.return),qa(a,r);break;case 1:Un(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Tg(a,a.return,u),qa(a,r);break;case 27:(r&2)!==0&&Vv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),qa(a,r);break;case 6:Yo(a);break;case 26:Un(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||ze||u.parentNode.removeChild(u),qa(a,r);break;case 22:a.memoizedState===null&&qa(a,r);break;case 30:Un(a,a.return),qa(a,r);break;case 7:Un(a,a.return);default:qa(a,r)}t=t.sibling}}function wi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags,T=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:wi(u,f,a),qo(4,f);break;case 1:if(wi(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(rt){Be(r,r.return,rt)}if(r=f,u=r.updateQueue,u!==null){var B=r.stateNode;try{var J=u.shared.hiddenCallbacks;if(J!==null)for(u.shared.hiddenCallbacks=null,u=0;u<J.length;u++)f0(J[u],B)}catch(rt){Be(r,r.return,rt)}}T&&_&64&&Eg(f),Hi(f,f.return);break;case 27:(a&2)!==0&&wg(f);case 5:f.tag!==5&&f.tag!==27||bg(f),wi(u,f,a),T&&r===null&&_&4&&oh(f),Hi(f,f.return);break;case 6:bg(f);break;case 26:B=f.stateNode,f.memoizedState!==null||B===null||Tn||id(nl(B.ownerDocument),f.type,B),wi(u,f,a),T&&r===null&&_&4&&oh(f),Hi(f,f.return);break;case 12:wi(u,f,a);break;case 31:wi(u,f,a),T&&_&4&&Fg(u,f);break;case 13:wi(u,f,a),T&&_&4&&Hg(u,f);break;case 22:f.memoizedState===null&&wi(u,f,a),Hi(f,f.return);break;case 30:wi(u,f,a),Hi(f,f.return);break;case 7:Hi(f,f.return);default:wi(u,f,a)}n=n.sibling}}function yh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Uo(a))}function Sh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Uo(t))}function xi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)Xg(t,n,a,r),n=n.sibling;else u&&Ug(n)}function Xg(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Eu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:xi(t,n,a,r),f&2048&&qo(9,n);break;case 1:xi(t,n,a,r);break;case 3:xi(t,n,a,r),u&&vh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Uo(f)));break;case 12:if(f&2048){xi(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,T=_.id,B=_.onPostCommit;typeof B=="function"&&B(T,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(J){Be(n,n.return,J)}}else xi(t,n,a,r);break;case 31:xi(t,n,a,r);break;case 13:xi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,T=n.alternate,n.memoizedState!==null?(u&&T!==null&&T.memoizedState===null&&Eu(T),_._visibility&2?xi(t,n,a,r):jo(t,n)):(u&&T!==null&&T.memoizedState!==null&&Eu(n),_._visibility&2?xi(t,n,a,r):(_._visibility|=2,Mr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&yh(T,n);break;case 24:xi(t,n,a,r),f&2048&&Sh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Vi(f.child,!0),Vi(n.child,!0))),xi(t,n,a,r);break;default:xi(t,n,a,r)}}function Mr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,T=a,B=r,J=_.flags;switch(_.tag){case 0:case 11:case 15:Mr(f,_,T,B,u),qo(8,_);break;case 23:break;case 22:var rt=_.stateNode;_.memoizedState!==null?rt._visibility&2?Mr(f,_,T,B,u):jo(f,_):(rt._visibility|=2,Mr(f,_,T,B,u)),u&&J&2048&&yh(_.alternate,_);break;case 24:Mr(f,_,T,B,u),u&&J&2048&&Sh(_.alternate,_);break;default:Mr(f,_,T,B,u)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:jo(a,r),u&2048&&yh(r.alternate,r);break;case 24:jo(a,r),u&2048&&Sh(r.alternate,r);break;default:jo(a,r)}n=n.sibling}}var Os=8192;function Ps(t,n,a){if(t.subtreeFlags&Os)for(t=t.child;t!==null;)qg(t,n,a),t=t.sibling}function qg(t,n,a){switch(t.tag){case 26:Ps(t,n,a),t.flags&Os&&(t.memoizedState!==null?YM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Jv(a,t)));break;case 5:Ps(t,n,a),t.flags&Os&&(t=t.stateNode,(n&335544128)===n&&Jv(a,t));break;case 3:case 4:var r=Ai;Ai=nl(t.stateNode.containerInfo),Ps(t,n,a),Ai=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Os,Os=16777216,Ps(t,n,a),Os=r):Ps(t,n,a));break;case 30:if((t.flags&Os)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(r,u)}Ps(t,n,a);break;default:Ps(t,n,a)}}function Yg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Zo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,jg(r,t)}Yg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Wg(t),t=t.sibling}function Wg(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&Xa(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,wu(t)):Zo(t);break;default:Zo(t)}}function wu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,jg(r,t)}Yg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:Xa(8,n,n.return),wu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,wu(n));break;default:wu(n)}t=t.sibling}}function jg(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:Xa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var u=r.sibling,f=r.return;if(Ig(r),r===a){bn=null;break t}if(u!==null){u.return=f,bn=u;break t}bn=f}}}var GS={getCacheForType:function(t){var n=Cn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(cn).controller.signal}},VS=typeof WeakMap=="function"?WeakMap:Map,Oe=0,qe=null,Se=null,Te=0,Ie=0,ri=null,Ya=!1,Er=!1,Mh=!1,ma=0,rn=0,Wa=0,zs=0,Ru=0,oi=0,Tr=0,Qo=null,Jn=null,Eh=!1,Cu=0,Zg=0,Du=1/0,Nu=null,ja=null,nn=0,Ri=null,Is=null,Yi=0,Th=0,bh=null,Qg=null,br=null,Ar=null,wr=null,Ko=0,Uu=null;function li(){return(Oe&2)!==0&&Te!==0?Te&-Te:At.T!==null?Ph():tt()}function Kg(){if(oi===0)if((Te&536870912)===0||ve){var t=vs;vs<<=1,(vs&3932160)===0&&(vs=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function Rr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Nv(sa(t.memoizedProps,a))),Ar===null&&(Ar=[]),Ar.push(n.bind(null,r))}}function $n(t,n,a){(t===qe&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)&&(Cr(t,0),Za(t,Te,oi,!1)),_s(t,a),((Oe&2)===0||t!==qe)&&(t===qe&&((Oe&2)===0&&(zs|=a),rn===4&&Za(t,Te,oi,!1)),Wi(t))}function Jg(t,n,a){if((Oe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Ca(t,n),u=r?qS(t,n):wh(t,n,!0),f=r;do{if(u===0){Er&&!r&&Za(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!kS(a)){u=wh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var T=t;u=Qo;var B=T.current.memoizedState.isDehydrated;if(B&&(Cr(T,_).flags|=256),_=wh(T,_,!1),_!==2&&_!==6){if(Mh&&!B){T.errorRecoveryDisabledLanes|=f,zs|=f,u=4;break t}f=Jn,Jn=u,f!==null&&(Jn===null?Jn=f:Jn.push.apply(Jn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Cr(t,0),Za(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:Za(r,n,oi,!Ya);break t;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Cu+300-Y(),10<u)){if(Za(r,n,oi,!Ya),ea(r,0,!0)!==0)break t;Yi=n,r.timeoutHandle=Yh($g.bind(null,r,a,Jn,Nu,Eh,n,oi,zs,Tr,Ya,f,"Throttled",-0,0),u);break t}$g(r,a,Jn,Nu,Eh,n,oi,zs,Tr,Ya,f,null,-0,0)}}break}while(!0);Wi(t)}function $g(t,n,a,r,u,f,_,T,B,J,rt,vt,Q,at){t.timeoutHandle=-1;var zt=n.subtreeFlags,Wt=(f&335544064)===f;if(vt=null,(Wt||zt&8192||(zt&16785408)===16785408)&&(vt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},si=null,qg(n,f,vt),Wt&&(zt=vt,Wt=t.containerInfo,Wt=(Wt.nodeType===9?Wt:Wt.ownerDocument).__reactViewTransition,Wt!=null&&(zt.count++,zt.waitingForViewTransition=!0,zt=sl.bind(zt),Wt.finished.then(zt,zt))),zt=(f&62914560)===f?Cu-Y():(f&4194048)===f?Zg-Y():0,zt=WM(vt,zt),zt!==null)){Yi=f,t.cancelPendingCommit=zt(ov.bind(null,t,n,f,a,r,u,_,T,B,J,rt,vt,null,Q,at)),Za(t,f,_,!J);return}ov(t,n,f,a,r,u,_,T,B,J,rt,vt)}function kS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ii(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Za(t,n,a,r){n=xo(t,n),n&=~Ru,n&=~zs,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-zn(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Dl(t,a,n)}function Lu(){return(Oe&6)===0?(Jo(0),!1):!0}function Ah(){if(Se!==null){if(Ie===0)var t=Se.return;else t=Se,ua=Ts=null,Of(t),mr=null,Po=0,t=Se;for(;t!==null;)Mg(t.alternate,t),t=t.return;Se=null}}function Cr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,dM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,Ah(),qe=t,Se=a=oa(t.current,null),Te=n,Ie=0,ri=null,Ya=!1,Er=Ca(t,n),Mh=!1,Tr=oi=Ru=zs=Wa=rn=0,Jn=Qo=null,Eh=!1,ma=xo(t,n),Gl(),a}function tv(t,n){fe=null,At.H=hu,n===pr||n===Jl?(n=o0(),Ie=3):n===Sf?(n=o0(),Ie=4):Ie=n===Zf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Se===null&&(rn=1,du(t,mi(n,t.current)))}function ev(){var t=Dn.current;return t===null?!0:(Te&4194048)===Te?Bn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Bn:!1}function nv(){var t=At.H;return At.H=hu,t===null?hu:t}function iv(){var t=At.A;return At.A=GS,t}function Ou(){rn=4,Ya||(Te&4194048)!==Te&&Dn.current!==null||(Er=!0),(Wa&134217727)===0&&(zs&134217727)===0||qe===null||Za(qe,Te,oi,!1)}function wh(t,n,a){var r=Oe;Oe|=2;var u=nv(),f=iv();(qe!==t||Te!==n)&&(Nu=null,Cr(t,n)),n=!1;var _=rn;t:do try{if(Ie!==0&&Se!==null){var T=Se,B=ri;switch(Ie){case 8:Ah(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var J=Ie;if(Ie=0,ri=null,Dr(t,T,B,J),a&&Er){_=0;break t}break;default:J=Ie,Ie=0,ri=null,Dr(t,T,B,J)}}XS(),_=rn;break}catch(rt){tv(t,rt)}while(!0);return n&&t.shellSuspendCounter++,ua=Ts=null,Oe=r,At.H=u,At.A=f,Se===null&&(qe=null,Te=0,Gl()),_}function XS(){for(;Se!==null;)av(Se)}function qS(t,n){var a=Oe;Oe|=2;var r=nv(),u=iv();qe!==t||Te!==n?(Nu=null,Du=Y()+500,Cr(t,n)):Er=Ca(t,n);t:do try{if(Ie!==0&&Se!==null){n=Se;var f=ri;e:switch(Ie){case 1:Ie=0,ri=null,Dr(t,n,f,1);break;case 2:case 9:if(s0(f)){Ie=0,ri=null,sv(n);break}n=function(){Ie!==2&&Ie!==9||qe!==t||(Ie=7),Wi(t)},f.then(n,n);break t;case 3:Ie=7;break t;case 4:Ie=5;break t;case 7:s0(f)?(Ie=0,ri=null,sv(n)):(Ie=0,ri=null,Dr(t,n,f,7));break;case 5:var _=null;switch(Se.tag){case 26:_=Se.memoizedState;case 5:case 27:var T=Se;if(_?Qv(_):T.stateNode.complete){Ie=0,ri=null;var B=T.sibling;if(B!==null)Se=B;else{var J=T.return;J!==null?(Se=J,Pu(J)):Se=null}break e}}Ie=0,ri=null,Dr(t,n,f,5);break;case 6:Ie=0,ri=null,Dr(t,n,f,6);break;case 8:Ah(),rn=6;break t;default:throw Error(s(462))}}YS();break}catch(rt){tv(t,rt)}while(!0);return ua=Ts=null,At.H=r,At.A=u,Oe=a,Se!==null?0:(qe=null,Te=0,Gl(),rn)}function YS(){for(;Se!==null&&!le();)av(Se)}function av(t){var n=yg(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Pu(t):Se=n}function sv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=dg(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=dg(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Of(n);var r=n;r===En&&(ve?(Wl(r),r.tag===5&&r.stateNode!=null&&(We=r.stateNode)):(Wl(r),ve=!0));default:Mg(a,n),n=Se=jm(n,ma),n=yg(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Pu(t):Se=n}function Dr(t,n,a,r){ua=Ts=null,Of(n),mr=null,Po=0;var u=n.return;try{if(LS(t,u,n,a,Te)){rn=1,du(t,mi(a,t.current)),Se=null;return}}catch(f){if(u!==null)throw Se=u,f;rn=1,du(t,mi(a,t.current)),Se=null;return}n.flags&32768?(ve||r===1?t=!0:Er||(Te&536870912)!==0?t=!1:(Ya=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),rv(n,t)):Pu(n)}function Pu(t){var n=t;do{if((n.flags&32768)!==0){rv(n,Ya);return}t=n.return;var a=IS(n.alternate,n,ma);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);rn===0&&(rn=5)}function rv(t,n){do{var a=BS(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);rn=6,Se=null}function ov(t,n,a,r,u,f,_,T,B,J,rt,vt){t.cancelPendingCommit=null;do zu();while(nn!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===qe&&(Se=qe=null,Te=0),Is=n,Ri=t,Yi=a,bh=u,Qg=r,WS(t,n,a,_,T,B,vt)}}function WS(t,n,a,r,u,f,_){var T=n.lanes|n.childLanes;if(Th=T,T|=lf,Bc(t,a,T,r,u,f),Ar=null,(a&335544064)===a?(wr=SS(t),r=10262):(wr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,$S(Gt,function(){return Nh(),null})):(t.callbackNode=null,t.callbackPriority=0),Su=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null,u=Dt.p,Dt.p=2,f=Oe,Oe|=4;try{FS(t,n,a)}finally{Oe=f,Dt.p=u,At.T=r}}nn=1,Su?br=xM(_,t.containerInfo,wr,Rh,Ch,ZS,Dh,Nh,jS):(Rh(),Ch(),Dh())}function jS(t){if(nn!==0){var n=Ri.onRecoverableError;n(t,{componentStack:null})}}function ZS(){nn===3&&(nn=0,kg(Is,Ri),nn=4)}function Rh(){if(nn===1){nn=0;var t=Ri,n=Is,a=Yi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null;var u=Dt.p;Dt.p=2;var f=Oe;Oe|=4;try{Wo=Tu=!1,Gg(n,t,a),a=kh;var _=Bm(t.containerInfo),T=a.focusedElem,B=a.selectionRange;if(_!==T&&T&&T.ownerDocument&&Im(T.ownerDocument.documentElement,T)){if(B!==null&&nf(T)){var J=B.start,rt=B.end;if(rt===void 0&&(rt=J),"selectionStart"in T)T.selectionStart=J,T.selectionEnd=Math.min(rt,T.value.length);else{var vt=T.ownerDocument||document,Q=vt&&vt.defaultView||window;if(Q.getSelection){var at=Q.getSelection(),zt=T.textContent.length,Wt=Math.min(B.start,zt),he=B.end===void 0?Wt:Math.min(B.end,zt);!at.extend&&Wt>he&&(_=he,he=Wt,Wt=_);var K=zm(T,Wt),V=zm(T,he);if(K&&V&&(at.rangeCount!==1||at.anchorNode!==K.node||at.anchorOffset!==K.offset||at.focusNode!==V.node||at.focusOffset!==V.offset)){var nt=vt.createRange();nt.setStart(K.node,K.offset),at.removeAllRanges(),Wt>he?(at.addRange(nt),at.extend(V.node,V.offset)):(nt.setEnd(V.node,V.offset),at.addRange(nt))}}}}for(vt=[],at=T;at=at.parentNode;)at.nodeType===1&&vt.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof T.focus=="function"&&T.focus(),T=0;T<vt.length;T++){var gt=vt[T];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}Br=!!Vh,kh=Vh=null}finally{Oe=f,Dt.p=u,At.T=r}}t.current=n,nn=2}}function Ch(){if(nn===2){nn=0;var t=Ri,n=Is,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var r=Dt.p;Dt.p=2;var u=Oe;Oe|=4;try{Pg(t,n.alternate,n)}finally{Oe=u,Dt.p=r,At.T=a}}nn=3}}function Dh(){if(nn===4||nn===3){nn=0;var t=br;br=null,Pe();var n=Ri,a=Is,r=Yi,u=Qg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?nn=5:(nn=0,Is=Ri=null,lv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(ja=null),ut(r),a=a.stateNode,Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=At.T,f=Dt.p,Dt.p=2,At.T=null;try{for(var _=n.onRecoverableError,T=0;T<u.length;T++){var B=u[T];_(B.value,{componentStack:B.stack})}}finally{At.T=a,Dt.p=f}}if(u=Ar,_=wr,wr=null,u!==null&&(Ar=null,_===null&&(_=[]),t!==null))for(B=0;B<u.length;B++)a=(0,u[B])(_),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&zu(),Wi(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Uu?Ko++:(Ko=0,Uu=n):(Ko=0,Uu=null),Jo(0)}}function lv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Uo(n)))}function zu(){return br!==null&&(br.skipTransition(),br=null),Rh(),Ch(),Dh(),Nh()}function Nh(){if(nn!==5)return!1;var t=Ri,n=Th;Th=0;var a=ut(Yi),r=At.T,u=Dt.p;try{Dt.p=32>a?32:a,At.T=null,a=bh,bh=null;var f=Ri,_=Yi;if(nn=0,Is=Ri=null,Yi=0,(Oe&6)!==0)throw Error(s(331));var T=Oe;if(Oe|=4,Wg(f.current),Xg(f,f.current,_,a),Oe=T,Jo(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{Dt.p=u,At.T=r,lv(t,n)}}function uv(t,n,a){n=mi(a,n),n=jf(t.stateNode,n,2),t=Ha(t,n,2),t!==null&&(_s(t,2),Wi(t))}function Be(t,n,a){if(t.tag===3)uv(t,t,a);else for(;n!==null;){if(n.tag===3){uv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ja===null||!ja.has(r))){t=mi(a,t),a=sg(2),r=Ha(n,a,2),r!==null&&(rg(a,r,n,t),_s(r,2),Wi(r));break}}n=n.return}}function Uh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new VS;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(Mh=!0,u.add(a),t=QS.bind(null,t,n,a),n.then(t,t))}function QS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,qe===t&&(Te&a)===a&&((rn===4||rn===3&&(Te&62914560)===Te&&300>Y()-Cu)&&(Oe&2)===0?Cr(t,0):Ru|=a,Tr===Te&&(Tr=0)),Wi(t)}function cv(t,n){n===0&&(n=Cl()),t=Ss(t,n),t!==null&&(_s(t,n),Wi(t))}function KS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),cv(t,a)}function JS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),cv(t,a)}function $S(t,n){return kt(t,n)}var Nr=null,Ur=null,Lh=!1,Iu=!1,Oh=!1,Qa=0;function Wi(t){t!==Ur&&t.next===null&&(Ur===null?Nr=Ur=t:Ur=Ur.next=t),Iu=!0,Lh||(Lh=!0,eM())}function Jo(t,n){if(!Oh&&Iu){Oh=!0;do for(var a=!1,r=Nr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,T=r.pingedLanes;f=(1<<31-zn(42|t)+1)-1,f&=u&~(_&~T),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,pv(r,f))}else f=Te,f=ea(r,r===qe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ca(r,f)||(a=!0,pv(r,f));r=r.next}while(a);Oh=!1}}function tM(){fv()}function fv(){Iu=Lh=!1;var t=0;Qa!==0&&hM()&&(t=Qa);for(var n=Y(),a=null,r=Nr;r!==null;){var u=r.next,f=hv(r,n);f===0?(r.next=null,a===null?Nr=u:a.next=u,u===null&&(Ur=a)):(a=r,(t!==0||(f&3)!==0)&&(Iu=!0)),r=u}nn!==0&&nn!==5||Jo(t),Qa!==0&&(Qa=0)}function hv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-zn(f),T=1<<_,B=u[_];B===-1?((T&a)===0||(T&r)!==0)&&(u[_]=Ic(T,n)):B<=n&&(t.expiredLanes|=T),f&=~T}if(n=qe,a=Te,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(Ie===2||Ie===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&pe(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Ca(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&pe(r),ut(a)){case 2:case 8:a=xt;break;case 32:a=Gt;break;case 268435456:a=ue;break;default:a=Gt}return r=dv.bind(null,t),a=kt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&pe(r),t.callbackPriority=2,t.callbackNode=null,2}function dv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(zu()&&t.callbackNode!==a)return null;var r=Te;return r=ea(t,t===qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Jg(t,r,n),hv(t,Y()),t.callbackNode!=null&&t.callbackNode===a?dv.bind(null,t):null)}function pv(t,n){if(zu())return null;Jg(t,n,!0)}function eM(){pM(function(){(Oe&6)!==0?kt(ht,tM):fv()})}function Ph(){if(Qa===0){var t=ws;t===0&&(t=gs,gs<<=1,(gs&261888)===0&&(gs=256)),Qa=t}return Qa}function mv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ll(t)}function nM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=mv((u[It]||null).action),_=r.submitter;_&&(n=(n=_[It]||null)?mv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var T=new Il("action","action",null,r,u);t.push({event:T,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Qa!==0){var B=new FormData(u,_);kf(a,{pending:!0,data:B,method:u.method,action:f},null,B)}}else typeof f=="function"&&(T.preventDefault(),B=new FormData(u,_),kf(a,{pending:!0,data:B,method:u.method,action:f},f,B))},currentTarget:u}]})}}for(var zh=0;zh<of.length;zh++){var Ih=of[zh],iM=Ih.toLowerCase(),aM=Ih[0].toUpperCase()+Ih.slice(1);Ti(iM,"on"+aM)}Ti(Gm,"onAnimationEnd"),Ti(Vm,"onAnimationIteration"),Ti(km,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(dS,"onTransitionRun"),Ti(pS,"onTransitionStart"),Ti(mS,"onTransitionCancel"),Ti(Xm,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function gv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var T=r[_],B=T.instance,J=T.currentTarget;if(T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=J;try{f(u)}catch(rt){Hl(rt)}u.currentTarget=null,f=B}else for(_=0;_<r.length;_++){if(T=r[_],B=T.instance,J=T.currentTarget,T=T.listener,B!==f&&u.isPropagationStopped())break t;f=T,u.currentTarget=J;try{f(u)}catch(rt){Hl(rt)}u.currentTarget=null,f=B}}}}function Me(t,n){var a=n[se];a===void 0&&(a=n[se]=new Set);var r=t+"__bubble";a.has(r)||(vv(n,t,2,!1),a.add(r))}function Bh(t,n,a){var r=0;n&&(r|=4),vv(a,t,r,n)}var Bu="_reactListening"+Math.random().toString(36).slice(2);function Fh(t){if(!t[Bu]){t[Bu]=!0,Da.forEach(function(a){a!=="selectionchange"&&(sM.has(a)||Bh(a,!1,t),Bh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Bu]||(n[Bu]=!0,Bh("selectionchange",!1,n))}}function vv(t,n,a,r){switch(r_(n)){case 2:var u=KM;break;case 8:u=JM;break;default:u=sd}a=u.bind(null,n,a,t),u=void 0,!Yc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Hh(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var T=r.stateNode.containerInfo;if(T===u)break;if(_===4)for(_=r.return;_!==null;){var B=_.tag;if((B===3||B===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;T!==null;){if(_=Zt(T),_===null)return;if(B=_.tag,B===5||B===6||B===26||B===27){r=f=_;continue t}T=T.parentNode}}r=r.return}vm(function(){var J=f,rt=Xc(a),vt=[];t:{var Q=qm.get(t);if(Q!==void 0){var at=Il,zt=t;switch(t){case"keypress":if(Pl(a)===0)break t;case"keydown":case"keyup":at=ky;break;case"focusin":zt="focus",at=Qc;break;case"focusout":zt="blur",at=Qc;break;case"beforeblur":case"afterblur":at=Qc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Ny;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=jy;break;case Gm:case Vm:case km:at=Oy;break;case Xm:at=Qy;break;case"scroll":case"scrollend":at=Cy;break;case"wheel":at=Jy;break;case"copy":case"cut":case"paste":at=zy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Mm;break;case"submit":at=Yy;break;case"toggle":case"beforetoggle":at=tS}var Wt=(n&4)!==0,he=!Wt&&(t==="scroll"||t==="scrollend"),K=Wt?Q!==null?Q+"Capture":null:Q;Wt=[];for(var V=J,nt;V!==null;){var gt=V;if(nt=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||nt===null||K===null||(gt=So(V,K),gt!=null&&Wt.push(tl(V,gt,nt))),he)break;V=V.return}0<Wt.length&&(Q=new at(Q,zt,null,a,rt),vt.push({event:Q,listeners:Wt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",Q=t==="mouseout"||t==="pointerout",at&&a!==kc&&(zt=a.relatedTarget||a.fromElement)&&(Zt(zt)||zt[ne]))break t;(Q||at)&&(zt=rt.window===rt?rt:(at=rt.ownerDocument)?at.defaultView||at.parentWindow:window,Q?(at=a.relatedTarget||a.toElement,Q=J,at=at?Zt(at):null,at!==null&&(he=c(at),Wt=at.tag,at!==he||Wt!==5&&Wt!==27&&Wt!==6)&&(at=null)):(Q=null,at=J),Q!==at&&(Wt=ym,gt="onMouseLeave",K="onMouseEnter",V="mouse",(t==="pointerout"||t==="pointerover")&&(Wt=Mm,gt="onPointerLeave",K="onPointerEnter",V="pointer"),he=Q==null?zt:Ee(Q),nt=at==null?zt:Ee(at),zt=new Wt(gt,V+"leave",Q,a,rt),zt.target=he,zt.relatedTarget=nt,gt=null,Zt(rt)===J&&(Wt=new Wt(K,V+"enter",at,a,rt),Wt.target=nt,Wt.relatedTarget=he,gt=Wt),he=gt,Wt=Q&&at?I(Q,at,rM):null,Q!==null&&_v(vt,zt,Q,Wt,!1),at!==null&&he!==null&&_v(vt,he,at,Wt,!0)))}t:{if(Q=J?Ee(J):window,at=Q.nodeName&&Q.nodeName.toLowerCase(),at==="select"||at==="input"&&Q.type==="file")var qt=Dm;else if(Rm(Q))if(Nm)qt=cS;else{qt=lS;var be=oS}else at=Q.nodeName,!at||at.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?J&&Vc(J.elementType)&&(qt=Dm):qt=uS;if(qt&&(qt=qt(t,J))){Cm(vt,qt,a,rt);break t}be&&be(t,Q,J)}switch(be=J?Ee(J):window,t){case"focusin":(Rm(be)||be.contentEditable==="true")&&(rr=be,af=J,Co=null);break;case"focusout":Co=af=rr=null;break;case"mousedown":sf=!0;break;case"contextmenu":case"mouseup":case"dragend":sf=!1,Fm(vt,a,rt);break;case"selectionchange":if(hS)break;case"keydown":case"keyup":Fm(vt,a,rt)}var Qt;if(Jc)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else sr?Am(t,a)&&(ie="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ie="onCompositionStart");ie&&(Em&&a.locale!=="ko"&&(sr||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&sr&&(Qt=_m()):(Na=rt,Wc="value"in Na?Na.value:Na.textContent,sr=!0)),be=Fu(J,ie),0<be.length&&(ie=new Sm(ie,t,null,a,rt),vt.push({event:ie,listeners:be}),Qt?ie.data=Qt:(Qt=wm(a),Qt!==null&&(ie.data=Qt)))),(Qt=nS?iS(t,a):aS(t,a))&&(ie=Fu(J,"onBeforeInput"),0<ie.length&&(be=new Sm("onBeforeInput","beforeinput",null,a,rt),vt.push({event:be,listeners:ie}),be.data=Qt)),nM(vt,t,J,a,rt)}gv(vt,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Fu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=So(t,a),u!=null&&r.unshift(tl(t,u,f)),u=So(t,n),u!=null&&r.push(tl(t,u,f))),t.tag===3)return r;t=t.return}return[]}function rM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function _v(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var T=a,B=T.alternate,J=T.stateNode;if(T=T.tag,B!==null&&B===r)break;T!==5&&T!==26&&T!==27||J===null||(B=J,u?(J=So(a,f),J!=null&&_.unshift(tl(a,J,B))):u||(J=So(a,f),J!=null&&_.push(tl(a,J,B)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var oM=/\r\n?/g,lM=/\u0000|\uFFFD/g;function xv(t){return(typeof t=="string"?t:""+t).replace(oM,`
`).replace(lM,"")}function yv(t,n){return n=xv(n),xv(t)===n}function Fe(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||nr(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&nr(t,""+r);else return;break;case"className":Ul(t,"class",r);break;case"tabIndex":Ul(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ul(t,a,r);break;case"style":mm(t,r,f);return;case"data":if(n!=="object"){Ul(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ll(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Fe(t,n,"name",u.name,u,null),Fe(t,n,"formEncType",u.formEncType,u,null),Fe(t,n,"formMethod",u.formMethod,u,null),Fe(t,n,"formTarget",u.formTarget,u,null)):(Fe(t,n,"encType",u.encType,u,null),Fe(t,n,"method",u.method,u,null),Fe(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ll(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ii);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ll(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),Nl(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Nl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wy.get(a)||a,Nl(t,a,r);else return}Ue=!0}function Gh(t,n,a,r,u,f){switch(a){case"style":mm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")nr(t,r);else if(typeof r=="number"||typeof r=="bigint")nr(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[It]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Nl(t,a,r)}return}Ue=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,f,_,a,null)}}u&&Fe(t,n,"srcSet",a.srcSet,a,null),r&&Fe(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var T=f=_=u=null,B=null,J=null;for(r in a)if(a.hasOwnProperty(r)){var rt=a[r];if(rt!=null)switch(r){case"name":u=rt;break;case"type":_=rt;break;case"checked":B=rt;break;case"defaultChecked":J=rt;break;case"value":f=rt;break;case"defaultValue":T=rt;break;case"children":case"dangerouslySetInnerHTML":if(rt!=null)throw Error(s(137,n));break;default:Fe(t,n,r,rt,a,null)}}fm(t,f,T,B,J,_,u,!1);return;case"select":Me("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(T=a[u],T!=null))switch(u){case"value":f=T;break;case"defaultValue":_=T;break;case"multiple":r=T;default:Fe(t,n,u,T,a,null)}n=f,a=_,t.multiple=!!r,n!=null?er(t,!!r,n,!1):a!=null&&er(t,!!r,a,!0);return;case"textarea":Me("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(T=a[_],T!=null))switch(_){case"value":r=T;break;case"defaultValue":u=T;break;case"children":f=T;break;case"dangerouslySetInnerHTML":if(T!=null)throw Error(s(91));break;default:Fe(t,n,_,T,a,null)}dm(t,r,u,f);return;case"option":for(B in a)if(a.hasOwnProperty(B)&&(r=a[B],r!=null))switch(B){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Fe(t,n,B,r,a,null)}return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<$o.length;r++)Me($o[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in a)if(a.hasOwnProperty(J)&&(r=a[J],r!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(t,n,J,r,a,null)}return;default:if(Vc(n)){for(rt in a)a.hasOwnProperty(rt)&&(r=a[rt],r!==void 0&&Gh(t,n,rt,r,a,void 0));return}}for(T in a)a.hasOwnProperty(T)&&(r=a[T],r!=null&&Fe(t,n,T,r,a,null))}var uM={};function cM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,T=null,B=null,J=null,rt=null;for(at in a){var vt=a[at];if(a.hasOwnProperty(at)&&vt!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":B=vt;default:r.hasOwnProperty(at)||Fe(t,n,at,null,r,vt)}}for(var Q in r){var at=r[Q];if(vt=a[Q],r.hasOwnProperty(Q)&&(at!=null||vt!=null))switch(Q){case"type":at!==vt&&(Ue=!0),f=at;break;case"name":at!==vt&&(Ue=!0),u=at;break;case"checked":at!==vt&&(Ue=!0),J=at;break;case"defaultChecked":at!==vt&&(Ue=!0),rt=at;break;case"value":at!==vt&&(Ue=!0),_=at;break;case"defaultValue":at!==vt&&(Ue=!0),T=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==vt&&Fe(t,n,Q,at,r,vt)}}Hc(t,_,T,B,J,rt,f,u);return;case"select":at=_=T=Q=null;for(f in a)if(B=a[f],a.hasOwnProperty(f)&&B!=null)switch(f){case"value":break;case"multiple":at=B;default:r.hasOwnProperty(f)||Fe(t,n,f,null,r,B)}for(u in r)if(f=r[u],B=a[u],r.hasOwnProperty(u)&&(f!=null||B!=null))switch(u){case"value":f!==B&&(Ue=!0),Q=f;break;case"defaultValue":f!==B&&(Ue=!0),T=f;break;case"multiple":f!==B&&(Ue=!0),_=f;default:f!==B&&Fe(t,n,u,f,r,B)}n=T,a=_,r=at,Q!=null?er(t,!!a,Q,!1):!!r!=!!a&&(n!=null?er(t,!!a,n,!0):er(t,!!a,a?[]:"",!1));return;case"textarea":at=Q=null;for(T in a)if(u=a[T],a.hasOwnProperty(T)&&u!=null&&!r.hasOwnProperty(T))switch(T){case"value":break;case"children":break;default:Fe(t,n,T,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Ue=!0),Q=u;break;case"defaultValue":u!==f&&(Ue=!0),at=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Fe(t,n,_,u,r,f)}hm(t,Q,at);return;case"option":for(var zt in a)if(Q=a[zt],a.hasOwnProperty(zt)&&Q!=null&&!r.hasOwnProperty(zt))switch(zt){case"selected":t.selected=!1;break;default:Fe(t,n,zt,null,r,Q)}for(B in r)if(Q=r[B],at=a[B],r.hasOwnProperty(B)&&Q!==at&&(Q!=null||at!=null))switch(B){case"selected":Q!==at&&(Ue=!0),t.selected=Q&&typeof Q!="function"&&typeof Q!="symbol";break;default:Fe(t,n,B,Q,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Wt in a)Q=a[Wt],a.hasOwnProperty(Wt)&&Q!=null&&!r.hasOwnProperty(Wt)&&Fe(t,n,Wt,null,r,Q);for(J in r)if(Q=r[J],at=a[J],r.hasOwnProperty(J)&&Q!==at&&(Q!=null||at!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:Fe(t,n,J,Q,r,at)}return;default:if(Vc(n)){for(var he in a)Q=a[he],a.hasOwnProperty(he)&&Q!==void 0&&!r.hasOwnProperty(he)&&Gh(t,n,he,void 0,r,Q);for(rt in r)Q=r[rt],at=a[rt],!r.hasOwnProperty(rt)||Q===at||Q===void 0&&at===void 0||Gh(t,n,rt,Q,r,at);return}}for(var K in a)Q=a[K],a.hasOwnProperty(K)&&Q!=null&&!r.hasOwnProperty(K)&&Fe(t,n,K,null,r,Q);for(vt in r)Q=r[vt],at=a[vt],!r.hasOwnProperty(vt)||Q===at||Q==null&&at==null||Fe(t,n,vt,Q,r,at)}function Sv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,T=u.duration;if(f&&T&&Sv(_)){for(_=0,T=u.responseEnd,r+=1;r<a.length;r++){var B=a[r],J=B.startTime;if(J>T)break;var rt=B.transferSize,vt=B.initiatorType;rt&&Sv(vt)&&(B=B.responseEnd,_+=rt*(B<T?1:(T-J)/(B-J)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Vh=null,kh=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function Mv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ev(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Tv(t,n,a,r){return a=el(a).createElement(t),a[Ut]=r,a[It]=n,Ln(a,t,n),Qe(a),a}function Xh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var qh=null;function hM(){var t=window.event;return t&&t.type==="popstate"?t===qh?!1:(qh=t,!0):(qh=null,!1)}var Yh=typeof setTimeout=="function"?setTimeout:void 0,dM=typeof clearTimeout=="function"?clearTimeout:void 0,bv=typeof Promise=="function"?Promise:void 0,Av=typeof requestAnimationFrame=="function"?requestAnimationFrame:Yh,pM=typeof queueMicrotask=="function"?queueMicrotask:typeof bv<"u"?function(t){return bv.resolve(null).then(t).catch(mM)}:Yh;function mM(t){setTimeout(function(){throw t})}function Ka(t){return t==="head"}function wv(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Fr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")td(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,td(a);for(var f=a.firstChild;f;){var _=f.nextSibling,T=f.nodeName;f[Ye]||T==="SCRIPT"||T==="STYLE"||T==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&td(t.ownerDocument.body);a=u}while(a);Fr(n)}function Rv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function Cv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Dv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function gM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Wh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return gM(n,a,t)}function vM(t){return t.documentElement.clientHeight}function _M(t){this.addEventListener("load",t),this.addEventListener("error",t)}function xM(t,n,a,r,u,f,_,T,B){var J=n.nodeType===9?n:n.ownerDocument;try{var rt=J.startViewTransition({update:function(){var Q=J.defaultView,at=Q.navigation&&Q.navigation.transition,zt=J.fonts.status;r();var Wt=[];if(zt==="loaded"&&(vM(J),J.fonts.status==="loading"&&Wt.push(J.fonts.ready)),zt=Wt.length,t!==null)for(var he=t.suspenseyImages,K=0,V=0;V<he.length;V++){var nt=he[V];if(!nt.complete){var gt=nt.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<Q.innerHeight&&gt.left<Q.innerWidth){if(K+=Kv(nt),K>Vu){Wt.length=zt;break}nt=new Promise(_M.bind(nt)),Wt.push(nt)}}}if(0<Wt.length)return Q=Promise.race([Promise.all(Wt),new Promise(function(qt){return setTimeout(qt,500)})]).then(u,u),(at?Promise.allSettled([at.finished,Q]):Q).then(f,f);if(u(),at)return at.finished.then(f,f);f()},types:a});J.__reactViewTransition=rt;var vt=[];return rt.ready.then(function(){for(var Q=J.documentElement.getAnimations({subtree:!0}),at=0;at<Q.length;at++){var zt=Q[at],Wt=zt.effect,he=Wt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){vt.push(zt),zt=Wt.getKeyframes();for(var K=he=void 0,V=!0,nt=0;nt<zt.length;nt++){var gt=zt[nt],qt=gt.width;if(he===void 0)he=qt;else if(he!==qt){V=!1;break}if(qt=gt.height,K===void 0)K=qt;else if(K!==qt){V=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}V&&he!==void 0&&K!==void 0&&(Wt.setKeyframes(zt),V=getComputedStyle(Wt.target,Wt.pseudoElement),V.width!==he||V.height!==K)&&(V=zt[0],V.width=he,V.height=K,V=zt[zt.length-1],V.width=he,V.height=K,Wt.setKeyframes(zt))}}_()},function(Q){J.__reactViewTransition===rt&&(J.__reactViewTransition=null);try{if(typeof Q=="object"&&Q!==null)switch(Q.name){case"InvalidStateError":(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null)}Q!==null&&B(Q)}finally{r(),u(),_()}}),rt.finished.finally(function(){for(var Q=0;Q<vt.length;Q++)vt[Q].cancel();J.__reactViewTransition===rt&&(J.__reactViewTransition=null),T()}),rt}catch{return r(),u(),_(),null}}function Bs(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Bs.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:z({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Bs.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Nv(t){return{name:t,group:new Bs("group",t),imagePair:new Bs("image-pair",t),old:new Bs("old",t),new:new Bs("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Lv(f,t,n,a)===-1){var _=this,T=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(T=function(B){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,B):n.handleEvent(B)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Lr(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:T,cleanup:u}),g(this._fragmentFiber.child,!1,yM,t,T,r)}this._eventListeners=f}};function yM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Lv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Lr(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,SM,t,a,u),r.splice(n,1),f!==null&&f()}};function SM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Lr(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Uv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Lv(t,n,a,r){if(t.length===0)return-1;r=Uv(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Uv(f.optionsOrUseCapture)===r)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=x(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Lr(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Lr(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Ov,t,void 0,void 0)};function Ov(t,n){return t.tag===6?!1:(t=M(t),LM(t,n))}ui.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,jh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ov(n[a],t);a--);};function jh(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=M(t),t=el(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,MM,t,void 0,void 0))};function MM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,EM,t,void 0,void 0)};function EM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,TM,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function TM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ci=[],Zh=!1;function bM(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),Zh||(Zh=!0,OM(function(){Zh=!1;var r=Ci;Ci=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,AM,t,void 0,void 0),t};function AM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=x(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,jh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=E(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),T=u.compareDocumentPosition(t),B=_&Node.DOCUMENT_POSITION_CONTAINED_BY||T&Node.DOCUMENT_POSITION_CONTAINED_BY;return T=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&T&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||B||T?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||wM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function wM(t,n,a,r,u){var f=Zt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=I(a,f,G),n===null?n=!1:(g(n,!0,L,f,a),f=y,y=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=I(r,f,G),n===null?n=!1:(g(n,!0,D,f,r),f=y,U=y=null,n=f!==null)),n):!1}function Pv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,jh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=E(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Pv(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),Pv(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function RM(t,n){return t=M(t),zv(t,n),!1}function zv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Iv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Lr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,T=0;T<Ci.length;T++){var B=Ci[T];(B.fragmentInstance!==n||B.observer!==f||B.instance!==t)&&(Ci[_++]=B)}Ci.length=_,f.observe(t)}),zv(t,n))}function CM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Lr(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?bM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Qh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Qh(a),ye(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function DM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function NM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=yi(t.nextSibling),t===null))return null;return t}function Bv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=yi(t.nextSibling),t===null))return null;return t}function Kh(t){return t.data==="$?"||t.data==="$~"}function Jh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function UM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function yi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var $h=null;function Fv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return yi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Hv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function LM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function OM(t){Av(function(){Av(function(n){return t(n)})})}function Gv(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Vv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Fe(t,n,r,null,uM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),ye(t)}function td(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);ye(t)}var Si=new Map,kv=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=Dt.d;Dt.d={f:PM,r:zM,D:IM,C:BM,L:FM,m:HM,X:VM,S:GM,M:kM};function PM(){var t=ga.f(),n=Lu();return t||n}function zM(t){var n=$e(t);n!==null&&n.tag===5&&n.type==="form"?q0(n):ga.r(t)}var Or=typeof document>"u"?null:document;function Xv(t,n,a){var r=Or;if(r&&typeof n=="string"&&n){var u=di(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),kv.has(u)||(kv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Ln(n,"link",t),Qe(n),r.head.appendChild(n)))}}function IM(t){ga.D(t),Xv("dns-prefetch",t,null)}function BM(t,n){ga.C(t,n),Xv("preconnect",t,n)}function FM(t,n,a){ga.L(t,n,a);var r=Or;if(r&&t&&n){var u='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+di(a.imageSizes)+'"]')):u+='[href="'+di(t)+'"]';var f=u;switch(n){case"style":f=Pr(t);break;case"script":f=zr(t)}if(!(Si.has(f)||(t=z({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(il(f))||n==="script"&&r.querySelector(al(f))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[ke]=!0,_.onload=_.onerror=function(){In(_)}),Qe(_),r.head.appendChild(_)}}}function HM(t,n){ga.m(t,n);var a=Or;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+di(r)+'"][href="'+di(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=zr(t)}if(!Si.has(f)&&(t=z({rel:"modulepreload",href:t},n),Si.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(f)))return}r=a.createElement("link"),Ln(r,"link",t),Qe(r),a.head.appendChild(r)}}}function GM(t,n,a){ga.S(t,n,a);var r=Or;if(r&&t){var u=Mn(r).hoistableStyles,f=Pr(t);n=n||"default";var _=u.get(f);if(!_){var T={loading:0,preload:null};if(_=r.querySelector(il(f)))T.loading=5;else{t=z({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(f))&&ed(t,a);var B=_=r.createElement("link");Qe(B),Ln(B,"link",t),B._p=new Promise(function(J,rt){B.onload=J,B.onerror=rt}),B.addEventListener("load",function(){T.loading|=1}),B.addEventListener("error",function(){T.loading|=2}),T.loading|=4,Hu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:T},u.set(f,_)}}}function VM(t,n){ga.X(t,n);var a=Or;if(a&&t){var r=Mn(a).hoistableScripts,u=zr(t),f=r.get(u);f||(f=a.querySelector(al(u)),f||(t=z({src:t,async:!0},n),(n=Si.get(u))&&nd(t,n),f=a.createElement("script"),Qe(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function kM(t,n){ga.M(t,n);var a=Or;if(a&&t){var r=Mn(a).hoistableScripts,u=zr(t),f=r.get(u);f||(f=a.querySelector(al(u)),f||(t=z({src:t,async:!0,type:"module"},n),(n=Si.get(u))&&nd(t,n),f=a.createElement("script"),Qe(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function qv(t,n,a,r){var u=(u=P.current)?nl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Pr(a.href),n=Mn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Pr(a.href);var f=Mn(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(il(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Si.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,f)),XM(u,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=zr(a),n=Mn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Pr(t){return'href="'+di(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function Yv(t){return z({},t,{"data-precedence":t.precedence,precedence:null})}function XM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ke]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[ke]=!0,n.onload=n.onerror=In.bind(null,n),Ln(n,"link",a),Qe(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function zr(t){return'[src="'+di(t)+'"]'}function al(t){return"script[async]"+t}function Wv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(r)return n.instance=r,Qe(r),r;var u=z({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Qe(r),Ln(r,"style",u),Hu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Pr(a.href);var f=t.querySelector(il(u));if(f)return n.state.loading|=4,n.instance=f,Qe(f),f;r=Yv(a),(u=Si.get(u))&&ed(r,u),f=(t.ownerDocument||t).createElement("link"),Qe(f);var _=f;return _._p=new Promise(function(T,B){_.onload=T,_.onerror=B}),Ln(f,"link",r),n.state.loading|=4,Hu(f,a.precedence,t),n.instance=f;case"script":return f=zr(a.src),(u=t.querySelector(al(f)))?(n.instance=u,Qe(u),u):(r=a,(u=Si.get(f))&&(r=z({},a),nd(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Qe(u),Ln(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Hu(r,a.precedence,t));return n.instance}function Hu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var T=r[_];if(T.dataset.precedence===n)f=T;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function ed(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function nd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Gu=null;function jv(t,n,a){if(Gu===null){var r=new Map,u=Gu=new Map;u.set(a,r)}else u=Gu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ye]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var T=r.get(_);T?T.push(f):r.set(_,[f])}}return r}function id(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function qM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function Zv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Qv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Kv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Kv(n),t.suspenseyImages.push(n)),t=jM.bind(t),n.decode().then(t,t))}function YM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Pr(r.href),f=n.querySelector(il(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Qe(f);return}f=n.ownerDocument||n,r=Yv(r),(u=Si.get(u))&&ed(r,u),f=f.createElement("link"),Qe(f);var _=f;_._p=new Promise(function(T,B){_.onload=T,_.onerror=B}),Ln(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Vu=0;function WM(t,n){return t.stylesheets&&t.count===0&&Xu(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Vu===0&&(Vu=62500*fM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Xu(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Vu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function $v(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)Xu(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,$v(this)}function jM(){this.imgCount--,$v(this)}var ku=null;function Xu(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,ku=new Map,n.forEach(ZM,t),ku=null,sl.call(t))}function ZM(t,n){if(!(n.state.loading&4)){var a=ku.get(t);if(a)var r=a.get(null);else{a=new Map,ku.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=sl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Ir={$$typeof:ft,Provider:null,Consumer:null,_currentValue:Re,_currentValue2:Re,_threadCount:0};function QM(t,n,a,r,u,f,_,T,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=yo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=yo(0),this.hiddenUpdates=yo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.transitionTypes=null,this.incompleteTransitions=new Map}function t_(t,n,a,r,u,f,_,T,B,J,rt,vt){return t=new QM(t,n,a,_,B,J,rt,vt,T),n=1,f===!0&&(n|=24),f=Zn(3,null,null,n),t.current=f,f.stateNode=t,n=_f(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Mf(f),t}function e_(t){return t?(t=ur,t):ur}function n_(t,n,a,r,u,f){u=e_(u),r.context===null?r.context=u:r.pendingContext=u,r=Fa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ha(t,r,n),a!==null&&($n(a,t,n),zo(a,t,n))}function i_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ad(t,n){i_(t,n),(t=t.alternate)&&i_(t,n)}function a_(t){if(t.tag===13||t.tag===31){var n=Ss(t,67108864);n!==null&&$n(n,t,67108864),ad(t,67108864)}}function s_(t){if(t.tag===13||t.tag===31){var n=li();n=ot(n);var a=Ss(t,n);a!==null&&$n(a,t,n),ad(t,n)}}var Br=!0;function KM(t,n,a,r){var u=At.T;At.T=null;var f=Dt.p;try{Dt.p=2,sd(t,n,a,r)}finally{Dt.p=f,At.T=u}}function JM(t,n,a,r){var u=At.T;At.T=null;var f=Dt.p;try{Dt.p=8,sd(t,n,a,r)}finally{Dt.p=f,At.T=u}}function sd(t,n,a,r){if(Br){var u=rd(r);if(u===null)Hh(t,n,r,qu,a),o_(t,r);else if(t1(u,t,n,a,r))r.stopPropagation();else if(o_(t,r),n&4&&-1<$M.indexOf(t)){for(;u!==null;){var f=$e(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=zi(f.pendingLanes);if(_!==0){var T=f;for(T.pendingLanes|=2,T.entangledLanes|=2;_;){var B=1<<31-zn(_);T.entanglements[1]|=B,_&=~B}Wi(f),(Oe&6)===0&&(Du=Y()+500,Jo(0))}}break;case 31:case 13:T=Ss(f,2),T!==null&&$n(T,f,2),Lu(),ad(f,2)}if(f=rd(r),f===null&&Hh(t,n,r,qu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Hh(t,n,r,null,a)}}function rd(t){return t=Xc(t),od(t)}var qu=null;function od(t){if(qu=null,t=Zt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return qu=t,null}function r_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Bt()){case ht:return 2;case xt:return 8;case Gt:case Vt:return 32;case ue:return 268435456;default:return 32}default:return 32}}var ld=!1,Ja=null,$a=null,ts=null,rl=new Map,ol=new Map,es=[],$M="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o_(t,n){switch(t){case"focusin":case"focusout":Ja=null;break;case"dragenter":case"dragleave":$a=null;break;case"mouseover":case"mouseout":ts=null;break;case"pointerover":case"pointerout":rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=$e(n),n!==null&&a_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function t1(t,n,a,r,u){switch(n){case"focusin":return Ja=ll(Ja,t,n,a,r,u),!0;case"dragenter":return $a=ll($a,t,n,a,r,u),!0;case"mouseover":return ts=ll(ts,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return rl.set(f,ll(rl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,ol.set(f,ll(ol.get(f)||null,t,n,a,r,u)),!0}return!1}function l_(t){var n=Zt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Et(t.priority,function(){s_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Et(t.priority,function(){s_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Yu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=rd(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);kc=r,a.target.dispatchEvent(r),kc=null}else return n=$e(a),n!==null&&a_(n),t.blockedOn=a,!1;n.shift()}return!0}function u_(t,n,a){Yu(t)&&a.delete(n)}function e1(){ld=!1,Ja!==null&&Yu(Ja)&&(Ja=null),$a!==null&&Yu($a)&&($a=null),ts!==null&&Yu(ts)&&(ts=null),rl.forEach(u_),ol.forEach(u_)}function Wu(t,n){t.blockedOn===n&&(t.blockedOn=null,ld||(ld=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,e1)))}var ju=null;function c_(t){ju!==t&&(ju=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ju===t&&(ju=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(od(r||a)===null)continue;break}var f=$e(a);f!==null&&(t.splice(n,3),n-=3,kf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Fr(t){function n(B){return Wu(B,t)}Ja!==null&&Wu(Ja,t),$a!==null&&Wu($a,t),ts!==null&&Wu(ts,t),rl.forEach(n),ol.forEach(n);for(var a=0;a<es.length;a++){var r=es[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<es.length&&(a=es[0],a.blockedOn===null);)l_(a),a.blockedOn===null&&es.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[It]||null;if(typeof f=="function")_||c_(a);else if(_){var T=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[It]||null)T=_.formAction;else if(od(u)!==null)continue}else T=_.action;typeof T=="function"?a[r+1]=T:(a.splice(r,3),r-=3),c_(a)}}}function f_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function ud(t){this._internalRoot=t}Zu.prototype.render=ud.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();n_(a,r,t,n,null,null)},Zu.prototype.unmount=ud.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n_(t.current,2,null,t,null,null),Lu(),n[ne]=null}};function Zu(t){this._internalRoot=t}Zu.prototype.unstable_scheduleHydration=function(t){if(t){var n=tt();t={blockedOn:null,target:t,priority:n};for(var a=0;a<es.length&&n!==0&&n<es[a].priority;a++);es.splice(a,0,t),a===0&&l_(t)}};var h_=e.version;if(h_!=="19.3.1")throw Error(s(527,h_,"19.3.1"));Dt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var n1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qu.isDisabled&&Qu.supportsFiber)try{Ae=Qu.inject(n1),Ze=Qu}catch{}}return cl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=eg,f=ng,_=ig;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=t_(t,1,!1,null,null,a,r,null,u,f,_,f_),t[ne]=n.current,Fh(t),new ud(n)},cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=eg,_=ng,T=ig,B=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(T=a.onRecoverableError),a.formState!==void 0&&(B=a.formState)),n=t_(t,1,!0,n,a??null,r,u,B,f,_,T,f_),n.context=e_(null),a=n.current,r=li(),r=ot(r),u=Fa(r),u.callback=null,Ha(a,u,r),a=r,n.current.lanes=a,_s(n,a),Wi(n),t[ne]=n.current,Fh(t),new Zu(n)},cl.version="19.3.1",cl}var M_;function p1(){if(M_)return hd.exports;M_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),hd.exports=d1(),hd.exports}var m1=p1();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const kp="172",g1=0,E_=1,v1=2,Ix=1,Bx=2,Ea=3,ps=0,ei=1,Ta=2,hs=0,no=1,T_=2,b_=3,A_=4,_1=5,Ys=100,x1=101,y1=102,S1=103,M1=104,E1=200,T1=201,b1=202,A1=203,$d=204,tp=205,w1=206,R1=207,C1=208,D1=209,N1=210,U1=211,L1=212,O1=213,P1=214,ep=0,np=1,ip=2,ro=3,ap=4,sp=5,rp=6,op=7,Fx=0,z1=1,I1=2,ds=0,B1=1,F1=2,H1=3,Hx=4,G1=5,V1=6,k1=7,Gx=300,oo=301,lo=302,lp=303,up=304,Oc=306,Qs=1e3,js=1001,cp=1002,Pi=1003,X1=1004,Ju=1005,Zi=1006,gd=1007,Zs=1008,Ra=1009,Vx=1010,kx=1011,Sl=1012,Xp=1013,Ks=1014,ba=1015,El=1016,qp=1017,Yp=1018,uo=1020,Xx=35902,qx=1021,Yx=1022,Oi=1023,Wx=1024,jx=1025,io=1026,co=1027,Zx=1028,Wp=1029,Qx=1030,jp=1031,Zp=1033,Mc=33776,Ec=33777,Tc=33778,bc=33779,fp=35840,hp=35841,dp=35842,pp=35843,mp=36196,gp=37492,vp=37496,_p=37808,xp=37809,yp=37810,Sp=37811,Mp=37812,Ep=37813,Tp=37814,bp=37815,Ap=37816,wp=37817,Rp=37818,Cp=37819,Dp=37820,Np=37821,Ac=36492,Up=36494,Lp=36495,Kx=36283,Op=36284,Pp=36285,zp=36286,q1=3200,Y1=3201,Jx=0,W1=1,cs="",Gn="srgb",fo="srgb-linear",Cc="linear",Ge="srgb",Hr=7680,w_=519,j1=512,Z1=513,Q1=514,$x=515,K1=516,J1=517,$1=518,tE=519,R_=35044,C_="300 es",Aa=2e3,Dc=2001;class go{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vd=Math.PI/180,Ip=180/Math.PI;function Tl(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function _e(o,e,i){return Math.max(e,Math.min(i,o))}function eE(o,e){return(o%e+e)%e}function _d(o,e,i){return(1-i)*o+i*e}function fl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function ti(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Yt{constructor(e=0,i=0){Yt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(e,i,s,l,c,h,d,p,m){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,m)}set(e,i,s,l,c,h,d,p,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],v=s[4],g=s[7],x=s[2],S=s[5],E=s[8],R=l[0],M=l[3],y=l[6],U=l[1],L=l[4],D=l[7],G=l[2],I=l[5],z=l[8];return c[0]=h*R+d*U+p*G,c[3]=h*M+d*L+p*I,c[6]=h*y+d*D+p*z,c[1]=m*R+v*U+g*G,c[4]=m*M+v*L+g*I,c[7]=m*y+v*D+g*z,c[2]=x*R+S*U+E*G,c[5]=x*M+S*L+E*I,c[8]=x*y+S*D+E*z,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-s*c*v+s*d*p+l*c*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=v*h-d*m,x=d*p-v*c,S=m*c-h*p,E=i*g+s*x+l*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/E;return e[0]=g*R,e[1]=(l*m-v*s)*R,e[2]=(d*s-l*h)*R,e[3]=x*R,e[4]=(v*i-l*p)*R,e[5]=(l*c-d*i)*R,e[6]=S*R,e[7]=(s*p-m*i)*R,e[8]=(h*i-s*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(xd.makeScale(e,i)),this}rotate(e){return this.premultiply(xd.makeRotation(-e)),this}translate(e,i){return this.premultiply(xd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xd=new me;function ty(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Nc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function nE(){const o=Nc("canvas");return o.style.display="block",o}const D_={};function to(o){o in D_||(D_[o]=!0,console.warn(o))}function iE(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function aE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const N_=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),U_=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rE(){const o={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ge&&(l.r=wa(l.r),l.g=wa(l.g),l.b=wa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ge&&(l.r=ao(l.r),l.g=ao(l.g),l.b=ao(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===cs?Cc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[fo]:{primaries:e,whitePoint:s,transfer:Cc,toXYZ:N_,fromXYZ:U_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Gn},outputColorSpaceConfig:{drawingBufferColorSpace:Gn}},[Gn]:{primaries:e,whitePoint:s,transfer:Ge,toXYZ:N_,fromXYZ:U_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Gn}}}),o}const Le=rE();function wa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ao(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Gr;class oE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gr===void 0&&(Gr=Nc("canvas")),Gr.width=e.width,Gr.height=e.height;const s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Nc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=wa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(wa(i[s]/255)*255):i[s]=wa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lE=0;class ey{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=Tl(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(yd(l[h].image)):c.push(yd(l[h]))}else c=yd(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function yd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?oE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uE=0;class jn extends go{constructor(e=jn.DEFAULT_IMAGE,i=jn.DEFAULT_MAPPING,s=js,l=js,c=Zi,h=Zs,d=Oi,p=Ra,m=jn.DEFAULT_ANISOTROPY,v=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uE++}),this.uuid=Tl(),this.name="",this.source=new ey(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case js:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case js:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Gx;jn.DEFAULT_ANISOTROPY=1;class Ve{constructor(e=0,i=0,s=0,l=1){Ve.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,m=p[0],v=p[4],g=p[8],x=p[1],S=p[5],E=p[9],R=p[2],M=p[6],y=p[10];if(Math.abs(v-x)<.01&&Math.abs(g-R)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+x)<.1&&Math.abs(g+R)<.1&&Math.abs(E+M)<.1&&Math.abs(m+S+y-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,D=(S+1)/2,G=(y+1)/2,I=(v+x)/4,z=(g+R)/4,O=(E+M)/4;return L>D&&L>G?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=I/s,c=z/s):D>G?D<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(D),s=I/l,c=O/l):G<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(G),s=z/c,l=O/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-E)*(M-E)+(g-R)*(g-R)+(x-v)*(x-v));return Math.abs(U)<.001&&(U=1),this.x=(M-E)/U,this.y=(g-R)/U,this.z=(x-v)/U,this.w=Math.acos((m+S+y-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this.w=_e(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this.w=_e(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class cE extends go{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Ve(0,0,e,i),this.scissorTest=!1,this.viewport=new Ve(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new jn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new ey(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Js extends cE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class ny extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fE extends jn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],v=s[l+2],g=s[l+3];const x=c[h+0],S=c[h+1],E=c[h+2],R=c[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g;return}if(d===1){e[i+0]=x,e[i+1]=S,e[i+2]=E,e[i+3]=R;return}if(g!==R||p!==x||m!==S||v!==E){let M=1-d;const y=p*x+m*S+v*E+g*R,U=y>=0?1:-1,L=1-y*y;if(L>Number.EPSILON){const G=Math.sqrt(L),I=Math.atan2(G,y*U);M=Math.sin(M*I)/G,d=Math.sin(d*I)/G}const D=d*U;if(p=p*M+x*D,m=m*M+S*D,v=v*M+E*D,g=g*M+R*D,M===1-d){const G=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=G,m*=G,v*=G,g*=G}}e[i]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],g=c[h],x=c[h+1],S=c[h+2],E=c[h+3];return e[i]=d*E+v*g+p*S-m*x,e[i+1]=p*E+v*x+m*g-d*S,e[i+2]=m*E+v*S+d*x-p*g,e[i+3]=v*E-d*g-p*x-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),g=d(c/2),x=p(s/2),S=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=x*v*g+m*S*E,this._y=m*S*g-x*v*E,this._z=m*v*E+x*S*g,this._w=m*v*g-x*S*E;break;case"YXZ":this._x=x*v*g+m*S*E,this._y=m*S*g-x*v*E,this._z=m*v*E-x*S*g,this._w=m*v*g+x*S*E;break;case"ZXY":this._x=x*v*g-m*S*E,this._y=m*S*g+x*v*E,this._z=m*v*E+x*S*g,this._w=m*v*g-x*S*E;break;case"ZYX":this._x=x*v*g-m*S*E,this._y=m*S*g+x*v*E,this._z=m*v*E-x*S*g,this._w=m*v*g+x*S*E;break;case"YZX":this._x=x*v*g+m*S*E,this._y=m*S*g+x*v*E,this._z=m*v*E-x*S*g,this._w=m*v*g-x*S*E;break;case"XZY":this._x=x*v*g-m*S*E,this._y=m*S*g-x*v*E,this._z=m*v*E+x*S*g,this._w=m*v*g+x*S*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],x=s+d+g;if(x>0){const S=.5/Math.sqrt(x+1);this._w=.25/S,this._x=(v-p)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(v-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_e(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-s*m,this._z=c*v+h*m+s*p-l*d,this._w=h*v-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),g=Math.sin((1-i)*v)/m,x=Math.sin(i*v)/m;return this._w=h*g+this._w*x,this._x=s*g+this._x*x,this._y=l*g+this._y*x,this._z=c*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(e=0,i=0,s=0){W.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(L_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(L_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),v=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+p*m+h*g-d*v,this.y=s+p*v+d*m-c*g,this.z=l+p*g+c*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=_e(this.x,e.x,i.x),this.y=_e(this.y,e.y,i.y),this.z=_e(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=_e(this.x,e,i),this.y=_e(this.y,e,i),this.z=_e(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(_e(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(_e(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sd=new W,L_=new bl;class Al{constructor(e=new W(1/0,1/0,1/0),i=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(c,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$u.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),$u.copy(s.boundingBox)),$u.applyMatrix4(e.matrixWorld),this.union($u)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),tc.subVectors(this.max,hl),Vr.subVectors(e.a,hl),kr.subVectors(e.b,hl),Xr.subVectors(e.c,hl),is.subVectors(kr,Vr),as.subVectors(Xr,kr),Fs.subVectors(Vr,Xr);let i=[0,-is.z,is.y,0,-as.z,as.y,0,-Fs.z,Fs.y,is.z,0,-is.x,as.z,0,-as.x,Fs.z,0,-Fs.x,-is.y,is.x,0,-as.y,as.x,0,-Fs.y,Fs.x,0];return!Md(i,Vr,kr,Xr,tc)||(i=[1,0,0,0,1,0,0,0,1],!Md(i,Vr,kr,Xr,tc))?!1:(ec.crossVectors(is,as),i=[ec.x,ec.y,ec.z],Md(i,Vr,kr,Xr,tc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new W,new W,new W,new W,new W,new W,new W,new W],Di=new W,$u=new Al,Vr=new W,kr=new W,Xr=new W,is=new W,as=new W,Fs=new W,hl=new W,tc=new W,ec=new W,Hs=new W;function Md(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Hs.fromArray(o,c);const d=l.x*Math.abs(Hs.x)+l.y*Math.abs(Hs.y)+l.z*Math.abs(Hs.z),p=e.dot(Hs),m=i.dot(Hs),v=s.dot(Hs);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const hE=new Al,dl=new W,Ed=new W;class Qp{constructor(e=new W,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):hE.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const i=dl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(dl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ed.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(Ed)),this.expandByPoint(dl.copy(e.center).sub(Ed))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new W,Td=new W,nc=new W,ss=new W,bd=new W,ic=new W,Ad=new W;class iy{constructor(e=new W,i=new W(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Td.copy(e).add(i).multiplyScalar(.5),nc.copy(i).sub(e).normalize(),ss.copy(this.origin).sub(Td);const c=e.distanceTo(i)*.5,h=-this.direction.dot(nc),d=ss.dot(this.direction),p=-ss.dot(nc),m=ss.lengthSq(),v=Math.abs(1-h*h);let g,x,S,E;if(v>0)if(g=h*p-d,x=h*d-p,E=c*v,g>=0)if(x>=-E)if(x<=E){const R=1/v;g*=R,x*=R,S=g*(g+h*x+2*d)+x*(h*g+x+2*p)+m}else x=c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+m;else x=-c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+m;else x<=-E?(g=Math.max(0,-(-h*c+d)),x=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+x*(x+2*p)+m):x<=E?(g=0,x=Math.min(Math.max(-c,-p),c),S=x*(x+2*p)+m):(g=Math.max(0,-(h*c+d)),x=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+x*(x+2*p)+m);else x=h>0?-c:c,g=Math.max(0,-(h*x+d)),S=-g*g+x*(x+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Td).addScaledVector(nc,x),S}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const s=_a.dot(this.direction),l=_a.dot(_a)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,x=this.origin;return m>=0?(s=(e.min.x-x.x)*m,l=(e.max.x-x.x)*m):(s=(e.max.x-x.x)*m,l=(e.min.x-x.x)*m),v>=0?(c=(e.min.y-x.y)*v,h=(e.max.y-x.y)*v):(c=(e.max.y-x.y)*v,h=(e.min.y-x.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-x.z)*g,p=(e.max.z-x.z)*g):(d=(e.max.z-x.z)*g,p=(e.min.z-x.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,s,l,c){bd.subVectors(i,e),ic.subVectors(s,e),Ad.crossVectors(bd,ic);let h=this.direction.dot(Ad),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;ss.subVectors(this.origin,e);const p=d*this.direction.dot(ic.crossVectors(ss,ic));if(p<0)return null;const m=d*this.direction.dot(bd.cross(ss));if(m<0||p+m>h)return null;const v=-d*ss.dot(Ad);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ke{constructor(e,i,s,l,c,h,d,p,m,v,g,x,S,E,R,M){Ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,m,v,g,x,S,E,R,M)}set(e,i,s,l,c,h,d,p,m,v,g,x,S,E,R,M){const y=this.elements;return y[0]=e,y[4]=i,y[8]=s,y[12]=l,y[1]=c,y[5]=h,y[9]=d,y[13]=p,y[2]=m,y[6]=v,y[10]=g,y[14]=x,y[3]=S,y[7]=E,y[11]=R,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ke().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/qr.setFromMatrixColumn(e,0).length(),c=1/qr.setFromMatrixColumn(e,1).length(),h=1/qr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const x=h*v,S=h*g,E=d*v,R=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=S+E*m,i[5]=x-R*m,i[9]=-d*p,i[2]=R-x*m,i[6]=E+S*m,i[10]=h*p}else if(e.order==="YXZ"){const x=p*v,S=p*g,E=m*v,R=m*g;i[0]=x+R*d,i[4]=E*d-S,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=S*d-E,i[6]=R+x*d,i[10]=h*p}else if(e.order==="ZXY"){const x=p*v,S=p*g,E=m*v,R=m*g;i[0]=x-R*d,i[4]=-h*g,i[8]=E+S*d,i[1]=S+E*d,i[5]=h*v,i[9]=R-x*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const x=h*v,S=h*g,E=d*v,R=d*g;i[0]=p*v,i[4]=E*m-S,i[8]=x*m+R,i[1]=p*g,i[5]=R*m+x,i[9]=S*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const x=h*p,S=h*m,E=d*p,R=d*m;i[0]=p*v,i[4]=R-x*g,i[8]=E*g+S,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=S*g+E,i[10]=x-R*g}else if(e.order==="XZY"){const x=h*p,S=h*m,E=d*p,R=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=x*g+R,i[5]=h*v,i[9]=S*g-E,i[2]=E*g-S,i[6]=d*v,i[10]=R*g+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dE,e,pE)}lookAt(e,i,s){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),rs.crossVectors(s,ci),rs.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),rs.crossVectors(s,ci)),rs.normalize(),ac.crossVectors(ci,rs),l[0]=rs.x,l[4]=ac.x,l[8]=ci.x,l[1]=rs.y,l[5]=ac.y,l[9]=ci.y,l[2]=rs.z,l[6]=ac.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],v=s[1],g=s[5],x=s[9],S=s[13],E=s[2],R=s[6],M=s[10],y=s[14],U=s[3],L=s[7],D=s[11],G=s[15],I=l[0],z=l[4],O=l[8],w=l[12],b=l[1],F=l[5],et=l[9],H=l[13],lt=l[2],ft=l[6],q=l[10],it=l[14],Z=l[3],yt=l[7],St=l[11],Ht=l[15];return c[0]=h*I+d*b+p*lt+m*Z,c[4]=h*z+d*F+p*ft+m*yt,c[8]=h*O+d*et+p*q+m*St,c[12]=h*w+d*H+p*it+m*Ht,c[1]=v*I+g*b+x*lt+S*Z,c[5]=v*z+g*F+x*ft+S*yt,c[9]=v*O+g*et+x*q+S*St,c[13]=v*w+g*H+x*it+S*Ht,c[2]=E*I+R*b+M*lt+y*Z,c[6]=E*z+R*F+M*ft+y*yt,c[10]=E*O+R*et+M*q+y*St,c[14]=E*w+R*H+M*it+y*Ht,c[3]=U*I+L*b+D*lt+G*Z,c[7]=U*z+L*F+D*ft+G*yt,c[11]=U*O+L*et+D*q+G*St,c[15]=U*w+L*H+D*it+G*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],m=e[13],v=e[2],g=e[6],x=e[10],S=e[14],E=e[3],R=e[7],M=e[11],y=e[15];return E*(+c*p*g-l*m*g-c*d*x+s*m*x+l*d*S-s*p*S)+R*(+i*p*S-i*m*x+c*h*x-l*h*S+l*m*v-c*p*v)+M*(+i*m*g-i*d*S-c*h*g+s*h*S+c*d*v-s*m*v)+y*(-l*d*v-i*p*g+i*d*x+l*h*g-s*h*x+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=e[9],x=e[10],S=e[11],E=e[12],R=e[13],M=e[14],y=e[15],U=g*M*m-R*x*m+R*p*S-d*M*S-g*p*y+d*x*y,L=E*x*m-v*M*m-E*p*S+h*M*S+v*p*y-h*x*y,D=v*R*m-E*g*m+E*d*S-h*R*S-v*d*y+h*g*y,G=E*g*p-v*R*p-E*d*x+h*R*x+v*d*M-h*g*M,I=i*U+s*L+l*D+c*G;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return e[0]=U*z,e[1]=(R*x*c-g*M*c-R*l*S+s*M*S+g*l*y-s*x*y)*z,e[2]=(d*M*c-R*p*c+R*l*m-s*M*m-d*l*y+s*p*y)*z,e[3]=(g*p*c-d*x*c-g*l*m+s*x*m+d*l*S-s*p*S)*z,e[4]=L*z,e[5]=(v*M*c-E*x*c+E*l*S-i*M*S-v*l*y+i*x*y)*z,e[6]=(E*p*c-h*M*c-E*l*m+i*M*m+h*l*y-i*p*y)*z,e[7]=(h*x*c-v*p*c+v*l*m-i*x*m-h*l*S+i*p*S)*z,e[8]=D*z,e[9]=(E*g*c-v*R*c-E*s*S+i*R*S+v*s*y-i*g*y)*z,e[10]=(h*R*c-E*d*c+E*s*m-i*R*m-h*s*y+i*d*y)*z,e[11]=(v*d*c-h*g*c-v*s*m+i*g*m+h*s*S-i*d*S)*z,e[12]=G*z,e[13]=(v*R*l-E*g*l+E*s*x-i*R*x-v*s*M+i*g*M)*z,e[14]=(E*d*l-h*R*l-E*s*p+i*R*p+h*s*M-i*d*M)*z,e[15]=(h*g*l-v*d*l+v*s*p-i*g*p-h*s*x+i*d*x)*z,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,p=e.z,m=c*h,v=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,g=d+d,x=c*m,S=c*v,E=c*g,R=h*v,M=h*g,y=d*g,U=p*m,L=p*v,D=p*g,G=s.x,I=s.y,z=s.z;return l[0]=(1-(R+y))*G,l[1]=(S+D)*G,l[2]=(E-L)*G,l[3]=0,l[4]=(S-D)*I,l[5]=(1-(x+y))*I,l[6]=(M+U)*I,l[7]=0,l[8]=(E+L)*z,l[9]=(M-U)*z,l[10]=(1-(x+R))*z,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=qr.set(l[0],l[1],l[2]).length();const h=qr.set(l[4],l[5],l[6]).length(),d=qr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ni.copy(this);const m=1/c,v=1/h,g=1/d;return Ni.elements[0]*=m,Ni.elements[1]*=m,Ni.elements[2]*=m,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=g,Ni.elements[9]*=g,Ni.elements[10]*=g,i.setFromRotationMatrix(Ni),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=Aa){const p=this.elements,m=2*c/(i-e),v=2*c/(s-l),g=(i+e)/(i-e),x=(s+l)/(s-l);let S,E;if(d===Aa)S=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(d===Dc)S=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=Aa){const p=this.elements,m=1/(i-e),v=1/(s-l),g=1/(h-c),x=(i+e)*m,S=(s+l)*v;let E,R;if(d===Aa)E=(h+c)*g,R=-2*g;else if(d===Dc)E=c*g,R=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=R,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const qr=new W,Ni=new Ke,dE=new W(0,0,0),pE=new W(1,1,1),rs=new W,ac=new W,ci=new W,O_=new Ke,P_=new bl;class Ki{constructor(e=0,i=0,s=0,l=Ki.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],x=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(x,m),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(_e(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-_e(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(_e(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return O_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return P_.setFromEuler(this),this.setFromQuaternion(P_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ki.DEFAULT_ORDER="XYZ";let Kp=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mE=0;const z_=new W,Yr=new bl,xa=new Ke,sc=new W,pl=new W,gE=new W,vE=new bl,I_=new W(1,0,0),B_=new W(0,1,0),F_=new W(0,0,1),H_={type:"added"},_E={type:"removed"},Wr={type:"childadded",child:null},wd={type:"childremoved",child:null};class Pn extends go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mE++}),this.uuid=Tl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();const e=new W,i=new Ki,s=new bl,l=new W(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ke},normalMatrix:{value:new me}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=Pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Yr.setFromAxisAngle(e,i),this.quaternion.multiply(Yr),this}rotateOnWorldAxis(e,i){return Yr.setFromAxisAngle(e,i),this.quaternion.premultiply(Yr),this}rotateX(e){return this.rotateOnAxis(I_,e)}rotateY(e){return this.rotateOnAxis(B_,e)}rotateZ(e){return this.rotateOnAxis(F_,e)}translateOnAxis(e,i){return z_.copy(e).applyQuaternion(this.quaternion),this.position.add(z_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(I_,e)}translateY(e){return this.translateOnAxis(B_,e)}translateZ(e){return this.translateOnAxis(F_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xa.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?sc.copy(e):sc.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xa.lookAt(pl,sc,this.up):xa.lookAt(sc,pl,this.up),this.quaternion.setFromRotationMatrix(xa),l&&(xa.extractRotation(l.matrixWorld),Yr.setFromRotationMatrix(xa),this.quaternion.premultiply(Yr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H_),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(_E),wd.child=e,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xa.multiply(e.parent.matrixWorld)),e.applyMatrix4(xa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H_),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,gE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,vE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),v=h(e.images),g=h(e.shapes),x=h(e.skeletons),S=h(e.animations),E=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),S.length>0&&(s.animations=S),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Pn.DEFAULT_UP=new W(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new W,ya=new W,Rd=new W,Sa=new W,jr=new W,Zr=new W,G_=new W,Cd=new W,Dd=new W,Nd=new W,Ud=new Ve,Ld=new Ve,Od=new Ve;class Li{constructor(e=new W,i=new W,s=new W){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ui.subVectors(e,i),l.cross(Ui);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ui.subVectors(l,i),ya.subVectors(s,i),Rd.subVectors(e,i);const h=Ui.dot(Ui),d=Ui.dot(ya),p=Ui.dot(Rd),m=ya.dot(ya),v=ya.dot(Rd),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const x=1/g,S=(m*p-d*v)*x,E=(h*v-d*p)*x;return c.set(1-S-E,E,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,s,l,c,h,d,p){return this.getBarycoord(e,i,s,l,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Sa.x),p.addScaledVector(h,Sa.y),p.addScaledVector(d,Sa.z),p)}static getInterpolatedAttribute(e,i,s,l,c,h){return Ud.setScalar(0),Ld.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,i),Ld.fromBufferAttribute(e,s),Od.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Ud,c.x),h.addScaledVector(Ld,c.y),h.addScaledVector(Od,c.z),h}static isFrontFacing(e,i,s,l){return Ui.subVectors(s,i),ya.subVectors(e,i),Ui.cross(ya).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),ya.subVectors(this.a,this.b),Ui.cross(ya).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;jr.subVectors(l,s),Zr.subVectors(c,s),Cd.subVectors(e,s);const p=jr.dot(Cd),m=Zr.dot(Cd);if(p<=0&&m<=0)return i.copy(s);Dd.subVectors(e,l);const v=jr.dot(Dd),g=Zr.dot(Dd);if(v>=0&&g<=v)return i.copy(l);const x=p*g-v*m;if(x<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(jr,h);Nd.subVectors(e,c);const S=jr.dot(Nd),E=Zr.dot(Nd);if(E>=0&&S<=E)return i.copy(c);const R=S*m-p*E;if(R<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(Zr,d);const M=v*E-S*g;if(M<=0&&g-v>=0&&S-E>=0)return G_.subVectors(c,l),d=(g-v)/(g-v+(S-E)),i.copy(l).addScaledVector(G_,d);const y=1/(M+R+x);return h=R*y,d=x*y,i.copy(s).addScaledVector(jr,h).addScaledVector(Zr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ay={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Pd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class xe{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=eE(e,1),i=_e(i,0,1),s=_e(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Pd(h,c,e+1/3),this.g=Pd(h,c,e),this.b=Pd(h,c,e-1/3)}return Le.toWorkingColorSpace(this,l),this}setStyle(e,i=Gn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Gn){const s=ay[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wa(e.r),this.g=wa(e.g),this.b=wa(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gn){return Le.fromWorkingColorSpace(Hn.copy(this),e),Math.round(_e(Hn.r*255,0,255))*65536+Math.round(_e(Hn.g*255,0,255))*256+Math.round(_e(Hn.b*255,0,255))}getHexString(e=Gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,c=Hn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Gn){Le.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,s=Hn.g,l=Hn.b;return e!==Gn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(os),this.setHSL(os.h+e,os.s+i,os.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(os),e.getHSL(rc);const s=_d(os.h,rc.h,i),l=_d(os.s,rc.s,i),c=_d(os.l,rc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new xe;xe.NAMES=ay;let xE=0;class wl extends go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xE++}),this.uuid=Tl(),this.name="",this.type="Material",this.blending=no,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$d,this.blendDst=tp,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=w_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hr,this.stencilZFail=Hr,this.stencilZPass=Hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(s.blending=this.blending),this.side!==ps&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==$d&&(s.blendSrc=this.blendSrc),this.blendDst!==tp&&(s.blendDst=this.blendDst),this.blendEquation!==Ys&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==w_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Hr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Hr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _l extends wl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.combine=Fx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new W,oc=new Yt;class Qi{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=R_,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)oc.fromBufferAttribute(this,i),oc.applyMatrix3(e),this.setXY(i,oc.x,oc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=fl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=ti(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=fl(i,this.array)),i}setX(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=fl(i,this.array)),i}setY(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=fl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=fl(i,this.array)),i}setW(e,i){return this.normalized&&(i=ti(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=ti(i,this.array),s=ti(s,this.array),l=ti(l,this.array),c=ti(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==R_&&(e.usage=this.usage),e}}class sy extends Qi{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class ry extends Qi{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class on extends Qi{constructor(e,i,s){super(new Float32Array(e),i,s)}}let yE=0;const Mi=new Ke,zd=new Pn,Qr=new W,fi=new Al,ml=new Al,An=new W;class Ei extends go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=Tl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ty(e)?ry:sy)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new me().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,s){return Mi.makeTranslation(e,i,s),this.applyMatrix4(Mi),this}scale(e,i,s){return Mi.makeScale(e,i,s),this.applyMatrix4(Mi),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new on(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Al);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];fi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];ml.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,ml.min),fi.expandByPoint(An),An.addVectors(fi.max,ml.max),fi.expandByPoint(An)):(fi.expandByPoint(ml.min),fi.expandByPoint(ml.max))}fi.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)An.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(An));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)An.fromBufferAttribute(d,m),p&&(Qr.fromBufferAttribute(e,m),An.add(Qr)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let O=0;O<s.count;O++)d[O]=new W,p[O]=new W;const m=new W,v=new W,g=new W,x=new Yt,S=new Yt,E=new Yt,R=new W,M=new W;function y(O,w,b){m.fromBufferAttribute(s,O),v.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),x.fromBufferAttribute(c,O),S.fromBufferAttribute(c,w),E.fromBufferAttribute(c,b),v.sub(m),g.sub(m),S.sub(x),E.sub(x);const F=1/(S.x*E.y-E.x*S.y);isFinite(F)&&(R.copy(v).multiplyScalar(E.y).addScaledVector(g,-S.y).multiplyScalar(F),M.copy(g).multiplyScalar(S.x).addScaledVector(v,-E.x).multiplyScalar(F),d[O].add(R),d[w].add(R),d[b].add(R),p[O].add(M),p[w].add(M),p[b].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let O=0,w=U.length;O<w;++O){const b=U[O],F=b.start,et=b.count;for(let H=F,lt=F+et;H<lt;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const L=new W,D=new W,G=new W,I=new W;function z(O){G.fromBufferAttribute(l,O),I.copy(G);const w=d[O];L.copy(w),L.sub(G.multiplyScalar(G.dot(w))).normalize(),D.crossVectors(I,w);const F=D.dot(p[O])<0?-1:1;h.setXYZW(O,L.x,L.y,L.z,F)}for(let O=0,w=U.length;O<w;++O){const b=U[O],F=b.start,et=b.count;for(let H=F,lt=F+et;H<lt;H+=3)z(e.getX(H+0)),z(e.getX(H+1)),z(e.getX(H+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Qi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,S=s.count;x<S;x++)s.setXYZ(x,0,0,0);const l=new W,c=new W,h=new W,d=new W,p=new W,m=new W,v=new W,g=new W;if(e)for(let x=0,S=e.count;x<S;x+=3){const E=e.getX(x+0),R=e.getX(x+1),M=e.getX(x+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,R),m.fromBufferAttribute(s,M),d.add(v),p.add(v),m.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(R,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let x=0,S=i.count;x<S;x+=3)l.fromBufferAttribute(i,x+0),c.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,p){const m=d.array,v=d.itemSize,g=d.normalized,x=new m.constructor(p.length*v);let S=0,E=0;for(let R=0,M=p.length;R<M;R++){d.isInterleavedBufferAttribute?S=p[R]*d.data.stride+d.offset:S=p[R]*v;for(let y=0;y<v;y++)x[E++]=m[S++]}return new Qi(x,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ei,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,g=m.length;v<g;v++){const x=m[v],S=e(x,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,x=m.length;g<x;g++){const S=m[g];v.push(S.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=e.morphAttributes;for(const m in c){const v=[],g=c[m];for(let x=0,S=g.length;x<S;x++)v.push(g[x].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const V_=new Ke,Gs=new iy,lc=new Qp,k_=new W,uc=new W,cc=new W,fc=new W,Id=new W,hc=new W,X_=new W,dc=new W;class en extends Pn{constructor(e=new Ei,i=new _l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){hc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],g=c[p];v!==0&&(Id.fromBufferAttribute(g,e),h?hc.addScaledVector(Id,v):hc.addScaledVector(Id.sub(i),v))}i.add(hc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),lc.copy(s.boundingSphere),lc.applyMatrix4(c),Gs.copy(e.ray).recast(e.near),!(lc.containsPoint(Gs.origin)===!1&&(Gs.intersectSphere(lc,k_)===null||Gs.origin.distanceToSquared(k_)>(e.far-e.near)**2))&&(V_.copy(c).invert(),Gs.copy(e.ray).applyMatrix4(V_),!(s.boundingBox!==null&&Gs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Gs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,x=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,R=x.length;E<R;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let D=U,G=L;D<G;D+=3){const I=d.getX(D),z=d.getX(D+1),O=d.getX(D+2);l=pc(this,y,e,s,m,v,g,I,z,O),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(d.count,S.start+S.count);for(let M=E,y=R;M<y;M+=3){const U=d.getX(M),L=d.getX(M+1),D=d.getX(M+2);l=pc(this,h,e,s,m,v,g,U,L,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,R=x.length;E<R;E++){const M=x[E],y=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let D=U,G=L;D<G;D+=3){const I=D,z=D+1,O=D+2;l=pc(this,y,e,s,m,v,g,I,z,O),l&&(l.faceIndex=Math.floor(D/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,S.start),R=Math.min(p.count,S.start+S.count);for(let M=E,y=R;M<y;M+=3){const U=M,L=M+1,D=M+2;l=pc(this,h,e,s,m,v,g,U,L,D),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function SE(o,e,i,s,l,c,h,d){let p;if(e.side===ei?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,e.side===ps,d),p===null)return null;dc.copy(d),dc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(dc);return m<i.near||m>i.far?null:{distance:m,point:dc.clone(),object:o}}function pc(o,e,i,s,l,c,h,d,p,m){o.getVertexPosition(d,uc),o.getVertexPosition(p,cc),o.getVertexPosition(m,fc);const v=SE(o,e,i,s,uc,cc,fc,X_);if(v){const g=new W;Li.getBarycoord(X_,uc,cc,fc,g),l&&(v.uv=Li.getInterpolatedAttribute(l,d,p,m,g,new Yt)),c&&(v.uv1=Li.getInterpolatedAttribute(c,d,p,m,g,new Yt)),h&&(v.normal=Li.getInterpolatedAttribute(h,d,p,m,g,new W),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:p,c:m,normal:new W,materialIndex:0};Li.getNormal(uc,cc,fc,x.normal),v.face=x,v.barycoord=g}return v}class $s extends Ei{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],g=[];let x=0,S=0;E("z","y","x",-1,-1,s,i,e,h,c,0),E("z","y","x",1,-1,s,i,-e,h,c,1),E("x","z","y",1,1,e,s,i,l,h,2),E("x","z","y",1,-1,e,s,-i,l,h,3),E("x","y","z",1,-1,e,i,s,l,c,4),E("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(g,2));function E(R,M,y,U,L,D,G,I,z,O,w){const b=D/z,F=G/O,et=D/2,H=G/2,lt=I/2,ft=z+1,q=O+1;let it=0,Z=0;const yt=new W;for(let St=0;St<q;St++){const Ht=St*F-H;for(let $t=0;$t<ft;$t++){const bt=$t*b-et;yt[R]=bt*U,yt[M]=Ht*L,yt[y]=lt,m.push(yt.x,yt.y,yt.z),yt[R]=0,yt[M]=0,yt[y]=I>0?1:-1,v.push(yt.x,yt.y,yt.z),g.push($t/z),g.push(1-St/O),it+=1}}for(let St=0;St<O;St++)for(let Ht=0;Ht<z;Ht++){const $t=x+Ht+ft*St,bt=x+Ht+ft*(St+1),C=x+(Ht+1)+ft*(St+1),X=x+(Ht+1)+ft*St;p.push($t,bt,X),p.push(bt,C,X),Z+=6}d.addGroup(S,Z,w),S+=Z,x+=it}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function Wn(o){const e={};for(let i=0;i<o.length;i++){const s=ho(o[i]);for(const l in s)e[l]=s[l]}return e}function ME(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function oy(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const EE={clone:ho,merge:Wn};var TE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ms extends wl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TE,this.fragmentShader=bE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=ME(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ly extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=Aa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new W,q_=new Yt,Y_=new Yt;class hi extends ly{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Ip*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ip*2*Math.atan(Math.tan(vd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,i){return this.getViewBounds(e,q_,Y_),i.subVectors(Y_,q_)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(vd*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Kr=-90,Jr=1;class AE extends Pn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new hi(Kr,Jr,e,i);l.layers=this.layers,this.add(l);const c=new hi(Kr,Jr,e,i);c.layers=this.layers,this.add(c);const h=new hi(Kr,Jr,e,i);h.layers=this.layers,this.add(h);const d=new hi(Kr,Jr,e,i);d.layers=this.layers,this.add(d);const p=new hi(Kr,Jr,e,i);p.layers=this.layers,this.add(p);const m=new hi(Kr,Jr,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(e===Aa)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Dc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,g=e.getRenderTarget(),x=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const R=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=R,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(g,x,S),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class uy extends jn{constructor(e,i,s,l,c,h,d,p,m,v){e=e!==void 0?e:[],i=i!==void 0?i:oo,super(e,i,s,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class wE extends Js{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new uy(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Zi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new $s(5,5,5),c=new ms({name:"CubemapFromEquirect",uniforms:ho(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ei,blending:hs});c.uniforms.tEquirect.value=i;const h=new en(l,c),d=i.minFilter;return i.minFilter===Zs&&(i.minFilter=Zi),new AE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class Uc{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=i}clone(){return new Uc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class RE extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ki,this.environmentIntensity=1,this.environmentRotation=new Ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const Bd=new W,CE=new W,DE=new me;class us{constructor(e=new W(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=Bd.subVectors(s,i).cross(CE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(Bd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||DE.getNormalMatrix(e),l=this.coplanarPoint(Bd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vs=new Qp,mc=new W;class Jp{constructor(e=new us,i=new us,s=new us,l=new us,c=new us,h=new us){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=Aa){const s=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],v=l[5],g=l[6],x=l[7],S=l[8],E=l[9],R=l[10],M=l[11],y=l[12],U=l[13],L=l[14],D=l[15];if(s[0].setComponents(p-c,x-m,M-S,D-y).normalize(),s[1].setComponents(p+c,x+m,M+S,D+y).normalize(),s[2].setComponents(p+h,x+v,M+E,D+U).normalize(),s[3].setComponents(p-h,x-v,M-E,D-U).normalize(),s[4].setComponents(p-d,x-g,M-R,D-L).normalize(),i===Aa)s[5].setComponents(p+d,x+g,M+R,D+L).normalize();else if(i===Dc)s[5].setComponents(d,g,R,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vs)}intersectsSprite(e){return Vs.center.set(0,0,0),Vs.radius=.7071067811865476,Vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(mc.x=l.normal.x>0?e.max.x:e.min.x,mc.y=l.normal.y>0?e.max.y:e.min.y,mc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(mc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fs extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Lc extends jn{constructor(e,i,s,l,c,h,d,p,m){super(e,i,s,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class cy extends jn{constructor(e,i,s,l,c,h,d,p,m,v=io){if(v!==io&&v!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===io&&(s=Ks),s===void 0&&v===co&&(s=uo),super(null,l,c,h,d,p,v,s,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Pi,this.minFilter=p!==void 0?p:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=e*s[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=s[l]-h,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(c-1);const v=s[l],x=s[l+1]-v,S=(h-v)/x;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new Yt:new W);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i){const s=new W,l=[],c=[],h=[],d=new W,p=new Ke;for(let S=0;S<=e;S++){const E=S/e;l[S]=this.getTangentAt(E,new W)}c[0]=new W,h[0]=new W;let m=Number.MAX_VALUE;const v=Math.abs(l[0].x),g=Math.abs(l[0].y),x=Math.abs(l[0].z);v<=m&&(m=v,s.set(1,0,0)),g<=m&&(m=g,s.set(0,1,0)),x<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(_e(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(d,E))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(_e(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let E=1;E<=e;E++)c[E].applyMatrix4(p.makeRotationAxis(l[E],S*E)),h[E].crossVectors(l[E],c[E])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class $p extends Ji{constructor(e=0,i=0,s=1,l=1,c=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(e,i=new Yt){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),g=Math.sin(this.aRotation),x=p-this.aX,S=m-this.aY;p=x*v-S*g+this.aX,m=x*g+S*v+this.aY}return s.set(p,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class NE extends $p{constructor(e,i,s,l,c,h){super(e,i,s,s,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function tm(){let o=0,e=0,i=0,s=0;function l(c,h,d,p){o=c,e=d,i=-3*c+3*h-2*d-p,s=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,m){l(h,d,m*(d-c),m*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,m,v,g){let x=(h-c)/m-(d-c)/(m+v)+(d-h)/v,S=(d-h)/v-(p-h)/(v+g)+(p-d)/g;x*=v,S*=v,l(h,d,x,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+s*d}}}const gc=new W,Fd=new tm,Hd=new tm,Gd=new tm;class UE extends Ji{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new W){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,v;this.closed||d>0?m=l[(d-1)%c]:(gc.subVectors(l[0],l[1]).add(l[0]),m=gc);const g=l[d%c],x=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(gc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=gc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(g),S),R=Math.pow(g.distanceToSquared(x),S),M=Math.pow(x.distanceToSquared(v),S);R<1e-4&&(R=1),E<1e-4&&(E=R),M<1e-4&&(M=R),Fd.initNonuniformCatmullRom(m.x,g.x,x.x,v.x,E,R,M),Hd.initNonuniformCatmullRom(m.y,g.y,x.y,v.y,E,R,M),Gd.initNonuniformCatmullRom(m.z,g.z,x.z,v.z,E,R,M)}else this.curveType==="catmullrom"&&(Fd.initCatmullRom(m.x,g.x,x.x,v.x,this.tension),Hd.initCatmullRom(m.y,g.y,x.y,v.y,this.tension),Gd.initCatmullRom(m.z,g.z,x.z,v.z,this.tension));return s.set(Fd.calc(p),Hd.calc(p),Gd.calc(p)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new W().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function W_(o,e,i,s,l){const c=(s-e)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*s+c+h)*p+(-3*i+3*s-2*c-h)*d+c*o+i}function LE(o,e){const i=1-o;return i*i*e}function OE(o,e){return 2*(1-o)*o*e}function PE(o,e){return o*o*e}function xl(o,e,i,s){return LE(o,e)+OE(o,i)+PE(o,s)}function zE(o,e){const i=1-o;return i*i*i*e}function IE(o,e){const i=1-o;return 3*i*i*o*e}function BE(o,e){return 3*(1-o)*o*o*e}function FE(o,e){return o*o*o*e}function yl(o,e,i,s,l){return zE(o,e)+IE(o,i)+BE(o,s)+FE(o,l)}class fy extends Ji{constructor(e=new Yt,i=new Yt,s=new Yt,l=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new Yt){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(yl(e,l.x,c.x,h.x,d.x),yl(e,l.y,c.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class HE extends Ji{constructor(e=new W,i=new W,s=new W,l=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new W){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(yl(e,l.x,c.x,h.x,d.x),yl(e,l.y,c.y,h.y,d.y),yl(e,l.z,c.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hy extends Ji{constructor(e=new Yt,i=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new Yt){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Yt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class GE extends Ji{constructor(e=new W,i=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new W){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new W){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dy extends Ji{constructor(e=new Yt,i=new Yt,s=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new Yt){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(xl(e,l.x,c.x,h.x),xl(e,l.y,c.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class VE extends Ji{constructor(e=new W,i=new W,s=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new W){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(xl(e,l.x,c.x,h.x),xl(e,l.y,c.y,h.y),xl(e,l.z,c.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class py extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new Yt){const s=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,p=l[h===0?h:h-1],m=l[h],v=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return s.set(W_(d,p.x,m.x,v.x,g.x),W_(d,p.y,m.y,v.y,g.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new Yt().fromArray(l))}return this}}var j_=Object.freeze({__proto__:null,ArcCurve:NE,CatmullRomCurve3:UE,CubicBezierCurve:fy,CubicBezierCurve3:HE,EllipseCurve:$p,LineCurve:hy,LineCurve3:GE,QuadraticBezierCurve:dy,QuadraticBezierCurve3:VE,SplineCurve:py});class kE extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new j_[s](i,e))}return this}getPoint(e,i){const s=e*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=s){const h=l[c]-s,d=this.curves[c],p=d.getLength(),m=p===0?0:1-h/p;return d.getPointAt(m,i)}c++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let s=0,l=this.curves.length;s<l;s++)i+=this.curves[s].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let s;for(let l=0,c=this.curves;l<c.length;l++){const h=c[l],d=h.isEllipseCurve?e*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?e*h.points.length:e,p=h.getPoints(d);for(let m=0;m<p.length;m++){const v=p[m];s&&s.equals(v)||(i.push(v),s=v)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,s=this.curves.length;i<s;i++){const l=this.curves[i];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(new j_[l.type]().fromJSON(l))}return this}}class XE extends kE{constructor(e){super(),this.type="Path",this.currentPoint=new Yt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,s=e.length;i<s;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const s=new hy(this.currentPoint.clone(),new Yt(e,i));return this.curves.push(s),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,s,l){const c=new dy(this.currentPoint.clone(),new Yt(e,i),new Yt(s,l));return this.curves.push(c),this.currentPoint.set(s,l),this}bezierCurveTo(e,i,s,l,c,h){const d=new fy(this.currentPoint.clone(),new Yt(e,i),new Yt(s,l),new Yt(c,h));return this.curves.push(d),this.currentPoint.set(c,h),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),s=new py(i);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,s,l,c,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+d,i+p,s,l,c,h),this}absarc(e,i,s,l,c,h){return this.absellipse(e,i,s,s,l,c,h),this}ellipse(e,i,s,l,c,h,d,p){const m=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(e+m,i+v,s,l,c,h,d,p),this}absellipse(e,i,s,l,c,h,d,p){const m=new $p(e,i,s,l,c,h,d,p);if(this.curves.length>0){const g=m.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(m);const v=m.getPoint(1);return this.currentPoint.copy(v),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class em extends Ei{constructor(e=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=_e(l,0,Math.PI*2);const c=[],h=[],d=[],p=[],m=[],v=1/i,g=new W,x=new Yt,S=new W,E=new W,R=new W;let M=0,y=0;for(let U=0;U<=e.length-1;U++)switch(U){case 0:M=e[U+1].x-e[U].x,y=e[U+1].y-e[U].y,S.x=y*1,S.y=-M,S.z=y*0,R.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case e.length-1:p.push(R.x,R.y,R.z);break;default:M=e[U+1].x-e[U].x,y=e[U+1].y-e[U].y,S.x=y*1,S.y=-M,S.z=y*0,E.copy(S),S.x+=R.x,S.y+=R.y,S.z+=R.z,S.normalize(),p.push(S.x,S.y,S.z),R.copy(E)}for(let U=0;U<=i;U++){const L=s+U*v*l,D=Math.sin(L),G=Math.cos(L);for(let I=0;I<=e.length-1;I++){g.x=e[I].x*D,g.y=e[I].y,g.z=e[I].x*G,h.push(g.x,g.y,g.z),x.x=U/i,x.y=I/(e.length-1),d.push(x.x,x.y);const z=p[3*I+0]*D,O=p[3*I+1],w=p[3*I+0]*G;m.push(z,O,w)}}for(let U=0;U<i;U++)for(let L=0;L<e.length-1;L++){const D=L+U*e.length,G=D,I=D+e.length,z=D+e.length+1,O=D+1;c.push(G,I,O),c.push(z,O,I)}this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("uv",new on(d,2)),this.setAttribute("normal",new on(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new em(e.points,e.segments,e.phiStart,e.phiLength)}}class nm extends em{constructor(e=1,i=1,s=4,l=8){const c=new XE;c.absarc(0,-i/2,e,Math.PI*1.5,0),c.absarc(0,i/2,e,0,Math.PI*.5),super(c.getPoints(s),l),this.type="CapsuleGeometry",this.parameters={radius:e,length:i,capSegments:s,radialSegments:l}}static fromJSON(e){return new nm(e.radius,e.length,e.capSegments,e.radialSegments)}}class im extends Ei{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],p=[],m=new W,v=new Yt;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let g=0,x=3;g<=i;g++,x+=3){const S=s+g/i*l;m.x=e*Math.cos(S),m.y=e*Math.sin(S),h.push(m.x,m.y,m.z),d.push(0,0,1),v.x=(h[x]/e+1)/2,v.y=(h[x+1]/e+1)/2,p.push(v.x,v.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(d,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new im(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class so extends Ei{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],g=[],x=[],S=[];let E=0;const R=[],M=s/2;let y=0;U(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(x,3)),this.setAttribute("uv",new on(S,2));function U(){const D=new W,G=new W;let I=0;const z=(i-e)/s;for(let O=0;O<=c;O++){const w=[],b=O/c,F=b*(i-e)+e;for(let et=0;et<=l;et++){const H=et/l,lt=H*p+d,ft=Math.sin(lt),q=Math.cos(lt);G.x=F*ft,G.y=-b*s+M,G.z=F*q,g.push(G.x,G.y,G.z),D.set(ft,z,q).normalize(),x.push(D.x,D.y,D.z),S.push(H,1-b),w.push(E++)}R.push(w)}for(let O=0;O<l;O++)for(let w=0;w<c;w++){const b=R[w][O],F=R[w+1][O],et=R[w+1][O+1],H=R[w][O+1];(e>0||w!==0)&&(v.push(b,F,H),I+=3),(i>0||w!==c-1)&&(v.push(F,et,H),I+=3)}m.addGroup(y,I,0),y+=I}function L(D){const G=E,I=new Yt,z=new W;let O=0;const w=D===!0?e:i,b=D===!0?1:-1;for(let et=1;et<=l;et++)g.push(0,M*b,0),x.push(0,b,0),S.push(.5,.5),E++;const F=E;for(let et=0;et<=l;et++){const lt=et/l*p+d,ft=Math.cos(lt),q=Math.sin(lt);z.x=w*q,z.y=M*b,z.z=w*ft,g.push(z.x,z.y,z.z),x.push(0,b,0),I.x=ft*.5+.5,I.y=q*.5*b+.5,S.push(I.x,I.y),E++}for(let et=0;et<l;et++){const H=G+et,lt=F+et;D===!0?v.push(lt,lt+1,H):v.push(lt+1,lt,H),O+=3}m.addGroup(y,O,D===!0?1:2),y+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class am extends Ei{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const c=[],h=[];d(l),m(s),v(),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(c.slice(),3)),this.setAttribute("uv",new on(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const L=new W,D=new W,G=new W;for(let I=0;I<i.length;I+=3)S(i[I+0],L),S(i[I+1],D),S(i[I+2],G),p(L,D,G,U)}function p(U,L,D,G){const I=G+1,z=[];for(let O=0;O<=I;O++){z[O]=[];const w=U.clone().lerp(D,O/I),b=L.clone().lerp(D,O/I),F=I-O;for(let et=0;et<=F;et++)et===0&&O===I?z[O][et]=w:z[O][et]=w.clone().lerp(b,et/F)}for(let O=0;O<I;O++)for(let w=0;w<2*(I-O)-1;w++){const b=Math.floor(w/2);w%2===0?(x(z[O][b+1]),x(z[O+1][b]),x(z[O][b])):(x(z[O][b+1]),x(z[O+1][b+1]),x(z[O+1][b]))}}function m(U){const L=new W;for(let D=0;D<c.length;D+=3)L.x=c[D+0],L.y=c[D+1],L.z=c[D+2],L.normalize().multiplyScalar(U),c[D+0]=L.x,c[D+1]=L.y,c[D+2]=L.z}function v(){const U=new W;for(let L=0;L<c.length;L+=3){U.x=c[L+0],U.y=c[L+1],U.z=c[L+2];const D=M(U)/2/Math.PI+.5,G=y(U)/Math.PI+.5;h.push(D,1-G)}E(),g()}function g(){for(let U=0;U<h.length;U+=6){const L=h[U+0],D=h[U+2],G=h[U+4],I=Math.max(L,D,G),z=Math.min(L,D,G);I>.9&&z<.1&&(L<.2&&(h[U+0]+=1),D<.2&&(h[U+2]+=1),G<.2&&(h[U+4]+=1))}}function x(U){c.push(U.x,U.y,U.z)}function S(U,L){const D=U*3;L.x=e[D+0],L.y=e[D+1],L.z=e[D+2]}function E(){const U=new W,L=new W,D=new W,G=new W,I=new Yt,z=new Yt,O=new Yt;for(let w=0,b=0;w<c.length;w+=9,b+=6){U.set(c[w+0],c[w+1],c[w+2]),L.set(c[w+3],c[w+4],c[w+5]),D.set(c[w+6],c[w+7],c[w+8]),I.set(h[b+0],h[b+1]),z.set(h[b+2],h[b+3]),O.set(h[b+4],h[b+5]),G.copy(U).add(L).add(D).divideScalar(3);const F=M(G);R(I,b+0,U,F),R(z,b+2,L,F),R(O,b+4,D,F)}}function R(U,L,D,G){G<0&&U.x===1&&(h[L]=U.x-1),D.x===0&&D.z===0&&(h[L]=G/2/Math.PI+.5)}function M(U){return Math.atan2(U.z,-U.x)}function y(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.vertices,e.indices,e.radius,e.details)}}class sm extends am{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new sm(e.radius,e.detail)}}class po extends Ei{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,g=e/d,x=i/p,S=[],E=[],R=[],M=[];for(let y=0;y<v;y++){const U=y*x-h;for(let L=0;L<m;L++){const D=L*g-c;E.push(D,-U,0),R.push(0,0,1),M.push(L/d),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let U=0;U<d;U++){const L=U+m*y,D=U+m*(y+1),G=U+1+m*(y+1),I=U+1+m*y;S.push(L,D,I),S.push(D,G,I)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(R,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.widthSegments,e.heightSegments)}}class mo extends Ei{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const v=[],g=new W,x=new W,S=[],E=[],R=[],M=[];for(let y=0;y<=s;y++){const U=[],L=y/s;let D=0;y===0&&h===0?D=.5/i:y===s&&p===Math.PI&&(D=-.5/i);for(let G=0;G<=i;G++){const I=G/i;g.x=-e*Math.cos(l+I*c)*Math.sin(h+L*d),g.y=e*Math.cos(h+L*d),g.z=e*Math.sin(l+I*c)*Math.sin(h+L*d),E.push(g.x,g.y,g.z),x.copy(g).normalize(),R.push(x.x,x.y,x.z),M.push(I+D,1-L),U.push(m++)}v.push(U)}for(let y=0;y<s;y++)for(let U=0;U<i;U++){const L=v[y][U+1],D=v[y][U],G=v[y+1][U],I=v[y+1][U+1];(y!==0||h>0)&&S.push(L,D,I),(y!==s-1||p<Math.PI)&&S.push(D,G,I)}this.setIndex(S),this.setAttribute("position",new on(E,3)),this.setAttribute("normal",new on(R,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vn extends wl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jx,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ki,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Z_ extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Yt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _e(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class qE extends wl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class YE extends wl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Pc extends Pn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class WE extends Pc{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Vd=new Ke,Q_=new W,K_=new W;class my{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jp,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Q_.setFromMatrixPosition(e.matrixWorld),i.position.copy(Q_),K_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(K_),i.updateMatrixWorld(),Vd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Vd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const J_=new Ke,gl=new W,kd=new W;class jE extends my{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),gl.setFromMatrixPosition(e.matrixWorld),s.position.copy(gl),kd.copy(s.position),kd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(kd),s.updateMatrixWorld(),l.makeTranslation(-gl.x,-gl.y,-gl.z),J_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(J_)}}class ZE extends Pc{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new jE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class gy extends ly{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class QE extends my{constructor(){super(new gy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class KE extends Pc{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new QE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class JE extends Pc{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class $E extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class tT{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=$_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function $_(){return performance.now()}const tx=new Ke;class eT{constructor(e,i,s=0,l=1/0){this.ray=new iy(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new Kp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return tx.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tx),this}intersectObject(e,i=!0,s=[]){return Bp(e,this,s,i),s.sort(ex),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)Bp(e[l],this,s,i);return s.sort(ex),s}}function ex(o,e){return o.distance-e.distance}function Bp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Bp(c[h],e,i,!0)}}function nx(o,e,i,s){const l=nT(s);switch(i){case qx:return o*e;case Wx:return o*e;case jx:return o*e*2;case Zx:return o*e/l.components*l.byteLength;case Wp:return o*e/l.components*l.byteLength;case Qx:return o*e*2/l.components*l.byteLength;case jp:return o*e*2/l.components*l.byteLength;case Yx:return o*e*3/l.components*l.byteLength;case Oi:return o*e*4/l.components*l.byteLength;case Zp:return o*e*4/l.components*l.byteLength;case Mc:case Ec:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case hp:case pp:return Math.max(o,16)*Math.max(e,8)/4;case fp:case dp:return Math.max(o,8)*Math.max(e,8)/2;case mp:case gp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case vp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _p:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case xp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case yp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Mp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Ep:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Rp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Cp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Dp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Np:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Ac:case Up:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Kx:case Op:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Pp:case zp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function nT(o){switch(o){case Ra:case Vx:return{byteLength:1,components:1};case Sl:case kx:case El:return{byteLength:2,components:1};case qp:case Yp:return{byteLength:2,components:4};case Ks:case Xp:case ba:return{byteLength:4,components:1};case Xx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vy(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function iT(o){const e=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,m,v),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:x,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const v=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,v);else{g.sort((S,E)=>S.start-E.start);let x=0;for(let S=1;S<g.length;S++){const E=g[x],R=g[S];R.start<=E.start+E.count+1?E.count=Math.max(E.count,R.start+R.count-E.start):(++x,g[x]=R)}g.length=x+1;for(let S=0,E=g.length;S<E;S++){const R=g[S];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var aT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sT=`#ifdef USE_ALPHAHASH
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
#endif`,rT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,oT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,uT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cT=`#ifdef USE_AOMAP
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
#endif`,fT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hT=`#ifdef USE_BATCHING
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
#endif`,dT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vT=`#ifdef USE_IRIDESCENCE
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
#endif`,_T=`#ifdef USE_BUMPMAP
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
#endif`,xT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,MT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ET=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,TT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,AT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wT=`#define PI 3.141592653589793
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
} // validated`,RT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,CT=`vec3 transformedNormal = objectNormal;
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
#endif`,DT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,NT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,UT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,LT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,OT="gl_FragColor = linearToOutputTexel( gl_FragColor );",PT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zT=`#ifdef USE_ENVMAP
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
#endif`,IT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,BT=`#ifdef USE_ENVMAP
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
#endif`,FT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,HT=`#ifdef USE_ENVMAP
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
#endif`,GT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,VT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,XT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qT=`#ifdef USE_GRADIENTMAP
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
#endif`,WT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ZT=`uniform bool receiveShadow;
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
#endif`,QT=`#ifdef USE_ENVMAP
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
#endif`,KT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,JT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$T=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eb=`PhysicalMaterial material;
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
#endif`,nb=`struct PhysicalMaterial {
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
}`,ib=`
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
#endif`,ab=`#if defined( RE_IndirectDiffuse )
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
#endif`,sb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ob=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ub=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,db=`#if defined( USE_POINTS_UV )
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
#endif`,pb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_b=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xb=`#ifdef USE_MORPHTARGETS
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
#endif`,yb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ab=`#ifdef USE_NORMALMAP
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
#endif`,wb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Db=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ub=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ob=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ib=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vb=`float getShadowMask() {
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
}`,kb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xb=`#ifdef USE_SKINNING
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
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Wb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kb=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#ifdef USE_TRANSMISSION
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const iA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,aA=`uniform sampler2D t2D;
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
}`,sA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,oA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uA=`#include <common>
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
}`,cA=`#if DEPTH_PACKING == 3200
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
}`,fA=`#define DISTANCE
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
}`,hA=`#define DISTANCE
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
}`,dA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mA=`uniform float scale;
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
}`,gA=`uniform vec3 diffuse;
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
}`,vA=`#include <common>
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
}`,_A=`uniform vec3 diffuse;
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
}`,xA=`#define LAMBERT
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
}`,yA=`#define LAMBERT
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
}`,SA=`#define MATCAP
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
}`,MA=`#define MATCAP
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
}`,EA=`#define NORMAL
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
}`,TA=`#define NORMAL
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
}`,bA=`#define PHONG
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
}`,AA=`#define PHONG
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
}`,wA=`#define STANDARD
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
}`,RA=`#define STANDARD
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
}`,CA=`#define TOON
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
}`,DA=`#define TOON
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
}`,NA=`uniform float size;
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
}`,UA=`uniform vec3 diffuse;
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
}`,LA=`#include <common>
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
}`,OA=`uniform vec3 color;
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
}`,PA=`uniform float rotation;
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
}`,zA=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:aT,alphahash_pars_fragment:sT,alphamap_fragment:rT,alphamap_pars_fragment:oT,alphatest_fragment:lT,alphatest_pars_fragment:uT,aomap_fragment:cT,aomap_pars_fragment:fT,batching_pars_vertex:hT,batching_vertex:dT,begin_vertex:pT,beginnormal_vertex:mT,bsdfs:gT,iridescence_fragment:vT,bumpmap_pars_fragment:_T,clipping_planes_fragment:xT,clipping_planes_pars_fragment:yT,clipping_planes_pars_vertex:ST,clipping_planes_vertex:MT,color_fragment:ET,color_pars_fragment:TT,color_pars_vertex:bT,color_vertex:AT,common:wT,cube_uv_reflection_fragment:RT,defaultnormal_vertex:CT,displacementmap_pars_vertex:DT,displacementmap_vertex:NT,emissivemap_fragment:UT,emissivemap_pars_fragment:LT,colorspace_fragment:OT,colorspace_pars_fragment:PT,envmap_fragment:zT,envmap_common_pars_fragment:IT,envmap_pars_fragment:BT,envmap_pars_vertex:FT,envmap_physical_pars_fragment:QT,envmap_vertex:HT,fog_vertex:GT,fog_pars_vertex:VT,fog_fragment:kT,fog_pars_fragment:XT,gradientmap_pars_fragment:qT,lightmap_pars_fragment:YT,lights_lambert_fragment:WT,lights_lambert_pars_fragment:jT,lights_pars_begin:ZT,lights_toon_fragment:KT,lights_toon_pars_fragment:JT,lights_phong_fragment:$T,lights_phong_pars_fragment:tb,lights_physical_fragment:eb,lights_physical_pars_fragment:nb,lights_fragment_begin:ib,lights_fragment_maps:ab,lights_fragment_end:sb,logdepthbuf_fragment:rb,logdepthbuf_pars_fragment:ob,logdepthbuf_pars_vertex:lb,logdepthbuf_vertex:ub,map_fragment:cb,map_pars_fragment:fb,map_particle_fragment:hb,map_particle_pars_fragment:db,metalnessmap_fragment:pb,metalnessmap_pars_fragment:mb,morphinstance_vertex:gb,morphcolor_vertex:vb,morphnormal_vertex:_b,morphtarget_pars_vertex:xb,morphtarget_vertex:yb,normal_fragment_begin:Sb,normal_fragment_maps:Mb,normal_pars_fragment:Eb,normal_pars_vertex:Tb,normal_vertex:bb,normalmap_pars_fragment:Ab,clearcoat_normal_fragment_begin:wb,clearcoat_normal_fragment_maps:Rb,clearcoat_pars_fragment:Cb,iridescence_pars_fragment:Db,opaque_fragment:Nb,packing:Ub,premultiplied_alpha_fragment:Lb,project_vertex:Ob,dithering_fragment:Pb,dithering_pars_fragment:zb,roughnessmap_fragment:Ib,roughnessmap_pars_fragment:Bb,shadowmap_pars_fragment:Fb,shadowmap_pars_vertex:Hb,shadowmap_vertex:Gb,shadowmask_pars_fragment:Vb,skinbase_vertex:kb,skinning_pars_vertex:Xb,skinning_vertex:qb,skinnormal_vertex:Yb,specularmap_fragment:Wb,specularmap_pars_fragment:jb,tonemapping_fragment:Zb,tonemapping_pars_fragment:Qb,transmission_fragment:Kb,transmission_pars_fragment:Jb,uv_pars_fragment:$b,uv_pars_vertex:tA,uv_vertex:eA,worldpos_vertex:nA,background_vert:iA,background_frag:aA,backgroundCube_vert:sA,backgroundCube_frag:rA,cube_vert:oA,cube_frag:lA,depth_vert:uA,depth_frag:cA,distanceRGBA_vert:fA,distanceRGBA_frag:hA,equirect_vert:dA,equirect_frag:pA,linedashed_vert:mA,linedashed_frag:gA,meshbasic_vert:vA,meshbasic_frag:_A,meshlambert_vert:xA,meshlambert_frag:yA,meshmatcap_vert:SA,meshmatcap_frag:MA,meshnormal_vert:EA,meshnormal_frag:TA,meshphong_vert:bA,meshphong_frag:AA,meshphysical_vert:wA,meshphysical_frag:RA,meshtoon_vert:CA,meshtoon_frag:DA,points_vert:NA,points_frag:UA,shadow_vert:LA,shadow_frag:OA,sprite_vert:PA,sprite_frag:zA},Ft={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ji={basic:{uniforms:Wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Wn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Wn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Wn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new xe(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Wn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Wn([Ft.points,Ft.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Wn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Wn([Ft.common,Ft.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Wn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Wn([Ft.sprite,Ft.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Wn([Ft.common,Ft.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Wn([Ft.lights,Ft.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ji.physical={uniforms:Wn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const vc={r:0,b:0,g:0},ks=new Ki,IA=new Ke;function BA(o,e,i,s,l,c,h){const d=new xe(0);let p=c===!0?0:1,m,v,g=null,x=0,S=null;function E(L){let D=L.isScene===!0?L.background:null;return D&&D.isTexture&&(D=(L.backgroundBlurriness>0?i:e).get(D)),D}function R(L){let D=!1;const G=E(L);G===null?y(d,p):G&&G.isColor&&(y(G,1),D=!0);const I=o.xr.getEnvironmentBlendMode();I==="additive"?s.buffers.color.setClear(0,0,0,1,h):I==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,D){const G=E(D);G&&(G.isCubeTexture||G.mapping===Oc)?(v===void 0&&(v=new en(new $s(1,1,1),new ms({name:"BackgroundCubeMaterial",uniforms:ho(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(I,z,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),ks.copy(D.backgroundRotation),ks.x*=-1,ks.y*=-1,ks.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),v.material.uniforms.envMap.value=G,v.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(IA.makeRotationFromEuler(ks)),v.material.toneMapped=Le.getTransfer(G.colorSpace)!==Ge,(g!==G||x!==G.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,g=G,x=G.version,S=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):G&&G.isTexture&&(m===void 0&&(m=new en(new po(2,2),new ms({name:"BackgroundMaterial",uniforms:ho(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=G,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=Le.getTransfer(G.colorSpace)!==Ge,G.matrixAutoUpdate===!0&&G.updateMatrix(),m.material.uniforms.uvTransform.value.copy(G.matrix),(g!==G||x!==G.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=G,x=G.version,S=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function y(L,D){L.getRGB(vc,oy(o)),s.buffers.color.setClear(vc.r,vc.g,vc.b,D,h)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),m!==void 0&&(m.geometry.dispose(),m.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(L,D=1){d.set(L),p=D,y(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,y(d,p)},render:R,addToRenderList:M,dispose:U}}function FA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let c=l,h=!1;function d(b,F,et,H,lt){let ft=!1;const q=g(H,et,F);c!==q&&(c=q,m(c.object)),ft=S(b,H,et,lt),ft&&E(b,H,et,lt),lt!==null&&e.update(lt,o.ELEMENT_ARRAY_BUFFER),(ft||h)&&(h=!1,D(b,F,et,H),lt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(lt).buffer))}function p(){return o.createVertexArray()}function m(b){return o.bindVertexArray(b)}function v(b){return o.deleteVertexArray(b)}function g(b,F,et){const H=et.wireframe===!0;let lt=s[b.id];lt===void 0&&(lt={},s[b.id]=lt);let ft=lt[F.id];ft===void 0&&(ft={},lt[F.id]=ft);let q=ft[H];return q===void 0&&(q=x(p()),ft[H]=q),q}function x(b){const F=[],et=[],H=[];for(let lt=0;lt<i;lt++)F[lt]=0,et[lt]=0,H[lt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:et,attributeDivisors:H,object:b,attributes:{},index:null}}function S(b,F,et,H){const lt=c.attributes,ft=F.attributes;let q=0;const it=et.getAttributes();for(const Z in it)if(it[Z].location>=0){const St=lt[Z];let Ht=ft[Z];if(Ht===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(Ht=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(Ht=b.instanceColor)),St===void 0||St.attribute!==Ht||Ht&&St.data!==Ht.data)return!0;q++}return c.attributesNum!==q||c.index!==H}function E(b,F,et,H){const lt={},ft=F.attributes;let q=0;const it=et.getAttributes();for(const Z in it)if(it[Z].location>=0){let St=ft[Z];St===void 0&&(Z==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),Z==="instanceColor"&&b.instanceColor&&(St=b.instanceColor));const Ht={};Ht.attribute=St,St&&St.data&&(Ht.data=St.data),lt[Z]=Ht,q++}c.attributes=lt,c.attributesNum=q,c.index=H}function R(){const b=c.newAttributes;for(let F=0,et=b.length;F<et;F++)b[F]=0}function M(b){y(b,0)}function y(b,F){const et=c.newAttributes,H=c.enabledAttributes,lt=c.attributeDivisors;et[b]=1,H[b]===0&&(o.enableVertexAttribArray(b),H[b]=1),lt[b]!==F&&(o.vertexAttribDivisor(b,F),lt[b]=F)}function U(){const b=c.newAttributes,F=c.enabledAttributes;for(let et=0,H=F.length;et<H;et++)F[et]!==b[et]&&(o.disableVertexAttribArray(et),F[et]=0)}function L(b,F,et,H,lt,ft,q){q===!0?o.vertexAttribIPointer(b,F,et,lt,ft):o.vertexAttribPointer(b,F,et,H,lt,ft)}function D(b,F,et,H){R();const lt=H.attributes,ft=et.getAttributes(),q=F.defaultAttributeValues;for(const it in ft){const Z=ft[it];if(Z.location>=0){let yt=lt[it];if(yt===void 0&&(it==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),it==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor)),yt!==void 0){const St=yt.normalized,Ht=yt.itemSize,$t=e.get(yt);if($t===void 0)continue;const bt=$t.buffer,C=$t.type,X=$t.bytesPerElement,pt=C===o.INT||C===o.UNSIGNED_INT||yt.gpuType===Xp;if(yt.isInterleavedBufferAttribute){const ct=yt.data,Tt=ct.stride,wt=yt.offset;if(ct.isInstancedInterleavedBuffer){for(let Ot=0;Ot<Z.locationSize;Ot++)y(Z.location+Ot,ct.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Ot=0;Ot<Z.locationSize;Ot++)M(Z.location+Ot);o.bindBuffer(o.ARRAY_BUFFER,bt);for(let Ot=0;Ot<Z.locationSize;Ot++)L(Z.location+Ot,Ht/Z.locationSize,C,St,Tt*X,(wt+Ht/Z.locationSize*Ot)*X,pt)}else{if(yt.isInstancedBufferAttribute){for(let ct=0;ct<Z.locationSize;ct++)y(Z.location+ct,yt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let ct=0;ct<Z.locationSize;ct++)M(Z.location+ct);o.bindBuffer(o.ARRAY_BUFFER,bt);for(let ct=0;ct<Z.locationSize;ct++)L(Z.location+ct,Ht/Z.locationSize,C,St,Ht*X,Ht/Z.locationSize*ct*X,pt)}}else if(q!==void 0){const St=q[it];if(St!==void 0)switch(St.length){case 2:o.vertexAttrib2fv(Z.location,St);break;case 3:o.vertexAttrib3fv(Z.location,St);break;case 4:o.vertexAttrib4fv(Z.location,St);break;default:o.vertexAttrib1fv(Z.location,St)}}}}U()}function G(){O();for(const b in s){const F=s[b];for(const et in F){const H=F[et];for(const lt in H)v(H[lt].object),delete H[lt];delete F[et]}delete s[b]}}function I(b){if(s[b.id]===void 0)return;const F=s[b.id];for(const et in F){const H=F[et];for(const lt in H)v(H[lt].object),delete H[lt];delete F[et]}delete s[b.id]}function z(b){for(const F in s){const et=s[F];if(et[b.id]===void 0)continue;const H=et[b.id];for(const lt in H)v(H[lt].object),delete H[lt];delete et[b.id]}}function O(){w(),h=!0,c!==l&&(c=l,m(c.object))}function w(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:O,resetDefaultState:w,dispose:G,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:R,enableAttribute:M,disableUnusedAttributes:U}}function HA(o,e,i){let s;function l(m){s=m}function c(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function h(m,v,g){g!==0&&(o.drawArraysInstanced(s,m,v,g),i.update(v,s,g))}function d(m,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,g);let S=0;for(let E=0;E<g;E++)S+=v[E];i.update(S,s,1)}function p(m,v,g,x){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let E=0;E<m.length;E++)h(m[E],v[E],x[E]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,v,0,x,0,g);let E=0;for(let R=0;R<g;R++)E+=v[R]*x[R];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function GA(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(z){return!(z!==Oi&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const O=z===El&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ra&&s.convert(z)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ba&&!O)}function p(z){if(z==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),G=E>0,I=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:S,maxVertexTextures:E,maxTextureSize:R,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:D,vertexTextures:G,maxSamples:I}}function VA(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new us,d=new me,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const S=g.length!==0||x||s!==0||l;return l=x,s=g.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,x){i=v(g,x,0)},this.setState=function(g,x,S){const E=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,y=o.get(g);if(!l||E===null||E.length===0||c&&!M)c?v(null):m();else{const U=c?0:s,L=U*4;let D=y.clippingState||null;p.value=D,D=v(E,x,L,S);for(let G=0;G!==L;++G)D[G]=i[G];y.clippingState=D,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,x,S,E){const R=g!==null?g.length:0;let M=null;if(R!==0){if(M=p.value,E!==!0||M===null){const y=S+R*4,U=x.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let L=0,D=S;L!==R;++L,D+=4)h.copy(g[L]).applyMatrix4(U,d),h.normal.toArray(M,D),M[D+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function kA(o){let e=new WeakMap;function i(h,d){return d===lp?h.mapping=oo:d===up&&(h.mapping=lo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===lp||d===up)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new wE(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const eo=4,ix=[.125,.215,.35,.446,.526,.582],Ws=20,Xd=new gy,ax=new xe;let qd=null,Yd=0,Wd=0,jd=!1;const qs=(1+Math.sqrt(5))/2,$r=1/qs,sx=[new W(-qs,$r,0),new W(qs,$r,0),new W(-$r,0,qs),new W($r,0,qs),new W(0,qs,-$r),new W(0,qs,$r),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)];class rx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){qd=this._renderer.getRenderTarget(),Yd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ux(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qd,Yd,Wd),this._renderer.xr.enabled=jd,e.scissorTest=!1,_c(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===oo||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qd=this._renderer.getRenderTarget(),Yd=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),jd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:El,format:Oi,colorSpace:fo,depthBuffer:!1},l=ox(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ox(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=XA(c)),this._blurMaterial=qA(c,e,i)}return l}_compileMaterial(e){const i=new en(this._lodPlanes[0],e);this._renderer.compile(i,Xd)}_sceneToCubeUV(e,i,s,l){const d=new hi(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,x=v.toneMapping;v.getClearColor(ax),v.toneMapping=ds,v.autoClear=!1;const S=new _l({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1}),E=new en(new $s,S);let R=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,R=!0):(S.color.copy(ax),R=!0);for(let y=0;y<6;y++){const U=y%3;U===0?(d.up.set(0,p[y],0),d.lookAt(m[y],0,0)):U===1?(d.up.set(0,0,p[y]),d.lookAt(0,m[y],0)):(d.up.set(0,p[y],0),d.lookAt(0,0,m[y]));const L=this._cubeSize;_c(l,U*L,y>2?L:0,L,L),v.setRenderTarget(l),R&&v.render(E,d),v.render(e,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=x,v.autoClear=g,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===oo||e.mapping===lo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ux()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lx());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new en(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;_c(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Xd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=sx[(l-c-1)%sx.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new en(this._lodPlanes[l],m),x=m.uniforms,S=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Ws-1),R=c/E,M=isFinite(c)?1+Math.floor(v*R):Ws;M>Ws&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ws}`);const y=[];let U=0;for(let z=0;z<Ws;++z){const O=z/R,w=Math.exp(-O*O/2);y.push(w),z===0?U+=w:z<M&&(U+=2*w)}for(let z=0;z<y.length;z++)y[z]=y[z]/U;x.envMap.value=e.texture,x.samples.value=M,x.weights.value=y,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:L}=this;x.dTheta.value=E,x.mipInt.value=L-s;const D=this._sizeLods[l],G=3*D*(l>L-eo?l-L+eo:0),I=4*(this._cubeSize-D);_c(i,G,I,3*D,2*D),p.setRenderTarget(i),p.render(g,Xd)}}function XA(o){const e=[],i=[],s=[];let l=o;const c=o-eo+1+ix.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-eo?p=ix[h-o+eo-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),v=-m,g=1+m,x=[v,v,g,v,g,g,v,v,g,g,v,g],S=6,E=6,R=3,M=2,y=1,U=new Float32Array(R*E*S),L=new Float32Array(M*E*S),D=new Float32Array(y*E*S);for(let I=0;I<S;I++){const z=I%3*2/3-1,O=I>2?0:-1,w=[z,O,0,z+2/3,O,0,z+2/3,O+1,0,z,O,0,z+2/3,O+1,0,z,O+1,0];U.set(w,R*E*I),L.set(x,M*E*I);const b=[I,I,I,I,I,I];D.set(b,y*E*I)}const G=new Ei;G.setAttribute("position",new Qi(U,R)),G.setAttribute("uv",new Qi(L,M)),G.setAttribute("faceIndex",new Qi(D,y)),e.push(G),l>eo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ox(o,e,i){const s=new Js(o,e,i);return s.texture.mapping=Oc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function _c(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function qA(o,e,i){const s=new Float32Array(Ws),l=new W(0,1,0);return new ms({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:rm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function lx(){return new ms({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rm(),fragmentShader:`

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
		`,blending:hs,depthTest:!1,depthWrite:!1})}function ux(){return new ms({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function rm(){return`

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
	`}function YA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===lp||p===up,v=p===oo||p===lo;if(m||v){let g=e.get(d);const x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new rx(o)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new rx(o)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function WA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&to("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function jA(o,e,i,s){const l={},c=new WeakMap;function h(g){const x=g.target;x.index!==null&&e.remove(x.index);for(const E in x.attributes)e.remove(x.attributes[E]);x.removeEventListener("dispose",h),delete l[x.id];const S=c.get(x);S&&(e.remove(S),c.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(g,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function p(g){const x=g.attributes;for(const S in x)e.update(x[S],o.ARRAY_BUFFER)}function m(g){const x=[],S=g.index,E=g.attributes.position;let R=0;if(S!==null){const U=S.array;R=S.version;for(let L=0,D=U.length;L<D;L+=3){const G=U[L+0],I=U[L+1],z=U[L+2];x.push(G,I,I,z,z,G)}}else if(E!==void 0){const U=E.array;R=E.version;for(let L=0,D=U.length/3-1;L<D;L+=3){const G=L+0,I=L+1,z=L+2;x.push(G,I,I,z,z,G)}}else return;const M=new(ty(x)?ry:sy)(x,1);M.version=R;const y=c.get(g);y&&e.remove(y),c.set(g,M)}function v(g){const x=c.get(g);if(x){const S=g.index;S!==null&&x.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function ZA(o,e,i){let s;function l(x){s=x}let c,h;function d(x){c=x.type,h=x.bytesPerElement}function p(x,S){o.drawElements(s,S,c,x*h),i.update(S,s,1)}function m(x,S,E){E!==0&&(o.drawElementsInstanced(s,S,c,x*h,E),i.update(S,s,E))}function v(x,S,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,x,0,E);let M=0;for(let y=0;y<E;y++)M+=S[y];i.update(M,s,1)}function g(x,S,E,R){if(E===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<x.length;y++)m(x[y]/h,S[y],R[y]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,x,0,R,0,E);let y=0;for(let U=0;U<E;U++)y+=S[U]*R[U];i.update(y,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function QA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function KA(o,e,i){const s=new WeakMap,l=new Ve;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==g){let b=function(){O.dispose(),s.delete(d),d.removeEventListener("dispose",b)};var S=b;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let D=0;E===!0&&(D=1),R===!0&&(D=2),M===!0&&(D=3);let G=d.attributes.position.count*D,I=1;G>e.maxTextureSize&&(I=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const z=new Float32Array(G*I*4*g),O=new ny(z,G,I,g);O.type=ba,O.needsUpdate=!0;const w=D*4;for(let F=0;F<g;F++){const et=y[F],H=U[F],lt=L[F],ft=G*I*4*F;for(let q=0;q<et.count;q++){const it=q*w;E===!0&&(l.fromBufferAttribute(et,q),z[ft+it+0]=l.x,z[ft+it+1]=l.y,z[ft+it+2]=l.z,z[ft+it+3]=0),R===!0&&(l.fromBufferAttribute(H,q),z[ft+it+4]=l.x,z[ft+it+5]=l.y,z[ft+it+6]=l.z,z[ft+it+7]=0),M===!0&&(l.fromBufferAttribute(lt,q),z[ft+it+8]=l.x,z[ft+it+9]=l.y,z[ft+it+10]=l.z,z[ft+it+11]=lt.itemSize===4?l.w:1)}}x={count:g,texture:O,size:new Yt(G,I)},s.set(d,x),d.addEventListener("dispose",b)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const R=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:c}}function JA(o,e,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,v=p.geometry,g=e.get(p,v);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const x=p.skeleton;l.get(x)!==m&&(x.update(),l.set(x,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}const _y=new jn,cx=new cy(1,1),xy=new ny,yy=new fE,Sy=new uy,fx=[],hx=[],dx=new Float32Array(16),px=new Float32Array(9),mx=new Float32Array(4);function vo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=fx[l];if(c===void 0&&(c=new Float32Array(l),fx[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function xn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function zc(o,e){let i=hx[e];i===void 0&&(i=new Int32Array(e),hx[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function $A(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function t2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),xn(i,e)}}function e2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),xn(i,e)}}function n2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),xn(i,e)}}function i2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;mx.set(s),o.uniformMatrix2fv(this.addr,!1,mx),xn(i,s)}}function a2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;px.set(s),o.uniformMatrix3fv(this.addr,!1,px),xn(i,s)}}function s2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),xn(i,e)}else{if(_n(i,s))return;dx.set(s),o.uniformMatrix4fv(this.addr,!1,dx),xn(i,s)}}function r2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function o2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),xn(i,e)}}function l2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),xn(i,e)}}function u2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),xn(i,e)}}function c2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function f2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),xn(i,e)}}function h2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),xn(i,e)}}function d2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),xn(i,e)}}function p2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(cx.compareFunction=$x,c=cx):c=_y,i.setTexture2D(e||c,l)}function m2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||yy,l)}function g2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||Sy,l)}function v2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||xy,l)}function _2(o){switch(o){case 5126:return $A;case 35664:return t2;case 35665:return e2;case 35666:return n2;case 35674:return i2;case 35675:return a2;case 35676:return s2;case 5124:case 35670:return r2;case 35667:case 35671:return o2;case 35668:case 35672:return l2;case 35669:case 35673:return u2;case 5125:return c2;case 36294:return f2;case 36295:return h2;case 36296:return d2;case 35678:case 36198:case 36298:case 36306:case 35682:return p2;case 35679:case 36299:case 36307:return m2;case 35680:case 36300:case 36308:case 36293:return g2;case 36289:case 36303:case 36311:case 36292:return v2}}function x2(o,e){o.uniform1fv(this.addr,e)}function y2(o,e){const i=vo(e,this.size,2);o.uniform2fv(this.addr,i)}function S2(o,e){const i=vo(e,this.size,3);o.uniform3fv(this.addr,i)}function M2(o,e){const i=vo(e,this.size,4);o.uniform4fv(this.addr,i)}function E2(o,e){const i=vo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function T2(o,e){const i=vo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function b2(o,e){const i=vo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function A2(o,e){o.uniform1iv(this.addr,e)}function w2(o,e){o.uniform2iv(this.addr,e)}function R2(o,e){o.uniform3iv(this.addr,e)}function C2(o,e){o.uniform4iv(this.addr,e)}function D2(o,e){o.uniform1uiv(this.addr,e)}function N2(o,e){o.uniform2uiv(this.addr,e)}function U2(o,e){o.uniform3uiv(this.addr,e)}function L2(o,e){o.uniform4uiv(this.addr,e)}function O2(o,e,i){const s=this.cache,l=e.length,c=zc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||_y,c[h])}function P2(o,e,i){const s=this.cache,l=e.length,c=zc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||yy,c[h])}function z2(o,e,i){const s=this.cache,l=e.length,c=zc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Sy,c[h])}function I2(o,e,i){const s=this.cache,l=e.length,c=zc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),xn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||xy,c[h])}function B2(o){switch(o){case 5126:return x2;case 35664:return y2;case 35665:return S2;case 35666:return M2;case 35674:return E2;case 35675:return T2;case 35676:return b2;case 5124:case 35670:return A2;case 35667:case 35671:return w2;case 35668:case 35672:return R2;case 35669:case 35673:return C2;case 5125:return D2;case 36294:return N2;case 36295:return U2;case 36296:return L2;case 35678:case 36198:case 36298:case 36306:case 35682:return O2;case 35679:case 36299:case 36307:return P2;case 35680:case 36300:case 36308:case 36293:return z2;case 36289:case 36303:case 36311:case 36292:return I2}}class F2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=_2(i.type)}}class H2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=B2(i.type)}}class G2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const Zd=/(\w+)(\])?(\[|\.)?/g;function gx(o,e){o.seq.push(e),o.map[e.id]=e}function V2(o,e,i){const s=o.name,l=s.length;for(Zd.lastIndex=0;;){const c=Zd.exec(s),h=Zd.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){gx(i,m===void 0?new F2(d,o,e):new H2(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new G2(d),gx(i,g)),i=g}}}class wc{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);V2(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function vx(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const k2=37297;let X2=0;function q2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const _x=new me;function Y2(o){Le._getMatrix(_x,Le.workingColorSpace,o);const e=`mat3( ${_x.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case Cc:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function xx(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+q2(o.getShaderSource(e),h)}else return l}function W2(o,e){const i=Y2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function j2(o,e){let i;switch(e){case B1:i="Linear";break;case F1:i="Reinhard";break;case H1:i="Cineon";break;case Hx:i="ACESFilmic";break;case V1:i="AgX";break;case k1:i="Neutral";break;case G1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xc=new W;function Z2(){Le.getLuminanceCoefficients(xc);const o=xc.x.toFixed(4),e=xc.y.toFixed(4),i=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function K2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function J2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function yx(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fp(o){return o.replace($2,ew)}const tw=new Map;function ew(o,e){let i=ge[e];if(i===void 0){const s=tw.get(e);if(s!==void 0)i=ge[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return Fp(i)}const nw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mx(o){return o.replace(nw,iw)}function iw(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Ex(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function aw(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ix?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Bx?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ea&&(e="SHADOWMAP_TYPE_VSM"),e}function sw(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case oo:case lo:e="ENVMAP_TYPE_CUBE";break;case Oc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rw(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case lo:e="ENVMAP_MODE_REFRACTION";break}return e}function ow(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Fx:e="ENVMAP_BLENDING_MULTIPLY";break;case z1:e="ENVMAP_BLENDING_MIX";break;case I1:e="ENVMAP_BLENDING_ADD";break}return e}function lw(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function uw(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=aw(i),m=sw(i),v=rw(i),g=ow(i),x=lw(i),S=Q2(i),E=K2(c),R=l.createProgram();let M,y,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(vl).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(vl).join(`
`),y.length>0&&(y+=`
`)):(M=[Ex(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),y=[Ex(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ds?"#define TONE_MAPPING":"",i.toneMapping!==ds?ge.tonemapping_pars_fragment:"",i.toneMapping!==ds?j2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,W2("linearToOutputTexel",i.outputColorSpace),Z2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=Fp(h),h=yx(h,i),h=Sx(h,i),d=Fp(d),d=yx(d,i),d=Sx(d,i),h=Mx(h),d=Mx(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",i.glslVersion===C_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===C_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const L=U+M+h,D=U+y+d,G=vx(l,l.VERTEX_SHADER,L),I=vx(l,l.FRAGMENT_SHADER,D);l.attachShader(R,G),l.attachShader(R,I),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function z(F){if(o.debug.checkShaderErrors){const et=l.getProgramInfoLog(R).trim(),H=l.getShaderInfoLog(G).trim(),lt=l.getShaderInfoLog(I).trim();let ft=!0,q=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(ft=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,G,I);else{const it=xx(l,G,"vertex"),Z=xx(l,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+et+`
`+it+`
`+Z)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(H===""||lt==="")&&(q=!1);q&&(F.diagnostics={runnable:ft,programLog:et,vertexShader:{log:H,prefix:M},fragmentShader:{log:lt,prefix:y}})}l.deleteShader(G),l.deleteShader(I),O=new wc(l,R),w=J2(l,R)}let O;this.getUniforms=function(){return O===void 0&&z(this),O};let w;this.getAttributes=function(){return w===void 0&&z(this),w};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=l.getProgramParameter(R,k2)),b},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=X2++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=G,this.fragmentShader=I,this}let cw=0;class fw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new hw(e),i.set(e,s)),s}}class hw{constructor(e){this.id=cw++,this.code=e,this.usedTimes=0}}function dw(o,e,i,s,l,c,h){const d=new Kp,p=new fw,m=new Set,v=[],g=l.logarithmicDepthBuffer,x=l.vertexTextures;let S=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(w){return m.add(w),w===0?"uv":`uv${w}`}function M(w,b,F,et,H){const lt=et.fog,ft=H.geometry,q=w.isMeshStandardMaterial?et.environment:null,it=(w.isMeshStandardMaterial?i:e).get(w.envMap||q),Z=it&&it.mapping===Oc?it.image.height:null,yt=E[w.type];w.precision!==null&&(S=l.getMaxPrecision(w.precision),S!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",S,"instead."));const St=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ht=St!==void 0?St.length:0;let $t=0;ft.morphAttributes.position!==void 0&&($t=1),ft.morphAttributes.normal!==void 0&&($t=2),ft.morphAttributes.color!==void 0&&($t=3);let bt,C,X,pt;if(yt){const Ae=ji[yt];bt=Ae.vertexShader,C=Ae.fragmentShader}else bt=w.vertexShader,C=w.fragmentShader,p.update(w),X=p.getVertexShaderID(w),pt=p.getFragmentShaderID(w);const ct=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),wt=H.isInstancedMesh===!0,Ot=H.isBatchedMesh===!0,At=!!w.map,Dt=!!w.matcap,Re=!!it,k=!!w.aoMap,an=!!w.lightMap,ae=!!w.bumpMap,Kt=!!w.normalMap,Nt=!!w.displacementMap,de=!!w.emissiveMap,jt=!!w.metalnessMap,P=!!w.roughnessMap,A=w.anisotropy>0,j=w.clearcoat>0,mt=w.dispersion>0,_t=w.iridescence>0,st=w.sheen>0,Pt=w.transmission>0,Rt=A&&!!w.anisotropyMap,Ct=j&&!!w.clearcoatMap,ce=j&&!!w.clearcoatNormalMap,Mt=j&&!!w.clearcoatRoughnessMap,Xt=_t&&!!w.iridescenceMap,Jt=_t&&!!w.iridescenceThicknessMap,ee=st&&!!w.sheenColorMap,kt=st&&!!w.sheenRoughnessMap,pe=!!w.specularMap,le=!!w.specularColorMap,Pe=!!w.specularIntensityMap,Y=Pt&&!!w.transmissionMap,Bt=Pt&&!!w.thicknessMap,ht=!!w.gradientMap,xt=!!w.alphaMap,Gt=w.alphaTest>0,Vt=!!w.alphaHash,ue=!!w.extensions;let Je=ds;w.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Je=o.toneMapping);const yn={shaderID:yt,shaderType:w.type,shaderName:w.name,vertexShader:bt,fragmentShader:C,defines:w.defines,customVertexShaderID:X,customFragmentShaderID:pt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:S,batching:Ot,batchingColor:Ot&&H._colorsTexture!==null,instancing:wt,instancingColor:wt&&H.instanceColor!==null,instancingMorph:wt&&H.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ct===null?o.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:fo,alphaToCoverage:!!w.alphaToCoverage,map:At,matcap:Dt,envMap:Re,envMapMode:Re&&it.mapping,envMapCubeUVHeight:Z,aoMap:k,lightMap:an,bumpMap:ae,normalMap:Kt,displacementMap:x&&Nt,emissiveMap:de,normalMapObjectSpace:Kt&&w.normalMapType===W1,normalMapTangentSpace:Kt&&w.normalMapType===Jx,metalnessMap:jt,roughnessMap:P,anisotropy:A,anisotropyMap:Rt,clearcoat:j,clearcoatMap:Ct,clearcoatNormalMap:ce,clearcoatRoughnessMap:Mt,dispersion:mt,iridescence:_t,iridescenceMap:Xt,iridescenceThicknessMap:Jt,sheen:st,sheenColorMap:ee,sheenRoughnessMap:kt,specularMap:pe,specularColorMap:le,specularIntensityMap:Pe,transmission:Pt,transmissionMap:Y,thicknessMap:Bt,gradientMap:ht,opaque:w.transparent===!1&&w.blending===no&&w.alphaToCoverage===!1,alphaMap:xt,alphaTest:Gt,alphaHash:Vt,combine:w.combine,mapUv:At&&R(w.map.channel),aoMapUv:k&&R(w.aoMap.channel),lightMapUv:an&&R(w.lightMap.channel),bumpMapUv:ae&&R(w.bumpMap.channel),normalMapUv:Kt&&R(w.normalMap.channel),displacementMapUv:Nt&&R(w.displacementMap.channel),emissiveMapUv:de&&R(w.emissiveMap.channel),metalnessMapUv:jt&&R(w.metalnessMap.channel),roughnessMapUv:P&&R(w.roughnessMap.channel),anisotropyMapUv:Rt&&R(w.anisotropyMap.channel),clearcoatMapUv:Ct&&R(w.clearcoatMap.channel),clearcoatNormalMapUv:ce&&R(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&R(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&R(w.iridescenceMap.channel),iridescenceThicknessMapUv:Jt&&R(w.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&R(w.sheenColorMap.channel),sheenRoughnessMapUv:kt&&R(w.sheenRoughnessMap.channel),specularMapUv:pe&&R(w.specularMap.channel),specularColorMapUv:le&&R(w.specularColorMap.channel),specularIntensityMapUv:Pe&&R(w.specularIntensityMap.channel),transmissionMapUv:Y&&R(w.transmissionMap.channel),thicknessMapUv:Bt&&R(w.thicknessMap.channel),alphaMapUv:xt&&R(w.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(Kt||A),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ft.attributes.uv&&(At||xt),fog:!!lt,useFog:w.fog===!0,fogExp2:!!lt&&lt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Tt,skinning:H.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:$t,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:w.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:Je,decodeVideoTexture:At&&w.map.isVideoTexture===!0&&Le.getTransfer(w.map.colorSpace)===Ge,decodeVideoTextureEmissive:de&&w.emissiveMap.isVideoTexture===!0&&Le.getTransfer(w.emissiveMap.colorSpace)===Ge,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ta,flipSided:w.side===ei,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ue&&w.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&w.extensions.multiDraw===!0||Ot)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return yn.vertexUv1s=m.has(1),yn.vertexUv2s=m.has(2),yn.vertexUv3s=m.has(3),m.clear(),yn}function y(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(U(b,w),L(b,w),b.push(o.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function U(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function L(w,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),w.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),w.push(d.mask)}function D(w){const b=E[w.type];let F;if(b){const et=ji[b];F=EE.clone(et.uniforms)}else F=w.uniforms;return F}function G(w,b){let F;for(let et=0,H=v.length;et<H;et++){const lt=v[et];if(lt.cacheKey===b){F=lt,++F.usedTimes;break}}return F===void 0&&(F=new uw(o,b,w,c),v.push(F)),F}function I(w){if(--w.usedTimes===0){const b=v.indexOf(w);v[b]=v[v.length-1],v.pop(),w.destroy()}}function z(w){p.remove(w)}function O(){p.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:D,acquireProgram:G,releaseProgram:I,releaseShaderCache:z,programs:v,dispose:O}}function pw(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function mw(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Tx(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function bx(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(g,x,S,E,R,M){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:x,material:S,groupOrder:E,renderOrder:g.renderOrder,z:R,group:M},o[e]=y):(y.id=g.id,y.object=g,y.geometry=x,y.material=S,y.groupOrder=E,y.renderOrder=g.renderOrder,y.z=R,y.group=M),e++,y}function d(g,x,S,E,R,M){const y=h(g,x,S,E,R,M);S.transmission>0?s.push(y):S.transparent===!0?l.push(y):i.push(y)}function p(g,x,S,E,R,M){const y=h(g,x,S,E,R,M);S.transmission>0?s.unshift(y):S.transparent===!0?l.unshift(y):i.unshift(y)}function m(g,x){i.length>1&&i.sort(g||mw),s.length>1&&s.sort(x||Tx),l.length>1&&l.sort(x||Tx)}function v(){for(let g=e,x=o.length;g<x;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function gw(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new bx,o.set(s,[h])):l>=c.length?(h=new bx,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function vw(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new W,color:new xe};break;case"SpotLight":i={position:new W,direction:new W,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new W,color:new xe,distance:0,decay:0};break;case"HemisphereLight":i={direction:new W,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":i={color:new xe,position:new W,halfWidth:new W,halfHeight:new W};break}return o[e.id]=i,i}}}function _w(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let xw=0;function yw(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function Sw(o){const e=new vw,i=_w(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new W);const l=new W,c=new Ke,h=new Ke;function d(m){let v=0,g=0,x=0;for(let w=0;w<9;w++)s.probe[w].set(0,0,0);let S=0,E=0,R=0,M=0,y=0,U=0,L=0,D=0,G=0,I=0,z=0;m.sort(yw);for(let w=0,b=m.length;w<b;w++){const F=m[w],et=F.color,H=F.intensity,lt=F.distance,ft=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=et.r*H,g+=et.g*H,x+=et.b*H;else if(F.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(F.sh.coefficients[q],H);z++}else if(F.isDirectionalLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const it=F.shadow,Z=i.get(F);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.directionalShadow[S]=Z,s.directionalShadowMap[S]=ft,s.directionalShadowMatrix[S]=F.shadow.matrix,U++}s.directional[S]=q,S++}else if(F.isSpotLight){const q=e.get(F);q.position.setFromMatrixPosition(F.matrixWorld),q.color.copy(et).multiplyScalar(H),q.distance=lt,q.coneCos=Math.cos(F.angle),q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),q.decay=F.decay,s.spot[R]=q;const it=F.shadow;if(F.map&&(s.spotLightMap[G]=F.map,G++,it.updateMatrices(F),F.castShadow&&I++),s.spotLightMatrix[R]=it.matrix,F.castShadow){const Z=i.get(F);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,s.spotShadow[R]=Z,s.spotShadowMap[R]=ft,D++}R++}else if(F.isRectAreaLight){const q=e.get(F);q.color.copy(et).multiplyScalar(H),q.halfWidth.set(F.width*.5,0,0),q.halfHeight.set(0,F.height*.5,0),s.rectArea[M]=q,M++}else if(F.isPointLight){const q=e.get(F);if(q.color.copy(F.color).multiplyScalar(F.intensity),q.distance=F.distance,q.decay=F.decay,F.castShadow){const it=F.shadow,Z=i.get(F);Z.shadowIntensity=it.intensity,Z.shadowBias=it.bias,Z.shadowNormalBias=it.normalBias,Z.shadowRadius=it.radius,Z.shadowMapSize=it.mapSize,Z.shadowCameraNear=it.camera.near,Z.shadowCameraFar=it.camera.far,s.pointShadow[E]=Z,s.pointShadowMap[E]=ft,s.pointShadowMatrix[E]=F.shadow.matrix,L++}s.point[E]=q,E++}else if(F.isHemisphereLight){const q=e.get(F);q.skyColor.copy(F.color).multiplyScalar(H),q.groundColor.copy(F.groundColor).multiplyScalar(H),s.hemi[y]=q,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ft.LTC_FLOAT_1,s.rectAreaLTC2=Ft.LTC_FLOAT_2):(s.rectAreaLTC1=Ft.LTC_HALF_1,s.rectAreaLTC2=Ft.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=x;const O=s.hash;(O.directionalLength!==S||O.pointLength!==E||O.spotLength!==R||O.rectAreaLength!==M||O.hemiLength!==y||O.numDirectionalShadows!==U||O.numPointShadows!==L||O.numSpotShadows!==D||O.numSpotMaps!==G||O.numLightProbes!==z)&&(s.directional.length=S,s.spot.length=R,s.rectArea.length=M,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=D+G-I,s.spotLightMap.length=G,s.numSpotLightShadowsWithMaps=I,s.numLightProbes=z,O.directionalLength=S,O.pointLength=E,O.spotLength=R,O.rectAreaLength=M,O.hemiLength=y,O.numDirectionalShadows=U,O.numPointShadows=L,O.numSpotShadows=D,O.numSpotMaps=G,O.numLightProbes=z,s.version=xw++)}function p(m,v){let g=0,x=0,S=0,E=0,R=0;const M=v.matrixWorldInverse;for(let y=0,U=m.length;y<U;y++){const L=m[y];if(L.isDirectionalLight){const D=s.directional[g];D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),g++}else if(L.isSpotLight){const D=s.spot[S];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),D.direction.sub(l),D.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const D=s.rectArea[E];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),h.identity(),c.copy(L.matrixWorld),c.premultiply(M),h.extractRotation(c),D.halfWidth.set(L.width*.5,0,0),D.halfHeight.set(0,L.height*.5,0),D.halfWidth.applyMatrix4(h),D.halfHeight.applyMatrix4(h),E++}else if(L.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(L.matrixWorld),D.position.applyMatrix4(M),x++}else if(L.isHemisphereLight){const D=s.hemi[R];D.direction.setFromMatrixPosition(L.matrixWorld),D.direction.transformDirection(M),R++}}}return{setup:d,setupView:p,state:s}}function Ax(o){const e=new Sw(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function Mw(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Ax(o),e.set(l,[d])):c>=h.length?(d=new Ax(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ew=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tw=`uniform sampler2D shadow_pass;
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
}`;function bw(o,e,i){let s=new Jp;const l=new Yt,c=new Yt,h=new Ve,d=new qE({depthPacking:Y1}),p=new YE,m={},v=i.maxTextureSize,g={[ps]:ei,[ei]:ps,[Ta]:Ta},x=new ms({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Ew,fragmentShader:Tw}),S=x.clone();S.defines.HORIZONTAL_PASS=1;const E=new Ei;E.setAttribute("position",new Qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new en(E,x),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ix;let y=this.type;this.render=function(I,z,O){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||I.length===0)return;const w=o.getRenderTarget(),b=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),et=o.state;et.setBlending(hs),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const H=y!==Ea&&this.type===Ea,lt=y===Ea&&this.type!==Ea;for(let ft=0,q=I.length;ft<q;ft++){const it=I[ft],Z=it.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;l.copy(Z.mapSize);const yt=Z.getFrameExtents();if(l.multiply(yt),c.copy(Z.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/yt.x),l.x=c.x*yt.x,Z.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/yt.y),l.y=c.y*yt.y,Z.mapSize.y=c.y)),Z.map===null||H===!0||lt===!0){const Ht=this.type!==Ea?{minFilter:Pi,magFilter:Pi}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Js(l.x,l.y,Ht),Z.map.texture.name=it.name+".shadowMap",Z.camera.updateProjectionMatrix()}o.setRenderTarget(Z.map),o.clear();const St=Z.getViewportCount();for(let Ht=0;Ht<St;Ht++){const $t=Z.getViewport(Ht);h.set(c.x*$t.x,c.y*$t.y,c.x*$t.z,c.y*$t.w),et.viewport(h),Z.updateMatrices(it,Ht),s=Z.getFrustum(),D(z,O,Z.camera,it,this.type)}Z.isPointLightShadow!==!0&&this.type===Ea&&U(Z,O),Z.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(w,b,F)};function U(I,z){const O=e.update(R);x.defines.VSM_SAMPLES!==I.blurSamples&&(x.defines.VSM_SAMPLES=I.blurSamples,S.defines.VSM_SAMPLES=I.blurSamples,x.needsUpdate=!0,S.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Js(l.x,l.y)),x.uniforms.shadow_pass.value=I.map.texture,x.uniforms.resolution.value=I.mapSize,x.uniforms.radius.value=I.radius,o.setRenderTarget(I.mapPass),o.clear(),o.renderBufferDirect(z,null,O,x,R,null),S.uniforms.shadow_pass.value=I.mapPass.texture,S.uniforms.resolution.value=I.mapSize,S.uniforms.radius.value=I.radius,o.setRenderTarget(I.map),o.clear(),o.renderBufferDirect(z,null,O,S,R,null)}function L(I,z,O,w){let b=null;const F=O.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)b=F;else if(b=O.isPointLight===!0?p:d,o.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const et=b.uuid,H=z.uuid;let lt=m[et];lt===void 0&&(lt={},m[et]=lt);let ft=lt[H];ft===void 0&&(ft=b.clone(),lt[H]=ft,z.addEventListener("dispose",G)),b=ft}if(b.visible=z.visible,b.wireframe=z.wireframe,w===Ea?b.side=z.shadowSide!==null?z.shadowSide:z.side:b.side=z.shadowSide!==null?z.shadowSide:g[z.side],b.alphaMap=z.alphaMap,b.alphaTest=z.alphaTest,b.map=z.map,b.clipShadows=z.clipShadows,b.clippingPlanes=z.clippingPlanes,b.clipIntersection=z.clipIntersection,b.displacementMap=z.displacementMap,b.displacementScale=z.displacementScale,b.displacementBias=z.displacementBias,b.wireframeLinewidth=z.wireframeLinewidth,b.linewidth=z.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const et=o.properties.get(b);et.light=O}return b}function D(I,z,O,w,b){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&b===Ea)&&(!I.frustumCulled||s.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,I.matrixWorld);const H=e.update(I),lt=I.material;if(Array.isArray(lt)){const ft=H.groups;for(let q=0,it=ft.length;q<it;q++){const Z=ft[q],yt=lt[Z.materialIndex];if(yt&&yt.visible){const St=L(I,yt,w,b);I.onBeforeShadow(o,I,z,O,H,St,Z),o.renderBufferDirect(O,null,H,St,I,Z),I.onAfterShadow(o,I,z,O,H,St,Z)}}}else if(lt.visible){const ft=L(I,lt,w,b);I.onBeforeShadow(o,I,z,O,H,ft,null),o.renderBufferDirect(O,null,H,ft,I,null),I.onAfterShadow(o,I,z,O,H,ft,null)}}const et=I.children;for(let H=0,lt=et.length;H<lt;H++)D(et[H],z,O,w,b)}function G(I){I.target.removeEventListener("dispose",G);for(const O in m){const w=m[O],b=I.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Aw={[ep]:np,[ip]:rp,[ap]:op,[ro]:sp,[np]:ep,[rp]:ip,[op]:ap,[sp]:ro};function ww(o,e){function i(){let Y=!1;const Bt=new Ve;let ht=null;const xt=new Ve(0,0,0,0);return{setMask:function(Gt){ht!==Gt&&!Y&&(o.colorMask(Gt,Gt,Gt,Gt),ht=Gt)},setLocked:function(Gt){Y=Gt},setClear:function(Gt,Vt,ue,Je,yn){yn===!0&&(Gt*=Je,Vt*=Je,ue*=Je),Bt.set(Gt,Vt,ue,Je),xt.equals(Bt)===!1&&(o.clearColor(Gt,Vt,ue,Je),xt.copy(Bt))},reset:function(){Y=!1,ht=null,xt.set(-1,0,0,0)}}}function s(){let Y=!1,Bt=!1,ht=null,xt=null,Gt=null;return{setReversed:function(Vt){if(Bt!==Vt){const ue=e.get("EXT_clip_control");Bt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT);const Je=Gt;Gt=null,this.setClear(Je)}Bt=Vt},getReversed:function(){return Bt},setTest:function(Vt){Vt?ct(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Vt){ht!==Vt&&!Y&&(o.depthMask(Vt),ht=Vt)},setFunc:function(Vt){if(Bt&&(Vt=Aw[Vt]),xt!==Vt){switch(Vt){case ep:o.depthFunc(o.NEVER);break;case np:o.depthFunc(o.ALWAYS);break;case ip:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case ap:o.depthFunc(o.EQUAL);break;case sp:o.depthFunc(o.GEQUAL);break;case rp:o.depthFunc(o.GREATER);break;case op:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}xt=Vt}},setLocked:function(Vt){Y=Vt},setClear:function(Vt){Gt!==Vt&&(Bt&&(Vt=1-Vt),o.clearDepth(Vt),Gt=Vt)},reset:function(){Y=!1,ht=null,xt=null,Gt=null,Bt=!1}}}function l(){let Y=!1,Bt=null,ht=null,xt=null,Gt=null,Vt=null,ue=null,Je=null,yn=null;return{setTest:function(Ae){Y||(Ae?ct(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Ae){Bt!==Ae&&!Y&&(o.stencilMask(Ae),Bt=Ae)},setFunc:function(Ae,Ze,Sn){(ht!==Ae||xt!==Ze||Gt!==Sn)&&(o.stencilFunc(Ae,Ze,Sn),ht=Ae,xt=Ze,Gt=Sn)},setOp:function(Ae,Ze,Sn){(Vt!==Ae||ue!==Ze||Je!==Sn)&&(o.stencilOp(Ae,Ze,Sn),Vt=Ae,ue=Ze,Je=Sn)},setLocked:function(Ae){Y=Ae},setClear:function(Ae){yn!==Ae&&(o.clearStencil(Ae),yn=Ae)},reset:function(){Y=!1,Bt=null,ht=null,xt=null,Gt=null,Vt=null,ue=null,Je=null,yn=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let v={},g={},x=new WeakMap,S=[],E=null,R=!1,M=null,y=null,U=null,L=null,D=null,G=null,I=null,z=new xe(0,0,0),O=0,w=!1,b=null,F=null,et=null,H=null,lt=null;const ft=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,it=0;const Z=o.getParameter(o.VERSION);Z.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=it>=1):Z.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=it>=2);let yt=null,St={};const Ht=o.getParameter(o.SCISSOR_BOX),$t=o.getParameter(o.VIEWPORT),bt=new Ve().fromArray(Ht),C=new Ve().fromArray($t);function X(Y,Bt,ht,xt){const Gt=new Uint8Array(4),Vt=o.createTexture();o.bindTexture(Y,Vt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ue=0;ue<ht;ue++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(Bt,0,o.RGBA,1,1,xt,0,o.RGBA,o.UNSIGNED_BYTE,Gt):o.texImage2D(Bt+ue,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Gt);return Vt}const pt={};pt[o.TEXTURE_2D]=X(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=X(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=X(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=X(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ct(o.DEPTH_TEST),h.setFunc(ro),ae(!1),Kt(E_),ct(o.CULL_FACE),k(hs);function ct(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function Tt(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function wt(Y,Bt){return g[Y]!==Bt?(o.bindFramebuffer(Y,Bt),g[Y]=Bt,Y===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Bt),Y===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Bt),!0):!1}function Ot(Y,Bt){let ht=S,xt=!1;if(Y){ht=x.get(Bt),ht===void 0&&(ht=[],x.set(Bt,ht));const Gt=Y.textures;if(ht.length!==Gt.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Vt=0,ue=Gt.length;Vt<ue;Vt++)ht[Vt]=o.COLOR_ATTACHMENT0+Vt;ht.length=Gt.length,xt=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,xt=!0);xt&&o.drawBuffers(ht)}function At(Y){return E!==Y?(o.useProgram(Y),E=Y,!0):!1}const Dt={[Ys]:o.FUNC_ADD,[x1]:o.FUNC_SUBTRACT,[y1]:o.FUNC_REVERSE_SUBTRACT};Dt[S1]=o.MIN,Dt[M1]=o.MAX;const Re={[E1]:o.ZERO,[T1]:o.ONE,[b1]:o.SRC_COLOR,[$d]:o.SRC_ALPHA,[N1]:o.SRC_ALPHA_SATURATE,[C1]:o.DST_COLOR,[w1]:o.DST_ALPHA,[A1]:o.ONE_MINUS_SRC_COLOR,[tp]:o.ONE_MINUS_SRC_ALPHA,[D1]:o.ONE_MINUS_DST_COLOR,[R1]:o.ONE_MINUS_DST_ALPHA,[U1]:o.CONSTANT_COLOR,[L1]:o.ONE_MINUS_CONSTANT_COLOR,[O1]:o.CONSTANT_ALPHA,[P1]:o.ONE_MINUS_CONSTANT_ALPHA};function k(Y,Bt,ht,xt,Gt,Vt,ue,Je,yn,Ae){if(Y===hs){R===!0&&(Tt(o.BLEND),R=!1);return}if(R===!1&&(ct(o.BLEND),R=!0),Y!==_1){if(Y!==M||Ae!==w){if((y!==Ys||D!==Ys)&&(o.blendEquation(o.FUNC_ADD),y=Ys,D=Ys),Ae)switch(Y){case no:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case T_:o.blendFunc(o.ONE,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case A_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case no:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case T_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case A_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}U=null,L=null,G=null,I=null,z.set(0,0,0),O=0,M=Y,w=Ae}return}Gt=Gt||Bt,Vt=Vt||ht,ue=ue||xt,(Bt!==y||Gt!==D)&&(o.blendEquationSeparate(Dt[Bt],Dt[Gt]),y=Bt,D=Gt),(ht!==U||xt!==L||Vt!==G||ue!==I)&&(o.blendFuncSeparate(Re[ht],Re[xt],Re[Vt],Re[ue]),U=ht,L=xt,G=Vt,I=ue),(Je.equals(z)===!1||yn!==O)&&(o.blendColor(Je.r,Je.g,Je.b,yn),z.copy(Je),O=yn),M=Y,w=!1}function an(Y,Bt){Y.side===Ta?Tt(o.CULL_FACE):ct(o.CULL_FACE);let ht=Y.side===ei;Bt&&(ht=!ht),ae(ht),Y.blending===no&&Y.transparent===!1?k(hs):k(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),c.setMask(Y.colorWrite);const xt=Y.stencilWrite;d.setTest(xt),xt&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),de(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?ct(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(Y){b!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),b=Y)}function Kt(Y){Y!==g1?(ct(o.CULL_FACE),Y!==F&&(Y===E_?o.cullFace(o.BACK):Y===v1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),F=Y}function Nt(Y){Y!==et&&(q&&o.lineWidth(Y),et=Y)}function de(Y,Bt,ht){Y?(ct(o.POLYGON_OFFSET_FILL),(H!==Bt||lt!==ht)&&(o.polygonOffset(Bt,ht),H=Bt,lt=ht)):Tt(o.POLYGON_OFFSET_FILL)}function jt(Y){Y?ct(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function P(Y){Y===void 0&&(Y=o.TEXTURE0+ft-1),yt!==Y&&(o.activeTexture(Y),yt=Y)}function A(Y,Bt,ht){ht===void 0&&(yt===null?ht=o.TEXTURE0+ft-1:ht=yt);let xt=St[ht];xt===void 0&&(xt={type:void 0,texture:void 0},St[ht]=xt),(xt.type!==Y||xt.texture!==Bt)&&(yt!==ht&&(o.activeTexture(ht),yt=ht),o.bindTexture(Y,Bt||pt[Y]),xt.type=Y,xt.texture=Bt)}function j(){const Y=St[yt];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function mt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function _t(){try{o.compressedTexImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{o.texSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pt(){try{o.texSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Rt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ce(){try{o.texStorage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{o.texStorage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{o.texImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Jt(){try{o.texImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(Y){bt.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),bt.copy(Y))}function kt(Y){C.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),C.copy(Y))}function pe(Y,Bt){let ht=m.get(Bt);ht===void 0&&(ht=new WeakMap,m.set(Bt,ht));let xt=ht.get(Y);xt===void 0&&(xt=o.getUniformBlockIndex(Bt,Y.name),ht.set(Y,xt))}function le(Y,Bt){const xt=m.get(Bt).get(Y);p.get(Bt)!==xt&&(o.uniformBlockBinding(Bt,xt,Y.__bindingPointIndex),p.set(Bt,xt))}function Pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},yt=null,St={},g={},x=new WeakMap,S=[],E=null,R=!1,M=null,y=null,U=null,L=null,D=null,G=null,I=null,z=new xe(0,0,0),O=0,w=!1,b=null,F=null,et=null,H=null,lt=null,bt.set(0,0,o.canvas.width,o.canvas.height),C.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:ct,disable:Tt,bindFramebuffer:wt,drawBuffers:Ot,useProgram:At,setBlending:k,setMaterial:an,setFlipSided:ae,setCullFace:Kt,setLineWidth:Nt,setPolygonOffset:de,setScissorTest:jt,activeTexture:P,bindTexture:A,unbindTexture:j,compressedTexImage2D:mt,compressedTexImage3D:_t,texImage2D:Xt,texImage3D:Jt,updateUBOMapping:pe,uniformBlockBinding:le,texStorage2D:ce,texStorage3D:Mt,texSubImage2D:st,texSubImage3D:Pt,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Ct,scissor:ee,viewport:kt,reset:Pe}}function Rw(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Yt,v=new WeakMap;let g;const x=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,A){return S?new OffscreenCanvas(P,A):Nc("canvas")}function R(P,A,j){let mt=1;const _t=jt(P);if((_t.width>j||_t.height>j)&&(mt=j/Math.max(_t.width,_t.height)),mt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const st=Math.floor(mt*_t.width),Pt=Math.floor(mt*_t.height);g===void 0&&(g=E(st,Pt));const Rt=A?E(st,Pt):g;return Rt.width=st,Rt.height=Pt,Rt.getContext("2d").drawImage(P,0,0,st,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+st+"x"+Pt+")."),Rt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),P;return P}function M(P){return P.generateMipmaps}function y(P){o.generateMipmap(P)}function U(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(P,A,j,mt,_t=!1){if(P!==null){if(o[P]!==void 0)return o[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let st=A;if(A===o.RED&&(j===o.FLOAT&&(st=o.R32F),j===o.HALF_FLOAT&&(st=o.R16F),j===o.UNSIGNED_BYTE&&(st=o.R8)),A===o.RED_INTEGER&&(j===o.UNSIGNED_BYTE&&(st=o.R8UI),j===o.UNSIGNED_SHORT&&(st=o.R16UI),j===o.UNSIGNED_INT&&(st=o.R32UI),j===o.BYTE&&(st=o.R8I),j===o.SHORT&&(st=o.R16I),j===o.INT&&(st=o.R32I)),A===o.RG&&(j===o.FLOAT&&(st=o.RG32F),j===o.HALF_FLOAT&&(st=o.RG16F),j===o.UNSIGNED_BYTE&&(st=o.RG8)),A===o.RG_INTEGER&&(j===o.UNSIGNED_BYTE&&(st=o.RG8UI),j===o.UNSIGNED_SHORT&&(st=o.RG16UI),j===o.UNSIGNED_INT&&(st=o.RG32UI),j===o.BYTE&&(st=o.RG8I),j===o.SHORT&&(st=o.RG16I),j===o.INT&&(st=o.RG32I)),A===o.RGB_INTEGER&&(j===o.UNSIGNED_BYTE&&(st=o.RGB8UI),j===o.UNSIGNED_SHORT&&(st=o.RGB16UI),j===o.UNSIGNED_INT&&(st=o.RGB32UI),j===o.BYTE&&(st=o.RGB8I),j===o.SHORT&&(st=o.RGB16I),j===o.INT&&(st=o.RGB32I)),A===o.RGBA_INTEGER&&(j===o.UNSIGNED_BYTE&&(st=o.RGBA8UI),j===o.UNSIGNED_SHORT&&(st=o.RGBA16UI),j===o.UNSIGNED_INT&&(st=o.RGBA32UI),j===o.BYTE&&(st=o.RGBA8I),j===o.SHORT&&(st=o.RGBA16I),j===o.INT&&(st=o.RGBA32I)),A===o.RGB&&j===o.UNSIGNED_INT_5_9_9_9_REV&&(st=o.RGB9_E5),A===o.RGBA){const Pt=_t?Cc:Le.getTransfer(mt);j===o.FLOAT&&(st=o.RGBA32F),j===o.HALF_FLOAT&&(st=o.RGBA16F),j===o.UNSIGNED_BYTE&&(st=Pt===Ge?o.SRGB8_ALPHA8:o.RGBA8),j===o.UNSIGNED_SHORT_4_4_4_4&&(st=o.RGBA4),j===o.UNSIGNED_SHORT_5_5_5_1&&(st=o.RGB5_A1)}return(st===o.R16F||st===o.R32F||st===o.RG16F||st===o.RG32F||st===o.RGBA16F||st===o.RGBA32F)&&e.get("EXT_color_buffer_float"),st}function D(P,A){let j;return P?A===null||A===Ks||A===uo?j=o.DEPTH24_STENCIL8:A===ba?j=o.DEPTH32F_STENCIL8:A===Sl&&(j=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ks||A===uo?j=o.DEPTH_COMPONENT24:A===ba?j=o.DEPTH_COMPONENT32F:A===Sl&&(j=o.DEPTH_COMPONENT16),j}function G(P,A){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==Pi&&P.minFilter!==Zi?Math.log2(Math.max(A.width,A.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?A.mipmaps.length:1}function I(P){const A=P.target;A.removeEventListener("dispose",I),O(A),A.isVideoTexture&&v.delete(A)}function z(P){const A=P.target;A.removeEventListener("dispose",z),b(A)}function O(P){const A=s.get(P);if(A.__webglInit===void 0)return;const j=P.source,mt=x.get(j);if(mt){const _t=mt[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&w(P),Object.keys(mt).length===0&&x.delete(j)}s.remove(P)}function w(P){const A=s.get(P);o.deleteTexture(A.__webglTexture);const j=P.source,mt=x.get(j);delete mt[A.__cacheKey],h.memory.textures--}function b(P){const A=s.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),s.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(A.__webglFramebuffer[mt]))for(let _t=0;_t<A.__webglFramebuffer[mt].length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[mt][_t]);else o.deleteFramebuffer(A.__webglFramebuffer[mt]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let mt=0;mt<A.__webglFramebuffer.length;mt++)o.deleteFramebuffer(A.__webglFramebuffer[mt]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let mt=0;mt<A.__webglColorRenderbuffer.length;mt++)A.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[mt]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const j=P.textures;for(let mt=0,_t=j.length;mt<_t;mt++){const st=s.get(j[mt]);st.__webglTexture&&(o.deleteTexture(st.__webglTexture),h.memory.textures--),s.remove(j[mt])}s.remove(P)}let F=0;function et(){F=0}function H(){const P=F;return P>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+l.maxTextures),F+=1,P}function lt(P){const A=[];return A.push(P.wrapS),A.push(P.wrapT),A.push(P.wrapR||0),A.push(P.magFilter),A.push(P.minFilter),A.push(P.anisotropy),A.push(P.internalFormat),A.push(P.format),A.push(P.type),A.push(P.generateMipmaps),A.push(P.premultiplyAlpha),A.push(P.flipY),A.push(P.unpackAlignment),A.push(P.colorSpace),A.join()}function ft(P,A){const j=s.get(P);if(P.isVideoTexture&&Nt(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){const mt=P.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(j,P,A);return}}i.bindTexture(o.TEXTURE_2D,j.__webglTexture,o.TEXTURE0+A)}function q(P,A){const j=s.get(P);if(P.version>0&&j.__version!==P.version){C(j,P,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,j.__webglTexture,o.TEXTURE0+A)}function it(P,A){const j=s.get(P);if(P.version>0&&j.__version!==P.version){C(j,P,A);return}i.bindTexture(o.TEXTURE_3D,j.__webglTexture,o.TEXTURE0+A)}function Z(P,A){const j=s.get(P);if(P.version>0&&j.__version!==P.version){X(j,P,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,j.__webglTexture,o.TEXTURE0+A)}const yt={[Qs]:o.REPEAT,[js]:o.CLAMP_TO_EDGE,[cp]:o.MIRRORED_REPEAT},St={[Pi]:o.NEAREST,[X1]:o.NEAREST_MIPMAP_NEAREST,[Ju]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[gd]:o.LINEAR_MIPMAP_NEAREST,[Zs]:o.LINEAR_MIPMAP_LINEAR},Ht={[j1]:o.NEVER,[tE]:o.ALWAYS,[Z1]:o.LESS,[$x]:o.LEQUAL,[Q1]:o.EQUAL,[$1]:o.GEQUAL,[K1]:o.GREATER,[J1]:o.NOTEQUAL};function $t(P,A){if(A.type===ba&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Zi||A.magFilter===gd||A.magFilter===Ju||A.magFilter===Zs||A.minFilter===Zi||A.minFilter===gd||A.minFilter===Ju||A.minFilter===Zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,yt[A.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,yt[A.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,yt[A.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,St[A.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,St[A.minFilter]),A.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Ht[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pi||A.minFilter!==Ju&&A.minFilter!==Zs||A.type===ba&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");o.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function bt(P,A){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,A.addEventListener("dispose",I));const mt=A.source;let _t=x.get(mt);_t===void 0&&(_t={},x.set(mt,_t));const st=lt(A);if(st!==P.__cacheKey){_t[st]===void 0&&(_t[st]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,j=!0),_t[st].usedTimes++;const Pt=_t[P.__cacheKey];Pt!==void 0&&(_t[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(A)),P.__cacheKey=st,P.__webglTexture=_t[st].texture}return j}function C(P,A,j){let mt=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(mt=o.TEXTURE_3D);const _t=bt(P,A),st=A.source;i.bindTexture(mt,P.__webglTexture,o.TEXTURE0+j);const Pt=s.get(st);if(st.version!==Pt.__version||_t===!0){i.activeTexture(o.TEXTURE0+j);const Rt=Le.getPrimaries(Le.workingColorSpace),Ct=A.colorSpace===cs?null:Le.getPrimaries(A.colorSpace),ce=A.colorSpace===cs||Rt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Mt=R(A.image,!1,l.maxTextureSize);Mt=de(A,Mt);const Xt=c.convert(A.format,A.colorSpace),Jt=c.convert(A.type);let ee=L(A.internalFormat,Xt,Jt,A.colorSpace,A.isVideoTexture);$t(mt,A);let kt;const pe=A.mipmaps,le=A.isVideoTexture!==!0,Pe=Pt.__version===void 0||_t===!0,Y=st.dataReady,Bt=G(A,Mt);if(A.isDepthTexture)ee=D(A.format===co,A.type),Pe&&(le?i.texStorage2D(o.TEXTURE_2D,1,ee,Mt.width,Mt.height):i.texImage2D(o.TEXTURE_2D,0,ee,Mt.width,Mt.height,0,Xt,Jt,null));else if(A.isDataTexture)if(pe.length>0){le&&Pe&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,pe[0].width,pe[0].height);for(let ht=0,xt=pe.length;ht<xt;ht++)kt=pe[ht],le?Y&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,kt.width,kt.height,Xt,Jt,kt.data):i.texImage2D(o.TEXTURE_2D,ht,ee,kt.width,kt.height,0,Xt,Jt,kt.data);A.generateMipmaps=!1}else le?(Pe&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,Mt.width,Mt.height),Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Xt,Jt,Mt.data)):i.texImage2D(o.TEXTURE_2D,0,ee,Mt.width,Mt.height,0,Xt,Jt,Mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){le&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ee,pe[0].width,pe[0].height,Mt.depth);for(let ht=0,xt=pe.length;ht<xt;ht++)if(kt=pe[ht],A.format!==Oi)if(Xt!==null)if(le){if(Y)if(A.layerUpdates.size>0){const Gt=nx(kt.width,kt.height,A.format,A.type);for(const Vt of A.layerUpdates){const ue=kt.data.subarray(Vt*Gt/kt.data.BYTES_PER_ELEMENT,(Vt+1)*Gt/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,Vt,kt.width,kt.height,1,Xt,ue)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,kt.width,kt.height,Mt.depth,Xt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,ee,kt.width,kt.height,Mt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Y&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,kt.width,kt.height,Mt.depth,Xt,Jt,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,ee,kt.width,kt.height,Mt.depth,0,Xt,Jt,kt.data)}else{le&&Pe&&i.texStorage2D(o.TEXTURE_2D,Bt,ee,pe[0].width,pe[0].height);for(let ht=0,xt=pe.length;ht<xt;ht++)kt=pe[ht],A.format!==Oi?Xt!==null?le?Y&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,kt.width,kt.height,Xt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,ee,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Y&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,kt.width,kt.height,Xt,Jt,kt.data):i.texImage2D(o.TEXTURE_2D,ht,ee,kt.width,kt.height,0,Xt,Jt,kt.data)}else if(A.isDataArrayTexture)if(le){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Bt,ee,Mt.width,Mt.height,Mt.depth),Y)if(A.layerUpdates.size>0){const ht=nx(Mt.width,Mt.height,A.format,A.type);for(const xt of A.layerUpdates){const Gt=Mt.data.subarray(xt*ht/Mt.data.BYTES_PER_ELEMENT,(xt+1)*ht/Mt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,xt,Mt.width,Mt.height,1,Xt,Jt,Gt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Xt,Jt,Mt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ee,Mt.width,Mt.height,Mt.depth,0,Xt,Jt,Mt.data);else if(A.isData3DTexture)le?(Pe&&i.texStorage3D(o.TEXTURE_3D,Bt,ee,Mt.width,Mt.height,Mt.depth),Y&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Xt,Jt,Mt.data)):i.texImage3D(o.TEXTURE_3D,0,ee,Mt.width,Mt.height,Mt.depth,0,Xt,Jt,Mt.data);else if(A.isFramebufferTexture){if(Pe)if(le)i.texStorage2D(o.TEXTURE_2D,Bt,ee,Mt.width,Mt.height);else{let ht=Mt.width,xt=Mt.height;for(let Gt=0;Gt<Bt;Gt++)i.texImage2D(o.TEXTURE_2D,Gt,ee,ht,xt,0,Xt,Jt,null),ht>>=1,xt>>=1}}else if(pe.length>0){if(le&&Pe){const ht=jt(pe[0]);i.texStorage2D(o.TEXTURE_2D,Bt,ee,ht.width,ht.height)}for(let ht=0,xt=pe.length;ht<xt;ht++)kt=pe[ht],le?Y&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Xt,Jt,kt):i.texImage2D(o.TEXTURE_2D,ht,ee,Xt,Jt,kt);A.generateMipmaps=!1}else if(le){if(Pe){const ht=jt(Mt);i.texStorage2D(o.TEXTURE_2D,Bt,ee,ht.width,ht.height)}Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,Jt,Mt)}else i.texImage2D(o.TEXTURE_2D,0,ee,Xt,Jt,Mt);M(A)&&y(mt),Pt.__version=st.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function X(P,A,j){if(A.image.length!==6)return;const mt=bt(P,A),_t=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+j);const st=s.get(_t);if(_t.version!==st.__version||mt===!0){i.activeTexture(o.TEXTURE0+j);const Pt=Le.getPrimaries(Le.workingColorSpace),Rt=A.colorSpace===cs?null:Le.getPrimaries(A.colorSpace),Ct=A.colorSpace===cs||Pt===Rt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const ce=A.isCompressedTexture||A.image[0].isCompressedTexture,Mt=A.image[0]&&A.image[0].isDataTexture,Xt=[];for(let xt=0;xt<6;xt++)!ce&&!Mt?Xt[xt]=R(A.image[xt],!0,l.maxCubemapSize):Xt[xt]=Mt?A.image[xt].image:A.image[xt],Xt[xt]=de(A,Xt[xt]);const Jt=Xt[0],ee=c.convert(A.format,A.colorSpace),kt=c.convert(A.type),pe=L(A.internalFormat,ee,kt,A.colorSpace),le=A.isVideoTexture!==!0,Pe=st.__version===void 0||mt===!0,Y=_t.dataReady;let Bt=G(A,Jt);$t(o.TEXTURE_CUBE_MAP,A);let ht;if(ce){le&&Pe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,pe,Jt.width,Jt.height);for(let xt=0;xt<6;xt++){ht=Xt[xt].mipmaps;for(let Gt=0;Gt<ht.length;Gt++){const Vt=ht[Gt];A.format!==Oi?ee!==null?le?Y&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,0,0,Vt.width,Vt.height,ee,Vt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,pe,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,0,0,Vt.width,Vt.height,ee,kt,Vt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt,pe,Vt.width,Vt.height,0,ee,kt,Vt.data)}}}else{if(ht=A.mipmaps,le&&Pe){ht.length>0&&Bt++;const xt=jt(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Bt,pe,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(Mt){le?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Xt[xt].width,Xt[xt].height,ee,kt,Xt[xt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pe,Xt[xt].width,Xt[xt].height,0,ee,kt,Xt[xt].data);for(let Gt=0;Gt<ht.length;Gt++){const ue=ht[Gt].image[xt].image;le?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,0,0,ue.width,ue.height,ee,kt,ue.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,pe,ue.width,ue.height,0,ee,kt,ue.data)}}else{le?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,ee,kt,Xt[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,pe,ee,kt,Xt[xt]);for(let Gt=0;Gt<ht.length;Gt++){const Vt=ht[Gt];le?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,0,0,ee,kt,Vt.image[xt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Gt+1,pe,ee,kt,Vt.image[xt])}}}M(A)&&y(o.TEXTURE_CUBE_MAP),st.__version=_t.version,A.onUpdate&&A.onUpdate(A)}P.__version=A.version}function pt(P,A,j,mt,_t,st){const Pt=c.convert(j.format,j.colorSpace),Rt=c.convert(j.type),Ct=L(j.internalFormat,Pt,Rt,j.colorSpace),ce=s.get(A),Mt=s.get(j);if(Mt.__renderTarget=A,!ce.__hasExternalTextures){const Xt=Math.max(1,A.width>>st),Jt=Math.max(1,A.height>>st);_t===o.TEXTURE_3D||_t===o.TEXTURE_2D_ARRAY?i.texImage3D(_t,st,Ct,Xt,Jt,A.depth,0,Pt,Rt,null):i.texImage2D(_t,st,Ct,Xt,Jt,0,Pt,Rt,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Kt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,_t,Mt.__webglTexture,0,ae(A)):(_t===o.TEXTURE_2D||_t>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,_t,Mt.__webglTexture,st),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ct(P,A,j){if(o.bindRenderbuffer(o.RENDERBUFFER,P),A.depthBuffer){const mt=A.depthTexture,_t=mt&&mt.isDepthTexture?mt.type:null,st=D(A.stencilBuffer,_t),Pt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Rt=ae(A);Kt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Rt,st,A.width,A.height):j?o.renderbufferStorageMultisample(o.RENDERBUFFER,Rt,st,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,st,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Pt,o.RENDERBUFFER,P)}else{const mt=A.textures;for(let _t=0;_t<mt.length;_t++){const st=mt[_t],Pt=c.convert(st.format,st.colorSpace),Rt=c.convert(st.type),Ct=L(st.internalFormat,Pt,Rt,st.colorSpace),ce=ae(A);j&&Kt(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ce,Ct,A.width,A.height):Kt(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ce,Ct,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Ct,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(P,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(A.depthTexture);mt.__renderTarget=A,(!mt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),ft(A.depthTexture,0);const _t=mt.__webglTexture,st=ae(A);if(A.depthTexture.format===io)Kt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0,st):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0);else if(A.depthTexture.format===co)Kt(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0,st):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function wt(P){const A=s.get(P),j=P.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==P.depthTexture){const mt=P.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),mt){const _t=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,mt.removeEventListener("dispose",_t)};mt.addEventListener("dispose",_t),A.__depthDisposeCallback=_t}A.__boundDepthTexture=mt}if(P.depthTexture&&!A.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");Tt(A.__webglFramebuffer,P)}else if(j){A.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[mt]),A.__webglDepthbuffer[mt]===void 0)A.__webglDepthbuffer[mt]=o.createRenderbuffer(),ct(A.__webglDepthbuffer[mt],P,!1);else{const _t=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,st=A.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,st),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,st)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),ct(A.__webglDepthbuffer,P,!1);else{const mt=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,_t)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(P,A,j){const mt=s.get(P);A!==void 0&&pt(mt.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),j!==void 0&&wt(P)}function At(P){const A=P.texture,j=s.get(P),mt=s.get(A);P.addEventListener("dispose",z);const _t=P.textures,st=P.isWebGLCubeRenderTarget===!0,Pt=_t.length>1;if(Pt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=A.version,h.memory.textures++),st){j.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer[Rt]=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)j.__webglFramebuffer[Rt][Ct]=o.createFramebuffer()}else j.__webglFramebuffer[Rt]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){j.__webglFramebuffer=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)j.__webglFramebuffer[Rt]=o.createFramebuffer()}else j.__webglFramebuffer=o.createFramebuffer();if(Pt)for(let Rt=0,Ct=_t.length;Rt<Ct;Rt++){const ce=s.get(_t[Rt]);ce.__webglTexture===void 0&&(ce.__webglTexture=o.createTexture(),h.memory.textures++)}if(P.samples>0&&Kt(P)===!1){j.__webglMultisampledFramebuffer=o.createFramebuffer(),j.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Rt=0;Rt<_t.length;Rt++){const Ct=_t[Rt];j.__webglColorRenderbuffer[Rt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,j.__webglColorRenderbuffer[Rt]);const ce=c.convert(Ct.format,Ct.colorSpace),Mt=c.convert(Ct.type),Xt=L(Ct.internalFormat,ce,Mt,Ct.colorSpace,P.isXRRenderTarget===!0),Jt=ae(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,Jt,Xt,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Rt,o.RENDERBUFFER,j.__webglColorRenderbuffer[Rt])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=o.createRenderbuffer(),ct(j.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(st){i.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),$t(o.TEXTURE_CUBE_MAP,A);for(let Rt=0;Rt<6;Rt++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ct=0;Ct<A.mipmaps.length;Ct++)pt(j.__webglFramebuffer[Rt][Ct],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ct);else pt(j.__webglFramebuffer[Rt],P,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);M(A)&&y(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Pt){for(let Rt=0,Ct=_t.length;Rt<Ct;Rt++){const ce=_t[Rt],Mt=s.get(ce);i.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),$t(o.TEXTURE_2D,ce),pt(j.__webglFramebuffer,P,ce,o.COLOR_ATTACHMENT0+Rt,o.TEXTURE_2D,0),M(ce)&&y(o.TEXTURE_2D)}i.unbindTexture()}else{let Rt=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Rt=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Rt,mt.__webglTexture),$t(Rt,A),A.mipmaps&&A.mipmaps.length>0)for(let Ct=0;Ct<A.mipmaps.length;Ct++)pt(j.__webglFramebuffer[Ct],P,A,o.COLOR_ATTACHMENT0,Rt,Ct);else pt(j.__webglFramebuffer,P,A,o.COLOR_ATTACHMENT0,Rt,0);M(A)&&y(Rt),i.unbindTexture()}P.depthBuffer&&wt(P)}function Dt(P){const A=P.textures;for(let j=0,mt=A.length;j<mt;j++){const _t=A[j];if(M(_t)){const st=U(P),Pt=s.get(_t).__webglTexture;i.bindTexture(st,Pt),y(st),i.unbindTexture()}}}const Re=[],k=[];function an(P){if(P.samples>0){if(Kt(P)===!1){const A=P.textures,j=P.width,mt=P.height;let _t=o.COLOR_BUFFER_BIT;const st=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=s.get(P),Rt=A.length>1;if(Rt)for(let Ct=0;Ct<A.length;Ct++)i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ct=0;Ct<A.length;Ct++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(_t|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(_t|=o.STENCIL_BUFFER_BIT)),Rt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);const ce=s.get(A[Ct]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ce,0)}o.blitFramebuffer(0,0,j,mt,0,0,j,mt,_t,o.NEAREST),p===!0&&(Re.length=0,k.length=0,Re.push(o.COLOR_ATTACHMENT0+Ct),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Re.push(st),k.push(st),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,k)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Re))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Rt)for(let Ct=0;Ct<A.length;Ct++){i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);const ce=s.get(A[Ct]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.TEXTURE_2D,ce,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&p){const A=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function ae(P){return Math.min(l.maxSamples,P.samples)}function Kt(P){const A=s.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Nt(P){const A=h.render.frame;v.get(P)!==A&&(v.set(P,A),P.update())}function de(P,A){const j=P.colorSpace,mt=P.format,_t=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==fo&&j!==cs&&(Le.getTransfer(j)===Ge?(mt!==Oi||_t!==Ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),A}function jt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(m.width=P.naturalWidth||P.width,m.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(m.width=P.displayWidth,m.height=P.displayHeight):(m.width=P.width,m.height=P.height),m}this.allocateTextureUnit=H,this.resetTextureUnits=et,this.setTexture2D=ft,this.setTexture2DArray=q,this.setTexture3D=it,this.setTextureCube=Z,this.rebindTextures=Ot,this.setupRenderTarget=At,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Kt}function Cw(o,e){function i(s,l=cs){let c;const h=Le.getTransfer(l);if(s===Ra)return o.UNSIGNED_BYTE;if(s===qp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Yp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===Xx)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Vx)return o.BYTE;if(s===kx)return o.SHORT;if(s===Sl)return o.UNSIGNED_SHORT;if(s===Xp)return o.INT;if(s===Ks)return o.UNSIGNED_INT;if(s===ba)return o.FLOAT;if(s===El)return o.HALF_FLOAT;if(s===qx)return o.ALPHA;if(s===Yx)return o.RGB;if(s===Oi)return o.RGBA;if(s===Wx)return o.LUMINANCE;if(s===jx)return o.LUMINANCE_ALPHA;if(s===io)return o.DEPTH_COMPONENT;if(s===co)return o.DEPTH_STENCIL;if(s===Zx)return o.RED;if(s===Wp)return o.RED_INTEGER;if(s===Qx)return o.RG;if(s===jp)return o.RG_INTEGER;if(s===Zp)return o.RGBA_INTEGER;if(s===Mc||s===Ec||s===Tc||s===bc)if(h===Ge)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Mc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===bc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Mc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===bc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===fp||s===hp||s===dp||s===pp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===fp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===hp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===dp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===pp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===mp||s===gp||s===vp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===mp||s===gp)return h===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===vp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===_p||s===xp||s===yp||s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===wp||s===Rp||s===Cp||s===Dp||s===Np)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===_p)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===xp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===yp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Mp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Ep)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Tp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===bp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ap)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===wp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Rp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Cp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Dp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Np)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ac||s===Up||s===Lp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===Ac)return h===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Up)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Lp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Kx||s===Op||s===Pp||s===zp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===Ac)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Op)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Pp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===zp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===uo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const Dw={type:"move"};class Qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,s),y=this._getHandJoint(m,R);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],x=v.position.distanceTo(g.position),S=.02,E=.005;m.inputState.pinching&&x>S+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&x<=S-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Dw)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new fs;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const Nw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uw=`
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

}`;class Lw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new jn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ms({vertexShader:Nw,fragmentShader:Uw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new en(new po(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ow extends go{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,x=null,S=null,E=null;const R=new Lw,M=i.getContextAttributes();let y=null,U=null;const L=[],D=[],G=new Yt;let I=null;const z=new hi;z.viewport=new Ve;const O=new hi;O.viewport=new Ve;const w=[z,O],b=new $E;let F=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let X=L[C];return X===void 0&&(X=new Qd,L[C]=X),X.getTargetRaySpace()},this.getControllerGrip=function(C){let X=L[C];return X===void 0&&(X=new Qd,L[C]=X),X.getGripSpace()},this.getHand=function(C){let X=L[C];return X===void 0&&(X=new Qd,L[C]=X),X.getHandSpace()};function H(C){const X=D.indexOf(C.inputSource);if(X===-1)return;const pt=L[X];pt!==void 0&&(pt.update(C.inputSource,C.frame,m||h),pt.dispatchEvent({type:C.type,data:C.inputSource}))}function lt(){l.removeEventListener("select",H),l.removeEventListener("selectstart",H),l.removeEventListener("selectend",H),l.removeEventListener("squeeze",H),l.removeEventListener("squeezestart",H),l.removeEventListener("squeezeend",H),l.removeEventListener("end",lt),l.removeEventListener("inputsourceschange",ft);for(let C=0;C<L.length;C++){const X=D[C];X!==null&&(D[C]=null,L[C].disconnect(X))}F=null,et=null,R.reset(),e.setRenderTarget(y),S=null,x=null,g=null,l=null,U=null,bt.stop(),s.isPresenting=!1,e.setPixelRatio(I),e.setSize(G.width,G.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){c=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){d=C,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(C){m=C},this.getBaseLayer=function(){return x!==null?x:S},this.getBinding=function(){return g},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(C){if(l=C,l!==null){if(y=e.getRenderTarget(),l.addEventListener("select",H),l.addEventListener("selectstart",H),l.addEventListener("selectend",H),l.addEventListener("squeeze",H),l.addEventListener("squeezestart",H),l.addEventListener("squeezeend",H),l.addEventListener("end",lt),l.addEventListener("inputsourceschange",ft),M.xrCompatible!==!0&&await i.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(G),l.enabledFeatures!==void 0&&l.enabledFeatures.includes("layers")){let pt=null,ct=null,Tt=null;M.depth&&(Tt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,pt=M.stencil?co:io,ct=M.stencil?uo:Ks);const wt={colorFormat:i.RGBA8,depthFormat:Tt,scaleFactor:c};g=new XRWebGLBinding(l,i),x=g.createProjectionLayer(wt),l.updateRenderState({layers:[x]}),e.setPixelRatio(1),e.setSize(x.textureWidth,x.textureHeight,!1),U=new Js(x.textureWidth,x.textureHeight,{format:Oi,type:Ra,depthTexture:new cy(x.textureWidth,x.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,pt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new Js(S.framebufferWidth,S.framebufferHeight,{format:Oi,type:Ra,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),bt.setContext(l),bt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function ft(C){for(let X=0;X<C.removed.length;X++){const pt=C.removed[X],ct=D.indexOf(pt);ct>=0&&(D[ct]=null,L[ct].disconnect(pt))}for(let X=0;X<C.added.length;X++){const pt=C.added[X];let ct=D.indexOf(pt);if(ct===-1){for(let wt=0;wt<L.length;wt++)if(wt>=D.length){D.push(pt),ct=wt;break}else if(D[wt]===null){D[wt]=pt,ct=wt;break}if(ct===-1)break}const Tt=L[ct];Tt&&Tt.connect(pt)}}const q=new W,it=new W;function Z(C,X,pt){q.setFromMatrixPosition(X.matrixWorld),it.setFromMatrixPosition(pt.matrixWorld);const ct=q.distanceTo(it),Tt=X.projectionMatrix.elements,wt=pt.projectionMatrix.elements,Ot=Tt[14]/(Tt[10]-1),At=Tt[14]/(Tt[10]+1),Dt=(Tt[9]+1)/Tt[5],Re=(Tt[9]-1)/Tt[5],k=(Tt[8]-1)/Tt[0],an=(wt[8]+1)/wt[0],ae=Ot*k,Kt=Ot*an,Nt=ct/(-k+an),de=Nt*-k;if(X.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(de),C.translateZ(Nt),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),Tt[10]===-1)C.projectionMatrix.copy(X.projectionMatrix),C.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const jt=Ot+Nt,P=At+Nt,A=ae-de,j=Kt+(ct-de),mt=Dt*At/P*jt,_t=Re*At/P*jt;C.projectionMatrix.makePerspective(A,j,mt,_t,jt,P),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function yt(C,X){X===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(X.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(l===null)return;let X=C.near,pt=C.far;R.texture!==null&&(R.depthNear>0&&(X=R.depthNear),R.depthFar>0&&(pt=R.depthFar)),b.near=O.near=z.near=X,b.far=O.far=z.far=pt,(F!==b.near||et!==b.far)&&(l.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,et=b.far),z.layers.mask=C.layers.mask|2,O.layers.mask=C.layers.mask|4,b.layers.mask=z.layers.mask|O.layers.mask;const ct=C.parent,Tt=b.cameras;yt(b,ct);for(let wt=0;wt<Tt.length;wt++)yt(Tt[wt],ct);Tt.length===2?Z(b,z,O):b.projectionMatrix.copy(z.projectionMatrix),St(C,b,ct)};function St(C,X,pt){pt===null?C.matrix.copy(X.matrixWorld):(C.matrix.copy(pt.matrixWorld),C.matrix.invert(),C.matrix.multiply(X.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(X.projectionMatrix),C.projectionMatrixInverse.copy(X.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Ip*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(x===null&&S===null))return p},this.setFoveation=function(C){p=C,x!==null&&(x.fixedFoveation=C),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=C)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(b)};let Ht=null;function $t(C,X){if(v=X.getViewerPose(m||h),E=X,v!==null){const pt=v.views;S!==null&&(e.setRenderTargetFramebuffer(U,S.framebuffer),e.setRenderTarget(U));let ct=!1;pt.length!==b.cameras.length&&(b.cameras.length=0,ct=!0);for(let wt=0;wt<pt.length;wt++){const Ot=pt[wt];let At=null;if(S!==null)At=S.getViewport(Ot);else{const Re=g.getViewSubImage(x,Ot);At=Re.viewport,wt===0&&(e.setRenderTargetTextures(U,Re.colorTexture,x.ignoreDepthValues?void 0:Re.depthStencilTexture),e.setRenderTarget(U))}let Dt=w[wt];Dt===void 0&&(Dt=new hi,Dt.layers.enable(wt),Dt.viewport=new Ve,w[wt]=Dt),Dt.matrix.fromArray(Ot.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(Ot.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(At.x,At.y,At.width,At.height),wt===0&&(b.matrix.copy(Dt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ct===!0&&b.cameras.push(Dt)}const Tt=l.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){const wt=g.getDepthInformation(pt[0]);wt&&wt.isValid&&wt.texture&&R.init(e,wt,l.renderState)}}for(let pt=0;pt<L.length;pt++){const ct=D[pt],Tt=L[pt];ct!==null&&Tt!==void 0&&Tt.update(ct,X,m||h)}Ht&&Ht(C,X),X.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:X}),E=null}const bt=new vy;bt.setAnimationLoop($t),this.setAnimationLoop=function(C){Ht=C},this.dispose=function(){}}}const Xs=new Ki,Pw=new Ke;function zw(o,e){function i(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function s(M,y){y.color.getRGB(M.fogColor.value,oy(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function l(M,y,U,L,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),g(M,y)):y.isMeshPhongMaterial?(c(M,y),v(M,y)):y.isMeshStandardMaterial?(c(M,y),x(M,y),y.isMeshPhysicalMaterial&&S(M,y,D)):y.isMeshMatcapMaterial?(c(M,y),E(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),R(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(h(M,y),y.isLineDashedMaterial&&d(M,y)):y.isPointsMaterial?p(M,y,U,L):y.isSpriteMaterial?m(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,i(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ei&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,i(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ei&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,i(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,i(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,i(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=e.get(y),L=U.envMap,D=U.envMapRotation;L&&(M.envMap.value=L,Xs.copy(D),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),M.envMapRotation.value.setFromMatrix4(Pw.makeRotationFromEuler(Xs)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,i(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,i(y.aoMap,M.aoMapTransform))}function h(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform))}function d(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,U,L){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=L*.5,y.map&&(M.map.value=y.map,i(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function m(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,i(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,i(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function v(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function x(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,i(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,i(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function S(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,i(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,i(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,i(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,i(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,i(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,i(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,i(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,i(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,i(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,i(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,i(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,i(y.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,y){y.matcap&&(M.matcap.value=y.matcap)}function R(M,y){const U=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Iw(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,L){const D=L.program;s.uniformBlockBinding(U,D)}function m(U,L){let D=l[U.id];D===void 0&&(E(U),D=v(U),l[U.id]=D,U.addEventListener("dispose",M));const G=L.program;s.updateUBOMapping(U,G);const I=e.render.frame;c[U.id]!==I&&(x(U),c[U.id]=I)}function v(U){const L=g();U.__bindingPointIndex=L;const D=o.createBuffer(),G=U.__size,I=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,G,I),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,D),D}function g(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(U){const L=l[U.id],D=U.uniforms,G=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let I=0,z=D.length;I<z;I++){const O=Array.isArray(D[I])?D[I]:[D[I]];for(let w=0,b=O.length;w<b;w++){const F=O[w];if(S(F,I,w,G)===!0){const et=F.__offset,H=Array.isArray(F.value)?F.value:[F.value];let lt=0;for(let ft=0;ft<H.length;ft++){const q=H[ft],it=R(q);typeof q=="number"||typeof q=="boolean"?(F.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,et+lt,F.__data)):q.isMatrix3?(F.__data[0]=q.elements[0],F.__data[1]=q.elements[1],F.__data[2]=q.elements[2],F.__data[3]=0,F.__data[4]=q.elements[3],F.__data[5]=q.elements[4],F.__data[6]=q.elements[5],F.__data[7]=0,F.__data[8]=q.elements[6],F.__data[9]=q.elements[7],F.__data[10]=q.elements[8],F.__data[11]=0):(q.toArray(F.__data,lt),lt+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,et,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,L,D,G){const I=U.value,z=L+"_"+D;if(G[z]===void 0)return typeof I=="number"||typeof I=="boolean"?G[z]=I:G[z]=I.clone(),!0;{const O=G[z];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return G[z]=I,!0}else if(O.equals(I)===!1)return O.copy(I),!0}return!1}function E(U){const L=U.uniforms;let D=0;const G=16;for(let z=0,O=L.length;z<O;z++){const w=Array.isArray(L[z])?L[z]:[L[z]];for(let b=0,F=w.length;b<F;b++){const et=w[b],H=Array.isArray(et.value)?et.value:[et.value];for(let lt=0,ft=H.length;lt<ft;lt++){const q=H[lt],it=R(q),Z=D%G,yt=Z%it.boundary,St=Z+yt;D+=yt,St!==0&&G-St<it.storage&&(D+=G-St),et.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=D,D+=it.storage}}}const I=D%G;return I>0&&(D+=G-I),U.__size=D,U.__cache={},this}function R(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const D=h.indexOf(L.__bindingPointIndex);h.splice(D,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function y(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},c={}}return{bind:p,update:m,dispose:y}}class Bw{constructor(e={}){const{canvas:i=nE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const E=new Uint32Array(4),R=new Int32Array(4);let M=null,y=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Gn,this.toneMapping=ds,this.toneMappingExposure=1;const D=this;let G=!1,I=0,z=0,O=null,w=-1,b=null;const F=new Ve,et=new Ve;let H=null;const lt=new xe(0);let ft=0,q=i.width,it=i.height,Z=1,yt=null,St=null;const Ht=new Ve(0,0,q,it),$t=new Ve(0,0,q,it);let bt=!1;const C=new Jp;let X=!1,pt=!1;this.transmissionResolutionScale=1;const ct=new Ke,Tt=new Ke,wt=new W,Ot=new Ve,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Re(){return O===null?Z:1}let k=s;function an(N,$){return i.getContext(N,$)}try{const N={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${kp}`),i.addEventListener("webglcontextlost",xt,!1),i.addEventListener("webglcontextrestored",Gt,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),k===null){const $="webgl2";if(k=an($,N),k===null)throw an($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let ae,Kt,Nt,de,jt,P,A,j,mt,_t,st,Pt,Rt,Ct,ce,Mt,Xt,Jt,ee,kt,pe,le,Pe,Y;function Bt(){ae=new WA(k),ae.init(),le=new Cw(k,ae),Kt=new GA(k,ae,e,le),Nt=new ww(k,ae),Kt.reverseDepthBuffer&&x&&Nt.buffers.depth.setReversed(!0),de=new QA(k),jt=new pw,P=new Rw(k,ae,Nt,jt,Kt,le,de),A=new kA(D),j=new YA(D),mt=new iT(k),Pe=new FA(k,mt),_t=new jA(k,mt,de,Pe),st=new JA(k,_t,mt,de),ee=new KA(k,Kt,P),Mt=new VA(jt),Pt=new dw(D,A,j,ae,Kt,Pe,Mt),Rt=new zw(D,jt),Ct=new gw,ce=new Mw(ae),Jt=new BA(D,A,j,Nt,st,S,p),Xt=new bw(D,st,Kt),Y=new Iw(k,de,Kt,Nt),kt=new HA(k,ae,de),pe=new ZA(k,ae,de),de.programs=Pt.programs,D.capabilities=Kt,D.extensions=ae,D.properties=jt,D.renderLists=Ct,D.shadowMap=Xt,D.state=Nt,D.info=de}Bt();const ht=new Ow(D,k);this.xr=ht,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const N=ae.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=ae.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(N){N!==void 0&&(Z=N,this.setSize(q,it,!1))},this.getSize=function(N){return N.set(q,it)},this.setSize=function(N,$,ot=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=N,it=$,i.width=Math.floor(N*Z),i.height=Math.floor($*Z),ot===!0&&(i.style.width=N+"px",i.style.height=$+"px"),this.setViewport(0,0,N,$)},this.getDrawingBufferSize=function(N){return N.set(q*Z,it*Z).floor()},this.setDrawingBufferSize=function(N,$,ot){q=N,it=$,Z=ot,i.width=Math.floor(N*ot),i.height=Math.floor($*ot),this.setViewport(0,0,N,$)},this.getCurrentViewport=function(N){return N.copy(F)},this.getViewport=function(N){return N.copy(Ht)},this.setViewport=function(N,$,ot,ut){N.isVector4?Ht.set(N.x,N.y,N.z,N.w):Ht.set(N,$,ot,ut),Nt.viewport(F.copy(Ht).multiplyScalar(Z).round())},this.getScissor=function(N){return N.copy($t)},this.setScissor=function(N,$,ot,ut){N.isVector4?$t.set(N.x,N.y,N.z,N.w):$t.set(N,$,ot,ut),Nt.scissor(et.copy($t).multiplyScalar(Z).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(N){Nt.setScissorTest(bt=N)},this.setOpaqueSort=function(N){yt=N},this.setTransparentSort=function(N){St=N},this.getClearColor=function(N){return N.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(N=!0,$=!0,ot=!0){let ut=0;if(N){let tt=!1;if(O!==null){const Et=O.texture.format;tt=Et===Zp||Et===jp||Et===Wp}if(tt){const Et=O.texture.type,Lt=Et===Ra||Et===Ks||Et===Sl||Et===uo||Et===qp||Et===Yp,Ut=Jt.getClearColor(),It=Jt.getClearAlpha(),ne=Ut.r,se=Ut.g,te=Ut.b;Lt?(E[0]=ne,E[1]=se,E[2]=te,E[3]=It,k.clearBufferuiv(k.COLOR,0,E)):(R[0]=ne,R[1]=se,R[2]=te,R[3]=It,k.clearBufferiv(k.COLOR,0,R))}else ut|=k.COLOR_BUFFER_BIT}$&&(ut|=k.DEPTH_BUFFER_BIT),ot&&(ut|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",xt,!1),i.removeEventListener("webglcontextrestored",Gt,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),Jt.dispose(),Ct.dispose(),ce.dispose(),jt.dispose(),A.dispose(),j.dispose(),st.dispose(),Pe.dispose(),Y.dispose(),Pt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",zn),ht.removeEventListener("sessionend",Rl),$i.stop()};function xt(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Gt(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const N=de.autoReset,$=Xt.enabled,ot=Xt.autoUpdate,ut=Xt.needsUpdate,tt=Xt.type;Bt(),de.autoReset=N,Xt.enabled=$,Xt.autoUpdate=ot,Xt.needsUpdate=ut,Xt.type=tt}function Vt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function ue(N){const $=N.target;$.removeEventListener("dispose",ue),Je($)}function Je(N){yn(N),jt.remove(N)}function yn(N){const $=jt.get(N).programs;$!==void 0&&($.forEach(function(ot){Pt.releaseProgram(ot)}),N.isShaderMaterial&&Pt.releaseShaderCache(N))}this.renderBufferDirect=function(N,$,ot,ut,tt,Et){$===null&&($=At);const Lt=tt.isMesh&&tt.matrixWorld.determinant()<0,Ut=Ic(N,$,ot,ut,tt);Nt.setMaterial(ut,Lt);let It=ot.index,ne=1;if(ut.wireframe===!0){if(It=_t.getWireframeAttribute(ot),It===void 0)return;ne=2}const se=ot.drawRange,te=ot.attributes.position;let we=se.start*ne,De=(se.start+se.count)*ne;Et!==null&&(we=Math.max(we,Et.start*ne),De=Math.min(De,(Et.start+Et.count)*ne)),It!==null?(we=Math.max(we,0),De=Math.min(De,It.count)):te!=null&&(we=Math.max(we,0),De=Math.min(De,te.count));const Ye=De-we;if(Ye<0||Ye===1/0)return;Pe.setup(tt,ut,Ut,ot,It);let ke,ye=kt;if(It!==null&&(ke=mt.get(It),ye=pe,ye.setIndex(ke)),tt.isMesh)ut.wireframe===!0?(Nt.setLineWidth(ut.wireframeLinewidth*Re()),ye.setMode(k.LINES)):ye.setMode(k.TRIANGLES);else if(tt.isLine){let Zt=ut.linewidth;Zt===void 0&&(Zt=1),Nt.setLineWidth(Zt*Re()),tt.isLineSegments?ye.setMode(k.LINES):tt.isLineLoop?ye.setMode(k.LINE_LOOP):ye.setMode(k.LINE_STRIP)}else tt.isPoints?ye.setMode(k.POINTS):tt.isSprite&&ye.setMode(k.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)ye.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ye.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Zt=tt._multiDrawStarts,$e=tt._multiDrawCounts,Ee=tt._multiDrawCount,Mn=It?mt.get(It).bytesPerElement:1,Qe=jt.get(ut).currentProgram.getUniforms();for(let In=0;In<Ee;In++)Qe.setValue(k,"_gl_DrawID",In),ye.render(Zt[In]/Mn,$e[In])}else if(tt.isInstancedMesh)ye.renderInstances(we,Ye,tt.count);else if(ot.isInstancedBufferGeometry){const Zt=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,$e=Math.min(ot.instanceCount,Zt);ye.renderInstances(we,Ye,$e)}else ye.render(we,Ye)};function Ae(N,$,ot){N.transparent===!0&&N.side===Ta&&N.forceSinglePass===!1?(N.side=ei,N.needsUpdate=!0,ea(N,$,ot),N.side=ps,N.needsUpdate=!0,ea(N,$,ot),N.side=Ta):ea(N,$,ot)}this.compile=function(N,$,ot=null){ot===null&&(ot=N),y=ce.get(ot),y.init($),L.push(y),ot.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),N!==ot&&N.traverseVisible(function(tt){tt.isLight&&tt.layers.test($.layers)&&(y.pushLight(tt),tt.castShadow&&y.pushShadow(tt))}),y.setupLights();const ut=new Set;return N.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Et=tt.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){const Ut=Et[Lt];Ae(Ut,ot,tt),ut.add(Ut)}else Ae(Et,ot,tt),ut.add(Et)}),L.pop(),y=null,ut},this.compileAsync=function(N,$,ot=null){const ut=this.compile(N,$,ot);return new Promise(tt=>{function Et(){if(ut.forEach(function(Lt){jt.get(Lt).currentProgram.isReady()&&ut.delete(Lt)}),ut.size===0){tt(N);return}setTimeout(Et,10)}ae.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ze=null;function Sn(N){Ze&&Ze(N)}function zn(){$i.stop()}function Rl(){$i.start()}const $i=new vy;$i.setAnimationLoop(Sn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(N){Ze=N,ht.setAnimationLoop(N),N===null?$i.stop():$i.start()},ht.addEventListener("sessionstart",zn),ht.addEventListener("sessionend",Rl),this.render=function(N,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera($),$=ht.getCamera()),N.isScene===!0&&N.onBeforeRender(D,N,$,O),y=ce.get(N,L.length),y.init($),L.push(y),Tt.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),C.setFromProjectionMatrix(Tt),pt=this.localClippingEnabled,X=Mt.init(this.clippingPlanes,pt),M=Ct.get(N,U.length),M.init(),U.push(M),ht.enabled===!0&&ht.isPresenting===!0){const Et=D.xr.getDepthSensingMesh();Et!==null&&_o(Et,$,-1/0,D.sortObjects)}_o(N,$,0,D.sortObjects),M.finish(),D.sortObjects===!0&&M.sort(yt,St),Dt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Dt&&Jt.addToRenderList(M,N),this.info.render.frame++,X===!0&&Mt.beginShadows();const ot=y.state.shadowsArray;Xt.render(ot,N,$),X===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ut=M.opaque,tt=M.transmissive;if(y.setupLights(),$.isArrayCamera){const Et=$.cameras;if(tt.length>0)for(let Lt=0,Ut=Et.length;Lt<Ut;Lt++){const It=Et[Lt];vs(ut,tt,N,It)}Dt&&Jt.render(N);for(let Lt=0,Ut=Et.length;Lt<Ut;Lt++){const It=Et[Lt];gs(M,N,It,It.viewport)}}else tt.length>0&&vs(ut,tt,N,$),Dt&&Jt.render(N),gs(M,N,$);O!==null&&z===0&&(P.updateMultisampleRenderTarget(O),P.updateRenderTargetMipmap(O)),N.isScene===!0&&N.onAfterRender(D,N,$),Pe.resetDefaultState(),w=-1,b=null,L.pop(),L.length>0?(y=L[L.length-1],X===!0&&Mt.setGlobalState(D.clippingPlanes,y.state.camera)):y=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function _o(N,$,ot,ut){if(N.visible===!1)return;if(N.layers.test($.layers)){if(N.isGroup)ot=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update($);else if(N.isLight)y.pushLight(N),N.castShadow&&y.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||C.intersectsSprite(N)){ut&&Ot.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Tt);const Lt=st.update(N),Ut=N.material;Ut.visible&&M.push(N,Lt,Ut,ot,Ot.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||C.intersectsObject(N))){const Lt=st.update(N),Ut=N.material;if(ut&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Ot.copy(N.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ot.copy(Lt.boundingSphere.center)),Ot.applyMatrix4(N.matrixWorld).applyMatrix4(Tt)),Array.isArray(Ut)){const It=Lt.groups;for(let ne=0,se=It.length;ne<se;ne++){const te=It[ne],we=Ut[te.materialIndex];we&&we.visible&&M.push(N,Lt,we,ot,Ot.z,te)}}else Ut.visible&&M.push(N,Lt,Ut,ot,Ot.z,null)}}const Et=N.children;for(let Lt=0,Ut=Et.length;Lt<Ut;Lt++)_o(Et[Lt],$,ot,ut)}function gs(N,$,ot,ut){const tt=N.opaque,Et=N.transmissive,Lt=N.transparent;y.setupLightsView(ot),X===!0&&Mt.setGlobalState(D.clippingPlanes,ot),ut&&Nt.viewport(F.copy(ut)),tt.length>0&&ta(tt,$,ot),Et.length>0&&ta(Et,$,ot),Lt.length>0&&ta(Lt,$,ot),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function vs(N,$,ot,ut){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ut.id]===void 0&&(y.state.transmissionRenderTarget[ut.id]=new Js(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?El:Ra,minFilter:Zs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Et=y.state.transmissionRenderTarget[ut.id],Lt=ut.viewport||F;Et.setSize(Lt.z*D.transmissionResolutionScale,Lt.w*D.transmissionResolutionScale);const Ut=D.getRenderTarget();D.setRenderTarget(Et),D.getClearColor(lt),ft=D.getClearAlpha(),ft<1&&D.setClearColor(16777215,.5),D.clear(),Dt&&Jt.render(ot);const It=D.toneMapping;D.toneMapping=ds;const ne=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),y.setupLightsView(ut),X===!0&&Mt.setGlobalState(D.clippingPlanes,ut),ta(N,ot,ut),P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et),ae.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let te=0,we=$.length;te<we;te++){const De=$[te],Ye=De.object,ke=De.geometry,ye=De.material,Zt=De.group;if(ye.side===Ta&&Ye.layers.test(ut.layers)){const $e=ye.side;ye.side=ei,ye.needsUpdate=!0,zi(Ye,ot,ut,ke,ye,Zt),ye.side=$e,ye.needsUpdate=!0,se=!0}}se===!0&&(P.updateMultisampleRenderTarget(Et),P.updateRenderTargetMipmap(Et))}D.setRenderTarget(Ut),D.setClearColor(lt,ft),ne!==void 0&&(ut.viewport=ne),D.toneMapping=It}function ta(N,$,ot){const ut=$.isScene===!0?$.overrideMaterial:null;for(let tt=0,Et=N.length;tt<Et;tt++){const Lt=N[tt],Ut=Lt.object,It=Lt.geometry,ne=ut===null?Lt.material:ut,se=Lt.group;Ut.layers.test(ot.layers)&&zi(Ut,$,ot,It,ne,se)}}function zi(N,$,ot,ut,tt,Et){N.onBeforeRender(D,$,ot,ut,tt,Et),N.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),tt.onBeforeRender(D,$,ot,ut,N,Et),tt.transparent===!0&&tt.side===Ta&&tt.forceSinglePass===!1?(tt.side=ei,tt.needsUpdate=!0,D.renderBufferDirect(ot,$,ut,tt,N,Et),tt.side=ps,tt.needsUpdate=!0,D.renderBufferDirect(ot,$,ut,tt,N,Et),tt.side=Ta):D.renderBufferDirect(ot,$,ut,tt,N,Et),N.onAfterRender(D,$,ot,ut,tt,Et)}function ea(N,$,ot){$.isScene!==!0&&($=At);const ut=jt.get(N),tt=y.state.lights,Et=y.state.shadowsArray,Lt=tt.state.version,Ut=Pt.getParameters(N,tt.state,Et,$,ot),It=Pt.getProgramCacheKey(Ut);let ne=ut.programs;ut.environment=N.isMeshStandardMaterial?$.environment:null,ut.fog=$.fog,ut.envMap=(N.isMeshStandardMaterial?j:A).get(N.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&N.envMap===null?$.environmentRotation:N.envMapRotation,ne===void 0&&(N.addEventListener("dispose",ue),ne=new Map,ut.programs=ne);let se=ne.get(It);if(se!==void 0){if(ut.currentProgram===se&&ut.lightsStateVersion===Lt)return xo(N,Ut),se}else Ut.uniforms=Pt.getUniforms(N),N.onBeforeCompile(Ut,D),se=Pt.acquireProgram(Ut,It),ne.set(It,se),ut.uniforms=Ut.uniforms;const te=ut.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(te.clippingPlanes=Mt.uniform),xo(N,Ut),ut.needsLights=yo(N),ut.lightsStateVersion=Lt,ut.needsLights&&(te.ambientLightColor.value=tt.state.ambient,te.lightProbe.value=tt.state.probe,te.directionalLights.value=tt.state.directional,te.directionalLightShadows.value=tt.state.directionalShadow,te.spotLights.value=tt.state.spot,te.spotLightShadows.value=tt.state.spotShadow,te.rectAreaLights.value=tt.state.rectArea,te.ltc_1.value=tt.state.rectAreaLTC1,te.ltc_2.value=tt.state.rectAreaLTC2,te.pointLights.value=tt.state.point,te.pointLightShadows.value=tt.state.pointShadow,te.hemisphereLights.value=tt.state.hemi,te.directionalShadowMap.value=tt.state.directionalShadowMap,te.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,te.spotShadowMap.value=tt.state.spotShadowMap,te.spotLightMatrix.value=tt.state.spotLightMatrix,te.spotLightMap.value=tt.state.spotLightMap,te.pointShadowMap.value=tt.state.pointShadowMap,te.pointShadowMatrix.value=tt.state.pointShadowMatrix),ut.currentProgram=se,ut.uniformsList=null,se}function Ca(N){if(N.uniformsList===null){const $=N.currentProgram.getUniforms();N.uniformsList=wc.seqWithValue($.seq,N.uniforms)}return N.uniformsList}function xo(N,$){const ot=jt.get(N);ot.outputColorSpace=$.outputColorSpace,ot.batching=$.batching,ot.batchingColor=$.batchingColor,ot.instancing=$.instancing,ot.instancingColor=$.instancingColor,ot.instancingMorph=$.instancingMorph,ot.skinning=$.skinning,ot.morphTargets=$.morphTargets,ot.morphNormals=$.morphNormals,ot.morphColors=$.morphColors,ot.morphTargetsCount=$.morphTargetsCount,ot.numClippingPlanes=$.numClippingPlanes,ot.numIntersection=$.numClipIntersection,ot.vertexAlphas=$.vertexAlphas,ot.vertexTangents=$.vertexTangents,ot.toneMapping=$.toneMapping}function Ic(N,$,ot,ut,tt){$.isScene!==!0&&($=At),P.resetTextureUnits();const Et=$.fog,Lt=ut.isMeshStandardMaterial?$.environment:null,Ut=O===null?D.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:fo,It=(ut.isMeshStandardMaterial?j:A).get(ut.envMap||Lt),ne=ut.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,se=!!ot.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),te=!!ot.morphAttributes.position,we=!!ot.morphAttributes.normal,De=!!ot.morphAttributes.color;let Ye=ds;ut.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ye=D.toneMapping);const ke=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,ye=ke!==void 0?ke.length:0,Zt=jt.get(ut),$e=y.state.lights;if(X===!0&&(pt===!0||N!==b)){const wn=N===b&&ut.id===w;Mt.setState(ut,N,wn)}let Ee=!1;ut.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==$e.state.version||Zt.outputColorSpace!==Ut||tt.isBatchedMesh&&Zt.batching===!1||!tt.isBatchedMesh&&Zt.batching===!0||tt.isBatchedMesh&&Zt.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Zt.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Zt.instancing===!1||!tt.isInstancedMesh&&Zt.instancing===!0||tt.isSkinnedMesh&&Zt.skinning===!1||!tt.isSkinnedMesh&&Zt.skinning===!0||tt.isInstancedMesh&&Zt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Zt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Zt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Zt.instancingMorph===!1&&tt.morphTexture!==null||Zt.envMap!==It||ut.fog===!0&&Zt.fog!==Et||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==Mt.numPlanes||Zt.numIntersection!==Mt.numIntersection)||Zt.vertexAlphas!==ne||Zt.vertexTangents!==se||Zt.morphTargets!==te||Zt.morphNormals!==we||Zt.morphColors!==De||Zt.toneMapping!==Ye||Zt.morphTargetsCount!==ye)&&(Ee=!0):(Ee=!0,Zt.__version=ut.version);let Mn=Zt.currentProgram;Ee===!0&&(Mn=ea(ut,$,tt));let Qe=!1,In=!1,Da=!1;const Xe=Mn.getUniforms(),un=Zt.uniforms;if(Nt.useProgram(Mn.program)&&(Qe=!0,In=!0,Da=!0),ut.id!==w&&(w=ut.id,In=!0),Qe||b!==N){Nt.buffers.depth.getReversed()?(ct.copy(N.projectionMatrix),aE(ct),sE(ct),Xe.setValue(k,"projectionMatrix",ct)):Xe.setValue(k,"projectionMatrix",N.projectionMatrix),Xe.setValue(k,"viewMatrix",N.matrixWorldInverse);const Rn=Xe.map.cameraPosition;Rn!==void 0&&Rn.setValue(k,wt.setFromMatrixPosition(N.matrixWorld)),Kt.logarithmicDepthBuffer&&Xe.setValue(k,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Xe.setValue(k,"isOrthographic",N.isOrthographicCamera===!0),b!==N&&(b=N,In=!0,Da=!0)}if(tt.isSkinnedMesh){Xe.setOptional(k,tt,"bindMatrix"),Xe.setOptional(k,tt,"bindMatrixInverse");const wn=tt.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Xe.setValue(k,"boneTexture",wn.boneTexture,P))}tt.isBatchedMesh&&(Xe.setOptional(k,tt,"batchingTexture"),Xe.setValue(k,"batchingTexture",tt._matricesTexture,P),Xe.setOptional(k,tt,"batchingIdTexture"),Xe.setValue(k,"batchingIdTexture",tt._indirectTexture,P),Xe.setOptional(k,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Xe.setValue(k,"batchingColorTexture",tt._colorsTexture,P));const mn=ot.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&ee.update(tt,ot,Mn),(In||Zt.receiveShadow!==tt.receiveShadow)&&(Zt.receiveShadow=tt.receiveShadow,Xe.setValue(k,"receiveShadow",tt.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(un.envMap.value=It,un.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&$.environment!==null&&(un.envMapIntensity.value=$.environmentIntensity),In&&(Xe.setValue(k,"toneMappingExposure",D.toneMappingExposure),Zt.needsLights&&Cl(un,Da),Et&&ut.fog===!0&&Rt.refreshFogUniforms(un,Et),Rt.refreshMaterialUniforms(un,ut,Z,it,y.state.transmissionRenderTarget[N.id]),wc.upload(k,Ca(Zt),un,P)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(wc.upload(k,Ca(Zt),un,P),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Xe.setValue(k,"center",tt.center),Xe.setValue(k,"modelViewMatrix",tt.modelViewMatrix),Xe.setValue(k,"normalMatrix",tt.normalMatrix),Xe.setValue(k,"modelMatrix",tt.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){const wn=ut.uniformsGroups;for(let Rn=0,tr=wn.length;Rn<tr;Rn++){const na=wn[Rn];Y.update(na,Mn),Y.bind(na,Mn)}}return Mn}function Cl(N,$){N.ambientLightColor.needsUpdate=$,N.lightProbe.needsUpdate=$,N.directionalLights.needsUpdate=$,N.directionalLightShadows.needsUpdate=$,N.pointLights.needsUpdate=$,N.pointLightShadows.needsUpdate=$,N.spotLights.needsUpdate=$,N.spotLightShadows.needsUpdate=$,N.rectAreaLights.needsUpdate=$,N.hemisphereLights.needsUpdate=$}function yo(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(N,$,ot){jt.get(N.texture).__webglTexture=$,jt.get(N.depthTexture).__webglTexture=ot;const ut=jt.get(N);ut.__hasExternalTextures=!0,ut.__autoAllocateDepthBuffer=ot===void 0,ut.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ut.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,$){const ot=jt.get(N);ot.__webglFramebuffer=$,ot.__useDefaultFramebuffer=$===void 0};const _s=k.createFramebuffer();this.setRenderTarget=function(N,$=0,ot=0){O=N,I=$,z=ot;let ut=!0,tt=null,Et=!1,Lt=!1;if(N){const It=jt.get(N);if(It.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(k.FRAMEBUFFER,null),ut=!1;else if(It.__webglFramebuffer===void 0)P.setupRenderTarget(N);else if(It.__hasExternalTextures)P.rebindTextures(N,jt.get(N.texture).__webglTexture,jt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const te=N.depthTexture;if(It.__boundDepthTexture!==te){if(te!==null&&jt.has(te)&&(N.width!==te.image.width||N.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(N)}}const ne=N.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Lt=!0);const se=jt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(se[$])?tt=se[$][ot]:tt=se[$],Et=!0):N.samples>0&&P.useMultisampledRTT(N)===!1?tt=jt.get(N).__webglMultisampledFramebuffer:Array.isArray(se)?tt=se[ot]:tt=se,F.copy(N.viewport),et.copy(N.scissor),H=N.scissorTest}else F.copy(Ht).multiplyScalar(Z).floor(),et.copy($t).multiplyScalar(Z).floor(),H=bt;if(ot!==0&&(tt=_s),Nt.bindFramebuffer(k.FRAMEBUFFER,tt)&&ut&&Nt.drawBuffers(N,tt),Nt.viewport(F),Nt.scissor(et),Nt.setScissorTest(H),Et){const It=jt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+$,It.__webglTexture,ot)}else if(Lt){const It=jt.get(N.texture),ne=$;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,It.__webglTexture,ot,ne)}else if(N!==null&&ot!==0){const It=jt.get(N.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,It.__webglTexture,ot)}w=-1},this.readRenderTargetPixels=function(N,$,ot,ut,tt,Et,Lt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){Nt.bindFramebuffer(k.FRAMEBUFFER,Ut);try{const It=N.texture,ne=It.format,se=It.type;if(!Kt.textureFormatReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=N.width-ut&&ot>=0&&ot<=N.height-tt&&k.readPixels($,ot,ut,tt,le.convert(ne),le.convert(se),Et)}finally{const It=O!==null?jt.get(O).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(N,$,ot,ut,tt,Et,Lt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=jt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Lt!==void 0&&(Ut=Ut[Lt]),Ut){const It=N.texture,ne=It.format,se=It.type;if(!Kt.textureFormatReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=N.width-ut&&ot>=0&&ot<=N.height-tt){Nt.bindFramebuffer(k.FRAMEBUFFER,Ut);const te=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.bufferData(k.PIXEL_PACK_BUFFER,Et.byteLength,k.STREAM_READ),k.readPixels($,ot,ut,tt,le.convert(ne),le.convert(se),0);const we=O!==null?jt.get(O).__webglFramebuffer:null;Nt.bindFramebuffer(k.FRAMEBUFFER,we);const De=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await iE(k,De,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Et),k.deleteBuffer(te),k.deleteSync(De),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,$=null,ot=0){N.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,N=arguments[1]);const ut=Math.pow(2,-ot),tt=Math.floor(N.image.width*ut),Et=Math.floor(N.image.height*ut),Lt=$!==null?$.x:0,Ut=$!==null?$.y:0;P.setTexture2D(N,0),k.copyTexSubImage2D(k.TEXTURE_2D,ot,0,0,Lt,Ut,tt,Et),Nt.unbindTexture()};const Bc=k.createFramebuffer(),Dl=k.createFramebuffer();this.copyTextureToTexture=function(N,$,ot=null,ut=null,tt=0,Et=null){N.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),ut=arguments[0]||null,N=arguments[1],$=arguments[2],Et=arguments[3]||0,ot=null),Et===null&&(tt!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=tt,tt=0):Et=0);let Lt,Ut,It,ne,se,te,we,De,Ye;const ke=N.isCompressedTexture?N.mipmaps[Et]:N.image;if(ot!==null)Lt=ot.max.x-ot.min.x,Ut=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,ne=ot.min.x,se=ot.min.y,te=ot.isBox3?ot.min.z:0;else{const mn=Math.pow(2,-tt);Lt=Math.floor(ke.width*mn),Ut=Math.floor(ke.height*mn),N.isDataArrayTexture?It=ke.depth:N.isData3DTexture?It=Math.floor(ke.depth*mn):It=1,ne=0,se=0,te=0}ut!==null?(we=ut.x,De=ut.y,Ye=ut.z):(we=0,De=0,Ye=0);const ye=le.convert($.format),Zt=le.convert($.type);let $e;$.isData3DTexture?(P.setTexture3D($,0),$e=k.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(P.setTexture2DArray($,0),$e=k.TEXTURE_2D_ARRAY):(P.setTexture2D($,0),$e=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,$.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,$.unpackAlignment);const Ee=k.getParameter(k.UNPACK_ROW_LENGTH),Mn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Qe=k.getParameter(k.UNPACK_SKIP_PIXELS),In=k.getParameter(k.UNPACK_SKIP_ROWS),Da=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,ke.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,ke.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,se),k.pixelStorei(k.UNPACK_SKIP_IMAGES,te);const Xe=N.isDataArrayTexture||N.isData3DTexture,un=$.isDataArrayTexture||$.isData3DTexture;if(N.isDepthTexture){const mn=jt.get(N),wn=jt.get($),Rn=jt.get(mn.__renderTarget),tr=jt.get(wn.__renderTarget);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,Rn.__webglFramebuffer),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let na=0;na<It;na++)Xe&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get(N).__webglTexture,tt,te+na),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get($).__webglTexture,Et,Ye+na)),k.blitFramebuffer(ne,se,Lt,Ut,we,De,Lt,Ut,k.DEPTH_BUFFER_BIT,k.NEAREST);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(tt!==0||N.isRenderTargetTexture||jt.has(N)){const mn=jt.get(N),wn=jt.get($);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,Bc),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Dl);for(let Rn=0;Rn<It;Rn++)Xe?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,mn.__webglTexture,tt,te+Rn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,mn.__webglTexture,tt),un?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wn.__webglTexture,Et,Ye+Rn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wn.__webglTexture,Et),tt!==0?k.blitFramebuffer(ne,se,Lt,Ut,we,De,Lt,Ut,k.COLOR_BUFFER_BIT,k.NEAREST):un?k.copyTexSubImage3D($e,Et,we,De,Ye+Rn,ne,se,Lt,Ut):k.copyTexSubImage2D($e,Et,we,De,ne,se,Lt,Ut);Nt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else un?N.isDataTexture||N.isData3DTexture?k.texSubImage3D($e,Et,we,De,Ye,Lt,Ut,It,ye,Zt,ke.data):$.isCompressedArrayTexture?k.compressedTexSubImage3D($e,Et,we,De,Ye,Lt,Ut,It,ye,ke.data):k.texSubImage3D($e,Et,we,De,Ye,Lt,Ut,It,ye,Zt,ke):N.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Et,we,De,Lt,Ut,ye,Zt,ke.data):N.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Et,we,De,ke.width,ke.height,ye,ke.data):k.texSubImage2D(k.TEXTURE_2D,Et,we,De,Lt,Ut,ye,Zt,ke);k.pixelStorei(k.UNPACK_ROW_LENGTH,Ee),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Mn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Qe),k.pixelStorei(k.UNPACK_SKIP_ROWS,In),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Da),Et===0&&$.generateMipmaps&&k.generateMipmap($e),Nt.unbindTexture()},this.copyTextureToTexture3D=function(N,$,ot=null,ut=null,tt=0){return N.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ot=arguments[0]||null,ut=arguments[1]||null,N=arguments[2],$=arguments[3],tt=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,$,ot,ut,tt)},this.initRenderTarget=function(N){jt.get(N).__webglFramebuffer===void 0&&P.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?P.setTextureCube(N,0):N.isData3DTexture?P.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?P.setTexture2DArray(N,0):P.setTexture2D(N,0),Nt.unbindTexture()},this.resetState=function(){I=0,z=0,O=null,Nt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Aa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}const Fw=[{id:"bot-atlas",name:"Atlas",role:"Chief Operations Lead",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#3b82f6",deskPosition:[-2.8,0,-5.8],currentTask:"Monitoring multi-agent pipeline health"},{id:"bot-nova",name:"Nova",role:"Systems Architect",department:"Engineering Wing",roomId:"dept-engineering",defaultStatus:"active",color:"#10b981",deskPosition:[10.4,0,-7.2],currentTask:"Running automated TypeScript & build checks"},{id:"bot-sage",name:"Sage",role:"Knowledge & Research Analyst",department:"Research & Ops Wing",roomId:"dept-research",defaultStatus:"idle",color:"#8b5cf6",deskPosition:[10.4,0,4.8],currentTask:"Standing by for research briefs"},{id:"bot-spark",name:"Spark",role:"Automation Runner",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#f59e0b",deskPosition:[2.8,0,-5.8],currentTask:"Dispatching scheduled background jobs"}],Ml={roster:Fw},wx={active:"#34d399",idle:"#fbbf24",paused:"#f97316",offline:"#64748b"};function Hw(){const o=document.createElement("canvas");o.width=512,o.height=256;const e=o.getContext("2d"),i=new Lc(o);i.colorSpace=Gn;const s=document.createElement("canvas");s.width=512,s.height=256;const l=s.getContext("2d"),c=new Lc(s);c.colorSpace=Gn;const h=(p,m,v)=>{p.fillStyle="#070d18",p.fillRect(0,0,512,256),p.strokeStyle=v,p.lineWidth=4,p.strokeRect(8,8,496,240),p.fillStyle=v,p.font="bold 22px system-ui, sans-serif",p.fillText(m,22,40),p.strokeStyle="rgba(148, 163, 184, 0.25)",p.lineWidth=1.5,p.beginPath(),p.moveTo(20,54),p.lineTo(492,54),p.stroke()};return{leftTex:i,rightTex:c,update:(p,m)=>{const v=Ml.roster,g=p.filter(x=>x.status==="active").length;h(e,`LIVE FLEET STATUS  •  ${g}/${v.length} ACTIVE`,"#38bdf8"),v.forEach((x,S)=>{const E=p.find(U=>U.id===x.id),R=(E==null?void 0:E.status)??x.defaultStatus,M=((E==null?void 0:E.currentTask)??x.currentTask).slice(0,34),y=84+S*42;e.fillStyle=wx[R]||"#94a3b8",e.beginPath(),e.arc(32,y-6,6,0,Math.PI*2),e.fill(),e.fillStyle="#f8fafc",e.font="bold 17px system-ui, sans-serif",e.fillText(x.name,48,y),e.fillStyle=wx[R]||"#94a3b8",e.font="bold 13px ui-monospace, monospace",e.fillText(R.toUpperCase(),132,y),e.fillStyle="#cbd5e1",e.font="14px ui-monospace, monospace",e.fillText(M,212,y)}),i.needsUpdate=!0,h(l,"COMMAND OPS FEED  •  LOCAL ADAPTER","#60a5fa"),m.length?m.slice(0,4).forEach((x,S)=>{const E=v.find(U=>U.id===x.botId),R=E?E.name:x.botId,M=new Date(x.timestamp).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),y=86+S*42;l.fillStyle="#38bdf8",l.font="bold 14px ui-monospace, monospace",l.fillText(M,24,y),l.fillStyle="#f8fafc",l.font="bold 16px system-ui, sans-serif",l.fillText(`${R} → ${x.action.toUpperCase()}`,98,y),x.note&&(l.fillStyle="#cbd5e1",l.font="13px ui-monospace, monospace",l.fillText(x.note.slice(0,42),98,y+17))}):(l.fillStyle="#94a3b8",l.font="16px ui-monospace, monospace",l.fillText("No recent dispatches yet.",24,92),l.fillText("Click any bot or open Ops Feed to",24,122),l.fillText("ping, pause, or assign a task.",24,148)),c.needsUpdate=!0},dispose:()=>{i.dispose(),c.dispose()}}}function Rx(o,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.fillStyle=o,s.fillRect(0,0,256,256),s.strokeStyle=e,s.globalAlpha=.24;for(let c=0;c<42;c++){s.lineWidth=1+c%3,s.beginPath();const h=c/42*256;s.moveTo(0,h),s.bezierCurveTo(85,h+Math.sin(c)*6,170,h-Math.cos(c)*6,256,h),s.stroke()}const l=new Lc(i);return l.wrapS=Qs,l.wrapT=Qs,l.colorSpace=Gn,l}function Gw(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#e5e1d8",e.fillRect(0,0,256,256),e.strokeStyle="#cbc5b9",e.lineWidth=3,e.strokeRect(0,0,128,128),e.strokeRect(128,0,128,128),e.strokeRect(0,128,128,128),e.strokeRect(128,128,128,128);const i=new Lc(o);return i.wrapS=Qs,i.wrapT=Qs,i.repeat.set(12,10),i.colorSpace=Gn,i}function Vw(o){const e=Rx("#6b442a","#3d2210"),i=Rx("#b88b5a","#8c6239"),s=Gw(),l=new vn({map:e,roughness:.48,metalness:.05}),c=new vn({map:i,roughness:.56,metalness:.04}),h=new vn({color:"#94a3b8",roughness:o?.45:.26,metalness:.82}),d=new vn({color:"#f1ede4",roughness:.88,metalness:.02}),p=new vn({map:s,roughness:o?.72:.42,metalness:.05}),m=new vn({color:"#475569",roughness:.94,metalness:0}),v=new vn({color:"#1e293b",roughness:.92,metalness:.02}),g=new vn({color:"#b45309",roughness:.9,metalness:0}),x=new Z_({color:"#bae6fd",transparent:!0,opacity:o?.26:.22,roughness:o?.2:.08,metalness:.05,transmission:o?0:.35}),S=new Z_({color:"#e0f2fe",transparent:!0,opacity:.2,roughness:.06,metalness:.1}),E=new vn({color:"#1e293b",roughness:.42,metalness:.55});return{walnutWood:l,oakWood:c,brushedMetal:h,wallPlaster:d,floorTile:p,carpetLobby:m,carpetOps:v,fabricSofa:g,glassPartition:x,windowGlass:S,darkFrame:E,dispose:()=>{e.dispose(),i.dispose(),s.dispose(),l.dispose(),c.dispose(),h.dispose(),d.dispose(),p.dispose(),m.dispose(),v.dispose(),g.dispose(),x.dispose(),S.dispose(),E.dispose()}}}const kw={position:[-11.5,0,-6.2]},Xw={rugColor:"#7c2d12",rugSize:[4.2,3]},yc={desk:kw,decor:Xw},qw={displayName:"Dad Bot",primaryColor:"#2563eb",accentColor:"#f59e0b",visorColor:"#38bdf8"},Yw={ownerAvatar:qw};function Ne(o,e,i,s,l,c,h,d,p=!0,m=!0){const v=new en(new $s(e,i,s),d);return v.position.set(l,c,h),v.castShadow=p,v.receiveShadow=m,o.add(v),v}function Cx(o,e,i,s){const l=new fs;l.name=o;const c=new vn({color:e,roughness:.35,metalness:.25}),h=new vn({color:"#e2e8f0",roughness:.3,metalness:.2}),d=new vn({color:i,emissive:i,emissiveIntensity:.7,roughness:.2}),p=new vn({color:s,roughness:.4,metalness:.5}),m=new en(new nm(.28,.52,8,16),c);m.position.y=.78,m.castShadow=!0,l.add(m);const v=new en(new mo(.24,16,16),h);v.position.y=1.44,v.castShadow=!0,l.add(v);const g=new en(new $s(.32,.11,.12),d);g.position.set(0,1.45,-.18),l.add(g);const x=new en(new so(.015,.015,.18,8),p);x.position.set(0,1.73,0),l.add(x);const S=new en(new mo(.04,8,8),d);return S.position.set(0,1.83,0),l.add(S),l.userData.visorMat=d,l}function Sc(o,e,i){o.userData.interactable=e,i.push(o)}function Ww(o,e){const i=new fs,s=Vw(o),l=[],c=[],h=new Map,d=[],p=[],m=4.2,v=.28,g=(bt,C,X,pt,ct,Tt,wt)=>{const Ot=Ne(i,bt,C,X,pt,ct,Tt,wt);return l.push({minX:pt-bt/2,maxX:pt+bt/2,minZ:Tt-X/2,maxZ:Tt+X/2}),Ot},x=new vn({color:e.courtyardGround,roughness:.95}),S=new en(new im(46,48),x);S.rotation.x=-Math.PI/2,S.position.y=-.02,S.receiveShadow=!0,i.add(S),Ne(i,4.2,.04,14,0,0,18.5,s.floorTile,!1,!0),Ne(i,32,.14,24,0,-.06,0,s.floorTile,!1,!0),Ne(i,12.6,.02,10,0,.02,-6.2,s.carpetOps,!1,!0);const E=new vn({color:yc.decor.rugColor,roughness:.95});Ne(i,yc.decor.rugSize[0],.025,yc.decor.rugSize[1],-11.2,.02,-5.8,E,!1,!0),g(10,m,v,-11,m/2,-12,s.wallPlaster),g(10,m,v,11,m/2,-12,s.wallPlaster),Ne(i,12,.9,v,0,.45,-12,s.wallPlaster),Ne(i,12,.8,v,0,m-.4,-12,s.wallPlaster),Ne(i,12,2.5,.08,0,2.15,-12,s.windowGlass,!1,!1),l.push({minX:-6,maxX:6,minZ:-12.2,maxZ:-11.8}),g(10,m,v,-11,m/2,12,s.wallPlaster),g(10,m,v,11,m/2,12,s.wallPlaster),Ne(i,4,2.6,.08,-4,1.5,12,s.windowGlass,!1,!1),Ne(i,4,2.6,.08,4,1.5,12,s.windowGlass,!1,!1),Ne(i,12,.9,v,0,m-.45,12,s.darkFrame),l.push({minX:-6,maxX:-2,minZ:11.85,maxZ:12.15}),l.push({minX:2,maxX:6,minZ:11.85,maxZ:12.15});const R=bt=>{g(v,m,6,bt,m/2,-9,s.wallPlaster),g(v,m,6,bt,m/2,9,s.wallPlaster),Ne(i,v,.95,12,bt,.475,0,s.wallPlaster),Ne(i,v,.85,12,bt,m-.425,0,s.wallPlaster),Ne(i,.08,2.4,12,bt,2.15,0,s.windowGlass,!1,!1),l.push({minX:bt-.2,maxX:bt+.2,minZ:-6,maxZ:6})};R(-16),R(16),g(.22,m,6.8,-6.8,m/2,-8.5,s.glassPartition),g(.22,m,7.6,-6.8,m/2,.8,s.glassPartition),g(.22,m,4.6,-6.8,m/2,9.6,s.glassPartition),g(.22,m,6.8,6.8,m/2,-8.5,s.glassPartition),g(.22,m,7.2,6.8,m/2,.7,s.glassPartition),g(.22,m,5.1,6.8,m/2,9.4,s.glassPartition),g(8.8,m,.22,11.4,m/2,.8,s.wallPlaster),g(8.8,m,.22,-11.4,m/2,1,s.wallPlaster),g(4.4,m,.2,-4.5,m/2,-.8,s.glassPartition),g(4.4,m,.2,4.5,m/2,-.8,s.glassPartition);const M=new fs,y=Ne(M,32.4,.24,24.4,0,m+.12,0,s.darkFrame,!1,!0);y.material=s.darkFrame,i.add(M),Ne(i,3.6,1.05,.9,0,.525,4.2,s.walnutWood),Ne(i,3.7,.08,1,0,1.08,4.2,s.brushedMetal);const U=Hw(),L=Ne(i,5.2,2,.18,0,2.2,-11.6,s.darkFrame),D=new en(new po(2.35,1.55),new _l({map:U.leftTex}));D.position.set(-1.25,2.2,-11.49),i.add(D);const G=new en(new po(2.35,1.55),new _l({map:U.rightTex}));G.position.set(1.25,2.2,-11.49),i.add(G),Sc(L,{id:"monitor-wall-main",kind:"monitor-wall",label:"Command Center Monitor Wall",subtitle:"Live bot fleet status & operations feed",roomId:"command-center"},c);const I=(bt,C,X=1)=>{Ne(i,2,.08,.95,bt,.76,C,s.oakWood),Ne(i,.08,.74,.8,bt-.88,.37,C,s.darkFrame),Ne(i,.08,.74,.8,bt+.88,.37,C,s.darkFrame),Ne(i,.9,.52,.05,bt,1.12,C-.25*X,s.darkFrame)};I(-2.8,-6.5,1),I(2.8,-6.5,1),I(10.4,-7.9,1),I(12.8,-7.9,1),I(10.4,4.1,1),I(12.8,4.1,1);const[z,,O]=yc.desk.position,w=Ne(i,2.8,.82,1.2,z,.41,O,s.walnutWood);Ne(i,1,.55,.06,z-.55,1.15,O-.35,s.darkFrame),Ne(i,1,.55,.06,z+.55,1.15,O-.35,s.darkFrame),Ne(i,.65,.55,.65,z-.7,.275,O+1.4,s.fabricSofa),Ne(i,.65,.55,.65,z+.7,.275,O+1.4,s.fabricSofa),Ne(i,2.4,2.2,.45,-14.8,1.1,-9.2,s.walnutWood),Sc(w,{id:"exec-desk",kind:"exec-desk",label:"Owner's Executive Desk",subtitle:"Customizable executive layout via src/config/ownerOffice.json",roomId:"owner-office"},c);const b=Ne(i,3.6,1,.9,-13.4,.5,9.6,s.oakWood);Ne(i,.75,.55,.55,-14.2,1.28,9.6,s.brushedMetal),Ne(i,2.6,.75,1,-10.5,.375,4.6,s.fabricSofa),Ne(i,1.4,.42,.8,-10.5,.21,6.2,s.walnutWood);const F=new en(new so(.75,.75,.06,20),s.oakWood);F.position.set(-8.6,.76,9.2),F.castShadow=!0,i.add(F);const et=new en(new so(.08,.28,.74,12),s.darkFrame);et.position.set(-8.6,.37,9.2),i.add(et),Sc(b,{id:"espresso-counter",kind:"breakroom-espresso",label:"Break Room Espresso Bar",subtitle:"Phase 4 interactive lounge & mini-games hub",roomId:"break-room"},c);const H=new vn({color:e.foliagePrimary,roughness:.82}),lt=new vn({color:e.foliageSecondary,roughness:.82}),ft=new vn({color:e.interiorAccent,roughness:.5});[[-10,17,!1],[10,17,!0],[-21,-4,!1],[21,-4,!0],[0,-19,!1]].forEach(([bt,C,X])=>{const pt=new en(new so(.24,.35,2.2,10),s.walnutWood);pt.position.set(bt,1.1,C),pt.castShadow=!0,i.add(pt);const ct=new en(new sm(1.55,1),X?lt:H);ct.position.set(bt,3,C),ct.castShadow=!0,i.add(ct)}),Ne(i,.9,.55,.9,-4.2,.275,9.8,s.walnutWood);const it=new en(new mo(.55,12,12),ft);it.position.set(-4.2,.85,9.8),i.add(it);const Z=new fs,yt=["#ef4444","#22c55e","#facc15","#38bdf8"];for(let bt=-7;bt<=7;bt++){const C=yt[Math.abs(bt)%yt.length],X=new en(new mo(.09,8,8),new _l({color:C}));X.position.set(bt*1.8,m-.15,12.22),Z.add(X)}Z.visible=e.holidayLights,i.add(Z),[[0,3.6,7.5],[0,3.6,-5.5],[-11,3.6,-5.5],[11,3.6,-6.5],[11,3.6,5.5],[-11,3.6,6.2]].forEach(([bt,C,X])=>{const pt=new ZE("#fff7ed",.65,18,1.4);pt.position.set(bt,C,X),i.add(pt),d.push(pt)}),Ml.roster.forEach(bt=>{const C=Cx(bt.name,bt.color,"#38bdf8","#94a3b8");C.position.set(bt.deskPosition[0],0,bt.deskPosition[2]),i.add(C),h.set(bt.id,C),Sc(C,{id:bt.id,kind:"bot-station",label:bt.name,subtitle:`${bt.role} • ${bt.department}`,roomId:bt.roomId},c)});const Ht=Yw.ownerAvatar,$t=Cx(Ht.displayName,Ht.primaryColor,Ht.visorColor,Ht.accentColor);return i.add($t),{root:i,materials:s,colliders:l,interactableMeshes:c,botGroups:h,dadBotGroup:$t,courtyardGroundMat:x,foliagePrimaryMat:H,foliageSecondaryMat:lt,seasonalAccentMat:ft,holidayLightGroup:Z,interiorPointLights:d,roofGroup:M,applySeason:bt=>{x.color.set(bt.courtyardGround),H.color.set(bt.foliagePrimary),lt.color.set(bt.foliageSecondary),ft.color.set(bt.interiorAccent),Z.visible=bt.holidayLights},updateBots:(bt,C)=>{bt.forEach((X,pt)=>{const ct=h.get(X.id);if(!ct)return;const Tt=X.status==="active"?2.4:X.status==="idle"?.9:.2,wt=X.status==="paused"||X.status==="offline"?.01:.04;ct.position.y=Math.sin(C*Tt+pt*1.3)*wt;const Ot=ct.userData.visorMat;if(Ot){const At=X.status==="active"?"#34d399":X.status==="idle"?"#fbbf24":X.status==="paused"?"#f97316":"#64748b";Ot.color.set(At),Ot.emissive.set(At),Ot.emissiveIntensity=X.status==="active"?.85:X.status==="offline"?.15:.5}})},updateMonitorWall:(bt,C)=>{U.update(bt,C)},dispose:()=>{s.dispose(),U.dispose(),p.forEach(bt=>bt.dispose()),x.dispose(),H.dispose(),lt.dispose(),ft.dispose(),E.dispose()}}}const jw={spring:{id:"spring",label:"Spring Blossom",courtyardGround:"#4d7c4f",foliagePrimary:"#4ade80",foliageSecondary:"#f9a8d4",interiorAccent:"#34d399",skyHorizon:"#bae6fd",skyZenith:"#38bdf8",ambientTint:"#e0f2fe",holidayLights:!1},summer:{id:"summer",label:"Summer Sun",courtyardGround:"#3f7d3a",foliagePrimary:"#22c55e",foliageSecondary:"#16a34a",interiorAccent:"#38bdf8",skyHorizon:"#93c5fd",skyZenith:"#1d4ed8",ambientTint:"#fef9c3",holidayLights:!1},fall:{id:"fall",label:"Autumn Maple",courtyardGround:"#6b643b",foliagePrimary:"#ea580c",foliageSecondary:"#eab308",interiorAccent:"#f59e0b",skyHorizon:"#fed7aa",skyZenith:"#3b82f6",ambientTint:"#ffedd5",holidayLights:!1},winter:{id:"winter",label:"Winter / Holiday",courtyardGround:"#dce6ef",foliagePrimary:"#166534",foliageSecondary:"#e2e8f0",interiorAccent:"#ef4444",skyHorizon:"#cbd5e1",skyZenith:"#334155",ambientTint:"#e2e8f0",holidayLights:!0}};function Zw(o=new Date){const e=o.getMonth()+1;return e===12||e<=2?"winter":e>=3&&e<=5?"spring":e>=6&&e<=8?"summer":"fall"}function Hp(o,e=new Date){const i=o==="auto"?Zw(e):o;return jw[i]}function Gp(o=new Date,e){const i=o.getHours()+o.getMinutes()/60,s=i<5.75||i>=19.5,l=i>=5.75&&i<8,c=i>=17&&i<19.5,d=Math.max(0,Math.min(1,(i-5.5)/14))*Math.PI,p=Math.cos(d)*28,m=s?12:Math.max(4,Math.sin(d)*28),v=14;return s?{phaseLabel:"Night",hourDecimal:i,sunPosition:[-14,18,-12],sunColor:"#93c5fd",sunIntensity:.42,ambientIntensity:.45,skyTopColor:"#060c1a",skyBottomColor:"#172554",isNight:!0,interiorLampBoost:1.25}:l?{phaseLabel:"Dawn",hourDecimal:i,sunPosition:[p,m,v],sunColor:"#fdba74",sunIntensity:1.15,ambientIntensity:.62,skyTopColor:"#1e3a8a",skyBottomColor:"#fda4af",isNight:!1,interiorLampBoost:.85}:c?{phaseLabel:"Golden Hour",hourDecimal:i,sunPosition:[p,m,v],sunColor:"#fb923c",sunIntensity:1.25,ambientIntensity:.6,skyTopColor:"#1e293b",skyBottomColor:"#fb7185",isNight:!1,interiorLampBoost:.95}:{phaseLabel:"Daylight",hourDecimal:i,sunPosition:[p,m,v],sunColor:"#fffbeb",sunIntensity:1.65,ambientIntensity:.72,skyTopColor:e.skyZenith,skyBottomColor:e.skyHorizon,isNight:!1,interiorLampBoost:.5}}const Qw={position:[0,0,9.2],yaw:0},Kw=[{id:"lobby",name:"Front Lobby",wing:"Central",description:"Glass reception, welcome desk, and courtyard view.",center:[0,0,7.5],bounds:{minX:-5.5,maxX:5.5,minZ:4,maxZ:11.5},accentColor:"#38bdf8",decorSlots:["reception-desk","planter-east","planter-west","seasonal-tree"]},{id:"command-center",name:"Command Center",wing:"North Core",description:"Live operations floor with wall monitors ready for Phase 2 telemetry.",center:[0,0,-5.5],bounds:{minX:-6.5,maxX:6.5,minZ:-11.5,maxZ:-1},accentColor:"#60a5fa",decorSlots:["monitor-wall-main","ops-console-left","ops-console-right"]},{id:"owner-office",name:"Owner's Executive Office",wing:"West Wing",description:"Private corner suite with executive desk, credenza, and courtyard windows.",center:[-10.5,0,-5.5],bounds:{minX:-15.5,maxX:-7,minZ:-11.5,maxZ:.5},accentColor:"#f59e0b",decorSlots:["exec-desk","bookshelf-north","lounge-chair"]},{id:"dept-engineering",name:"Engineering Wing",wing:"East Wing North",description:"Dual-workstation pod for build, QA, and deployment bots.",center:[11,0,-6.5],bounds:{minX:7,maxX:15.5,minZ:-11.5,maxZ:-1.5},accentColor:"#34d399",decorSlots:["pod-desk-1","pod-desk-2","whiteboard-east"]},{id:"dept-research",name:"Research & Ops Wing",wing:"East Wing South",description:"Analysis & knowledge workstations overlooking the south lawn.",center:[11,0,5.5],bounds:{minX:7,maxX:15.5,minZ:1,maxZ:11.5},accentColor:"#a78bfa",decorSlots:["pod-desk-3","pod-desk-4","plant-corner"]},{id:"break-room",name:"Break Room & Lounge",wing:"West Wing South",description:"Warm wood cafe counter, espresso bar, sofa lounge, and Phase 4 hangout spot.",center:[-10.5,0,6.2],bounds:{minX:-15.5,maxX:-7,minZ:1.5,maxZ:11.5},accentColor:"#fb7185",decorSlots:["espresso-counter","cafe-table","lounge-sofa","coffee-table"]}],Rc={spawn:Qw,rooms:Kw},om=Rc.rooms;function Dx(o){return om.find(e=>e.id===o)}function Kd(o,e){return om.find(i=>o>=i.bounds.minX&&o<=i.bounds.maxX&&e>=i.bounds.minZ&&e<=i.bounds.maxZ)}function Nx(o,e,i,s){for(let l=0;l<s.length;l++){const c=s[l];if(o+i>c.minX&&o-i<c.maxX&&e+i>c.minZ&&e-i<c.maxZ)return!0}return!1}const My=oe.forwardRef(({cameraMode:o,liteMode:e,seasonSetting:i,botStates:s,actionLogs:l,moveStick:c,lookStick:h,onRoomChange:d,onInteract:p,onJumpComplete:m,onLookHoldChange:v},g)=>{const x=oe.useRef(null),S=oe.useRef(o);S.current=o;const E=oe.useRef(s);E.current=s;const R=oe.useRef(l);R.current=l;const M=oe.useRef(c);M.current=c;const y=oe.useRef(h);y.current=h;const U=oe.useRef(i);U.current=i;const L=oe.useRef({x:Rc.spawn.position[0],z:Rc.spawn.position[2],yaw:Rc.spawn.yaw,pitch:-.05}),D=oe.useRef(null),G=oe.useRef(null),I=oe.useRef(null),z=oe.useRef(null);return oe.useImperativeHandle(g,()=>({jumpToRoom:O=>{const w=Dx(O);w&&(L.current.x=w.center[0],L.current.z=w.center[2],d(w),m==null||m())}})),oe.useEffect(()=>{const O=D.current,w=G.current,b=I.current,F=z.current;if(!O||!w||!b||!F)return;const et=Hp(i),H=Gp(new Date,et);O.applySeason(et),w.background=new xe(H.skyBottomColor),w.fog=new Uc(H.skyBottomColor,.011),b.position.set(H.sunPosition[0],H.sunPosition[1],H.sunPosition[2]),b.color.set(H.sunColor),b.intensity=H.sunIntensity,F.color.set(et.ambientTint),F.intensity=H.ambientIntensity,O.interiorPointLights.forEach(lt=>{lt.intensity=.65*H.interiorLampBoost})},[i]),oe.useEffect(()=>{var O;(O=D.current)==null||O.updateMonitorWall(s,l)},[s,l]),oe.useEffect(()=>{var A;const O=x.current;if(!O)return;const w=new RE;G.current=w;const b=Hp(U.current),F=Gp(new Date,b);w.background=new xe(F.skyBottomColor),w.fog=new Uc(F.skyBottomColor,.011);const et=new hi(62,O.clientWidth/Math.max(O.clientHeight,1),.1,140),H=new Bw({antialias:!e,powerPreference:e?"low-power":"high-performance"});H.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:2)),H.setSize(O.clientWidth,O.clientHeight),H.shadowMap.enabled=!e,H.shadowMap.type=Bx,H.toneMapping=Hx,H.toneMappingExposure=1.05,O.innerHTML="",O.appendChild(H.domElement);const lt=new JE(b.ambientTint,F.ambientIntensity);w.add(lt),z.current=lt;const ft=new WE("#ffffff","#334155",.45);w.add(ft);const q=new KE(F.sunColor,F.sunIntensity);if(q.position.set(F.sunPosition[0],F.sunPosition[1],F.sunPosition[2]),q.castShadow=!e,!e){q.shadow.mapSize.set(1024,1024),q.shadow.camera.near=2,q.shadow.camera.far=70;const j=24;q.shadow.camera.left=-j,q.shadow.camera.right=j,q.shadow.camera.top=j,q.shadow.camera.bottom=-j,q.shadow.bias=-8e-4}w.add(q),I.current=q;const it=Ww(e,b);D.current=it,w.add(it.root),it.updateMonitorWall(E.current,R.current),it.interiorPointLights.forEach(j=>{j.intensity=.65*F.interiorLampBoost});const Z=new Set;let yt=!1,St=!1,Ht=0,$t=0,bt=0,C=0,X=0,pt=0;const ct=j=>{document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)||Z.add(j.code)},Tt=j=>Z.delete(j.code),wt=new eT,Ot=new Yt,At=(j,mt)=>{const _t=H.domElement.getBoundingClientRect();Ot.x=(j-_t.left)/_t.width*2-1,Ot.y=-((mt-_t.top)/_t.height)*2+1,wt.setFromCamera(Ot,et);const st=wt.intersectObjects(it.interactableMeshes,!0);if(st.length>0){let Pt=st[0].object;for(;Pt&&!Pt.userData.interactable;)Pt=Pt.parent;if(Pt&&Pt.userData.interactable){p(Pt.userData.interactable);return}}if(S.current==="overview"){const Pt=new us(new W(0,1,0),0),Rt=new W;if(wt.ray.intersectPlane(Pt,Rt)){const Ct=Kd(Rt.x,Rt.z);Ct&&(L.current.x=Ct.center[0],L.current.z=Ct.center[2],d(Ct),m==null||m())}}},Dt=j=>{const mt=performance.now(),_t=Math.hypot(j.clientX-X,j.clientY-pt),st=mt-C<=320&&_t<=34;yt=!0,Ht=j.clientX,$t=j.clientY,bt=0,st&&S.current!=="overview"?(St=!0,v==null||v(!0)):(St=!1,v==null||v(!1)),C=mt,X=j.clientX,pt=j.clientY},Re=j=>{if(!yt||S.current==="overview")return;const mt=j.clientX-Ht,_t=j.clientY-$t;Ht=j.clientX,$t=j.clientY,bt+=Math.hypot(mt,_t);const st=St?.0058:.0042;L.current.yaw-=mt*st,L.current.pitch=Math.max(-.65,Math.min(.55,L.current.pitch-_t*(st*.78)))},k=j=>{if(!yt)return;const mt=St;yt=!1,St=!1,v==null||v(!1),!mt&&bt<8&&At(j.clientX,j.clientY)},an=()=>{if(!O)return;const j=O.clientWidth,mt=Math.max(O.clientHeight,1);et.aspect=j/mt,et.updateProjectionMatrix(),H.setSize(j,mt)};window.addEventListener("keydown",ct),window.addEventListener("keyup",Tt),window.addEventListener("resize",an),H.domElement.addEventListener("pointerdown",Dt),window.addEventListener("pointermove",Re),window.addEventListener("pointerup",k);let ae=(A=Kd(L.current.x,L.current.z))==null?void 0:A.id;d(Dx(ae||"lobby"));let Kt=0;const Nt=new tT,de=new W,jt=new W,P=()=>{Kt=requestAnimationFrame(P);const j=Math.min(Nt.getDelta(),.05),mt=Nt.elapsedTime,_t=S.current,st=L.current;if(_t!=="overview"){const Pt=y.current;(Math.abs(Pt.x)>.05||Math.abs(Pt.y)>.05)&&(st.yaw-=Pt.x*2.1*j,st.pitch=Math.max(-.65,Math.min(.55,st.pitch-Pt.y*1.4*j)));let Rt=0,Ct=0;(Z.has("KeyW")||Z.has("ArrowUp"))&&(Rt+=1),(Z.has("KeyS")||Z.has("ArrowDown"))&&(Rt-=1),(Z.has("KeyD")||Z.has("ArrowRight"))&&(Ct+=1),(Z.has("KeyA")||Z.has("ArrowLeft"))&&(Ct-=1);const ce=M.current;(Math.abs(ce.x)>.05||Math.abs(ce.y)>.05)&&(Ct+=ce.x,Rt-=ce.y);const Mt=Math.hypot(Rt,Ct);if(Mt>.01){const Xt=Rt/Math.max(1,Mt),Jt=Ct/Math.max(1,Mt),ee=5.4,kt=Math.sin(st.yaw),pe=Math.cos(st.yaw),le=(-kt*Xt+pe*Jt)*ee*j,Pe=(-pe*Xt-kt*Jt)*ee*j,Y=Math.max(-24,Math.min(24,st.x+le)),Bt=Math.max(-20,Math.min(22,st.z+Pe));Nx(Y,st.z,.42,it.colliders)||(st.x=Y),Nx(st.x,Bt,.42,it.colliders)||(st.z=Bt);const ht=Kd(st.x,st.z);(ht==null?void 0:ht.id)!==ae&&(ae=ht==null?void 0:ht.id,d(ht))}}if(it.dadBotGroup.visible=_t!=="first-person",it.dadBotGroup.position.set(st.x,0,st.z),it.dadBotGroup.rotation.y=st.yaw,it.roofGroup.visible=_t!=="overview",it.updateBots(E.current,mt),_t==="first-person"){et.position.set(st.x,1.62,st.z);const Pt=4;jt.set(st.x-Math.sin(st.yaw)*Math.cos(st.pitch)*Pt,1.62+Math.sin(st.pitch)*Pt,st.z-Math.cos(st.yaw)*Math.cos(st.pitch)*Pt),et.lookAt(jt)}else _t==="third-person"?(de.set(st.x+Math.sin(st.yaw)*3.6,2.35-st.pitch*1.4,st.z+Math.cos(st.yaw)*3.6),et.position.lerp(de,.18),et.lookAt(st.x,1.3,st.z)):(de.set(0,26,20),et.position.lerp(de,.1),et.lookAt(0,0,-1));H.render(w,et)};return P(),()=>{cancelAnimationFrame(Kt),v==null||v(!1),window.removeEventListener("keydown",ct),window.removeEventListener("keyup",Tt),window.removeEventListener("resize",an),H.domElement.removeEventListener("pointerdown",Dt),window.removeEventListener("pointermove",Re),window.removeEventListener("pointerup",k),it.dispose(),H.dispose()}},[e,p,m,d]),dt.jsx("div",{ref:x,className:"fixed inset-0 h-full w-full cursor-grab active:cursor-grabbing","aria-label":"Bot Office v2 3D Virtual Headquarters"})});My.displayName="OfficeCanvas";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jw=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Ey=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var $w={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tR=oe.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...d},p)=>oe.createElement("svg",{ref:p,...$w,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Ey("lucide",l),...d},[...h.map(([m,v])=>oe.createElement(m,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vn=(o,e)=>{const i=oe.forwardRef(({className:s,...l},c)=>oe.createElement(tR,{ref:c,iconNode:e,className:Ey(`lucide-${Jw(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=Vn("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eR=Vn("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nR=Vn("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iR=Vn("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aR=Vn("Coffee",[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sR=Vn("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rR=Vn("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oR=Vn("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lR=Vn("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uR=Vn("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cR=Vn("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fR=Vn("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hR=Vn("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dR=Vn("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=Vn("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pR=Vn("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),mR="AetherWorks HQ",gR={sessionLabel:"Local Demo Workspace"},Lx={companyName:mR,auth:gR},vR=({cameraMode:o,onCameraModeChange:e,currentRoom:i,liteMode:s,onToggleLiteMode:l,seasonSetting:c,onSeasonChange:h,onJumpToRoom:d,selectedInteractable:p,onCloseInteractable:m,botStates:v,actionLogs:g,lookHoldActive:x,onBotAction:S})=>{const[E,R]=oe.useState(!1),[M,y]=oe.useState(!1),[U,L]=oe.useState(!1),[D,G]=oe.useState(""),I=Ml.roster,z=v.filter(H=>H.status==="active").length,O=Hp(c),w=Gp(new Date,O),b=(p==null?void 0:p.kind)==="bot-station"?Ml.roster.find(H=>H.id===p.id):void 0,F=b?v.find(H=>H.id===b.id):void 0,et=()=>{e(o==="first-person"?"third-person":"first-person")};return dt.jsxs(dt.Fragment,{children:[dt.jsxs("header",{className:"pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col gap-2 px-3 pt-[calc(10px+env(safe-area-inset-top))] sm:px-5",children:[dt.jsxs("div",{className:"flex items-start justify-between gap-2",children:[dt.jsxs("div",{className:"pointer-events-auto flex max-w-[62vw] flex-col gap-1 rounded-2xl border border-white/15 bg-slate-900/70 px-3.5 py-2.5 text-slate-100 shadow-xl backdrop-blur-md sm:max-w-sm",children:[dt.jsxs("div",{className:"flex items-center gap-2",children:[dt.jsx(eR,{className:"h-4 w-4 shrink-0 text-sky-400"}),dt.jsx("span",{className:"truncate text-sm font-bold tracking-tight",children:Lx.companyName}),dt.jsx("span",{className:"hidden rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-300 sm:inline-block",children:Lx.auth.sessionLabel})]}),!E&&dt.jsxs("div",{className:"flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300",children:[dt.jsxs("span",{className:"inline-flex items-center gap-1 font-medium text-white",children:[dt.jsx(lR,{className:"h-3.5 w-3.5 text-emerald-400"}),i?i.name:"Courtyard"]}),dt.jsxs("span",{className:"inline-flex items-center gap-1 text-slate-300/90",children:[dt.jsx(hR,{className:"h-3.5 w-3.5 text-amber-300"}),w.phaseLabel," · ",O.label]})]})]}),dt.jsxs("div",{className:"pointer-events-auto flex flex-wrap items-center justify-end gap-1.5",children:[dt.jsx("button",{type:"button",onClick:et,className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",title:"Toggle First-Person / Third-Person",children:o==="first-person"?dt.jsxs(dt.Fragment,{children:[dt.jsx(rR,{className:"h-4 w-4 text-sky-400"}),dt.jsx("span",{className:"hidden sm:inline",children:"1st Person"})]}):dt.jsxs(dt.Fragment,{children:[dt.jsx(dR,{className:"h-4 w-4 text-amber-400"}),dt.jsx("span",{className:"hidden sm:inline",children:"3rd Person"})]})}),dt.jsxs("button",{type:"button",onClick:()=>e(o==="overview"?"third-person":"overview"),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${o==="overview"?"border-sky-400/60 bg-sky-500/85 text-white":"border-white/15 bg-slate-900/75 text-white hover:bg-slate-800/90"}`,title:"Command Overview Mode",children:[dt.jsx(oR,{className:"h-4 w-4"}),dt.jsx("span",{className:"hidden sm:inline",children:"Overview"})]}),dt.jsxs("button",{type:"button",onClick:()=>L(H=>!H),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${U?"border-emerald-400/60 bg-emerald-600/85 text-white":"border-white/15 bg-slate-900/75 text-emerald-200 hover:bg-slate-800/90"}`,title:"Open Live Ops Roster & Activity Feed",children:[dt.jsx(Ux,{className:"h-4 w-4 text-emerald-400"}),dt.jsxs("span",{children:[z,"/",I.length]})]}),dt.jsxs("button",{type:"button",onClick:()=>d("break-room"),className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-400/30 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-rose-200 shadow-lg backdrop-blur-md transition hover:bg-rose-950/60 active:scale-95",title:"Quick-jump to Break Room",children:[dt.jsx(aR,{className:"h-4 w-4 text-rose-400"}),dt.jsx("span",{className:"hidden md:inline",children:"Break Room"})]}),dt.jsxs("button",{type:"button",onClick:l,className:`inline-flex min-h-[42px] items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${s?"border-emerald-400/50 bg-emerald-600/80 text-white":"border-white/15 bg-slate-900/75 text-slate-200 hover:bg-slate-800/90"}`,title:"Toggle Lite Mode for smoother mobile performance",children:[dt.jsx(pR,{className:"h-4 w-4"}),dt.jsx("span",{className:"hidden lg:inline",children:s?"Lite On":"Lite"})]}),dt.jsx("button",{type:"button",onClick:()=>y(!0),"aria-label":"Open Settings",className:"inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-100 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",children:dt.jsx(cR,{className:"h-4 w-4"})}),dt.jsx("button",{type:"button",onClick:()=>R(H=>!H),"aria-label":E?"Expand HUD":"Collapse HUD",className:"inline-flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-300 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90",children:E?dt.jsx(nR,{className:"h-4 w-4"}):dt.jsx(iR,{className:"h-4 w-4"})})]})]}),!E&&(o==="overview"||!0)&&dt.jsx("div",{className:`pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-1 ${o==="overview"?"flex":"hidden sm:flex"}`,children:om.map(H=>{const lt=(i==null?void 0:i.id)===H.id;return dt.jsx("button",{type:"button",onClick:()=>d(H.id),className:`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition active:scale-95 ${lt?"border-sky-400/70 bg-sky-500/80 text-white shadow":"border-white/15 bg-slate-900/60 text-slate-200 hover:bg-slate-800/80"}`,children:H.name},H.id)})})]}),x&&dt.jsx("div",{className:"pointer-events-none fixed left-1/2 top-24 z-30 -translate-x-1/2 rounded-full border border-sky-400/50 bg-sky-600/85 px-4 py-1.5 text-xs font-bold text-white shadow-lg backdrop-blur-md",children:"Look-Around Active • Drag to steer"}),!E&&dt.jsxs("div",{className:"pointer-events-none fixed bottom-4 left-4 z-20 hidden rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 text-xs text-slate-300 backdrop-blur-md md:block",children:[dt.jsx("span",{className:"font-semibold text-white",children:"Walk:"})," WASD / Arrows ·"," ",dt.jsx("span",{className:"font-semibold text-white",children:"Look:"})," Drag or Double-tap & hold ·"," ",dt.jsx("span",{className:"font-semibold text-white",children:"Inspect:"})," Click bot / monitor"]}),p&&dt.jsxs("div",{className:"pointer-events-auto fixed inset-x-3 bottom-[calc(18px+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-2xl border border-white/20 bg-slate-900/85 p-4 text-slate-100 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96",children:[dt.jsxs("div",{className:"flex items-start justify-between gap-3",children:[dt.jsxs("div",{children:[dt.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-sky-400",children:p.kind.replace("-"," ")}),dt.jsx("h3",{className:"text-base font-bold text-white",children:p.label}),dt.jsx("p",{className:"text-xs text-slate-300",children:p.subtitle})]}),dt.jsx("button",{type:"button",onClick:m,"aria-label":"Close inspector",className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white",children:dt.jsx(Jd,{className:"h-4 w-4"})})]}),b&&F&&dt.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[dt.jsxs("div",{className:"flex items-center justify-between text-xs",children:[dt.jsx("span",{className:"text-slate-300",children:"Live Status (Local Mock)"}),dt.jsx("span",{className:`rounded-full px-2.5 py-0.5 font-semibold capitalize ${F.status==="active"?"bg-emerald-500/20 text-emerald-300":F.status==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-200"}`,children:F.status})]}),dt.jsx("p",{className:"rounded-lg bg-slate-950/60 px-3 py-2 text-xs text-slate-200",children:F.currentTask}),dt.jsxs("div",{className:"flex gap-2",children:[dt.jsx("button",{type:"button",onClick:()=>S(b.id,"ping"),className:"flex-1 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-500",children:"Ping Bot"}),dt.jsx("button",{type:"button",onClick:()=>S(b.id,F.status==="paused"?"resume":"pause"),className:"flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20",children:F.status==="paused"?"Resume":"Pause"})]}),dt.jsxs("form",{className:"flex gap-2",onSubmit:H=>{H.preventDefault();const lt=D.trim();lt&&(S(b.id,"assign-task",lt),G(""))},children:[dt.jsx("input",{type:"text",value:D,onChange:H=>G(H.target.value),placeholder:"Assign new task...",className:"min-w-0 flex-1 rounded-lg border border-white/15 bg-slate-950/80 px-2.5 py-2 text-base text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none sm:text-xs"}),dt.jsxs("button",{type:"submit",className:"inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-500",children:[dt.jsx(uR,{className:"h-3.5 w-3.5"}),"Assign"]})]})]}),p.kind==="monitor-wall"&&dt.jsxs("div",{className:"mt-3 space-y-2 border-t border-white/10 pt-3",children:[dt.jsxs("p",{className:"text-[11px] font-semibold uppercase tracking-wider text-slate-400",children:["Recent Operations Feed (",g.length,")"]}),g.length===0?dt.jsx("p",{className:"text-xs text-slate-400",children:"No dispatches yet — tap any bot or open Ops Feed."}):dt.jsx("div",{className:"max-h-36 space-y-1.5 overflow-y-auto pr-1",children:g.slice(0,6).map(H=>{const lt=I.find(ft=>ft.id===H.botId);return dt.jsxs("div",{className:"rounded-lg bg-slate-950/70 px-2.5 py-1.5 text-xs",children:[dt.jsx("span",{className:"font-semibold text-sky-300",children:(lt==null?void 0:lt.name)||H.botId})," ",dt.jsxs("span",{className:"text-slate-300",children:["→ ",H.action]}),H.note&&dt.jsx("p",{className:"truncate text-[11px] text-slate-400",children:H.note})]},H.id)})})]})]}),U&&dt.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/50 p-3 backdrop-blur-sm sm:items-center",onClick:()=>L(!1),children:dt.jsxs("div",{className:"w-full max-w-lg rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:H=>H.stopPropagation(),children:[dt.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[dt.jsxs("div",{className:"flex items-center gap-2",children:[dt.jsx(Ux,{className:"h-5 w-5 text-emerald-400"}),dt.jsx("h2",{className:"text-base font-bold",children:"Live Operations Roster"})]}),dt.jsx("button",{type:"button",onClick:()=>L(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close Ops Roster",children:dt.jsx(Jd,{className:"h-5 w-5"})})]}),dt.jsx("div",{className:"mt-3 max-h-[62vh] space-y-2.5 overflow-y-auto pr-1",children:I.map(H=>{const lt=v.find(it=>it.id===H.id),ft=(lt==null?void 0:lt.status)??H.defaultStatus,q=(lt==null?void 0:lt.currentTask)??H.currentTask;return dt.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-800/60 p-3",children:[dt.jsxs("div",{className:"flex items-center justify-between gap-2",children:[dt.jsxs("div",{children:[dt.jsx("p",{className:"text-sm font-bold text-white",children:H.name}),dt.jsxs("p",{className:"text-xs text-slate-400",children:[H.role," · ",H.department]})]}),dt.jsx("span",{className:`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase ${ft==="active"?"bg-emerald-500/20 text-emerald-300":ft==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-300"}`,children:ft})]}),dt.jsx("p",{className:"mt-1.5 text-xs text-slate-200",children:q}),dt.jsxs("div",{className:"mt-2.5 flex gap-2",children:[dt.jsx("button",{type:"button",onClick:()=>{d(H.roomId),L(!1)},className:"rounded-lg border border-white/15 bg-white/10 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20",children:"Go to Desk"}),dt.jsx("button",{type:"button",onClick:()=>S(H.id,"ping"),className:"rounded-lg bg-sky-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-500",children:"Ping"}),dt.jsx("button",{type:"button",onClick:()=>S(H.id,ft==="paused"?"resume":"pause"),className:"rounded-lg border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold text-slate-200 hover:bg-white/15",children:ft==="paused"?"Resume":"Pause"})]})]},H.id)})})]})}),M&&dt.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center",onClick:()=>y(!1),children:dt.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:H=>H.stopPropagation(),children:[dt.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[dt.jsxs("div",{className:"flex items-center gap-2",children:[dt.jsx(fR,{className:"h-5 w-5 text-sky-400"}),dt.jsx("h2",{className:"text-base font-bold",children:"HQ Settings & Theme"})]}),dt.jsx("button",{type:"button",onClick:()=>y(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close settings",children:dt.jsx(Jd,{className:"h-5 w-5"})})]}),dt.jsxs("div",{className:"mt-4 space-y-4",children:[dt.jsxs("div",{children:[dt.jsx("label",{className:"mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400",children:"Seasonal Theme Override"}),dt.jsxs("select",{value:c,onChange:H=>h(H.target.value),className:"w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2.5 text-base text-white outline-none focus:border-sky-400",children:[dt.jsx("option",{value:"auto",children:"Auto (Calendar Season)"}),dt.jsx("option",{value:"spring",children:"Spring Blossom"}),dt.jsx("option",{value:"summer",children:"Summer Sun"}),dt.jsx("option",{value:"fall",children:"Autumn Maple"}),dt.jsx("option",{value:"winter",children:"Winter / Holiday"})]})]}),dt.jsxs("div",{className:"flex items-center justify-between rounded-xl border border-white/10 bg-slate-800/60 px-3.5 py-3",children:[dt.jsxs("div",{children:[dt.jsx("p",{className:"text-sm font-semibold text-white",children:"Lite Mode (Mobile Boost)"}),dt.jsx("p",{className:"text-xs text-slate-400",children:"Reduces shadow & reflection cost for smooth frame rates."})]}),dt.jsx("button",{type:"button",onClick:l,className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${s?"bg-emerald-500 text-slate-950":"bg-slate-700 text-slate-200 hover:bg-slate-600"}`,children:s?"ON":"OFF"})]}),dt.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-300",children:[dt.jsxs("div",{className:"mb-1 flex items-center gap-1.5 font-semibold text-white",children:[dt.jsx(sR,{className:"h-3.5 w-3.5 text-sky-400"}),"Phase 1 Architecture Status"]}),dt.jsxs("p",{children:["Adapter: ",dt.jsx("span",{className:"text-emerald-400",children:"Local Mock Mode"})," · Schemas: ",dt.jsx("code",{className:"text-sky-300",children:"src/config/*.json"})]})]})]})]})})]})},Ox=({label:o,side:e,onChange:i})=>{const s=oe.useRef(null),l=oe.useRef(null),[c,h]=oe.useState({x:0,y:0}),d=34,p=(v,g)=>{const x=s.current;if(!x)return;const S=x.getBoundingClientRect(),E=S.left+S.width/2,R=S.top+S.height/2,M=v-E,y=g-R,U=Math.hypot(M,y),L=Math.min(U,d),D=Math.atan2(y,M),G=Math.cos(D)*L,I=Math.sin(D)*L;h({x:G,y:I}),i({x:G/d,y:I/d})},m=()=>{l.current=null,h({x:0,y:0}),i({x:0,y:0})};return dt.jsxs("div",{ref:s,role:"application","aria-label":o,onPointerDown:v=>{v.stopPropagation(),l.current=v.pointerId,v.currentTarget.setPointerCapture(v.pointerId),p(v.clientX,v.clientY)},onPointerMove:v=>{l.current===v.pointerId&&(v.stopPropagation(),p(v.clientX,v.clientY))},onPointerUp:v=>{l.current===v.pointerId&&m()},onPointerCancel:v=>{l.current===v.pointerId&&m()},className:`pointer-events-auto relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-white/25 bg-slate-900/45 backdrop-blur-md shadow-lg ${e==="left"?"ml-2":"mr-2"}`,children:[dt.jsx("div",{className:"h-10 w-10 rounded-full border border-white/40 bg-white/30 shadow-md transition-transform duration-75",style:{transform:`translate(${c.x}px, ${c.y}px)`}}),dt.jsx("span",{className:"pointer-events-none absolute -top-5 text-[10px] font-semibold uppercase tracking-wider text-slate-200/80",children:o})]})},_R=({visible:o,onMoveChange:e,onLookChange:i})=>o?dt.jsxs("div",{className:"pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-3 pb-[calc(16px+env(safe-area-inset-bottom))] md:hidden",children:[dt.jsx(Ox,{label:"Move",side:"left",onChange:e}),dt.jsx(Ox,{label:"Look",side:"right",onChange:i})]}):null,Px="bot_office_v2_statuses";class xR{constructor(){Ku(this,"mode","local-mock");Ku(this,"listeners",new Set)}loadStates(){try{const i=localStorage.getItem(Px);if(i){const s=JSON.parse(i);if(Array.isArray(s)&&s.length>0)return s}}catch{}const e=Ml.roster.map(i=>({id:i.id,status:i.defaultStatus,currentTask:i.currentTask,updatedAt:new Date().toISOString()}));return this.saveStates(e),e}saveStates(e){try{localStorage.setItem(Px,JSON.stringify(e))}catch{}}async getAllBotStatuses(){return this.loadStates()}async updateBotStatus(e,i,s){const l=this.loadStates(),c=new Date().toISOString(),h=l.findIndex(p=>p.id===e),d={id:e,status:i,currentTask:s??(h>=0?l[h].currentTask:"Ready"),updatedAt:c};return h>=0?l[h]=d:l.push(d),this.saveStates(l),this.listeners.forEach(p=>p(l)),d}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}const zx="bot_office_v2_action_logs";class yR{constructor(){Ku(this,"mode","local-mock")}readLogs(){try{const e=localStorage.getItem(zx);if(!e)return[];const i=JSON.parse(e);return Array.isArray(i)?i:[]}catch{return[]}}async dispatchAction(e,i,s){const l={id:`act-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,botId:e,action:i,note:s,timestamp:new Date().toISOString()},c=[l,...this.readLogs()].slice(0,50);try{localStorage.setItem(zx,JSON.stringify(c))}catch{}return l}async getRecentLogs(){return this.readLogs()}}const Ma={status:new xR,actions:new yR};function SR(){const o=oe.useRef(null),[e,i]=oe.useState("third-person"),[s,l]=oe.useState(()=>typeof window<"u"?window.innerWidth<768:!1),[c,h]=oe.useState("auto"),[d,p]=oe.useState(void 0),[m,v]=oe.useState(null),[g,x]=oe.useState([]),[S,E]=oe.useState([]),[R,M]=oe.useState(!1),[y,U]=oe.useState({x:0,y:0}),[L,D]=oe.useState({x:0,y:0});oe.useEffect(()=>{let O=!0;Ma.status.getAllBotStatuses().then(b=>{O&&x(b)}),Ma.actions.getRecentLogs().then(b=>{O&&E(b)});const w=Ma.status.subscribe(b=>{O&&x(b)});return()=>{O=!1,w()}},[]);const G=oe.useCallback(O=>{var w;(w=o.current)==null||w.jumpToRoom(O),i(b=>b==="overview"?"third-person":b)},[]),I=oe.useCallback(()=>{i(O=>O==="overview"?"third-person":O)},[]),z=oe.useCallback(async(O,w,b)=>{await Ma.actions.dispatchAction(O,w,b),w==="pause"?await Ma.status.updateBotStatus(O,"paused","Paused from HQ inspector"):w==="resume"?await Ma.status.updateBotStatus(O,"active","Resumed operations"):w==="assign-task"&&b?await Ma.status.updateBotStatus(O,"active",b):await Ma.status.updateBotStatus(O,"active","Ping acknowledged — standing by");const F=await Ma.actions.getRecentLogs();E(F)},[]);return dt.jsxs("div",{className:"relative h-dvh w-screen overflow-hidden bg-slate-950",children:[dt.jsx(My,{ref:o,cameraMode:e,liteMode:s,seasonSetting:c,botStates:g,actionLogs:S,moveStick:y,lookStick:L,onRoomChange:p,onInteract:v,onJumpComplete:I,onLookHoldChange:M}),dt.jsx(vR,{cameraMode:e,onCameraModeChange:i,currentRoom:d,liteMode:s,onToggleLiteMode:()=>l(O=>!O),seasonSetting:c,onSeasonChange:h,onJumpToRoom:G,selectedInteractable:m,onCloseInteractable:()=>v(null),botStates:g,actionLogs:S,lookHoldActive:R,onBotAction:z}),dt.jsx(_R,{visible:e!=="overview"&&!m,onMoveChange:U,onLookChange:D})]})}m1.createRoot(document.getElementById("root")).render(dt.jsx(oe.StrictMode,{children:dt.jsx(SR,{})}));
