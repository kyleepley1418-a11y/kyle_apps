var i1=Object.defineProperty;var a1=(o,e,i)=>e in o?i1(o,e,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[e]=i;var Ku=(o,e,i)=>a1(o,typeof e!="symbol"?e+"":e,i);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var ld={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_;function s1(){if(h_)return ul;h_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return ul.Fragment=e,ul.jsx=i,ul.jsxs=i,ul}var d_;function r1(){return d_||(d_=1,ld.exports=s1()),ld.exports}var St=r1(),ud={exports:{}},re={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var p_;function o1(){if(p_)return re;p_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function b(A){return A===null||typeof A!="object"?null:(A=S&&A[S]||A["@@iterator"],typeof A=="function"?A:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function U(A,k,ft){this.props=A,this.context=k,this.refs=x,this.updater=ft||D}U.prototype.isReactComponent={},U.prototype.setState=function(A,k){if(typeof A!="object"&&typeof A!="function"&&A!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,A,k,"setState")},U.prototype.forceUpdate=function(A){this.updater.enqueueForceUpdate(this,A,"forceUpdate")};function L(){}L.prototype=U.prototype;function w(A,k,ft){this.props=A,this.context=k,this.refs=x,this.updater=ft||D}var I=w.prototype=new L;I.constructor=w,M(I,U.prototype),I.isPureReactComponent=!0;var z=Array.isArray;function P(){}var B={H:null,A:null,T:null,S:null},C=Object.prototype.hasOwnProperty;function T(A,k,ft){var lt=ft.ref;return{$$typeof:o,type:A,key:k,ref:lt!==void 0?lt:null,props:ft}}function H(A,k){return T(A.type,k,A.props)}function it(A){return typeof A=="object"&&A!==null&&A.$$typeof===o}function tt(A){var k={"=":"=0",":":"=2"};return"$"+A.replace(/[=:]/g,function(ft){return k[ft]})}var ct=/\/+/g;function ut(A,k){return typeof A=="object"&&A!==null&&A.key!=null?tt(""+A.key):k.toString(36)}function q(A){switch(A.status){case"fulfilled":return A.value;case"rejected":throw A.reason;default:switch(typeof A.status=="string"?A.then(P,P):(A.status="pending",A.then(function(k){A.status==="pending"&&(A.status="fulfilled",A.value=k)},function(k){A.status==="pending"&&(A.status="rejected",A.reason=k)})),A.status){case"fulfilled":return A.value;case"rejected":throw A.reason}}throw A}function st(A,k,ft,lt,Mt){var Rt=typeof A;(Rt==="undefined"||Rt==="boolean")&&(A=null);var zt=!1;if(A===null)zt=!0;else switch(Rt){case"bigint":case"string":case"number":zt=!0;break;case"object":switch(A.$$typeof){case o:case e:zt=!0;break;case v:return zt=A._init,st(zt(A._payload),k,ft,lt,Mt)}}if(zt)return Mt=Mt(A),zt=lt===""?"."+ut(A,0):lt,z(Mt)?(ft="",zt!=null&&(ft=zt.replace(ct,"$&/")+"/"),st(Mt,k,ft,"",function(we){return we})):Mt!=null&&(it(Mt)&&(Mt=H(Mt,ft+(Mt.key==null||A&&A.key===Mt.key?"":(""+Mt.key).replace(ct,"$&/")+"/")+zt)),k.push(Mt)),1;zt=0;var At=lt===""?".":lt+":";if(z(A))for(var wt=0;wt<A.length;wt++)lt=A[wt],Rt=At+ut(lt,wt),zt+=st(lt,k,ft,Rt,Mt);else if(wt=b(A),typeof wt=="function")for(A=wt.call(A),wt=0;!(lt=A.next()).done;)lt=lt.value,Rt=At+ut(lt,wt++),zt+=st(lt,k,ft,Rt,Mt);else if(Rt==="object"){if(typeof A.then=="function")return st(q(A),k,ft,lt,Mt);throw k=String(A),Error("Objects are not valid as a React child (found: "+(k==="[object Object]"?"object with keys {"+Object.keys(A).join(", ")+"}":k)+"). If you meant to render a collection of children, use an array instead.")}return zt}function Q(A,k,ft){if(A==null)return A;var lt=[],Mt=0;return st(A,lt,"","",function(Rt){return k.call(ft,Rt,Mt++)}),lt}function vt(A){if(A._status===-1){var k=A._result,ft=k();ft.then(function(lt){(A._status===0||A._status===-1)&&(A._status=1,A._result=lt,ft.status===void 0&&(ft.status="fulfilled",ft.value=lt))},function(lt){(A._status===0||A._status===-1)&&(A._status=2,A._result=lt,ft.status===void 0&&(ft.status="rejected",ft.reason=lt))}),A._status===-1&&(A._status=0,A._result=ft)}if(A._status===1)return A._result.default;throw A._result}var xt=typeof reportError=="function"?reportError:function(A){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var k=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof A=="object"&&A!==null&&typeof A.message=="string"?String(A.message):String(A),error:A});if(!window.dispatchEvent(k))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",A);return}console.error(A)};function kt(A){var k=B.T,ft={};ft.types=k!==null?k.types:null,B.T=ft;try{var lt=A(),Mt=B.S;Mt!==null&&Mt(ft,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(P,xt)}catch(Rt){xt(Rt)}finally{k!==null&&ft.types!==null&&(k.types=ft.types),B.T=k}}function te(A){var k=B.T;if(k!==null){var ft=k.types;ft===null?k.types=[A]:ft.indexOf(A)===-1&&ft.push(A)}else kt(te.bind(null,A))}var le={map:Q,forEach:function(A,k,ft){Q(A,function(){k.apply(this,arguments)},ft)},count:function(A){var k=0;return Q(A,function(){k++}),k},toArray:function(A){return Q(A,function(k){return k})||[]},only:function(A){if(!it(A))throw Error("React.Children.only expected to receive a single React element child.");return A}};return re.Activity=g,re.Children=le,re.Component=U,re.Fragment=i,re.Profiler=l,re.PureComponent=w,re.StrictMode=s,re.Suspense=p,re.ViewTransition=y,re.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=B,re.__COMPILER_RUNTIME={__proto__:null,c:function(A){return B.H.useMemoCache(A)}},re.addTransitionType=te,re.cache=function(A){return function(){return A.apply(null,arguments)}},re.cacheSignal=function(){return null},re.cloneElement=function(A,k,ft){if(A==null)throw Error("The argument must be a React element, but you passed "+A+".");var lt=M({},A.props),Mt=A.key;if(k!=null)for(Rt in k.key!==void 0&&(Mt=""+k.key),k)!C.call(k,Rt)||Rt==="key"||Rt==="__self"||Rt==="__source"||Rt==="ref"&&k.ref===void 0||(lt[Rt]=k[Rt]);var Rt=arguments.length-2;if(Rt===1)lt.children=ft;else if(1<Rt){for(var zt=Array(Rt),At=0;At<Rt;At++)zt[At]=arguments[At+2];lt.children=zt}return T(A.type,Mt,lt)},re.createContext=function(A){return A={$$typeof:h,_currentValue:A,_currentValue2:A,_threadCount:0,Provider:null,Consumer:null},A.Provider=A,A.Consumer={$$typeof:c,_context:A},A},re.createElement=function(A,k,ft){var lt,Mt={},Rt=null;if(k!=null)for(lt in k.key!==void 0&&(Rt=""+k.key),k)C.call(k,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Mt[lt]=k[lt]);var zt=arguments.length-2;if(zt===1)Mt.children=ft;else if(1<zt){for(var At=Array(zt),wt=0;wt<zt;wt++)At[wt]=arguments[wt+2];Mt.children=At}if(A&&A.defaultProps)for(lt in zt=A.defaultProps,zt)Mt[lt]===void 0&&(Mt[lt]=zt[lt]);return T(A,Rt,Mt)},re.createRef=function(){return{current:null}},re.forwardRef=function(A){return{$$typeof:d,render:A}},re.isValidElement=it,re.lazy=function(A){return{$$typeof:v,_payload:{_status:-1,_result:A},_init:vt}},re.memo=function(A,k){return{$$typeof:m,type:A,compare:k===void 0?null:k}},re.startTransition=kt,re.unstable_useCacheRefresh=function(){return B.H.useCacheRefresh()},re.use=function(A){return B.H.use(A)},re.useActionState=function(A,k,ft){return B.H.useActionState(A,k,ft)},re.useCallback=function(A,k){return B.H.useCallback(A,k)},re.useContext=function(A){return B.H.useContext(A)},re.useDebugValue=function(){},re.useDeferredValue=function(A,k){return B.H.useDeferredValue(A,k)},re.useEffect=function(A,k){return B.H.useEffect(A,k)},re.useEffectEvent=function(A){return B.H.useEffectEvent(A)},re.useId=function(){return B.H.useId()},re.useImperativeHandle=function(A,k,ft){return B.H.useImperativeHandle(A,k,ft)},re.useInsertionEffect=function(A,k){return B.H.useInsertionEffect(A,k)},re.useLayoutEffect=function(A,k){return B.H.useLayoutEffect(A,k)},re.useMemo=function(A,k){return B.H.useMemo(A,k)},re.useOptimistic=function(A,k){return B.H.useOptimistic(A,k)},re.useReducer=function(A,k,ft){return B.H.useReducer(A,k,ft)},re.useRef=function(A){return B.H.useRef(A)},re.useState=function(A){return B.H.useState(A)},re.useSyncExternalStore=function(A,k,ft){return B.H.useSyncExternalStore(A,k,ft)},re.useTransition=function(){return B.H.useTransition()},re.version="19.3.1",re}var m_;function Fp(){return m_||(m_=1,ud.exports=o1()),ud.exports}var ge=Fp(),cd={exports:{}},cl={},fd={exports:{}},hd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g_;function l1(){return g_||(g_=1,(function(o){function e(q,st){var Q=q.length;q.push(st);t:for(;0<Q;){var vt=Q-1>>>1,xt=q[vt];if(0<l(xt,st))q[vt]=st,q[Q]=xt,Q=vt;else break t}}function i(q){return q.length===0?null:q[0]}function s(q){if(q.length===0)return null;var st=q[0],Q=q.pop();if(Q!==st){q[0]=Q;t:for(var vt=0,xt=q.length,kt=xt>>>1;vt<kt;){var te=2*(vt+1)-1,le=q[te],A=te+1,k=q[A];if(0>l(le,Q))A<xt&&0>l(k,le)?(q[vt]=k,q[A]=Q,vt=A):(q[vt]=le,q[te]=Q,vt=te);else if(A<xt&&0>l(k,Q))q[vt]=k,q[A]=Q,vt=A;else break t}}return st}function l(q,st){var Q=q.sortIndex-st.sortIndex;return Q!==0?Q:q.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,y=3,S=!1,b=!1,D=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;function w(q){for(var st=i(m);st!==null;){if(st.callback===null)s(m);else if(st.startTime<=q)s(m),st.sortIndex=st.expirationTime,e(p,st);else break;st=i(m)}}function I(q){if(D=!1,w(q),!b)if(i(p)!==null)b=!0,z||(z=!0,it());else{var st=i(m);st!==null&&ut(I,st.startTime-q)}}var z=!1,P=-1,B=5,C=-1;function T(){return M?!0:!(o.unstable_now()-C<B)}function H(){if(M=!1,z){var q=o.unstable_now();C=q;var st=!0;try{t:{b=!1,D&&(D=!1,U(P),P=-1),S=!0;var Q=y;try{e:{for(w(q),g=i(p);g!==null&&!(g.expirationTime>q&&T());){var vt=g.callback;if(typeof vt=="function"){g.callback=null,y=g.priorityLevel;var xt=vt(g.expirationTime<=q);if(q=o.unstable_now(),typeof xt=="function"){g.callback=xt,w(q),st=!0;break e}g===i(p)&&s(p),w(q)}else s(p);g=i(p)}if(g!==null)st=!0;else{var kt=i(m);kt!==null&&ut(I,kt.startTime-q),st=!1}}break t}finally{g=null,y=Q,S=!1}st=void 0}}finally{st?it():z=!1}}}var it;if(typeof L=="function")it=function(){L(H)};else if(typeof MessageChannel<"u"){var tt=new MessageChannel,ct=tt.port2;tt.port1.onmessage=H,it=function(){ct.postMessage(null)}}else it=function(){x(H,0)};function ut(q,st){P=x(function(){q(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(q){q.callback=null},o.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<q?Math.floor(1e3/q):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(q){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var Q=y;y=st;try{return q()}finally{y=Q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(q,st){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var Q=y;y=q;try{return st()}finally{y=Q}},o.unstable_scheduleCallback=function(q,st,Q){var vt=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?vt+Q:vt):Q=vt,q){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=Q+xt,q={id:v++,callback:st,priorityLevel:q,startTime:Q,expirationTime:xt,sortIndex:-1},Q>vt?(q.sortIndex=Q,e(m,q),i(p)===null&&q===i(m)&&(D?(U(P),P=-1):D=!0,ut(I,Q-vt))):(q.sortIndex=xt,e(p,q),b||S||(b=!0,z||(z=!0,it()))),q},o.unstable_shouldYield=T,o.unstable_wrapCallback=function(q){var st=y;return function(){var Q=y;y=st;try{return q.apply(this,arguments)}finally{y=Q}}}})(hd)),hd}var v_;function u1(){return v_||(v_=1,fd.exports=l1()),fd.exports}var dd={exports:{}},On={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function c1(){if(__)return On;__=1;var o=Fp();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)g+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:g,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return On.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,On.browser=function(v){return{$$typeof:c,_reason:v}},On.createPortal=function(v,g){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(v,g,null,y)},On.flushSync=function(v){var g=p.T,y=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=y,s.d.f()}},On.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},On.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},On.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,D=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;y==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:b,fetchPriority:D}):y==="script"&&s.d.X(v,{crossOrigin:S,integrity:b,fetchPriority:D,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},On.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var y=m(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},On.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin);s.d.L(v,y,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},On.preloadModule=function(v,g){if(typeof v=="string")if(g){var y=m(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},On.requestFormReset=function(v){s.d.r(v)},On.unstable_batchedUpdates=function(v,g){return v(g)},On.useFormState=function(v,g,y){return p.H.useFormState(v,g,y)},On.useFormStatus=function(){return p.H.useHostTransitionStatus()},On.version="19.3.1",On}var y_;function f1(){if(y_)return dd.exports;y_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),dd.exports=c1(),dd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function h1(){if(x_)return cl;x_=1;var o=u1(),e=Fp(),i=f1();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(s(188));return n!==t?null:t}for(var a=t,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var _=!1,E=u.child;E;){if(E===a){_=!0,a=u,r=f;break}if(E===r){_=!0,r=u,a=f;break}E=E.sibling}if(!_){for(E=f.child;E;){if(E===a){_=!0,a=f,r=u;break}if(E===r){_=!0,r=f,a=u;break}E=E.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,r,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,r,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,r,u,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function b(t){var n=[null,null],a=y(t);return a===null||D(n,t,a.child,{foundSelf:!1}),n}function D(t,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(t,n,a.child,r))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,U=null;function L(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function w(t,n,a){return t===a?(U=t,!1):t===n?(U!==null&&(x=t),!0):!1}function I(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function z(t,n,a){for(var r=0,u=t;u;u=a(u))r++;u=0;for(var f=n;f;f=a(f))u++;for(;0<r-u;)t=a(t),r--;for(;0<u-r;)n=a(n),u--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,B=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),T=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),it=Symbol.for("react.strict_mode"),tt=Symbol.for("react.profiler"),ct=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),q=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),vt=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),kt=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),le=Symbol.for("react.memo_cache_sentinel"),A=Symbol.for("react.view_transition"),k=Symbol.for("react.recoverable"),ft=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=ft&&t[ft]||t["@@iterator"],typeof t=="function"?t:null)}var Mt=Symbol.for("react.client.reference");function Rt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Mt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case H:return"Fragment";case tt:return"Profiler";case it:return"StrictMode";case st:return"Suspense";case Q:return"SuspenseList";case kt:return"Activity";case A:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case T:return"Portal";case ut:return t.displayName||"Context";case ct:return(t._context.displayName||"Context")+".Consumer";case q:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case vt:return n=t.displayName||null,n!==null?n:Rt(t.type)||"Memo";case xt:n=t._payload,t=t._init;try{return Rt(t(n))}catch{}}return null}var zt=Array.isArray,At=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,wt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},V=[],an=-1;function Ot(t){return{current:t}}function Kt(t){0>an||(t.current=V[an],V[an]=null,an--)}function Et(t,n){an++,V[an]=t.current,t.current=n}var Gt=Ot(null),Nt=Ot(null),O=Ot(null),R=Ot(null);function nt(t,n){switch(Et(O,n),Et(Nt,t),Et(Gt,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Sv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Sv(n),t=Mv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(Gt),Et(Gt,t)}function gt(){Kt(Gt),Kt(Nt),Kt(O)}function yt(t){var n=t.memoizedState;n!==null&&(zr._currentValue=n.memoizedState,Et(R,t)),n=Gt.current;var a=Mv(n,t.type);n!==a&&(Et(Nt,t),Et(Gt,a))}function mt(t){Nt.current===t&&(Kt(Gt),Kt(Nt)),R.current===t&&(Kt(R),zr._currentValue=we)}var Zt,Pt;function It(t){if(Zt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Zt=n&&n[1]||"",Pt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Zt+t+Pt}var pe=!1;function bt(t,n){if(!t||pe)return"";pe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var pt=function(){throw Error()};if(Object.defineProperty(pt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(pt,[])}catch(Ut){var W=Ut}Reflect.construct(t,[],pt)}else{try{pt.call()}catch(Ut){W=Ut}pt=!1;try{var et=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),pt=!0,new t}finally{pt&&(et!==void 0?Object.defineProperty(t.prototype,"props",et):delete t.prototype.props)}}}else{try{throw Error()}catch(Ut){W=Ut}(pt=t())&&typeof pt.catch=="function"&&pt.catch(function(){})}}catch(Ut){if(Ut&&W&&typeof Ut.stack=="string")return[Ut.stack,W.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],E=f[1];if(_&&E){var F=_.split(`
`),Z=E.split(`
`);for(u=r=0;r<F.length&&!F[r].includes("DetermineComponentFrameRoot");)r++;for(;u<Z.length&&!Z[u].includes("DetermineComponentFrameRoot");)u++;if(r===F.length||u===Z.length)for(r=F.length-1,u=Z.length-1;1<=r&&0<=u&&F[r]!==Z[u];)u--;for(;1<=r&&0<=u;r--,u--)if(F[r]!==Z[u]){if(r!==1||u!==1)do if(r--,u--,0>u||F[r]!==Z[u]){var at=`
`+F[r].replace(" at new "," at ");return t.displayName&&at.includes("<anonymous>")&&(at=at.replace("<anonymous>",t.displayName)),at}while(1<=r&&0<=u);break}}}finally{pe=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?It(a):""}function Xt(t,n){switch(t.tag){case 26:case 27:case 5:return It(t.type);case 16:return It("Lazy");case 13:return t.child!==n&&n!==null?It("Suspense Fallback"):It("Suspense");case 19:return It("SuspenseList");case 0:case 15:return bt(t.type,!1);case 11:return bt(t.type.render,!1);case 1:return bt(t.type,!0);case 31:return It("Activity");case 30:return It("ViewTransition");default:return""}}function ee(t){try{var n="",a=null;do n+=Xt(t,a),a=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Jt=Object.prototype.hasOwnProperty,Yt=o.unstable_scheduleCallback,_e=o.unstable_cancelCallback,ue=o.unstable_shouldYield,Fe=o.unstable_requestPaint,Y=o.unstable_now,Ft=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,_t=o.unstable_UserBlockingPriority,Ht=o.unstable_NormalPriority,Vt=o.unstable_LowPriority,oe=o.unstable_IdlePriority,Je=o.log,xn=o.unstable_setDisableYieldValue,Ae=null,Ze=null;function Sn(t){if(typeof Je=="function"&&xn(t),Ze&&typeof Ze.setStrictMode=="function")try{Ze.setStrictMode(Ae,t)}catch{}}var zn=Math.clz32?Math.clz32:_o,Rl=Math.log,$i=Math.LN2;function _o(t){return t>>>=0,t===0?32:31-(Rl(t)/$i|0)|0}var ms=256,gs=262144,ta=4194304;function zi(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ea(t,n,a){var r=t.pendingLanes;if(r===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~f,r!==0?u=zi(r):(_&=E,_!==0?u=zi(_):a||(a=E&~t,a!==0&&(u=zi(a))))):(E=r&~f,E!==0?u=zi(E):_!==0?u=zi(_):a||(a=r&~t,a!==0&&(u=zi(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function wa(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function yo(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var r=31-zn(a),u=1<<r;n|=t[r],a&=~u}return n}function Pc(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wl(){var t=ta;return ta<<=1,(ta&62914560)===0&&(ta=4194304),t}function xo(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function vs(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function zc(t,n,a,r,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var E=t.entanglements,F=t.expirationTimes,Z=t.hiddenUpdates;for(a=_&~a;0<a;){var at=31-zn(a),pt=1<<at;E[at]=0,F[at]=-1;var W=Z[at];if(W!==null)for(Z[at]=null,at=0;at<W.length;at++){var et=W[at];et!==null&&(et.lane&=-536870913)}a&=~pt}r!==0&&Cl(t,r,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Cl(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-zn(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|a&261930}function N(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var r=31-zn(a),u=1<<r;u&n|t[r]&n&&(t[r]|=n),a&=~u}}function K(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ot(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function J(){var t=wt.p;return t!==0?t:(t=window.event,t===void 0?32:s_(t.type))}function Tt(t,n){var a=wt.p;try{return wt.p=t,n()}finally{wt.p=a}}var Dt=Math.random().toString(36).slice(2),Ct="__reactFiber$"+Dt,Lt="__reactProps$"+Dt,ie="__reactContainer$"+Dt,se="__reactEvents$"+Dt,ne="__reactListeners$"+Dt,Re="__reactHandles$"+Dt,De="__reactResources$"+Dt,Ye="__reactMarker$"+Dt,ke="__reactLoad$"+Dt;function xe(t){delete t[Ct],delete t[Lt],delete t[ne],delete t[Re]}function Qt(t){var n;if(n=t[Ct])return n;for(var a=t.parentNode;a;){if(n=a[ie]||a[Ct]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Fv(t);t!==null;){if(a=t[Ct])return a;t=Fv(t)}return n}t=a,a=t.parentNode}return null}function $e(t){if(t=t[Ct]||t[ie]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Ee(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function Mn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ke(t){t[Ye]=!0}function In(t){t[ke]=void 0}var Ca=new Set,Xe={};function un(t,n){mn(t,n),mn(t+"Capture",n)}function mn(t,n){for(Xe[t]=n,t=0;t<n.length;t++)Ca.add(n[t])}var Rn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wn={},$s={};function na(t){return Jt.call($s,t)?!0:Jt.call(wn,t)?!1:Rn.test(t)?$s[t]=!0:(wn[t]=!0,!1)}var Ue=!1;function om(){var t=Ue;return Ue=!1,t}function Dl(t,n,a){if(na(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function Nl(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function ia(t,n,a,r){if(r===null)t.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,r)}}function ni(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function lm(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ex(t,n,a){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ic(t){if(!t._valueTracker){var n=lm(t)?"checked":"value";t._valueTracker=Ex(t,n,""+t[n])}}function um(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return t&&(r=lm(t)?t.checked?"true":"false":t.value),t=r,t!==a?(n.setValue(t),!0):!1}var Tx=/[\n"\\]/g;function di(t){return t.replace(Tx,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Bc(t,n,a,r,u,f,_,E){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+ni(n)):t.value!==""+ni(n)&&(t.value=""+ni(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Fc(t,ni(t.value)):Fc(t,ni(n)):a!=null?Fc(t,ni(a)):r!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+ni(E):t.removeAttribute("name")}function cm(t,n,a,r,u,f,_,E){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Ic(t);return}a=a!=null?""+ni(a):"",n=n!=null?""+ni(n):a,E||n===t.value||(t.value=n),t.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Ic(t)}function Fc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function tr(t,n,a,r){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&r&&(t[a].defaultSelected=!0)}else{for(a=""+ni(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,r&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function fm(t,n,a){if(n!=null&&(n=""+ni(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+ni(a):""}function hm(t,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(zt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=ni(n),t.defaultValue=a,r=t.textContent,r===a&&r!==""&&r!==null&&(t.value=r),Ic(t)}function er(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var bx=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function dm(t,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,a):typeof a!="number"||a===0||bx.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function pm(t,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ue=!0);for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&(dm(t,u,r),Ue=!0)}else for(var f in n)n.hasOwnProperty(f)&&dm(t,f,n[f])}function Hc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ax=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Rx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ul(t){return Rx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ii(){}var Gc=null;function Vc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var nr=null,ir=null;function mm(t){var n=$e(t);if(n&&(t=n.stateNode)){var a=t[Lt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Bc(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+di(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==t&&r.form===t.form){var u=r[Lt]||null;if(!u)throw Error(s(90));Bc(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===t.form&&um(r)}break t;case"textarea":fm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&tr(t,!!a.multiple,n,!1)}}}var kc=!1;function gm(t,n,a){if(kc)return t(n,a);kc=!0;try{var r=t(n);return r}finally{if(kc=!1,(nr!==null||ir!==null)&&(Uu(),nr&&(n=nr,t=ir,ir=nr=null,mm(n),t)))for(n=0;n<t.length;n++)mm(t[n])}}function So(t,n){var a=t.stateNode;if(a===null)return null;var r=a[Lt]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var aa=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Xc=!1;if(aa)try{var Mo={};Object.defineProperty(Mo,"passive",{get:function(){Xc=!0}}),window.addEventListener("test",Mo,Mo),window.removeEventListener("test",Mo,Mo)}catch{Xc=!1}var Da=null,qc=null,Ll=null;function vm(){if(Ll)return Ll;var t,n=qc,a=n.length,r,u="value"in Da?Da.value:Da.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(r=1;r<=_&&n[a-r]===u[f-r];r++);return Ll=u.slice(t,1<r?1-r:void 0)}function Ol(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Pl(){return!0}function _m(){return!1}function Gn(t){function n(a,r,u,f,_){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(a=t[E],this[E]=a?a(f):f[E]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Pl:_m,this.isPropagationStopped=_m,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Pl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Pl)},persist:function(){},isPersistent:Pl}),n}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},zl=Gn(Na),Eo=P({},Na,{view:0,detail:0}),wx=Gn(Eo),Yc,Wc,To,Il=P({},Eo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Zc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==To&&(To&&t.type==="mousemove"?(Yc=t.screenX-To.screenX,Wc=t.screenY-To.screenY):Wc=Yc=0,To=t),Yc)},movementY:function(t){return"movementY"in t?t.movementY:Wc}}),ym=Gn(Il),Cx=P({},Il,{dataTransfer:0}),Dx=Gn(Cx),Nx=P({},Eo,{relatedTarget:0}),jc=Gn(Nx),Ux=P({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),Lx=Gn(Ux),Ox=P({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Px=Gn(Ox),zx=P({},Na,{data:0}),xm=Gn(zx),Ix={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Bx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fx={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Hx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Fx[t])?!!n[t]:!1}function Zc(){return Hx}var Gx=P({},Eo,{key:function(t){if(t.key){var n=Ix[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=Ol(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Bx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Zc,charCode:function(t){return t.type==="keypress"?Ol(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ol(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Vx=Gn(Gx),kx=P({},Il,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Sm=Gn(kx),Xx=P({},Na,{submitter:0}),qx=Gn(Xx),Yx=P({},Eo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Zc}),Wx=Gn(Yx),jx=P({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zx=Gn(jx),Kx=P({},Il,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Qx=Gn(Kx),Jx=P({},Na,{newState:0,oldState:0,source:0}),$x=Gn(Jx),tS=[9,13,27,32],Kc=aa&&"CompositionEvent"in window,bo=null;aa&&"documentMode"in document&&(bo=document.documentMode);var eS=aa&&"TextEvent"in window&&!bo,Mm=aa&&(!Kc||bo&&8<bo&&11>=bo),Em=" ",Tm=!1;function bm(t,n){switch(t){case"keyup":return tS.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Am(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ar=!1;function nS(t,n){switch(t){case"compositionend":return Am(n);case"keypress":return n.which!==32?null:(Tm=!0,Em);case"textInput":return t=n.data,t===Em&&Tm?null:t;default:return null}}function iS(t,n){if(ar)return t==="compositionend"||!Kc&&bm(t,n)?(t=vm(),Ll=qc=Da=null,ar=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Mm&&n.locale!=="ko"?null:n.data;default:return null}}var aS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Rm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!aS[t.type]:n==="textarea"}function wm(t,n,a,r){nr?ir?ir.push(r):ir=[r]:nr=r,n=Bu(n,"onChange"),0<n.length&&(a=new zl("onChange","change",null,a,r),t.push({event:a,listeners:n}))}var Ao=null,Ro=null;function sS(t){mv(t,0)}function Bl(t){var n=Ee(t);if(um(n))return t}function Cm(t,n){if(t==="change")return n}var Dm=!1;if(aa){var Qc;if(aa){var Jc="oninput"in document;if(!Jc){var Nm=document.createElement("div");Nm.setAttribute("oninput","return;"),Jc=typeof Nm.oninput=="function"}Qc=Jc}else Qc=!1;Dm=Qc&&(!document.documentMode||9<document.documentMode)}function Um(){Ao&&(Ao.detachEvent("onpropertychange",Lm),Ro=Ao=null)}function Lm(t){if(t.propertyName==="value"&&Bl(Ro)){var n=[];wm(n,Ro,t,Vc(t)),gm(sS,n)}}function rS(t,n,a){t==="focusin"?(Um(),Ao=n,Ro=a,Ao.attachEvent("onpropertychange",Lm)):t==="focusout"&&Um()}function oS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Bl(Ro)}function lS(t,n){if(t==="click")return Bl(n)}function uS(t,n){if(t==="input"||t==="change")return Bl(n)}function cS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ii=typeof Object.is=="function"?Object.is:cS;function wo(t,n){if(ii(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!Jt.call(n,u)||!ii(t[u],n[u]))return!1}return!0}function $c(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,n){var a=Om(t);t=0;for(var r;a;){if(a.nodeType===3){if(r=t+a.textContent.length,t<=n&&r>=n)return{node:a,offset:n-t};t=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=Om(a)}}function zm(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?zm(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Im(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=$c(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=$c(t.document)}return n}function tf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var fS=aa&&"documentMode"in document&&11>=document.documentMode,sr=null,ef=null,Co=null,nf=!1;function Bm(t,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;nf||sr==null||sr!==$c(r)||(r=sr,"selectionStart"in r&&tf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Co&&wo(Co,r)||(Co=r,r=Bu(ef,"onSelect"),0<r.length&&(n=new zl("onSelect","select",null,n,a),t.push({event:n,listeners:r}),n.target=sr)))}function _s(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var rr={animationend:_s("Animation","AnimationEnd"),animationiteration:_s("Animation","AnimationIteration"),animationstart:_s("Animation","AnimationStart"),transitionrun:_s("Transition","TransitionRun"),transitionstart:_s("Transition","TransitionStart"),transitioncancel:_s("Transition","TransitionCancel"),transitionend:_s("Transition","TransitionEnd")},af={},Fm={};aa&&(Fm=document.createElement("div").style,"AnimationEvent"in window||(delete rr.animationend.animation,delete rr.animationiteration.animation,delete rr.animationstart.animation),"TransitionEvent"in window||delete rr.transitionend.transition);function ys(t){if(af[t])return af[t];if(!rr[t])return t;var n=rr[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Fm)return af[t]=n[a];return t}var Hm=ys("animationend"),Gm=ys("animationiteration"),Vm=ys("animationstart"),hS=ys("transitionrun"),dS=ys("transitionstart"),pS=ys("transitioncancel"),km=ys("transitionend"),Xm=new Map,sf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");sf.push("scrollEnd");function Ti(t,n){Xm.set(t,n),un(n,[t])}var mS=0;function sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=wi.identifierPrefix;var a=mS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function qm(t){if(t==null||typeof t=="string")return t;var n=null,a=Ar;if(a!==null)for(var r=0;r<a.length;r++){var u=t[a[r]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function ra(t,n){return t=qm(t),n=qm(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Fl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],or=0,rf=0;function Hl(){for(var t=or,n=rf=or=0;n<t;){var a=pi[n];pi[n++]=null;var r=pi[n];pi[n++]=null;var u=pi[n];pi[n++]=null;var f=pi[n];if(pi[n++]=null,r!==null&&u!==null){var _=r.pending;_===null?u.next=u:(u.next=_.next,_.next=u),r.pending=u}f!==0&&Ym(a,u,f)}}function Gl(t,n,a,r){pi[or++]=t,pi[or++]=n,pi[or++]=a,pi[or++]=r,rf|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function of(t,n,a,r){return Gl(t,n,a,r),Vl(t)}function xs(t,n){return Gl(t,null,null,n),Vl(t)}function Ym(t,n,a){t.lanes|=a;var r=t.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-zn(a),t=f.hiddenUpdates,r=t[u],r===null?t[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function Vl(t){if(50<Qo)throw Qo=0,Nu=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var lr={};function gS(t,n,a,r){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(t,n,a,r){return new gS(t,n,a,r)}function lf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,n){var a=t.alternate;return a===null?(a=jn(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Wm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function kl(t,n,a,r,u,f){var _=0;if(r=t,typeof r=="function")lf(r)&&(_=1);else if(typeof r=="string")_=XM(t,a,Gt.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case kt:return t=jn(31,a,n,u),t.elementType=kt,t.lanes=f,t;case H:return Ss(a.children,u,f,n);case it:_=8,u|=24;break;case tt:return t=jn(12,a,n,u|2),t.elementType=tt,t.lanes=f,t;case st:return t=jn(13,a,n,u),t.elementType=st,t.lanes=f,t;case Q:return t=jn(19,a,n,u),t.elementType=Q,t.lanes=f,t;case te:case A:return t=u|32,t=jn(30,a,n,t),t.elementType=A,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case ut:_=10;break t;case ct:_=9;break t;case q:_=11;break t;case vt:_=14;break t;case xt:_=16,r=null;break t}_=29,a=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=jn(_,a,n,u),n.elementType=t,n.type=r,n.lanes=f,n}function Ss(t,n,a,r){return t=jn(7,t,r,n),t.lanes=a,t}function uf(t,n,a){return t=jn(6,t,null,n),t.lanes=a,t}function jm(t){var n=jn(18,null,null,0);return n.stateNode=t,n}function cf(t,n,a){return n=jn(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Zm=new WeakMap;function mi(t,n){if(typeof t=="object"&&t!==null){var a=Zm.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ee(n)},Zm.set(t,n),n)}return{value:t,source:n,stack:ee(n)}}var ur=[],cr=0,Xl=null,Do=0,gi=[],vi=0,Ua=null,Bi=1,Fi="";function la(t,n){ur[cr++]=Do,ur[cr++]=Xl,Xl=t,Do=n}function Km(t,n,a){gi[vi++]=Bi,gi[vi++]=Fi,gi[vi++]=Ua,Ua=t;var r=Bi;t=Fi;var u=32-zn(r)-1;r&=~(1<<u),a+=1;var f=32-zn(n)+u;if(30<f){var _=u-u%5;f=(r&(1<<_)-1).toString(32),r>>=_,u-=_,Bi=1<<32-zn(n)+u|a<<u|r,Fi=f+t}else Bi=1<<f|a<<u|r,Fi=t}function ql(t){t.return!==null&&(la(t,1),Km(t,1,0))}function ff(t){for(;t===Xl;)Xl=ur[--cr],ur[cr]=null,Do=ur[--cr],ur[cr]=null;for(;t===Ua;)Ua=gi[--vi],gi[vi]=null,Fi=gi[--vi],gi[vi]=null,Bi=gi[--vi],gi[vi]=null}function Qm(t,n){gi[vi++]=Bi,gi[vi++]=Fi,gi[vi++]=Ua,Bi=n.id,Fi=n.overflow,Ua=t}var En=null,We=null,me=!1,La=null,_i=!1,hf=Error(s(519));function Oa(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw No(mi(n,t)),hf}function Jm(t){var n=t.stateNode,a=t.type,r=t.memoizedProps;switch(n[Ct]=t,n[Lt]=r,a){case"dialog":Me("cancel",n),Me("close",n);break;case"iframe":case"object":case"embed":Me("load",n);break;case"video":case"audio":for(a=0;a<$o.length;a++)Me($o[a],n);break;case"source":Me("error",n);break;case"img":case"image":case"link":Me("error",n),Me("load",n);break;case"details":Me("toggle",n);break;case"input":Me("invalid",n),cm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":Me("invalid",n);break;case"textarea":Me("invalid",n),hm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||yv(n.textContent,a)?(r.popover!=null&&(Me("beforetoggle",n),Me("toggle",n)),r.onScroll!=null&&Me("scroll",n),r.onScrollEnd!=null&&Me("scrollend",n),r.onClick!=null&&(n.onclick=Ii),n=!0):n=!1,n||Oa(t,!0)}function Yl(t){for(En=t.return;En;)switch(En.tag){case 5:case 31:case 13:_i=!1;return;case 27:case 3:_i=!0;return;default:En=En.return}}function fr(t){if(t!==En)return!1;if(!me)return Yl(t),me=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Vh(t.type,t.memoizedProps)),a=!a),a&&We&&Oa(t),Yl(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=Bv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));We=Bv(t)}else n===27?(n=We,Ka(t.type)?(t=Qh,Qh=null,We=t):We=n):We=En?xi(t.stateNode.nextSibling):null;return!0}function Ms(){We=En=null,me=!1}function df(){var t=La;return t!==null&&(Qn===null?Qn=t:Qn.push.apply(Qn,t),La=null),t}function No(t){La===null?La=[t]:La.push(t)}var pf=Ot(null),Es=null,ua=null;function Pa(t,n,a){Et(pf,n._currentValue),n._currentValue=a}function ca(t){t._currentValue=pf.current,Kt(pf)}function Wl(t,n,a){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===a)break;t=t.return}}function mf(t,n,a,r){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var E=f;f=u;for(var F=0;F<n.length;F++)if(E.context===n[F]){f.lanes|=a,E=f.alternate,E!==null&&(E.lanes|=a),Wl(f.return,a,t),r||(_=null);break t}f=E.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),Wl(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),Wl(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Ts(t,n,a,r){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var E=u.type;ii(u.pendingProps.value,_.value)||(t!==null?t.push(E):t=[E])}}else if(u===R.current){if(_=u.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(zr):t=[zr])}u=u.return}return t!==null&&mf(n,t,a,r),n.flags|=262144,t!==null}function jl(t){for(t=t.firstContext;t!==null;){if(!ii(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function bs(t){Es=t,ua=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Cn(t){return $m(Es,t)}function Zl(t,n){return Es===null&&bs(t),$m(t,n)}function $m(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},ua===null){if(t===null)throw Error(s(308));ua=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ua=ua.next=n;return a}var vS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},_S=o.unstable_scheduleCallback,yS=o.unstable_NormalPriority,cn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function gf(){return{controller:new vS,data:new Map,refCount:0}}function Uo(t){t.refCount--,t.refCount===0&&_S(yS,function(){t.controller.abort()})}function t0(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];a.indexOf(r)===-1&&a.push(r)}}}var Lo=null;function xS(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Oo=null,vf=0,As=0,hr=null;function SS(t,n){if(Oo===null){var a=Oo=[];vf=0,As=Lh(),hr={status:"pending",value:void 0,then:function(r){a.push(r)}}}return vf++,n.then(e0,e0),n}function e0(){if(--vf===0&&(Lo=null,Oo!==null)){hr!==null&&(hr.status="fulfilled");var t=Oo;Oo=null,As=0,hr=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function MS(t,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var n0=At.S;At.S=function(t,n){if(jg=Y(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&SS(t,n),Lo!==null)for(var a=Dr;a!==null;)t0(a,Lo),a=a.next;if(a=t.types,a!==null){for(var r=Dr;r!==null;)t0(r,a),r=r.next;if(As!==0){r=Lo,r===null&&(r=Lo=[]);for(var u=0;u<a.length;u++){var f=a[u];r.indexOf(f)===-1&&r.push(f)}}}n0!==null&&n0(t,n)};var Rs=Ot(null);function _f(){var t=Rs.current;return t!==null?t:qe.pooledCache}function Kl(t,n){n===null?Et(Rs,Rs.current):Et(Rs,n.pool)}function i0(){var t=_f();return t===null?null:{parent:cn._currentValue,pool:t}}var dr=Error(s(460)),yf=Error(s(474)),Ql=Error(s(542)),Jl={then:function(){}};function a0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function s0(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Ii,Ii),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,o0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Ii,Ii);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,o0(t),t}throw Cs=n,dr}}function ws(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Cs=a,dr):a}}var Cs=null;function r0(){if(Cs===null)throw Error(s(459));var t=Cs;return Cs=null,t}function o0(t){if(t===dr||t===Ql)throw Error(s(483))}var pr=null,Po=0;function $l(t){var n=Po;return Po+=1,pr===null&&(pr=[]),s0(pr,t,n)}function za(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function tu(t,n){throw n.$$typeof===B?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function l0(t){function n(j,G){if(t){var $=j.deletions;$===null?(j.deletions=[G],j.flags|=16):$.push(G)}}function a(j,G){if(!t)return null;for(;G!==null;)n(j,G),G=G.sibling;return null}function r(j){for(var G=new Map;j!==null;)j.key===null?G.set(j.index,j):G.set(j.key,j),j=j.sibling;return G}function u(j,G){return j=oa(j,G),j.index=0,j.sibling=null,j}function f(j,G,$){return j.index=$,t?($=j.alternate,$!==null?($=$.index,$<G?(j.flags|=2,G):$):(j.flags|=134217730,G)):(j.flags|=1048576,G)}function _(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function E(j,G,$,dt){return G===null||G.tag!==6?(G=uf($,j.mode,dt),G.return=j,G):(G=u(G,$),G.return=j,G)}function F(j,G,$,dt){var qt=$.type;return qt===H?(j=at(j,G,$.props.children,dt,$.key),za(j,$),j):G!==null&&(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&ws(qt)===G.type)?(G=u(G,$.props),za(G,$),G.return=j,G):(G=kl($.type,$.key,$.props,null,j.mode,dt),za(G,$),G.return=j,G)}function Z(j,G,$,dt){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=cf($,j.mode,dt),G.return=j,G):(G=u(G,$.children||[]),G.return=j,G)}function at(j,G,$,dt,qt){return G===null||G.tag!==7?(G=Ss($,j.mode,dt,qt),G.return=j,G):(G=u(G,$),G.return=j,G)}function pt(j,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=uf(""+G,j.mode,$),G.return=j,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case C:return $=kl(G.type,G.key,G.props,null,j.mode,$),za($,G),$.return=j,$;case T:return G=cf(G,j.mode,$),G.return=j,G;case xt:return G=ws(G),pt(j,G,$)}if(zt(G)||lt(G))return G=Ss(G,j.mode,$,null),G.return=j,G;if(typeof G.then=="function")return pt(j,$l(G),$);if(G.$$typeof===ut)return pt(j,Zl(j,G),$);tu(j,G)}return null}function W(j,G,$,dt){var qt=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return qt!==null?null:E(j,G,""+$,dt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case C:return $.key===qt?F(j,G,$,dt):null;case T:return $.key===qt?Z(j,G,$,dt):null;case xt:return $=ws($),W(j,G,$,dt)}if(zt($)||lt($))return qt!==null?null:at(j,G,$,dt,null);if(typeof $.then=="function")return W(j,G,$l($),dt);if($.$$typeof===ut)return W(j,G,Zl(j,$),dt);tu(j,$)}return null}function et(j,G,$,dt,qt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return j=j.get($)||null,E(G,j,""+dt,qt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case C:return j=j.get(dt.key===null?$:dt.key)||null,F(G,j,dt,qt);case T:return j=j.get(dt.key===null?$:dt.key)||null,Z(G,j,dt,qt);case xt:return dt=ws(dt),et(j,G,$,dt,qt)}if(zt(dt)||lt(dt))return j=j.get($)||null,at(G,j,dt,qt,null);if(typeof dt.then=="function")return et(j,G,$,$l(dt),qt);if(dt.$$typeof===ut)return et(j,G,$,Zl(G,dt),qt);tu(G,dt)}return null}function Ut(j,G,$,dt){for(var qt=null,be=null,$t=G,ae=G=0,dn=null;$t!==null&&ae<$.length;ae++){$t.index>ae?(dn=$t,$t=null):dn=$t.sibling;var Ce=W(j,$t,$[ae],dt);if(Ce===null){$t===null&&($t=dn);break}t&&$t&&Ce.alternate===null&&n(j,$t),G=f(Ce,G,ae),be===null?qt=Ce:be.sibling=Ce,be=Ce,$t=dn}if(ae===$.length)return a(j,$t),me&&la(j,ae),qt;if($t===null){for(;ae<$.length;ae++)$t=pt(j,$[ae],dt),$t!==null&&(G=f($t,G,ae),be===null?qt=$t:be.sibling=$t,be=$t);return me&&la(j,ae),qt}for($t=r($t);ae<$.length;ae++)dn=et($t,j,ae,$[ae],dt),dn!==null&&(t&&(Ce=dn.alternate,Ce!==null&&$t.delete(Ce.key===null?ae:Ce.key)),G=f(dn,G,ae),be===null?qt=dn:be.sibling=dn,be=dn);return t&&$t.forEach(function(es){return n(j,es)}),me&&la(j,ae),qt}function jt(j,G,$,dt){if($==null)throw Error(s(151));for(var qt=null,be=null,$t=G,ae=G=0,dn=null,Ce=$.next();$t!==null&&!Ce.done;ae++,Ce=$.next()){$t.index>ae?(dn=$t,$t=null):dn=$t.sibling;var es=W(j,$t,Ce.value,dt);if(es===null){$t===null&&($t=dn);break}t&&$t&&es.alternate===null&&n(j,$t),G=f(es,G,ae),be===null?qt=es:be.sibling=es,be=es,$t=dn}if(Ce.done)return a(j,$t),me&&la(j,ae),qt;if($t===null){for(;!Ce.done;ae++,Ce=$.next())Ce=pt(j,Ce.value,dt),Ce!==null&&(G=f(Ce,G,ae),be===null?qt=Ce:be.sibling=Ce,be=Ce);return me&&la(j,ae),qt}for($t=r($t);!Ce.done;ae++,Ce=$.next())Ce=et($t,j,ae,Ce.value,dt),Ce!==null&&(t&&(dn=Ce.alternate,dn!==null&&$t.delete(dn.key===null?ae:dn.key)),G=f(Ce,G,ae),be===null?qt=Ce:be.sibling=Ce,be=Ce);return t&&$t.forEach(function(n1){return n(j,n1)}),me&&la(j,ae),qt}function fe(j,G,$,dt){if(typeof $=="object"&&$!==null&&$.type===H&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case C:t:{for(var qt=$.key;G!==null;){if(G.key===qt){if(qt=$.type,qt===H){if(G.tag===7){a(j,G.sibling),dt=u(G,$.props.children),za(dt,$),dt.return=j,j=dt;break t}}else if(G.elementType===qt||typeof qt=="object"&&qt!==null&&qt.$$typeof===xt&&ws(qt)===G.type){a(j,G.sibling),dt=u(G,$.props),za(dt,$),dt.return=j,j=dt;break t}a(j,G);break}else n(j,G);G=G.sibling}$.type===H?(dt=Ss($.props.children,j.mode,dt,$.key),za(dt,$),dt.return=j,j=dt):(dt=kl($.type,$.key,$.props,null,j.mode,dt),za(dt,$),dt.return=j,j=dt)}return _(j);case T:t:{for(qt=$.key;G!==null;){if(G.key===qt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){a(j,G.sibling),dt=u(G,$.children||[]),dt.return=j,j=dt;break t}else{a(j,G);break}else n(j,G);G=G.sibling}dt=cf($,j.mode,dt),dt.return=j,j=dt}return _(j);case xt:return $=ws($),fe(j,G,$,dt)}if(zt($))return Ut(j,G,$,dt);if(lt($)){if(qt=lt($),typeof qt!="function")throw Error(s(150));return $=qt.call($),jt(j,G,$,dt)}if(typeof $.then=="function")return fe(j,G,$l($),dt);if($.$$typeof===ut)return fe(j,G,Zl(j,$),dt);tu(j,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(a(j,G.sibling),dt=u(G,$),dt.return=j,j=dt):(a(j,G),dt=uf($,j.mode,dt),dt.return=j,j=dt),_(j)):a(j,G)}return function(j,G,$,dt){try{Po=0;var qt=fe(j,G,$,dt);return pr=null,qt}catch($t){if($t===dr||$t===Ql)throw $t;var be=jn(29,$t,null,j.mode);return be.lanes=dt,be.return=j,be}finally{}}}var Ds=l0(!0),u0=l0(!1),Ia=!1;function xf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Sf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ba(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fa(t,n,a){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Oe&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=Vl(t),Ym(t,null,a),n}return Gl(t,r,n,a),Vl(t)}function zo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,N(t,a)}}function Mf(t,n){var a=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Ef=!1;function Io(){if(Ef){var t=hr;if(t!==null)throw t}}function Bo(t,n,a,r){Ef=!1;var u=t.updateQueue;Ia=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,E=u.shared.pending;if(E!==null){u.shared.pending=null;var F=E,Z=F.next;F.next=null,_===null?f=Z:_.next=Z,_=F;var at=t.alternate;at!==null&&(at=at.updateQueue,E=at.lastBaseUpdate,E!==_&&(E===null?at.firstBaseUpdate=Z:E.next=Z,at.lastBaseUpdate=F))}if(f!==null){var pt=u.baseState;_=0,at=Z=F=null,E=f;do{var W=E.lane&-536870913,et=W!==E.lane;if(et?(Te&W)===W:(r&W)===W){W!==0&&W===As&&(Ef=!0),at!==null&&(at=at.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ut=t,jt=E;W=n;var fe=a;switch(jt.tag){case 1:if(Ut=jt.payload,typeof Ut=="function"){pt=Ut.call(fe,pt,W);break t}pt=Ut;break t;case 3:Ut.flags=Ut.flags&-65537|128;case 0:if(Ut=jt.payload,W=typeof Ut=="function"?Ut.call(fe,pt,W):Ut,W==null)break t;pt=P({},pt,W);break t;case 2:Ia=!0}}W=E.callback,W!==null&&(t.flags|=64,et&&(t.flags|=8192),et=u.callbacks,et===null?u.callbacks=[W]:et.push(W))}else et={lane:W,tag:E.tag,payload:E.payload,callback:E.callback,next:null},at===null?(Z=at=et,F=pt):at=at.next=et,_|=W;if(E=E.next,E===null){if(E=u.shared.pending,E===null)break;et=E,E=et.next,et.next=null,u.lastBaseUpdate=et,u.shared.pending=null}}while(!0);at===null&&(F=pt),u.baseState=F,u.firstBaseUpdate=Z,u.lastBaseUpdate=at,f===null&&(u.shared.lanes=0),Ya|=_,t.lanes=_,t.memoizedState=pt}}function c0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function f0(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)c0(a[t],n)}var Ha=Ot(null),eu=Ot(0);function h0(t,n){t=ma,Et(eu,t),Et(Ha,n),ma=t|n.baseLanes}function Tf(){Et(eu,ma),Et(Ha,Ha.current)}function bf(){ma=eu.current,Kt(Ha),Kt(eu)}var Dn=Ot(null),Bn=null;function Ga(t){var n=t.alternate;Et(Nn,Nn.current&1),Et(Dn,t),Bn===null&&(n===null||Ha.current!==null||n.memoizedState!==null)&&(Bn=t)}function Af(t){Et(Nn,Nn.current),Et(Dn,t),Bn===null&&(Bn=t)}function d0(t){t.tag===22?(Et(Nn,Nn.current),Et(Dn,t),Bn===null&&(Bn=t)):Va()}function Va(){Et(Nn,Nn.current),Et(Dn,Dn.current)}function ai(t){Kt(Dn),Bn===t&&(Bn=null),Kt(Nn)}var Nn=Ot(0);function Fo(t,n){Et(Dn,Dn.current),Et(Nn,n)}function Rf(t){Kt(Nn),Kt(Dn),Bn===t&&(Bn=null)}function nu(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Zh(a)||Kh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var fa=0,ce=null,He=null,fn=null,iu=!1,mr=!1,Ns=!1,au=0,Ho=0,gr=null,ES=0;function sn(){throw Error(s(321))}function wf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ii(t[a],n[a]))return!1;return!0}function Cf(t,n,a,r,u,f){return fa=f,ce=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,At.H=t===null||t.memoizedState===null?K0:Q0,Ns=!1,f=a(r,u),Ns=!1,mr&&(f=m0(n,a,r,u)),p0(t),f}function p0(t){At.H=fu;var n=He!==null&&He.next!==null;if(fa=0,fn=He=ce=null,iu=!1,Ho=0,gr=null,n)throw Error(s(300));t===null||hn||(t=t.dependencies,t!==null&&jl(t)&&(hn=!0))}function m0(t,n,a,r){ce=t;var u=0;do{if(mr&&(gr=null),Ho=0,mr=!1,25<=u)throw Error(s(301));if(u+=1,fn=He=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}At.H=NS,f=n(a,r)}while(mr);return f}function TS(){var t=At.H,n=t.useState()[0];return n=typeof n.then=="function"?Go(n):n,t=t.useState()[0],(He!==null?He.memoizedState:null)!==t&&(ce.flags|=1024),n}function Df(){var t=au!==0;return au=0,t}function Nf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Uf(t){if(iu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}iu=!1}fa=0,fn=He=ce=null,mr=!1,Ho=au=0,gr=null}function Vn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?ce.memoizedState=fn=t:fn=fn.next=t,fn}function ln(){if(He===null){var t=ce.alternate;t=t!==null?t.memoizedState:null}else t=He.next;var n=fn===null?ce.memoizedState:fn.next;if(n!==null)fn=n,He=t;else{if(t===null)throw ce.alternate===null?Error(s(467)):Error(s(310));He=t,t={memoizedState:He.memoizedState,baseState:He.baseState,baseQueue:He.baseQueue,queue:He.queue,next:null},fn===null?ce.memoizedState=fn=t:fn=fn.next=t}return fn}function su(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Go(t){var n=Ho;return Ho+=1,gr===null&&(gr=[]),t=s0(gr,t,n),n=ce,(fn===null?n.memoizedState:fn.next)===null&&(n=n.alternate,At.H=n===null||n.memoizedState===null?K0:Q0),t}function ru(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Go(t);if(t.$$typeof===k)return;if(t.$$typeof===ut)return Cn(t)}throw Error(s(438,String(t)))}function Lf(t){var n=null,a=ce.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ce.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=su(),ce.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),r=0;r<t;r++)a[r]=le;return n.index++,a}function ha(t,n){return typeof n=="function"?n(t):n}function ou(t){var n=ln();return Of(n,He,t)}function Of(t,n,a){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=t.baseQueue,f=r.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,r.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var E=_=null,F=null,Z=n,at=!1;do{var pt=Z.lane&-536870913;if(pt!==Z.lane?(Te&pt)===pt:(fa&pt)===pt){var W=Z.revertLane;if(W===0)F!==null&&(F=F.next={lane:0,revertLane:0,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null}),pt===As&&(at=!0);else if((fa&W)===W){Z=Z.next,W===As&&(at=!0);continue}else pt={lane:0,revertLane:Z.revertLane,gesture:null,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},F===null?(E=F=pt,_=f):F=F.next=pt,ce.lanes|=W,Ya|=W;pt=Z.action,Ns&&a(f,pt),f=Z.hasEagerState?Z.eagerState:a(f,pt)}else W={lane:pt,revertLane:Z.revertLane,gesture:Z.gesture,action:Z.action,hasEagerState:Z.hasEagerState,eagerState:Z.eagerState,next:null},F===null?(E=F=W,_=f):F=F.next=W,ce.lanes|=pt,Ya|=pt;Z=Z.next}while(Z!==null&&Z!==n);if(F===null?_=f:F.next=E,!ii(f,t.memoizedState)&&(hn=!0,at&&(a=hr,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=F,r.lastRenderedState=f}return u===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function Pf(t){var n=ln(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=t;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ii(f,n.memoizedState)||(hn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function g0(t,n,a){var r=ce,u=ln(),f=me;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!ii((He||u).memoizedState,a);if(_&&(u.memoizedState=a,hn=!0),u=u.queue,Bf(y0.bind(null,r,u,t),[t]),t=u.getSnapshot!==n||_||fn!==null&&(fn.memoizedState.tag&1)!==0,vr(t?9:8,{destroy:void 0},_0.bind(null,r,u,a,n),null),t){if(r.flags|=2048,qe===null)throw Error(s(349));f||(fa&127)!==0||v0(r,n,a)}return a}function v0(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=ce.updateQueue,n===null?(n=su(),ce.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function _0(t,n,a,r){n.value=a,n.getSnapshot=r,x0(n)&&S0(t)}function y0(t,n,a){return a(function(){x0(n)&&S0(t)})}function x0(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ii(t,a)}catch{return!0}}function S0(t){var n=xs(t,2);n!==null&&Jn(n,t,2)}function zf(t){var n=Vn();if(typeof t=="function"){var a=t;if(t=a(),Ns){Sn(!0);try{a()}finally{Sn(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},n}function M0(t,n,a,r){return t.baseState=a,Of(t,He,typeof r=="function"?r:ha)}function bS(t,n,a,r,u){if(cu(t))throw Error(s(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};At.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,E0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function E0(t,n){var a=n.action,r=n.payload,u=t.state;if(n.isTransition){var f=At.T,_={};_.types=f!==null?f.types:null,At.T=_;try{var E=a(u,r),F=At.S;F!==null&&F(_,E),T0(t,n,E)}catch(Z){If(t,n,Z)}finally{f!==null&&_.types!==null&&(f.types=_.types),At.T=f}}else try{f=a(u,r),T0(t,n,f)}catch(Z){If(t,n,Z)}}function T0(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){b0(t,n,r)},function(r){return If(t,n,r)}):b0(t,n,a)}function b0(t,n,a){n.status="fulfilled",n.value=a,A0(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,E0(t,a)))}function If(t,n,a){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,A0(n),n=n.next;while(n!==r)}t.action=null}function A0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function R0(t,n){return n}function w0(t,n){if(me){var a=qe.formState;if(a!==null){t:{var r=ce;if(me){if(We){e:{for(var u=We,f=_i;u.nodeType!==8;){if(!f){u=null;break e}if(u=xi(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){We=xi(u.nextSibling),r=u.data==="F!";break t}}Oa(r)}r=!1}r&&(n=a[0])}}return a=Vn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:R0,lastRenderedState:n},a.queue=r,a=W0.bind(null,ce,r),r.dispatch=a,r=zf(!1),f=kf.bind(null,ce,!1,r.queue),r=Vn(),u={state:n,dispatch:null,action:t,pending:null},r.queue=u,a=bS.bind(null,ce,u,f,a),u.dispatch=a,r.memoizedState=t,[n,a,!1]}function C0(t){var n=ln();return D0(n,He,t)}function D0(t,n,a){if(n=Of(t,n,R0)[0],t=ou(ha)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Go(n)}catch(_){throw _===dr?Ql:_}else r=n;n=ln();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ce.flags|=2048,vr(9,{destroy:void 0},AS.bind(null,u,a),null)),[r,f,t]}function AS(t,n){t.action=n}function N0(t){var n=ln(),a=He;if(a!==null)return D0(n,a,t);ln(),n=n.memoizedState,a=ln();var r=a.queue.dispatch;return a.memoizedState=t,[n,r,!1]}function vr(t,n,a,r){return t={tag:t,create:a,deps:r,inst:n,next:null},n=ce.updateQueue,n===null&&(n=su(),ce.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(r=a.next,a.next=t,t.next=r,n.lastEffect=t),t}function U0(){return ln().memoizedState}function lu(t,n,a,r){var u=Vn();ce.flags|=t,u.memoizedState=vr(1|n,{destroy:void 0},a,r===void 0?null:r)}function uu(t,n,a,r){var u=ln();r=r===void 0?null:r;var f=u.memoizedState.inst;He!==null&&r!==null&&wf(r,He.memoizedState.deps)?u.memoizedState=vr(n,f,a,r):(ce.flags|=t,u.memoizedState=vr(1|n,f,a,r))}function L0(t,n){lu(8390656,8,t,n)}function Bf(t,n){uu(2048,8,t,n)}function RS(t){ce.flags|=4;var n=ce.updateQueue;if(n===null)n=su(),ce.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function O0(t){var n=ln().memoizedState;return RS({ref:n,nextImpl:t}),function(){if((Oe&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function P0(t,n){return uu(4,2,t,n)}function z0(t,n){return uu(4,4,t,n)}function I0(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function B0(t,n,a){a=a!=null?a.concat([t]):null,uu(4,4,I0.bind(null,n,t),a)}function Ff(){}function F0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&wf(n,r[1])?r[0]:(a.memoizedState=[t,n],t)}function H0(t,n){var a=ln();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&wf(n,r[1]))return r[0];if(r=t(),Ns){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r}function Hf(t,n,a){return a===void 0||(fa&1073741824)!==0&&(Te&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Kg(),ce.lanes|=t,Ya|=t,a)}function G0(t,n,a,r){return ii(a,n)?a:Ha.current!==null?(t=Hf(t,a,r),ii(t,n)||(hn=!0),t):(fa&106)===0||(fa&1073741824)!==0&&(Te&261930)===0?(hn=!0,t.memoizedState=a):(t=Kg(),ce.lanes|=t,Ya|=t,n)}function V0(t,n,a,r,u){var f=wt.p;wt.p=f!==0&&8>f?f:8;var _=At.T,E={};E.types=_!==null?_.types:null,At.T=E,kf(t,!1,n,a);try{var F=u(),Z=At.S;if(Z!==null&&Z(E,F),F!==null&&typeof F=="object"&&typeof F.then=="function"){var at=MS(F,r);Vo(t,n,at,li(t))}else Vo(t,n,r,li(t))}catch(pt){Vo(t,n,{then:function(){},status:"rejected",reason:pt},li())}finally{wt.p=f,_!==null&&E.types!==null&&(_.types=E.types),At.T=_}}function wS(){}function Gf(t,n,a,r){if(t.tag!==5)throw Error(s(476));var u=k0(t).queue;V0(t,u,n,we,a===null?wS:function(){return X0(t),a(r)})}function k0(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:we},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function X0(t){var n=k0(t);n.next===null&&(n=t.alternate.memoizedState),Vo(t,n.next.queue,{},li())}function Vf(){return Cn(zr)}function q0(){return ln().memoizedState}function Y0(){return ln().memoizedState}function CS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=li();t=Ba(a);var r=Fa(n,t,a);r!==null&&(Jn(r,n,a),zo(r,n,a)),n={cache:gf()},t.payload=n;return}n=n.return}}function DS(t,n,a){var r=li();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},cu(t)?j0(n,a):(a=of(t,n,a,r),a!==null&&(Jn(a,t,r),Z0(a,n,r)))}function W0(t,n,a){var r=li();Vo(t,n,a,r)}function Vo(t,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(cu(t))j0(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,E=f(_,a);if(u.hasEagerState=!0,u.eagerState=E,ii(E,_))return Gl(t,n,u,0),qe===null&&Hl(),!1}catch{}finally{}if(a=of(t,n,u,r),a!==null)return Jn(a,t,r),Z0(a,n,r),!0}return!1}function kf(t,n,a,r){if(r={lane:2,revertLane:Lh(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},cu(t)){if(n)throw Error(s(479))}else n=of(t,a,r,2),n!==null&&Jn(n,t,2)}function cu(t){var n=t.alternate;return t===ce||n!==null&&n===ce}function j0(t,n){mr=iu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Z0(t,n,a){if((a&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,a|=r,n.lanes=a,N(t,a)}}var fu={readContext:Cn,use:ru,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},K0={readContext:Cn,use:ru,useCallback:function(t,n){return Vn().memoizedState=[t,n===void 0?null:n],t},useContext:Cn,useEffect:L0,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,lu(4194308,4,I0.bind(null,n,t),a)},useLayoutEffect:function(t,n){return lu(4194308,4,t,n)},useInsertionEffect:function(t,n){lu(4,2,t,n)},useMemo:function(t,n){var a=Vn();n=n===void 0?null:n;var r=t();if(Ns){Sn(!0);try{t()}finally{Sn(!1)}}return a.memoizedState=[r,n],r},useReducer:function(t,n,a){var r=Vn();if(a!==void 0){var u=a(n);if(Ns){Sn(!0);try{a(n)}finally{Sn(!1)}}}else u=n;return r.memoizedState=r.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},r.queue=t,t=t.dispatch=DS.bind(null,ce,t),[r.memoizedState,t]},useRef:function(t){var n=Vn();return t={current:t},n.memoizedState=t},useState:function(t){t=zf(t);var n=t.queue,a=W0.bind(null,ce,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Ff,useDeferredValue:function(t,n){var a=Vn();return Hf(a,t,n)},useTransition:function(){var t=zf(!1);return t=V0.bind(null,ce,t.queue,!0,!1),Vn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var r=ce,u=Vn();if(me){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),qe===null)throw Error(s(349));(Te&127)!==0||v0(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,L0(y0.bind(null,r,f,t),[t]),r.flags|=2048,vr(9,{destroy:void 0},_0.bind(null,r,f,a,n),null),a},useId:function(){var t=Vn(),n=qe.identifierPrefix;if(me){var a=Fi,r=Bi;a=(r&~(1<<32-zn(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=au++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=ES++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Vf,useFormState:w0,useActionState:w0,useOptimistic:function(t){var n=Vn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=kf.bind(null,ce,!0,a),a.dispatch=n,[t,n]},useMemoCache:Lf,useCacheRefresh:function(){return Vn().memoizedState=CS.bind(null,ce)},useEffectEvent:function(t){var n=Vn(),a={impl:t};return n.memoizedState=a,function(){if((Oe&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Q0={readContext:Cn,use:ru,useCallback:F0,useContext:Cn,useEffect:Bf,useImperativeHandle:B0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:H0,useReducer:ou,useRef:U0,useState:function(){return ou(ha)},useDebugValue:Ff,useDeferredValue:function(t,n){var a=ln();return G0(a,He.memoizedState,t,n)},useTransition:function(){var t=ou(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:g0,useId:q0,useHostTransitionStatus:Vf,useFormState:C0,useActionState:C0,useOptimistic:function(t,n){var a=ln();return M0(a,He,t,n)},useMemoCache:Lf,useCacheRefresh:Y0,useEffectEvent:O0},NS={readContext:Cn,use:ru,useCallback:F0,useContext:Cn,useEffect:Bf,useImperativeHandle:B0,useInsertionEffect:P0,useLayoutEffect:z0,useMemo:H0,useReducer:Pf,useRef:U0,useState:function(){return Pf(ha)},useDebugValue:Ff,useDeferredValue:function(t,n){var a=ln();return He===null?Hf(a,t,n):G0(a,He.memoizedState,t,n)},useTransition:function(){var t=Pf(ha)[0],n=ln().memoizedState;return[typeof t=="boolean"?t:Go(t),n]},useSyncExternalStore:g0,useId:q0,useHostTransitionStatus:Vf,useFormState:N0,useActionState:N0,useOptimistic:function(t,n){var a=ln();return He!==null?M0(a,He,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Lf,useCacheRefresh:Y0,useEffectEvent:O0};function Xf(t,n,a,r){n=t.memoizedState,a=a(r,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var qf={enqueueSetState:function(t,n,a){t=t._reactInternals;var r=li(),u=Ba(r);u.payload=n,a!=null&&(u.callback=a),n=Fa(t,u,r),n!==null&&(Jn(n,t,r),zo(n,t,r))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var r=li(),u=Ba(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Fa(t,u,r),n!==null&&(Jn(n,t,r),zo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=li(),r=Ba(a);r.tag=2,n!=null&&(r.callback=n),n=Fa(t,r,a),n!==null&&(Jn(n,t,a),zo(n,t,a))}};function J0(t,n,a,r,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!wo(a,r)||!wo(u,f):!0}function $0(t,n,a,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==t&&qf.enqueueReplaceState(n,n.state,null)}function Us(t,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function tg(t){Fl(t)}function eg(t){console.error(t)}function ng(t){Fl(t)}function hu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function ig(t,n,a){try{var r=t.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Yf(t,n,a){return a=Ba(a),a.tag=3,a.payload={element:null},a.callback=function(){hu(t,n)},a}function ag(t){return t=Ba(t),t.tag=3,t}function sg(t,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;t.payload=function(){return u(f)},t.callback=function(){ig(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){ig(n,a,r),typeof u!="function"&&(Wa===null?Wa=new Set([this]):Wa.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function US(t,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ts(n,a,u,!0),a=Dn.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Bn===null?Lu():a.alternate===null&&rn===0&&(rn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Dh(t,r,u)),!1;case 22:return a.flags|=65536,r===Jl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Dh(t,r,u)),!1}throw Error(s(435,a.tag))}return Dh(t,r,u),Lu(),!1}if(me)return n=Dn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==hf&&(t=Error(s(422),{cause:r}),No(mi(t,a)))):(r!==hf&&(n=Error(s(423),{cause:r}),No(mi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,r=mi(r,a),u=Yf(t.stateNode,r,u),Mf(t,u),rn!==4&&(rn=2)),!1;var f=Error(s(520),{cause:r});if(f=mi(f,a),Ko===null?Ko=[f]:Ko.push(f),rn!==4&&(rn=2),n===null)return!0;r=mi(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=Yf(a.stateNode,r,t),Mf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Wa===null||!Wa.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=ag(u),sg(u,t,a,r),Mf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Wf=Error(s(461)),hn=!1;function gn(t,n,a,r){n.child=t===null?u0(n,null,a,r):Ds(n,t.child,a,r)}function rg(t,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var E in r)E!=="ref"&&(_[E]=r[E])}else _=r;return bs(n),r=Cf(t,n,a,_,f,u),E=Df(),t!==null&&!hn?(Nf(t,n,u),da(t,n,u)):(me&&E&&ql(n),n.flags|=1,gn(t,n,r,u),n.child)}function og(t,n,a,r,u){if(t===null){var f=a.type;return typeof f=="function"&&!lf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,lg(t,n,f,r,u)):(t=kl(a.type,null,r,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!eh(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:wo,a(_,r)&&t.ref===n.ref)return da(t,n,u)}return n.flags|=1,t=oa(f,r),t.ref=n.ref,t.return=n,n.child=t}function lg(t,n,a,r,u){if(t!==null){var f=t.memoizedProps;if(wo(f,r)&&t.ref===n.ref)if(hn=!1,n.pendingProps=r=f,eh(t,u))(t.flags&131072)!==0&&(hn=!0);else return n.lanes=t.lanes,da(t,n,u)}return jf(t,n,a,r,u)}function ug(t,n,a,r){var u=r.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(r=n.child=t.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return cg(t,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Kl(n,f!==null?f.cachePool:null),f!==null?h0(n,f):Tf(),d0(n);else return r=n.lanes=536870912,cg(t,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(Kl(n,f.cachePool),h0(n,f),Va(),n.memoizedState=null):(t!==null&&Kl(n,null),Tf(),Va());return gn(t,n,u,a),n.child}function ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function cg(t,n,a,r,u){var f=_f();return f=f===null?null:{parent:cn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&Kl(n,null),Tf(),d0(n),t!==null&&Ts(t,n,r,!0),n.childLanes=u,null}function du(t,n){return n=pu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function fg(t,n,a){return Ds(n,t.child,null,a),t=du(n,n.pendingProps),t.flags|=2,ai(n),n.memoizedState=null,t}function LS(t,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(me){if(r.mode==="hidden")return t=du(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ko(null,t);if(Af(n),(t=We)?(t=Iv(t,_i),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,En=n,We=null)):t=null,t===null)throw Oa(n);return n.lanes=536870912,null}return du(n,r)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Af(n),u)if(n.flags&256)n.flags&=-257,n=fg(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(hn||Ts(t,n,a,!1),u=(a&t.childLanes)!==0,hn||u){if(Ha.current===null){if(r=qe,r!==null&&(_=K(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,xs(t,_),Jn(r,t,_),Wf;Lu()}n=fg(t,n,a)}else t=f.treeContext,We=xi(_.nextSibling),En=n,me=!0,La=null,_i=!1,t!==null&&Qm(n,t),n=du(n,r),n.flags|=134221824;return n}return t=oa(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function _r(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function jf(t,n,a,r,u){return bs(n),a=Cf(t,n,a,r,void 0,u),r=Df(),t!==null&&!hn?(Nf(t,n,u),da(t,n,u)):(me&&r&&ql(n),n.flags|=1,gn(t,n,a,u),n.child)}function hg(t,n,a,r,u,f){return bs(n),n.updateQueue=null,a=m0(n,r,a,u),p0(t),r=Df(),t!==null&&!hn?(Nf(t,n,f),da(t,n,f)):(me&&r&&ql(n),n.flags|=1,gn(t,n,a,f),n.child)}function dg(t,n,a,r,u){if(bs(n),n.stateNode===null){var f=lr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Cn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=qf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},xf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Cn(_):lr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Xf(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&qf.enqueueReplaceState(f,f.state,null),Bo(n,r,f,u),Io(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){f=n.stateNode;var E=n.memoizedProps,F=Us(a,E);f.props=F;var Z=f.context,at=a.contextType;_=lr,typeof at=="object"&&at!==null&&(_=Cn(at));var pt=a.getDerivedStateFromProps;at=typeof pt=="function"||typeof f.getSnapshotBeforeUpdate=="function",E=n.pendingProps!==E,at||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(E||Z!==_)&&$0(n,f,r,_),Ia=!1;var W=n.memoizedState;f.state=W,Bo(n,r,f,u),Io(),Z=n.memoizedState,E||W!==Z||Ia?(typeof pt=="function"&&(Xf(n,a,pt,r),Z=n.memoizedState),(F=Ia||J0(n,a,F,r,W,Z,_))?(at||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=Z),f.props=r,f.state=Z,f.context=_,r=F):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Sf(t,n),_=n.memoizedProps,at=Us(a,_),f.props=at,pt=n.pendingProps,W=f.context,Z=a.contextType,F=lr,typeof Z=="object"&&Z!==null&&(F=Cn(Z)),E=a.getDerivedStateFromProps,(Z=typeof E=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==pt||W!==F)&&$0(n,f,r,F),Ia=!1,W=n.memoizedState,f.state=W,Bo(n,r,f,u),Io();var et=n.memoizedState;_!==pt||W!==et||Ia||t!==null&&t.dependencies!==null&&jl(t.dependencies)?(typeof E=="function"&&(Xf(n,a,E,r),et=n.memoizedState),(at=Ia||J0(n,a,at,r,W,et,F)||t!==null&&t.dependencies!==null&&jl(t.dependencies))?(Z||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,et,F),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,et,F)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=et),f.props=r,f.state=et,f.context=F,r=at):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&W===t.memoizedState||(n.flags|=1024),r=!1)}return f=r,_r(t,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&r?(n.child=Ds(n,t.child,null,u),n.child=Ds(n,null,a,u)):gn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=da(t,n,u),t}function pg(t,n,a,r){return Ms(),n.flags|=256,gn(t,n,a,r),n.child}var Zf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Kf(t){return{baseLanes:t,cachePool:i0()}}function Qf(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=oi),t}function mg(t,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(Nn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(me){if(u?Ga(n):Va(),(t=We)?(t=Iv(t,_i),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ua!==null?{id:Bi,overflow:Fi}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,En=n,We=null)):t=null,t===null)throw Oa(n);return Kh(t)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,u?(Va(),u=n.mode,f=pu({mode:"hidden",children:f},u),r=Ss(r,u,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=Kf(a),r.childLanes=Qf(t,_,a),n.memoizedState=Zf,ko(null,r)):(Ga(n),Jf(n,f))}var E=t.memoizedState;if(E!==null){var F=E.dehydrated;if(F!==null)return OS(t,n,f,_,r,F,E,a)}return u?(Va(),u=r.fallback,f=n.mode,E=t.child,F=E.sibling,r=oa(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,F!==null?u=oa(F,u):(u=Ss(u,f,a,null),u.flags|=2),u.return=n,r.return=n,r.sibling=u,n.child=r,ko(null,r),r=n.child,u=t.child.memoizedState,u===null?u=Kf(a):(f=u.cachePool,f!==null?(E=cn._currentValue,f=f.parent!==E?{parent:E,pool:E}:f):f=i0(),u={baseLanes:u.baseLanes|a,cachePool:f}),r.memoizedState=u,r.childLanes=Qf(t,_,a),n.memoizedState=Zf,ko(t.child,r)):(Ga(n),a=t.child,t=a.sibling,a=oa(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function Jf(t,n){return n=pu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function pu(t,n){return t=jn(22,t,null,n),t.lanes=0,t}function mu(t,n,a){return Ds(n,t.child,null,a),t=Jf(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function OS(t,n,a,r,u,f,_,E){if(a)return n.flags&256?(Ga(n),n.flags&=-257,mu(t,n,E)):n.memoizedState!==null?(Va(),n.child=t.child,n.flags|=128,null):(Va(),f=u.fallback,_=n.mode,u=pu({mode:"visible",children:u.children},_),f=Ss(f,_,E,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Ds(n,t.child,null,E),u=n.child,u.memoizedState=Kf(E),u.childLanes=Qf(t,r,E),n.memoizedState=Zf,ko(null,u));if(Ga(n),Kh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var F=r.dgst;return r=F,r!==""&&(u=Error(s(419)),u.stack="",u.digest=r,No({value:u,source:null,stack:null})),mu(t,n,E)}if(hn||Ts(t,n,E,!1),r=(E&t.childLanes)!==0,hn||r){if(Ha.current!==null)return mu(t,n,E);if(r=qe,r!==null&&(u=K(r,E),u!==0&&u!==_.retryLane))throw _.retryLane=u,xs(t,u),Jn(r,t,u),Wf;return Zh(f)||Lu(),mu(t,n,E)}return Zh(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,We=xi(f.nextSibling),En=n,me=!0,La=null,_i=!1,t!==null&&Qm(n,t),n=Jf(n,u.children),n.flags|=134221824,n)}function gg(t,n,a){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),Wl(t.return,n,a)}function vg(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&nu(a)===null&&(n=t),t=t.sibling}return n}function gu(t,n,a,r,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function $f(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function th(t,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var _=Nn.current;if(n.flags&128)return Fo(n,_),null;var E=(_&2)!==0;if(E?(_=_&1|2,n.flags|=128):_&=1,Fo(n,_),u==="backwards"&&t!==null?($f(t),gn(t,n,r,a),$f(t)):gn(t,n,r,a),r=me?Do:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&gg(t,a,n);else if(t.tag===19)gg(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=vg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,$f(n)),gu(n,!0,u,null,f,r);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&nu(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}gu(n,!0,a,null,f,r);break;case"together":gu(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=vg(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),gu(n,!1,u,a,f,r)}return n.child}function _g(t,n,a){var r=n.pendingProps;return Pa(n,n.type,r.value),gn(t,n,r.children,a),n.child}function da(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),Ya|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Ts(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,a=oa(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=oa(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function eh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&jl(t)))}function PS(t,n,a){switch(n.tag){case 3:nt(n,n.stateNode.containerInfo),Pa(n,cn,t.memoizedState.cache),Ms();break;case 27:case 5:yt(n);break;case 4:nt(n,n.stateNode.containerInfo);break;case 10:Pa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Af(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ga(n),n.flags|=128,null;r=Ts(t,n,a,!1);var u=n.child.childLanes;return r||(a&u)!==0?mg(t,n,a):(Ga(n),t=da(t,n,a),t!==null?t.sibling:null)}Ga(n);break;case 19:if(n.flags&128)return th(t,n,a);if(u=(t.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ts(t,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return th(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Fo(n,Nn.current),r)break;return null;case 22:return n.lanes=0,ug(t,n,a,n.pendingProps);case 24:Pa(n,cn,t.memoizedState.cache)}return da(t,n,a)}function yg(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)hn=!0;else{if(!eh(t,a)&&(n.flags&128)===0)return hn=!1,PS(t,n,a);hn=(t.flags&131072)!==0}else hn=!1,me&&(n.flags&1048576)!==0&&Km(n,Do,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=ws(n.elementType),n.type=t,typeof t=="function")lf(t)?(r=Us(t,r),n.tag=1,n=dg(null,n,t,r,a)):(n.tag=0,n=jf(null,n,t,r,a));else{if(t!=null){var u=t.$$typeof;if(u===q){n.tag=11,n=rg(null,n,t,r,a);break t}else if(u===vt){n.tag=14,n=og(null,n,t,r,a);break t}else if(u===ut){n.tag=10,n.type=t,n=_g(null,n,a);break t}}throw n=Rt(t)||t,Error(s(306,n,""))}}return n;case 0:return jf(t,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=Us(r,n.pendingProps),dg(t,n,r,u,a);case 3:t:{if(nt(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,Sf(t,n),Bo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Pa(n,cn,r),r!==f.cache&&mf(n,[cn],a,!0),Io(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=pg(t,n,r,a);break t}else if(r!==u){u=mi(Error(s(424)),n),No(u),n=pg(t,n,r,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(We=xi(t.firstChild),En=n,me=!0,La=null,_i=!0,a=u0(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Ms(),r===u){n=da(t,n,a);break t}gn(t,n,r,a)}n=n.child}return n;case 26:return _r(t,n),t===null?(a=Xv(n.type,null,n.pendingProps,null))?n.memoizedState=a:me||(n.stateNode=Ev(n.type,n.pendingProps,O.current,n)):n.memoizedState=Xv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return yt(n),t===null&&me&&(r=n.stateNode=Hv(n.type,n.pendingProps,O.current),En=n,_i=!0,u=We,Ka(n.type)?(Qh=u,We=xi(r.firstChild)):We=u),gn(t,n,n.pendingProps.children,a),_r(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&me&&((u=r=We)&&(r=CM(r,n.type,n.pendingProps,_i),r!==null?(n.stateNode=r,En=n,We=xi(r.firstChild),_i=!1,u=!0):u=!1),u||Oa(n)),yt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,r=f.children,Vh(u,f)?r=null:_!==null&&Vh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Cf(t,n,TS,null,null,a),zr._currentValue=u),_r(t,n),gn(t,n,r,a),n.child;case 6:return t===null&&me&&((t=a=We)&&(a=DM(a,n.pendingProps,_i),a!==null?(n.stateNode=a,En=n,We=null,t=!0):t=!1),t||Oa(n)),null;case 13:return mg(t,n,a);case 4:return nt(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Ds(n,null,r,a):gn(t,n,r,a),n.child;case 11:return rg(t,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,_r(t,n),gn(t,n,r,a),n.child;case 8:return gn(t,n,n.pendingProps.children,a),n.child;case 12:return gn(t,n,n.pendingProps.children,a),n.child;case 10:return _g(t,n,a);case 9:return u=n.type._context,r=n.pendingProps.children,bs(n),u=Cn(u),r=r(u),n.flags|=1,gn(t,n,r,a),n.child;case 14:return og(t,n,n.type,n.pendingProps,a);case 15:return lg(t,n,n.type,n.pendingProps,a);case 19:return th(t,n,a);case 31:return LS(t,n,a);case 22:return ug(t,n,a,n.pendingProps);case 24:return bs(n),r=Cn(cn),t===null?(u=_f(),u===null&&(u=qe,f=gf(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},xf(n),Pa(n,cn,u)):((t.lanes&a)!==0&&(Sf(t,n),Bo(n,null,null,a),Io()),u=t.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Pa(n,cn,r)):(r=f.cache,Pa(n,cn,r),r!==u.cache&&mf(n,[cn],a,!0))),gn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:me&&ql(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:_r(t,n),gn(t,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function pa(t){t.flags|=4}function nh(t,n,a,r,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?jv(n,r):jv(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(tv())t.flags|=8192;else throw Cs=Jl,yf}else t.flags&=-16777217}function xg(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Zv(n))if(tv())t.flags|=8192;else throw Cs=Jl,yf}function vu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?wl():536870912,t.lanes|=n,Er|=n)}function Xo(t,n){if(!me)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function je(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,r=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&1206910976,r|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=r,t.childLanes=a,n}function zS(t,n,a){var r=n.pendingProps;switch(ff(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(n),null;case 1:return je(n),null;case 3:return a=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ca(cn),gt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(fr(n)?pa(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,df())),je(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(pa(n),f!==null?(je(n),xg(n,f)):(je(n),nh(n,u,null,r,a))):f?f!==t.memoizedState?(pa(n),je(n),xg(n,f)):(je(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&pa(n),je(n),nh(n,u,t,r,a)),null;case 27:if(mt(n),a=O.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}t=Gt.current,fr(n)?Jm(n):(t=Hv(u,r,a),n.stateNode=t,pa(n))}return je(n),n.subtreeFlags&=-33554433,null;case 5:if(mt(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return je(n),n.subtreeFlags&=-33554433,null}if(f=Gt.current,fr(n))Jm(n);else{var _=el(O.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(u,{is:r.is}):_.createElement(u)}}f[Ct]=n,f[Lt]=r;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(Ln(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&pa(n)}}return je(n),n.subtreeFlags&=-33554433,nh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&pa(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=O.current,fr(n)){if(t=n.stateNode,a=n.memoizedProps,r=null,u=En,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}t[Ct]=n,t=!!(t.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||yv(t.nodeValue,a)),t||Oa(n,!0)}else t=el(t).createTextNode(r),t[Ct]=n,n.stateNode=t}return je(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(r=fr(n),a!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Ct]=n}else Ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),t=!1}else a=df(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(ai(n),n):(ai(n),null);if((n.flags&128)!==0)throw Error(s(558))}return je(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=fr(n),r!==null&&r.dehydrated!==null){if(t===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Ct]=n}else Ms(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;je(n),u=!1}else u=df(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(ai(n),n):(ai(n),null)}return ai(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,t=t!==null&&t.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),vu(n,n.updateQueue),je(n),null);case 4:return gt(),t===null&&Ih(n.stateNode.containerInfo),n.flags|=67108864,je(n),null;case 10:return ca(n.type),je(n),null;case 19:if(Rf(n),r=n.memoizedState,r===null)return je(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)Xo(r,!1);else{if(rn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=nu(t),f!==null){for(n.flags|=128,Xo(r,!1),t=f.updateQueue,n.updateQueue=t,vu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Wm(a,t),a=a.sibling;return Fo(n,Nn.current&1|2),me&&la(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&Y()>Cu&&(n.flags|=128,u=!0,Xo(r,!1),n.lanes=4194304)}else{if(!u)if(t=nu(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,vu(n,t),Xo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!me)return je(n),null}else 2*Y()-r.renderingStartTime>Cu&&a!==536870912&&(n.flags|=128,u=!0,Xo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(t=r.last,t!==null?t.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){t=r.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=Y(),t.sibling=null,f=Nn.current,f=u?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||me?Fo(n,f):(a=f,Et(Dn,n),Et(Nn,a),Bn===null&&(Bn=n)),me&&la(n,r.treeForkCount),t}return je(n),null;case 22:case 23:return ai(n),bf(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(je(n),n.subtreeFlags&6&&(n.flags|=8192)):je(n),a=n.updateQueue,a!==null&&vu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),t!==null&&Kt(Rs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ca(cn),je(n),null;case 25:return null;case 30:return n.flags|=33554432,je(n),null}throw Error(s(156,n.tag))}function IS(t,n){switch(ff(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return ca(cn),gt(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return mt(n),null;case 31:if(n.memoizedState!==null){if(ai(n),n.alternate===null)throw Error(s(340));Ms()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(ai(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Ms()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Rf(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return gt(),null;case 10:return ca(n.type),null;case 22:case 23:return ai(n),bf(),t!==null&&Kt(Rs),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return ca(cn),null;case 25:return null;default:return null}}function Sg(t,n){switch(ff(n),n.tag){case 3:ca(cn),gt();break;case 26:case 27:case 5:mt(n);break;case 4:gt();break;case 31:n.memoizedState!==null&&ai(n);break;case 13:ai(n);break;case 19:Rf(n);break;case 10:ca(n.type);break;case 22:case 23:ai(n),bf(),t!==null&&Kt(Rs);break;case 24:ca(cn)}}function qo(t,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&t)===t){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==u)}}catch(E){Ie(n,n.return,E)}}function ka(t,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&t)===t){var _=r.inst,E=_.destroy;if(E!==void 0){_.destroy=void 0,u=n;var F=a,Z=E;try{Z()}catch(at){Ie(u,F,at)}}}r=r.next}while(r!==f)}}catch(at){Ie(n,n.return,at)}}function Mg(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{f0(n,a)}catch(r){Ie(t,t.return,r)}}}function Eg(t,n,a){a.props=Us(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(r){Ie(t,n,r)}}function Hi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var u=t.stateNode,f=sa(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Dv(f)),r=u.ref;break;case 7:if(t.stateNode===null){var _=new ui(t);g(t.child,!1,RM,_,void 0,void 0),t.stateNode=_}r=t.stateNode;break;default:r=t.stateNode}typeof a=="function"?t.refCleanup=a(r):a.current=r}}catch(E){Ie(t,n,E)}}function Un(t,n){var a=t.ref,r=t.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){Ie(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){Ie(t,n,u)}else a.current=null}function _u(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)zv(t.stateNode,n[a])}function Tg(t){for(var n=t.return;n!==null&&(ah(n)&&zv(t.stateNode,n.stateNode),!ih(n));)n=n.return}function Yo(t){for(var n=t.return;n!==null&&(ah(n)&&wM(t.stateNode,n.stateNode),!ih(n));)n=n.return}function ih(t){return t.tag===5||t.tag===3||t.tag===27}function ah(t){return t&&t.tag===7&&t.stateNode!==null}function sh(t){var n=t.type,a=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){Ie(t,t.return,u)}}function rh(t,n,a){try{var r=t.stateNode;uM(r,t.type,a,n),r[Lt]=n}catch(u){Ie(t,t.return,u)}}function bg(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Ka(t.type)||t.tag===4}function oh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||bg(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Ka(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function lh(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Ii)),_u(t,r),Ue=!0;else if(u!==4&&(u===27&&(_u(t,r),r=null,Ka(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(lh(t,n,a,r),t=t.sibling;t!==null;)lh(t,n,a,r),t=t.sibling}function yu(t,n,a,r){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),_u(t,r),Ue=!0;else if(u!==4&&(u===27&&(_u(t,r),r=null,Ka(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(yu(t,n,a,r),t=t.sibling;t!==null;)yu(t,n,a,r),t=t.sibling}function Ag(t){var n=t.stateNode,a=t.memoizedProps;try{for(var r=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Ln(n,r,a),n[Ct]=t,n[Lt]=a}catch(f){Ie(t,t.return,f)}}var xu=!1,si=null;function Rg(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(xu=!0)}var Gi=null;function wg(){var t=Gi;return Gi=null,t}var Zn=0;function yr(t,n,a,r,u){return Zn=0,Cg(t.child,n,a,r,u)}function Cg(t,n,a,r,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(r!==null){var E=qh(_);r.push(E),E.view&&(f=!0)}else f||qh(_).view&&(f=!0);xu=!0,wv(_,Zn===0?n:n+"_"+Zn,a),Zn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||Cg(t.child,n,a,r,u)&&(f=!0));t=t.sibling}return f}function Vi(t,n){for(;t!==null;)t.tag===5?Cv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||Vi(t.child,n)),t=t.sibling}function Su(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Su(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=ra(n.default,n.share),n!=="none"&&(yr(t,a,n,null,!1)||Vi(t.child,!1))}t=t.sibling}}function uh(t,n){if(t.tag===30){var a=t.stateNode,r=t.memoizedProps,u=sa(r,a),f=ra(r.default,a.paired?r.share:r.enter);f!=="none"?yr(t,u,f,null,!1)?(Su(t),a.paired||n||Rr(t,r.onEnter)):Vi(t.child,!1):Su(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)uh(t,n),t=t.sibling;else Su(t)}function ch(t){if(si!==null&&si.size!==0){var n=si;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var u=n.get(r);if(u!==void 0){var f=ra(a.default,a.share);if(f!=="none"&&(yr(t,r,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Rr(t,a.onShare)):Vi(t.child,!1)),n.delete(r),n.size===0)break}}}ch(t)}t=t.sibling}}}function fh(t){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode),r=si!==null?si.get(a):void 0,u=ra(n.default,r!==void 0?n.share:n.exit);u!=="none"&&(yr(t,a,u,null,!1)?r!==void 0?(u=t.stateNode,r.paired=u,u.paired=r,si.delete(a),Rr(t,n.onShare)):Rr(t,n.onExit):Vi(t.child,!1)),si!==null&&ch(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)fh(t),t=t.sibling;else si!==null&&ch(t)}function Dg(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=sa(n,t.stateNode);n=ra(n.default,n.update),t.flags&=-5,n!=="none"&&yr(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&Dg(t);t=t.sibling}}function hh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,Vi(t.child,!1))}hh(t)}t=t.sibling}}function Mu(t){if(t.tag===30)t.stateNode.paired=null,Vi(t.child,!1),hh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Mu(t),t=t.sibling;else hh(t)}function Ng(t){for(t=t.child;t!==null;)t.tag===30?Vi(t.child,!1):(t.subtreeFlags&33554432)!==0&&Ng(t),t=t.sibling}function dh(t,n,a,r,u,f,_){for(var E=!1;n!==null;){if(n.tag===5){var F=n.stateNode;if(f!==null&&Zn<f.length){var Z=f[Zn],at=qh(F);(Z.view||at.view)&&(E=!0);var pt;if(pt=(t.flags&4)===0)if(at.clip)pt=!0;else{pt=Z.rect;var W=at.rect;pt=pt.y!==W.y||pt.x!==W.x||pt.height!==W.height||pt.width!==W.width}pt&&(t.flags|=4),at.abs?at=!Z.abs:(Z=Z.rect,at=at.rect,at=Z.height!==at.height||Z.width!==at.width),at&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&wv(F,Zn===0?a:a+"_"+Zn,u),E&&(t.flags&4)!==0||(Gi===null&&(Gi=[]),Gi.push(F,Zn===0?r:r+"_"+Zn,n.memoizedProps)),Zn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:dh(t,n.child,a,r,u,f,_)&&(E=!0));n=n.sibling}return E}function Ug(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,r=t.stateNode,u=sa(a,r),f=ra(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Zn=0,u=dh(r,E,u,u,f,_,!1),(t.flags&4)!==0&&u&&Rr(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&Ug(t);t=t.sibling}}var Tn=!1,Pe=!1,ki=!1,ph=!1,Lg=typeof WeakSet=="function"?WeakSet:Set,bn=null,Xi=!1,Wo=!1,Eu=!1,mh=!1;function BS(t,n,a){if(t=t.containerInfo,Hh=Ir,t=Im(t),tf(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var u=r.getSelection&&r.getSelection();if(u&&u.rangeCount!==0){r=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break t}var E=0,F=-1,Z=-1,at=0,pt=0,W=t,et=null;e:for(;;){for(var Ut;W!==r||f!==0&&W.nodeType!==3||(F=E+f),W!==_||u!==0&&W.nodeType!==3||(Z=E+u),W.nodeType===3&&(E+=W.nodeValue.length),(Ut=W.firstChild)!==null;)et=W,W=Ut;for(;;){if(W===t)break e;if(et===r&&++at===f&&(F=E),et===_&&++pt===u&&(Z=E),(Ut=W.nextSibling)!==null)break;W=et,et=W.parentNode}W=Ut}r=F===-1||Z===-1?null:{start:F,end:Z}}else r=null}r=r||{start:0,end:0}}else r=null;for(Gh={focusedElem:t,selectionRange:r},Ir=!1,a=(a&335544064)===a,bn=n,n=a?9270:1024;bn!==null;){if(t=bn,a&&(r=t.deletions,r!==null))for(f=0;f<r.length;f++)a&&fh(r[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&Rg(t),Tu(a);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&fh(r),Tu(a);continue}else if(r!==null&&r.memoizedState!==null){a&&Rg(t),Tu(a);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(a&&Dg(t),Tu(a))}}si=null}function Tu(t){for(;bn!==null;){var n=bn,a=t,r=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&r!==null){a=void 0,u=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=Us(n.type,u);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(E){Ie(n,n.return,E)}}break;case 3:if((u&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)jh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":jh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=sa(r.memoizedProps,r.stateNode),u=n.memoizedProps,u=ra(u.default,u.update),u!=="none"&&yr(r,a,u,r.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function Og(t,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:qi(t,a),r&4&&qo(5,a);break;case 1:if(qi(t,a),r&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){Ie(a,a.return,_)}else{var u=Us(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){Ie(a,a.return,_)}}r&64&&Mg(a),r&512&&Hi(a,a.return);break;case 3:if(qi(t,a),r&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{f0(t,n)}catch(_){Ie(a,a.return,_)}}break;case 27:n===null&&r&4&&Ag(a);case 26:case 5:qi(t,a),n===null&&r&4&&sh(a),r&512&&Hi(a,a.return);break;case 12:qi(t,a);break;case 31:qi(t,a),r&4&&Bg(t,a);break;case 13:qi(t,a),r&4&&Fg(t,a),r&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=KS.bind(null,a),NM(t,a))));break;case 22:if(r=a.memoizedState!==null||Tn,!r){var f=n!==null&&n.memoizedState!==null||Pe;n=Tn,u=Pe,Tn=r,(Pe=f)&&!u?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Ri(t,a,r)):qi(t,a),Tn=n,Pe=u}break;case 30:qi(t,a),r&512&&Hi(a,a.return);break;case 7:r&512&&Hi(a,a.return);default:qi(t,a)}}function gh(t,n){for(t=t.child;t!==null;)Pg(t,n),t=t.sibling}function Pg(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(F){Ie(t,t.return,F)}vh(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Ue=!0}catch(F){Ie(t,t.return,F)}break;case 18:try{var E=t.stateNode;n?Rv(E,!0):Rv(t.stateNode,!1)}catch(F){Ie(t,t.return,F)}break;case 22:case 23:t.memoizedState===null&&gh(t,n);break;default:gh(t,n)}}function vh(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,r=n;switch(a.tag){case 4:Pg(a,r);break t;case 22:a.memoizedState===null&&vh(a,r);break t;default:vh(a,r)}}t=t.sibling}}function zg(t){var n=t.alternate;n!==null&&(t.alternate=null,zg(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&xe(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var tn=null,Kn=!1;function bi(t,n,a){for(a=a.child;a!==null;)Ig(t,n,a),a=a.sibling}function Ig(t,n,a){if(Ze&&typeof Ze.onCommitFiberUnmount=="function")try{Ze.onCommitFiberUnmount(Ae,a)}catch{}switch(a.tag){case 26:Pe||Un(a,n),bi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Pe&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Pe||Un(a,n),Yo(a);var r=tn,u=Kn;Ka(a.type)&&(tn=a.stateNode,Kn=!1),bi(t,n,a),Gv(a.stateNode,a.type,a.memoizedProps),tn=r,Kn=u;break;case 5:Pe||Un(a,n),Yo(a);case 6:if(a.tag===6&&Yo(a),r=tn,u=Kn,tn=null,bi(t,n,a),tn=r,Kn=u,tn!==null)if(Kn)try{(tn.nodeType===9?tn.body:tn.nodeName==="HTML"?tn.ownerDocument.body:tn).removeChild(a.stateNode),Ue=!0}catch(f){Ie(a,n,f)}else try{tn.removeChild(a.stateNode),Ue=!0}catch(f){Ie(a,n,f)}break;case 18:tn!==null&&(Kn?(t=tn,Av(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Br(t)):Av(tn,a.stateNode));break;case 4:r=tn,u=Kn,tn=a.stateNode.containerInfo,Kn=!0,bi(t,n,a),tn=r,Kn=u;break;case 0:case 11:case 14:case 15:ka(2,a,n),Pe||ka(4,a,n),bi(t,n,a);break;case 1:Pe||(Un(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&Eg(a,n,r)),bi(t,n,a);break;case 21:bi(t,n,a);break;case 22:Pe=(r=Pe)||a.memoizedState!==null,bi(t,n,a),Pe=r;break;case 30:Un(a,n),bi(t,n,a);break;case 7:Pe||Un(a,n),bi(t,n,a);break;default:bi(t,n,a)}}function Bg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Br(t)}catch(a){Ie(n,n.return,a)}}}function Fg(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Br(t)}catch(a){Ie(n,n.return,a)}}function FS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new Lg),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new Lg),n;default:throw Error(s(435,t.tag))}}function bu(t,n){var a=FS(t);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=QS.bind(null,t,r);r.then(u,u)}})}function kn(t,n,a){var r=n.deletions;if(r!==null)for(var u=0;u<r.length;u++){var f=r[u],_=t,E=n,F=E;t:for(;F!==null;){switch(F.tag){case 27:if(Ka(F.type)){tn=F.stateNode,Kn=!1;break t}break;case 5:tn=F.stateNode,Kn=!1;break t;case 3:case 4:tn=F.stateNode.containerInfo,Kn=!0;break t}F=F.return}if(tn===null)throw Error(s(160));Ig(_,E,f),tn=null,Kn=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)Hg(n,t,a),n=n.sibling}var Ai=null;function Hg(t,n,a){var r=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}kn(n,t,a),Xn(t),u&4&&(ka(3,t,t.return),qo(3,t),ka(5,t,t.return));break;case 1:kn(n,t,a),Xn(t),u&512&&(Pe||r===null||Un(r,r.return)),u&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=Ai,kn(n,t,a),Xn(t),u&512&&(Pe||r===null||Un(r,r.return)),u&4)if(u=r!==null?r.memoizedState:null,a=t.memoizedState,r===null)if(a===null)if(t.stateNode===null)if(Tn)t.stateNode=Ev(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":r=u.getElementsByTagName("title")[0],(!r||r[Ye]||r[Ct]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=u.createElement(n),u.head.insertBefore(r,u.querySelector("head > title"))),Ln(r,n,a),r[Ct]=t,Ke(r),n=r;break t;case"link":if(f=Wv("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;case"meta":if(f=Wv("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}r=u.createElement(n),Ln(r,n,a),u.head.appendChild(r);break;default:throw Error(s(468,n))}r[Ct]=t,Ke(r),n=r}t.stateNode=n}else Tn||ed(f,t.type,t.stateNode);else t.stateNode=Yv(f,a,t.memoizedProps);else u!==a?(u===null?(n=r.stateNode,n===null||Pe||n.parentNode.removeChild(n)):u.count--,a===null?Tn||ed(f,t.type,t.stateNode):Yv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&rh(t,t.memoizedProps,r.memoizedProps);break;case 27:kn(n,t,a),Xn(t),u&512&&(Pe||r===null||Un(r,r.return)),r!==null&&u&4&&rh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(f=ki,ki=!1,kn(n,t,a),ki=f,Xn(t),u&512&&(Pe||r===null||Un(r,r.return)),t.flags&32){n=t.stateNode;try{er(n,""),Ue=!0}catch(at){Ie(t,t.return,at)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,rh(t,n,r!==null?r.memoizedProps:n)),u&1024&&(ph=!0);break;case 6:if(kn(n,t,a),Xn(t),u&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Ue=!0}catch(at){Ie(t,t.return,at)}}break;case 3:if(Ue=!1,Hu=null,f=Ai,Ai=nl(n.containerInfo),kn(n,t,a),Ai=f,Xn(t),u&4&&r!==null&&r.memoizedState.isDehydrated)try{Br(n.containerInfo)}catch(at){Ie(t,t.return,at)}ph&&(ph=!1,Gg(t)),Ue=!1;break;case 4:u=ki,ki=Tn,r=om(),f=Ai,Ai=nl(t.stateNode.containerInfo),kn(n,t,a),Xn(t),Ai=f,Ue&&Wo&&(Eu=!0),Ue=r,ki=u;break;case 12:kn(n,t,a),Xn(t);break;case 31:kn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 13:kn(n,t,a),Xn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(wu=Y()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 22:f=t.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var E=Tn,F=Pe,Z=ki;Tn=E||f,ki=Z||f,Pe=F||_,kn(n,t,a),Pe=F,ki=Z,Tn=E,Xn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||Tn||Pe||(n=_||Pe,a=Tn,r=Pe,Tn=f||Tn,Pe=n,Xa(t,2),Tn=a,Pe=r),!f&&ki||gh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,bu(t,a))));break;case 19:kn(n,t,a),Xn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,bu(t,n)));break;case 30:u&512&&(Pe||r===null||Un(r,r.return)),u=om(),f=Wo,_=(a&335544064)===a,E=t.memoizedProps,Wo=_&&ra(E.default,E.update)!=="none",kn(n,t,a),Xn(t),_&&r!==null&&Ue&&(t.flags|=4),Wo=f,Ue=u;break;case 21:break;case 7:u&512&&(Pe||r===null||Un(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:kn(n,t,a),Xn(t)}}function Xn(t){var n=t.flags;if(n&2){try{for(var a,r=t.return;r!==null;){if(bg(r)){a=r;break}r=r.return}r=null;for(var u=t.return;u!==null;){if(ah(u)){var f=u.stateNode;r===null?r=[f]:r.push(f)}if(ih(u))break;u=u.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var E=a.stateNode,F=oh(t);yu(t,F,E,_);break;case 5:var Z=a.stateNode;a.flags&32&&(er(Z,""),a.flags&=-33);var at=oh(t);yu(t,at,Z,_);break;case 3:case 4:var pt=a.stateNode.containerInfo,W=oh(t);lh(t,W,pt,_);break;default:throw Error(s(161))}}catch(et){Ie(t,t.return,et)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function Gg(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;Gg(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Ir=!0,n.reset(),Ir=!1),t=t.sibling}}function xr(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Vg(n,t),n=n.sibling;else Ug(n)}function Vg(t,n){var a=t.alternate;if(a===null)uh(t,!1);else switch(t.tag){case 3:if(mh=Xi=!1,wg(),xr(n,t),!Xi&&!Eu){if(t=Gi,t!==null)for(var r=0;r<t.length;r+=3){a=t[r];var u=t[r+1];Cv(a,t[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),mh=!0}Gi=null;break;case 5:xr(n,t);break;case 4:r=Xi,Xi=!1,xr(n,t),Xi&&(Eu=!0),Xi=r;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?uh(t,!1):xr(n,t));break;case 30:r=Xi,u=wg(),Xi=!1,xr(n,t),Xi&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=sa(f,_),_=sa(a.memoizedProps,_);var E=ra(f.default,f.update);E==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,Zn=0,n=dh(t,a,n,_,E,f,!0),Zn!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Rr(t,t.memoizedProps.onUpdate),Gi=u):u!==null&&(u.push.apply(u,Gi),Gi=u),Xi=(t.flags&32)!==0?!0:r;break;default:xr(n,t)}}function qi(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Og(t,n.alternate,n),n=n.sibling}function Xa(t,n){for(t=t.child;t!==null;){var a=t,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ka(4,a,a.return),Xa(a,r);break;case 1:Un(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&Eg(a,a.return,u),Xa(a,r);break;case 27:(r&2)!==0&&Gv(a.stateNode,a.type,a.memoizedProps);case 5:Un(a,a.return),a.tag!==5&&a.tag!==27||Yo(a),Xa(a,r);break;case 6:Yo(a);break;case 26:Un(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||Pe||u.parentNode.removeChild(u),Xa(a,r);break;case 22:a.memoizedState===null&&Xa(a,r);break;case 30:Un(a,a.return),Xa(a,r);break;case 7:Un(a,a.return);default:Xa(a,r)}t=t.sibling}}function Ri(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,u=t,f=n,_=f.flags,E=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Ri(u,f,a),qo(4,f);break;case 1:if(Ri(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(at){Ie(r,r.return,at)}if(r=f,u=r.updateQueue,u!==null){var F=r.stateNode;try{var Z=u.shared.hiddenCallbacks;if(Z!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Z.length;u++)c0(Z[u],F)}catch(at){Ie(r,r.return,at)}}E&&_&64&&Mg(f),Hi(f,f.return);break;case 27:(a&2)!==0&&Ag(f);case 5:f.tag!==5&&f.tag!==27||Tg(f),Ri(u,f,a),E&&r===null&&_&4&&sh(f),Hi(f,f.return);break;case 6:Tg(f);break;case 26:F=f.stateNode,f.memoizedState!==null||F===null||Tn||ed(nl(F.ownerDocument),f.type,F),Ri(u,f,a),E&&r===null&&_&4&&sh(f),Hi(f,f.return);break;case 12:Ri(u,f,a);break;case 31:Ri(u,f,a),E&&_&4&&Bg(u,f);break;case 13:Ri(u,f,a),E&&_&4&&Fg(u,f);break;case 22:f.memoizedState===null&&Ri(u,f,a),Hi(f,f.return);break;case 30:Ri(u,f,a),Hi(f,f.return);break;case 7:Hi(f,f.return);default:Ri(u,f,a)}n=n.sibling}}function _h(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Uo(a))}function yh(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Uo(t))}function yi(t,n,a,r){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)kg(t,n,a,r),n=n.sibling;else u&&Ng(n)}function kg(t,n,a,r){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Mu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:yi(t,n,a,r),f&2048&&qo(9,n);break;case 1:yi(t,n,a,r);break;case 3:yi(t,n,a,r),u&&mh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Uo(f)));break;case 12:if(f&2048){yi(t,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,E=_.id,F=_.onPostCommit;typeof F=="function"&&F(E,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Z){Ie(n,n.return,Z)}}else yi(t,n,a,r);break;case 31:yi(t,n,a,r);break;case 13:yi(t,n,a,r);break;case 23:break;case 22:_=n.stateNode,E=n.alternate,n.memoizedState!==null?(u&&E!==null&&E.memoizedState===null&&Mu(E),_._visibility&2?yi(t,n,a,r):jo(t,n)):(u&&E!==null&&E.memoizedState!==null&&Mu(n),_._visibility&2?yi(t,n,a,r):(_._visibility|=2,Sr(t,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&_h(E,n);break;case 24:yi(t,n,a,r),f&2048&&yh(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&(Vi(f.child,!0),Vi(n.child,!0))),yi(t,n,a,r);break;default:yi(t,n,a,r)}}function Sr(t,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,E=a,F=r,Z=_.flags;switch(_.tag){case 0:case 11:case 15:Sr(f,_,E,F,u),qo(8,_);break;case 23:break;case 22:var at=_.stateNode;_.memoizedState!==null?at._visibility&2?Sr(f,_,E,F,u):jo(f,_):(at._visibility|=2,Sr(f,_,E,F,u)),u&&Z&2048&&_h(_.alternate,_);break;case 24:Sr(f,_,E,F,u),u&&Z&2048&&yh(_.alternate,_);break;default:Sr(f,_,E,F,u)}n=n.sibling}}function jo(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,r=n,u=r.flags;switch(r.tag){case 22:jo(a,r),u&2048&&_h(r.alternate,r);break;case 24:jo(a,r),u&2048&&yh(r.alternate,r);break;default:jo(a,r)}n=n.sibling}}var Ls=8192;function Os(t,n,a){if(t.subtreeFlags&Ls)for(t=t.child;t!==null;)Xg(t,n,a),t=t.sibling}function Xg(t,n,a){switch(t.tag){case 26:Os(t,n,a),t.flags&Ls&&(t.memoizedState!==null?qM(a,Ai,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Qv(a,t)));break;case 5:Os(t,n,a),t.flags&Ls&&(t=t.stateNode,(n&335544128)===n&&Qv(a,t));break;case 3:case 4:var r=Ai;Ai=nl(t.stateNode.containerInfo),Os(t,n,a),Ai=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Ls,Ls=16777216,Os(t,n,a),Ls=r):Os(t,n,a));break;case 30:if((t.flags&Ls)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var u=t.stateNode;u.paired=null,si===null&&(si=new Map),si.set(r,u)}Os(t,n,a);break;default:Os(t,n,a)}}function qg(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function Zo(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Wg(r,t)}qg(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Yg(t),t=t.sibling}function Yg(t){switch(t.tag){case 0:case 11:case 15:Zo(t),t.flags&2048&&ka(9,t,t.return);break;case 3:Zo(t);break;case 12:Zo(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Au(t)):Zo(t);break;default:Zo(t)}}function Au(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];bn=r,Wg(r,t)}qg(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:ka(8,n,n.return),Au(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Au(n));break;default:Au(n)}t=t.sibling}}function Wg(t,n){for(;bn!==null;){var a=bn;switch(a.tag){case 0:case 11:case 15:ka(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Uo(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,bn=r;else t:for(a=t;bn!==null;){r=bn;var u=r.sibling,f=r.return;if(zg(r),r===a){bn=null;break t}if(u!==null){u.return=f,bn=u;break t}bn=f}}}var HS={getCacheForType:function(t){var n=Cn(cn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Cn(cn).controller.signal}},GS=typeof WeakMap=="function"?WeakMap:Map,Oe=0,qe=null,Se=null,Te=0,ze=0,ri=null,qa=!1,Mr=!1,xh=!1,ma=0,rn=0,Ya=0,Ps=0,Ru=0,oi=0,Er=0,Ko=null,Qn=null,Sh=!1,wu=0,jg=0,Cu=1/0,Du=null,Wa=null,nn=0,wi=null,zs=null,Yi=0,Mh=0,Eh=null,Zg=null,Tr=null,br=null,Ar=null,Qo=0,Nu=null;function li(){return(Oe&2)!==0&&Te!==0?Te&-Te:At.T!==null?Lh():J()}function Kg(){if(oi===0)if((Te&536870912)===0||me){var t=gs;gs<<=1,(gs&3932160)===0&&(gs=262144),oi=t}else oi=536870912;return t=Dn.current,t!==null&&(t.flags|=32),oi}function Rr(t,n){if(n!=null){var a=t.stateNode,r=a.ref;r===null&&(r=a.ref=Dv(sa(t.memoizedProps,a))),br===null&&(br=[]),br.push(n.bind(null,r))}}function Jn(t,n,a){(t===qe&&(ze===2||ze===9)||t.cancelPendingCommit!==null)&&(wr(t,0),ja(t,Te,oi,!1)),vs(t,a),((Oe&2)===0||t!==qe)&&(t===qe&&((Oe&2)===0&&(Ps|=a),rn===4&&ja(t,Te,oi,!1)),Wi(t))}function Qg(t,n,a){if((Oe&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&t.expiredLanes)===0||wa(t,n),u=r?XS(t,n):bh(t,n,!0),f=r;do{if(u===0){Mr&&!r&&ja(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!VS(a)){u=bh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var E=t;u=Ko;var F=E.current.memoizedState.isDehydrated;if(F&&(wr(E,_).flags|=256),_=bh(E,_,!1),_!==2&&_!==6){if(xh&&!F){E.errorRecoveryDisabledLanes|=f,Ps|=f,u=4;break t}f=Qn,Qn=u,f!==null&&(Qn===null?Qn=f:Qn.push.apply(Qn,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){wr(t,0),ja(t,n,0,!0);break}t:{switch(r=t,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:ja(r,n,oi,!qa);break t;case 2:Qn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=wu+300-Y(),10<u)){if(ja(r,n,oi,!qa),ea(r,0,!0)!==0)break t;Yi=n,r.timeoutHandle=Xh(Jg.bind(null,r,a,Qn,Du,Sh,n,oi,Ps,Er,qa,f,"Throttled",-0,0),u);break t}Jg(r,a,Qn,Du,Sh,n,oi,Ps,Er,qa,f,null,-0,0)}}break}while(!0);Wi(t)}function Jg(t,n,a,r,u,f,_,E,F,Z,at,pt,W,et){t.timeoutHandle=-1;var Ut=n.subtreeFlags,jt=(f&335544064)===f;if(pt=null,(jt||Ut&8192||(Ut&16785408)===16785408)&&(pt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ii},si=null,Xg(n,f,pt),jt&&(Ut=pt,jt=t.containerInfo,jt=(jt.nodeType===9?jt:jt.ownerDocument).__reactViewTransition,jt!=null&&(Ut.count++,Ut.waitingForViewTransition=!0,Ut=sl.bind(Ut),jt.finished.then(Ut,Ut))),Ut=(f&62914560)===f?wu-Y():(f&4194048)===f?jg-Y():0,Ut=YM(pt,Ut),Ut!==null)){Yi=f,t.cancelPendingCommit=Ut(rv.bind(null,t,n,f,a,r,u,_,E,F,Z,at,pt,null,W,et)),ja(t,f,_,!Z);return}rv(t,n,f,a,r,u,_,E,F,Z,at,pt)}function VS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!ii(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function ja(t,n,a,r){n=yo(t,n),n&=~Ru,n&=~Ps,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var u=n;0<u;){var f=31-zn(u),_=1<<f;r[f]=-1,u&=~_}a!==0&&Cl(t,a,n)}function Uu(){return(Oe&6)===0?(Jo(0),!1):!0}function Th(){if(Se!==null){if(ze===0)var t=Se.return;else t=Se,ua=Es=null,Uf(t),pr=null,Po=0,t=Se;for(;t!==null;)Sg(t.alternate,t),t=t.return;Se=null}}function wr(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,hM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Yi=0,Th(),qe=t,Se=a=oa(t.current,null),Te=n,ze=0,ri=null,qa=!1,Mr=wa(t,n),xh=!1,Er=oi=Ru=Ps=Ya=rn=0,Qn=Ko=null,Sh=!1,ma=yo(t,n),Hl(),a}function $g(t,n){ce=null,At.H=fu,n===dr||n===Ql?(n=r0(),ze=3):n===yf?(n=r0(),ze=4):ze=n===Wf?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ri=n,Se===null&&(rn=1,hu(t,mi(n,t.current)))}function tv(){var t=Dn.current;return t===null?!0:(Te&4194048)===Te?Bn===null:(Te&62914560)===Te||(Te&536870912)!==0?t===Bn:!1}function ev(){var t=At.H;return At.H=fu,t===null?fu:t}function nv(){var t=At.A;return At.A=HS,t}function Lu(){rn=4,qa||(Te&4194048)!==Te&&Dn.current!==null||(Mr=!0),(Ya&134217727)===0&&(Ps&134217727)===0||qe===null||ja(qe,Te,oi,!1)}function bh(t,n,a){var r=Oe;Oe|=2;var u=ev(),f=nv();(qe!==t||Te!==n)&&(Du=null,wr(t,n)),n=!1;var _=rn;t:do try{if(ze!==0&&Se!==null){var E=Se,F=ri;switch(ze){case 8:Th(),_=6;break t;case 3:case 2:case 9:case 6:Dn.current===null&&(n=!0);var Z=ze;if(ze=0,ri=null,Cr(t,E,F,Z),a&&Mr){_=0;break t}break;default:Z=ze,ze=0,ri=null,Cr(t,E,F,Z)}}kS(),_=rn;break}catch(at){$g(t,at)}while(!0);return n&&t.shellSuspendCounter++,ua=Es=null,Oe=r,At.H=u,At.A=f,Se===null&&(qe=null,Te=0,Hl()),_}function kS(){for(;Se!==null;)iv(Se)}function XS(t,n){var a=Oe;Oe|=2;var r=ev(),u=nv();qe!==t||Te!==n?(Du=null,Cu=Y()+500,wr(t,n)):Mr=wa(t,n);t:do try{if(ze!==0&&Se!==null){n=Se;var f=ri;e:switch(ze){case 1:ze=0,ri=null,Cr(t,n,f,1);break;case 2:case 9:if(a0(f)){ze=0,ri=null,av(n);break}n=function(){ze!==2&&ze!==9||qe!==t||(ze=7),Wi(t)},f.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:a0(f)?(ze=0,ri=null,av(n)):(ze=0,ri=null,Cr(t,n,f,7));break;case 5:var _=null;switch(Se.tag){case 26:_=Se.memoizedState;case 5:case 27:var E=Se;if(_?Zv(_):E.stateNode.complete){ze=0,ri=null;var F=E.sibling;if(F!==null)Se=F;else{var Z=E.return;Z!==null?(Se=Z,Ou(Z)):Se=null}break e}}ze=0,ri=null,Cr(t,n,f,5);break;case 6:ze=0,ri=null,Cr(t,n,f,6);break;case 8:Th(),rn=6;break t;default:throw Error(s(462))}}qS();break}catch(at){$g(t,at)}while(!0);return ua=Es=null,At.H=r,At.A=u,Oe=a,Se!==null?0:(qe=null,Te=0,Hl(),rn)}function qS(){for(;Se!==null&&!ue();)iv(Se)}function iv(t){var n=yg(t.alternate,t,ma);t.memoizedProps=t.pendingProps,n===null?Ou(t):Se=n}function av(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=hg(a,n,n.pendingProps,n.type,void 0,Te);break;case 11:n=hg(a,n,n.pendingProps,n.type.render,n.ref,Te);break;case 5:Uf(n);var r=n;r===En&&(me?(Yl(r),r.tag===5&&r.stateNode!=null&&(We=r.stateNode)):(Yl(r),me=!0));default:Sg(a,n),n=Se=Wm(n,ma),n=yg(a,n,ma)}t.memoizedProps=t.pendingProps,n===null?Ou(t):Se=n}function Cr(t,n,a,r){ua=Es=null,Uf(n),pr=null,Po=0;var u=n.return;try{if(US(t,u,n,a,Te)){rn=1,hu(t,mi(a,t.current)),Se=null;return}}catch(f){if(u!==null)throw Se=u,f;rn=1,hu(t,mi(a,t.current)),Se=null;return}n.flags&32768?(me||r===1?t=!0:Mr||(Te&536870912)!==0?t=!1:(qa=t=!0,(r===2||r===9||r===3||r===6)&&(r=Dn.current,r!==null&&r.tag===13&&(r.flags|=16384))),sv(n,t)):Ou(n)}function Ou(t){var n=t;do{if((n.flags&32768)!==0){sv(n,qa);return}t=n.return;var a=zS(n.alternate,n,ma);if(a!==null){Se=a;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);rn===0&&(rn=5)}function sv(t,n){do{var a=IS(t.alternate,t);if(a!==null){a.flags&=32767,Se=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=a}while(t!==null);rn=6,Se=null}function rv(t,n,a,r,u,f,_,E,F,Z,at,pt){t.cancelPendingCommit=null;do Pu();while(nn!==0);if((Oe&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===qe&&(Se=qe=null,Te=0),zs=n,wi=t,Yi=a,Eh=u,Zg=r,YS(t,n,a,_,E,F,pt)}}function YS(t,n,a,r,u,f,_){var E=n.lanes|n.childLanes;if(Mh=E,E|=rf,zc(t,a,E,r,u,f),br=null,(a&335544064)===a?(Ar=xS(t),r=10262):(Ar=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,JS(Ht,function(){return Ch(),null})):(t.callbackNode=null,t.callbackPriority=0),xu=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null,u=wt.p,wt.p=2,f=Oe,Oe|=4;try{BS(t,n,a)}finally{Oe=f,wt.p=u,At.T=r}}nn=1,xu?Tr=_M(_,t.containerInfo,Ar,Ah,Rh,jS,wh,Ch,WS):(Ah(),Rh(),wh())}function WS(t){if(nn!==0){var n=wi.onRecoverableError;n(t,{componentStack:null})}}function jS(){nn===3&&(nn=0,Vg(zs,wi),nn=4)}function Ah(){if(nn===1){nn=0;var t=wi,n=zs,a=Yi,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=At.T,At.T=null;var u=wt.p;wt.p=2;var f=Oe;Oe|=4;try{Wo=Eu=!1,Hg(n,t,a),a=Gh;var _=Im(t.containerInfo),E=a.focusedElem,F=a.selectionRange;if(_!==E&&E&&E.ownerDocument&&zm(E.ownerDocument.documentElement,E)){if(F!==null&&tf(E)){var Z=F.start,at=F.end;if(at===void 0&&(at=Z),"selectionStart"in E)E.selectionStart=Z,E.selectionEnd=Math.min(at,E.value.length);else{var pt=E.ownerDocument||document,W=pt&&pt.defaultView||window;if(W.getSelection){var et=W.getSelection(),Ut=E.textContent.length,jt=Math.min(F.start,Ut),fe=F.end===void 0?jt:Math.min(F.end,Ut);!et.extend&&jt>fe&&(_=fe,fe=jt,jt=_);var j=Pm(E,jt),G=Pm(E,fe);if(j&&G&&(et.rangeCount!==1||et.anchorNode!==j.node||et.anchorOffset!==j.offset||et.focusNode!==G.node||et.focusOffset!==G.offset)){var $=pt.createRange();$.setStart(j.node,j.offset),et.removeAllRanges(),jt>fe?(et.addRange($),et.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),et.addRange($))}}}}for(pt=[],et=E;et=et.parentNode;)et.nodeType===1&&pt.push({element:et,left:et.scrollLeft,top:et.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<pt.length;E++){var dt=pt[E];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Ir=!!Hh,Gh=Hh=null}finally{Oe=f,wt.p=u,At.T=r}}t.current=n,nn=2}}function Rh(){if(nn===2){nn=0;var t=wi,n=zs,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=At.T,At.T=null;var r=wt.p;wt.p=2;var u=Oe;Oe|=4;try{Og(t,n.alternate,n)}finally{Oe=u,wt.p=r,At.T=a}}nn=3}}function wh(){if(nn===4||nn===3){nn=0;var t=Tr;Tr=null,Fe();var n=wi,a=zs,r=Yi,u=Zg,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?nn=5:(nn=0,zs=wi=null,ov(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(Wa=null),ot(r),a=a.stateNode,Ze&&typeof Ze.onCommitFiberRoot=="function")try{Ze.onCommitFiberRoot(Ae,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=At.T,f=wt.p,wt.p=2,At.T=null;try{for(var _=n.onRecoverableError,E=0;E<u.length;E++){var F=u[E];_(F.value,{componentStack:F.stack})}}finally{At.T=a,wt.p=f}}if(u=br,_=Ar,Ar=null,u!==null&&(br=null,_===null&&(_=[]),t!==null))for(F=0;F<u.length;F++)a=(0,u[F])(_),a!==void 0&&t.finished.finally(a);(Yi&3)!==0&&Pu(),Wi(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Nu?Qo++:(Qo=0,Nu=n):(Qo=0,Nu=null),Jo(0)}}function ov(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Uo(n)))}function Pu(){return Tr!==null&&(Tr.skipTransition(),Tr=null),Ah(),Rh(),wh(),Ch()}function Ch(){if(nn!==5)return!1;var t=wi,n=Mh;Mh=0;var a=ot(Yi),r=At.T,u=wt.p;try{wt.p=32>a?32:a,At.T=null,a=Eh,Eh=null;var f=wi,_=Yi;if(nn=0,zs=wi=null,Yi=0,(Oe&6)!==0)throw Error(s(331));var E=Oe;if(Oe|=4,Yg(f.current),kg(f,f.current,_,a),Oe=E,Jo(0,!1),Ze&&typeof Ze.onPostCommitFiberRoot=="function")try{Ze.onPostCommitFiberRoot(Ae,f)}catch{}return!0}finally{wt.p=u,At.T=r,ov(t,n)}}function lv(t,n,a){n=mi(a,n),n=Yf(t.stateNode,n,2),t=Fa(t,n,2),t!==null&&(vs(t,2),Wi(t))}function Ie(t,n,a){if(t.tag===3)lv(t,t,a);else for(;n!==null;){if(n.tag===3){lv(n,t,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Wa===null||!Wa.has(r))){t=mi(a,t),a=ag(2),r=Fa(n,a,2),r!==null&&(sg(a,r,n,t),vs(r,2),Wi(r));break}}n=n.return}}function Dh(t,n,a){var r=t.pingCache;if(r===null){r=t.pingCache=new GS;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(xh=!0,u.add(a),t=ZS.bind(null,t,n,a),n.then(t,t))}function ZS(t,n,a){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,qe===t&&(Te&a)===a&&((rn===4||rn===3&&(Te&62914560)===Te&&300>Y()-wu)&&(Oe&2)===0?wr(t,0):Ru|=a,Er===Te&&(Er=0)),Wi(t)}function uv(t,n){n===0&&(n=wl()),t=xs(t,n),t!==null&&(vs(t,n),Wi(t))}function KS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),uv(t,a)}function QS(t,n){var a=0;switch(t.tag){case 31:case 13:var r=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),uv(t,a)}function JS(t,n){return Yt(t,n)}var Dr=null,Nr=null,Nh=!1,zu=!1,Uh=!1,Za=0;function Wi(t){t!==Nr&&t.next===null&&(Nr===null?Dr=Nr=t:Nr=Nr.next=t),zu=!0,Nh||(Nh=!0,tM())}function Jo(t,n){if(!Uh&&zu){Uh=!0;do for(var a=!1,r=Dr;r!==null;){if(t!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var _=r.suspendedLanes,E=r.pingedLanes;f=(1<<31-zn(42|t)+1)-1,f&=u&~(_&~E),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,dv(r,f))}else f=Te,f=ea(r,r===qe?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||wa(r,f)||(a=!0,dv(r,f));r=r.next}while(a);Uh=!1}}function $S(){cv()}function cv(){zu=Nh=!1;var t=0;Za!==0&&fM()&&(t=Za);for(var n=Y(),a=null,r=Dr;r!==null;){var u=r.next,f=fv(r,n);f===0?(r.next=null,a===null?Dr=u:a.next=u,u===null&&(Nr=a)):(a=r,(t!==0||(f&3)!==0)&&(zu=!0)),r=u}nn!==0&&nn!==5||Jo(t),Za!==0&&(Za=0)}function fv(t,n){for(var a=t.suspendedLanes,r=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-zn(f),E=1<<_,F=u[_];F===-1?((E&a)===0||(E&r)!==0)&&(u[_]=Pc(E,n)):F<=n&&(t.expiredLanes|=E),f&=~E}if(n=qe,a=Te,a=ea(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,a===0||t===n&&(ze===2||ze===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&_e(r),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||wa(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(r!==null&&_e(r),ot(a)){case 2:case 8:a=_t;break;case 32:a=Ht;break;case 268435456:a=oe;break;default:a=Ht}return r=hv.bind(null,t),a=Yt(a,r),t.callbackPriority=n,t.callbackNode=a,n}return r!==null&&r!==null&&_e(r),t.callbackPriority=2,t.callbackNode=null,2}function hv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Pu()&&t.callbackNode!==a)return null;var r=Te;return r=ea(t,t===qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(Qg(t,r,n),fv(t,Y()),t.callbackNode!=null&&t.callbackNode===a?hv.bind(null,t):null)}function dv(t,n){if(Pu())return null;Qg(t,n,!0)}function tM(){dM(function(){(Oe&6)!==0?Yt(ht,$S):cv()})}function Lh(){if(Za===0){var t=As;t===0&&(t=ms,ms<<=1,(ms&261888)===0&&(ms=256)),Za=t}return Za}function pv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ul(t)}function eM(t,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=pv((u[Lt]||null).action),_=r.submitter;_&&(n=(n=_[Lt]||null)?pv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var E=new zl("action","action",null,r,u);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Za!==0){var F=new FormData(u,_);Gf(a,{pending:!0,data:F,method:u.method,action:f},null,F)}}else typeof f=="function"&&(E.preventDefault(),F=new FormData(u,_),Gf(a,{pending:!0,data:F,method:u.method,action:f},f,F))},currentTarget:u}]})}}for(var Oh=0;Oh<sf.length;Oh++){var Ph=sf[Oh],nM=Ph.toLowerCase(),iM=Ph[0].toUpperCase()+Ph.slice(1);Ti(nM,"on"+iM)}Ti(Hm,"onAnimationEnd"),Ti(Gm,"onAnimationIteration"),Ti(Vm,"onAnimationStart"),Ti("dblclick","onDoubleClick"),Ti("focusin","onFocus"),Ti("focusout","onBlur"),Ti(hS,"onTransitionRun"),Ti(dS,"onTransitionStart"),Ti(pS,"onTransitionCancel"),Ti(km,"onTransitionEnd"),mn("onMouseEnter",["mouseout","mouseover"]),mn("onMouseLeave",["mouseout","mouseover"]),mn("onPointerEnter",["pointerout","pointerover"]),mn("onPointerLeave",["pointerout","pointerover"]),un("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),un("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),un("onBeforeInput",["compositionend","keypress","textInput","paste"]),un("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),un("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),aM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($o));function mv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var r=t[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var E=r[_],F=E.instance,Z=E.currentTarget;if(E=E.listener,F!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=Z;try{f(u)}catch(at){Fl(at)}u.currentTarget=null,f=F}else for(_=0;_<r.length;_++){if(E=r[_],F=E.instance,Z=E.currentTarget,E=E.listener,F!==f&&u.isPropagationStopped())break t;f=E,u.currentTarget=Z;try{f(u)}catch(at){Fl(at)}u.currentTarget=null,f=F}}}}function Me(t,n){var a=n[se];a===void 0&&(a=n[se]=new Set);var r=t+"__bubble";a.has(r)||(gv(n,t,2,!1),a.add(r))}function zh(t,n,a){var r=0;n&&(r|=4),gv(a,t,r,n)}var Iu="_reactListening"+Math.random().toString(36).slice(2);function Ih(t){if(!t[Iu]){t[Iu]=!0,Ca.forEach(function(a){a!=="selectionchange"&&(aM.has(a)||zh(a,!1,t),zh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Iu]||(n[Iu]=!0,zh("selectionchange",!1,n))}}function gv(t,n,a,r){switch(s_(n)){case 2:var u=KM;break;case 8:u=QM;break;default:u=id}a=u.bind(null,n,a,t),u=void 0,!Xc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function Bh(t,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var E=r.stateNode.containerInfo;if(E===u)break;if(_===4)for(_=r.return;_!==null;){var F=_.tag;if((F===3||F===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;E!==null;){if(_=Qt(E),_===null)return;if(F=_.tag,F===5||F===6||F===26||F===27){r=f=_;continue t}E=E.parentNode}}r=r.return}gm(function(){var Z=f,at=Vc(a),pt=[];t:{var W=Xm.get(t);if(W!==void 0){var et=zl,Ut=t;switch(t){case"keypress":if(Ol(a)===0)break t;case"keydown":case"keyup":et=Vx;break;case"focusin":Ut="focus",et=jc;break;case"focusout":Ut="blur",et=jc;break;case"beforeblur":case"afterblur":et=jc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=ym;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=Dx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=Wx;break;case Hm:case Gm:case Vm:et=Lx;break;case km:et=Zx;break;case"scroll":case"scrollend":et=wx;break;case"wheel":et=Qx;break;case"copy":case"cut":case"paste":et=Px;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=Sm;break;case"submit":et=qx;break;case"toggle":case"beforetoggle":et=$x}var jt=(n&4)!==0,fe=!jt&&(t==="scroll"||t==="scrollend"),j=jt?W!==null?W+"Capture":null:W;jt=[];for(var G=Z,$;G!==null;){var dt=G;if($=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||$===null||j===null||(dt=So(G,j),dt!=null&&jt.push(tl(G,dt,$))),fe)break;G=G.return}0<jt.length&&(W=new et(W,Ut,null,a,at),pt.push({event:W,listeners:jt}))}}if((n&7)===0){t:{if(et=t==="mouseover"||t==="pointerover",W=t==="mouseout"||t==="pointerout",et&&a!==Gc&&(Ut=a.relatedTarget||a.fromElement)&&(Qt(Ut)||Ut[ie]))break t;(W||et)&&(Ut=at.window===at?at:(et=at.ownerDocument)?et.defaultView||et.parentWindow:window,W?(et=a.relatedTarget||a.toElement,W=Z,et=et?Qt(et):null,et!==null&&(fe=c(et),jt=et.tag,et!==fe||jt!==5&&jt!==27&&jt!==6)&&(et=null)):(W=null,et=Z),W!==et&&(jt=ym,dt="onMouseLeave",j="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(jt=Sm,dt="onPointerLeave",j="onPointerEnter",G="pointer"),fe=W==null?Ut:Ee(W),$=et==null?Ut:Ee(et),Ut=new jt(dt,G+"leave",W,a,at),Ut.target=fe,Ut.relatedTarget=$,dt=null,Qt(at)===Z&&(jt=new jt(j,G+"enter",et,a,at),jt.target=$,jt.relatedTarget=fe,dt=jt),fe=dt,jt=W&&et?z(W,et,sM):null,W!==null&&vv(pt,Ut,W,jt,!1),et!==null&&fe!==null&&vv(pt,fe,et,jt,!0)))}t:{if(W=Z?Ee(Z):window,et=W.nodeName&&W.nodeName.toLowerCase(),et==="select"||et==="input"&&W.type==="file")var qt=Cm;else if(Rm(W))if(Dm)qt=uS;else{qt=oS;var be=rS}else et=W.nodeName,!et||et.toLowerCase()!=="input"||W.type!=="checkbox"&&W.type!=="radio"?Z&&Hc(Z.elementType)&&(qt=Cm):qt=lS;if(qt&&(qt=qt(t,Z))){wm(pt,qt,a,at);break t}be&&be(t,W,Z)}switch(be=Z?Ee(Z):window,t){case"focusin":(Rm(be)||be.contentEditable==="true")&&(sr=be,ef=Z,Co=null);break;case"focusout":Co=ef=sr=null;break;case"mousedown":nf=!0;break;case"contextmenu":case"mouseup":case"dragend":nf=!1,Bm(pt,a,at);break;case"selectionchange":if(fS)break;case"keydown":case"keyup":Bm(pt,a,at)}var $t;if(Kc)t:{switch(t){case"compositionstart":var ae="onCompositionStart";break t;case"compositionend":ae="onCompositionEnd";break t;case"compositionupdate":ae="onCompositionUpdate";break t}ae=void 0}else ar?bm(t,a)&&(ae="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(ae="onCompositionStart");ae&&(Mm&&a.locale!=="ko"&&(ar||ae!=="onCompositionStart"?ae==="onCompositionEnd"&&ar&&($t=vm()):(Da=at,qc="value"in Da?Da.value:Da.textContent,ar=!0)),be=Bu(Z,ae),0<be.length&&(ae=new xm(ae,t,null,a,at),pt.push({event:ae,listeners:be}),$t?ae.data=$t:($t=Am(a),$t!==null&&(ae.data=$t)))),($t=eS?nS(t,a):iS(t,a))&&(ae=Bu(Z,"onBeforeInput"),0<ae.length&&(be=new xm("onBeforeInput","beforeinput",null,a,at),pt.push({event:be,listeners:ae}),be.data=$t)),eM(pt,t,Z,a,at)}mv(pt,n)})}function tl(t,n,a){return{instance:t,listener:n,currentTarget:a}}function Bu(t,n){for(var a=n+"Capture",r=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=So(t,a),u!=null&&r.unshift(tl(t,u,f)),u=So(t,n),u!=null&&r.push(tl(t,u,f))),t.tag===3)return r;t=t.return}return[]}function sM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function vv(t,n,a,r,u){for(var f=n._reactName,_=[];a!==null&&a!==r;){var E=a,F=E.alternate,Z=E.stateNode;if(E=E.tag,F!==null&&F===r)break;E!==5&&E!==26&&E!==27||Z===null||(F=Z,u?(Z=So(a,f),Z!=null&&_.unshift(tl(a,Z,F))):u||(Z=So(a,f),Z!=null&&_.push(tl(a,Z,F)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var rM=/\r\n?/g,oM=/\u0000|\uFFFD/g;function _v(t){return(typeof t=="string"?t:""+t).replace(rM,`
`).replace(oM,"")}function yv(t,n){return n=_v(n),_v(t)===n}function Be(t,n,a,r,u,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||er(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&er(t,""+r);else return;break;case"className":Nl(t,"class",r);break;case"tabIndex":Nl(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Nl(t,a,r);break;case"style":pm(t,r,f);return;case"data":if(n!=="object"){Nl(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ul(r),t.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Be(t,n,"name",u.name,u,null),Be(t,n,"formEncType",u.formEncType,u,null),Be(t,n,"formMethod",u.formMethod,u,null),Be(t,n,"formTarget",u.formTarget,u,null)):(Be(t,n,"encType",u.encType,u,null),Be(t,n,"method",u.method,u,null),Be(t,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(a);break}r=Ul(r),t.setAttribute(a,r);break;case"onClick":r!=null&&(t.onclick=Ii);return;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}a=Ul(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":r===!0?t.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(a,r):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(a,r):t.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(a):t.setAttribute(a,r);break;case"popover":Me("beforetoggle",t),Me("toggle",t),Dl(t,"popover",r);break;case"xlinkActuate":ia(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":ia(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":ia(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":ia(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":ia(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":ia(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":ia(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":ia(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":ia(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Dl(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Ax.get(a)||a,Dl(t,a,r);else return}Ue=!0}function Fh(t,n,a,r,u,f){switch(a){case"style":pm(t,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof r=="string")er(t,r);else if(typeof r=="number"||typeof r=="bigint")er(t,""+r);else return;break;case"onScroll":r!=null&&Me("scroll",t);return;case"onScrollEnd":r!=null&&Me("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ii);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Xe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[Lt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof r=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,r,u);break t}Ue=!0,a in t?t[a]=r:r===!0?t.setAttribute(a,""):Dl(t,a,r)}return}Ue=!0}function Ln(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Me("error",t),Me("load",t);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,f,_,a,null)}}u&&Be(t,n,"srcSet",a.srcSet,a,null),r&&Be(t,n,"src",a.src,a,null);return;case"input":Me("invalid",t);var E=f=_=u=null,F=null,Z=null;for(r in a)if(a.hasOwnProperty(r)){var at=a[r];if(at!=null)switch(r){case"name":u=at;break;case"type":_=at;break;case"checked":F=at;break;case"defaultChecked":Z=at;break;case"value":f=at;break;case"defaultValue":E=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:Be(t,n,r,at,a,null)}}cm(t,f,E,F,Z,_,u,!1);return;case"select":Me("invalid",t),r=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(E=a[u],E!=null))switch(u){case"value":f=E;break;case"defaultValue":_=E;break;case"multiple":r=E;default:Be(t,n,u,E,a,null)}n=f,a=_,t.multiple=!!r,n!=null?tr(t,!!r,n,!1):a!=null&&tr(t,!!r,a,!0);return;case"textarea":Me("invalid",t),f=u=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(E=a[_],E!=null))switch(_){case"value":r=E;break;case"defaultValue":u=E;break;case"children":f=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Be(t,n,_,E,a,null)}hm(t,r,u,f);return;case"option":for(F in a)if(a.hasOwnProperty(F)&&(r=a[F],r!=null))switch(F){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Be(t,n,F,r,a,null)}return;case"dialog":Me("beforetoggle",t),Me("toggle",t),Me("cancel",t),Me("close",t);break;case"iframe":case"object":Me("load",t);break;case"video":case"audio":for(r=0;r<$o.length;r++)Me($o[r],t);break;case"image":Me("error",t),Me("load",t);break;case"details":Me("toggle",t);break;case"embed":case"source":case"link":Me("error",t),Me("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Z in a)if(a.hasOwnProperty(Z)&&(r=a[Z],r!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Be(t,n,Z,r,a,null)}return;default:if(Hc(n)){for(at in a)a.hasOwnProperty(at)&&(r=a[at],r!==void 0&&Fh(t,n,at,r,a,void 0));return}}for(E in a)a.hasOwnProperty(E)&&(r=a[E],r!=null&&Be(t,n,E,r,a,null))}var lM={};function uM(t,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,E=null,F=null,Z=null,at=null;for(et in a){var pt=a[et];if(a.hasOwnProperty(et)&&pt!=null)switch(et){case"checked":break;case"value":break;case"defaultValue":F=pt;default:r.hasOwnProperty(et)||Be(t,n,et,null,r,pt)}}for(var W in r){var et=r[W];if(pt=a[W],r.hasOwnProperty(W)&&(et!=null||pt!=null))switch(W){case"type":et!==pt&&(Ue=!0),f=et;break;case"name":et!==pt&&(Ue=!0),u=et;break;case"checked":et!==pt&&(Ue=!0),Z=et;break;case"defaultChecked":et!==pt&&(Ue=!0),at=et;break;case"value":et!==pt&&(Ue=!0),_=et;break;case"defaultValue":et!==pt&&(Ue=!0),E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,n));break;default:et!==pt&&Be(t,n,W,et,r,pt)}}Bc(t,_,E,F,Z,at,f,u);return;case"select":et=_=E=W=null;for(f in a)if(F=a[f],a.hasOwnProperty(f)&&F!=null)switch(f){case"value":break;case"multiple":et=F;default:r.hasOwnProperty(f)||Be(t,n,f,null,r,F)}for(u in r)if(f=r[u],F=a[u],r.hasOwnProperty(u)&&(f!=null||F!=null))switch(u){case"value":f!==F&&(Ue=!0),W=f;break;case"defaultValue":f!==F&&(Ue=!0),E=f;break;case"multiple":f!==F&&(Ue=!0),_=f;default:f!==F&&Be(t,n,u,f,r,F)}n=E,a=_,r=et,W!=null?tr(t,!!a,W,!1):!!r!=!!a&&(n!=null?tr(t,!!a,n,!0):tr(t,!!a,a?[]:"",!1));return;case"textarea":et=W=null;for(E in a)if(u=a[E],a.hasOwnProperty(E)&&u!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Be(t,n,E,null,r,u)}for(_ in r)if(u=r[_],f=a[_],r.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Ue=!0),W=u;break;case"defaultValue":u!==f&&(Ue=!0),et=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Be(t,n,_,u,r,f)}fm(t,W,et);return;case"option":for(var Ut in a)if(W=a[Ut],a.hasOwnProperty(Ut)&&W!=null&&!r.hasOwnProperty(Ut))switch(Ut){case"selected":t.selected=!1;break;default:Be(t,n,Ut,null,r,W)}for(F in r)if(W=r[F],et=a[F],r.hasOwnProperty(F)&&W!==et&&(W!=null||et!=null))switch(F){case"selected":W!==et&&(Ue=!0),t.selected=W&&typeof W!="function"&&typeof W!="symbol";break;default:Be(t,n,F,W,r,et)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var jt in a)W=a[jt],a.hasOwnProperty(jt)&&W!=null&&!r.hasOwnProperty(jt)&&Be(t,n,jt,null,r,W);for(Z in r)if(W=r[Z],et=a[Z],r.hasOwnProperty(Z)&&W!==et&&(W!=null||et!=null))switch(Z){case"children":case"dangerouslySetInnerHTML":if(W!=null)throw Error(s(137,n));break;default:Be(t,n,Z,W,r,et)}return;default:if(Hc(n)){for(var fe in a)W=a[fe],a.hasOwnProperty(fe)&&W!==void 0&&!r.hasOwnProperty(fe)&&Fh(t,n,fe,void 0,r,W);for(at in r)W=r[at],et=a[at],!r.hasOwnProperty(at)||W===et||W===void 0&&et===void 0||Fh(t,n,at,W,r,et);return}}for(var j in a)W=a[j],a.hasOwnProperty(j)&&W!=null&&!r.hasOwnProperty(j)&&Be(t,n,j,null,r,W);for(pt in r)W=r[pt],et=a[pt],!r.hasOwnProperty(pt)||W===et||W==null&&et==null||Be(t,n,pt,W,r,et)}function xv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function cM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,_=u.initiatorType,E=u.duration;if(f&&E&&xv(_)){for(_=0,E=u.responseEnd,r+=1;r<a.length;r++){var F=a[r],Z=F.startTime;if(Z>E)break;var at=F.transferSize,pt=F.initiatorType;at&&xv(pt)&&(F=F.responseEnd,_+=at*(F<E?1:(E-Z)/(F-Z)))}if(--r,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Hh=null,Gh=null;function el(t){return t.nodeType===9?t:t.ownerDocument}function Sv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Ev(t,n,a,r){return a=el(a).createElement(t),a[Ct]=r,a[Lt]=n,Ln(a,t,n),Ke(a),a}function Vh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var kh=null;function fM(){var t=window.event;return t&&t.type==="popstate"?t===kh?!1:(kh=t,!0):(kh=null,!1)}var Xh=typeof setTimeout=="function"?setTimeout:void 0,hM=typeof clearTimeout=="function"?clearTimeout:void 0,Tv=typeof Promise=="function"?Promise:void 0,bv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Xh,dM=typeof queueMicrotask=="function"?queueMicrotask:typeof Tv<"u"?function(t){return Tv.resolve(null).then(t).catch(pM)}:Xh;function pM(t){setTimeout(function(){throw t})}function Ka(t){return t==="head"}function Av(t,n){var a=n,r=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){t.removeChild(u),Br(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")Jh(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Jh(a);for(var f=a.firstChild;f;){var _=f.nextSibling,E=f.nodeName;f[Ye]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&Jh(t.ownerDocument.body);a=u}while(a);Br(n)}function Rv(t,n){var a=t;t=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=r}while(a)}function wv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var u=r=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Cv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function mM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function qh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return mM(n,a,t)}function gM(t){return t.documentElement.clientHeight}function vM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function _M(t,n,a,r,u,f,_,E,F){var Z=n.nodeType===9?n:n.ownerDocument;try{var at=Z.startViewTransition({update:function(){var W=Z.defaultView,et=W.navigation&&W.navigation.transition,Ut=Z.fonts.status;r();var jt=[];if(Ut==="loaded"&&(gM(Z),Z.fonts.status==="loading"&&jt.push(Z.fonts.ready)),Ut=jt.length,t!==null)for(var fe=t.suspenseyImages,j=0,G=0;G<fe.length;G++){var $=fe[G];if(!$.complete){var dt=$.getBoundingClientRect();if(0<dt.bottom&&0<dt.right&&dt.top<W.innerHeight&&dt.left<W.innerWidth){if(j+=Kv($),j>Gu){jt.length=Ut;break}$=new Promise(vM.bind($)),jt.push($)}}}if(0<jt.length)return W=Promise.race([Promise.all(jt),new Promise(function(qt){return setTimeout(qt,500)})]).then(u,u),(et?Promise.allSettled([et.finished,W]):W).then(f,f);if(u(),et)return et.finished.then(f,f);f()},types:a});Z.__reactViewTransition=at;var pt=[];return at.ready.then(function(){for(var W=Z.documentElement.getAnimations({subtree:!0}),et=0;et<W.length;et++){var Ut=W[et],jt=Ut.effect,fe=jt.pseudoElement;if(fe!=null&&fe.startsWith("::view-transition")){pt.push(Ut),Ut=jt.getKeyframes();for(var j=fe=void 0,G=!0,$=0;$<Ut.length;$++){var dt=Ut[$],qt=dt.width;if(fe===void 0)fe=qt;else if(fe!==qt){G=!1;break}if(qt=dt.height,j===void 0)j=qt;else if(j!==qt){G=!1;break}delete dt.width,delete dt.height,dt.transform==="none"&&delete dt.transform}G&&fe!==void 0&&j!==void 0&&(jt.setKeyframes(Ut),G=getComputedStyle(jt.target,jt.pseudoElement),G.width!==fe||G.height!==j)&&(G=Ut[0],G.width=fe,G.height=j,G=Ut[Ut.length-1],G.width=fe,G.height=j,jt.setKeyframes(Ut))}}_()},function(W){Z.__reactViewTransition===at&&(Z.__reactViewTransition=null);try{if(typeof W=="object"&&W!==null)switch(W.name){case"InvalidStateError":(W.message==="View transition was skipped because document visibility state is hidden."||W.message==="Skipping view transition because document visibility state has become hidden."||W.message==="Skipping view transition because viewport size changed."||W.message==="Transition was aborted because of invalid state")&&(W=null)}W!==null&&F(W)}finally{r(),u(),_()}}),at.finished.finally(function(){for(var W=0;W<pt.length;W++)pt[W].cancel();Z.__reactViewTransition===at&&(Z.__reactViewTransition=null),E()}),at}catch{return r(),u(),_(),null}}function Is(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Is.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Is.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),r=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&r.push(a[u])}return r},Is.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Dv(t){return{name:t,group:new Is("group",t),imagePair:new Is("image-pair",t),old:new Is("old",t),new:new Is("new",t)}}function ui(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ui.prototype.addEventListener=function(t,n,a){var r=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Uv(f,t,n,a)===-1){var _=this,E=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(E=function(F){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,F):n.handleEvent(F)}),r!==null&&(u=_.removeEventListener.bind(_,t,n,a),r.addEventListener("abort",u,{once:!0}),u=r.removeEventListener.bind(r,"abort",u)),r=Ur(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:E,cleanup:u}),g(this._fragmentFiber.child,!1,yM,t,E,r)}this._eventListeners=f}};function yM(t,n,a,r){return M(t).addEventListener(n,a,r),!1}ui.prototype.removeEventListener=function(t,n,a){var r=this._eventListeners;if(r!==null&&(n=Uv(r,t,n,a),n!==-1)){var u=r[n];a=u.attachedListener;var f=u.cleanup;u=Ur(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,xM,t,a,u),r.splice(n,1),f!==null&&f()}};function xM(t,n,a,r){return M(t).removeEventListener(n,a,r),!1}function Ur(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Nv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Uv(t,n,a,r){if(t.length===0)return-1;r=Nv(r);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Nv(f.optionsOrUseCapture)===r)return u}return-1}ui.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];r.addEventListener(f.type,f.attachedListener,Ur(f.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],r.removeEventListener(f.type,f.attachedListener,Ur(f.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},ui.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Lv,t,void 0,void 0)};function Lv(t,n){return t.tag===6?!1:(t=M(t),UM(t,n))}ui.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,Yh,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Lv(n[a],t);a--);};function Yh(t,n){return n.push(t),!1}ui.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=el(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,SM,t,void 0,void 0))};function SM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}ui.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,MM,t,void 0,void 0)};function MM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}ui.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,EM,t,void 0,void 0);for(var a=n=0;a<Ci.length;a++){var r=Ci[a];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ci[n++]=r}Ci.length=n}};function EM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Ci=[],Wh=!1;function TM(t,n,a){Ci.push({fragmentInstance:t,observer:n,instance:a}),Wh||(Wh=!0,LM(function(){Wh=!1;var r=Ci;Ci=[];for(var u=0;u<r.length;u++){var f=r[u];f.observer.unobserve(f.instance)}}))}ui.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,bM,t,void 0,void 0),t};function bM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}ui.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},ui.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,Yh,a,void 0,void 0);var r=M(n);if(a.length===0){if(a=r,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=r=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=b(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),E=u.compareDocumentPosition(t),F=_&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||f&&u===t||F||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||AM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function AM(t,n,a,r,u){var f=Qt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=z(a,f,I),n===null?n=!1:(g(n,!0,L,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=z(r,f,I),n===null?n=!1:(g(n,!0,w,f,r),f=x,U=x=null,n=f!==null)),n):!1}function Ov(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ui.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];g(this._fragmentFiber.child,!1,Yh,n,void 0,void 0);var a=t!==!1;if(n.length===0){var r=b(this._fragmentFiber);if(r=a?r[1]||r[0]||y(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=M(r),Ov(t,a);return}if(r=M(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var u=n[r];u.tag===6?(u=M(u),Ov(u,a)):M(u).scrollIntoView(t),r+=a?-1:1}};function RM(t,n){return t=M(t),Pv(t,n),!1}function Pv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function zv(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.addEventListener(u.type,u.attachedListener,Ur(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,E=0;E<Ci.length;E++){var F=Ci[E];(F.fragmentInstance!==n||F.observer!==f||F.instance!==t)&&(Ci[_++]=F)}Ci.length=_,f.observe(t)}),Pv(t,n))}function wM(t,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r];t.removeEventListener(u.type,u.attachedListener,Ur(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?TM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function jh(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":jh(a),xe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function CM(t,n,a,r){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=xi(t.nextSibling),t===null)break}return null}function DM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=xi(t.nextSibling),t===null))return null;return t}function Iv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=xi(t.nextSibling),t===null))return null;return t}function Zh(t){return t.data==="$?"||t.data==="$~"}function Kh(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function NM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function xi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Qh=null;function Bv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return xi(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Fv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function UM(t,n){function a(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return r}function LM(t){bv(function(){bv(function(n){return t(n)})})}function Hv(t,n,a){switch(n=el(a),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function Gv(t,n,a){for(var r in a){var u=a[r];a.hasOwnProperty(r)&&u!=null&&Be(t,n,r,null,lM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ii&&(t.onclick=null),xe(t)}function Jh(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);xe(t)}var Si=new Map,Vv=new Set;function nl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var ga=wt.d;wt.d={f:OM,r:PM,D:zM,C:IM,L:BM,m:FM,X:GM,S:HM,M:VM};function OM(){var t=ga.f(),n=Uu();return t||n}function PM(t){var n=$e(t);n!==null&&n.tag===5&&n.type==="form"?X0(n):ga.r(t)}var Lr=typeof document>"u"?null:document;function kv(t,n,a){var r=Lr;if(r&&typeof n=="string"&&n){var u=di(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Vv.has(u)||(Vv.add(u),t={rel:t,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Ln(n,"link",t),Ke(n),r.head.appendChild(n)))}}function zM(t){ga.D(t),kv("dns-prefetch",t,null)}function IM(t,n){ga.C(t,n),kv("preconnect",t,n)}function BM(t,n,a){ga.L(t,n,a);var r=Lr;if(r&&t&&n){var u='link[rel="preload"][as="'+di(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+di(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+di(a.imageSizes)+'"]')):u+='[href="'+di(t)+'"]';var f=u;switch(n){case"style":f=Or(t);break;case"script":f=Pr(t)}if(!(Si.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Si.set(f,t),r.querySelector(u)!==null||n==="style"&&r.querySelector(il(f))||n==="script"&&r.querySelector(al(f))))){var _=r.createElement("link");Ln(_,"link",t),n==="style"&&(_[ke]=!0,_.onload=_.onerror=function(){In(_)}),Ke(_),r.head.appendChild(_)}}}function FM(t,n){ga.m(t,n);var a=Lr;if(a&&t){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+di(r)+'"][href="'+di(t)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Pr(t)}if(!Si.has(f)&&(t=P({rel:"modulepreload",href:t},n),Si.set(f,t),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(al(f)))return}r=a.createElement("link"),Ln(r,"link",t),Ke(r),a.head.appendChild(r)}}}function HM(t,n,a){ga.S(t,n,a);var r=Lr;if(r&&t){var u=Mn(r).hoistableStyles,f=Or(t);n=n||"default";var _=u.get(f);if(!_){var E={loading:0,preload:null};if(_=r.querySelector(il(f)))E.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Si.get(f))&&$h(t,a);var F=_=r.createElement("link");Ke(F),Ln(F,"link",t),F._p=new Promise(function(Z,at){F.onload=Z,F.onerror=at}),F.addEventListener("load",function(){E.loading|=1}),F.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Fu(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:E},u.set(f,_)}}}function GM(t,n){ga.X(t,n);var a=Lr;if(a&&t){var r=Mn(a).hoistableScripts,u=Pr(t),f=r.get(u);f||(f=a.querySelector(al(u)),f||(t=P({src:t,async:!0},n),(n=Si.get(u))&&td(t,n),f=a.createElement("script"),Ke(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function VM(t,n){ga.M(t,n);var a=Lr;if(a&&t){var r=Mn(a).hoistableScripts,u=Pr(t),f=r.get(u);f||(f=a.querySelector(al(u)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Si.get(u))&&td(t,n),f=a.createElement("script"),Ke(f),Ln(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function Xv(t,n,a,r){var u=(u=O.current)?nl(u):null;if(!u)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Or(a.href),n=Mn(u).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Or(a.href);var f=Mn(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(il(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Si.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Si.set(t,f)),kM(u,t,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Pr(a),n=Mn(u).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function Or(t){return'href="'+di(t)+'"'}function il(t){return'link[rel="stylesheet"]['+t+"]"}function qv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function kM(t,n,a,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[ke]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[ke]=!0,n.onload=n.onerror=In.bind(null,n),Ln(n,"link",a),Ke(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function Pr(t){return'[src="'+di(t)+'"]'}function al(t){return"script[async]"+t}function Yv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+di(a.href)+'"]');if(r)return n.instance=r,Ke(r),r;var u=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ke(r),Ln(r,"style",u),Fu(r,a.precedence,t),n.instance=r;case"stylesheet":u=Or(a.href);var f=t.querySelector(il(u));if(f)return n.state.loading|=4,n.instance=f,Ke(f),f;r=qv(a),(u=Si.get(u))&&$h(r,u),f=(t.ownerDocument||t).createElement("link"),Ke(f);var _=f;return _._p=new Promise(function(E,F){_.onload=E,_.onerror=F}),Ln(f,"link",r),n.state.loading|=4,Fu(f,a.precedence,t),n.instance=f;case"script":return f=Pr(a.src),(u=t.querySelector(al(f)))?(n.instance=u,Ke(u),u):(r=a,(u=Si.get(f))&&(r=P({},a),td(r,u)),t=t.ownerDocument||t,u=t.createElement("script"),Ke(u),Ln(u,"link",r),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Fu(r,a.precedence,t));return n.instance}function Fu(t,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,_=0;_<r.length;_++){var E=r[_];if(E.dataset.precedence===n)f=E;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function $h(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function td(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Hu=null;function Wv(t,n,a){if(Hu===null){var r=new Map,u=Hu=new Map;u.set(a,r)}else u=Hu,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(t))return r;for(r.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ye]||f[Ct]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var E=r.get(_);E?E.push(f):r.set(_,[f])}}return r}function ed(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function XM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function jv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Zv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Kv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Qv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Kv(n),t.suspenseyImages.push(n)),t=WM.bind(t),n.decode().then(t,t))}function qM(t,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Or(r.href),f=n.querySelector(il(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=sl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,Ke(f);return}f=n.ownerDocument||n,r=qv(r),(u=Si.get(u))&&$h(r,u),f=f.createElement("link"),Ke(f);var _=f;_._p=new Promise(function(E,F){_.onload=E,_.onerror=F}),Ln(f,"link",r),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=sl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gu=0;function YM(t,n){return t.stylesheets&&t.count===0&&ku(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var r=setTimeout(function(){if(t.stylesheets&&ku(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Gu===0&&(Gu=62500*cM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ku(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Gu?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function Jv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ku(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function sl(){this.count--,Jv(this)}function WM(){this.imgCount--,Jv(this)}var Vu=null;function ku(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Vu=new Map,n.forEach(jM,t),Vu=null,sl.call(t))}function jM(t,n){if(!(n.state.loading&4)){var a=Vu.get(t);if(a)var r=a.get(null);else{a=new Map,Vu.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,u),a.set(_,u),this.count++,r=sl.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var zr={$$typeof:ut,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ZM(t,n,a,r,u,f,_,E,F){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xo(0),this.hiddenUpdates=xo(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=F,this.transitionTypes=null,this.incompleteTransitions=new Map}function $v(t,n,a,r,u,f,_,E,F,Z,at,pt){return t=new ZM(t,n,a,_,F,Z,at,pt,E),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),t.current=f,f.stateNode=t,n=gf(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},xf(f),t}function t_(t){return t?(t=lr,t):lr}function e_(t,n,a,r,u,f){u=t_(u),r.context===null?r.context=u:r.pendingContext=u,r=Ba(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Fa(t,r,n),a!==null&&(Jn(a,t,n),zo(a,t,n))}function n_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function nd(t,n){n_(t,n),(t=t.alternate)&&n_(t,n)}function i_(t){if(t.tag===13||t.tag===31){var n=xs(t,67108864);n!==null&&Jn(n,t,67108864),nd(t,67108864)}}function a_(t){if(t.tag===13||t.tag===31){var n=li();n=rt(n);var a=xs(t,n);a!==null&&Jn(a,t,n),nd(t,n)}}var Ir=!0;function KM(t,n,a,r){var u=At.T;At.T=null;var f=wt.p;try{wt.p=2,id(t,n,a,r)}finally{wt.p=f,At.T=u}}function QM(t,n,a,r){var u=At.T;At.T=null;var f=wt.p;try{wt.p=8,id(t,n,a,r)}finally{wt.p=f,At.T=u}}function id(t,n,a,r){if(Ir){var u=ad(r);if(u===null)Bh(t,n,r,Xu,a),r_(t,r);else if($M(u,t,n,a,r))r.stopPropagation();else if(r_(t,r),n&4&&-1<JM.indexOf(t)){for(;u!==null;){var f=$e(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=zi(f.pendingLanes);if(_!==0){var E=f;for(E.pendingLanes|=2,E.entangledLanes|=2;_;){var F=1<<31-zn(_);E.entanglements[1]|=F,_&=~F}Wi(f),(Oe&6)===0&&(Cu=Y()+500,Jo(0))}}break;case 31:case 13:E=xs(f,2),E!==null&&Jn(E,f,2),Uu(),nd(f,2)}if(f=ad(r),f===null&&Bh(t,n,r,Xu,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Bh(t,n,r,null,a)}}function ad(t){return t=Vc(t),sd(t)}var Xu=null;function sd(t){if(Xu=null,t=Qt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Xu=t,null}function s_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ft()){case ht:return 2;case _t:return 8;case Ht:case Vt:return 32;case oe:return 268435456;default:return 32}default:return 32}}var rd=!1,Qa=null,Ja=null,$a=null,rl=new Map,ol=new Map,ts=[],JM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function r_(t,n){switch(t){case"focusin":case"focusout":Qa=null;break;case"dragenter":case"dragleave":Ja=null;break;case"mouseover":case"mouseout":$a=null;break;case"pointerover":case"pointerout":rl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ol.delete(n.pointerId)}}function ll(t,n,a,r,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=$e(n),n!==null&&i_(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function $M(t,n,a,r,u){switch(n){case"focusin":return Qa=ll(Qa,t,n,a,r,u),!0;case"dragenter":return Ja=ll(Ja,t,n,a,r,u),!0;case"mouseover":return $a=ll($a,t,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return rl.set(f,ll(rl.get(f)||null,t,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,ol.set(f,ll(ol.get(f)||null,t,n,a,r,u)),!0}return!1}function o_(t){var n=Qt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){a_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Tt(t.priority,function(){a_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qu(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=ad(t.nativeEvent);if(a===null){a=t.nativeEvent;var r=new a.constructor(a.type,a);Gc=r,a.target.dispatchEvent(r),Gc=null}else return n=$e(a),n!==null&&i_(n),t.blockedOn=a,!1;n.shift()}return!0}function l_(t,n,a){qu(t)&&a.delete(n)}function t1(){rd=!1,Qa!==null&&qu(Qa)&&(Qa=null),Ja!==null&&qu(Ja)&&(Ja=null),$a!==null&&qu($a)&&($a=null),rl.forEach(l_),ol.forEach(l_)}function Yu(t,n){t.blockedOn===n&&(t.blockedOn=null,rd||(rd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,t1)))}var Wu=null;function u_(t){Wu!==t&&(Wu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Wu===t&&(Wu=null);for(var n=0;n<t.length;n+=3){var a=t[n],r=t[n+1],u=t[n+2];if(typeof r!="function"){if(sd(r||a)===null)continue;break}var f=$e(a);f!==null&&(t.splice(n,3),n-=3,Gf(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function Br(t){function n(F){return Yu(F,t)}Qa!==null&&Yu(Qa,t),Ja!==null&&Yu(Ja,t),$a!==null&&Yu($a,t),rl.forEach(n),ol.forEach(n);for(var a=0;a<ts.length;a++){var r=ts[a];r.blockedOn===t&&(r.blockedOn=null)}for(;0<ts.length&&(a=ts[0],a.blockedOn===null);)o_(a),a.blockedOn===null&&ts.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],_=u[Lt]||null;if(typeof f=="function")_||u_(a);else if(_){var E=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[Lt]||null)E=_.formAction;else if(sd(u)!==null)continue}else E=_.action;typeof E=="function"?a[r+1]=E:(a.splice(r,3),r-=3),u_(a)}}}function c_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function od(t){this._internalRoot=t}ju.prototype.render=od.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=li();e_(a,r,t,n,null,null)},ju.prototype.unmount=od.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;e_(t.current,2,null,t,null,null),Uu(),n[ie]=null}};function ju(t){this._internalRoot=t}ju.prototype.unstable_scheduleHydration=function(t){if(t){var n=J();t={blockedOn:null,target:t,priority:n};for(var a=0;a<ts.length&&n!==0&&n<ts[a].priority;a++);ts.splice(a,0,t),a===0&&o_(t)}};var f_=e.version;if(f_!=="19.3.1")throw Error(s(527,f_,"19.3.1"));wt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var e1={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zu.isDisabled&&Zu.supportsFiber)try{Ae=Zu.inject(e1),Ze=Zu}catch{}}return cl.createRoot=function(t,n){if(!l(t))throw Error(s(299));var a=!1,r="",u=tg,f=eg,_=ng;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=$v(t,1,!1,null,null,a,r,null,u,f,_,c_),t[ie]=n.current,Ih(t),new od(n)},cl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(s(299));var r=!1,u="",f=tg,_=eg,E=ng,F=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(E=a.onRecoverableError),a.formState!==void 0&&(F=a.formState)),n=$v(t,1,!0,n,a??null,r,u,F,f,_,E,c_),n.context=t_(null),a=n.current,r=li(),r=rt(r),u=Ba(r),u.callback=null,Fa(a,u,r),a=r,n.current.lanes=a,vs(n,a),Wi(n),t[ie]=n.current,Ih(t),new ju(n)},cl.version="19.3.1",cl}var S_;function d1(){if(S_)return cd.exports;S_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),cd.exports=h1(),cd.exports}var p1=d1();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Hp="172",m1=0,M_=1,g1=2,zy=1,Iy=2,Ma=3,ds=0,ti=1,Ea=2,fs=0,no=1,E_=2,T_=3,b_=4,v1=5,qs=100,_1=101,y1=102,x1=103,S1=104,M1=200,E1=201,T1=202,b1=203,Kd=204,Qd=205,A1=206,R1=207,w1=208,C1=209,D1=210,N1=211,U1=212,L1=213,O1=214,Jd=0,$d=1,tp=2,ro=3,ep=4,np=5,ip=6,ap=7,By=0,P1=1,z1=2,hs=0,I1=1,B1=2,F1=3,Fy=4,H1=5,G1=6,V1=7,Hy=300,oo=301,lo=302,sp=303,rp=304,Uc=306,Zs=1e3,Ws=1001,op=1002,Pi=1003,k1=1004,Qu=1005,Zi=1006,pd=1007,js=1008,Ra=1009,Gy=1010,Vy=1011,Sl=1012,Gp=1013,Ks=1014,Ta=1015,Ml=1016,Vp=1017,kp=1018,uo=1020,ky=35902,Xy=1021,qy=1022,Oi=1023,Yy=1024,Wy=1025,io=1026,co=1027,jy=1028,Xp=1029,Zy=1030,qp=1031,Yp=1033,Sc=33776,Mc=33777,Ec=33778,Tc=33779,lp=35840,up=35841,cp=35842,fp=35843,hp=36196,dp=37492,pp=37496,mp=37808,gp=37809,vp=37810,_p=37811,yp=37812,xp=37813,Sp=37814,Mp=37815,Ep=37816,Tp=37817,bp=37818,Ap=37819,Rp=37820,wp=37821,bc=36492,Cp=36494,Dp=36495,Ky=36283,Np=36284,Up=36285,Lp=36286,X1=3200,q1=3201,Qy=0,Y1=1,us="",Yn="srgb",fo="srgb-linear",wc="linear",Ge="srgb",Fr=7680,A_=519,W1=512,j1=513,Z1=514,Jy=515,K1=516,Q1=517,J1=518,$1=519,R_=35044,w_="300 es",ba=2e3,Cc=2001;class go{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(i)===-1&&s[e].push(i)}hasEventListener(e,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[e]!==void 0&&s[e].indexOf(i)!==-1}removeEventListener(e,i){if(this._listeners===void 0)return;const l=this._listeners[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const s=this._listeners[e.type];if(s!==void 0){e.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],md=Math.PI/180,Op=180/Math.PI;function El(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[i&63|128]+Fn[i>>8&255]+"-"+Fn[i>>16&255]+Fn[i>>24&255]+Fn[s&255]+Fn[s>>8&255]+Fn[s>>16&255]+Fn[s>>24&255]).toLowerCase()}function ve(o,e,i){return Math.max(e,Math.min(i,o))}function tE(o,e){return(o%e+e)%e}function gd(o,e,i){return(1-i)*o+i*e}function fl(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function $n(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Wt{constructor(e=0,i=0){Wt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,s=this.y,l=e.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ve(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ve(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y;return i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*s-h*l+e.x,this.y=c*l+h*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(e,i,s,l,c,h,d,p,m){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,m)}set(e,i,s,l,c,h,d,p,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(e,i,s){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],v=s[4],g=s[7],y=s[2],S=s[5],b=s[8],D=l[0],M=l[3],x=l[6],U=l[1],L=l[4],w=l[7],I=l[2],z=l[5],P=l[8];return c[0]=h*D+d*U+p*I,c[3]=h*M+d*L+p*z,c[6]=h*x+d*w+p*P,c[1]=m*D+v*U+g*I,c[4]=m*M+v*L+g*z,c[7]=m*x+v*w+g*P,c[2]=y*D+S*U+b*I,c[5]=y*M+S*L+b*z,c[8]=y*x+S*w+b*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-s*c*v+s*d*p+l*c*m-l*h*p}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=v*h-d*m,y=d*p-v*c,S=m*c-h*p,b=i*g+s*y+l*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/b;return e[0]=g*D,e[1]=(l*m-v*s)*D,e[2]=(d*s-l*h)*D,e[3]=y*D,e[4]=(v*i-l*p)*D,e[5]=(l*c-d*i)*D,e[6]=S*D,e[7]=(s*p-m*i)*D,e[8]=(h*i-s*c)*D,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(vd.makeScale(e,i)),this}rotate(e){return this.premultiply(vd.makeRotation(-e)),this}translate(e,i){return this.premultiply(vd.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<9;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const vd=new he;function $y(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function eE(){const o=Dc("canvas");return o.style.display="block",o}const C_={};function to(o){o in C_||(C_[o]=!0,console.warn(o))}function nE(o,e,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function iE(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function aE(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const D_=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N_=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sE(){const o={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===Ge&&(l.r=Aa(l.r),l.g=Aa(l.g),l.b=Aa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===Ge&&(l.r=ao(l.r),l.g=ao(l.g),l.b=ao(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===us?wc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[fo]:{primaries:e,whitePoint:s,transfer:wc,toXYZ:D_,fromXYZ:N_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:e,whitePoint:s,transfer:Ge,toXYZ:D_,fromXYZ:N_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),o}const Le=sE();function Aa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function ao(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Hr;class rE{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hr===void 0&&(Hr=Dc("canvas")),Hr.width=e.width,Hr.height=e.height;const s=Hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Hr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Dc("canvas");i.width=e.width,i.height=e.height;const s=i.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const l=s.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Aa(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(Aa(i[s]/255)*255):i[s]=Aa(i[s]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let oE=0;class tx{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=El(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(_d(l[h].image)):c.push(_d(l[h]))}else c=_d(l);s.url=c}return i||(e.images[this.uuid]=s),s}}function _d(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?rE.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let lE=0;class Wn extends go{constructor(e=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Ws,l=Ws,c=Zi,h=js,d=Oi,p=Ra,m=Wn.DEFAULT_ANISOTROPY,v=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lE++}),this.uuid=El(),this.name="",this.source=new tx(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zs:e.x=e.x-Math.floor(e.x);break;case Ws:e.x=e.x<0?0:1;break;case op:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zs:e.y=e.y-Math.floor(e.y);break;case Ws:e.y=e.y<0?0:1;break;case op:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Hy;Wn.DEFAULT_ANISOTROPY=1;class Ve{constructor(e=0,i=0,s=0,l=1){Ve.prototype.isVector4=!0,this.x=e,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,s,l){return this.x=e,this.y=i,this.z=s,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,s,l,c;const p=e.elements,m=p[0],v=p[4],g=p[8],y=p[1],S=p[5],b=p[9],D=p[2],M=p[6],x=p[10];if(Math.abs(v-y)<.01&&Math.abs(g-D)<.01&&Math.abs(b-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(g+D)<.1&&Math.abs(b+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const L=(m+1)/2,w=(S+1)/2,I=(x+1)/2,z=(v+y)/4,P=(g+D)/4,B=(b+M)/4;return L>w&&L>I?L<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(L),l=z/s,c=P/s):w>I?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=z/l,c=B/l):I<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(I),s=P/c,l=B/c),this.set(s,l,c,i),this}let U=Math.sqrt((M-b)*(M-b)+(g-D)*(g-D)+(y-v)*(y-v));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(g-D)/U,this.z=(y-v)/U,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this.w=ve(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this.w=ve(this.w,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ve(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this.w=e.w+(i.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uE extends go{constructor(e=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new Ve(0,0,e,i),this.scissorTest=!1,this.viewport=new Ve(0,0,e,i);const l={width:e,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,s=1){if(this.width!==e||this.height!==i||this.depth!==s){this.width=e,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let s=0,l=e.textures.length;s<l;s++)this.textures[s]=e.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const i=Object.assign({},e.texture.image);return this.texture.source=new tx(i),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qs extends uE{constructor(e=1,i=1,s={}){super(e,i,s),this.isWebGLRenderTarget=!0}}class ex extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cE extends Wn{constructor(e=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:s,depth:l},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Ws,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Tl{constructor(e=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=s,this._w=l}static slerpFlat(e,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],v=s[l+2],g=s[l+3];const y=c[h+0],S=c[h+1],b=c[h+2],D=c[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=b,e[i+3]=D;return}if(g!==D||p!==y||m!==S||v!==b){let M=1-d;const x=p*y+m*S+v*b+g*D,U=x>=0?1:-1,L=1-x*x;if(L>Number.EPSILON){const I=Math.sqrt(L),z=Math.atan2(I,x*U);M=Math.sin(M*z)/I,d=Math.sin(d*z)/I}const w=d*U;if(p=p*M+y*w,m=m*M+S*w,v=v*M+b*w,g=g*M+D*w,M===1-d){const I=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=I,m*=I,v*=I,g*=I}}e[i]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],g=c[h],y=c[h+1],S=c[h+2],b=c[h+3];return e[i]=d*b+v*g+p*S-m*y,e[i+1]=p*b+v*y+m*g-d*S,e[i+2]=m*b+v*S+d*y-p*g,e[i+3]=v*b-d*g-p*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,s,l){return this._x=e,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const s=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),g=d(c/2),y=p(s/2),S=p(l/2),b=p(c/2);switch(h){case"XYZ":this._x=y*v*g+m*S*b,this._y=m*S*g-y*v*b,this._z=m*v*b+y*S*g,this._w=m*v*g-y*S*b;break;case"YXZ":this._x=y*v*g+m*S*b,this._y=m*S*g-y*v*b,this._z=m*v*b-y*S*g,this._w=m*v*g+y*S*b;break;case"ZXY":this._x=y*v*g-m*S*b,this._y=m*S*g+y*v*b,this._z=m*v*b+y*S*g,this._w=m*v*g-y*S*b;break;case"ZYX":this._x=y*v*g-m*S*b,this._y=m*S*g+y*v*b,this._z=m*v*b-y*S*g,this._w=m*v*g+y*S*b;break;case"YZX":this._x=y*v*g+m*S*b,this._y=m*S*g+y*v*b,this._z=m*v*b-y*S*g,this._w=m*v*g-y*S*b;break;case"XZY":this._x=y*v*g-m*S*b,this._y=m*S*g-y*v*b,this._z=m*v*b+y*S*g,this._w=m*v*g+y*S*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const s=i/2,l=Math.sin(s);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],y=s+d+g;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-p)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(s>d&&s>g){const S=2*Math.sqrt(1+s-d-g);this._w=(v-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-s-g);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+g-s-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let s=e.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ve(this.dot(e),-1,1)))}rotateTowards(e,i){const s=this.angleTo(e);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const s=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-s*m,this._z=c*v+h*m+s*p-l*d,this._w=h*v-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+s*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*s+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),g=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=h*g+this._w*y,this._x=s*g+this._x*y,this._y=l*g+this._y*y,this._z=c*g+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,s){return this.copy(e).slerp(i,s)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{constructor(e=0,i=0,s=0){X.prototype.isVector3=!0,this.x=e,this.y=i,this.z=s}set(e,i,s){return s===void 0&&(s=this.z),this.x=e,this.y=i,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(U_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(U_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,s=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,s=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*s),v=2*(d*i-c*l),g=2*(c*s-h*i);return this.x=i+p*m+h*g-d*v,this.y=s+p*v+d*m-c*g,this.z=l+p*g+c*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,s=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=ve(this.x,e.x,i.x),this.y=ve(this.y,e.y,i.y),this.z=ve(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=ve(this.x,e,i),this.y=ve(this.y,e,i),this.z=ve(this.z,e,i),this}clampLength(e,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ve(s,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,s){return this.x=e.x+(i.x-e.x)*s,this.y=e.y+(i.y-e.y)*s,this.z=e.z+(i.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const s=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const s=e.dot(this)/i;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return yd.copy(this).projectOnVector(e),this.sub(yd)}reflect(e){return this.sub(yd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(e)/i;return Math.acos(ve(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,s=this.y-e.y,l=this.z-e.z;return i*i+s*s+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,s){const l=Math.sin(i)*e;return this.x=l*Math.sin(s),this.y=Math.cos(i)*e,this.z=l*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,s){return this.x=e*Math.sin(i),this.y=s,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(e),this.y=i,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const yd=new X,U_=new Tl;class bl{constructor(e=new X(1/0,1/0,1/0),i=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i+=3)this.expandByPoint(Di.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,s=e.count;i<s;i++)this.expandByPoint(Di.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,s=e.length;i<s;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const s=Di.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Di):Di.fromBufferAttribute(c,h),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ju.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Ju.copy(s.boundingBox)),Ju.applyMatrix4(e.matrixWorld),this.union(Ju)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,s;return e.normal.x>0?(i=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),i<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),$u.subVectors(this.max,hl),Gr.subVectors(e.a,hl),Vr.subVectors(e.b,hl),kr.subVectors(e.c,hl),ns.subVectors(Vr,Gr),is.subVectors(kr,Vr),Bs.subVectors(Gr,kr);let i=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Bs.z,Bs.y,ns.z,0,-ns.x,is.z,0,-is.x,Bs.z,0,-Bs.x,-ns.y,ns.x,0,-is.y,is.x,0,-Bs.y,Bs.x,0];return!xd(i,Gr,Vr,kr,$u)||(i=[1,0,0,0,1,0,0,0,1],!xd(i,Gr,Vr,kr,$u))?!1:(tc.crossVectors(ns,is),i=[tc.x,tc.y,tc.z],xd(i,Gr,Vr,kr,$u))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(va[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),va[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),va[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),va[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),va[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),va[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),va[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),va[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(va),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const va=[new X,new X,new X,new X,new X,new X,new X,new X],Di=new X,Ju=new bl,Gr=new X,Vr=new X,kr=new X,ns=new X,is=new X,Bs=new X,hl=new X,$u=new X,tc=new X,Fs=new X;function xd(o,e,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){Fs.fromArray(o,c);const d=l.x*Math.abs(Fs.x)+l.y*Math.abs(Fs.y)+l.z*Math.abs(Fs.z),p=e.dot(Fs),m=i.dot(Fs),v=s.dot(Fs);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const fE=new bl,dl=new X,Sd=new X;class Wp{constructor(e=new X,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const s=this.center;i!==void 0?s.copy(i):fE.setFromPoints(e).getCenter(s);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,s.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const s=this.center.distanceToSquared(e);return i.copy(e),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const i=dl.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(dl,l/s),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(Sd)),this.expandByPoint(dl.copy(e.center).sub(Sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _a=new X,Md=new X,ec=new X,as=new X,Ed=new X,nc=new X,Td=new X;class nx{constructor(e=new X,i=new X(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_a)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=_a.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(_a.copy(this.origin).addScaledVector(this.direction,i),_a.distanceToSquared(e))}distanceSqToSegment(e,i,s,l){Md.copy(e).add(i).multiplyScalar(.5),ec.copy(i).sub(e).normalize(),as.copy(this.origin).sub(Md);const c=e.distanceTo(i)*.5,h=-this.direction.dot(ec),d=as.dot(this.direction),p=-as.dot(ec),m=as.lengthSq(),v=Math.abs(1-h*h);let g,y,S,b;if(v>0)if(g=h*p-d,y=h*d-p,b=c*v,g>=0)if(y>=-b)if(y<=b){const D=1/v;g*=D,y*=D,S=g*(g+h*y+2*d)+y*(h*g+y+2*p)+m}else y=c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y=-c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y<=-b?(g=Math.max(0,-(-h*c+d)),y=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m):y<=b?(g=0,y=Math.min(Math.max(-c,-p),c),S=y*(y+2*p)+m):(g=Math.max(0,-(h*c+d)),y=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m);else y=h>0?-c:c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(Md).addScaledVector(ec,y),S}intersectSphere(e,i){_a.subVectors(e.center,this.origin);const s=_a.dot(this.direction),l=_a.dot(_a)-s*s,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/i;return s>=0?s:null}intersectPlane(e,i){const s=this.distanceToPlane(e);return s===null?null:this.at(s,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let s,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,y=this.origin;return m>=0?(s=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(s=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(c=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-y.z)*g,p=(e.max.z-y.z)*g):(d=(e.max.z-y.z)*g,p=(e.min.z-y.z)*g),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(e){return this.intersectBox(e,_a)!==null}intersectTriangle(e,i,s,l,c){Ed.subVectors(i,e),nc.subVectors(s,e),Td.crossVectors(Ed,nc);let h=this.direction.dot(Td),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;as.subVectors(this.origin,e);const p=d*this.direction.dot(nc.crossVectors(as,nc));if(p<0)return null;const m=d*this.direction.dot(Ed.cross(as));if(m<0||p+m>h)return null;const v=-d*as.dot(Td);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,i,s,l,c,h,d,p,m,v,g,y,S,b,D,M){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,s,l,c,h,d,p,m,v,g,y,S,b,D,M)}set(e,i,s,l,c,h,d,p,m,v,g,y,S,b,D,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=s,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=p,x[2]=m,x[6]=v,x[10]=g,x[14]=y,x[3]=S,x[7]=b,x[11]=D,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const i=this.elements,s=e.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(e){const i=this.elements,s=e.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,s){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(e,i,s){return this.set(e.x,i.x,s.x,0,e.y,i.y,s.y,0,e.z,i.z,s.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,s=e.elements,l=1/Xr.setFromMatrixColumn(e,0).length(),c=1/Xr.setFromMatrixColumn(e,1).length(),h=1/Xr.setFromMatrixColumn(e,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,s=e.x,l=e.y,c=e.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const y=h*v,S=h*g,b=d*v,D=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=S+b*m,i[5]=y-D*m,i[9]=-d*p,i[2]=D-y*m,i[6]=b+S*m,i[10]=h*p}else if(e.order==="YXZ"){const y=p*v,S=p*g,b=m*v,D=m*g;i[0]=y+D*d,i[4]=b*d-S,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=S*d-b,i[6]=D+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*v,S=p*g,b=m*v,D=m*g;i[0]=y-D*d,i[4]=-h*g,i[8]=b+S*d,i[1]=S+b*d,i[5]=h*v,i[9]=D-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*v,S=h*g,b=d*v,D=d*g;i[0]=p*v,i[4]=b*m-S,i[8]=y*m+D,i[1]=p*g,i[5]=D*m+y,i[9]=S*m-b,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,S=h*m,b=d*p,D=d*m;i[0]=p*v,i[4]=D-y*g,i[8]=b*g+S,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=S*g+b,i[10]=y-D*g}else if(e.order==="XZY"){const y=h*p,S=h*m,b=d*p,D=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=y*g+D,i[5]=h*v,i[9]=S*g-b,i[2]=b*g-S,i[6]=d*v,i[10]=D*g+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hE,e,dE)}lookAt(e,i,s){const l=this.elements;return ci.subVectors(e,i),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),ss.crossVectors(s,ci),ss.lengthSq()===0&&(Math.abs(s.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),ss.crossVectors(s,ci)),ss.normalize(),ic.crossVectors(ci,ss),l[0]=ss.x,l[4]=ic.x,l[8]=ci.x,l[1]=ss.y,l[5]=ic.y,l[9]=ci.y,l[2]=ss.z,l[6]=ic.z,l[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const s=e.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],v=s[1],g=s[5],y=s[9],S=s[13],b=s[2],D=s[6],M=s[10],x=s[14],U=s[3],L=s[7],w=s[11],I=s[15],z=l[0],P=l[4],B=l[8],C=l[12],T=l[1],H=l[5],it=l[9],tt=l[13],ct=l[2],ut=l[6],q=l[10],st=l[14],Q=l[3],vt=l[7],xt=l[11],kt=l[15];return c[0]=h*z+d*T+p*ct+m*Q,c[4]=h*P+d*H+p*ut+m*vt,c[8]=h*B+d*it+p*q+m*xt,c[12]=h*C+d*tt+p*st+m*kt,c[1]=v*z+g*T+y*ct+S*Q,c[5]=v*P+g*H+y*ut+S*vt,c[9]=v*B+g*it+y*q+S*xt,c[13]=v*C+g*tt+y*st+S*kt,c[2]=b*z+D*T+M*ct+x*Q,c[6]=b*P+D*H+M*ut+x*vt,c[10]=b*B+D*it+M*q+x*xt,c[14]=b*C+D*tt+M*st+x*kt,c[3]=U*z+L*T+w*ct+I*Q,c[7]=U*P+L*H+w*ut+I*vt,c[11]=U*B+L*it+w*q+I*xt,c[15]=U*C+L*tt+w*st+I*kt,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],s=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],m=e[13],v=e[2],g=e[6],y=e[10],S=e[14],b=e[3],D=e[7],M=e[11],x=e[15];return b*(+c*p*g-l*m*g-c*d*y+s*m*y+l*d*S-s*p*S)+D*(+i*p*S-i*m*y+c*h*y-l*h*S+l*m*v-c*p*v)+M*(+i*m*g-i*d*S-c*h*g+s*h*S+c*d*v-s*m*v)+x*(-l*d*v-i*p*g+i*d*y+l*h*g-s*h*y+s*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,s){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=s),this}invert(){const e=this.elements,i=e[0],s=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=e[9],y=e[10],S=e[11],b=e[12],D=e[13],M=e[14],x=e[15],U=g*M*m-D*y*m+D*p*S-d*M*S-g*p*x+d*y*x,L=b*y*m-v*M*m-b*p*S+h*M*S+v*p*x-h*y*x,w=v*D*m-b*g*m+b*d*S-h*D*S-v*d*x+h*g*x,I=b*g*p-v*D*p-b*d*y+h*D*y+v*d*M-h*g*M,z=i*U+s*L+l*w+c*I;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/z;return e[0]=U*P,e[1]=(D*y*c-g*M*c-D*l*S+s*M*S+g*l*x-s*y*x)*P,e[2]=(d*M*c-D*p*c+D*l*m-s*M*m-d*l*x+s*p*x)*P,e[3]=(g*p*c-d*y*c-g*l*m+s*y*m+d*l*S-s*p*S)*P,e[4]=L*P,e[5]=(v*M*c-b*y*c+b*l*S-i*M*S-v*l*x+i*y*x)*P,e[6]=(b*p*c-h*M*c-b*l*m+i*M*m+h*l*x-i*p*x)*P,e[7]=(h*y*c-v*p*c+v*l*m-i*y*m-h*l*S+i*p*S)*P,e[8]=w*P,e[9]=(b*g*c-v*D*c-b*s*S+i*D*S+v*s*x-i*g*x)*P,e[10]=(h*D*c-b*d*c+b*s*m-i*D*m-h*s*x+i*d*x)*P,e[11]=(v*d*c-h*g*c-v*s*m+i*g*m+h*s*S-i*d*S)*P,e[12]=I*P,e[13]=(v*D*l-b*g*l+b*s*y-i*D*y-v*s*M+i*g*M)*P,e[14]=(b*d*l-h*D*l-b*s*p+i*D*p+h*s*M-i*d*M)*P,e[15]=(h*g*l-v*d*l+v*s*p-i*g*p-h*s*y+i*d*y)*P,this}scale(e){const i=this.elements,s=e.x,l=e.y,c=e.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(e,i,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),s=Math.sin(e);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=e.x,d=e.y,p=e.z,m=c*h,v=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(e,i,s){return this.set(e,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,i,s,l,c,h){return this.set(1,s,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,g=d+d,y=c*m,S=c*v,b=c*g,D=h*v,M=h*g,x=d*g,U=p*m,L=p*v,w=p*g,I=s.x,z=s.y,P=s.z;return l[0]=(1-(D+x))*I,l[1]=(S+w)*I,l[2]=(b-L)*I,l[3]=0,l[4]=(S-w)*z,l[5]=(1-(y+x))*z,l[6]=(M+U)*z,l[7]=0,l[8]=(b+L)*P,l[9]=(M-U)*P,l[10]=(1-(y+D))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,s){const l=this.elements;let c=Xr.set(l[0],l[1],l[2]).length();const h=Xr.set(l[4],l[5],l[6]).length(),d=Xr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Ni.copy(this);const m=1/c,v=1/h,g=1/d;return Ni.elements[0]*=m,Ni.elements[1]*=m,Ni.elements[2]*=m,Ni.elements[4]*=v,Ni.elements[5]*=v,Ni.elements[6]*=v,Ni.elements[8]*=g,Ni.elements[9]*=g,Ni.elements[10]*=g,i.setFromRotationMatrix(Ni),s.x=c,s.y=h,s.z=d,this}makePerspective(e,i,s,l,c,h,d=ba){const p=this.elements,m=2*c/(i-e),v=2*c/(s-l),g=(i+e)/(i-e),y=(s+l)/(s-l);let S,b;if(d===ba)S=-(h+c)/(h-c),b=-2*h*c/(h-c);else if(d===Cc)S=-h/(h-c),b=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,s,l,c,h,d=ba){const p=this.elements,m=1/(i-e),v=1/(s-l),g=1/(h-c),y=(i+e)*m,S=(s+l)*v;let b,D;if(d===ba)b=(h+c)*g,D=-2*g;else if(d===Cc)b=c*g,D=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=D,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,s=e.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(e,i=0){for(let s=0;s<16;s++)this.elements[s]=e[s+i];return this}toArray(e=[],i=0){const s=this.elements;return e[i]=s[0],e[i+1]=s[1],e[i+2]=s[2],e[i+3]=s[3],e[i+4]=s[4],e[i+5]=s[5],e[i+6]=s[6],e[i+7]=s[7],e[i+8]=s[8],e[i+9]=s[9],e[i+10]=s[10],e[i+11]=s[11],e[i+12]=s[12],e[i+13]=s[13],e[i+14]=s[14],e[i+15]=s[15],e}}const Xr=new X,Ni=new Qe,hE=new X(0,0,0),dE=new X(1,1,1),ss=new X,ic=new X,ci=new X,L_=new Qe,O_=new Tl;class Qi{constructor(e=0,i=0,s=0,l=Qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,s,l=this._order){return this._x=e,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,s=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(ve(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-ve(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(ve(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,s){return L_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(L_,i,s)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return O_.setFromEuler(this),this.setFromQuaternion(O_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qi.DEFAULT_ORDER="XYZ";let jp=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pE=0;const P_=new X,qr=new Tl,ya=new Qe,ac=new X,pl=new X,mE=new X,gE=new Tl,z_=new X(1,0,0),I_=new X(0,1,0),B_=new X(0,0,1),F_={type:"added"},vE={type:"removed"},Yr={type:"childadded",child:null},bd={type:"childremoved",child:null};class Pn extends go{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pE++}),this.uuid=El(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pn.DEFAULT_UP.clone();const e=new X,i=new Qi,s=new Tl,l=new X(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Qe},normalMatrix:{value:new he}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=Pn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,i){return qr.setFromAxisAngle(e,i),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(z_,e)}rotateY(e){return this.rotateOnAxis(I_,e)}rotateZ(e){return this.rotateOnAxis(B_,e)}translateOnAxis(e,i){return P_.copy(e).applyQuaternion(this.quaternion),this.position.add(P_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(z_,e)}translateY(e){return this.translateOnAxis(I_,e)}translateZ(e){return this.translateOnAxis(B_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ya.copy(this.matrixWorld).invert())}lookAt(e,i,s){e.isVector3?ac.copy(e):ac.set(e,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ya.lookAt(pl,ac,this.up):ya.lookAt(ac,pl,this.up),this.quaternion.setFromRotationMatrix(ya),l&&(ya.extractRotation(l.matrixWorld),qr.setFromRotationMatrix(ya),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(F_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(vE),bd.child=e,this.dispatchEvent(bd),bd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ya.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ya.multiply(e.parent.matrixWorld)),e.applyMatrix4(ya),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(F_),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,s=[]){this[e]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,mE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,gE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(e)}updateWorldMatrix(e,i){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",s={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),v=h(e.images),g=h(e.shapes),y=h(e.skeletons),S=h(e.animations),b=h(e.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),y.length>0&&(s.skeletons=y),S.length>0&&(s.animations=S),b.length>0&&(s.nodes=b)}return s.object=l,s;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let s=0;s<e.children.length;s++){const l=e.children[s];this.add(l.clone())}return this}}Pn.DEFAULT_UP=new X(0,1,0);Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ui=new X,xa=new X,Ad=new X,Sa=new X,Wr=new X,jr=new X,H_=new X,Rd=new X,wd=new X,Cd=new X,Dd=new Ve,Nd=new Ve,Ud=new Ve;class Li{constructor(e=new X,i=new X,s=new X){this.a=e,this.b=i,this.c=s}static getNormal(e,i,s,l){l.subVectors(s,i),Ui.subVectors(e,i),l.cross(Ui);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,s,l,c){Ui.subVectors(l,i),xa.subVectors(s,i),Ad.subVectors(e,i);const h=Ui.dot(Ui),d=Ui.dot(xa),p=Ui.dot(Ad),m=xa.dot(xa),v=xa.dot(Ad),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const y=1/g,S=(m*p-d*v)*y,b=(h*v-d*p)*y;return c.set(1-S-b,b,S)}static containsPoint(e,i,s,l){return this.getBarycoord(e,i,s,l,Sa)===null?!1:Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,i,s,l,c,h,d,p){return this.getBarycoord(e,i,s,l,Sa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Sa.x),p.addScaledVector(h,Sa.y),p.addScaledVector(d,Sa.z),p)}static getInterpolatedAttribute(e,i,s,l,c,h){return Dd.setScalar(0),Nd.setScalar(0),Ud.setScalar(0),Dd.fromBufferAttribute(e,i),Nd.fromBufferAttribute(e,s),Ud.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Dd,c.x),h.addScaledVector(Nd,c.y),h.addScaledVector(Ud,c.z),h}static isFrontFacing(e,i,s,l){return Ui.subVectors(s,i),xa.subVectors(e,i),Ui.cross(xa).dot(l)<0}set(e,i,s){return this.a.copy(e),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(e,i,s,l){return this.a.copy(e[i]),this.b.copy(e[s]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,s,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),xa.subVectors(this.a,this.b),Ui.cross(xa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Li.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,s,l,c){return Li.getInterpolation(e,this.a,this.b,this.c,i,s,l,c)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const s=this.a,l=this.b,c=this.c;let h,d;Wr.subVectors(l,s),jr.subVectors(c,s),Rd.subVectors(e,s);const p=Wr.dot(Rd),m=jr.dot(Rd);if(p<=0&&m<=0)return i.copy(s);wd.subVectors(e,l);const v=Wr.dot(wd),g=jr.dot(wd);if(v>=0&&g<=v)return i.copy(l);const y=p*g-v*m;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(Wr,h);Cd.subVectors(e,c);const S=Wr.dot(Cd),b=jr.dot(Cd);if(b>=0&&S<=b)return i.copy(c);const D=S*m-p*b;if(D<=0&&m>=0&&b<=0)return d=m/(m-b),i.copy(s).addScaledVector(jr,d);const M=v*b-S*g;if(M<=0&&g-v>=0&&S-b>=0)return H_.subVectors(c,l),d=(g-v)/(g-v+(S-b)),i.copy(l).addScaledVector(H_,d);const x=1/(M+D+y);return h=D*x,d=y*x,i.copy(s).addScaledVector(Wr,h).addScaledVector(jr,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ix={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},sc={h:0,s:0,l:0};function Ld(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class ye{constructor(e,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,s)}set(e,i,s){if(i===void 0&&s===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=Yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Le.toWorkingColorSpace(this,i),this}setRGB(e,i,s,l=Le.workingColorSpace){return this.r=e,this.g=i,this.b=s,Le.toWorkingColorSpace(this,l),this}setHSL(e,i,s,l=Le.workingColorSpace){if(e=tE(e,1),i=ve(i,0,1),s=ve(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=Ld(h,c,e+1/3),this.g=Ld(h,c,e),this.b=Ld(h,c,e-1/3)}return Le.toWorkingColorSpace(this,l),this}setStyle(e,i=Yn){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=Yn){const s=ix[e.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Aa(e.r),this.g=Aa(e.g),this.b=Aa(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yn){return Le.fromWorkingColorSpace(Hn.copy(this),e),Math.round(ve(Hn.r*255,0,255))*65536+Math.round(ve(Hn.g*255,0,255))*256+Math.round(ve(Hn.b*255,0,255))}getHexString(e=Yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=Le.workingColorSpace){Le.fromWorkingColorSpace(Hn.copy(this),i);const s=Hn.r,l=Hn.g,c=Hn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case s:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-s)/g+2;break;case c:p=(s-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,i=Le.workingColorSpace){return Le.fromWorkingColorSpace(Hn.copy(this),i),e.r=Hn.r,e.g=Hn.g,e.b=Hn.b,e}getStyle(e=Yn){Le.fromWorkingColorSpace(Hn.copy(this),e);const i=Hn.r,s=Hn.g,l=Hn.b;return e!==Yn?`color(${e} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(e,i,s){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+i,rs.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,s){return this.r=e.r+(i.r-e.r)*s,this.g=e.g+(i.g-e.g)*s,this.b=e.b+(i.b-e.b)*s,this}lerpHSL(e,i){this.getHSL(rs),e.getHSL(sc);const s=gd(rs.h,sc.h,i),l=gd(rs.s,sc.s,i),c=gd(rs.l,sc.l,i);return this.setHSL(s,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,s=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new ye;ye.NAMES=ix;let _E=0;class Al extends go{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_E++}),this.uuid=El(),this.name="",this.type="Material",this.blending=no,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kd,this.blendDst=Qd,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=A_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fr,this.stencilZFail=Fr,this.stencilZPass=Fr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const s=e[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(s.blending=this.blending),this.side!==ds&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Kd&&(s.blendSrc=this.blendSrc),this.blendDst!==Qd&&(s.blendDst=this.blendDst),this.blendEquation!==qs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==ro&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==A_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Fr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Fr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _l extends Al{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.combine=By,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pn=new X,rc=new Wt;class Ki{constructor(e,i,s=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=s,this.usage=R_,this.updateRanges=[],this.gpuType=Ta,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,s){e*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[s+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)rc.fromBufferAttribute(this,i),rc.applyMatrix3(e),this.setXY(i,rc.x,rc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix3(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyMatrix4(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyMatrix4(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.applyNormalMatrix(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let i=0,s=this.count;i<s;i++)pn.fromBufferAttribute(this,i),pn.transformDirection(e),this.setXYZ(i,pn.x,pn.y,pn.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let s=this.array[e*this.itemSize+i];return this.normalized&&(s=fl(s,this.array)),s}setComponent(e,i,s){return this.normalized&&(s=$n(s,this.array)),this.array[e*this.itemSize+i]=s,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=fl(i,this.array)),i}setX(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=fl(i,this.array)),i}setY(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=fl(i,this.array)),i}setZ(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=fl(i,this.array)),i}setW(e,i){return this.normalized&&(i=$n(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,s){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array)),this.array[e+0]=i,this.array[e+1]=s,this}setXYZ(e,i,s,l){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this}setXYZW(e,i,s,l,c){return e*=this.itemSize,this.normalized&&(i=$n(i,this.array),s=$n(s,this.array),l=$n(l,this.array),c=$n(c,this.array)),this.array[e+0]=i,this.array[e+1]=s,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==R_&&(e.usage=this.usage),e}}class ax extends Ki{constructor(e,i,s){super(new Uint16Array(e),i,s)}}class sx extends Ki{constructor(e,i,s){super(new Uint32Array(e),i,s)}}class on extends Ki{constructor(e,i,s){super(new Float32Array(e),i,s)}}let yE=0;const Mi=new Qe,Od=new Pn,Zr=new X,fi=new bl,ml=new bl,An=new X;class Ei extends go{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=El(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($y(e)?sx:ax)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,s=0){this.groups.push({start:e,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new he().getNormalMatrix(e);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,i,s){return Mi.makeTranslation(e,i,s),this.applyMatrix4(Mi),this}scale(e,i,s){return Mi.makeScale(e,i,s),this.applyMatrix4(Mi),this}lookAt(e){return Od.lookAt(e),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new on(s,3))}else{const s=Math.min(e.length,i.count);for(let l=0;l<s;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];fi.setFromBufferAttribute(c),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wp);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const s=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];ml.setFromBufferAttribute(d),this.morphTargetsRelative?(An.addVectors(fi.min,ml.min),fi.expandByPoint(An),An.addVectors(fi.max,ml.max),fi.expandByPoint(An)):(fi.expandByPoint(ml.min),fi.expandByPoint(ml.max))}fi.getCenter(s);let l=0;for(let c=0,h=e.count;c<h;c++)An.fromBufferAttribute(e,c),l=Math.max(l,s.distanceToSquared(An));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)An.fromBufferAttribute(d,m),p&&(Zr.fromBufferAttribute(e,m),An.add(Zr)),l=Math.max(l,s.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ki(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let B=0;B<s.count;B++)d[B]=new X,p[B]=new X;const m=new X,v=new X,g=new X,y=new Wt,S=new Wt,b=new Wt,D=new X,M=new X;function x(B,C,T){m.fromBufferAttribute(s,B),v.fromBufferAttribute(s,C),g.fromBufferAttribute(s,T),y.fromBufferAttribute(c,B),S.fromBufferAttribute(c,C),b.fromBufferAttribute(c,T),v.sub(m),g.sub(m),S.sub(y),b.sub(y);const H=1/(S.x*b.y-b.x*S.y);isFinite(H)&&(D.copy(v).multiplyScalar(b.y).addScaledVector(g,-S.y).multiplyScalar(H),M.copy(g).multiplyScalar(S.x).addScaledVector(v,-b.x).multiplyScalar(H),d[B].add(D),d[C].add(D),d[T].add(D),p[B].add(M),p[C].add(M),p[T].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let B=0,C=U.length;B<C;++B){const T=U[B],H=T.start,it=T.count;for(let tt=H,ct=H+it;tt<ct;tt+=3)x(e.getX(tt+0),e.getX(tt+1),e.getX(tt+2))}const L=new X,w=new X,I=new X,z=new X;function P(B){I.fromBufferAttribute(l,B),z.copy(I);const C=d[B];L.copy(C),L.sub(I.multiplyScalar(I.dot(C))).normalize(),w.crossVectors(z,C);const H=w.dot(p[B])<0?-1:1;h.setXYZW(B,L.x,L.y,L.z,H)}for(let B=0,C=U.length;B<C;++B){const T=U[B],H=T.start,it=T.count;for(let tt=H,ct=H+it;tt<ct;tt+=3)P(e.getX(tt+0)),P(e.getX(tt+1)),P(e.getX(tt+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new Ki(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,S=s.count;y<S;y++)s.setXYZ(y,0,0,0);const l=new X,c=new X,h=new X,d=new X,p=new X,m=new X,v=new X,g=new X;if(e)for(let y=0,S=e.count;y<S;y+=3){const b=e.getX(y+0),D=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,D),h.fromBufferAttribute(i,M),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(s,b),p.fromBufferAttribute(s,D),m.fromBufferAttribute(s,M),d.add(v),p.add(v),m.add(v),s.setXYZ(b,d.x,d.y,d.z),s.setXYZ(D,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,s=e.count;i<s;i++)An.fromBufferAttribute(e,i),An.normalize(),e.setXYZ(i,An.x,An.y,An.z)}toNonIndexed(){function e(d,p){const m=d.array,v=d.itemSize,g=d.normalized,y=new m.constructor(p.length*v);let S=0,b=0;for(let D=0,M=p.length;D<M;D++){d.isInterleavedBufferAttribute?S=p[D]*d.data.stride+d.offset:S=p[D]*v;for(let x=0;x<v;x++)y[b++]=m[S++]}return new Ki(y,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ei,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,g=m.length;v<g;v++){const y=m[v],S=e(y,s);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,y=m.length;g<y;g++){const S=m[g];v.push(S.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone(i));const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=e.morphAttributes;for(const m in c){const v=[],g=c[m];for(let y=0,S=g.length;y<S;y++)v.push(g[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const G_=new Qe,Hs=new nx,oc=new Wp,V_=new X,lc=new X,uc=new X,cc=new X,Pd=new X,fc=new X,k_=new X,hc=new X;class en extends Pn{constructor(e=new Ei,i=new _l){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){fc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],g=c[p];v!==0&&(Pd.fromBufferAttribute(g,e),h?fc.addScaledVector(Pd,v):fc.addScaledVector(Pd.sub(i),v))}i.add(fc)}return i}raycast(e,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),oc.copy(s.boundingSphere),oc.applyMatrix4(c),Hs.copy(e.ray).recast(e.near),!(oc.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(oc,V_)===null||Hs.origin.distanceToSquared(V_)>(e.far-e.near)**2))&&(G_.copy(c).invert(),Hs.copy(e.ray).applyMatrix4(G_),!(s.boundingBox!==null&&Hs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,i,Hs)))}_computeIntersections(e,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let b=0,D=y.length;b<D;b++){const M=y[b],x=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,I=L;w<I;w+=3){const z=d.getX(w),P=d.getX(w+1),B=d.getX(w+2);l=dc(this,x,e,s,m,v,g,z,P,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),D=Math.min(d.count,S.start+S.count);for(let M=b,x=D;M<x;M+=3){const U=d.getX(M),L=d.getX(M+1),w=d.getX(M+2);l=dc(this,h,e,s,m,v,g,U,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let b=0,D=y.length;b<D;b++){const M=y[b],x=h[M.materialIndex],U=Math.max(M.start,S.start),L=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let w=U,I=L;w<I;w+=3){const z=w,P=w+1,B=w+2;l=dc(this,x,e,s,m,v,g,z,P,B),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const b=Math.max(0,S.start),D=Math.min(p.count,S.start+S.count);for(let M=b,x=D;M<x;M+=3){const U=M,L=M+1,w=M+2;l=dc(this,h,e,s,m,v,g,U,L,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function xE(o,e,i,s,l,c,h,d){let p;if(e.side===ti?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,e.side===ds,d),p===null)return null;hc.copy(d),hc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(hc);return m<i.near||m>i.far?null:{distance:m,point:hc.clone(),object:o}}function dc(o,e,i,s,l,c,h,d,p,m){o.getVertexPosition(d,lc),o.getVertexPosition(p,uc),o.getVertexPosition(m,cc);const v=xE(o,e,i,s,lc,uc,cc,k_);if(v){const g=new X;Li.getBarycoord(k_,lc,uc,cc,g),l&&(v.uv=Li.getInterpolatedAttribute(l,d,p,m,g,new Wt)),c&&(v.uv1=Li.getInterpolatedAttribute(c,d,p,m,g,new Wt)),h&&(v.normal=Li.getInterpolatedAttribute(h,d,p,m,g,new X),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new X,materialIndex:0};Li.getNormal(lc,uc,cc,y.normal),v.face=y,v.barycoord=g}return v}class Js extends Ei{constructor(e=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],g=[];let y=0,S=0;b("z","y","x",-1,-1,s,i,e,h,c,0),b("z","y","x",1,-1,s,i,-e,h,c,1),b("x","z","y",1,1,e,s,i,l,h,2),b("x","z","y",1,-1,e,s,-i,l,h,3),b("x","y","z",1,-1,e,i,s,l,c,4),b("x","y","z",-1,-1,e,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new on(m,3)),this.setAttribute("normal",new on(v,3)),this.setAttribute("uv",new on(g,2));function b(D,M,x,U,L,w,I,z,P,B,C){const T=w/P,H=I/B,it=w/2,tt=I/2,ct=z/2,ut=P+1,q=B+1;let st=0,Q=0;const vt=new X;for(let xt=0;xt<q;xt++){const kt=xt*H-tt;for(let te=0;te<ut;te++){const le=te*T-it;vt[D]=le*U,vt[M]=kt*L,vt[x]=ct,m.push(vt.x,vt.y,vt.z),vt[D]=0,vt[M]=0,vt[x]=z>0?1:-1,v.push(vt.x,vt.y,vt.z),g.push(te/P),g.push(1-xt/B),st+=1}}for(let xt=0;xt<B;xt++)for(let kt=0;kt<P;kt++){const te=y+kt+ut*xt,le=y+kt+ut*(xt+1),A=y+(kt+1)+ut*(xt+1),k=y+(kt+1)+ut*xt;p.push(te,le,k),p.push(le,A,k),Q+=6}d.addGroup(S,Q,C),S+=Q,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ho(o){const e={};for(const i in o){e[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][s]=null):e[i][s]=l.clone():Array.isArray(l)?e[i][s]=l.slice():e[i][s]=l}}return e}function qn(o){const e={};for(let i=0;i<o.length;i++){const s=ho(o[i]);for(const l in s)e[l]=s[l]}return e}function SE(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function rx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Le.workingColorSpace}const ME={clone:ho,merge:qn};var EE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends Al{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EE,this.fragmentShader=TE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ho(e.uniforms),this.uniformsGroups=SE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ox extends Pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ba}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const os=new X,X_=new Wt,q_=new Wt;class hi extends ox{constructor(e=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Op*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Op*2*Math.atan(Math.tan(md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,s){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-e/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(os.x,os.y).multiplyScalar(-e/os.z)}getViewSize(e,i){return this.getViewBounds(e,X_,q_),i.subVectors(q_,X_)}setViewOffset(e,i,s,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(md*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const Kr=-90,Qr=1;class bE extends Pn{constructor(e,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new hi(Kr,Qr,e,i);l.layers=this.layers,this.add(l);const c=new hi(Kr,Qr,e,i);c.layers=this.layers,this.add(c);const h=new hi(Kr,Qr,e,i);h.layers=this.layers,this.add(h);const d=new hi(Kr,Qr,e,i);d.layers=this.layers,this.add(d);const p=new hi(Kr,Qr,e,i);p.layers=this.layers,this.add(p);const m=new hi(Kr,Qr,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(e===ba)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Cc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,g=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const D=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,e.setRenderTarget(s,0,l),e.render(i,c),e.setRenderTarget(s,1,l),e.render(i,h),e.setRenderTarget(s,2,l),e.render(i,d),e.setRenderTarget(s,3,l),e.render(i,p),e.setRenderTarget(s,4,l),e.render(i,m),s.texture.generateMipmaps=D,e.setRenderTarget(s,5,l),e.render(i,v),e.setRenderTarget(g,y,S),e.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class lx extends Wn{constructor(e,i,s,l,c,h,d,p,m,v){e=e!==void 0?e:[],i=i!==void 0?i:oo,super(e,i,s,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class AE extends Qs{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},l=[s,s,s,s,s,s];this.texture=new lx(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Zi}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Js(5,5,5),c=new ps({name:"CubemapFromEquirect",uniforms:ho(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ti,blending:fs});c.uniforms.tEquirect.value=i;const h=new en(l,c),d=i.minFilter;return i.minFilter===js&&(i.minFilter=Zi),new bE(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i,s,l){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,s,l);e.setRenderTarget(c)}}class Nc{constructor(e,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(e),this.density=i}clone(){return new Nc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class RE extends Pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qi,this.environmentIntensity=1,this.environmentRotation=new Qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const zd=new X,wE=new X,CE=new he;class ls{constructor(e=new X(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,s,l){return this.normal.set(e,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,s){const l=zd.subVectors(s,i).cross(wE.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const s=e.delta(zd),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return i<0&&s>0||s<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const s=i||CE.getNormalMatrix(e),l=this.coplanarPoint(zd).applyMatrix4(e),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new Wp,pc=new X;class Zp{constructor(e=new ls,i=new ls,s=new ls,l=new ls,c=new ls,h=new ls){this.planes=[e,i,s,l,c,h]}set(e,i,s,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,i=ba){const s=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],v=l[5],g=l[6],y=l[7],S=l[8],b=l[9],D=l[10],M=l[11],x=l[12],U=l[13],L=l[14],w=l[15];if(s[0].setComponents(p-c,y-m,M-S,w-x).normalize(),s[1].setComponents(p+c,y+m,M+S,w+x).normalize(),s[2].setComponents(p+h,y+v,M+b,w+U).normalize(),s[3].setComponents(p-h,y-v,M-b,w-U).normalize(),s[4].setComponents(p-d,y-g,M-D,w-L).normalize(),i===ba)s[5].setComponents(p+d,y+g,M+D,w+L).normalize();else if(i===Cc)s[5].setComponents(d,g,D,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Gs.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){return Gs.center.set(0,0,0),Gs.radius=.7071067811865476,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){const i=this.planes,s=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(pc.x=l.normal.x>0?e.max.x:e.min.x,pc.y=l.normal.y>0?e.max.y:e.min.y,pc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(pc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class cs extends Pn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Kp extends Wn{constructor(e,i,s,l,c,h,d,p,m){super(e,i,s,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ux extends Wn{constructor(e,i,s,l,c,h,d,p,m,v=io){if(v!==io&&v!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===io&&(s=Ks),s===void 0&&v===co&&(s=uo),super(null,l,c,h,d,p,v,s,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.magFilter=d!==void 0?d:Pi,this.minFilter=p!==void 0?p:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class Ji{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,i){const s=this.getUtoTmapping(e);return this.getPoint(s,i)}getPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return i}getSpacedPoints(e=5){const i=[];for(let s=0;s<=e;s++)i.push(this.getPointAt(s/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let s,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)s=this.getPoint(h/e),c+=s.distanceTo(l),i.push(c),l=s;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i){const s=this.getLengths();let l=0;const c=s.length;let h;i?h=i:h=e*s[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=s[l]-h,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,s[l]===h)return l/(c-1);const v=s[l],y=s[l+1]-v,S=(h-v)/y;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new Wt:new X);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const s=this.getUtoTmapping(e);return this.getTangent(s,i)}computeFrenetFrames(e,i){const s=new X,l=[],c=[],h=[],d=new X,p=new Qe;for(let S=0;S<=e;S++){const b=S/e;l[S]=this.getTangentAt(b,new X)}c[0]=new X,h[0]=new X;let m=Number.MAX_VALUE;const v=Math.abs(l[0].x),g=Math.abs(l[0].y),y=Math.abs(l[0].z);v<=m&&(m=v,s.set(1,0,0)),g<=m&&(m=g,s.set(0,1,0)),y<=m&&s.set(0,0,1),d.crossVectors(l[0],s).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const b=Math.acos(ve(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(d,b))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(ve(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let b=1;b<=e;b++)c[b].applyMatrix4(p.makeRotationAxis(l[b],S*b)),h[b].crossVectors(l[b],c[b])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Qp extends Ji{constructor(e=0,i=0,s=1,l=1,c=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=s,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(e,i=new Wt){const s=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),g=Math.sin(this.aRotation),y=p-this.aX,S=m-this.aY;p=y*v-S*g+this.aX,m=y*g+S*v+this.aY}return s.set(p,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class DE extends Qp{constructor(e,i,s,l,c,h){super(e,i,s,s,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function Jp(){let o=0,e=0,i=0,s=0;function l(c,h,d,p){o=c,e=d,i=-3*c+3*h-2*d-p,s=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,m){l(h,d,m*(d-c),m*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,m,v,g){let y=(h-c)/m-(d-c)/(m+v)+(d-h)/v,S=(d-h)/v-(p-h)/(v+g)+(p-d)/g;y*=v,S*=v,l(h,d,y,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+s*d}}}const mc=new X,Id=new Jp,Bd=new Jp,Fd=new Jp;class NE extends Ji{constructor(e=[],i=!1,s="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=s,this.tension=l}getPoint(e,i=new X){const s=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,v;this.closed||d>0?m=l[(d-1)%c]:(mc.subVectors(l[0],l[1]).add(l[0]),m=mc);const g=l[d%c],y=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(mc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=mc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let b=Math.pow(m.distanceToSquared(g),S),D=Math.pow(g.distanceToSquared(y),S),M=Math.pow(y.distanceToSquared(v),S);D<1e-4&&(D=1),b<1e-4&&(b=D),M<1e-4&&(M=D),Id.initNonuniformCatmullRom(m.x,g.x,y.x,v.x,b,D,M),Bd.initNonuniformCatmullRom(m.y,g.y,y.y,v.y,b,D,M),Fd.initNonuniformCatmullRom(m.z,g.z,y.z,v.z,b,D,M)}else this.curveType==="catmullrom"&&(Id.initCatmullRom(m.x,g.x,y.x,v.x,this.tension),Bd.initCatmullRom(m.y,g.y,y.y,v.y,this.tension),Fd.initCatmullRom(m.z,g.z,y.z,v.z,this.tension));return s.set(Id.calc(p),Bd.calc(p),Fd.calc(p)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new X().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Y_(o,e,i,s,l){const c=(s-e)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*s+c+h)*p+(-3*i+3*s-2*c-h)*d+c*o+i}function UE(o,e){const i=1-o;return i*i*e}function LE(o,e){return 2*(1-o)*o*e}function OE(o,e){return o*o*e}function yl(o,e,i,s){return UE(o,e)+LE(o,i)+OE(o,s)}function PE(o,e){const i=1-o;return i*i*i*e}function zE(o,e){const i=1-o;return 3*i*i*o*e}function IE(o,e){return 3*(1-o)*o*o*e}function BE(o,e){return o*o*o*e}function xl(o,e,i,s,l){return PE(o,e)+zE(o,i)+IE(o,s)+BE(o,l)}class cx extends Ji{constructor(e=new Wt,i=new Wt,s=new Wt,l=new Wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new Wt){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(xl(e,l.x,c.x,h.x,d.x),xl(e,l.y,c.y,h.y,d.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class FE extends Ji{constructor(e=new X,i=new X,s=new X,l=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=s,this.v3=l}getPoint(e,i=new X){const s=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return s.set(xl(e,l.x,c.x,h.x,d.x),xl(e,l.y,c.y,h.y,d.y),xl(e,l.z,c.z,h.z,d.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fx extends Ji{constructor(e=new Wt,i=new Wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new Wt){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new Wt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class HE extends Ji{constructor(e=new X,i=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new X){const s=i;return e===1?s.copy(this.v2):(s.copy(this.v2).sub(this.v1),s.multiplyScalar(e).add(this.v1)),s}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new X){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hx extends Ji{constructor(e=new Wt,i=new Wt,s=new Wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new Wt){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(yl(e,l.x,c.x,h.x),yl(e,l.y,c.y,h.y)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class GE extends Ji{constructor(e=new X,i=new X,s=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=s}getPoint(e,i=new X){const s=i,l=this.v0,c=this.v1,h=this.v2;return s.set(yl(e,l.x,c.x,h.x),yl(e,l.y,c.y,h.y),yl(e,l.z,c.z,h.z)),s}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dx extends Ji{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new Wt){const s=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,p=l[h===0?h:h-1],m=l[h],v=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return s.set(Y_(d,p.x,m.x,v.x,g.x),Y_(d,p.y,m.y,v.y,g.y)),s}copy(e){super.copy(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,s=this.points.length;i<s;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,s=e.points.length;i<s;i++){const l=e.points[i];this.points.push(new Wt().fromArray(l))}return this}}var W_=Object.freeze({__proto__:null,ArcCurve:DE,CatmullRomCurve3:NE,CubicBezierCurve:cx,CubicBezierCurve3:FE,EllipseCurve:Qp,LineCurve:fx,LineCurve3:HE,QuadraticBezierCurve:hx,QuadraticBezierCurve3:GE,SplineCurve:dx});class VE extends Ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const s=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new W_[s](i,e))}return this}getPoint(e,i){const s=e*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=s){const h=l[c]-s,d=this.curves[c],p=d.getLength(),m=p===0?0:1-h/p;return d.getPointAt(m,i)}c++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let s=0,l=this.curves.length;s<l;s++)i+=this.curves[s].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let s=0;s<=e;s++)i.push(this.getPoint(s/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let s;for(let l=0,c=this.curves;l<c.length;l++){const h=c[l],d=h.isEllipseCurve?e*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?e*h.points.length:e,p=h.getPoints(d);for(let m=0;m<p.length;m++){const v=p[m];s&&s.equals(v)||(i.push(v),s=v)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,s=this.curves.length;i<s;i++){const l=this.curves[i];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,s=e.curves.length;i<s;i++){const l=e.curves[i];this.curves.push(new W_[l.type]().fromJSON(l))}return this}}class kE extends VE{constructor(e){super(),this.type="Path",this.currentPoint=new Wt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,s=e.length;i<s;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const s=new fx(this.currentPoint.clone(),new Wt(e,i));return this.curves.push(s),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,s,l){const c=new hx(this.currentPoint.clone(),new Wt(e,i),new Wt(s,l));return this.curves.push(c),this.currentPoint.set(s,l),this}bezierCurveTo(e,i,s,l,c,h){const d=new cx(this.currentPoint.clone(),new Wt(e,i),new Wt(s,l),new Wt(c,h));return this.curves.push(d),this.currentPoint.set(c,h),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),s=new dx(i);return this.curves.push(s),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,s,l,c,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+d,i+p,s,l,c,h),this}absarc(e,i,s,l,c,h){return this.absellipse(e,i,s,s,l,c,h),this}ellipse(e,i,s,l,c,h,d,p){const m=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(e+m,i+v,s,l,c,h,d,p),this}absellipse(e,i,s,l,c,h,d,p){const m=new Qp(e,i,s,l,c,h,d,p);if(this.curves.length>0){const g=m.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(m);const v=m.getPoint(1);return this.currentPoint.copy(v),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $p extends Ei{constructor(e=[new Wt(0,-.5),new Wt(.5,0),new Wt(0,.5)],i=12,s=0,l=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:i,phiStart:s,phiLength:l},i=Math.floor(i),l=ve(l,0,Math.PI*2);const c=[],h=[],d=[],p=[],m=[],v=1/i,g=new X,y=new Wt,S=new X,b=new X,D=new X;let M=0,x=0;for(let U=0;U<=e.length-1;U++)switch(U){case 0:M=e[U+1].x-e[U].x,x=e[U+1].y-e[U].y,S.x=x*1,S.y=-M,S.z=x*0,D.copy(S),S.normalize(),p.push(S.x,S.y,S.z);break;case e.length-1:p.push(D.x,D.y,D.z);break;default:M=e[U+1].x-e[U].x,x=e[U+1].y-e[U].y,S.x=x*1,S.y=-M,S.z=x*0,b.copy(S),S.x+=D.x,S.y+=D.y,S.z+=D.z,S.normalize(),p.push(S.x,S.y,S.z),D.copy(b)}for(let U=0;U<=i;U++){const L=s+U*v*l,w=Math.sin(L),I=Math.cos(L);for(let z=0;z<=e.length-1;z++){g.x=e[z].x*w,g.y=e[z].y,g.z=e[z].x*I,h.push(g.x,g.y,g.z),y.x=U/i,y.y=z/(e.length-1),d.push(y.x,y.y);const P=p[3*z+0]*w,B=p[3*z+1],C=p[3*z+0]*I;m.push(P,B,C)}}for(let U=0;U<i;U++)for(let L=0;L<e.length-1;L++){const w=L+U*e.length,I=w,z=w+e.length,P=w+e.length+1,B=w+1;c.push(I,z,B),c.push(P,B,z)}this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("uv",new on(d,2)),this.setAttribute("normal",new on(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $p(e.points,e.segments,e.phiStart,e.phiLength)}}class tm extends $p{constructor(e=1,i=1,s=4,l=8){const c=new kE;c.absarc(0,-i/2,e,Math.PI*1.5,0),c.absarc(0,i/2,e,0,Math.PI*.5),super(c.getPoints(s),l),this.type="CapsuleGeometry",this.parameters={radius:e,length:i,capSegments:s,radialSegments:l}}static fromJSON(e){return new tm(e.radius,e.length,e.capSegments,e.radialSegments)}}class em extends Ei{constructor(e=1,i=32,s=0,l=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:i,thetaStart:s,thetaLength:l},i=Math.max(3,i);const c=[],h=[],d=[],p=[],m=new X,v=new Wt;h.push(0,0,0),d.push(0,0,1),p.push(.5,.5);for(let g=0,y=3;g<=i;g++,y+=3){const S=s+g/i*l;m.x=e*Math.cos(S),m.y=e*Math.sin(S),h.push(m.x,m.y,m.z),d.push(0,0,1),v.x=(h[y]/e+1)/2,v.y=(h[y+1]/e+1)/2,p.push(v.x,v.y)}for(let g=1;g<=i;g++)c.push(g,g+1,0);this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(d,3)),this.setAttribute("uv",new on(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new em(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class so extends Ei{constructor(e=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],g=[],y=[],S=[];let b=0;const D=[],M=s/2;let x=0;U(),h===!1&&(e>0&&L(!0),i>0&&L(!1)),this.setIndex(v),this.setAttribute("position",new on(g,3)),this.setAttribute("normal",new on(y,3)),this.setAttribute("uv",new on(S,2));function U(){const w=new X,I=new X;let z=0;const P=(i-e)/s;for(let B=0;B<=c;B++){const C=[],T=B/c,H=T*(i-e)+e;for(let it=0;it<=l;it++){const tt=it/l,ct=tt*p+d,ut=Math.sin(ct),q=Math.cos(ct);I.x=H*ut,I.y=-T*s+M,I.z=H*q,g.push(I.x,I.y,I.z),w.set(ut,P,q).normalize(),y.push(w.x,w.y,w.z),S.push(tt,1-T),C.push(b++)}D.push(C)}for(let B=0;B<l;B++)for(let C=0;C<c;C++){const T=D[C][B],H=D[C+1][B],it=D[C+1][B+1],tt=D[C][B+1];(e>0||C!==0)&&(v.push(T,H,tt),z+=3),(i>0||C!==c-1)&&(v.push(H,it,tt),z+=3)}m.addGroup(x,z,0),x+=z}function L(w){const I=b,z=new Wt,P=new X;let B=0;const C=w===!0?e:i,T=w===!0?1:-1;for(let it=1;it<=l;it++)g.push(0,M*T,0),y.push(0,T,0),S.push(.5,.5),b++;const H=b;for(let it=0;it<=l;it++){const ct=it/l*p+d,ut=Math.cos(ct),q=Math.sin(ct);P.x=C*q,P.y=M*T,P.z=C*ut,g.push(P.x,P.y,P.z),y.push(0,T,0),z.x=ut*.5+.5,z.y=q*.5*T+.5,S.push(z.x,z.y),b++}for(let it=0;it<l;it++){const tt=I+it,ct=H+it;w===!0?v.push(ct,ct+1,tt):v.push(ct+1,ct,tt),B+=3}m.addGroup(x,B,w===!0?1:2),x+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new so(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nm extends Ei{constructor(e=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:i,radius:s,detail:l};const c=[],h=[];d(l),m(s),v(),this.setAttribute("position",new on(c,3)),this.setAttribute("normal",new on(c.slice(),3)),this.setAttribute("uv",new on(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(U){const L=new X,w=new X,I=new X;for(let z=0;z<i.length;z+=3)S(i[z+0],L),S(i[z+1],w),S(i[z+2],I),p(L,w,I,U)}function p(U,L,w,I){const z=I+1,P=[];for(let B=0;B<=z;B++){P[B]=[];const C=U.clone().lerp(w,B/z),T=L.clone().lerp(w,B/z),H=z-B;for(let it=0;it<=H;it++)it===0&&B===z?P[B][it]=C:P[B][it]=C.clone().lerp(T,it/H)}for(let B=0;B<z;B++)for(let C=0;C<2*(z-B)-1;C++){const T=Math.floor(C/2);C%2===0?(y(P[B][T+1]),y(P[B+1][T]),y(P[B][T])):(y(P[B][T+1]),y(P[B+1][T+1]),y(P[B+1][T]))}}function m(U){const L=new X;for(let w=0;w<c.length;w+=3)L.x=c[w+0],L.y=c[w+1],L.z=c[w+2],L.normalize().multiplyScalar(U),c[w+0]=L.x,c[w+1]=L.y,c[w+2]=L.z}function v(){const U=new X;for(let L=0;L<c.length;L+=3){U.x=c[L+0],U.y=c[L+1],U.z=c[L+2];const w=M(U)/2/Math.PI+.5,I=x(U)/Math.PI+.5;h.push(w,1-I)}b(),g()}function g(){for(let U=0;U<h.length;U+=6){const L=h[U+0],w=h[U+2],I=h[U+4],z=Math.max(L,w,I),P=Math.min(L,w,I);z>.9&&P<.1&&(L<.2&&(h[U+0]+=1),w<.2&&(h[U+2]+=1),I<.2&&(h[U+4]+=1))}}function y(U){c.push(U.x,U.y,U.z)}function S(U,L){const w=U*3;L.x=e[w+0],L.y=e[w+1],L.z=e[w+2]}function b(){const U=new X,L=new X,w=new X,I=new X,z=new Wt,P=new Wt,B=new Wt;for(let C=0,T=0;C<c.length;C+=9,T+=6){U.set(c[C+0],c[C+1],c[C+2]),L.set(c[C+3],c[C+4],c[C+5]),w.set(c[C+6],c[C+7],c[C+8]),z.set(h[T+0],h[T+1]),P.set(h[T+2],h[T+3]),B.set(h[T+4],h[T+5]),I.copy(U).add(L).add(w).divideScalar(3);const H=M(I);D(z,T+0,U,H),D(P,T+2,L,H),D(B,T+4,w,H)}}function D(U,L,w,I){I<0&&U.x===1&&(h[L]=U.x-1),w.x===0&&w.z===0&&(h[L]=I/2/Math.PI+.5)}function M(U){return Math.atan2(U.z,-U.x)}function x(U){return Math.atan2(-U.y,Math.sqrt(U.x*U.x+U.z*U.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nm(e.vertices,e.indices,e.radius,e.details)}}class im extends nm{constructor(e=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,h,e,i),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:i}}static fromJSON(e){return new im(e.radius,e.detail)}}class po extends Ei{constructor(e=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:s,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,g=e/d,y=i/p,S=[],b=[],D=[],M=[];for(let x=0;x<v;x++){const U=x*y-h;for(let L=0;L<m;L++){const w=L*g-c;b.push(w,-U,0),D.push(0,0,1),M.push(L/d),M.push(1-x/p)}}for(let x=0;x<p;x++)for(let U=0;U<d;U++){const L=U+m*x,w=U+m*(x+1),I=U+1+m*(x+1),z=U+1+m*x;S.push(L,w,z),S.push(w,I,z)}this.setIndex(S),this.setAttribute("position",new on(b,3)),this.setAttribute("normal",new on(D,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new po(e.width,e.height,e.widthSegments,e.heightSegments)}}class mo extends Ei{constructor(e=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const v=[],g=new X,y=new X,S=[],b=[],D=[],M=[];for(let x=0;x<=s;x++){const U=[],L=x/s;let w=0;x===0&&h===0?w=.5/i:x===s&&p===Math.PI&&(w=-.5/i);for(let I=0;I<=i;I++){const z=I/i;g.x=-e*Math.cos(l+z*c)*Math.sin(h+L*d),g.y=e*Math.cos(h+L*d),g.z=e*Math.sin(l+z*c)*Math.sin(h+L*d),b.push(g.x,g.y,g.z),y.copy(g).normalize(),D.push(y.x,y.y,y.z),M.push(z+w,1-L),U.push(m++)}v.push(U)}for(let x=0;x<s;x++)for(let U=0;U<i;U++){const L=v[x][U+1],w=v[x][U],I=v[x+1][U],z=v[x+1][U+1];(x!==0||h>0)&&S.push(L,w,z),(x!==s-1||p<Math.PI)&&S.push(w,I,z)}this.setIndex(S),this.setAttribute("position",new on(b,3)),this.setAttribute("normal",new on(D,3)),this.setAttribute("uv",new on(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class vn extends Al{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qy,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class j_ extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ve(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class XE extends Al{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qE extends Al{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lc extends Pn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class YE extends Lc{constructor(e,i,s){super(e,s),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ye(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Hd=new Qe,Z_=new X,K_=new X;class px{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zp,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,s=this.matrix;Z_.setFromMatrixPosition(e.matrixWorld),i.position.copy(Z_),K_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt(K_),i.updateMatrixWorld(),Hd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hd),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Hd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Q_=new Qe,gl=new X,Gd=new X;class WE extends px{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Wt(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,i=0){const s=this.camera,l=this.matrix,c=e.distance||s.far;c!==s.far&&(s.far=c,s.updateProjectionMatrix()),gl.setFromMatrixPosition(e.matrixWorld),s.position.copy(gl),Gd.copy(s.position),Gd.add(this._cubeDirections[i]),s.up.copy(this._cubeUps[i]),s.lookAt(Gd),s.updateMatrixWorld(),l.makeTranslation(-gl.x,-gl.y,-gl.z),Q_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Q_)}}class jE extends Lc{constructor(e,i,s=0,l=2){super(e,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new WE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,i){return super.copy(e,i),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class mx extends ox{constructor(e=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-e,h=s+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class ZE extends px{constructor(){super(new mx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class KE extends Lc{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.shadow=new ZE}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class QE extends Lc{constructor(e,i){super(e,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class JE extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class $E{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=J_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=J_();e=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=e}return e}}function J_(){return performance.now()}const $_=new Qe;class tT{constructor(e,i,s=0,l=1/0){this.ray=new nx(e,i),this.near=s,this.far=l,this.camera=null,this.layers=new jp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return $_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($_),this}intersectObject(e,i=!0,s=[]){return Pp(e,this,s,i),s.sort(ty),s}intersectObjects(e,i=!0,s=[]){for(let l=0,c=e.length;l<c;l++)Pp(e[l],this,s,i);return s.sort(ty),s}}function ty(o,e){return o.distance-e.distance}function Pp(o,e,i,s){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Pp(c[h],e,i,!0)}}function ey(o,e,i,s){const l=eT(s);switch(i){case Xy:return o*e;case Yy:return o*e;case Wy:return o*e*2;case jy:return o*e/l.components*l.byteLength;case Xp:return o*e/l.components*l.byteLength;case Zy:return o*e*2/l.components*l.byteLength;case qp:return o*e*2/l.components*l.byteLength;case qy:return o*e*3/l.components*l.byteLength;case Oi:return o*e*4/l.components*l.byteLength;case Yp:return o*e*4/l.components*l.byteLength;case Sc:case Mc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Tc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case up:case fp:return Math.max(o,16)*Math.max(e,8)/4;case lp:case cp:return Math.max(o,8)*Math.max(e,8)/2;case hp:case dp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case pp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case _p:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case yp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case xp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Sp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Mp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Ep:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Tp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case bp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Ap:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Rp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case wp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case bc:case Cp:case Dp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Ky:case Np:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Up:case Lp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function eT(o){switch(o){case Ra:case Gy:return{byteLength:1,components:1};case Sl:case Vy:case Ml:return{byteLength:2,components:1};case Vp:case kp:return{byteLength:2,components:4};case Ks:case Gp:case Ta:return{byteLength:4,components:1};case ky:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hp);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function gx(){let o=null,e=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(s=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function nT(o){const e=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,v),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function s(d,p,m){const v=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,v);else{g.sort((S,b)=>S.start-b.start);let y=0;for(let S=1;S<g.length;S++){const b=g[y],D=g[S];D.start<=b.start+b.count+1?b.count=Math.max(b.count,D.start+D.count-b.start):(++y,g[y]=D)}g.length=y+1;for(let S=0,b=g.length;S<b;S++){const D=g[S];o.bufferSubData(m,D.start*v.BYTES_PER_ELEMENT,v,D.start,D.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var iT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,aT=`#ifdef USE_ALPHAHASH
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
#endif`,sT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,oT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,uT=`#ifdef USE_AOMAP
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
#endif`,cT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fT=`#ifdef USE_BATCHING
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
#endif`,hT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gT=`#ifdef USE_IRIDESCENCE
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
#endif`,vT=`#ifdef USE_BUMPMAP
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
#endif`,_T=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ST=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,MT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ET=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,TT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,AT=`#define PI 3.141592653589793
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
#endif`,wT=`vec3 transformedNormal = objectNormal;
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
#endif`,CT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,DT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,NT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,UT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,LT="gl_FragColor = linearToOutputTexel( gl_FragColor );",OT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,PT=`#ifdef USE_ENVMAP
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
#endif`,zT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,IT=`#ifdef USE_ENVMAP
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
#endif`,BT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,FT=`#ifdef USE_ENVMAP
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
#endif`,HT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,GT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,VT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,XT=`#ifdef USE_GRADIENTMAP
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
}`,qT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,YT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,WT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jT=`uniform bool receiveShadow;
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
#endif`,ZT=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,QT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,JT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$T=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tb=`PhysicalMaterial material;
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
#endif`,eb=`struct PhysicalMaterial {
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
}`,nb=`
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
#endif`,ib=`#if defined( RE_IndirectDiffuse )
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
#endif`,ab=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ob=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ub=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hb=`#if defined( USE_POINTS_UV )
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
#endif`,db=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_b=`#ifdef USE_MORPHTARGETS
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
#endif`,xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bb=`#ifdef USE_NORMALMAP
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
#endif`,Ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Rb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Db=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ub=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ob=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ib=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gb=`float getShadowMask() {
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
}`,Vb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kb=`#ifdef USE_SKINNING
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
#endif`,Xb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qb=`#ifdef USE_SKINNING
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
#endif`,Yb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zb=`#ifndef saturate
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
#endif`,Qb=`#ifdef USE_TRANSMISSION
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
#endif`,Jb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iA=`uniform sampler2D t2D;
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
}`,aA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lA=`#include <common>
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
}`,uA=`#if DEPTH_PACKING == 3200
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
}`,cA=`#define DISTANCE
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
}`,fA=`#define DISTANCE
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
}`,hA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pA=`uniform float scale;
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
}`,mA=`uniform vec3 diffuse;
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
}`,gA=`#include <common>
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
}`,vA=`uniform vec3 diffuse;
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
}`,_A=`#define LAMBERT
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
}`,xA=`#define MATCAP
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
}`,SA=`#define MATCAP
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
}`,MA=`#define NORMAL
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
}`,EA=`#define NORMAL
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
}`,TA=`#define PHONG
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
}`,bA=`#define PHONG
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
}`,AA=`#define STANDARD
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
}`,wA=`#define TOON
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
}`,CA=`#define TOON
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
}`,DA=`uniform float size;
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
}`,NA=`uniform vec3 diffuse;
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
}`,UA=`#include <common>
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
}`,LA=`uniform vec3 color;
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
}`,OA=`uniform float rotation;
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
}`,PA=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:iT,alphahash_pars_fragment:aT,alphamap_fragment:sT,alphamap_pars_fragment:rT,alphatest_fragment:oT,alphatest_pars_fragment:lT,aomap_fragment:uT,aomap_pars_fragment:cT,batching_pars_vertex:fT,batching_vertex:hT,begin_vertex:dT,beginnormal_vertex:pT,bsdfs:mT,iridescence_fragment:gT,bumpmap_pars_fragment:vT,clipping_planes_fragment:_T,clipping_planes_pars_fragment:yT,clipping_planes_pars_vertex:xT,clipping_planes_vertex:ST,color_fragment:MT,color_pars_fragment:ET,color_pars_vertex:TT,color_vertex:bT,common:AT,cube_uv_reflection_fragment:RT,defaultnormal_vertex:wT,displacementmap_pars_vertex:CT,displacementmap_vertex:DT,emissivemap_fragment:NT,emissivemap_pars_fragment:UT,colorspace_fragment:LT,colorspace_pars_fragment:OT,envmap_fragment:PT,envmap_common_pars_fragment:zT,envmap_pars_fragment:IT,envmap_pars_vertex:BT,envmap_physical_pars_fragment:ZT,envmap_vertex:FT,fog_vertex:HT,fog_pars_vertex:GT,fog_fragment:VT,fog_pars_fragment:kT,gradientmap_pars_fragment:XT,lightmap_pars_fragment:qT,lights_lambert_fragment:YT,lights_lambert_pars_fragment:WT,lights_pars_begin:jT,lights_toon_fragment:KT,lights_toon_pars_fragment:QT,lights_phong_fragment:JT,lights_phong_pars_fragment:$T,lights_physical_fragment:tb,lights_physical_pars_fragment:eb,lights_fragment_begin:nb,lights_fragment_maps:ib,lights_fragment_end:ab,logdepthbuf_fragment:sb,logdepthbuf_pars_fragment:rb,logdepthbuf_pars_vertex:ob,logdepthbuf_vertex:lb,map_fragment:ub,map_pars_fragment:cb,map_particle_fragment:fb,map_particle_pars_fragment:hb,metalnessmap_fragment:db,metalnessmap_pars_fragment:pb,morphinstance_vertex:mb,morphcolor_vertex:gb,morphnormal_vertex:vb,morphtarget_pars_vertex:_b,morphtarget_vertex:yb,normal_fragment_begin:xb,normal_fragment_maps:Sb,normal_pars_fragment:Mb,normal_pars_vertex:Eb,normal_vertex:Tb,normalmap_pars_fragment:bb,clearcoat_normal_fragment_begin:Ab,clearcoat_normal_fragment_maps:Rb,clearcoat_pars_fragment:wb,iridescence_pars_fragment:Cb,opaque_fragment:Db,packing:Nb,premultiplied_alpha_fragment:Ub,project_vertex:Lb,dithering_fragment:Ob,dithering_pars_fragment:Pb,roughnessmap_fragment:zb,roughnessmap_pars_fragment:Ib,shadowmap_pars_fragment:Bb,shadowmap_pars_vertex:Fb,shadowmap_vertex:Hb,shadowmask_pars_fragment:Gb,skinbase_vertex:Vb,skinning_pars_vertex:kb,skinning_vertex:Xb,skinnormal_vertex:qb,specularmap_fragment:Yb,specularmap_pars_fragment:Wb,tonemapping_fragment:jb,tonemapping_pars_fragment:Zb,transmission_fragment:Kb,transmission_pars_fragment:Qb,uv_pars_fragment:Jb,uv_pars_vertex:$b,uv_vertex:tA,worldpos_vertex:eA,background_vert:nA,background_frag:iA,backgroundCube_vert:aA,backgroundCube_frag:sA,cube_vert:rA,cube_frag:oA,depth_vert:lA,depth_frag:uA,distanceRGBA_vert:cA,distanceRGBA_frag:fA,equirect_vert:hA,equirect_frag:dA,linedashed_vert:pA,linedashed_frag:mA,meshbasic_vert:gA,meshbasic_frag:vA,meshlambert_vert:_A,meshlambert_frag:yA,meshmatcap_vert:xA,meshmatcap_frag:SA,meshnormal_vert:MA,meshnormal_frag:EA,meshphong_vert:TA,meshphong_frag:bA,meshphysical_vert:AA,meshphysical_frag:RA,meshtoon_vert:wA,meshtoon_frag:CA,points_vert:DA,points_frag:NA,shadow_vert:UA,shadow_frag:LA,sprite_vert:OA,sprite_frag:PA},Bt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ji={basic:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:qn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:qn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new ye(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:qn([Bt.points,Bt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:qn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:qn([Bt.common,Bt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:qn([Bt.sprite,Bt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:qn([Bt.common,Bt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:qn([Bt.lights,Bt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};ji.physical={uniforms:qn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const gc={r:0,b:0,g:0},Vs=new Qi,zA=new Qe;function IA(o,e,i,s,l,c,h){const d=new ye(0);let p=c===!0?0:1,m,v,g=null,y=0,S=null;function b(L){let w=L.isScene===!0?L.background:null;return w&&w.isTexture&&(w=(L.backgroundBlurriness>0?i:e).get(w)),w}function D(L){let w=!1;const I=b(L);I===null?x(d,p):I&&I.isColor&&(x(I,1),w=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?s.buffers.color.setClear(0,0,0,1,h):z==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(L,w){const I=b(w);I&&(I.isCubeTexture||I.mapping===Uc)?(v===void 0&&(v=new en(new Js(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:ho(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(z,P,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Vs.copy(w.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),v.material.uniforms.envMap.value=I,v.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(zA.makeRotationFromEuler(Vs)),v.material.toneMapped=Le.getTransfer(I.colorSpace)!==Ge,(g!==I||y!==I.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,g=I,y=I.version,S=o.toneMapping),v.layers.enableAll(),L.unshift(v,v.geometry,v.material,0,0,null)):I&&I.isTexture&&(m===void 0&&(m=new en(new po(2,2),new ps({name:"BackgroundMaterial",uniforms:ho(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=I,m.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,m.material.toneMapped=Le.getTransfer(I.colorSpace)!==Ge,I.matrixAutoUpdate===!0&&I.updateMatrix(),m.material.uniforms.uvTransform.value.copy(I.matrix),(g!==I||y!==I.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=I,y=I.version,S=o.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function x(L,w){L.getRGB(gc,rx(o)),s.buffers.color.setClear(gc.r,gc.g,gc.b,w,h)}function U(){v!==void 0&&(v.geometry.dispose(),v.material.dispose()),m!==void 0&&(m.geometry.dispose(),m.material.dispose())}return{getClearColor:function(){return d},setClearColor:function(L,w=1){d.set(L),p=w,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(L){p=L,x(d,p)},render:D,addToRenderList:M,dispose:U}}function BA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,h=!1;function d(T,H,it,tt,ct){let ut=!1;const q=g(tt,it,H);c!==q&&(c=q,m(c.object)),ut=S(T,tt,it,ct),ut&&b(T,tt,it,ct),ct!==null&&e.update(ct,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,w(T,H,it,tt),ct!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ct).buffer))}function p(){return o.createVertexArray()}function m(T){return o.bindVertexArray(T)}function v(T){return o.deleteVertexArray(T)}function g(T,H,it){const tt=it.wireframe===!0;let ct=s[T.id];ct===void 0&&(ct={},s[T.id]=ct);let ut=ct[H.id];ut===void 0&&(ut={},ct[H.id]=ut);let q=ut[tt];return q===void 0&&(q=y(p()),ut[tt]=q),q}function y(T){const H=[],it=[],tt=[];for(let ct=0;ct<i;ct++)H[ct]=0,it[ct]=0,tt[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:it,attributeDivisors:tt,object:T,attributes:{},index:null}}function S(T,H,it,tt){const ct=c.attributes,ut=H.attributes;let q=0;const st=it.getAttributes();for(const Q in st)if(st[Q].location>=0){const xt=ct[Q];let kt=ut[Q];if(kt===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(kt=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(kt=T.instanceColor)),xt===void 0||xt.attribute!==kt||kt&&xt.data!==kt.data)return!0;q++}return c.attributesNum!==q||c.index!==tt}function b(T,H,it,tt){const ct={},ut=H.attributes;let q=0;const st=it.getAttributes();for(const Q in st)if(st[Q].location>=0){let xt=ut[Q];xt===void 0&&(Q==="instanceMatrix"&&T.instanceMatrix&&(xt=T.instanceMatrix),Q==="instanceColor"&&T.instanceColor&&(xt=T.instanceColor));const kt={};kt.attribute=xt,xt&&xt.data&&(kt.data=xt.data),ct[Q]=kt,q++}c.attributes=ct,c.attributesNum=q,c.index=tt}function D(){const T=c.newAttributes;for(let H=0,it=T.length;H<it;H++)T[H]=0}function M(T){x(T,0)}function x(T,H){const it=c.newAttributes,tt=c.enabledAttributes,ct=c.attributeDivisors;it[T]=1,tt[T]===0&&(o.enableVertexAttribArray(T),tt[T]=1),ct[T]!==H&&(o.vertexAttribDivisor(T,H),ct[T]=H)}function U(){const T=c.newAttributes,H=c.enabledAttributes;for(let it=0,tt=H.length;it<tt;it++)H[it]!==T[it]&&(o.disableVertexAttribArray(it),H[it]=0)}function L(T,H,it,tt,ct,ut,q){q===!0?o.vertexAttribIPointer(T,H,it,ct,ut):o.vertexAttribPointer(T,H,it,tt,ct,ut)}function w(T,H,it,tt){D();const ct=tt.attributes,ut=it.getAttributes(),q=H.defaultAttributeValues;for(const st in ut){const Q=ut[st];if(Q.location>=0){let vt=ct[st];if(vt===void 0&&(st==="instanceMatrix"&&T.instanceMatrix&&(vt=T.instanceMatrix),st==="instanceColor"&&T.instanceColor&&(vt=T.instanceColor)),vt!==void 0){const xt=vt.normalized,kt=vt.itemSize,te=e.get(vt);if(te===void 0)continue;const le=te.buffer,A=te.type,k=te.bytesPerElement,ft=A===o.INT||A===o.UNSIGNED_INT||vt.gpuType===Gp;if(vt.isInterleavedBufferAttribute){const lt=vt.data,Mt=lt.stride,Rt=vt.offset;if(lt.isInstancedInterleavedBuffer){for(let zt=0;zt<Q.locationSize;zt++)x(Q.location+zt,lt.meshPerAttribute);T.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let zt=0;zt<Q.locationSize;zt++)M(Q.location+zt);o.bindBuffer(o.ARRAY_BUFFER,le);for(let zt=0;zt<Q.locationSize;zt++)L(Q.location+zt,kt/Q.locationSize,A,xt,Mt*k,(Rt+kt/Q.locationSize*zt)*k,ft)}else{if(vt.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)x(Q.location+lt,vt.meshPerAttribute);T.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let lt=0;lt<Q.locationSize;lt++)M(Q.location+lt);o.bindBuffer(o.ARRAY_BUFFER,le);for(let lt=0;lt<Q.locationSize;lt++)L(Q.location+lt,kt/Q.locationSize,A,xt,kt*k,kt/Q.locationSize*lt*k,ft)}}else if(q!==void 0){const xt=q[st];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(Q.location,xt);break;case 3:o.vertexAttrib3fv(Q.location,xt);break;case 4:o.vertexAttrib4fv(Q.location,xt);break;default:o.vertexAttrib1fv(Q.location,xt)}}}}U()}function I(){B();for(const T in s){const H=s[T];for(const it in H){const tt=H[it];for(const ct in tt)v(tt[ct].object),delete tt[ct];delete H[it]}delete s[T]}}function z(T){if(s[T.id]===void 0)return;const H=s[T.id];for(const it in H){const tt=H[it];for(const ct in tt)v(tt[ct].object),delete tt[ct];delete H[it]}delete s[T.id]}function P(T){for(const H in s){const it=s[H];if(it[T.id]===void 0)continue;const tt=it[T.id];for(const ct in tt)v(tt[ct].object),delete tt[ct];delete it[T.id]}}function B(){C(),h=!0,c!==l&&(c=l,m(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:B,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:z,releaseStatesOfProgram:P,initAttributes:D,enableAttribute:M,disableUnusedAttributes:U}}function FA(o,e,i){let s;function l(m){s=m}function c(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function h(m,v,g){g!==0&&(o.drawArraysInstanced(s,m,v,g),i.update(v,s,g))}function d(m,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,g);let S=0;for(let b=0;b<g;b++)S+=v[b];i.update(S,s,1)}function p(m,v,g,y){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let b=0;b<m.length;b++)h(m[b],v[b],y[b]);else{S.multiDrawArraysInstancedWEBGL(s,m,0,v,0,y,0,g);let b=0;for(let D=0;D<g;D++)b+=v[D]*y[D];i.update(b,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function HA(o,e,i,s){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Oi&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const B=P===Ml&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ra&&s.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ta&&!B)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),L=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),I=b>0,z=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:b,maxTextureSize:D,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:U,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:I,maxSamples:z}}function GA(o){const e=this;let i=null,s=0,l=!1,c=!1;const h=new ls,d=new he,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const S=g.length!==0||y||s!==0||l;return l=y,s=g.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,y){i=v(g,y,0)},this.setState=function(g,y,S){const b=g.clippingPlanes,D=g.clipIntersection,M=g.clipShadows,x=o.get(g);if(!l||b===null||b.length===0||c&&!M)c?v(null):m();else{const U=c?0:s,L=U*4;let w=x.clippingState||null;p.value=w,w=v(b,y,L,S);for(let I=0;I!==L;++I)w[I]=i[I];x.clippingState=w,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=U}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function v(g,y,S,b){const D=g!==null?g.length:0;let M=null;if(D!==0){if(M=p.value,b!==!0||M===null){const x=S+D*4,U=y.matrixWorldInverse;d.getNormalMatrix(U),(M===null||M.length<x)&&(M=new Float32Array(x));for(let L=0,w=S;L!==D;++L,w+=4)h.copy(g[L]).applyMatrix4(U,d),h.normal.toArray(M,w),M[w+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=D,e.numIntersection=0,M}}function VA(o){let e=new WeakMap;function i(h,d){return d===sp?h.mapping=oo:d===rp&&(h.mapping=lo),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===sp||d===rp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new AE(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:s,dispose:c}}const eo=4,ny=[.125,.215,.35,.446,.526,.582],Ys=20,Vd=new mx,iy=new ye;let kd=null,Xd=0,qd=0,Yd=!1;const Xs=(1+Math.sqrt(5))/2,Jr=1/Xs,ay=[new X(-Xs,Jr,0),new X(Xs,Jr,0),new X(-Jr,0,Xs),new X(Jr,0,Xs),new X(0,Xs,-Jr),new X(0,Xs,Jr),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)];class sy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,s=.1,l=100){kd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),qd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ly(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(kd,Xd,qd),this._renderer.xr.enabled=Yd,e.scissorTest=!1,vc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===oo||e.mapping===lo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),kd=this._renderer.getRenderTarget(),Xd=this._renderer.getActiveCubeFace(),qd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Zi,minFilter:Zi,generateMipmaps:!1,type:Ml,format:Oi,colorSpace:fo,depthBuffer:!1},l=ry(e,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ry(e,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kA(c)),this._blurMaterial=XA(c,e,i)}return l}_compileMaterial(e){const i=new en(this._lodPlanes[0],e);this._renderer.compile(i,Vd)}_sceneToCubeUV(e,i,s,l){const d=new hi(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,y=v.toneMapping;v.getClearColor(iy),v.toneMapping=hs,v.autoClear=!1;const S=new _l({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),b=new en(new Js,S);let D=!1;const M=e.background;M?M.isColor&&(S.color.copy(M),e.background=null,D=!0):(S.color.copy(iy),D=!0);for(let x=0;x<6;x++){const U=x%3;U===0?(d.up.set(0,p[x],0),d.lookAt(m[x],0,0)):U===1?(d.up.set(0,0,p[x]),d.lookAt(0,m[x],0)):(d.up.set(0,p[x],0),d.lookAt(0,0,m[x]));const L=this._cubeSize;vc(l,U*L,x>2?L:0,L,L),v.setRenderTarget(l),D&&v.render(b,d),v.render(e,d)}b.geometry.dispose(),b.material.dispose(),v.toneMapping=y,v.autoClear=g,e.background=M}_textureToCubeUV(e,i){const s=this._renderer,l=e.mapping===oo||e.mapping===lo;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=ly()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oy());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new en(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;vc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Vd)}_applyPMREM(e){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=ay[(l-c-1)%ay.length];this._blur(e,c-1,c,h,d)}i.autoClear=s}_blur(e,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,s,l,"latitudinal",c),this._halfBlur(h,e,s,s,l,"longitudinal",c)}_halfBlur(e,i,s,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new en(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[s]-1,b=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*Ys-1),D=c/b,M=isFinite(c)?1+Math.floor(v*D):Ys;M>Ys&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ys}`);const x=[];let U=0;for(let P=0;P<Ys;++P){const B=P/D,C=Math.exp(-B*B/2);x.push(C),P===0?U+=C:P<M&&(U+=2*C)}for(let P=0;P<x.length;P++)x[P]=x[P]/U;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:L}=this;y.dTheta.value=b,y.mipInt.value=L-s;const w=this._sizeLods[l],I=3*w*(l>L-eo?l-L+eo:0),z=4*(this._cubeSize-w);vc(i,I,z,3*w,2*w),p.setRenderTarget(i),p.render(g,Vd)}}function kA(o){const e=[],i=[],s=[];let l=o;const c=o-eo+1+ny.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-eo?p=ny[h-o+eo-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),v=-m,g=1+m,y=[v,v,g,v,g,g,v,v,g,g,v,g],S=6,b=6,D=3,M=2,x=1,U=new Float32Array(D*b*S),L=new Float32Array(M*b*S),w=new Float32Array(x*b*S);for(let z=0;z<S;z++){const P=z%3*2/3-1,B=z>2?0:-1,C=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];U.set(C,D*b*z),L.set(y,M*b*z);const T=[z,z,z,z,z,z];w.set(T,x*b*z)}const I=new Ei;I.setAttribute("position",new Ki(U,D)),I.setAttribute("uv",new Ki(L,M)),I.setAttribute("faceIndex",new Ki(w,x)),e.push(I),l>eo&&l--}return{lodPlanes:e,sizeLods:i,sigmas:s}}function ry(o,e,i){const s=new Qs(o,e,i);return s.texture.mapping=Uc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function vc(o,e,i,s,l){o.viewport.set(e,i,s,l),o.scissor.set(e,i,s,l)}function XA(o,e,i){const s=new Float32Array(Ys),l=new X(0,1,0);return new ps({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:am(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function oy(){return new ps({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:am(),fragmentShader:`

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
		`,blending:fs,depthTest:!1,depthWrite:!1})}function ly(){return new ps({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:am(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fs,depthTest:!1,depthWrite:!1})}function am(){return`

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
	`}function qA(o){let e=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===sp||p===rp,v=p===oo||p===lo;if(m||v){let g=e.get(d);const y=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new sy(o)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new sy(o)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function YA(o){const e={};function i(s){if(e[s]!==void 0)return e[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return e[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&to("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function WA(o,e,i,s){const l={},c=new WeakMap;function h(g){const y=g.target;y.index!==null&&e.remove(y.index);for(const b in y.attributes)e.remove(y.attributes[b]);y.removeEventListener("dispose",h),delete l[y.id];const S=c.get(y);S&&(e.remove(S),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(g,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(g){const y=g.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(g){const y=[],S=g.index,b=g.attributes.position;let D=0;if(S!==null){const U=S.array;D=S.version;for(let L=0,w=U.length;L<w;L+=3){const I=U[L+0],z=U[L+1],P=U[L+2];y.push(I,z,z,P,P,I)}}else if(b!==void 0){const U=b.array;D=b.version;for(let L=0,w=U.length/3-1;L<w;L+=3){const I=L+0,z=L+1,P=L+2;y.push(I,z,z,P,P,I)}}else return;const M=new($y(y)?sx:ax)(y,1);M.version=D;const x=c.get(g);x&&e.remove(x),c.set(g,M)}function v(g){const y=c.get(g);if(y){const S=g.index;S!==null&&y.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function jA(o,e,i){let s;function l(y){s=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function p(y,S){o.drawElements(s,S,c,y*h),i.update(S,s,1)}function m(y,S,b){b!==0&&(o.drawElementsInstanced(s,S,c,y*h,b),i.update(S,s,b))}function v(y,S,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,S,0,c,y,0,b);let M=0;for(let x=0;x<b;x++)M+=S[x];i.update(M,s,1)}function g(y,S,b,D){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/h,S[x],D[x]);else{M.multiDrawElementsInstancedWEBGL(s,S,0,c,y,0,D,0,b);let x=0;for(let U=0;U<b;U++)x+=S[U]*D[U];i.update(x,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function ZA(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:s}}function KA(o,e,i){const s=new WeakMap,l=new Ve;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let y=s.get(d);if(y===void 0||y.count!==g){let T=function(){B.dispose(),s.delete(d),d.removeEventListener("dispose",T)};var S=T;y!==void 0&&y.texture.dispose();const b=d.morphAttributes.position!==void 0,D=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],U=d.morphAttributes.normal||[],L=d.morphAttributes.color||[];let w=0;b===!0&&(w=1),D===!0&&(w=2),M===!0&&(w=3);let I=d.attributes.position.count*w,z=1;I>e.maxTextureSize&&(z=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const P=new Float32Array(I*z*4*g),B=new ex(P,I,z,g);B.type=Ta,B.needsUpdate=!0;const C=w*4;for(let H=0;H<g;H++){const it=x[H],tt=U[H],ct=L[H],ut=I*z*4*H;for(let q=0;q<it.count;q++){const st=q*C;b===!0&&(l.fromBufferAttribute(it,q),P[ut+st+0]=l.x,P[ut+st+1]=l.y,P[ut+st+2]=l.z,P[ut+st+3]=0),D===!0&&(l.fromBufferAttribute(tt,q),P[ut+st+4]=l.x,P[ut+st+5]=l.y,P[ut+st+6]=l.z,P[ut+st+7]=0),M===!0&&(l.fromBufferAttribute(ct,q),P[ut+st+8]=l.x,P[ut+st+9]=l.y,P[ut+st+10]=l.z,P[ut+st+11]=ct.itemSize===4?l.w:1)}}y={count:g,texture:B,size:new Wt(I,z)},s.set(d,y),d.addEventListener("dispose",T)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let b=0;for(let M=0;M<m.length;M++)b+=m[M];const D=d.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",D),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function QA(o,e,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,v=p.geometry,g=e.get(p,v);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}const vx=new Wn,uy=new ux(1,1),_x=new ex,yx=new cE,xx=new lx,cy=[],fy=[],hy=new Float32Array(16),dy=new Float32Array(9),py=new Float32Array(4);function vo(o,e,i){const s=o[0];if(s<=0||s>0)return o;const l=e*i;let c=cy[l];if(c===void 0&&(c=new Float32Array(l),cy[l]=c),e!==0){s.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function _n(o,e){if(o.length!==e.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==e[i])return!1;return!0}function yn(o,e){for(let i=0,s=e.length;i<s;i++)o[i]=e[i]}function Oc(o,e){let i=fy[e];i===void 0&&(i=new Int32Array(e),fy[e]=i);for(let s=0;s!==e;++s)i[s]=o.allocateTextureUnit();return i}function JA(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function $A(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2fv(this.addr,e),yn(i,e)}}function t2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(_n(i,e))return;o.uniform3fv(this.addr,e),yn(i,e)}}function e2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4fv(this.addr,e),yn(i,e)}}function n2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),yn(i,e)}else{if(_n(i,s))return;py.set(s),o.uniformMatrix2fv(this.addr,!1,py),yn(i,s)}}function i2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),yn(i,e)}else{if(_n(i,s))return;dy.set(s),o.uniformMatrix3fv(this.addr,!1,dy),yn(i,s)}}function a2(o,e){const i=this.cache,s=e.elements;if(s===void 0){if(_n(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),yn(i,e)}else{if(_n(i,s))return;hy.set(s),o.uniformMatrix4fv(this.addr,!1,hy),yn(i,s)}}function s2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function r2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2iv(this.addr,e),yn(i,e)}}function o2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3iv(this.addr,e),yn(i,e)}}function l2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4iv(this.addr,e),yn(i,e)}}function u2(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function c2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(_n(i,e))return;o.uniform2uiv(this.addr,e),yn(i,e)}}function f2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(_n(i,e))return;o.uniform3uiv(this.addr,e),yn(i,e)}}function h2(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(_n(i,e))return;o.uniform4uiv(this.addr,e),yn(i,e)}}function d2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(uy.compareFunction=Jy,c=uy):c=vx,i.setTexture2D(e||c,l)}function p2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(e||yx,l)}function m2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(e||xx,l)}function g2(o,e,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(e||_x,l)}function v2(o){switch(o){case 5126:return JA;case 35664:return $A;case 35665:return t2;case 35666:return e2;case 35674:return n2;case 35675:return i2;case 35676:return a2;case 5124:case 35670:return s2;case 35667:case 35671:return r2;case 35668:case 35672:return o2;case 35669:case 35673:return l2;case 5125:return u2;case 36294:return c2;case 36295:return f2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return m2;case 36289:case 36303:case 36311:case 36292:return g2}}function _2(o,e){o.uniform1fv(this.addr,e)}function y2(o,e){const i=vo(e,this.size,2);o.uniform2fv(this.addr,i)}function x2(o,e){const i=vo(e,this.size,3);o.uniform3fv(this.addr,i)}function S2(o,e){const i=vo(e,this.size,4);o.uniform4fv(this.addr,i)}function M2(o,e){const i=vo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function E2(o,e){const i=vo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function T2(o,e){const i=vo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function b2(o,e){o.uniform1iv(this.addr,e)}function A2(o,e){o.uniform2iv(this.addr,e)}function R2(o,e){o.uniform3iv(this.addr,e)}function w2(o,e){o.uniform4iv(this.addr,e)}function C2(o,e){o.uniform1uiv(this.addr,e)}function D2(o,e){o.uniform2uiv(this.addr,e)}function N2(o,e){o.uniform3uiv(this.addr,e)}function U2(o,e){o.uniform4uiv(this.addr,e)}function L2(o,e,i){const s=this.cache,l=e.length,c=Oc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||vx,c[h])}function O2(o,e,i){const s=this.cache,l=e.length,c=Oc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||yx,c[h])}function P2(o,e,i){const s=this.cache,l=e.length,c=Oc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||xx,c[h])}function z2(o,e,i){const s=this.cache,l=e.length,c=Oc(i,l);_n(s,c)||(o.uniform1iv(this.addr,c),yn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||_x,c[h])}function I2(o){switch(o){case 5126:return _2;case 35664:return y2;case 35665:return x2;case 35666:return S2;case 35674:return M2;case 35675:return E2;case 35676:return T2;case 5124:case 35670:return b2;case 35667:case 35671:return A2;case 35668:case 35672:return R2;case 35669:case 35673:return w2;case 5125:return C2;case 36294:return D2;case 36295:return N2;case 36296:return U2;case 35678:case 36198:case 36298:case 36306:case 35682:return L2;case 35679:case 36299:case 36307:return O2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return z2}}class B2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.setValue=v2(i.type)}}class F2{constructor(e,i,s){this.id=e,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=I2(i.type)}}class H2{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],s)}}}const Wd=/(\w+)(\])?(\[|\.)?/g;function my(o,e){o.seq.push(e),o.map[e.id]=e}function G2(o,e,i){const s=o.name,l=s.length;for(Wd.lastIndex=0;;){const c=Wd.exec(s),h=Wd.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){my(i,m===void 0?new B2(d,o,e):new F2(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new H2(d),my(i,g)),i=g}}}class Ac{constructor(e,i){this.seq=[],this.map={};const s=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);G2(c,h,this)}}setValue(e,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(e,s,l)}setOptional(e,i,s){const l=i[s];l!==void 0&&this.setValue(e,s,l)}static upload(e,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const s=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&s.push(h)}return s}}function gy(o,e,i){const s=o.createShader(e);return o.shaderSource(s,i),o.compileShader(s),s}const V2=37297;let k2=0;function X2(o,e){const i=o.split(`
`),s=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const vy=new he;function q2(o){Le._getMatrix(vy,Le.workingColorSpace,o);const e=`mat3( ${vy.elements.map(i=>i.toFixed(4))} )`;switch(Le.getTransfer(o)){case wc:return[e,"LinearTransferOETF"];case Ge:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function _y(o,e,i){const s=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+X2(o.getShaderSource(e),h)}else return l}function Y2(o,e){const i=q2(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function W2(o,e){let i;switch(e){case I1:i="Linear";break;case B1:i="Reinhard";break;case F1:i="Cineon";break;case Fy:i="ACESFilmic";break;case G1:i="AgX";break;case V1:i="Neutral";break;case H1:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const _c=new X;function j2(){Le.getLuminanceCoefficients(_c);const o=_c.x.toFixed(4),e=_c.y.toFixed(4),i=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z2(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function K2(o){const e=[];for(const i in o){const s=o[i];s!==!1&&e.push("#define "+i+" "+s)}return e.join(`
`)}function Q2(o,e){const i={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function vl(o){return o!==""}function yy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function xy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zp(o){return o.replace(J2,tR)}const $2=new Map;function tR(o,e){let i=de[e];if(i===void 0){const s=$2.get(e);if(s!==void 0)i=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("Can not resolve #include <"+e+">")}return zp(i)}const eR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sy(o){return o.replace(eR,nR)}function nR(o,e,i,s){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function My(o){let e=`precision ${o.precision} float;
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
#define LOW_PRECISION`),e}function iR(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===zy?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Iy?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ma&&(e="SHADOWMAP_TYPE_VSM"),e}function aR(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case oo:case lo:e="ENVMAP_TYPE_CUBE";break;case Uc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sR(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case lo:e="ENVMAP_MODE_REFRACTION";break}return e}function rR(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case By:e="ENVMAP_BLENDING_MULTIPLY";break;case P1:e="ENVMAP_BLENDING_MIX";break;case z1:e="ENVMAP_BLENDING_ADD";break}return e}function oR(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function lR(o,e,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=iR(i),m=aR(i),v=sR(i),g=rR(i),y=oR(i),S=Z2(i),b=K2(c),D=l.createProgram();let M,x,U=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(vl).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b].filter(vl).join(`
`),x.length>0&&(x+=`
`)):(M=[My(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),x=[My(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,b,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==hs?"#define TONE_MAPPING":"",i.toneMapping!==hs?de.tonemapping_pars_fragment:"",i.toneMapping!==hs?W2("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Y2("linearToOutputTexel",i.outputColorSpace),j2(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(vl).join(`
`)),h=zp(h),h=yy(h,i),h=xy(h,i),d=zp(d),d=yy(d,i),d=xy(d,i),h=Sy(h),d=Sy(d),i.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===w_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===w_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const L=U+M+h,w=U+x+d,I=gy(l,l.VERTEX_SHADER,L),z=gy(l,l.FRAGMENT_SHADER,w);l.attachShader(D,I),l.attachShader(D,z),i.index0AttributeName!==void 0?l.bindAttribLocation(D,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(D,0,"position"),l.linkProgram(D);function P(H){if(o.debug.checkShaderErrors){const it=l.getProgramInfoLog(D).trim(),tt=l.getShaderInfoLog(I).trim(),ct=l.getShaderInfoLog(z).trim();let ut=!0,q=!0;if(l.getProgramParameter(D,l.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,D,I,z);else{const st=_y(l,I,"vertex"),Q=_y(l,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(D,l.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+it+`
`+st+`
`+Q)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(tt===""||ct==="")&&(q=!1);q&&(H.diagnostics={runnable:ut,programLog:it,vertexShader:{log:tt,prefix:M},fragmentShader:{log:ct,prefix:x}})}l.deleteShader(I),l.deleteShader(z),B=new Ac(l,D),C=Q2(l,D)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let C;this.getAttributes=function(){return C===void 0&&P(this),C};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=l.getProgramParameter(D,V2)),T},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(D),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=k2++,this.cacheKey=e,this.usedTimes=1,this.program=D,this.vertexShader=I,this.fragmentShader=z,this}let uR=0;class cR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,s=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let s=i.get(e);return s===void 0&&(s=new Set,i.set(e,s)),s}_getShaderStage(e){const i=this.shaderCache;let s=i.get(e);return s===void 0&&(s=new fR(e),i.set(e,s)),s}}class fR{constructor(e){this.id=uR++,this.code=e,this.usedTimes=0}}function hR(o,e,i,s,l,c,h){const d=new jp,p=new cR,m=new Set,v=[],g=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(C){return m.add(C),C===0?"uv":`uv${C}`}function M(C,T,H,it,tt){const ct=it.fog,ut=tt.geometry,q=C.isMeshStandardMaterial?it.environment:null,st=(C.isMeshStandardMaterial?i:e).get(C.envMap||q),Q=st&&st.mapping===Uc?st.image.height:null,vt=b[C.type];C.precision!==null&&(S=l.getMaxPrecision(C.precision),S!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",S,"instead."));const xt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,kt=xt!==void 0?xt.length:0;let te=0;ut.morphAttributes.position!==void 0&&(te=1),ut.morphAttributes.normal!==void 0&&(te=2),ut.morphAttributes.color!==void 0&&(te=3);let le,A,k,ft;if(vt){const Ae=ji[vt];le=Ae.vertexShader,A=Ae.fragmentShader}else le=C.vertexShader,A=C.fragmentShader,p.update(C),k=p.getVertexShaderID(C),ft=p.getFragmentShaderID(C);const lt=o.getRenderTarget(),Mt=o.state.buffers.depth.getReversed(),Rt=tt.isInstancedMesh===!0,zt=tt.isBatchedMesh===!0,At=!!C.map,wt=!!C.matcap,we=!!st,V=!!C.aoMap,an=!!C.lightMap,Ot=!!C.bumpMap,Kt=!!C.normalMap,Et=!!C.displacementMap,Gt=!!C.emissiveMap,Nt=!!C.metalnessMap,O=!!C.roughnessMap,R=C.anisotropy>0,nt=C.clearcoat>0,gt=C.dispersion>0,yt=C.iridescence>0,mt=C.sheen>0,Zt=C.transmission>0,Pt=R&&!!C.anisotropyMap,It=nt&&!!C.clearcoatMap,pe=nt&&!!C.clearcoatNormalMap,bt=nt&&!!C.clearcoatRoughnessMap,Xt=yt&&!!C.iridescenceMap,ee=yt&&!!C.iridescenceThicknessMap,Jt=mt&&!!C.sheenColorMap,Yt=mt&&!!C.sheenRoughnessMap,_e=!!C.specularMap,ue=!!C.specularColorMap,Fe=!!C.specularIntensityMap,Y=Zt&&!!C.transmissionMap,Ft=Zt&&!!C.thicknessMap,ht=!!C.gradientMap,_t=!!C.alphaMap,Ht=C.alphaTest>0,Vt=!!C.alphaHash,oe=!!C.extensions;let Je=hs;C.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Je=o.toneMapping);const xn={shaderID:vt,shaderType:C.type,shaderName:C.name,vertexShader:le,fragmentShader:A,defines:C.defines,customVertexShaderID:k,customFragmentShaderID:ft,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:S,batching:zt,batchingColor:zt&&tt._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&tt.instanceColor!==null,instancingMorph:Rt&&tt.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:fo,alphaToCoverage:!!C.alphaToCoverage,map:At,matcap:wt,envMap:we,envMapMode:we&&st.mapping,envMapCubeUVHeight:Q,aoMap:V,lightMap:an,bumpMap:Ot,normalMap:Kt,displacementMap:y&&Et,emissiveMap:Gt,normalMapObjectSpace:Kt&&C.normalMapType===Y1,normalMapTangentSpace:Kt&&C.normalMapType===Qy,metalnessMap:Nt,roughnessMap:O,anisotropy:R,anisotropyMap:Pt,clearcoat:nt,clearcoatMap:It,clearcoatNormalMap:pe,clearcoatRoughnessMap:bt,dispersion:gt,iridescence:yt,iridescenceMap:Xt,iridescenceThicknessMap:ee,sheen:mt,sheenColorMap:Jt,sheenRoughnessMap:Yt,specularMap:_e,specularColorMap:ue,specularIntensityMap:Fe,transmission:Zt,transmissionMap:Y,thicknessMap:Ft,gradientMap:ht,opaque:C.transparent===!1&&C.blending===no&&C.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ht,alphaHash:Vt,combine:C.combine,mapUv:At&&D(C.map.channel),aoMapUv:V&&D(C.aoMap.channel),lightMapUv:an&&D(C.lightMap.channel),bumpMapUv:Ot&&D(C.bumpMap.channel),normalMapUv:Kt&&D(C.normalMap.channel),displacementMapUv:Et&&D(C.displacementMap.channel),emissiveMapUv:Gt&&D(C.emissiveMap.channel),metalnessMapUv:Nt&&D(C.metalnessMap.channel),roughnessMapUv:O&&D(C.roughnessMap.channel),anisotropyMapUv:Pt&&D(C.anisotropyMap.channel),clearcoatMapUv:It&&D(C.clearcoatMap.channel),clearcoatNormalMapUv:pe&&D(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&D(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Xt&&D(C.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&D(C.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&D(C.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&D(C.sheenRoughnessMap.channel),specularMapUv:_e&&D(C.specularMap.channel),specularColorMapUv:ue&&D(C.specularColorMap.channel),specularIntensityMapUv:Fe&&D(C.specularIntensityMap.channel),transmissionMapUv:Y&&D(C.transmissionMap.channel),thicknessMapUv:Ft&&D(C.thicknessMap.channel),alphaMapUv:_t&&D(C.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(Kt||R),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!ut.attributes.uv&&(At||_t),fog:!!ct,useFog:C.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Mt,skinning:tt.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:kt,morphTextureStride:te,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&H.length>0,shadowMapType:o.shadowMap.type,toneMapping:Je,decodeVideoTexture:At&&C.map.isVideoTexture===!0&&Le.getTransfer(C.map.colorSpace)===Ge,decodeVideoTextureEmissive:Gt&&C.emissiveMap.isVideoTexture===!0&&Le.getTransfer(C.emissiveMap.colorSpace)===Ge,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ea,flipSided:C.side===ti,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:oe&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&C.extensions.multiDraw===!0||zt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return xn.vertexUv1s=m.has(1),xn.vertexUv2s=m.has(2),xn.vertexUv3s=m.has(3),m.clear(),xn}function x(C){const T=[];if(C.shaderID?T.push(C.shaderID):(T.push(C.customVertexShaderID),T.push(C.customFragmentShaderID)),C.defines!==void 0)for(const H in C.defines)T.push(H),T.push(C.defines[H]);return C.isRawShaderMaterial===!1&&(U(T,C),L(T,C),T.push(o.outputColorSpace)),T.push(C.customProgramCacheKey),T.join()}function U(C,T){C.push(T.precision),C.push(T.outputColorSpace),C.push(T.envMapMode),C.push(T.envMapCubeUVHeight),C.push(T.mapUv),C.push(T.alphaMapUv),C.push(T.lightMapUv),C.push(T.aoMapUv),C.push(T.bumpMapUv),C.push(T.normalMapUv),C.push(T.displacementMapUv),C.push(T.emissiveMapUv),C.push(T.metalnessMapUv),C.push(T.roughnessMapUv),C.push(T.anisotropyMapUv),C.push(T.clearcoatMapUv),C.push(T.clearcoatNormalMapUv),C.push(T.clearcoatRoughnessMapUv),C.push(T.iridescenceMapUv),C.push(T.iridescenceThicknessMapUv),C.push(T.sheenColorMapUv),C.push(T.sheenRoughnessMapUv),C.push(T.specularMapUv),C.push(T.specularColorMapUv),C.push(T.specularIntensityMapUv),C.push(T.transmissionMapUv),C.push(T.thicknessMapUv),C.push(T.combine),C.push(T.fogExp2),C.push(T.sizeAttenuation),C.push(T.morphTargetsCount),C.push(T.morphAttributeCount),C.push(T.numDirLights),C.push(T.numPointLights),C.push(T.numSpotLights),C.push(T.numSpotLightMaps),C.push(T.numHemiLights),C.push(T.numRectAreaLights),C.push(T.numDirLightShadows),C.push(T.numPointLightShadows),C.push(T.numSpotLightShadows),C.push(T.numSpotLightShadowsWithMaps),C.push(T.numLightProbes),C.push(T.shadowMapType),C.push(T.toneMapping),C.push(T.numClippingPlanes),C.push(T.numClipIntersection),C.push(T.depthPacking)}function L(C,T){d.disableAll(),T.supportsVertexTextures&&d.enable(0),T.instancing&&d.enable(1),T.instancingColor&&d.enable(2),T.instancingMorph&&d.enable(3),T.matcap&&d.enable(4),T.envMap&&d.enable(5),T.normalMapObjectSpace&&d.enable(6),T.normalMapTangentSpace&&d.enable(7),T.clearcoat&&d.enable(8),T.iridescence&&d.enable(9),T.alphaTest&&d.enable(10),T.vertexColors&&d.enable(11),T.vertexAlphas&&d.enable(12),T.vertexUv1s&&d.enable(13),T.vertexUv2s&&d.enable(14),T.vertexUv3s&&d.enable(15),T.vertexTangents&&d.enable(16),T.anisotropy&&d.enable(17),T.alphaHash&&d.enable(18),T.batching&&d.enable(19),T.dispersion&&d.enable(20),T.batchingColor&&d.enable(21),C.push(d.mask),d.disableAll(),T.fog&&d.enable(0),T.useFog&&d.enable(1),T.flatShading&&d.enable(2),T.logarithmicDepthBuffer&&d.enable(3),T.reverseDepthBuffer&&d.enable(4),T.skinning&&d.enable(5),T.morphTargets&&d.enable(6),T.morphNormals&&d.enable(7),T.morphColors&&d.enable(8),T.premultipliedAlpha&&d.enable(9),T.shadowMapEnabled&&d.enable(10),T.doubleSided&&d.enable(11),T.flipSided&&d.enable(12),T.useDepthPacking&&d.enable(13),T.dithering&&d.enable(14),T.transmission&&d.enable(15),T.sheen&&d.enable(16),T.opaque&&d.enable(17),T.pointsUvs&&d.enable(18),T.decodeVideoTexture&&d.enable(19),T.decodeVideoTextureEmissive&&d.enable(20),T.alphaToCoverage&&d.enable(21),C.push(d.mask)}function w(C){const T=b[C.type];let H;if(T){const it=ji[T];H=ME.clone(it.uniforms)}else H=C.uniforms;return H}function I(C,T){let H;for(let it=0,tt=v.length;it<tt;it++){const ct=v[it];if(ct.cacheKey===T){H=ct,++H.usedTimes;break}}return H===void 0&&(H=new lR(o,T,C,c),v.push(H)),H}function z(C){if(--C.usedTimes===0){const T=v.indexOf(C);v[T]=v[v.length-1],v.pop(),C.destroy()}}function P(C){p.remove(C)}function B(){p.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:w,acquireProgram:I,releaseProgram:z,releaseShaderCache:P,programs:v,dispose:B}}function dR(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:s,update:l,dispose:c}}function pR(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Ey(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ty(){const o=[];let e=0;const i=[],s=[],l=[];function c(){e=0,i.length=0,s.length=0,l.length=0}function h(g,y,S,b,D,M){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:y,material:S,groupOrder:b,renderOrder:g.renderOrder,z:D,group:M},o[e]=x):(x.id=g.id,x.object=g,x.geometry=y,x.material=S,x.groupOrder=b,x.renderOrder=g.renderOrder,x.z=D,x.group=M),e++,x}function d(g,y,S,b,D,M){const x=h(g,y,S,b,D,M);S.transmission>0?s.push(x):S.transparent===!0?l.push(x):i.push(x)}function p(g,y,S,b,D,M){const x=h(g,y,S,b,D,M);S.transmission>0?s.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(g,y){i.length>1&&i.sort(g||pR),s.length>1&&s.sort(y||Ey),l.length>1&&l.sort(y||Ey)}function v(){for(let g=e,y=o.length;g<y;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function mR(){let o=new WeakMap;function e(s,l){const c=o.get(s);let h;return c===void 0?(h=new Ty,o.set(s,[h])):l>=c.length?(h=new Ty,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function gR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new X,color:new ye};break;case"SpotLight":i={position:new X,direction:new X,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new X,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new X,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new X,halfWidth:new X,halfHeight:new X};break}return o[e.id]=i,i}}}function vR(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let _R=0;function yR(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function xR(o){const e=new gR,i=vR(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new X);const l=new X,c=new Qe,h=new Qe;function d(m){let v=0,g=0,y=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let S=0,b=0,D=0,M=0,x=0,U=0,L=0,w=0,I=0,z=0,P=0;m.sort(yR);for(let C=0,T=m.length;C<T;C++){const H=m[C],it=H.color,tt=H.intensity,ct=H.distance,ut=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)v+=it.r*tt,g+=it.g*tt,y+=it.b*tt;else if(H.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(H.sh.coefficients[q],tt);P++}else if(H.isDirectionalLight){const q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const st=H.shadow,Q=i.get(H);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,s.directionalShadow[S]=Q,s.directionalShadowMap[S]=ut,s.directionalShadowMatrix[S]=H.shadow.matrix,U++}s.directional[S]=q,S++}else if(H.isSpotLight){const q=e.get(H);q.position.setFromMatrixPosition(H.matrixWorld),q.color.copy(it).multiplyScalar(tt),q.distance=ct,q.coneCos=Math.cos(H.angle),q.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),q.decay=H.decay,s.spot[D]=q;const st=H.shadow;if(H.map&&(s.spotLightMap[I]=H.map,I++,st.updateMatrices(H),H.castShadow&&z++),s.spotLightMatrix[D]=st.matrix,H.castShadow){const Q=i.get(H);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,s.spotShadow[D]=Q,s.spotShadowMap[D]=ut,w++}D++}else if(H.isRectAreaLight){const q=e.get(H);q.color.copy(it).multiplyScalar(tt),q.halfWidth.set(H.width*.5,0,0),q.halfHeight.set(0,H.height*.5,0),s.rectArea[M]=q,M++}else if(H.isPointLight){const q=e.get(H);if(q.color.copy(H.color).multiplyScalar(H.intensity),q.distance=H.distance,q.decay=H.decay,H.castShadow){const st=H.shadow,Q=i.get(H);Q.shadowIntensity=st.intensity,Q.shadowBias=st.bias,Q.shadowNormalBias=st.normalBias,Q.shadowRadius=st.radius,Q.shadowMapSize=st.mapSize,Q.shadowCameraNear=st.camera.near,Q.shadowCameraFar=st.camera.far,s.pointShadow[b]=Q,s.pointShadowMap[b]=ut,s.pointShadowMatrix[b]=H.shadow.matrix,L++}s.point[b]=q,b++}else if(H.isHemisphereLight){const q=e.get(H);q.skyColor.copy(H.color).multiplyScalar(tt),q.groundColor.copy(H.groundColor).multiplyScalar(tt),s.hemi[x]=q,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Bt.LTC_FLOAT_1,s.rectAreaLTC2=Bt.LTC_FLOAT_2):(s.rectAreaLTC1=Bt.LTC_HALF_1,s.rectAreaLTC2=Bt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=y;const B=s.hash;(B.directionalLength!==S||B.pointLength!==b||B.spotLength!==D||B.rectAreaLength!==M||B.hemiLength!==x||B.numDirectionalShadows!==U||B.numPointShadows!==L||B.numSpotShadows!==w||B.numSpotMaps!==I||B.numLightProbes!==P)&&(s.directional.length=S,s.spot.length=D,s.rectArea.length=M,s.point.length=b,s.hemi.length=x,s.directionalShadow.length=U,s.directionalShadowMap.length=U,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=U,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=w+I-z,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=P,B.directionalLength=S,B.pointLength=b,B.spotLength=D,B.rectAreaLength=M,B.hemiLength=x,B.numDirectionalShadows=U,B.numPointShadows=L,B.numSpotShadows=w,B.numSpotMaps=I,B.numLightProbes=P,s.version=_R++)}function p(m,v){let g=0,y=0,S=0,b=0,D=0;const M=v.matrixWorldInverse;for(let x=0,U=m.length;x<U;x++){const L=m[x];if(L.isDirectionalLight){const w=s.directional[g];w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),g++}else if(L.isSpotLight){const w=s.spot[S];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),S++}else if(L.isRectAreaLight){const w=s.rectArea[b];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),h.identity(),c.copy(L.matrixWorld),c.premultiply(M),h.extractRotation(c),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),b++}else if(L.isPointLight){const w=s.point[y];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(M),y++}else if(L.isHemisphereLight){const w=s.hemi[D];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(M),D++}}}return{setup:d,setupView:p,state:s}}function by(o){const e=new xR(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function h(v){s.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function SR(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new by(o),e.set(l,[d])):c>=h.length?(d=new by(o),h.push(d)):d=h[c],d}function s(){e=new WeakMap}return{get:i,dispose:s}}const MR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ER=`uniform sampler2D shadow_pass;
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
}`;function TR(o,e,i){let s=new Zp;const l=new Wt,c=new Wt,h=new Ve,d=new XE({depthPacking:q1}),p=new qE,m={},v=i.maxTextureSize,g={[ds]:ti,[ti]:ds,[Ea]:Ea},y=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:MR,fragmentShader:ER}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const b=new Ei;b.setAttribute("position",new Ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new en(b,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zy;let x=this.type;this.render=function(z,P,B){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const C=o.getRenderTarget(),T=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),it=o.state;it.setBlending(fs),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);const tt=x!==Ma&&this.type===Ma,ct=x===Ma&&this.type!==Ma;for(let ut=0,q=z.length;ut<q;ut++){const st=z[ut],Q=st.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;l.copy(Q.mapSize);const vt=Q.getFrameExtents();if(l.multiply(vt),c.copy(Q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/vt.x),l.x=c.x*vt.x,Q.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/vt.y),l.y=c.y*vt.y,Q.mapSize.y=c.y)),Q.map===null||tt===!0||ct===!0){const kt=this.type!==Ma?{minFilter:Pi,magFilter:Pi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Qs(l.x,l.y,kt),Q.map.texture.name=st.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const xt=Q.getViewportCount();for(let kt=0;kt<xt;kt++){const te=Q.getViewport(kt);h.set(c.x*te.x,c.y*te.y,c.x*te.z,c.y*te.w),it.viewport(h),Q.updateMatrices(st,kt),s=Q.getFrustum(),w(P,B,Q.camera,st,this.type)}Q.isPointLightShadow!==!0&&this.type===Ma&&U(Q,B),Q.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(C,T,H)};function U(z,P){const B=e.update(D);y.defines.VSM_SAMPLES!==z.blurSamples&&(y.defines.VSM_SAMPLES=z.blurSamples,S.defines.VSM_SAMPLES=z.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Qs(l.x,l.y)),y.uniforms.shadow_pass.value=z.map.texture,y.uniforms.resolution.value=z.mapSize,y.uniforms.radius.value=z.radius,o.setRenderTarget(z.mapPass),o.clear(),o.renderBufferDirect(P,null,B,y,D,null),S.uniforms.shadow_pass.value=z.mapPass.texture,S.uniforms.resolution.value=z.mapSize,S.uniforms.radius.value=z.radius,o.setRenderTarget(z.map),o.clear(),o.renderBufferDirect(P,null,B,S,D,null)}function L(z,P,B,C){let T=null;const H=B.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(H!==void 0)T=H;else if(T=B.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const it=T.uuid,tt=P.uuid;let ct=m[it];ct===void 0&&(ct={},m[it]=ct);let ut=ct[tt];ut===void 0&&(ut=T.clone(),ct[tt]=ut,P.addEventListener("dispose",I)),T=ut}if(T.visible=P.visible,T.wireframe=P.wireframe,C===Ma?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:g[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,B.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const it=o.properties.get(T);it.light=B}return T}function w(z,P,B,C,T){if(z.visible===!1)return;if(z.layers.test(P.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&T===Ma)&&(!z.frustumCulled||s.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,z.matrixWorld);const tt=e.update(z),ct=z.material;if(Array.isArray(ct)){const ut=tt.groups;for(let q=0,st=ut.length;q<st;q++){const Q=ut[q],vt=ct[Q.materialIndex];if(vt&&vt.visible){const xt=L(z,vt,C,T);z.onBeforeShadow(o,z,P,B,tt,xt,Q),o.renderBufferDirect(B,null,tt,xt,z,Q),z.onAfterShadow(o,z,P,B,tt,xt,Q)}}}else if(ct.visible){const ut=L(z,ct,C,T);z.onBeforeShadow(o,z,P,B,tt,ut,null),o.renderBufferDirect(B,null,tt,ut,z,null),z.onAfterShadow(o,z,P,B,tt,ut,null)}}const it=z.children;for(let tt=0,ct=it.length;tt<ct;tt++)w(it[tt],P,B,C,T)}function I(z){z.target.removeEventListener("dispose",I);for(const B in m){const C=m[B],T=z.target.uuid;T in C&&(C[T].dispose(),delete C[T])}}}const bR={[Jd]:$d,[tp]:ip,[ep]:ap,[ro]:np,[$d]:Jd,[ip]:tp,[ap]:ep,[np]:ro};function AR(o,e){function i(){let Y=!1;const Ft=new Ve;let ht=null;const _t=new Ve(0,0,0,0);return{setMask:function(Ht){ht!==Ht&&!Y&&(o.colorMask(Ht,Ht,Ht,Ht),ht=Ht)},setLocked:function(Ht){Y=Ht},setClear:function(Ht,Vt,oe,Je,xn){xn===!0&&(Ht*=Je,Vt*=Je,oe*=Je),Ft.set(Ht,Vt,oe,Je),_t.equals(Ft)===!1&&(o.clearColor(Ht,Vt,oe,Je),_t.copy(Ft))},reset:function(){Y=!1,ht=null,_t.set(-1,0,0,0)}}}function s(){let Y=!1,Ft=!1,ht=null,_t=null,Ht=null;return{setReversed:function(Vt){if(Ft!==Vt){const oe=e.get("EXT_clip_control");Ft?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT);const Je=Ht;Ht=null,this.setClear(Je)}Ft=Vt},getReversed:function(){return Ft},setTest:function(Vt){Vt?lt(o.DEPTH_TEST):Mt(o.DEPTH_TEST)},setMask:function(Vt){ht!==Vt&&!Y&&(o.depthMask(Vt),ht=Vt)},setFunc:function(Vt){if(Ft&&(Vt=bR[Vt]),_t!==Vt){switch(Vt){case Jd:o.depthFunc(o.NEVER);break;case $d:o.depthFunc(o.ALWAYS);break;case tp:o.depthFunc(o.LESS);break;case ro:o.depthFunc(o.LEQUAL);break;case ep:o.depthFunc(o.EQUAL);break;case np:o.depthFunc(o.GEQUAL);break;case ip:o.depthFunc(o.GREATER);break;case ap:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Vt}},setLocked:function(Vt){Y=Vt},setClear:function(Vt){Ht!==Vt&&(Ft&&(Vt=1-Vt),o.clearDepth(Vt),Ht=Vt)},reset:function(){Y=!1,ht=null,_t=null,Ht=null,Ft=!1}}}function l(){let Y=!1,Ft=null,ht=null,_t=null,Ht=null,Vt=null,oe=null,Je=null,xn=null;return{setTest:function(Ae){Y||(Ae?lt(o.STENCIL_TEST):Mt(o.STENCIL_TEST))},setMask:function(Ae){Ft!==Ae&&!Y&&(o.stencilMask(Ae),Ft=Ae)},setFunc:function(Ae,Ze,Sn){(ht!==Ae||_t!==Ze||Ht!==Sn)&&(o.stencilFunc(Ae,Ze,Sn),ht=Ae,_t=Ze,Ht=Sn)},setOp:function(Ae,Ze,Sn){(Vt!==Ae||oe!==Ze||Je!==Sn)&&(o.stencilOp(Ae,Ze,Sn),Vt=Ae,oe=Ze,Je=Sn)},setLocked:function(Ae){Y=Ae},setClear:function(Ae){xn!==Ae&&(o.clearStencil(Ae),xn=Ae)},reset:function(){Y=!1,Ft=null,ht=null,_t=null,Ht=null,Vt=null,oe=null,Je=null,xn=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let v={},g={},y=new WeakMap,S=[],b=null,D=!1,M=null,x=null,U=null,L=null,w=null,I=null,z=null,P=new ye(0,0,0),B=0,C=!1,T=null,H=null,it=null,tt=null,ct=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,st=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Q)[1]),q=st>=1):Q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),q=st>=2);let vt=null,xt={};const kt=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),le=new Ve().fromArray(kt),A=new Ve().fromArray(te);function k(Y,Ft,ht,_t){const Ht=new Uint8Array(4),Vt=o.createTexture();o.bindTexture(Y,Vt),o.texParameteri(Y,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(Y,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let oe=0;oe<ht;oe++)Y===o.TEXTURE_3D||Y===o.TEXTURE_2D_ARRAY?o.texImage3D(Ft,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ht):o.texImage2D(Ft+oe,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ht);return Vt}const ft={};ft[o.TEXTURE_2D]=k(o.TEXTURE_2D,o.TEXTURE_2D,1),ft[o.TEXTURE_CUBE_MAP]=k(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[o.TEXTURE_2D_ARRAY]=k(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ft[o.TEXTURE_3D]=k(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),lt(o.DEPTH_TEST),h.setFunc(ro),Ot(!1),Kt(M_),lt(o.CULL_FACE),V(fs);function lt(Y){v[Y]!==!0&&(o.enable(Y),v[Y]=!0)}function Mt(Y){v[Y]!==!1&&(o.disable(Y),v[Y]=!1)}function Rt(Y,Ft){return g[Y]!==Ft?(o.bindFramebuffer(Y,Ft),g[Y]=Ft,Y===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Ft),Y===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Ft),!0):!1}function zt(Y,Ft){let ht=S,_t=!1;if(Y){ht=y.get(Ft),ht===void 0&&(ht=[],y.set(Ft,ht));const Ht=Y.textures;if(ht.length!==Ht.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Vt=0,oe=Ht.length;Vt<oe;Vt++)ht[Vt]=o.COLOR_ATTACHMENT0+Vt;ht.length=Ht.length,_t=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ht)}function At(Y){return b!==Y?(o.useProgram(Y),b=Y,!0):!1}const wt={[qs]:o.FUNC_ADD,[_1]:o.FUNC_SUBTRACT,[y1]:o.FUNC_REVERSE_SUBTRACT};wt[x1]=o.MIN,wt[S1]=o.MAX;const we={[M1]:o.ZERO,[E1]:o.ONE,[T1]:o.SRC_COLOR,[Kd]:o.SRC_ALPHA,[D1]:o.SRC_ALPHA_SATURATE,[w1]:o.DST_COLOR,[A1]:o.DST_ALPHA,[b1]:o.ONE_MINUS_SRC_COLOR,[Qd]:o.ONE_MINUS_SRC_ALPHA,[C1]:o.ONE_MINUS_DST_COLOR,[R1]:o.ONE_MINUS_DST_ALPHA,[N1]:o.CONSTANT_COLOR,[U1]:o.ONE_MINUS_CONSTANT_COLOR,[L1]:o.CONSTANT_ALPHA,[O1]:o.ONE_MINUS_CONSTANT_ALPHA};function V(Y,Ft,ht,_t,Ht,Vt,oe,Je,xn,Ae){if(Y===fs){D===!0&&(Mt(o.BLEND),D=!1);return}if(D===!1&&(lt(o.BLEND),D=!0),Y!==v1){if(Y!==M||Ae!==C){if((x!==qs||w!==qs)&&(o.blendEquation(o.FUNC_ADD),x=qs,w=qs),Ae)switch(Y){case no:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case E_:o.blendFunc(o.ONE,o.ONE);break;case T_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case no:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case E_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case T_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case b_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}U=null,L=null,I=null,z=null,P.set(0,0,0),B=0,M=Y,C=Ae}return}Ht=Ht||Ft,Vt=Vt||ht,oe=oe||_t,(Ft!==x||Ht!==w)&&(o.blendEquationSeparate(wt[Ft],wt[Ht]),x=Ft,w=Ht),(ht!==U||_t!==L||Vt!==I||oe!==z)&&(o.blendFuncSeparate(we[ht],we[_t],we[Vt],we[oe]),U=ht,L=_t,I=Vt,z=oe),(Je.equals(P)===!1||xn!==B)&&(o.blendColor(Je.r,Je.g,Je.b,xn),P.copy(Je),B=xn),M=Y,C=!1}function an(Y,Ft){Y.side===Ea?Mt(o.CULL_FACE):lt(o.CULL_FACE);let ht=Y.side===ti;Ft&&(ht=!ht),Ot(ht),Y.blending===no&&Y.transparent===!1?V(fs):V(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),h.setFunc(Y.depthFunc),h.setTest(Y.depthTest),h.setMask(Y.depthWrite),c.setMask(Y.colorWrite);const _t=Y.stencilWrite;d.setTest(_t),_t&&(d.setMask(Y.stencilWriteMask),d.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),d.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Gt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Mt(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(Y){T!==Y&&(Y?o.frontFace(o.CW):o.frontFace(o.CCW),T=Y)}function Kt(Y){Y!==m1?(lt(o.CULL_FACE),Y!==H&&(Y===M_?o.cullFace(o.BACK):Y===g1?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Mt(o.CULL_FACE),H=Y}function Et(Y){Y!==it&&(q&&o.lineWidth(Y),it=Y)}function Gt(Y,Ft,ht){Y?(lt(o.POLYGON_OFFSET_FILL),(tt!==Ft||ct!==ht)&&(o.polygonOffset(Ft,ht),tt=Ft,ct=ht)):Mt(o.POLYGON_OFFSET_FILL)}function Nt(Y){Y?lt(o.SCISSOR_TEST):Mt(o.SCISSOR_TEST)}function O(Y){Y===void 0&&(Y=o.TEXTURE0+ut-1),vt!==Y&&(o.activeTexture(Y),vt=Y)}function R(Y,Ft,ht){ht===void 0&&(vt===null?ht=o.TEXTURE0+ut-1:ht=vt);let _t=xt[ht];_t===void 0&&(_t={type:void 0,texture:void 0},xt[ht]=_t),(_t.type!==Y||_t.texture!==Ft)&&(vt!==ht&&(o.activeTexture(ht),vt=ht),o.bindTexture(Y,Ft||ft[Y]),_t.type=Y,_t.texture=Ft)}function nt(){const Y=xt[vt];Y!==void 0&&Y.type!==void 0&&(o.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function gt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function mt(){try{o.texSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Zt(){try{o.texSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Pt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function It(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{o.texStorage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Xt(){try{o.texImage2D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ee(){try{o.texImage3D.apply(o,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Jt(Y){le.equals(Y)===!1&&(o.scissor(Y.x,Y.y,Y.z,Y.w),le.copy(Y))}function Yt(Y){A.equals(Y)===!1&&(o.viewport(Y.x,Y.y,Y.z,Y.w),A.copy(Y))}function _e(Y,Ft){let ht=m.get(Ft);ht===void 0&&(ht=new WeakMap,m.set(Ft,ht));let _t=ht.get(Y);_t===void 0&&(_t=o.getUniformBlockIndex(Ft,Y.name),ht.set(Y,_t))}function ue(Y,Ft){const _t=m.get(Ft).get(Y);p.get(Ft)!==_t&&(o.uniformBlockBinding(Ft,_t,Y.__bindingPointIndex),p.set(Ft,_t))}function Fe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},vt=null,xt={},g={},y=new WeakMap,S=[],b=null,D=!1,M=null,x=null,U=null,L=null,w=null,I=null,z=null,P=new ye(0,0,0),B=0,C=!1,T=null,H=null,it=null,tt=null,ct=null,le.set(0,0,o.canvas.width,o.canvas.height),A.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:lt,disable:Mt,bindFramebuffer:Rt,drawBuffers:zt,useProgram:At,setBlending:V,setMaterial:an,setFlipSided:Ot,setCullFace:Kt,setLineWidth:Et,setPolygonOffset:Gt,setScissorTest:Nt,activeTexture:O,bindTexture:R,unbindTexture:nt,compressedTexImage2D:gt,compressedTexImage3D:yt,texImage2D:Xt,texImage3D:ee,updateUBOMapping:_e,uniformBlockBinding:ue,texStorage2D:pe,texStorage3D:bt,texSubImage2D:mt,texSubImage3D:Zt,compressedTexSubImage2D:Pt,compressedTexSubImage3D:It,scissor:Jt,viewport:Yt,reset:Fe}}function RR(o,e,i,s,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Wt,v=new WeakMap;let g;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(O,R){return S?new OffscreenCanvas(O,R):Dc("canvas")}function D(O,R,nt){let gt=1;const yt=Nt(O);if((yt.width>nt||yt.height>nt)&&(gt=nt/Math.max(yt.width,yt.height)),gt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const mt=Math.floor(gt*yt.width),Zt=Math.floor(gt*yt.height);g===void 0&&(g=b(mt,Zt));const Pt=R?b(mt,Zt):g;return Pt.width=mt,Pt.height=Zt,Pt.getContext("2d").drawImage(O,0,0,mt,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+mt+"x"+Zt+")."),Pt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function M(O){return O.generateMipmaps}function x(O){o.generateMipmap(O)}function U(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function L(O,R,nt,gt,yt=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let mt=R;if(R===o.RED&&(nt===o.FLOAT&&(mt=o.R32F),nt===o.HALF_FLOAT&&(mt=o.R16F),nt===o.UNSIGNED_BYTE&&(mt=o.R8)),R===o.RED_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.R8UI),nt===o.UNSIGNED_SHORT&&(mt=o.R16UI),nt===o.UNSIGNED_INT&&(mt=o.R32UI),nt===o.BYTE&&(mt=o.R8I),nt===o.SHORT&&(mt=o.R16I),nt===o.INT&&(mt=o.R32I)),R===o.RG&&(nt===o.FLOAT&&(mt=o.RG32F),nt===o.HALF_FLOAT&&(mt=o.RG16F),nt===o.UNSIGNED_BYTE&&(mt=o.RG8)),R===o.RG_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RG8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RG16UI),nt===o.UNSIGNED_INT&&(mt=o.RG32UI),nt===o.BYTE&&(mt=o.RG8I),nt===o.SHORT&&(mt=o.RG16I),nt===o.INT&&(mt=o.RG32I)),R===o.RGB_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),nt===o.UNSIGNED_INT&&(mt=o.RGB32UI),nt===o.BYTE&&(mt=o.RGB8I),nt===o.SHORT&&(mt=o.RGB16I),nt===o.INT&&(mt=o.RGB32I)),R===o.RGBA_INTEGER&&(nt===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),nt===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),nt===o.UNSIGNED_INT&&(mt=o.RGBA32UI),nt===o.BYTE&&(mt=o.RGBA8I),nt===o.SHORT&&(mt=o.RGBA16I),nt===o.INT&&(mt=o.RGBA32I)),R===o.RGB&&nt===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),R===o.RGBA){const Zt=yt?wc:Le.getTransfer(gt);nt===o.FLOAT&&(mt=o.RGBA32F),nt===o.HALF_FLOAT&&(mt=o.RGBA16F),nt===o.UNSIGNED_BYTE&&(mt=Zt===Ge?o.SRGB8_ALPHA8:o.RGBA8),nt===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),nt===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),mt}function w(O,R){let nt;return O?R===null||R===Ks||R===uo?nt=o.DEPTH24_STENCIL8:R===Ta?nt=o.DEPTH32F_STENCIL8:R===Sl&&(nt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ks||R===uo?nt=o.DEPTH_COMPONENT24:R===Ta?nt=o.DEPTH_COMPONENT32F:R===Sl&&(nt=o.DEPTH_COMPONENT16),nt}function I(O,R){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Pi&&O.minFilter!==Zi?Math.log2(Math.max(R.width,R.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?R.mipmaps.length:1}function z(O){const R=O.target;R.removeEventListener("dispose",z),B(R),R.isVideoTexture&&v.delete(R)}function P(O){const R=O.target;R.removeEventListener("dispose",P),T(R)}function B(O){const R=s.get(O);if(R.__webglInit===void 0)return;const nt=O.source,gt=y.get(nt);if(gt){const yt=gt[R.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&C(O),Object.keys(gt).length===0&&y.delete(nt)}s.remove(O)}function C(O){const R=s.get(O);o.deleteTexture(R.__webglTexture);const nt=O.source,gt=y.get(nt);delete gt[R.__cacheKey],h.memory.textures--}function T(O){const R=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(R.__webglFramebuffer[gt]))for(let yt=0;yt<R.__webglFramebuffer[gt].length;yt++)o.deleteFramebuffer(R.__webglFramebuffer[gt][yt]);else o.deleteFramebuffer(R.__webglFramebuffer[gt]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[gt])}else{if(Array.isArray(R.__webglFramebuffer))for(let gt=0;gt<R.__webglFramebuffer.length;gt++)o.deleteFramebuffer(R.__webglFramebuffer[gt]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let gt=0;gt<R.__webglColorRenderbuffer.length;gt++)R.__webglColorRenderbuffer[gt]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[gt]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const nt=O.textures;for(let gt=0,yt=nt.length;gt<yt;gt++){const mt=s.get(nt[gt]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),s.remove(nt[gt])}s.remove(O)}let H=0;function it(){H=0}function tt(){const O=H;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),H+=1,O}function ct(O){const R=[];return R.push(O.wrapS),R.push(O.wrapT),R.push(O.wrapR||0),R.push(O.magFilter),R.push(O.minFilter),R.push(O.anisotropy),R.push(O.internalFormat),R.push(O.format),R.push(O.type),R.push(O.generateMipmaps),R.push(O.premultiplyAlpha),R.push(O.flipY),R.push(O.unpackAlignment),R.push(O.colorSpace),R.join()}function ut(O,R){const nt=s.get(O);if(O.isVideoTexture&&Et(O),O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){const gt=O.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(nt,O,R);return}}i.bindTexture(o.TEXTURE_2D,nt.__webglTexture,o.TEXTURE0+R)}function q(O,R){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){A(nt,O,R);return}i.bindTexture(o.TEXTURE_2D_ARRAY,nt.__webglTexture,o.TEXTURE0+R)}function st(O,R){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){A(nt,O,R);return}i.bindTexture(o.TEXTURE_3D,nt.__webglTexture,o.TEXTURE0+R)}function Q(O,R){const nt=s.get(O);if(O.version>0&&nt.__version!==O.version){k(nt,O,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,nt.__webglTexture,o.TEXTURE0+R)}const vt={[Zs]:o.REPEAT,[Ws]:o.CLAMP_TO_EDGE,[op]:o.MIRRORED_REPEAT},xt={[Pi]:o.NEAREST,[k1]:o.NEAREST_MIPMAP_NEAREST,[Qu]:o.NEAREST_MIPMAP_LINEAR,[Zi]:o.LINEAR,[pd]:o.LINEAR_MIPMAP_NEAREST,[js]:o.LINEAR_MIPMAP_LINEAR},kt={[W1]:o.NEVER,[$1]:o.ALWAYS,[j1]:o.LESS,[Jy]:o.LEQUAL,[Z1]:o.EQUAL,[J1]:o.GEQUAL,[K1]:o.GREATER,[Q1]:o.NOTEQUAL};function te(O,R){if(R.type===Ta&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Zi||R.magFilter===pd||R.magFilter===Qu||R.magFilter===js||R.minFilter===Zi||R.minFilter===pd||R.minFilter===Qu||R.minFilter===js)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,vt[R.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,vt[R.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,vt[R.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,xt[R.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,xt[R.minFilter]),R.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,kt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Pi||R.minFilter!==Qu&&R.minFilter!==js||R.type===Ta&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const nt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function le(O,R){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,R.addEventListener("dispose",z));const gt=R.source;let yt=y.get(gt);yt===void 0&&(yt={},y.set(gt,yt));const mt=ct(R);if(mt!==O.__cacheKey){yt[mt]===void 0&&(yt[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,nt=!0),yt[mt].usedTimes++;const Zt=yt[O.__cacheKey];Zt!==void 0&&(yt[O.__cacheKey].usedTimes--,Zt.usedTimes===0&&C(R)),O.__cacheKey=mt,O.__webglTexture=yt[mt].texture}return nt}function A(O,R,nt){let gt=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(gt=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(gt=o.TEXTURE_3D);const yt=le(O,R),mt=R.source;i.bindTexture(gt,O.__webglTexture,o.TEXTURE0+nt);const Zt=s.get(mt);if(mt.version!==Zt.__version||yt===!0){i.activeTexture(o.TEXTURE0+nt);const Pt=Le.getPrimaries(Le.workingColorSpace),It=R.colorSpace===us?null:Le.getPrimaries(R.colorSpace),pe=R.colorSpace===us||Pt===It?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let bt=D(R.image,!1,l.maxTextureSize);bt=Gt(R,bt);const Xt=c.convert(R.format,R.colorSpace),ee=c.convert(R.type);let Jt=L(R.internalFormat,Xt,ee,R.colorSpace,R.isVideoTexture);te(gt,R);let Yt;const _e=R.mipmaps,ue=R.isVideoTexture!==!0,Fe=Zt.__version===void 0||yt===!0,Y=mt.dataReady,Ft=I(R,bt);if(R.isDepthTexture)Jt=w(R.format===co,R.type),Fe&&(ue?i.texStorage2D(o.TEXTURE_2D,1,Jt,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,Jt,bt.width,bt.height,0,Xt,ee,null));else if(R.isDataTexture)if(_e.length>0){ue&&Fe&&i.texStorage2D(o.TEXTURE_2D,Ft,Jt,_e[0].width,_e[0].height);for(let ht=0,_t=_e.length;ht<_t;ht++)Yt=_e[ht],ue?Y&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Yt.width,Yt.height,Xt,ee,Yt.data):i.texImage2D(o.TEXTURE_2D,ht,Jt,Yt.width,Yt.height,0,Xt,ee,Yt.data);R.generateMipmaps=!1}else ue?(Fe&&i.texStorage2D(o.TEXTURE_2D,Ft,Jt,bt.width,bt.height),Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Xt,ee,bt.data)):i.texImage2D(o.TEXTURE_2D,0,Jt,bt.width,bt.height,0,Xt,ee,bt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){ue&&Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ft,Jt,_e[0].width,_e[0].height,bt.depth);for(let ht=0,_t=_e.length;ht<_t;ht++)if(Yt=_e[ht],R.format!==Oi)if(Xt!==null)if(ue){if(Y)if(R.layerUpdates.size>0){const Ht=ey(Yt.width,Yt.height,R.format,R.type);for(const Vt of R.layerUpdates){const oe=Yt.data.subarray(Vt*Ht/Yt.data.BYTES_PER_ELEMENT,(Vt+1)*Ht/Yt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,Vt,Yt.width,Yt.height,1,Xt,oe)}R.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Yt.width,Yt.height,bt.depth,Xt,Yt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ht,Jt,Yt.width,Yt.height,bt.depth,0,Yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Y&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,ht,0,0,0,Yt.width,Yt.height,bt.depth,Xt,ee,Yt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,ht,Jt,Yt.width,Yt.height,bt.depth,0,Xt,ee,Yt.data)}else{ue&&Fe&&i.texStorage2D(o.TEXTURE_2D,Ft,Jt,_e[0].width,_e[0].height);for(let ht=0,_t=_e.length;ht<_t;ht++)Yt=_e[ht],R.format!==Oi?Xt!==null?ue?Y&&i.compressedTexSubImage2D(o.TEXTURE_2D,ht,0,0,Yt.width,Yt.height,Xt,Yt.data):i.compressedTexImage2D(o.TEXTURE_2D,ht,Jt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Y&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Yt.width,Yt.height,Xt,ee,Yt.data):i.texImage2D(o.TEXTURE_2D,ht,Jt,Yt.width,Yt.height,0,Xt,ee,Yt.data)}else if(R.isDataArrayTexture)if(ue){if(Fe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Ft,Jt,bt.width,bt.height,bt.depth),Y)if(R.layerUpdates.size>0){const ht=ey(bt.width,bt.height,R.format,R.type);for(const _t of R.layerUpdates){const Ht=bt.data.subarray(_t*ht/bt.data.BYTES_PER_ELEMENT,(_t+1)*ht/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,bt.width,bt.height,1,Xt,ee,Ht)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Xt,ee,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Jt,bt.width,bt.height,bt.depth,0,Xt,ee,bt.data);else if(R.isData3DTexture)ue?(Fe&&i.texStorage3D(o.TEXTURE_3D,Ft,Jt,bt.width,bt.height,bt.depth),Y&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Xt,ee,bt.data)):i.texImage3D(o.TEXTURE_3D,0,Jt,bt.width,bt.height,bt.depth,0,Xt,ee,bt.data);else if(R.isFramebufferTexture){if(Fe)if(ue)i.texStorage2D(o.TEXTURE_2D,Ft,Jt,bt.width,bt.height);else{let ht=bt.width,_t=bt.height;for(let Ht=0;Ht<Ft;Ht++)i.texImage2D(o.TEXTURE_2D,Ht,Jt,ht,_t,0,Xt,ee,null),ht>>=1,_t>>=1}}else if(_e.length>0){if(ue&&Fe){const ht=Nt(_e[0]);i.texStorage2D(o.TEXTURE_2D,Ft,Jt,ht.width,ht.height)}for(let ht=0,_t=_e.length;ht<_t;ht++)Yt=_e[ht],ue?Y&&i.texSubImage2D(o.TEXTURE_2D,ht,0,0,Xt,ee,Yt):i.texImage2D(o.TEXTURE_2D,ht,Jt,Xt,ee,Yt);R.generateMipmaps=!1}else if(ue){if(Fe){const ht=Nt(bt);i.texStorage2D(o.TEXTURE_2D,Ft,Jt,ht.width,ht.height)}Y&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Xt,ee,bt)}else i.texImage2D(o.TEXTURE_2D,0,Jt,Xt,ee,bt);M(R)&&x(gt),Zt.__version=mt.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function k(O,R,nt){if(R.image.length!==6)return;const gt=le(O,R),yt=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+nt);const mt=s.get(yt);if(yt.version!==mt.__version||gt===!0){i.activeTexture(o.TEXTURE0+nt);const Zt=Le.getPrimaries(Le.workingColorSpace),Pt=R.colorSpace===us?null:Le.getPrimaries(R.colorSpace),It=R.colorSpace===us||Zt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const pe=R.isCompressedTexture||R.image[0].isCompressedTexture,bt=R.image[0]&&R.image[0].isDataTexture,Xt=[];for(let _t=0;_t<6;_t++)!pe&&!bt?Xt[_t]=D(R.image[_t],!0,l.maxCubemapSize):Xt[_t]=bt?R.image[_t].image:R.image[_t],Xt[_t]=Gt(R,Xt[_t]);const ee=Xt[0],Jt=c.convert(R.format,R.colorSpace),Yt=c.convert(R.type),_e=L(R.internalFormat,Jt,Yt,R.colorSpace),ue=R.isVideoTexture!==!0,Fe=mt.__version===void 0||gt===!0,Y=yt.dataReady;let Ft=I(R,ee);te(o.TEXTURE_CUBE_MAP,R);let ht;if(pe){ue&&Fe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Ft,_e,ee.width,ee.height);for(let _t=0;_t<6;_t++){ht=Xt[_t].mipmaps;for(let Ht=0;Ht<ht.length;Ht++){const Vt=ht[Ht];R.format!==Oi?Jt!==null?ue?Y&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,0,0,Vt.width,Vt.height,Jt,Vt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,_e,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,0,0,Vt.width,Vt.height,Jt,Yt,Vt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht,_e,Vt.width,Vt.height,0,Jt,Yt,Vt.data)}}}else{if(ht=R.mipmaps,ue&&Fe){ht.length>0&&Ft++;const _t=Nt(Xt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Ft,_e,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Xt[_t].width,Xt[_t].height,Jt,Yt,Xt[_t].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,_e,Xt[_t].width,Xt[_t].height,0,Jt,Yt,Xt[_t].data);for(let Ht=0;Ht<ht.length;Ht++){const oe=ht[Ht].image[_t].image;ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,0,0,oe.width,oe.height,Jt,Yt,oe.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,_e,oe.width,oe.height,0,Jt,Yt,oe.data)}}else{ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Jt,Yt,Xt[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,_e,Jt,Yt,Xt[_t]);for(let Ht=0;Ht<ht.length;Ht++){const Vt=ht[Ht];ue?Y&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,0,0,Jt,Yt,Vt.image[_t]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ht+1,_e,Jt,Yt,Vt.image[_t])}}}M(R)&&x(o.TEXTURE_CUBE_MAP),mt.__version=yt.version,R.onUpdate&&R.onUpdate(R)}O.__version=R.version}function ft(O,R,nt,gt,yt,mt){const Zt=c.convert(nt.format,nt.colorSpace),Pt=c.convert(nt.type),It=L(nt.internalFormat,Zt,Pt,nt.colorSpace),pe=s.get(R),bt=s.get(nt);if(bt.__renderTarget=R,!pe.__hasExternalTextures){const Xt=Math.max(1,R.width>>mt),ee=Math.max(1,R.height>>mt);yt===o.TEXTURE_3D||yt===o.TEXTURE_2D_ARRAY?i.texImage3D(yt,mt,It,Xt,ee,R.depth,0,Zt,Pt,null):i.texImage2D(yt,mt,It,Xt,ee,0,Zt,Pt,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,gt,yt,bt.__webglTexture,0,Ot(R)):(yt===o.TEXTURE_2D||yt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,gt,yt,bt.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(O,R,nt){if(o.bindRenderbuffer(o.RENDERBUFFER,O),R.depthBuffer){const gt=R.depthTexture,yt=gt&&gt.isDepthTexture?gt.type:null,mt=w(R.stencilBuffer,yt),Zt=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=Ot(R);Kt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Pt,mt,R.width,R.height):nt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Pt,mt,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,mt,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Zt,o.RENDERBUFFER,O)}else{const gt=R.textures;for(let yt=0;yt<gt.length;yt++){const mt=gt[yt],Zt=c.convert(mt.format,mt.colorSpace),Pt=c.convert(mt.type),It=L(mt.internalFormat,Zt,Pt,mt.colorSpace),pe=Ot(R);nt&&Kt(R)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,It,R.width,R.height):Kt(R)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,pe,It,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,It,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Mt(O,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const gt=s.get(R.depthTexture);gt.__renderTarget=R,(!gt.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),ut(R.depthTexture,0);const yt=gt.__webglTexture,mt=Ot(R);if(R.depthTexture.format===io)Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,yt,0);else if(R.depthTexture.format===co)Kt(R)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,yt,0);else throw new Error("Unknown depthTexture format")}function Rt(O){const R=s.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==O.depthTexture){const gt=O.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),gt){const yt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,gt.removeEventListener("dispose",yt)};gt.addEventListener("dispose",yt),R.__depthDisposeCallback=yt}R.__boundDepthTexture=gt}if(O.depthTexture&&!R.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");Mt(R.__webglFramebuffer,O)}else if(nt){R.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[gt]),R.__webglDepthbuffer[gt]===void 0)R.__webglDepthbuffer[gt]=o.createRenderbuffer(),lt(R.__webglDepthbuffer[gt],O,!1);else{const yt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=R.__webglDepthbuffer[gt];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,yt,o.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),lt(R.__webglDepthbuffer,O,!1);else{const gt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,yt=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,yt),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,yt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function zt(O,R,nt){const gt=s.get(O);R!==void 0&&ft(gt.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),nt!==void 0&&Rt(O)}function At(O){const R=O.texture,nt=s.get(O),gt=s.get(R);O.addEventListener("dispose",P);const yt=O.textures,mt=O.isWebGLCubeRenderTarget===!0,Zt=yt.length>1;if(Zt||(gt.__webglTexture===void 0&&(gt.__webglTexture=o.createTexture()),gt.__version=R.version,h.memory.textures++),mt){nt.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(R.mipmaps&&R.mipmaps.length>0){nt.__webglFramebuffer[Pt]=[];for(let It=0;It<R.mipmaps.length;It++)nt.__webglFramebuffer[Pt][It]=o.createFramebuffer()}else nt.__webglFramebuffer[Pt]=o.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){nt.__webglFramebuffer=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)nt.__webglFramebuffer[Pt]=o.createFramebuffer()}else nt.__webglFramebuffer=o.createFramebuffer();if(Zt)for(let Pt=0,It=yt.length;Pt<It;Pt++){const pe=s.get(yt[Pt]);pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&Kt(O)===!1){nt.__webglMultisampledFramebuffer=o.createFramebuffer(),nt.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let Pt=0;Pt<yt.length;Pt++){const It=yt[Pt];nt.__webglColorRenderbuffer[Pt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,nt.__webglColorRenderbuffer[Pt]);const pe=c.convert(It.format,It.colorSpace),bt=c.convert(It.type),Xt=L(It.internalFormat,pe,bt,It.colorSpace,O.isXRRenderTarget===!0),ee=Ot(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,ee,Xt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,nt.__webglColorRenderbuffer[Pt])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(nt.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,gt.__webglTexture),te(o.TEXTURE_CUBE_MAP,R);for(let Pt=0;Pt<6;Pt++)if(R.mipmaps&&R.mipmaps.length>0)for(let It=0;It<R.mipmaps.length;It++)ft(nt.__webglFramebuffer[Pt][It],O,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,It);else ft(nt.__webglFramebuffer[Pt],O,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);M(R)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Zt){for(let Pt=0,It=yt.length;Pt<It;Pt++){const pe=yt[Pt],bt=s.get(pe);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),te(o.TEXTURE_2D,pe),ft(nt.__webglFramebuffer,O,pe,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,0),M(pe)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Pt=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Pt=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Pt,gt.__webglTexture),te(Pt,R),R.mipmaps&&R.mipmaps.length>0)for(let It=0;It<R.mipmaps.length;It++)ft(nt.__webglFramebuffer[It],O,R,o.COLOR_ATTACHMENT0,Pt,It);else ft(nt.__webglFramebuffer,O,R,o.COLOR_ATTACHMENT0,Pt,0);M(R)&&x(Pt),i.unbindTexture()}O.depthBuffer&&Rt(O)}function wt(O){const R=O.textures;for(let nt=0,gt=R.length;nt<gt;nt++){const yt=R[nt];if(M(yt)){const mt=U(O),Zt=s.get(yt).__webglTexture;i.bindTexture(mt,Zt),x(mt),i.unbindTexture()}}}const we=[],V=[];function an(O){if(O.samples>0){if(Kt(O)===!1){const R=O.textures,nt=O.width,gt=O.height;let yt=o.COLOR_BUFFER_BIT;const mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Zt=s.get(O),Pt=R.length>1;if(Pt)for(let It=0;It<R.length;It++)i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let It=0;It<R.length;It++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=o.STENCIL_BUFFER_BIT)),Pt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[It]);const pe=s.get(R[It]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,pe,0)}o.blitFramebuffer(0,0,nt,gt,0,0,nt,gt,yt,o.NEAREST),p===!0&&(we.length=0,V.length=0,we.push(o.COLOR_ATTACHMENT0+It),O.depthBuffer&&O.resolveDepthBuffer===!1&&(we.push(mt),V.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,V)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,we))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Pt)for(let It=0;It<R.length;It++){i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.RENDERBUFFER,Zt.__webglColorRenderbuffer[It]);const pe=s.get(R[It]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Zt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+It,o.TEXTURE_2D,pe,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const R=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Ot(O){return Math.min(l.maxSamples,O.samples)}function Kt(O){const R=s.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Et(O){const R=h.render.frame;v.get(O)!==R&&(v.set(O,R),O.update())}function Gt(O,R){const nt=O.colorSpace,gt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==fo&&nt!==us&&(Le.getTransfer(nt)===Ge?(gt!==Oi||yt!==Ra)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),R}function Nt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=tt,this.resetTextureUnits=it,this.setTexture2D=ut,this.setTexture2DArray=q,this.setTexture3D=st,this.setTextureCube=Q,this.rebindTextures=zt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=wt,this.updateMultisampleRenderTarget=an,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=Kt}function wR(o,e){function i(s,l=us){let c;const h=Le.getTransfer(l);if(s===Ra)return o.UNSIGNED_BYTE;if(s===Vp)return o.UNSIGNED_SHORT_4_4_4_4;if(s===kp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ky)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===Gy)return o.BYTE;if(s===Vy)return o.SHORT;if(s===Sl)return o.UNSIGNED_SHORT;if(s===Gp)return o.INT;if(s===Ks)return o.UNSIGNED_INT;if(s===Ta)return o.FLOAT;if(s===Ml)return o.HALF_FLOAT;if(s===Xy)return o.ALPHA;if(s===qy)return o.RGB;if(s===Oi)return o.RGBA;if(s===Yy)return o.LUMINANCE;if(s===Wy)return o.LUMINANCE_ALPHA;if(s===io)return o.DEPTH_COMPONENT;if(s===co)return o.DEPTH_STENCIL;if(s===jy)return o.RED;if(s===Xp)return o.RED_INTEGER;if(s===Zy)return o.RG;if(s===qp)return o.RG_INTEGER;if(s===Yp)return o.RGBA_INTEGER;if(s===Sc||s===Mc||s===Ec||s===Tc)if(h===Ge)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===Sc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Mc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===Sc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Mc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ec)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===lp||s===up||s===cp||s===fp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===lp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===up)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===cp)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===fp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===hp||s===dp||s===pp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(s===hp||s===dp)return h===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===pp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===mp||s===gp||s===vp||s===_p||s===yp||s===xp||s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap||s===Rp||s===wp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(s===mp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===gp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===_p)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===yp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===xp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Sp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Mp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Ep)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Tp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===bp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Ap)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Rp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===wp)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===bc||s===Cp||s===Dp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(s===bc)return h===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Dp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Ky||s===Np||s===Up||s===Lp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(s===bc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===Np)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Up)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Lp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===uo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const CR={type:"move"};class jd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const s of e.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const D of e.hand.values()){const M=i.getJointPose(D,s),x=this._getHandJoint(m,D);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],y=v.position.distanceTo(g.position),S=.02,b=.005;m.inputState.pinching&&y>S+b?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-b&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(CR)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const s=new cs;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[i.jointName]=s,e.add(s)}return e.joints[i.jointName]}}const DR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NR=`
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

}`;class UR{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,s){if(this.texture===null){const l=new Wn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==s.depthNear||i.depthFar!==s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,s=new ps({vertexShader:DR,fragmentShader:NR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new en(new po(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class LR extends go{constructor(e,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,y=null,S=null,b=null;const D=new UR,M=i.getContextAttributes();let x=null,U=null;const L=[],w=[],I=new Wt;let z=null;const P=new hi;P.viewport=new Ve;const B=new hi;B.viewport=new Ve;const C=[P,B],T=new JE;let H=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let k=L[A];return k===void 0&&(k=new jd,L[A]=k),k.getTargetRaySpace()},this.getControllerGrip=function(A){let k=L[A];return k===void 0&&(k=new jd,L[A]=k),k.getGripSpace()},this.getHand=function(A){let k=L[A];return k===void 0&&(k=new jd,L[A]=k),k.getHandSpace()};function tt(A){const k=w.indexOf(A.inputSource);if(k===-1)return;const ft=L[k];ft!==void 0&&(ft.update(A.inputSource,A.frame,m||h),ft.dispatchEvent({type:A.type,data:A.inputSource}))}function ct(){l.removeEventListener("select",tt),l.removeEventListener("selectstart",tt),l.removeEventListener("selectend",tt),l.removeEventListener("squeeze",tt),l.removeEventListener("squeezestart",tt),l.removeEventListener("squeezeend",tt),l.removeEventListener("end",ct),l.removeEventListener("inputsourceschange",ut);for(let A=0;A<L.length;A++){const k=w[A];k!==null&&(w[A]=null,L[A].disconnect(k))}H=null,it=null,D.reset(),e.setRenderTarget(x),S=null,y=null,g=null,l=null,U=null,le.stop(),s.isPresenting=!1,e.setPixelRatio(z),e.setSize(I.width,I.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){c=A,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){d=A,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(A){m=A},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return g},this.getFrame=function(){return b},this.getSession=function(){return l},this.setSession=async function(A){if(l=A,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",tt),l.addEventListener("selectstart",tt),l.addEventListener("selectend",tt),l.addEventListener("squeeze",tt),l.addEventListener("squeezestart",tt),l.addEventListener("squeezeend",tt),l.addEventListener("end",ct),l.addEventListener("inputsourceschange",ut),M.xrCompatible!==!0&&await i.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(I),l.enabledFeatures!==void 0&&l.enabledFeatures.includes("layers")){let ft=null,lt=null,Mt=null;M.depth&&(Mt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ft=M.stencil?co:io,lt=M.stencil?uo:Ks);const Rt={colorFormat:i.RGBA8,depthFormat:Mt,scaleFactor:c};g=new XRWebGLBinding(l,i),y=g.createProjectionLayer(Rt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),U=new Qs(y.textureWidth,y.textureHeight,{format:Oi,type:Ra,depthTexture:new ux(y.textureWidth,y.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}else{const ft={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,ft),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),U=new Qs(S.framebufferWidth,S.framebufferHeight,{format:Oi,type:Ra,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}U.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),le.setContext(l),le.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return D.getDepthTexture()};function ut(A){for(let k=0;k<A.removed.length;k++){const ft=A.removed[k],lt=w.indexOf(ft);lt>=0&&(w[lt]=null,L[lt].disconnect(ft))}for(let k=0;k<A.added.length;k++){const ft=A.added[k];let lt=w.indexOf(ft);if(lt===-1){for(let Rt=0;Rt<L.length;Rt++)if(Rt>=w.length){w.push(ft),lt=Rt;break}else if(w[Rt]===null){w[Rt]=ft,lt=Rt;break}if(lt===-1)break}const Mt=L[lt];Mt&&Mt.connect(ft)}}const q=new X,st=new X;function Q(A,k,ft){q.setFromMatrixPosition(k.matrixWorld),st.setFromMatrixPosition(ft.matrixWorld);const lt=q.distanceTo(st),Mt=k.projectionMatrix.elements,Rt=ft.projectionMatrix.elements,zt=Mt[14]/(Mt[10]-1),At=Mt[14]/(Mt[10]+1),wt=(Mt[9]+1)/Mt[5],we=(Mt[9]-1)/Mt[5],V=(Mt[8]-1)/Mt[0],an=(Rt[8]+1)/Rt[0],Ot=zt*V,Kt=zt*an,Et=lt/(-V+an),Gt=Et*-V;if(k.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(Gt),A.translateZ(Et),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),Mt[10]===-1)A.projectionMatrix.copy(k.projectionMatrix),A.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Nt=zt+Et,O=At+Et,R=Ot-Gt,nt=Kt+(lt-Gt),gt=wt*At/O*Nt,yt=we*At/O*Nt;A.projectionMatrix.makePerspective(R,nt,gt,yt,Nt,O),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function vt(A,k){k===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(k.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(l===null)return;let k=A.near,ft=A.far;D.texture!==null&&(D.depthNear>0&&(k=D.depthNear),D.depthFar>0&&(ft=D.depthFar)),T.near=B.near=P.near=k,T.far=B.far=P.far=ft,(H!==T.near||it!==T.far)&&(l.updateRenderState({depthNear:T.near,depthFar:T.far}),H=T.near,it=T.far),P.layers.mask=A.layers.mask|2,B.layers.mask=A.layers.mask|4,T.layers.mask=P.layers.mask|B.layers.mask;const lt=A.parent,Mt=T.cameras;vt(T,lt);for(let Rt=0;Rt<Mt.length;Rt++)vt(Mt[Rt],lt);Mt.length===2?Q(T,P,B):T.projectionMatrix.copy(P.projectionMatrix),xt(A,T,lt)};function xt(A,k,ft){ft===null?A.matrix.copy(k.matrixWorld):(A.matrix.copy(ft.matrixWorld),A.matrix.invert(),A.matrix.multiply(k.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(k.projectionMatrix),A.projectionMatrixInverse.copy(k.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=Op*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(A){p=A,y!==null&&(y.fixedFoveation=A),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=A)},this.hasDepthSensing=function(){return D.texture!==null},this.getDepthSensingMesh=function(){return D.getMesh(T)};let kt=null;function te(A,k){if(v=k.getViewerPose(m||h),b=k,v!==null){const ft=v.views;S!==null&&(e.setRenderTargetFramebuffer(U,S.framebuffer),e.setRenderTarget(U));let lt=!1;ft.length!==T.cameras.length&&(T.cameras.length=0,lt=!0);for(let Rt=0;Rt<ft.length;Rt++){const zt=ft[Rt];let At=null;if(S!==null)At=S.getViewport(zt);else{const we=g.getViewSubImage(y,zt);At=we.viewport,Rt===0&&(e.setRenderTargetTextures(U,we.colorTexture,y.ignoreDepthValues?void 0:we.depthStencilTexture),e.setRenderTarget(U))}let wt=C[Rt];wt===void 0&&(wt=new hi,wt.layers.enable(Rt),wt.viewport=new Ve,C[Rt]=wt),wt.matrix.fromArray(zt.transform.matrix),wt.matrix.decompose(wt.position,wt.quaternion,wt.scale),wt.projectionMatrix.fromArray(zt.projectionMatrix),wt.projectionMatrixInverse.copy(wt.projectionMatrix).invert(),wt.viewport.set(At.x,At.y,At.width,At.height),Rt===0&&(T.matrix.copy(wt.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),lt===!0&&T.cameras.push(wt)}const Mt=l.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const Rt=g.getDepthInformation(ft[0]);Rt&&Rt.isValid&&Rt.texture&&D.init(e,Rt,l.renderState)}}for(let ft=0;ft<L.length;ft++){const lt=w[ft],Mt=L[ft];lt!==null&&Mt!==void 0&&Mt.update(lt,k,m||h)}kt&&kt(A,k),k.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:k}),b=null}const le=new gx;le.setAnimationLoop(te),this.setAnimationLoop=function(A){kt=A},this.dispose=function(){}}}const ks=new Qi,OR=new Qe;function PR(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function s(M,x){x.color.getRGB(M.fogColor.value,rx(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,U,L,w){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),g(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,w)):x.isMeshMatcapMaterial?(c(M,x),b(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),D(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?p(M,x,U,L):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===ti&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===ti&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const U=e.get(x),L=U.envMap,w=U.envMapRotation;L&&(M.envMap.value=L,ks.copy(w),ks.x*=-1,ks.y*=-1,ks.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),M.envMapRotation.value.setFromMatrix4(OR.makeRotationFromEuler(ks)),M.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function p(M,x,U,L){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*U,M.scale.value=L*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function g(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,U){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ti&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,x){x.matcap&&(M.matcap.value=x.matcap)}function D(M,x){const U=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function zR(o,e,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,L){const w=L.program;s.uniformBlockBinding(U,w)}function m(U,L){let w=l[U.id];w===void 0&&(b(U),w=v(U),l[U.id]=w,U.addEventListener("dispose",M));const I=L.program;s.updateUBOMapping(U,I);const z=e.render.frame;c[U.id]!==z&&(y(U),c[U.id]=z)}function v(U){const L=g();U.__bindingPointIndex=L;const w=o.createBuffer(),I=U.__size,z=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,I,z),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,L,w),w}function g(){for(let U=0;U<d;U++)if(h.indexOf(U)===-1)return h.push(U),U;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(U){const L=l[U.id],w=U.uniforms,I=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,L);for(let z=0,P=w.length;z<P;z++){const B=Array.isArray(w[z])?w[z]:[w[z]];for(let C=0,T=B.length;C<T;C++){const H=B[C];if(S(H,z,C,I)===!0){const it=H.__offset,tt=Array.isArray(H.value)?H.value:[H.value];let ct=0;for(let ut=0;ut<tt.length;ut++){const q=tt[ut],st=D(q);typeof q=="number"||typeof q=="boolean"?(H.__data[0]=q,o.bufferSubData(o.UNIFORM_BUFFER,it+ct,H.__data)):q.isMatrix3?(H.__data[0]=q.elements[0],H.__data[1]=q.elements[1],H.__data[2]=q.elements[2],H.__data[3]=0,H.__data[4]=q.elements[3],H.__data[5]=q.elements[4],H.__data[6]=q.elements[5],H.__data[7]=0,H.__data[8]=q.elements[6],H.__data[9]=q.elements[7],H.__data[10]=q.elements[8],H.__data[11]=0):(q.toArray(H.__data,ct),ct+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,it,H.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(U,L,w,I){const z=U.value,P=L+"_"+w;if(I[P]===void 0)return typeof z=="number"||typeof z=="boolean"?I[P]=z:I[P]=z.clone(),!0;{const B=I[P];if(typeof z=="number"||typeof z=="boolean"){if(B!==z)return I[P]=z,!0}else if(B.equals(z)===!1)return B.copy(z),!0}return!1}function b(U){const L=U.uniforms;let w=0;const I=16;for(let P=0,B=L.length;P<B;P++){const C=Array.isArray(L[P])?L[P]:[L[P]];for(let T=0,H=C.length;T<H;T++){const it=C[T],tt=Array.isArray(it.value)?it.value:[it.value];for(let ct=0,ut=tt.length;ct<ut;ct++){const q=tt[ct],st=D(q),Q=w%I,vt=Q%st.boundary,xt=Q+vt;w+=vt,xt!==0&&I-xt<st.storage&&(w+=I-xt),it.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=w,w+=st.storage}}}const z=w%I;return z>0&&(w+=I-z),U.__size=w,U.__cache={},this}function D(U){const L={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(L.boundary=4,L.storage=4):U.isVector2?(L.boundary=8,L.storage=8):U.isVector3||U.isColor?(L.boundary=16,L.storage=12):U.isVector4?(L.boundary=16,L.storage=16):U.isMatrix3?(L.boundary=48,L.storage=48):U.isMatrix4?(L.boundary=64,L.storage=64):U.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",U),L}function M(U){const L=U.target;L.removeEventListener("dispose",M);const w=h.indexOf(L.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[L.id]),delete l[L.id],delete c[L.id]}function x(){for(const U in l)o.deleteBuffer(l[U]);h=[],l={},c={}}return{bind:p,update:m,dispose:x}}class IR{constructor(e={}){const{canvas:i=eE(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=s.getContextAttributes().alpha}else S=h;const b=new Uint32Array(4),D=new Int32Array(4);let M=null,x=null;const U=[],L=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=hs,this.toneMappingExposure=1;const w=this;let I=!1,z=0,P=0,B=null,C=-1,T=null;const H=new Ve,it=new Ve;let tt=null;const ct=new ye(0);let ut=0,q=i.width,st=i.height,Q=1,vt=null,xt=null;const kt=new Ve(0,0,q,st),te=new Ve(0,0,q,st);let le=!1;const A=new Zp;let k=!1,ft=!1;this.transmissionResolutionScale=1;const lt=new Qe,Mt=new Qe,Rt=new X,zt=new Ve,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let wt=!1;function we(){return B===null?Q:1}let V=s;function an(N,K){return i.getContext(N,K)}try{const N={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Hp}`),i.addEventListener("webglcontextlost",_t,!1),i.addEventListener("webglcontextrestored",Ht,!1),i.addEventListener("webglcontextcreationerror",Vt,!1),V===null){const K="webgl2";if(V=an(K,N),V===null)throw an(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let Ot,Kt,Et,Gt,Nt,O,R,nt,gt,yt,mt,Zt,Pt,It,pe,bt,Xt,ee,Jt,Yt,_e,ue,Fe,Y;function Ft(){Ot=new YA(V),Ot.init(),ue=new wR(V,Ot),Kt=new HA(V,Ot,e,ue),Et=new AR(V,Ot),Kt.reverseDepthBuffer&&y&&Et.buffers.depth.setReversed(!0),Gt=new ZA(V),Nt=new dR,O=new RR(V,Ot,Et,Nt,Kt,ue,Gt),R=new VA(w),nt=new qA(w),gt=new nT(V),Fe=new BA(V,gt),yt=new WA(V,gt,Gt,Fe),mt=new QA(V,yt,gt,Gt),Jt=new KA(V,Kt,O),bt=new GA(Nt),Zt=new hR(w,R,nt,Ot,Kt,Fe,bt),Pt=new PR(w,Nt),It=new mR,pe=new SR(Ot),ee=new IA(w,R,nt,Et,mt,S,p),Xt=new TR(w,mt,Kt),Y=new zR(V,Gt,Kt,Et),Yt=new FA(V,Ot,Gt),_e=new jA(V,Ot,Gt),Gt.programs=Zt.programs,w.capabilities=Kt,w.extensions=Ot,w.properties=Nt,w.renderLists=It,w.shadowMap=Xt,w.state=Et,w.info=Gt}Ft();const ht=new LR(w,V);this.xr=ht,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const N=Ot.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Ot.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(N){N!==void 0&&(Q=N,this.setSize(q,st,!1))},this.getSize=function(N){return N.set(q,st)},this.setSize=function(N,K,rt=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=N,st=K,i.width=Math.floor(N*Q),i.height=Math.floor(K*Q),rt===!0&&(i.style.width=N+"px",i.style.height=K+"px"),this.setViewport(0,0,N,K)},this.getDrawingBufferSize=function(N){return N.set(q*Q,st*Q).floor()},this.setDrawingBufferSize=function(N,K,rt){q=N,st=K,Q=rt,i.width=Math.floor(N*rt),i.height=Math.floor(K*rt),this.setViewport(0,0,N,K)},this.getCurrentViewport=function(N){return N.copy(H)},this.getViewport=function(N){return N.copy(kt)},this.setViewport=function(N,K,rt,ot){N.isVector4?kt.set(N.x,N.y,N.z,N.w):kt.set(N,K,rt,ot),Et.viewport(H.copy(kt).multiplyScalar(Q).round())},this.getScissor=function(N){return N.copy(te)},this.setScissor=function(N,K,rt,ot){N.isVector4?te.set(N.x,N.y,N.z,N.w):te.set(N,K,rt,ot),Et.scissor(it.copy(te).multiplyScalar(Q).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(N){Et.setScissorTest(le=N)},this.setOpaqueSort=function(N){vt=N},this.setTransparentSort=function(N){xt=N},this.getClearColor=function(N){return N.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(N=!0,K=!0,rt=!0){let ot=0;if(N){let J=!1;if(B!==null){const Tt=B.texture.format;J=Tt===Yp||Tt===qp||Tt===Xp}if(J){const Tt=B.texture.type,Dt=Tt===Ra||Tt===Ks||Tt===Sl||Tt===uo||Tt===Vp||Tt===kp,Ct=ee.getClearColor(),Lt=ee.getClearAlpha(),ie=Ct.r,se=Ct.g,ne=Ct.b;Dt?(b[0]=ie,b[1]=se,b[2]=ne,b[3]=Lt,V.clearBufferuiv(V.COLOR,0,b)):(D[0]=ie,D[1]=se,D[2]=ne,D[3]=Lt,V.clearBufferiv(V.COLOR,0,D))}else ot|=V.COLOR_BUFFER_BIT}K&&(ot|=V.DEPTH_BUFFER_BIT),rt&&(ot|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",_t,!1),i.removeEventListener("webglcontextrestored",Ht,!1),i.removeEventListener("webglcontextcreationerror",Vt,!1),ee.dispose(),It.dispose(),pe.dispose(),Nt.dispose(),R.dispose(),nt.dispose(),mt.dispose(),Fe.dispose(),Y.dispose(),Zt.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",zn),ht.removeEventListener("sessionend",Rl),$i.stop()};function _t(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ht(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const N=Gt.autoReset,K=Xt.enabled,rt=Xt.autoUpdate,ot=Xt.needsUpdate,J=Xt.type;Ft(),Gt.autoReset=N,Xt.enabled=K,Xt.autoUpdate=rt,Xt.needsUpdate=ot,Xt.type=J}function Vt(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function oe(N){const K=N.target;K.removeEventListener("dispose",oe),Je(K)}function Je(N){xn(N),Nt.remove(N)}function xn(N){const K=Nt.get(N).programs;K!==void 0&&(K.forEach(function(rt){Zt.releaseProgram(rt)}),N.isShaderMaterial&&Zt.releaseShaderCache(N))}this.renderBufferDirect=function(N,K,rt,ot,J,Tt){K===null&&(K=At);const Dt=J.isMesh&&J.matrixWorld.determinant()<0,Ct=Pc(N,K,rt,ot,J);Et.setMaterial(ot,Dt);let Lt=rt.index,ie=1;if(ot.wireframe===!0){if(Lt=yt.getWireframeAttribute(rt),Lt===void 0)return;ie=2}const se=rt.drawRange,ne=rt.attributes.position;let Re=se.start*ie,De=(se.start+se.count)*ie;Tt!==null&&(Re=Math.max(Re,Tt.start*ie),De=Math.min(De,(Tt.start+Tt.count)*ie)),Lt!==null?(Re=Math.max(Re,0),De=Math.min(De,Lt.count)):ne!=null&&(Re=Math.max(Re,0),De=Math.min(De,ne.count));const Ye=De-Re;if(Ye<0||Ye===1/0)return;Fe.setup(J,ot,Ct,rt,Lt);let ke,xe=Yt;if(Lt!==null&&(ke=gt.get(Lt),xe=_e,xe.setIndex(ke)),J.isMesh)ot.wireframe===!0?(Et.setLineWidth(ot.wireframeLinewidth*we()),xe.setMode(V.LINES)):xe.setMode(V.TRIANGLES);else if(J.isLine){let Qt=ot.linewidth;Qt===void 0&&(Qt=1),Et.setLineWidth(Qt*we()),J.isLineSegments?xe.setMode(V.LINES):J.isLineLoop?xe.setMode(V.LINE_LOOP):xe.setMode(V.LINE_STRIP)}else J.isPoints?xe.setMode(V.POINTS):J.isSprite&&xe.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(J._multiDrawInstances!==null)xe.renderMultiDrawInstances(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount,J._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))xe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Qt=J._multiDrawStarts,$e=J._multiDrawCounts,Ee=J._multiDrawCount,Mn=Lt?gt.get(Lt).bytesPerElement:1,Ke=Nt.get(ot).currentProgram.getUniforms();for(let In=0;In<Ee;In++)Ke.setValue(V,"_gl_DrawID",In),xe.render(Qt[In]/Mn,$e[In])}else if(J.isInstancedMesh)xe.renderInstances(Re,Ye,J.count);else if(rt.isInstancedBufferGeometry){const Qt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,$e=Math.min(rt.instanceCount,Qt);xe.renderInstances(Re,Ye,$e)}else xe.render(Re,Ye)};function Ae(N,K,rt){N.transparent===!0&&N.side===Ea&&N.forceSinglePass===!1?(N.side=ti,N.needsUpdate=!0,ea(N,K,rt),N.side=ds,N.needsUpdate=!0,ea(N,K,rt),N.side=Ea):ea(N,K,rt)}this.compile=function(N,K,rt=null){rt===null&&(rt=N),x=pe.get(rt),x.init(K),L.push(x),rt.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),N!==rt&&N.traverseVisible(function(J){J.isLight&&J.layers.test(K.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights();const ot=new Set;return N.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Tt=J.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){const Ct=Tt[Dt];Ae(Ct,rt,J),ot.add(Ct)}else Ae(Tt,rt,J),ot.add(Tt)}),L.pop(),x=null,ot},this.compileAsync=function(N,K,rt=null){const ot=this.compile(N,K,rt);return new Promise(J=>{function Tt(){if(ot.forEach(function(Dt){Nt.get(Dt).currentProgram.isReady()&&ot.delete(Dt)}),ot.size===0){J(N);return}setTimeout(Tt,10)}Ot.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Ze=null;function Sn(N){Ze&&Ze(N)}function zn(){$i.stop()}function Rl(){$i.start()}const $i=new gx;$i.setAnimationLoop(Sn),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(N){Ze=N,ht.setAnimationLoop(N),N===null?$i.stop():$i.start()},ht.addEventListener("sessionstart",zn),ht.addEventListener("sessionend",Rl),this.render=function(N,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(K),K=ht.getCamera()),N.isScene===!0&&N.onBeforeRender(w,N,K,B),x=pe.get(N,L.length),x.init(K),L.push(x),Mt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),A.setFromProjectionMatrix(Mt),ft=this.localClippingEnabled,k=bt.init(this.clippingPlanes,ft),M=It.get(N,U.length),M.init(),U.push(M),ht.enabled===!0&&ht.isPresenting===!0){const Tt=w.xr.getDepthSensingMesh();Tt!==null&&_o(Tt,K,-1/0,w.sortObjects)}_o(N,K,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(vt,xt),wt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,wt&&ee.addToRenderList(M,N),this.info.render.frame++,k===!0&&bt.beginShadows();const rt=x.state.shadowsArray;Xt.render(rt,N,K),k===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=M.opaque,J=M.transmissive;if(x.setupLights(),K.isArrayCamera){const Tt=K.cameras;if(J.length>0)for(let Dt=0,Ct=Tt.length;Dt<Ct;Dt++){const Lt=Tt[Dt];gs(ot,J,N,Lt)}wt&&ee.render(N);for(let Dt=0,Ct=Tt.length;Dt<Ct;Dt++){const Lt=Tt[Dt];ms(M,N,Lt,Lt.viewport)}}else J.length>0&&gs(ot,J,N,K),wt&&ee.render(N),ms(M,N,K);B!==null&&P===0&&(O.updateMultisampleRenderTarget(B),O.updateRenderTargetMipmap(B)),N.isScene===!0&&N.onAfterRender(w,N,K),Fe.resetDefaultState(),C=-1,T=null,L.pop(),L.length>0?(x=L[L.length-1],k===!0&&bt.setGlobalState(w.clippingPlanes,x.state.camera)):x=null,U.pop(),U.length>0?M=U[U.length-1]:M=null};function _o(N,K,rt,ot){if(N.visible===!1)return;if(N.layers.test(K.layers)){if(N.isGroup)rt=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(K);else if(N.isLight)x.pushLight(N),N.castShadow&&x.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||A.intersectsSprite(N)){ot&&zt.setFromMatrixPosition(N.matrixWorld).applyMatrix4(Mt);const Dt=mt.update(N),Ct=N.material;Ct.visible&&M.push(N,Dt,Ct,rt,zt.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||A.intersectsObject(N))){const Dt=mt.update(N),Ct=N.material;if(ot&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),zt.copy(N.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),zt.copy(Dt.boundingSphere.center)),zt.applyMatrix4(N.matrixWorld).applyMatrix4(Mt)),Array.isArray(Ct)){const Lt=Dt.groups;for(let ie=0,se=Lt.length;ie<se;ie++){const ne=Lt[ie],Re=Ct[ne.materialIndex];Re&&Re.visible&&M.push(N,Dt,Re,rt,zt.z,ne)}}else Ct.visible&&M.push(N,Dt,Ct,rt,zt.z,null)}}const Tt=N.children;for(let Dt=0,Ct=Tt.length;Dt<Ct;Dt++)_o(Tt[Dt],K,rt,ot)}function ms(N,K,rt,ot){const J=N.opaque,Tt=N.transmissive,Dt=N.transparent;x.setupLightsView(rt),k===!0&&bt.setGlobalState(w.clippingPlanes,rt),ot&&Et.viewport(H.copy(ot)),J.length>0&&ta(J,K,rt),Tt.length>0&&ta(Tt,K,rt),Dt.length>0&&ta(Dt,K,rt),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function gs(N,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ot.id]===void 0&&(x.state.transmissionRenderTarget[ot.id]=new Qs(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?Ml:Ra,minFilter:js,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const Tt=x.state.transmissionRenderTarget[ot.id],Dt=ot.viewport||H;Tt.setSize(Dt.z*w.transmissionResolutionScale,Dt.w*w.transmissionResolutionScale);const Ct=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(ct),ut=w.getClearAlpha(),ut<1&&w.setClearColor(16777215,.5),w.clear(),wt&&ee.render(rt);const Lt=w.toneMapping;w.toneMapping=hs;const ie=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),x.setupLightsView(ot),k===!0&&bt.setGlobalState(w.clippingPlanes,ot),ta(N,rt,ot),O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let ne=0,Re=K.length;ne<Re;ne++){const De=K[ne],Ye=De.object,ke=De.geometry,xe=De.material,Qt=De.group;if(xe.side===Ea&&Ye.layers.test(ot.layers)){const $e=xe.side;xe.side=ti,xe.needsUpdate=!0,zi(Ye,rt,ot,ke,xe,Qt),xe.side=$e,xe.needsUpdate=!0,se=!0}}se===!0&&(O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt))}w.setRenderTarget(Ct),w.setClearColor(ct,ut),ie!==void 0&&(ot.viewport=ie),w.toneMapping=Lt}function ta(N,K,rt){const ot=K.isScene===!0?K.overrideMaterial:null;for(let J=0,Tt=N.length;J<Tt;J++){const Dt=N[J],Ct=Dt.object,Lt=Dt.geometry,ie=ot===null?Dt.material:ot,se=Dt.group;Ct.layers.test(rt.layers)&&zi(Ct,K,rt,Lt,ie,se)}}function zi(N,K,rt,ot,J,Tt){N.onBeforeRender(w,K,rt,ot,J,Tt),N.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),J.onBeforeRender(w,K,rt,ot,N,Tt),J.transparent===!0&&J.side===Ea&&J.forceSinglePass===!1?(J.side=ti,J.needsUpdate=!0,w.renderBufferDirect(rt,K,ot,J,N,Tt),J.side=ds,J.needsUpdate=!0,w.renderBufferDirect(rt,K,ot,J,N,Tt),J.side=Ea):w.renderBufferDirect(rt,K,ot,J,N,Tt),N.onAfterRender(w,K,rt,ot,J,Tt)}function ea(N,K,rt){K.isScene!==!0&&(K=At);const ot=Nt.get(N),J=x.state.lights,Tt=x.state.shadowsArray,Dt=J.state.version,Ct=Zt.getParameters(N,J.state,Tt,K,rt),Lt=Zt.getProgramCacheKey(Ct);let ie=ot.programs;ot.environment=N.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(N.isMeshStandardMaterial?nt:R).get(N.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&N.envMap===null?K.environmentRotation:N.envMapRotation,ie===void 0&&(N.addEventListener("dispose",oe),ie=new Map,ot.programs=ie);let se=ie.get(Lt);if(se!==void 0){if(ot.currentProgram===se&&ot.lightsStateVersion===Dt)return yo(N,Ct),se}else Ct.uniforms=Zt.getUniforms(N),N.onBeforeCompile(Ct,w),se=Zt.acquireProgram(Ct,Lt),ie.set(Lt,se),ot.uniforms=Ct.uniforms;const ne=ot.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(ne.clippingPlanes=bt.uniform),yo(N,Ct),ot.needsLights=xo(N),ot.lightsStateVersion=Dt,ot.needsLights&&(ne.ambientLightColor.value=J.state.ambient,ne.lightProbe.value=J.state.probe,ne.directionalLights.value=J.state.directional,ne.directionalLightShadows.value=J.state.directionalShadow,ne.spotLights.value=J.state.spot,ne.spotLightShadows.value=J.state.spotShadow,ne.rectAreaLights.value=J.state.rectArea,ne.ltc_1.value=J.state.rectAreaLTC1,ne.ltc_2.value=J.state.rectAreaLTC2,ne.pointLights.value=J.state.point,ne.pointLightShadows.value=J.state.pointShadow,ne.hemisphereLights.value=J.state.hemi,ne.directionalShadowMap.value=J.state.directionalShadowMap,ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ne.spotShadowMap.value=J.state.spotShadowMap,ne.spotLightMatrix.value=J.state.spotLightMatrix,ne.spotLightMap.value=J.state.spotLightMap,ne.pointShadowMap.value=J.state.pointShadowMap,ne.pointShadowMatrix.value=J.state.pointShadowMatrix),ot.currentProgram=se,ot.uniformsList=null,se}function wa(N){if(N.uniformsList===null){const K=N.currentProgram.getUniforms();N.uniformsList=Ac.seqWithValue(K.seq,N.uniforms)}return N.uniformsList}function yo(N,K){const rt=Nt.get(N);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function Pc(N,K,rt,ot,J){K.isScene!==!0&&(K=At),O.resetTextureUnits();const Tt=K.fog,Dt=ot.isMeshStandardMaterial?K.environment:null,Ct=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:fo,Lt=(ot.isMeshStandardMaterial?nt:R).get(ot.envMap||Dt),ie=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,se=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ne=!!rt.morphAttributes.position,Re=!!rt.morphAttributes.normal,De=!!rt.morphAttributes.color;let Ye=hs;ot.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ye=w.toneMapping);const ke=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,xe=ke!==void 0?ke.length:0,Qt=Nt.get(ot),$e=x.state.lights;if(k===!0&&(ft===!0||N!==T)){const Rn=N===T&&ot.id===C;bt.setState(ot,N,Rn)}let Ee=!1;ot.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==$e.state.version||Qt.outputColorSpace!==Ct||J.isBatchedMesh&&Qt.batching===!1||!J.isBatchedMesh&&Qt.batching===!0||J.isBatchedMesh&&Qt.batchingColor===!0&&J.colorTexture===null||J.isBatchedMesh&&Qt.batchingColor===!1&&J.colorTexture!==null||J.isInstancedMesh&&Qt.instancing===!1||!J.isInstancedMesh&&Qt.instancing===!0||J.isSkinnedMesh&&Qt.skinning===!1||!J.isSkinnedMesh&&Qt.skinning===!0||J.isInstancedMesh&&Qt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Qt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Qt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Qt.instancingMorph===!1&&J.morphTexture!==null||Qt.envMap!==Lt||ot.fog===!0&&Qt.fog!==Tt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==bt.numPlanes||Qt.numIntersection!==bt.numIntersection)||Qt.vertexAlphas!==ie||Qt.vertexTangents!==se||Qt.morphTargets!==ne||Qt.morphNormals!==Re||Qt.morphColors!==De||Qt.toneMapping!==Ye||Qt.morphTargetsCount!==xe)&&(Ee=!0):(Ee=!0,Qt.__version=ot.version);let Mn=Qt.currentProgram;Ee===!0&&(Mn=ea(ot,K,J));let Ke=!1,In=!1,Ca=!1;const Xe=Mn.getUniforms(),un=Qt.uniforms;if(Et.useProgram(Mn.program)&&(Ke=!0,In=!0,Ca=!0),ot.id!==C&&(C=ot.id,In=!0),Ke||T!==N){Et.buffers.depth.getReversed()?(lt.copy(N.projectionMatrix),iE(lt),aE(lt),Xe.setValue(V,"projectionMatrix",lt)):Xe.setValue(V,"projectionMatrix",N.projectionMatrix),Xe.setValue(V,"viewMatrix",N.matrixWorldInverse);const wn=Xe.map.cameraPosition;wn!==void 0&&wn.setValue(V,Rt.setFromMatrixPosition(N.matrixWorld)),Kt.logarithmicDepthBuffer&&Xe.setValue(V,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Xe.setValue(V,"isOrthographic",N.isOrthographicCamera===!0),T!==N&&(T=N,In=!0,Ca=!0)}if(J.isSkinnedMesh){Xe.setOptional(V,J,"bindMatrix"),Xe.setOptional(V,J,"bindMatrixInverse");const Rn=J.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Xe.setValue(V,"boneTexture",Rn.boneTexture,O))}J.isBatchedMesh&&(Xe.setOptional(V,J,"batchingTexture"),Xe.setValue(V,"batchingTexture",J._matricesTexture,O),Xe.setOptional(V,J,"batchingIdTexture"),Xe.setValue(V,"batchingIdTexture",J._indirectTexture,O),Xe.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Xe.setValue(V,"batchingColorTexture",J._colorsTexture,O));const mn=rt.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Jt.update(J,rt,Mn),(In||Qt.receiveShadow!==J.receiveShadow)&&(Qt.receiveShadow=J.receiveShadow,Xe.setValue(V,"receiveShadow",J.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(un.envMap.value=Lt,un.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(un.envMapIntensity.value=K.environmentIntensity),In&&(Xe.setValue(V,"toneMappingExposure",w.toneMappingExposure),Qt.needsLights&&wl(un,Ca),Tt&&ot.fog===!0&&Pt.refreshFogUniforms(un,Tt),Pt.refreshMaterialUniforms(un,ot,Q,st,x.state.transmissionRenderTarget[N.id]),Ac.upload(V,wa(Qt),un,O)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Ac.upload(V,wa(Qt),un,O),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Xe.setValue(V,"center",J.center),Xe.setValue(V,"modelViewMatrix",J.modelViewMatrix),Xe.setValue(V,"normalMatrix",J.normalMatrix),Xe.setValue(V,"modelMatrix",J.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Rn=ot.uniformsGroups;for(let wn=0,$s=Rn.length;wn<$s;wn++){const na=Rn[wn];Y.update(na,Mn),Y.bind(na,Mn)}}return Mn}function wl(N,K){N.ambientLightColor.needsUpdate=K,N.lightProbe.needsUpdate=K,N.directionalLights.needsUpdate=K,N.directionalLightShadows.needsUpdate=K,N.pointLights.needsUpdate=K,N.pointLightShadows.needsUpdate=K,N.spotLights.needsUpdate=K,N.spotLightShadows.needsUpdate=K,N.rectAreaLights.needsUpdate=K,N.hemisphereLights.needsUpdate=K}function xo(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(N,K,rt){Nt.get(N.texture).__webglTexture=K,Nt.get(N.depthTexture).__webglTexture=rt;const ot=Nt.get(N);ot.__hasExternalTextures=!0,ot.__autoAllocateDepthBuffer=rt===void 0,ot.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ot.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(N,K){const rt=Nt.get(N);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0};const vs=V.createFramebuffer();this.setRenderTarget=function(N,K=0,rt=0){B=N,z=K,P=rt;let ot=!0,J=null,Tt=!1,Dt=!1;if(N){const Lt=Nt.get(N);if(Lt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(V.FRAMEBUFFER,null),ot=!1;else if(Lt.__webglFramebuffer===void 0)O.setupRenderTarget(N);else if(Lt.__hasExternalTextures)O.rebindTextures(N,Nt.get(N.texture).__webglTexture,Nt.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const ne=N.depthTexture;if(Lt.__boundDepthTexture!==ne){if(ne!==null&&Nt.has(ne)&&(N.width!==ne.image.width||N.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(N)}}const ie=N.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Dt=!0);const se=Nt.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(se[K])?J=se[K][rt]:J=se[K],Tt=!0):N.samples>0&&O.useMultisampledRTT(N)===!1?J=Nt.get(N).__webglMultisampledFramebuffer:Array.isArray(se)?J=se[rt]:J=se,H.copy(N.viewport),it.copy(N.scissor),tt=N.scissorTest}else H.copy(kt).multiplyScalar(Q).floor(),it.copy(te).multiplyScalar(Q).floor(),tt=le;if(rt!==0&&(J=vs),Et.bindFramebuffer(V.FRAMEBUFFER,J)&&ot&&Et.drawBuffers(N,J),Et.viewport(H),Et.scissor(it),Et.setScissorTest(tt),Tt){const Lt=Nt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+K,Lt.__webglTexture,rt)}else if(Dt){const Lt=Nt.get(N.texture),ie=K;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Lt.__webglTexture,rt,ie)}else if(N!==null&&rt!==0){const Lt=Nt.get(N.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Lt.__webglTexture,rt)}C=-1},this.readRenderTargetPixels=function(N,K,rt,ot,J,Tt,Dt){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Ct){Et.bindFramebuffer(V.FRAMEBUFFER,Ct);try{const Lt=N.texture,ie=Lt.format,se=Lt.type;if(!Kt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=N.width-ot&&rt>=0&&rt<=N.height-J&&V.readPixels(K,rt,ot,J,ue.convert(ie),ue.convert(se),Tt)}finally{const Lt=B!==null?Nt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(N,K,rt,ot,J,Tt,Dt){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Nt.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ct=Ct[Dt]),Ct){const Lt=N.texture,ie=Lt.format,se=Lt.type;if(!Kt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=N.width-ot&&rt>=0&&rt<=N.height-J){Et.bindFramebuffer(V.FRAMEBUFFER,Ct);const ne=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,ne),V.bufferData(V.PIXEL_PACK_BUFFER,Tt.byteLength,V.STREAM_READ),V.readPixels(K,rt,ot,J,ue.convert(ie),ue.convert(se),0);const Re=B!==null?Nt.get(B).__webglFramebuffer:null;Et.bindFramebuffer(V.FRAMEBUFFER,Re);const De=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await nE(V,De,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,ne),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Tt),V.deleteBuffer(ne),V.deleteSync(De),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(N,K=null,rt=0){N.isTexture!==!0&&(to("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,N=arguments[1]);const ot=Math.pow(2,-rt),J=Math.floor(N.image.width*ot),Tt=Math.floor(N.image.height*ot),Dt=K!==null?K.x:0,Ct=K!==null?K.y:0;O.setTexture2D(N,0),V.copyTexSubImage2D(V.TEXTURE_2D,rt,0,0,Dt,Ct,J,Tt),Et.unbindTexture()};const zc=V.createFramebuffer(),Cl=V.createFramebuffer();this.copyTextureToTexture=function(N,K,rt=null,ot=null,J=0,Tt=null){N.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture function signature has changed."),ot=arguments[0]||null,N=arguments[1],K=arguments[2],Tt=arguments[3]||0,rt=null),Tt===null&&(J!==0?(to("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=J,J=0):Tt=0);let Dt,Ct,Lt,ie,se,ne,Re,De,Ye;const ke=N.isCompressedTexture?N.mipmaps[Tt]:N.image;if(rt!==null)Dt=rt.max.x-rt.min.x,Ct=rt.max.y-rt.min.y,Lt=rt.isBox3?rt.max.z-rt.min.z:1,ie=rt.min.x,se=rt.min.y,ne=rt.isBox3?rt.min.z:0;else{const mn=Math.pow(2,-J);Dt=Math.floor(ke.width*mn),Ct=Math.floor(ke.height*mn),N.isDataArrayTexture?Lt=ke.depth:N.isData3DTexture?Lt=Math.floor(ke.depth*mn):Lt=1,ie=0,se=0,ne=0}ot!==null?(Re=ot.x,De=ot.y,Ye=ot.z):(Re=0,De=0,Ye=0);const xe=ue.convert(K.format),Qt=ue.convert(K.type);let $e;K.isData3DTexture?(O.setTexture3D(K,0),$e=V.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(O.setTexture2DArray(K,0),$e=V.TEXTURE_2D_ARRAY):(O.setTexture2D(K,0),$e=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);const Ee=V.getParameter(V.UNPACK_ROW_LENGTH),Mn=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Ke=V.getParameter(V.UNPACK_SKIP_PIXELS),In=V.getParameter(V.UNPACK_SKIP_ROWS),Ca=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,ke.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ke.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,ie),V.pixelStorei(V.UNPACK_SKIP_ROWS,se),V.pixelStorei(V.UNPACK_SKIP_IMAGES,ne);const Xe=N.isDataArrayTexture||N.isData3DTexture,un=K.isDataArrayTexture||K.isData3DTexture;if(N.isDepthTexture){const mn=Nt.get(N),Rn=Nt.get(K),wn=Nt.get(mn.__renderTarget),$s=Nt.get(Rn.__renderTarget);Et.bindFramebuffer(V.READ_FRAMEBUFFER,wn.__webglFramebuffer),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,$s.__webglFramebuffer);for(let na=0;na<Lt;na++)Xe&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(N).__webglTexture,J,ne+na),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Nt.get(K).__webglTexture,Tt,Ye+na)),V.blitFramebuffer(ie,se,Dt,Ct,Re,De,Dt,Ct,V.DEPTH_BUFFER_BIT,V.NEAREST);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||N.isRenderTargetTexture||Nt.has(N)){const mn=Nt.get(N),Rn=Nt.get(K);Et.bindFramebuffer(V.READ_FRAMEBUFFER,zc),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,Cl);for(let wn=0;wn<Lt;wn++)Xe?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,mn.__webglTexture,J,ne+wn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,mn.__webglTexture,J),un?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Rn.__webglTexture,Tt,Ye+wn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Rn.__webglTexture,Tt),J!==0?V.blitFramebuffer(ie,se,Dt,Ct,Re,De,Dt,Ct,V.COLOR_BUFFER_BIT,V.NEAREST):un?V.copyTexSubImage3D($e,Tt,Re,De,Ye+wn,ie,se,Dt,Ct):V.copyTexSubImage2D($e,Tt,Re,De,ie,se,Dt,Ct);Et.bindFramebuffer(V.READ_FRAMEBUFFER,null),Et.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else un?N.isDataTexture||N.isData3DTexture?V.texSubImage3D($e,Tt,Re,De,Ye,Dt,Ct,Lt,xe,Qt,ke.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D($e,Tt,Re,De,Ye,Dt,Ct,Lt,xe,ke.data):V.texSubImage3D($e,Tt,Re,De,Ye,Dt,Ct,Lt,xe,Qt,ke):N.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Tt,Re,De,Dt,Ct,xe,Qt,ke.data):N.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Tt,Re,De,ke.width,ke.height,xe,ke.data):V.texSubImage2D(V.TEXTURE_2D,Tt,Re,De,Dt,Ct,xe,Qt,ke);V.pixelStorei(V.UNPACK_ROW_LENGTH,Ee),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mn),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Ke),V.pixelStorei(V.UNPACK_SKIP_ROWS,In),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Ca),Tt===0&&K.generateMipmaps&&V.generateMipmap($e),Et.unbindTexture()},this.copyTextureToTexture3D=function(N,K,rt=null,ot=null,J=0){return N.isTexture!==!0&&(to("WebGLRenderer: copyTextureToTexture3D function signature has changed."),rt=arguments[0]||null,ot=arguments[1]||null,N=arguments[2],K=arguments[3],J=arguments[4]||0),to('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(N,K,rt,ot,J)},this.initRenderTarget=function(N){Nt.get(N).__webglFramebuffer===void 0&&O.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?O.setTextureCube(N,0):N.isData3DTexture?O.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?O.setTexture2DArray(N,0):O.setTexture2D(N,0),Et.unbindTexture()},this.resetState=function(){z=0,P=0,B=null,Et.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ba}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorspace=Le._getDrawingBufferColorSpace(e),i.unpackColorSpace=Le._getUnpackColorSpace()}}function Ay(o,e){const i=document.createElement("canvas");i.width=256,i.height=256;const s=i.getContext("2d");s.fillStyle=o,s.fillRect(0,0,256,256),s.strokeStyle=e,s.globalAlpha=.24;for(let c=0;c<42;c++){s.lineWidth=1+c%3,s.beginPath();const h=c/42*256;s.moveTo(0,h),s.bezierCurveTo(85,h+Math.sin(c)*6,170,h-Math.cos(c)*6,256,h),s.stroke()}const l=new Kp(i);return l.wrapS=Zs,l.wrapT=Zs,l.colorSpace=Yn,l}function BR(){const o=document.createElement("canvas");o.width=256,o.height=256;const e=o.getContext("2d");e.fillStyle="#e5e1d8",e.fillRect(0,0,256,256),e.strokeStyle="#cbc5b9",e.lineWidth=3,e.strokeRect(0,0,128,128),e.strokeRect(128,0,128,128),e.strokeRect(0,128,128,128),e.strokeRect(128,128,128,128);const i=new Kp(o);return i.wrapS=Zs,i.wrapT=Zs,i.repeat.set(12,10),i.colorSpace=Yn,i}function FR(o){const e=Ay("#6b442a","#3d2210"),i=Ay("#b88b5a","#8c6239"),s=BR(),l=new vn({map:e,roughness:.48,metalness:.05}),c=new vn({map:i,roughness:.56,metalness:.04}),h=new vn({color:"#94a3b8",roughness:o?.45:.26,metalness:.82}),d=new vn({color:"#f1ede4",roughness:.88,metalness:.02}),p=new vn({map:s,roughness:o?.72:.42,metalness:.05}),m=new vn({color:"#475569",roughness:.94,metalness:0}),v=new vn({color:"#1e293b",roughness:.92,metalness:.02}),g=new vn({color:"#b45309",roughness:.9,metalness:0}),y=new j_({color:"#bae6fd",transparent:!0,opacity:o?.26:.22,roughness:o?.2:.08,metalness:.05,transmission:o?0:.35}),S=new j_({color:"#e0f2fe",transparent:!0,opacity:.2,roughness:.06,metalness:.1}),b=new vn({color:"#1e293b",roughness:.42,metalness:.55});return{walnutWood:l,oakWood:c,brushedMetal:h,wallPlaster:d,floorTile:p,carpetLobby:m,carpetOps:v,fabricSofa:g,glassPartition:y,windowGlass:S,darkFrame:b,dispose:()=>{e.dispose(),i.dispose(),s.dispose(),l.dispose(),c.dispose(),h.dispose(),d.dispose(),p.dispose(),m.dispose(),v.dispose(),g.dispose(),y.dispose(),S.dispose(),b.dispose()}}}const HR={position:[-11.5,0,-6.2]},GR={rugColor:"#7c2d12",rugSize:[4.2,3]},yc={desk:HR,decor:GR},VR={displayName:"Dad Bot",primaryColor:"#2563eb",accentColor:"#f59e0b",visorColor:"#38bdf8"},kR={ownerAvatar:VR},XR=[{id:"bot-atlas",name:"Atlas",role:"Chief Operations Lead",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#3b82f6",deskPosition:[-2.8,0,-5.8],currentTask:"Monitoring multi-agent pipeline health"},{id:"bot-nova",name:"Nova",role:"Systems Architect",department:"Engineering Wing",roomId:"dept-engineering",defaultStatus:"active",color:"#10b981",deskPosition:[10.4,0,-7.2],currentTask:"Running automated TypeScript & build checks"},{id:"bot-sage",name:"Sage",role:"Knowledge & Research Analyst",department:"Research & Ops Wing",roomId:"dept-research",defaultStatus:"idle",color:"#8b5cf6",deskPosition:[10.4,0,4.8],currentTask:"Standing by for research briefs"},{id:"bot-spark",name:"Spark",role:"Automation Runner",department:"Command Center",roomId:"command-center",defaultStatus:"active",color:"#f59e0b",deskPosition:[2.8,0,-5.8],currentTask:"Dispatching scheduled background jobs"}],sm={roster:XR};function Ry(o,e,i){const s=document.createElement("canvas");s.width=512,s.height=256;const l=s.getContext("2d");l.fillStyle="#090f1a",l.fillRect(0,0,512,256),l.strokeStyle=i,l.lineWidth=4,l.strokeRect(8,8,496,240),l.fillStyle=i,l.font="bold 26px system-ui, sans-serif",l.fillText(o,26,48),l.fillStyle="#cbd5e1",l.font="18px ui-monospace, monospace",e.forEach((h,d)=>{l.fillText(h,26,94+d*34)});const c=new Kp(s);return c.colorSpace=Yn,c}function Ne(o,e,i,s,l,c,h,d,p=!0,m=!0){const v=new en(new Js(e,i,s),d);return v.position.set(l,c,h),v.castShadow=p,v.receiveShadow=m,o.add(v),v}function wy(o,e,i,s){const l=new cs;l.name=o;const c=new vn({color:e,roughness:.35,metalness:.25}),h=new vn({color:"#e2e8f0",roughness:.3,metalness:.2}),d=new vn({color:i,emissive:i,emissiveIntensity:.7,roughness:.2}),p=new vn({color:s,roughness:.4,metalness:.5}),m=new en(new tm(.28,.52,8,16),c);m.position.y=.78,m.castShadow=!0,l.add(m);const v=new en(new mo(.24,16,16),h);v.position.y=1.44,v.castShadow=!0,l.add(v);const g=new en(new Js(.32,.11,.12),d);g.position.set(0,1.45,-.18),l.add(g);const y=new en(new so(.015,.015,.18,8),p);y.position.set(0,1.73,0),l.add(y);const S=new en(new mo(.04,8,8),d);return S.position.set(0,1.83,0),l.add(S),l}function xc(o,e,i){o.userData.interactable=e,i.push(o)}function qR(o,e){const i=new cs,s=FR(o),l=[],c=[],h=new Map,d=[],p=[],m=4.2,v=.28,g=(A,k,ft,lt,Mt,Rt,zt)=>{const At=Ne(i,A,k,ft,lt,Mt,Rt,zt);return l.push({minX:lt-A/2,maxX:lt+A/2,minZ:Rt-ft/2,maxZ:Rt+ft/2}),At},y=new vn({color:e.courtyardGround,roughness:.95}),S=new en(new em(46,48),y);S.rotation.x=-Math.PI/2,S.position.y=-.02,S.receiveShadow=!0,i.add(S),Ne(i,4.2,.04,14,0,0,18.5,s.floorTile,!1,!0),Ne(i,32,.14,24,0,-.06,0,s.floorTile,!1,!0),Ne(i,12.6,.02,10,0,.02,-6.2,s.carpetOps,!1,!0);const b=new vn({color:yc.decor.rugColor,roughness:.95});Ne(i,yc.decor.rugSize[0],.025,yc.decor.rugSize[1],-11.2,.02,-5.8,b,!1,!0),g(10,m,v,-11,m/2,-12,s.wallPlaster),g(10,m,v,11,m/2,-12,s.wallPlaster),Ne(i,12,.9,v,0,.45,-12,s.wallPlaster),Ne(i,12,.8,v,0,m-.4,-12,s.wallPlaster),Ne(i,12,2.5,.08,0,2.15,-12,s.windowGlass,!1,!1),l.push({minX:-6,maxX:6,minZ:-12.2,maxZ:-11.8}),g(10,m,v,-11,m/2,12,s.wallPlaster),g(10,m,v,11,m/2,12,s.wallPlaster),Ne(i,4,2.6,.08,-4,1.5,12,s.windowGlass,!1,!1),Ne(i,4,2.6,.08,4,1.5,12,s.windowGlass,!1,!1),Ne(i,12,.9,v,0,m-.45,12,s.darkFrame),l.push({minX:-6,maxX:-2,minZ:11.85,maxZ:12.15}),l.push({minX:2,maxX:6,minZ:11.85,maxZ:12.15});const D=A=>{g(v,m,6,A,m/2,-9,s.wallPlaster),g(v,m,6,A,m/2,9,s.wallPlaster),Ne(i,v,.95,12,A,.475,0,s.wallPlaster),Ne(i,v,.85,12,A,m-.425,0,s.wallPlaster),Ne(i,.08,2.4,12,A,2.15,0,s.windowGlass,!1,!1),l.push({minX:A-.2,maxX:A+.2,minZ:-6,maxZ:6})};D(-16),D(16),g(.22,m,6.8,-6.8,m/2,-8.5,s.glassPartition),g(.22,m,7.6,-6.8,m/2,.8,s.glassPartition),g(.22,m,4.6,-6.8,m/2,9.6,s.glassPartition),g(.22,m,6.8,6.8,m/2,-8.5,s.glassPartition),g(.22,m,7.2,6.8,m/2,.7,s.glassPartition),g(.22,m,5.1,6.8,m/2,9.4,s.glassPartition),g(8.8,m,.22,11.4,m/2,.8,s.wallPlaster),g(8.8,m,.22,-11.4,m/2,1,s.wallPlaster),g(4.4,m,.2,-4.5,m/2,-.8,s.glassPartition),g(4.4,m,.2,4.5,m/2,-.8,s.glassPartition);const M=new cs,x=Ne(M,32.4,.24,24.4,0,m+.12,0,s.darkFrame,!1,!0);x.material=s.darkFrame,i.add(M),Ne(i,3.6,1.05,.9,0,.525,4.2,s.walnutWood),Ne(i,3.7,.08,1,0,1.08,4.2,s.brushedMetal);const U=Ry("OPS TELEMETRY [PHASE 2]",["STATUS: LOCAL DEMO READY","ACTIVE BOTS: 3 / 4","UPTIME: 99.98%"],"#38bdf8"),L=Ry("COMMAND FEED",["AWAITING LIVE ADAPTER","CLICK TO INSPECT"],"#60a5fa");p.push(U,L);const w=Ne(i,5.2,2,.18,0,2.2,-11.6,s.darkFrame),I=new en(new po(2.35,1.55),new _l({map:U}));I.position.set(-1.25,2.2,-11.49),i.add(I);const z=new en(new po(2.35,1.55),new _l({map:L}));z.position.set(1.25,2.2,-11.49),i.add(z),xc(w,{id:"monitor-wall-main",kind:"monitor-wall",label:"Command Center Monitor Wall",subtitle:"Phase 2 live telemetry & bot status wall (placeholder online)",roomId:"command-center"},c);const P=(A,k,ft=1)=>{Ne(i,2,.08,.95,A,.76,k,s.oakWood),Ne(i,.08,.74,.8,A-.88,.37,k,s.darkFrame),Ne(i,.08,.74,.8,A+.88,.37,k,s.darkFrame),Ne(i,.9,.52,.05,A,1.12,k-.25*ft,s.darkFrame)};P(-2.8,-6.5,1),P(2.8,-6.5,1),P(10.4,-7.9,1),P(12.8,-7.9,1),P(10.4,4.1,1),P(12.8,4.1,1);const[B,,C]=yc.desk.position,T=Ne(i,2.8,.82,1.2,B,.41,C,s.walnutWood);Ne(i,1,.55,.06,B-.55,1.15,C-.35,s.darkFrame),Ne(i,1,.55,.06,B+.55,1.15,C-.35,s.darkFrame),Ne(i,.65,.55,.65,B-.7,.275,C+1.4,s.fabricSofa),Ne(i,.65,.55,.65,B+.7,.275,C+1.4,s.fabricSofa),Ne(i,2.4,2.2,.45,-14.8,1.1,-9.2,s.walnutWood),xc(T,{id:"exec-desk",kind:"exec-desk",label:"Owner's Executive Desk",subtitle:"Customizable executive layout via src/config/ownerOffice.json",roomId:"owner-office"},c);const H=Ne(i,3.6,1,.9,-13.4,.5,9.6,s.oakWood);Ne(i,.75,.55,.55,-14.2,1.28,9.6,s.brushedMetal),Ne(i,2.6,.75,1,-10.5,.375,4.6,s.fabricSofa),Ne(i,1.4,.42,.8,-10.5,.21,6.2,s.walnutWood);const it=new en(new so(.75,.75,.06,20),s.oakWood);it.position.set(-8.6,.76,9.2),it.castShadow=!0,i.add(it);const tt=new en(new so(.08,.28,.74,12),s.darkFrame);tt.position.set(-8.6,.37,9.2),i.add(tt),xc(H,{id:"espresso-counter",kind:"breakroom-espresso",label:"Break Room Espresso Bar",subtitle:"Phase 4 interactive lounge & mini-games hub",roomId:"break-room"},c);const ct=new vn({color:e.foliagePrimary,roughness:.82}),ut=new vn({color:e.foliageSecondary,roughness:.82}),q=new vn({color:e.interiorAccent,roughness:.5});[[-10,17,!1],[10,17,!0],[-21,-4,!1],[21,-4,!0],[0,-19,!1]].forEach(([A,k,ft])=>{const lt=new en(new so(.24,.35,2.2,10),s.walnutWood);lt.position.set(A,1.1,k),lt.castShadow=!0,i.add(lt);const Mt=new en(new im(1.55,1),ft?ut:ct);Mt.position.set(A,3,k),Mt.castShadow=!0,i.add(Mt)}),Ne(i,.9,.55,.9,-4.2,.275,9.8,s.walnutWood);const Q=new en(new mo(.55,12,12),q);Q.position.set(-4.2,.85,9.8),i.add(Q);const vt=new cs,xt=["#ef4444","#22c55e","#facc15","#38bdf8"];for(let A=-7;A<=7;A++){const k=xt[Math.abs(A)%xt.length],ft=new en(new mo(.09,8,8),new _l({color:k}));ft.position.set(A*1.8,m-.15,12.22),vt.add(ft)}vt.visible=e.holidayLights,i.add(vt),[[0,3.6,7.5],[0,3.6,-5.5],[-11,3.6,-5.5],[11,3.6,-6.5],[11,3.6,5.5],[-11,3.6,6.2]].forEach(([A,k,ft])=>{const lt=new jE("#fff7ed",.65,18,1.4);lt.position.set(A,k,ft),i.add(lt),d.push(lt)}),sm.roster.forEach(A=>{const k=wy(A.name,A.color,"#38bdf8","#94a3b8");k.position.set(A.deskPosition[0],0,A.deskPosition[2]),i.add(k),h.set(A.id,k),xc(k,{id:A.id,kind:"bot-station",label:A.name,subtitle:`${A.role} • ${A.department}`,roomId:A.roomId},c)});const te=kR.ownerAvatar,le=wy(te.displayName,te.primaryColor,te.visorColor,te.accentColor);return i.add(le),{root:i,materials:s,colliders:l,interactableMeshes:c,botGroups:h,dadBotGroup:le,courtyardGroundMat:y,foliagePrimaryMat:ct,foliageSecondaryMat:ut,seasonalAccentMat:q,holidayLightGroup:vt,interiorPointLights:d,roofGroup:M,applySeason:A=>{y.color.set(A.courtyardGround),ct.color.set(A.foliagePrimary),ut.color.set(A.foliageSecondary),q.color.set(A.interiorAccent),vt.visible=A.holidayLights},updateBots:(A,k)=>{A.forEach((ft,lt)=>{const Mt=h.get(ft.id);if(!Mt)return;const Rt=ft.status==="active"?2.4:ft.status==="idle"?.9:.2,zt=ft.status==="paused"||ft.status==="offline"?.01:.04;Mt.position.y=Math.sin(k*Rt+lt*1.3)*zt})},dispose:()=>{s.dispose(),p.forEach(A=>A.dispose()),y.dispose(),ct.dispose(),ut.dispose(),q.dispose(),b.dispose()}}}const YR={spring:{id:"spring",label:"Spring Blossom",courtyardGround:"#4d7c4f",foliagePrimary:"#4ade80",foliageSecondary:"#f9a8d4",interiorAccent:"#34d399",skyHorizon:"#bae6fd",skyZenith:"#38bdf8",ambientTint:"#e0f2fe",holidayLights:!1},summer:{id:"summer",label:"Summer Sun",courtyardGround:"#3f7d3a",foliagePrimary:"#22c55e",foliageSecondary:"#16a34a",interiorAccent:"#38bdf8",skyHorizon:"#93c5fd",skyZenith:"#1d4ed8",ambientTint:"#fef9c3",holidayLights:!1},fall:{id:"fall",label:"Autumn Maple",courtyardGround:"#6b643b",foliagePrimary:"#ea580c",foliageSecondary:"#eab308",interiorAccent:"#f59e0b",skyHorizon:"#fed7aa",skyZenith:"#3b82f6",ambientTint:"#ffedd5",holidayLights:!1},winter:{id:"winter",label:"Winter / Holiday",courtyardGround:"#dce6ef",foliagePrimary:"#166534",foliageSecondary:"#e2e8f0",interiorAccent:"#ef4444",skyHorizon:"#cbd5e1",skyZenith:"#334155",ambientTint:"#e2e8f0",holidayLights:!0}};function WR(o=new Date){const e=o.getMonth()+1;return e===12||e<=2?"winter":e>=3&&e<=5?"spring":e>=6&&e<=8?"summer":"fall"}function Ip(o,e=new Date){const i=o==="auto"?WR(e):o;return YR[i]}function Bp(o=new Date,e){const i=o.getHours()+o.getMinutes()/60,s=i<5.75||i>=19.5,l=i>=5.75&&i<8,c=i>=17&&i<19.5,d=Math.max(0,Math.min(1,(i-5.5)/14))*Math.PI,p=Math.cos(d)*28,m=s?12:Math.max(4,Math.sin(d)*28),v=14;return s?{phaseLabel:"Night",hourDecimal:i,sunPosition:[-14,18,-12],sunColor:"#93c5fd",sunIntensity:.42,ambientIntensity:.45,skyTopColor:"#060c1a",skyBottomColor:"#172554",isNight:!0,interiorLampBoost:1.25}:l?{phaseLabel:"Dawn",hourDecimal:i,sunPosition:[p,m,v],sunColor:"#fdba74",sunIntensity:1.15,ambientIntensity:.62,skyTopColor:"#1e3a8a",skyBottomColor:"#fda4af",isNight:!1,interiorLampBoost:.85}:c?{phaseLabel:"Golden Hour",hourDecimal:i,sunPosition:[p,m,v],sunColor:"#fb923c",sunIntensity:1.25,ambientIntensity:.6,skyTopColor:"#1e293b",skyBottomColor:"#fb7185",isNight:!1,interiorLampBoost:.95}:{phaseLabel:"Daylight",hourDecimal:i,sunPosition:[p,m,v],sunColor:"#fffbeb",sunIntensity:1.65,ambientIntensity:.72,skyTopColor:e.skyZenith,skyBottomColor:e.skyHorizon,isNight:!1,interiorLampBoost:.5}}const jR={position:[0,0,9.2],yaw:0},ZR=[{id:"lobby",name:"Front Lobby",wing:"Central",description:"Glass reception, welcome desk, and courtyard view.",center:[0,0,7.5],bounds:{minX:-5.5,maxX:5.5,minZ:4,maxZ:11.5},accentColor:"#38bdf8",decorSlots:["reception-desk","planter-east","planter-west","seasonal-tree"]},{id:"command-center",name:"Command Center",wing:"North Core",description:"Live operations floor with wall monitors ready for Phase 2 telemetry.",center:[0,0,-5.5],bounds:{minX:-6.5,maxX:6.5,minZ:-11.5,maxZ:-1},accentColor:"#60a5fa",decorSlots:["monitor-wall-main","ops-console-left","ops-console-right"]},{id:"owner-office",name:"Owner's Executive Office",wing:"West Wing",description:"Private corner suite with executive desk, credenza, and courtyard windows.",center:[-10.5,0,-5.5],bounds:{minX:-15.5,maxX:-7,minZ:-11.5,maxZ:.5},accentColor:"#f59e0b",decorSlots:["exec-desk","bookshelf-north","lounge-chair"]},{id:"dept-engineering",name:"Engineering Wing",wing:"East Wing North",description:"Dual-workstation pod for build, QA, and deployment bots.",center:[11,0,-6.5],bounds:{minX:7,maxX:15.5,minZ:-11.5,maxZ:-1.5},accentColor:"#34d399",decorSlots:["pod-desk-1","pod-desk-2","whiteboard-east"]},{id:"dept-research",name:"Research & Ops Wing",wing:"East Wing South",description:"Analysis & knowledge workstations overlooking the south lawn.",center:[11,0,5.5],bounds:{minX:7,maxX:15.5,minZ:1,maxZ:11.5},accentColor:"#a78bfa",decorSlots:["pod-desk-3","pod-desk-4","plant-corner"]},{id:"break-room",name:"Break Room & Lounge",wing:"West Wing South",description:"Warm wood cafe counter, espresso bar, sofa lounge, and Phase 4 hangout spot.",center:[-10.5,0,6.2],bounds:{minX:-15.5,maxX:-7,minZ:1.5,maxZ:11.5},accentColor:"#fb7185",decorSlots:["espresso-counter","cafe-table","lounge-sofa","coffee-table"]}],Rc={spawn:jR,rooms:ZR},rm=Rc.rooms;function Cy(o){return rm.find(e=>e.id===o)}function Zd(o,e){return rm.find(i=>o>=i.bounds.minX&&o<=i.bounds.maxX&&e>=i.bounds.minZ&&e<=i.bounds.maxZ)}function Dy(o,e,i,s){for(let l=0;l<s.length;l++){const c=s[l];if(o+i>c.minX&&o-i<c.maxX&&e+i>c.minZ&&e-i<c.maxZ)return!0}return!1}const Sx=ge.forwardRef(({cameraMode:o,liteMode:e,seasonSetting:i,botStates:s,moveStick:l,lookStick:c,onRoomChange:h,onInteract:d,onJumpComplete:p},m)=>{const v=ge.useRef(null),g=ge.useRef(o);g.current=o;const y=ge.useRef(s);y.current=s;const S=ge.useRef(l);S.current=l;const b=ge.useRef(c);b.current=c;const D=ge.useRef(i);D.current=i;const M=ge.useRef({x:Rc.spawn.position[0],z:Rc.spawn.position[2],yaw:Rc.spawn.yaw,pitch:-.05}),x=ge.useRef(null),U=ge.useRef(null),L=ge.useRef(null),w=ge.useRef(null);return ge.useImperativeHandle(m,()=>({jumpToRoom:I=>{const z=Cy(I);z&&(M.current.x=z.center[0],M.current.z=z.center[2],h(z),p==null||p())}})),ge.useEffect(()=>{const I=x.current,z=U.current,P=L.current,B=w.current;if(!I||!z||!P||!B)return;const C=Ip(i),T=Bp(new Date,C);I.applySeason(C),z.background=new ye(T.skyBottomColor),z.fog=new Nc(T.skyBottomColor,.011),P.position.set(T.sunPosition[0],T.sunPosition[1],T.sunPosition[2]),P.color.set(T.sunColor),P.intensity=T.sunIntensity,B.color.set(C.ambientTint),B.intensity=T.ambientIntensity,I.interiorPointLights.forEach(H=>{H.intensity=.65*T.interiorLampBoost})},[i]),ge.useEffect(()=>{var an;const I=v.current;if(!I)return;const z=new RE;U.current=z;const P=Ip(D.current),B=Bp(new Date,P);z.background=new ye(B.skyBottomColor),z.fog=new Nc(B.skyBottomColor,.011);const C=new hi(62,I.clientWidth/Math.max(I.clientHeight,1),.1,140),T=new IR({antialias:!e,powerPreference:e?"low-power":"high-performance"});T.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:2)),T.setSize(I.clientWidth,I.clientHeight),T.shadowMap.enabled=!e,T.shadowMap.type=Iy,T.toneMapping=Fy,T.toneMappingExposure=1.05,I.innerHTML="",I.appendChild(T.domElement);const H=new QE(P.ambientTint,B.ambientIntensity);z.add(H),w.current=H;const it=new YE("#ffffff","#334155",.45);z.add(it);const tt=new KE(B.sunColor,B.sunIntensity);if(tt.position.set(B.sunPosition[0],B.sunPosition[1],B.sunPosition[2]),tt.castShadow=!e,!e){tt.shadow.mapSize.set(1024,1024),tt.shadow.camera.near=2,tt.shadow.camera.far=70;const Ot=24;tt.shadow.camera.left=-Ot,tt.shadow.camera.right=Ot,tt.shadow.camera.top=Ot,tt.shadow.camera.bottom=-Ot,tt.shadow.bias=-8e-4}z.add(tt),L.current=tt;const ct=qR(e,P);x.current=ct,z.add(ct.root),ct.interiorPointLights.forEach(Ot=>{Ot.intensity=.65*B.interiorLampBoost});const ut=new Set;let q=!1,st=0,Q=0,vt=0;const xt=Ot=>{document.activeElement&&["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)||ut.add(Ot.code)},kt=Ot=>ut.delete(Ot.code),te=new tT,le=new Wt,A=(Ot,Kt)=>{const Et=T.domElement.getBoundingClientRect();le.x=(Ot-Et.left)/Et.width*2-1,le.y=-((Kt-Et.top)/Et.height)*2+1,te.setFromCamera(le,C);const Gt=te.intersectObjects(ct.interactableMeshes,!0);if(Gt.length>0){let Nt=Gt[0].object;for(;Nt&&!Nt.userData.interactable;)Nt=Nt.parent;if(Nt&&Nt.userData.interactable){d(Nt.userData.interactable);return}}if(g.current==="overview"){const Nt=new ls(new X(0,1,0),0),O=new X;if(te.ray.intersectPlane(Nt,O)){const R=Zd(O.x,O.z);R&&(M.current.x=R.center[0],M.current.z=R.center[2],h(R),p==null||p())}}},k=Ot=>{q=!0,st=Ot.clientX,Q=Ot.clientY,vt=0},ft=Ot=>{if(!q||g.current==="overview")return;const Kt=Ot.clientX-st,Et=Ot.clientY-Q;st=Ot.clientX,Q=Ot.clientY,vt+=Math.hypot(Kt,Et),M.current.yaw-=Kt*.0042,M.current.pitch=Math.max(-.65,Math.min(.55,M.current.pitch-Et*.0032))},lt=Ot=>{q&&(q=!1,vt<8&&A(Ot.clientX,Ot.clientY))},Mt=()=>{if(!I)return;const Ot=I.clientWidth,Kt=Math.max(I.clientHeight,1);C.aspect=Ot/Kt,C.updateProjectionMatrix(),T.setSize(Ot,Kt)};window.addEventListener("keydown",xt),window.addEventListener("keyup",kt),window.addEventListener("resize",Mt),T.domElement.addEventListener("pointerdown",k),window.addEventListener("pointermove",ft),window.addEventListener("pointerup",lt);let Rt=(an=Zd(M.current.x,M.current.z))==null?void 0:an.id;h(Cy(Rt||"lobby"));let zt=0;const At=new $E,wt=new X,we=new X,V=()=>{zt=requestAnimationFrame(V);const Ot=Math.min(At.getDelta(),.05),Kt=At.elapsedTime,Et=g.current,Gt=M.current;if(Et!=="overview"){const Nt=b.current;(Math.abs(Nt.x)>.05||Math.abs(Nt.y)>.05)&&(Gt.yaw-=Nt.x*2.1*Ot,Gt.pitch=Math.max(-.65,Math.min(.55,Gt.pitch-Nt.y*1.4*Ot)));let O=0,R=0;(ut.has("KeyW")||ut.has("ArrowUp"))&&(O+=1),(ut.has("KeyS")||ut.has("ArrowDown"))&&(O-=1),(ut.has("KeyD")||ut.has("ArrowRight"))&&(R+=1),(ut.has("KeyA")||ut.has("ArrowLeft"))&&(R-=1);const nt=S.current;(Math.abs(nt.x)>.05||Math.abs(nt.y)>.05)&&(R+=nt.x,O-=nt.y);const gt=Math.hypot(O,R);if(gt>.01){const yt=O/Math.max(1,gt),mt=R/Math.max(1,gt),Zt=5.4,Pt=Math.sin(Gt.yaw),It=Math.cos(Gt.yaw),pe=(-Pt*yt+It*mt)*Zt*Ot,bt=(-It*yt-Pt*mt)*Zt*Ot,Xt=Math.max(-24,Math.min(24,Gt.x+pe)),ee=Math.max(-20,Math.min(22,Gt.z+bt));Dy(Xt,Gt.z,.42,ct.colliders)||(Gt.x=Xt),Dy(Gt.x,ee,.42,ct.colliders)||(Gt.z=ee);const Jt=Zd(Gt.x,Gt.z);(Jt==null?void 0:Jt.id)!==Rt&&(Rt=Jt==null?void 0:Jt.id,h(Jt))}}if(ct.dadBotGroup.visible=Et!=="first-person",ct.dadBotGroup.position.set(Gt.x,0,Gt.z),ct.dadBotGroup.rotation.y=Gt.yaw,ct.roofGroup.visible=Et!=="overview",ct.updateBots(y.current,Kt),Et==="first-person"){C.position.set(Gt.x,1.62,Gt.z);const Nt=4;we.set(Gt.x-Math.sin(Gt.yaw)*Math.cos(Gt.pitch)*Nt,1.62+Math.sin(Gt.pitch)*Nt,Gt.z-Math.cos(Gt.yaw)*Math.cos(Gt.pitch)*Nt),C.lookAt(we)}else Et==="third-person"?(wt.set(Gt.x+Math.sin(Gt.yaw)*3.6,2.35-Gt.pitch*1.4,Gt.z+Math.cos(Gt.yaw)*3.6),C.position.lerp(wt,.18),C.lookAt(Gt.x,1.3,Gt.z)):(wt.set(0,26,20),C.position.lerp(wt,.1),C.lookAt(0,0,-1));T.render(z,C)};return V(),()=>{cancelAnimationFrame(zt),window.removeEventListener("keydown",xt),window.removeEventListener("keyup",kt),window.removeEventListener("resize",Mt),T.domElement.removeEventListener("pointerdown",k),window.removeEventListener("pointermove",ft),window.removeEventListener("pointerup",lt),ct.dispose(),T.dispose()}},[e,d,p,h]),St.jsx("div",{ref:v,className:"fixed inset-0 h-full w-full cursor-grab active:cursor-grabbing","aria-label":"Bot Office v2 3D Virtual Headquarters"})});Sx.displayName="OfficeCanvas";/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KR=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Mx=(...o)=>o.filter((e,i,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===i).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var QR={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JR=ge.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:c,iconNode:h,...d},p)=>ge.createElement("svg",{ref:p,...QR,width:e,height:e,stroke:o,strokeWidth:s?Number(i)*24/Number(e):i,className:Mx("lucide",l),...d},[...h.map(([m,v])=>ge.createElement(m,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ei=(o,e)=>{const i=ge.forwardRef(({className:s,...l},c)=>ge.createElement(JR,{ref:c,iconNode:e,className:Mx(`lucide-${KR(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $R=ei("Building2",[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",key:"1b4qmf"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",key:"i71pzd"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",key:"10jefs"}],["path",{d:"M10 6h4",key:"1itunk"}],["path",{d:"M10 10h4",key:"tcdvrf"}],["path",{d:"M10 14h4",key:"kelpxr"}],["path",{d:"M10 18h4",key:"1ulq68"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tw=ei("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ew=ei("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nw=ei("Coffee",[["path",{d:"M10 2v2",key:"7u0qdc"}],["path",{d:"M14 2v2",key:"6buw04"}],["path",{d:"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1",key:"pwadti"}],["path",{d:"M6 2v2",key:"colzsn"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iw=ei("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aw=ei("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sw=ei("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rw=ei("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ow=ei("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lw=ei("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uw=ei("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cw=ei("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ny=ei("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fw=ei("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),hw="AetherWorks HQ",dw={sessionLabel:"Local Demo Workspace"},Uy={companyName:hw,auth:dw},pw=({cameraMode:o,onCameraModeChange:e,currentRoom:i,liteMode:s,onToggleLiteMode:l,seasonSetting:c,onSeasonChange:h,onJumpToRoom:d,selectedInteractable:p,onCloseInteractable:m,botStates:v,onBotAction:g})=>{const[y,S]=ge.useState(!1),[b,D]=ge.useState(!1),M=Ip(c),x=Bp(new Date,M),U=(p==null?void 0:p.kind)==="bot-station"?sm.roster.find(I=>I.id===p.id):void 0,L=U?v.find(I=>I.id===U.id):void 0,w=()=>{e(o==="first-person"?"third-person":"first-person")};return St.jsxs(St.Fragment,{children:[St.jsxs("header",{className:"pointer-events-none fixed inset-x-0 top-0 z-30 flex flex-col gap-2 px-3 pt-[calc(10px+env(safe-area-inset-top))] sm:px-5",children:[St.jsxs("div",{className:"flex items-start justify-between gap-2",children:[St.jsxs("div",{className:"pointer-events-auto flex max-w-[62vw] flex-col gap-1 rounded-2xl border border-white/15 bg-slate-900/70 px-3.5 py-2.5 text-slate-100 shadow-xl backdrop-blur-md sm:max-w-sm",children:[St.jsxs("div",{className:"flex items-center gap-2",children:[St.jsx($R,{className:"h-4 w-4 shrink-0 text-sky-400"}),St.jsx("span",{className:"truncate text-sm font-bold tracking-tight",children:Uy.companyName}),St.jsx("span",{className:"hidden rounded-full bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-300 sm:inline-block",children:Uy.auth.sessionLabel})]}),!y&&St.jsxs("div",{className:"flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-300",children:[St.jsxs("span",{className:"inline-flex items-center gap-1 font-medium text-white",children:[St.jsx(rw,{className:"h-3.5 w-3.5 text-emerald-400"}),i?i.name:"Courtyard"]}),St.jsxs("span",{className:"inline-flex items-center gap-1 text-slate-300/90",children:[St.jsx(uw,{className:"h-3.5 w-3.5 text-amber-300"}),x.phaseLabel," · ",M.label]})]})]}),St.jsxs("div",{className:"pointer-events-auto flex flex-wrap items-center justify-end gap-1.5",children:[St.jsx("button",{type:"button",onClick:w,className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",title:"Toggle First-Person / Third-Person",children:o==="first-person"?St.jsxs(St.Fragment,{children:[St.jsx(aw,{className:"h-4 w-4 text-sky-400"}),St.jsx("span",{className:"hidden sm:inline",children:"1st Person"})]}):St.jsxs(St.Fragment,{children:[St.jsx(cw,{className:"h-4 w-4 text-amber-400"}),St.jsx("span",{className:"hidden sm:inline",children:"3rd Person"})]})}),St.jsxs("button",{type:"button",onClick:()=>e(o==="overview"?"third-person":"overview"),className:`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${o==="overview"?"border-sky-400/60 bg-sky-500/85 text-white":"border-white/15 bg-slate-900/75 text-white hover:bg-slate-800/90"}`,title:"Command Overview Mode",children:[St.jsx(sw,{className:"h-4 w-4"}),St.jsx("span",{className:"hidden sm:inline",children:"Overview"})]}),St.jsxs("button",{type:"button",onClick:()=>d("break-room"),className:"inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-rose-400/30 bg-slate-900/75 px-3 py-2 text-xs font-semibold text-rose-200 shadow-lg backdrop-blur-md transition hover:bg-rose-950/60 active:scale-95",title:"Quick-jump to Break Room",children:[St.jsx(nw,{className:"h-4 w-4 text-rose-400"}),St.jsx("span",{className:"hidden md:inline",children:"Break Room"})]}),St.jsxs("button",{type:"button",onClick:l,className:`inline-flex min-h-[42px] items-center gap-1 rounded-xl border px-2.5 py-2 text-xs font-semibold shadow-lg backdrop-blur-md transition active:scale-95 ${s?"border-emerald-400/50 bg-emerald-600/80 text-white":"border-white/15 bg-slate-900/75 text-slate-200 hover:bg-slate-800/90"}`,title:"Toggle Lite Mode for smoother mobile performance",children:[St.jsx(fw,{className:"h-4 w-4"}),St.jsx("span",{className:"hidden lg:inline",children:s?"Lite On":"Lite"})]}),St.jsx("button",{type:"button",onClick:()=>D(!0),"aria-label":"Open Settings",className:"inline-flex min-h-[42px] min-w-[42px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-100 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90 active:scale-95",children:St.jsx(ow,{className:"h-4 w-4"})}),St.jsx("button",{type:"button",onClick:()=>S(I=>!I),"aria-label":y?"Expand HUD":"Collapse HUD",className:"inline-flex min-h-[42px] min-w-[38px] items-center justify-center rounded-xl border border-white/15 bg-slate-900/75 text-slate-300 shadow-lg backdrop-blur-md transition hover:bg-slate-800/90",children:y?St.jsx(tw,{className:"h-4 w-4"}):St.jsx(ew,{className:"h-4 w-4"})})]})]}),!y&&(o==="overview"||!0)&&St.jsx("div",{className:`pointer-events-auto flex items-center gap-1.5 overflow-x-auto pb-1 ${o==="overview"?"flex":"hidden sm:flex"}`,children:rm.map(I=>{const z=(i==null?void 0:i.id)===I.id;return St.jsx("button",{type:"button",onClick:()=>d(I.id),className:`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium backdrop-blur-md transition active:scale-95 ${z?"border-sky-400/70 bg-sky-500/80 text-white shadow":"border-white/15 bg-slate-900/60 text-slate-200 hover:bg-slate-800/80"}`,children:I.name},I.id)})})]}),!y&&St.jsxs("div",{className:"pointer-events-none fixed bottom-4 left-4 z-20 hidden rounded-xl border border-white/10 bg-slate-900/65 px-3 py-2 text-xs text-slate-300 backdrop-blur-md md:block",children:[St.jsx("span",{className:"font-semibold text-white",children:"Walk:"})," WASD / Arrows ·"," ",St.jsx("span",{className:"font-semibold text-white",children:"Look:"})," Drag mouse ·"," ",St.jsx("span",{className:"font-semibold text-white",children:"Inspect:"})," Click bot / monitor / room"]}),p&&St.jsxs("div",{className:"pointer-events-auto fixed inset-x-3 bottom-[calc(18px+env(safe-area-inset-bottom))] z-30 mx-auto max-w-md rounded-2xl border border-white/20 bg-slate-900/85 p-4 text-slate-100 shadow-2xl backdrop-blur-xl sm:inset-x-auto sm:right-5 sm:bottom-5 sm:w-96",children:[St.jsxs("div",{className:"flex items-start justify-between gap-3",children:[St.jsxs("div",{children:[St.jsx("span",{className:"text-[11px] font-semibold uppercase tracking-wider text-sky-400",children:p.kind.replace("-"," ")}),St.jsx("h3",{className:"text-base font-bold text-white",children:p.label}),St.jsx("p",{className:"text-xs text-slate-300",children:p.subtitle})]}),St.jsx("button",{type:"button",onClick:m,"aria-label":"Close inspector",className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white",children:St.jsx(Ny,{className:"h-4 w-4"})})]}),U&&L&&St.jsxs("div",{className:"mt-3 space-y-2.5 border-t border-white/10 pt-3",children:[St.jsxs("div",{className:"flex items-center justify-between text-xs",children:[St.jsx("span",{className:"text-slate-300",children:"Live Status (Local Mock)"}),St.jsx("span",{className:`rounded-full px-2.5 py-0.5 font-semibold capitalize ${L.status==="active"?"bg-emerald-500/20 text-emerald-300":L.status==="paused"?"bg-amber-500/20 text-amber-300":"bg-slate-600/40 text-slate-200"}`,children:L.status})]}),St.jsx("p",{className:"rounded-lg bg-slate-950/60 px-3 py-2 text-xs text-slate-200",children:L.currentTask}),St.jsxs("div",{className:"flex gap-2",children:[St.jsx("button",{type:"button",onClick:()=>g(U.id,"ping"),className:"flex-1 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-500",children:"Ping Bot"}),St.jsx("button",{type:"button",onClick:()=>g(U.id,L.status==="paused"?"resume":"pause"),className:"flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20",children:L.status==="paused"?"Resume":"Pause"})]})]})]}),b&&St.jsx("div",{className:"fixed inset-0 z-40 flex items-end justify-center bg-black/55 p-3 backdrop-blur-sm sm:items-center",onClick:()=>D(!1),children:St.jsxs("div",{className:"w-full max-w-md rounded-2xl border border-white/20 bg-slate-900 p-5 text-slate-100 shadow-2xl",onClick:I=>I.stopPropagation(),children:[St.jsxs("div",{className:"flex items-center justify-between border-b border-white/10 pb-3",children:[St.jsxs("div",{className:"flex items-center gap-2",children:[St.jsx(lw,{className:"h-5 w-5 text-sky-400"}),St.jsx("h2",{className:"text-base font-bold",children:"HQ Settings & Theme"})]}),St.jsx("button",{type:"button",onClick:()=>D(!1),className:"rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white","aria-label":"Close settings",children:St.jsx(Ny,{className:"h-5 w-5"})})]}),St.jsxs("div",{className:"mt-4 space-y-4",children:[St.jsxs("div",{children:[St.jsx("label",{className:"mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-400",children:"Seasonal Theme Override"}),St.jsxs("select",{value:c,onChange:I=>h(I.target.value),className:"w-full rounded-xl border border-white/15 bg-slate-800 px-3 py-2.5 text-base text-white outline-none focus:border-sky-400",children:[St.jsx("option",{value:"auto",children:"Auto (Calendar Season)"}),St.jsx("option",{value:"spring",children:"Spring Blossom"}),St.jsx("option",{value:"summer",children:"Summer Sun"}),St.jsx("option",{value:"fall",children:"Autumn Maple"}),St.jsx("option",{value:"winter",children:"Winter / Holiday"})]})]}),St.jsxs("div",{className:"flex items-center justify-between rounded-xl border border-white/10 bg-slate-800/60 px-3.5 py-3",children:[St.jsxs("div",{children:[St.jsx("p",{className:"text-sm font-semibold text-white",children:"Lite Mode (Mobile Boost)"}),St.jsx("p",{className:"text-xs text-slate-400",children:"Reduces shadow & reflection cost for smooth frame rates."})]}),St.jsx("button",{type:"button",onClick:l,className:`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${s?"bg-emerald-500 text-slate-950":"bg-slate-700 text-slate-200 hover:bg-slate-600"}`,children:s?"ON":"OFF"})]}),St.jsxs("div",{className:"rounded-xl border border-white/10 bg-slate-950/60 p-3 text-xs text-slate-300",children:[St.jsxs("div",{className:"mb-1 flex items-center gap-1.5 font-semibold text-white",children:[St.jsx(iw,{className:"h-3.5 w-3.5 text-sky-400"}),"Phase 1 Architecture Status"]}),St.jsxs("p",{children:["Adapter: ",St.jsx("span",{className:"text-emerald-400",children:"Local Mock Mode"})," · Schemas: ",St.jsx("code",{className:"text-sky-300",children:"src/config/*.json"})]})]})]})]})})]})},Ly=({label:o,side:e,onChange:i})=>{const s=ge.useRef(null),l=ge.useRef(null),[c,h]=ge.useState({x:0,y:0}),d=34,p=(v,g)=>{const y=s.current;if(!y)return;const S=y.getBoundingClientRect(),b=S.left+S.width/2,D=S.top+S.height/2,M=v-b,x=g-D,U=Math.hypot(M,x),L=Math.min(U,d),w=Math.atan2(x,M),I=Math.cos(w)*L,z=Math.sin(w)*L;h({x:I,y:z}),i({x:I/d,y:z/d})},m=()=>{l.current=null,h({x:0,y:0}),i({x:0,y:0})};return St.jsxs("div",{ref:s,role:"application","aria-label":o,onPointerDown:v=>{v.stopPropagation(),l.current=v.pointerId,v.currentTarget.setPointerCapture(v.pointerId),p(v.clientX,v.clientY)},onPointerMove:v=>{l.current===v.pointerId&&(v.stopPropagation(),p(v.clientX,v.clientY))},onPointerUp:v=>{l.current===v.pointerId&&m()},onPointerCancel:v=>{l.current===v.pointerId&&m()},className:`pointer-events-auto relative flex h-24 w-24 touch-none items-center justify-center rounded-full border border-white/25 bg-slate-900/45 backdrop-blur-md shadow-lg ${e==="left"?"ml-2":"mr-2"}`,children:[St.jsx("div",{className:"h-10 w-10 rounded-full border border-white/40 bg-white/30 shadow-md transition-transform duration-75",style:{transform:`translate(${c.x}px, ${c.y}px)`}}),St.jsx("span",{className:"pointer-events-none absolute -top-5 text-[10px] font-semibold uppercase tracking-wider text-slate-200/80",children:o})]})},mw=({visible:o,onMoveChange:e,onLookChange:i})=>o?St.jsxs("div",{className:"pointer-events-none fixed inset-x-0 bottom-0 z-20 flex items-end justify-between px-3 pb-[calc(16px+env(safe-area-inset-bottom))] md:hidden",children:[St.jsx(Ly,{label:"Move",side:"left",onChange:e}),St.jsx(Ly,{label:"Look",side:"right",onChange:i})]}):null,Oy="bot_office_v2_statuses";class gw{constructor(){Ku(this,"mode","local-mock");Ku(this,"listeners",new Set)}loadStates(){try{const i=localStorage.getItem(Oy);if(i){const s=JSON.parse(i);if(Array.isArray(s)&&s.length>0)return s}}catch{}const e=sm.roster.map(i=>({id:i.id,status:i.defaultStatus,currentTask:i.currentTask,updatedAt:new Date().toISOString()}));return this.saveStates(e),e}saveStates(e){try{localStorage.setItem(Oy,JSON.stringify(e))}catch{}}async getAllBotStatuses(){return this.loadStates()}async updateBotStatus(e,i,s){const l=this.loadStates(),c=new Date().toISOString(),h=l.findIndex(p=>p.id===e),d={id:e,status:i,currentTask:s??(h>=0?l[h].currentTask:"Ready"),updatedAt:c};return h>=0?l[h]=d:l.push(d),this.saveStates(l),this.listeners.forEach(p=>p(l)),d}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}}const Py="bot_office_v2_action_logs";class vw{constructor(){Ku(this,"mode","local-mock")}readLogs(){try{const e=localStorage.getItem(Py);if(!e)return[];const i=JSON.parse(e);return Array.isArray(i)?i:[]}catch{return[]}}async dispatchAction(e,i,s){const l={id:`act-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,6)}`,botId:e,action:i,note:s,timestamp:new Date().toISOString()},c=[l,...this.readLogs()].slice(0,50);try{localStorage.setItem(Py,JSON.stringify(c))}catch{}return l}async getRecentLogs(){return this.readLogs()}}const $r={status:new gw,actions:new vw};function _w(){const o=ge.useRef(null),[e,i]=ge.useState("third-person"),[s,l]=ge.useState(()=>typeof window<"u"?window.innerWidth<768:!1),[c,h]=ge.useState("auto"),[d,p]=ge.useState(void 0),[m,v]=ge.useState(null),[g,y]=ge.useState([]),[S,b]=ge.useState({x:0,y:0}),[D,M]=ge.useState({x:0,y:0});ge.useEffect(()=>{let w=!0;$r.status.getAllBotStatuses().then(z=>{w&&y(z)});const I=$r.status.subscribe(z=>{w&&y(z)});return()=>{w=!1,I()}},[]);const x=ge.useCallback(w=>{var I;(I=o.current)==null||I.jumpToRoom(w),i(z=>z==="overview"?"third-person":z)},[]),U=ge.useCallback(()=>{i(w=>w==="overview"?"third-person":w)},[]),L=ge.useCallback(async(w,I)=>{await $r.actions.dispatchAction(w,I),I==="pause"?await $r.status.updateBotStatus(w,"paused","Paused from HQ inspector"):I==="resume"?await $r.status.updateBotStatus(w,"active","Resumed operations"):await $r.status.updateBotStatus(w,"active","Ping acknowledged — standing by")},[]);return St.jsxs("div",{className:"relative h-dvh w-screen overflow-hidden bg-slate-950",children:[St.jsx(Sx,{ref:o,cameraMode:e,liteMode:s,seasonSetting:c,botStates:g,moveStick:S,lookStick:D,onRoomChange:p,onInteract:v,onJumpComplete:U}),St.jsx(pw,{cameraMode:e,onCameraModeChange:i,currentRoom:d,liteMode:s,onToggleLiteMode:()=>l(w=>!w),seasonSetting:c,onSeasonChange:h,onJumpToRoom:x,selectedInteractable:m,onCloseInteractable:()=>v(null),botStates:g,onBotAction:L}),St.jsx(mw,{visible:e!=="overview"&&!m,onMoveChange:b,onLookChange:M})]})}p1.createRoot(document.getElementById("root")).render(St.jsx(ge.StrictMode,{children:St.jsx(_w,{})}));
