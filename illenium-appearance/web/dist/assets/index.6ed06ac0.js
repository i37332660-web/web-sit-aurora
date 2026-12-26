const C1=function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&r(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerpolicy&&(i.referrerPolicy=o.referrerpolicy),o.crossorigin==="use-credentials"?i.credentials="include":o.crossorigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}};C1();var $={exports:{}},ue={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var li=Symbol.for("react.element"),_1=Symbol.for("react.portal"),E1=Symbol.for("react.fragment"),z1=Symbol.for("react.strict_mode"),M1=Symbol.for("react.profiler"),T1=Symbol.for("react.provider"),P1=Symbol.for("react.context"),O1=Symbol.for("react.forward_ref"),A1=Symbol.for("react.suspense"),L1=Symbol.for("react.memo"),R1=Symbol.for("react.lazy"),Iu=Symbol.iterator;function N1(e){return e===null||typeof e!="object"?null:(e=Iu&&e[Iu]||e["@@iterator"],typeof e=="function"?e:null)}var Kp={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Yp=Object.assign,Gp={};function no(e,t,n){this.props=e,this.context=t,this.refs=Gp,this.updater=n||Kp}no.prototype.isReactComponent={};no.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};no.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Zp(){}Zp.prototype=no.prototype;function kc(e,t,n){this.props=e,this.context=t,this.refs=Gp,this.updater=n||Kp}var bc=kc.prototype=new Zp;bc.constructor=kc;Yp(bc,no.prototype);bc.isPureReactComponent=!0;var Du=Array.isArray,Qp=Object.prototype.hasOwnProperty,Sc={current:null},Xp={key:!0,ref:!0,__self:!0,__source:!0};function Jp(e,t,n){var r,o={},i=null,s=null;if(t!=null)for(r in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(i=""+t.key),t)Qp.call(t,r)&&!Xp.hasOwnProperty(r)&&(o[r]=t[r]);var c=arguments.length-2;if(c===1)o.children=n;else if(1<c){for(var d=Array(c),p=0;p<c;p++)d[p]=arguments[p+2];o.children=d}if(e&&e.defaultProps)for(r in c=e.defaultProps,c)o[r]===void 0&&(o[r]=c[r]);return{$$typeof:li,type:e,key:i,ref:s,props:o,_owner:Sc.current}}function F1(e,t){return{$$typeof:li,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Cc(e){return typeof e=="object"&&e!==null&&e.$$typeof===li}function I1(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Bu=/\/+/g;function wl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?I1(""+e.key):t.toString(36)}function ji(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case li:case _1:s=!0}}if(s)return s=e,o=o(s),e=r===""?"."+wl(s,0):r,Du(o)?(n="",e!=null&&(n=e.replace(Bu,"$&/")+"/"),ji(o,t,n,"",function(p){return p})):o!=null&&(Cc(o)&&(o=F1(o,n+(!o.key||s&&s.key===o.key?"":(""+o.key).replace(Bu,"$&/")+"/")+e)),t.push(o)),1;if(s=0,r=r===""?".":r+":",Du(e))for(var c=0;c<e.length;c++){i=e[c];var d=r+wl(i,c);s+=ji(i,t,n,d,o)}else if(d=N1(e),typeof d=="function")for(e=d.call(e),c=0;!(i=e.next()).done;)i=i.value,d=r+wl(i,c++),s+=ji(i,t,n,d,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function fi(e,t,n){if(e==null)return e;var r=[],o=0;return ji(e,r,"","",function(i){return t.call(n,i,o++)}),r}function D1(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var st={current:null},Hi={transition:null},B1={ReactCurrentDispatcher:st,ReactCurrentBatchConfig:Hi,ReactCurrentOwner:Sc};function qp(){throw Error("act(...) is not supported in production builds of React.")}ue.Children={map:fi,forEach:function(e,t,n){fi(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return fi(e,function(){t++}),t},toArray:function(e){return fi(e,function(t){return t})||[]},only:function(e){if(!Cc(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};ue.Component=no;ue.Fragment=E1;ue.Profiler=M1;ue.PureComponent=kc;ue.StrictMode=z1;ue.Suspense=A1;ue.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=B1;ue.act=qp;ue.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Yp({},e.props),o=e.key,i=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,s=Sc.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(d in t)Qp.call(t,d)&&!Xp.hasOwnProperty(d)&&(r[d]=t[d]===void 0&&c!==void 0?c[d]:t[d])}var d=arguments.length-2;if(d===1)r.children=n;else if(1<d){c=Array(d);for(var p=0;p<d;p++)c[p]=arguments[p+2];r.children=c}return{$$typeof:li,type:e.type,key:o,ref:i,props:r,_owner:s}};ue.createContext=function(e){return e={$$typeof:P1,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:T1,_context:e},e.Consumer=e};ue.createElement=Jp;ue.createFactory=function(e){var t=Jp.bind(null,e);return t.type=e,t};ue.createRef=function(){return{current:null}};ue.forwardRef=function(e){return{$$typeof:O1,render:e}};ue.isValidElement=Cc;ue.lazy=function(e){return{$$typeof:R1,_payload:{_status:-1,_result:e},_init:D1}};ue.memo=function(e,t){return{$$typeof:L1,type:e,compare:t===void 0?null:t}};ue.startTransition=function(e){var t=Hi.transition;Hi.transition={};try{e()}finally{Hi.transition=t}};ue.unstable_act=qp;ue.useCallback=function(e,t){return st.current.useCallback(e,t)};ue.useContext=function(e){return st.current.useContext(e)};ue.useDebugValue=function(){};ue.useDeferredValue=function(e){return st.current.useDeferredValue(e)};ue.useEffect=function(e,t){return st.current.useEffect(e,t)};ue.useId=function(){return st.current.useId()};ue.useImperativeHandle=function(e,t,n){return st.current.useImperativeHandle(e,t,n)};ue.useInsertionEffect=function(e,t){return st.current.useInsertionEffect(e,t)};ue.useLayoutEffect=function(e,t){return st.current.useLayoutEffect(e,t)};ue.useMemo=function(e,t){return st.current.useMemo(e,t)};ue.useReducer=function(e,t,n){return st.current.useReducer(e,t,n)};ue.useRef=function(e){return st.current.useRef(e)};ue.useState=function(e){return st.current.useState(e)};ue.useSyncExternalStore=function(e,t,n){return st.current.useSyncExternalStore(e,t,n)};ue.useTransition=function(){return st.current.useTransition()};ue.version="18.3.1";$.exports=ue;var on=$.exports,ef={exports:{}},Ct={},tf={exports:{}},nf={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(F,N){var j=F.length;F.push(N);e:for(;0<j;){var re=j-1>>>1,I=F[re];if(0<o(I,N))F[re]=N,F[j]=I,j=re;else break e}}function n(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var N=F[0],j=F.pop();if(j!==N){F[0]=j;e:for(var re=0,I=F.length,V=I>>>1;re<V;){var W=2*(re+1)-1,ne=F[W],M=W+1,ce=F[M];if(0>o(ne,j))M<I&&0>o(ce,ne)?(F[re]=ce,F[M]=j,re=M):(F[re]=ne,F[W]=j,re=W);else if(M<I&&0>o(ce,j))F[re]=ce,F[M]=j,re=M;else break e}}return N}function o(F,N){var j=F.sortIndex-N.sortIndex;return j!==0?j:F.id-N.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,c=s.now();e.unstable_now=function(){return s.now()-c}}var d=[],p=[],h=1,g=null,x=3,S=!1,_=!1,E=!1,R=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,f=typeof setImmediate!="undefined"?setImmediate:null;typeof navigator!="undefined"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(F){for(var N=n(p);N!==null;){if(N.callback===null)r(p);else if(N.startTime<=F)r(p),N.sortIndex=N.expirationTime,t(d,N);else break;N=n(p)}}function w(F){if(E=!1,y(F),!_)if(n(d)!==null)_=!0,X(k);else{var N=n(p);N!==null&&G(w,N.startTime-F)}}function k(F,N){_=!1,E&&(E=!1,m(P),P=-1),S=!0;var j=x;try{for(y(N),g=n(d);g!==null&&(!(g.expirationTime>N)||F&&!L());){var re=g.callback;if(typeof re=="function"){g.callback=null,x=g.priorityLevel;var I=re(g.expirationTime<=N);N=e.unstable_now(),typeof I=="function"?g.callback=I:g===n(d)&&r(d),y(N)}else r(d);g=n(d)}if(g!==null)var V=!0;else{var W=n(p);W!==null&&G(w,W.startTime-N),V=!1}return V}finally{g=null,x=j,S=!1}}var C=!1,z=null,P=-1,H=5,T=-1;function L(){return!(e.unstable_now()-T<H)}function Z(){if(z!==null){var F=e.unstable_now();T=F;var N=!0;try{N=z(!0,F)}finally{N?q():(C=!1,z=null)}}else C=!1}var q;if(typeof f=="function")q=function(){f(Z)};else if(typeof MessageChannel!="undefined"){var he=new MessageChannel,U=he.port2;he.port1.onmessage=Z,q=function(){U.postMessage(null)}}else q=function(){R(Z,0)};function X(F){z=F,C||(C=!0,q())}function G(F,N){P=R(function(){F(e.unstable_now())},N)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(F){F.callback=null},e.unstable_continueExecution=function(){_||S||(_=!0,X(k))},e.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<F?Math.floor(1e3/F):5},e.unstable_getCurrentPriorityLevel=function(){return x},e.unstable_getFirstCallbackNode=function(){return n(d)},e.unstable_next=function(F){switch(x){case 1:case 2:case 3:var N=3;break;default:N=x}var j=x;x=N;try{return F()}finally{x=j}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(F,N){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var j=x;x=F;try{return N()}finally{x=j}},e.unstable_scheduleCallback=function(F,N,j){var re=e.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?re+j:re):j=re,F){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=j+I,F={id:h++,callback:N,priorityLevel:F,startTime:j,expirationTime:I,sortIndex:-1},j>re?(F.sortIndex=j,t(p,F),n(d)===null&&F===n(p)&&(E?(m(P),P=-1):E=!0,G(w,j-re))):(F.sortIndex=I,t(d,F),_||S||(_=!0,X(k))),F},e.unstable_shouldYield=L,e.unstable_wrapCallback=function(F){var N=x;return function(){var j=x;x=N;try{return F.apply(this,arguments)}finally{x=j}}}})(nf);tf.exports=nf;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j1=$.exports,St=tf.exports;function B(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var rf=new Set,Fo={};function pr(e,t){jr(e,t),jr(e+"Capture",t)}function jr(e,t){for(Fo[e]=t,e=0;e<t.length;e++)rf.add(t[e])}var hn=!(typeof window=="undefined"||typeof window.document=="undefined"||typeof window.document.createElement=="undefined"),gs=Object.prototype.hasOwnProperty,H1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ju={},Hu={};function U1(e){return gs.call(Hu,e)?!0:gs.call(ju,e)?!1:H1.test(e)?Hu[e]=!0:(ju[e]=!0,!1)}function W1(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function V1(e,t,n,r){if(t===null||typeof t=="undefined"||W1(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ct(e,t,n,r,o,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var Je={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){Je[e]=new ct(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];Je[t]=new ct(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){Je[e]=new ct(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){Je[e]=new ct(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){Je[e]=new ct(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){Je[e]=new ct(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){Je[e]=new ct(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){Je[e]=new ct(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){Je[e]=new ct(e,5,!1,e.toLowerCase(),null,!1,!1)});var _c=/[\-:]([a-z])/g;function Ec(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(_c,Ec);Je[t]=new ct(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(_c,Ec);Je[t]=new ct(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(_c,Ec);Je[t]=new ct(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){Je[e]=new ct(e,1,!1,e.toLowerCase(),null,!1,!1)});Je.xlinkHref=new ct("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){Je[e]=new ct(e,1,!1,e.toLowerCase(),null,!0,!0)});function zc(e,t,n,r){var o=Je.hasOwnProperty(t)?Je[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(V1(t,n,o,r)&&(n=null),r||o===null?U1(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var yn=j1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,hi=Symbol.for("react.element"),xr=Symbol.for("react.portal"),$r=Symbol.for("react.fragment"),Mc=Symbol.for("react.strict_mode"),ms=Symbol.for("react.profiler"),of=Symbol.for("react.provider"),af=Symbol.for("react.context"),Tc=Symbol.for("react.forward_ref"),vs=Symbol.for("react.suspense"),ys=Symbol.for("react.suspense_list"),Pc=Symbol.for("react.memo"),kn=Symbol.for("react.lazy"),lf=Symbol.for("react.offscreen"),Uu=Symbol.iterator;function so(e){return e===null||typeof e!="object"?null:(e=Uu&&e[Uu]||e["@@iterator"],typeof e=="function"?e:null)}var Oe=Object.assign,kl;function ko(e){if(kl===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);kl=t&&t[1]||""}return`
`+kl+e}var bl=!1;function Sl(e,t){if(!e||bl)return"";bl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(p){var r=p}Reflect.construct(e,[],t)}else{try{t.call()}catch(p){r=p}e.call(t.prototype)}else{try{throw Error()}catch(p){r=p}e()}}catch(p){if(p&&r&&typeof p.stack=="string"){for(var o=p.stack.split(`
`),i=r.stack.split(`
`),s=o.length-1,c=i.length-1;1<=s&&0<=c&&o[s]!==i[c];)c--;for(;1<=s&&0<=c;s--,c--)if(o[s]!==i[c]){if(s!==1||c!==1)do if(s--,c--,0>c||o[s]!==i[c]){var d=`
`+o[s].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=s&&0<=c);break}}}finally{bl=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?ko(e):""}function K1(e){switch(e.tag){case 5:return ko(e.type);case 16:return ko("Lazy");case 13:return ko("Suspense");case 19:return ko("SuspenseList");case 0:case 2:case 15:return e=Sl(e.type,!1),e;case 11:return e=Sl(e.type.render,!1),e;case 1:return e=Sl(e.type,!0),e;default:return""}}function xs(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case $r:return"Fragment";case xr:return"Portal";case ms:return"Profiler";case Mc:return"StrictMode";case vs:return"Suspense";case ys:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case af:return(e.displayName||"Context")+".Consumer";case of:return(e._context.displayName||"Context")+".Provider";case Tc:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Pc:return t=e.displayName||null,t!==null?t:xs(e.type)||"Memo";case kn:t=e._payload,e=e._init;try{return xs(e(t))}catch{}}return null}function Y1(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xs(t);case 8:return t===Mc?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Dn(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sf(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function G1(e){var t=sf(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n!="undefined"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){r=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(s){r=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function gi(e){e._valueTracker||(e._valueTracker=G1(e))}function cf(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=sf(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ea(e){if(e=e||(typeof document!="undefined"?document:void 0),typeof e=="undefined")return null;try{return e.activeElement||e.body}catch{return e.body}}function $s(e,t){var n=t.checked;return Oe({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n!=null?n:e._wrapperState.initialChecked})}function Wu(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Dn(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function uf(e,t){t=t.checked,t!=null&&zc(e,"checked",t,!1)}function ws(e,t){uf(e,t);var n=Dn(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ks(e,t.type,n):t.hasOwnProperty("defaultValue")&&ks(e,t.type,Dn(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Vu(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ks(e,t,n){(t!=="number"||ea(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var bo=Array.isArray;function Lr(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Dn(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function bs(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(B(91));return Oe({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ku(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(B(92));if(bo(n)){if(1<n.length)throw Error(B(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Dn(n)}}function df(e,t){var n=Dn(t.value),r=Dn(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Yu(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function pf(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ss(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?pf(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var mi,ff=function(e){return typeof MSApp!="undefined"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(mi=mi||document.createElement("div"),mi.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=mi.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Io(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var _o={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Z1=["Webkit","ms","Moz","O"];Object.keys(_o).forEach(function(e){Z1.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),_o[t]=_o[e]})});function hf(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||_o.hasOwnProperty(e)&&_o[e]?(""+t).trim():t+"px"}function gf(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=hf(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Q1=Oe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Cs(e,t){if(t){if(Q1[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(B(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(B(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(B(61))}if(t.style!=null&&typeof t.style!="object")throw Error(B(62))}}function _s(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Es=null;function Oc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var zs=null,Rr=null,Nr=null;function Gu(e){if(e=ui(e)){if(typeof zs!="function")throw Error(B(280));var t=e.stateNode;t&&(t=Aa(t),zs(e.stateNode,e.type,t))}}function mf(e){Rr?Nr?Nr.push(e):Nr=[e]:Rr=e}function vf(){if(Rr){var e=Rr,t=Nr;if(Nr=Rr=null,Gu(e),t)for(e=0;e<t.length;e++)Gu(t[e])}}function yf(e,t){return e(t)}function xf(){}var Cl=!1;function $f(e,t,n){if(Cl)return e(t,n);Cl=!0;try{return yf(e,t,n)}finally{Cl=!1,(Rr!==null||Nr!==null)&&(xf(),vf())}}function Do(e,t){var n=e.stateNode;if(n===null)return null;var r=Aa(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(B(231,t,typeof n));return n}var Ms=!1;if(hn)try{var co={};Object.defineProperty(co,"passive",{get:function(){Ms=!0}}),window.addEventListener("test",co,co),window.removeEventListener("test",co,co)}catch{Ms=!1}function X1(e,t,n,r,o,i,s,c,d){var p=Array.prototype.slice.call(arguments,3);try{t.apply(n,p)}catch(h){this.onError(h)}}var Eo=!1,ta=null,na=!1,Ts=null,J1={onError:function(e){Eo=!0,ta=e}};function q1(e,t,n,r,o,i,s,c,d){Eo=!1,ta=null,X1.apply(J1,arguments)}function eg(e,t,n,r,o,i,s,c,d){if(q1.apply(this,arguments),Eo){if(Eo){var p=ta;Eo=!1,ta=null}else throw Error(B(198));na||(na=!0,Ts=p)}}function fr(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function wf(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Zu(e){if(fr(e)!==e)throw Error(B(188))}function tg(e){var t=e.alternate;if(!t){if(t=fr(e),t===null)throw Error(B(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return Zu(o),e;if(i===r)return Zu(o),t;i=i.sibling}throw Error(B(188))}if(n.return!==r.return)n=o,r=i;else{for(var s=!1,c=o.child;c;){if(c===n){s=!0,n=o,r=i;break}if(c===r){s=!0,r=o,n=i;break}c=c.sibling}if(!s){for(c=i.child;c;){if(c===n){s=!0,n=i,r=o;break}if(c===r){s=!0,r=i,n=o;break}c=c.sibling}if(!s)throw Error(B(189))}}if(n.alternate!==r)throw Error(B(190))}if(n.tag!==3)throw Error(B(188));return n.stateNode.current===n?e:t}function kf(e){return e=tg(e),e!==null?bf(e):null}function bf(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=bf(e);if(t!==null)return t;e=e.sibling}return null}var Sf=St.unstable_scheduleCallback,Qu=St.unstable_cancelCallback,ng=St.unstable_shouldYield,rg=St.unstable_requestPaint,Le=St.unstable_now,og=St.unstable_getCurrentPriorityLevel,Ac=St.unstable_ImmediatePriority,Cf=St.unstable_UserBlockingPriority,ra=St.unstable_NormalPriority,ig=St.unstable_LowPriority,_f=St.unstable_IdlePriority,Ma=null,en=null;function ag(e){if(en&&typeof en.onCommitFiberRoot=="function")try{en.onCommitFiberRoot(Ma,e,void 0,(e.current.flags&128)===128)}catch{}}var Vt=Math.clz32?Math.clz32:cg,lg=Math.log,sg=Math.LN2;function cg(e){return e>>>=0,e===0?32:31-(lg(e)/sg|0)|0}var vi=64,yi=4194304;function So(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function oa(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,s=n&268435455;if(s!==0){var c=s&~o;c!==0?r=So(c):(i&=s,i!==0&&(r=So(i)))}else s=n&~o,s!==0?r=So(s):i!==0&&(r=So(i));if(r===0)return 0;if(t!==0&&t!==r&&(t&o)===0&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if((r&4)!==0&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-Vt(t),o=1<<n,r|=e[n],t&=~o;return r}function ug(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function dg(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-Vt(i),c=1<<s,d=o[s];d===-1?((c&n)===0||(c&r)!==0)&&(o[s]=ug(c,t)):d<=t&&(e.expiredLanes|=c),i&=~c}}function Ps(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ef(){var e=vi;return vi<<=1,(vi&4194240)===0&&(vi=64),e}function _l(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function si(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Vt(t),e[t]=n}function pg(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-Vt(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function Lc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-Vt(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var xe=0;function zf(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var Mf,Rc,Tf,Pf,Of,Os=!1,xi=[],Mn=null,Tn=null,Pn=null,Bo=new Map,jo=new Map,Sn=[],fg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xu(e,t){switch(e){case"focusin":case"focusout":Mn=null;break;case"dragenter":case"dragleave":Tn=null;break;case"mouseover":case"mouseout":Pn=null;break;case"pointerover":case"pointerout":Bo.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":jo.delete(t.pointerId)}}function uo(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=ui(t),t!==null&&Rc(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function hg(e,t,n,r,o){switch(t){case"focusin":return Mn=uo(Mn,e,t,n,r,o),!0;case"dragenter":return Tn=uo(Tn,e,t,n,r,o),!0;case"mouseover":return Pn=uo(Pn,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return Bo.set(i,uo(Bo.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,jo.set(i,uo(jo.get(i)||null,e,t,n,r,o)),!0}return!1}function Af(e){var t=Qn(e.target);if(t!==null){var n=fr(t);if(n!==null){if(t=n.tag,t===13){if(t=wf(n),t!==null){e.blockedOn=t,Of(e.priority,function(){Tf(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ui(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=As(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Es=r,n.target.dispatchEvent(r),Es=null}else return t=ui(n),t!==null&&Rc(t),e.blockedOn=n,!1;t.shift()}return!0}function Ju(e,t,n){Ui(e)&&n.delete(t)}function gg(){Os=!1,Mn!==null&&Ui(Mn)&&(Mn=null),Tn!==null&&Ui(Tn)&&(Tn=null),Pn!==null&&Ui(Pn)&&(Pn=null),Bo.forEach(Ju),jo.forEach(Ju)}function po(e,t){e.blockedOn===t&&(e.blockedOn=null,Os||(Os=!0,St.unstable_scheduleCallback(St.unstable_NormalPriority,gg)))}function Ho(e){function t(o){return po(o,e)}if(0<xi.length){po(xi[0],e);for(var n=1;n<xi.length;n++){var r=xi[n];r.blockedOn===e&&(r.blockedOn=null)}}for(Mn!==null&&po(Mn,e),Tn!==null&&po(Tn,e),Pn!==null&&po(Pn,e),Bo.forEach(t),jo.forEach(t),n=0;n<Sn.length;n++)r=Sn[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Sn.length&&(n=Sn[0],n.blockedOn===null);)Af(n),n.blockedOn===null&&Sn.shift()}var Fr=yn.ReactCurrentBatchConfig,ia=!0;function mg(e,t,n,r){var o=xe,i=Fr.transition;Fr.transition=null;try{xe=1,Nc(e,t,n,r)}finally{xe=o,Fr.transition=i}}function vg(e,t,n,r){var o=xe,i=Fr.transition;Fr.transition=null;try{xe=4,Nc(e,t,n,r)}finally{xe=o,Fr.transition=i}}function Nc(e,t,n,r){if(ia){var o=As(e,t,n,r);if(o===null)Nl(e,t,r,aa,n),Xu(e,r);else if(hg(o,e,t,n,r))r.stopPropagation();else if(Xu(e,r),t&4&&-1<fg.indexOf(e)){for(;o!==null;){var i=ui(o);if(i!==null&&Mf(i),i=As(e,t,n,r),i===null&&Nl(e,t,r,aa,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else Nl(e,t,r,null,n)}}var aa=null;function As(e,t,n,r){if(aa=null,e=Oc(r),e=Qn(e),e!==null)if(t=fr(e),t===null)e=null;else if(n=t.tag,n===13){if(e=wf(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return aa=e,null}function Lf(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(og()){case Ac:return 1;case Cf:return 4;case ra:case ig:return 16;case _f:return 536870912;default:return 16}default:return 16}}var En=null,Fc=null,Wi=null;function Rf(){if(Wi)return Wi;var e,t=Fc,n=t.length,r,o="value"in En?En.value:En.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var s=n-e;for(r=1;r<=s&&t[n-r]===o[i-r];r++);return Wi=o.slice(e,1<r?1-r:void 0)}function Vi(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function $i(){return!0}function qu(){return!1}function _t(e){function t(n,r,o,i,s){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?$i:qu,this.isPropagationStopped=qu,this}return Oe(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=$i)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=$i)},persist:function(){},isPersistent:$i}),t}var ro={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ic=_t(ro),ci=Oe({},ro,{view:0,detail:0}),yg=_t(ci),El,zl,fo,Ta=Oe({},ci,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Dc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==fo&&(fo&&e.type==="mousemove"?(El=e.screenX-fo.screenX,zl=e.screenY-fo.screenY):zl=El=0,fo=e),El)},movementY:function(e){return"movementY"in e?e.movementY:zl}}),ed=_t(Ta),xg=Oe({},Ta,{dataTransfer:0}),$g=_t(xg),wg=Oe({},ci,{relatedTarget:0}),Ml=_t(wg),kg=Oe({},ro,{animationName:0,elapsedTime:0,pseudoElement:0}),bg=_t(kg),Sg=Oe({},ro,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cg=_t(Sg),_g=Oe({},ro,{data:0}),td=_t(_g),Eg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},zg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Mg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Tg(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Mg[e])?!!t[e]:!1}function Dc(){return Tg}var Pg=Oe({},ci,{key:function(e){if(e.key){var t=Eg[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Vi(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?zg[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Dc,charCode:function(e){return e.type==="keypress"?Vi(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Vi(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Og=_t(Pg),Ag=Oe({},Ta,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),nd=_t(Ag),Lg=Oe({},ci,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Dc}),Rg=_t(Lg),Ng=Oe({},ro,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fg=_t(Ng),Ig=Oe({},Ta,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Dg=_t(Ig),Bg=[9,13,27,32],Bc=hn&&"CompositionEvent"in window,zo=null;hn&&"documentMode"in document&&(zo=document.documentMode);var jg=hn&&"TextEvent"in window&&!zo,Nf=hn&&(!Bc||zo&&8<zo&&11>=zo),rd=String.fromCharCode(32),od=!1;function Ff(e,t){switch(e){case"keyup":return Bg.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function If(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var wr=!1;function Hg(e,t){switch(e){case"compositionend":return If(t);case"keypress":return t.which!==32?null:(od=!0,rd);case"textInput":return e=t.data,e===rd&&od?null:e;default:return null}}function Ug(e,t){if(wr)return e==="compositionend"||!Bc&&Ff(e,t)?(e=Rf(),Wi=Fc=En=null,wr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Nf&&t.locale!=="ko"?null:t.data;default:return null}}var Wg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function id(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Wg[e.type]:t==="textarea"}function Df(e,t,n,r){mf(r),t=la(t,"onChange"),0<t.length&&(n=new Ic("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Mo=null,Uo=null;function Vg(e){Qf(e,0)}function Pa(e){var t=Sr(e);if(cf(t))return e}function Kg(e,t){if(e==="change")return t}var Bf=!1;if(hn){var Tl;if(hn){var Pl="oninput"in document;if(!Pl){var ad=document.createElement("div");ad.setAttribute("oninput","return;"),Pl=typeof ad.oninput=="function"}Tl=Pl}else Tl=!1;Bf=Tl&&(!document.documentMode||9<document.documentMode)}function ld(){Mo&&(Mo.detachEvent("onpropertychange",jf),Uo=Mo=null)}function jf(e){if(e.propertyName==="value"&&Pa(Uo)){var t=[];Df(t,Uo,e,Oc(e)),$f(Vg,t)}}function Yg(e,t,n){e==="focusin"?(ld(),Mo=t,Uo=n,Mo.attachEvent("onpropertychange",jf)):e==="focusout"&&ld()}function Gg(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Pa(Uo)}function Zg(e,t){if(e==="click")return Pa(t)}function Qg(e,t){if(e==="input"||e==="change")return Pa(t)}function Xg(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Yt=typeof Object.is=="function"?Object.is:Xg;function Wo(e,t){if(Yt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!gs.call(t,o)||!Yt(e[o],t[o]))return!1}return!0}function sd(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function cd(e,t){var n=sd(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=sd(n)}}function Hf(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hf(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Uf(){for(var e=window,t=ea();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ea(e.document)}return t}function jc(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Jg(e){var t=Uf(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Hf(n.ownerDocument.documentElement,n)){if(r!==null&&jc(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=cd(n,i);var s=cd(n,r);o&&s&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var qg=hn&&"documentMode"in document&&11>=document.documentMode,kr=null,Ls=null,To=null,Rs=!1;function ud(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Rs||kr==null||kr!==ea(r)||(r=kr,"selectionStart"in r&&jc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),To&&Wo(To,r)||(To=r,r=la(Ls,"onSelect"),0<r.length&&(t=new Ic("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=kr)))}function wi(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var br={animationend:wi("Animation","AnimationEnd"),animationiteration:wi("Animation","AnimationIteration"),animationstart:wi("Animation","AnimationStart"),transitionend:wi("Transition","TransitionEnd")},Ol={},Wf={};hn&&(Wf=document.createElement("div").style,"AnimationEvent"in window||(delete br.animationend.animation,delete br.animationiteration.animation,delete br.animationstart.animation),"TransitionEvent"in window||delete br.transitionend.transition);function Oa(e){if(Ol[e])return Ol[e];if(!br[e])return e;var t=br[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wf)return Ol[e]=t[n];return e}var Vf=Oa("animationend"),Kf=Oa("animationiteration"),Yf=Oa("animationstart"),Gf=Oa("transitionend"),Zf=new Map,dd="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jn(e,t){Zf.set(e,t),pr(t,[e])}for(var Al=0;Al<dd.length;Al++){var Ll=dd[Al],em=Ll.toLowerCase(),tm=Ll[0].toUpperCase()+Ll.slice(1);jn(em,"on"+tm)}jn(Vf,"onAnimationEnd");jn(Kf,"onAnimationIteration");jn(Yf,"onAnimationStart");jn("dblclick","onDoubleClick");jn("focusin","onFocus");jn("focusout","onBlur");jn(Gf,"onTransitionEnd");jr("onMouseEnter",["mouseout","mouseover"]);jr("onMouseLeave",["mouseout","mouseover"]);jr("onPointerEnter",["pointerout","pointerover"]);jr("onPointerLeave",["pointerout","pointerover"]);pr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));pr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));pr("onBeforeInput",["compositionend","keypress","textInput","paste"]);pr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));pr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));pr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Co));function pd(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,eg(r,t,void 0,e),e.currentTarget=null}function Qf(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var s=r.length-1;0<=s;s--){var c=r[s],d=c.instance,p=c.currentTarget;if(c=c.listener,d!==i&&o.isPropagationStopped())break e;pd(o,c,p),i=d}else for(s=0;s<r.length;s++){if(c=r[s],d=c.instance,p=c.currentTarget,c=c.listener,d!==i&&o.isPropagationStopped())break e;pd(o,c,p),i=d}}}if(na)throw e=Ts,na=!1,Ts=null,e}function Se(e,t){var n=t[Bs];n===void 0&&(n=t[Bs]=new Set);var r=e+"__bubble";n.has(r)||(Xf(t,e,2,!1),n.add(r))}function Rl(e,t,n){var r=0;t&&(r|=4),Xf(n,e,r,t)}var ki="_reactListening"+Math.random().toString(36).slice(2);function Vo(e){if(!e[ki]){e[ki]=!0,rf.forEach(function(n){n!=="selectionchange"&&(nm.has(n)||Rl(n,!1,e),Rl(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ki]||(t[ki]=!0,Rl("selectionchange",!1,t))}}function Xf(e,t,n,r){switch(Lf(t)){case 1:var o=mg;break;case 4:o=vg;break;default:o=Nc}n=o.bind(null,t,n,e),o=void 0,!Ms||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function Nl(e,t,n,r,o){var i=r;if((t&1)===0&&(t&2)===0&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===o||c.nodeType===8&&c.parentNode===o)break;if(s===4)for(s=r.return;s!==null;){var d=s.tag;if((d===3||d===4)&&(d=s.stateNode.containerInfo,d===o||d.nodeType===8&&d.parentNode===o))return;s=s.return}for(;c!==null;){if(s=Qn(c),s===null)return;if(d=s.tag,d===5||d===6){r=i=s;continue e}c=c.parentNode}}r=r.return}$f(function(){var p=i,h=Oc(n),g=[];e:{var x=Zf.get(e);if(x!==void 0){var S=Ic,_=e;switch(e){case"keypress":if(Vi(n)===0)break e;case"keydown":case"keyup":S=Og;break;case"focusin":_="focus",S=Ml;break;case"focusout":_="blur",S=Ml;break;case"beforeblur":case"afterblur":S=Ml;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":S=ed;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":S=$g;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":S=Rg;break;case Vf:case Kf:case Yf:S=bg;break;case Gf:S=Fg;break;case"scroll":S=yg;break;case"wheel":S=Dg;break;case"copy":case"cut":case"paste":S=Cg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":S=nd}var E=(t&4)!==0,R=!E&&e==="scroll",m=E?x!==null?x+"Capture":null:x;E=[];for(var f=p,y;f!==null;){y=f;var w=y.stateNode;if(y.tag===5&&w!==null&&(y=w,m!==null&&(w=Do(f,m),w!=null&&E.push(Ko(f,w,y)))),R)break;f=f.return}0<E.length&&(x=new S(x,_,null,n,h),g.push({event:x,listeners:E}))}}if((t&7)===0){e:{if(x=e==="mouseover"||e==="pointerover",S=e==="mouseout"||e==="pointerout",x&&n!==Es&&(_=n.relatedTarget||n.fromElement)&&(Qn(_)||_[gn]))break e;if((S||x)&&(x=h.window===h?h:(x=h.ownerDocument)?x.defaultView||x.parentWindow:window,S?(_=n.relatedTarget||n.toElement,S=p,_=_?Qn(_):null,_!==null&&(R=fr(_),_!==R||_.tag!==5&&_.tag!==6)&&(_=null)):(S=null,_=p),S!==_)){if(E=ed,w="onMouseLeave",m="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(E=nd,w="onPointerLeave",m="onPointerEnter",f="pointer"),R=S==null?x:Sr(S),y=_==null?x:Sr(_),x=new E(w,f+"leave",S,n,h),x.target=R,x.relatedTarget=y,w=null,Qn(h)===p&&(E=new E(m,f+"enter",_,n,h),E.target=y,E.relatedTarget=R,w=E),R=w,S&&_)t:{for(E=S,m=_,f=0,y=E;y;y=mr(y))f++;for(y=0,w=m;w;w=mr(w))y++;for(;0<f-y;)E=mr(E),f--;for(;0<y-f;)m=mr(m),y--;for(;f--;){if(E===m||m!==null&&E===m.alternate)break t;E=mr(E),m=mr(m)}E=null}else E=null;S!==null&&fd(g,x,S,E,!1),_!==null&&R!==null&&fd(g,R,_,E,!0)}}e:{if(x=p?Sr(p):window,S=x.nodeName&&x.nodeName.toLowerCase(),S==="select"||S==="input"&&x.type==="file")var k=Kg;else if(id(x))if(Bf)k=Qg;else{k=Gg;var C=Yg}else(S=x.nodeName)&&S.toLowerCase()==="input"&&(x.type==="checkbox"||x.type==="radio")&&(k=Zg);if(k&&(k=k(e,p))){Df(g,k,n,h);break e}C&&C(e,x,p),e==="focusout"&&(C=x._wrapperState)&&C.controlled&&x.type==="number"&&ks(x,"number",x.value)}switch(C=p?Sr(p):window,e){case"focusin":(id(C)||C.contentEditable==="true")&&(kr=C,Ls=p,To=null);break;case"focusout":To=Ls=kr=null;break;case"mousedown":Rs=!0;break;case"contextmenu":case"mouseup":case"dragend":Rs=!1,ud(g,n,h);break;case"selectionchange":if(qg)break;case"keydown":case"keyup":ud(g,n,h)}var z;if(Bc)e:{switch(e){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else wr?Ff(e,n)&&(P="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(P="onCompositionStart");P&&(Nf&&n.locale!=="ko"&&(wr||P!=="onCompositionStart"?P==="onCompositionEnd"&&wr&&(z=Rf()):(En=h,Fc="value"in En?En.value:En.textContent,wr=!0)),C=la(p,P),0<C.length&&(P=new td(P,e,null,n,h),g.push({event:P,listeners:C}),z?P.data=z:(z=If(n),z!==null&&(P.data=z)))),(z=jg?Hg(e,n):Ug(e,n))&&(p=la(p,"onBeforeInput"),0<p.length&&(h=new td("onBeforeInput","beforeinput",null,n,h),g.push({event:h,listeners:p}),h.data=z))}Qf(g,t)})}function Ko(e,t,n){return{instance:e,listener:t,currentTarget:n}}function la(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=Do(e,n),i!=null&&r.unshift(Ko(e,i,o)),i=Do(e,t),i!=null&&r.push(Ko(e,i,o))),e=e.return}return r}function mr(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function fd(e,t,n,r,o){for(var i=t._reactName,s=[];n!==null&&n!==r;){var c=n,d=c.alternate,p=c.stateNode;if(d!==null&&d===r)break;c.tag===5&&p!==null&&(c=p,o?(d=Do(n,i),d!=null&&s.unshift(Ko(n,d,c))):o||(d=Do(n,i),d!=null&&s.push(Ko(n,d,c)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var rm=/\r\n?/g,om=/\u0000|\uFFFD/g;function hd(e){return(typeof e=="string"?e:""+e).replace(rm,`
`).replace(om,"")}function bi(e,t,n){if(t=hd(t),hd(e)!==t&&n)throw Error(B(425))}function sa(){}var Ns=null,Fs=null;function Is(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ds=typeof setTimeout=="function"?setTimeout:void 0,im=typeof clearTimeout=="function"?clearTimeout:void 0,gd=typeof Promise=="function"?Promise:void 0,am=typeof queueMicrotask=="function"?queueMicrotask:typeof gd!="undefined"?function(e){return gd.resolve(null).then(e).catch(lm)}:Ds;function lm(e){setTimeout(function(){throw e})}function Fl(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),Ho(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);Ho(t)}function On(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function md(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var oo=Math.random().toString(36).slice(2),qt="__reactFiber$"+oo,Yo="__reactProps$"+oo,gn="__reactContainer$"+oo,Bs="__reactEvents$"+oo,sm="__reactListeners$"+oo,cm="__reactHandles$"+oo;function Qn(e){var t=e[qt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gn]||n[qt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=md(e);e!==null;){if(n=e[qt])return n;e=md(e)}return t}e=n,n=e.parentNode}return null}function ui(e){return e=e[qt]||e[gn],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Sr(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(B(33))}function Aa(e){return e[Yo]||null}var js=[],Cr=-1;function Hn(e){return{current:e}}function _e(e){0>Cr||(e.current=js[Cr],js[Cr]=null,Cr--)}function ke(e,t){Cr++,js[Cr]=e.current,e.current=t}var Bn={},rt=Hn(Bn),gt=Hn(!1),or=Bn;function Hr(e,t){var n=e.type.contextTypes;if(!n)return Bn;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function mt(e){return e=e.childContextTypes,e!=null}function ca(){_e(gt),_e(rt)}function vd(e,t,n){if(rt.current!==Bn)throw Error(B(168));ke(rt,t),ke(gt,n)}function Jf(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(B(108,Y1(e)||"Unknown",o));return Oe({},n,r)}function ua(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Bn,or=rt.current,ke(rt,e),ke(gt,gt.current),!0}function yd(e,t,n){var r=e.stateNode;if(!r)throw Error(B(169));n?(e=Jf(e,t,or),r.__reactInternalMemoizedMergedChildContext=e,_e(gt),_e(rt),ke(rt,e)):_e(gt),ke(gt,n)}var sn=null,La=!1,Il=!1;function qf(e){sn===null?sn=[e]:sn.push(e)}function um(e){La=!0,qf(e)}function Un(){if(!Il&&sn!==null){Il=!0;var e=0,t=xe;try{var n=sn;for(xe=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}sn=null,La=!1}catch(o){throw sn!==null&&(sn=sn.slice(e+1)),Sf(Ac,Un),o}finally{xe=t,Il=!1}}return null}var _r=[],Er=0,da=null,pa=0,Ot=[],At=0,ir=null,cn=1,un="";function Gn(e,t){_r[Er++]=pa,_r[Er++]=da,da=e,pa=t}function e0(e,t,n){Ot[At++]=cn,Ot[At++]=un,Ot[At++]=ir,ir=e;var r=cn;e=un;var o=32-Vt(r)-1;r&=~(1<<o),n+=1;var i=32-Vt(t)+o;if(30<i){var s=o-o%5;i=(r&(1<<s)-1).toString(32),r>>=s,o-=s,cn=1<<32-Vt(t)+o|n<<o|r,un=i+e}else cn=1<<i|n<<o|r,un=e}function Hc(e){e.return!==null&&(Gn(e,1),e0(e,1,0))}function Uc(e){for(;e===da;)da=_r[--Er],_r[Er]=null,pa=_r[--Er],_r[Er]=null;for(;e===ir;)ir=Ot[--At],Ot[At]=null,un=Ot[--At],Ot[At]=null,cn=Ot[--At],Ot[At]=null}var bt=null,kt=null,Ee=!1,Ut=null;function t0(e,t){var n=Lt(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function xd(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,bt=e,kt=On(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,bt=e,kt=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=ir!==null?{id:cn,overflow:un}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Lt(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,bt=e,kt=null,!0):!1;default:return!1}}function Hs(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Us(e){if(Ee){var t=kt;if(t){var n=t;if(!xd(e,t)){if(Hs(e))throw Error(B(418));t=On(n.nextSibling);var r=bt;t&&xd(e,t)?t0(r,n):(e.flags=e.flags&-4097|2,Ee=!1,bt=e)}}else{if(Hs(e))throw Error(B(418));e.flags=e.flags&-4097|2,Ee=!1,bt=e}}}function $d(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;bt=e}function Si(e){if(e!==bt)return!1;if(!Ee)return $d(e),Ee=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Is(e.type,e.memoizedProps)),t&&(t=kt)){if(Hs(e))throw n0(),Error(B(418));for(;t;)t0(e,t),t=On(t.nextSibling)}if($d(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(B(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){kt=On(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}kt=null}}else kt=bt?On(e.stateNode.nextSibling):null;return!0}function n0(){for(var e=kt;e;)e=On(e.nextSibling)}function Ur(){kt=bt=null,Ee=!1}function Wc(e){Ut===null?Ut=[e]:Ut.push(e)}var dm=yn.ReactCurrentBatchConfig;function ho(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(B(309));var r=n.stateNode}if(!r)throw Error(B(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var c=o.refs;s===null?delete c[i]:c[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(B(284));if(!n._owner)throw Error(B(290,e))}return e}function Ci(e,t){throw e=Object.prototype.toString.call(t),Error(B(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function wd(e){var t=e._init;return t(e._payload)}function r0(e){function t(m,f){if(e){var y=m.deletions;y===null?(m.deletions=[f],m.flags|=16):y.push(f)}}function n(m,f){if(!e)return null;for(;f!==null;)t(m,f),f=f.sibling;return null}function r(m,f){for(m=new Map;f!==null;)f.key!==null?m.set(f.key,f):m.set(f.index,f),f=f.sibling;return m}function o(m,f){return m=Nn(m,f),m.index=0,m.sibling=null,m}function i(m,f,y){return m.index=y,e?(y=m.alternate,y!==null?(y=y.index,y<f?(m.flags|=2,f):y):(m.flags|=2,f)):(m.flags|=1048576,f)}function s(m){return e&&m.alternate===null&&(m.flags|=2),m}function c(m,f,y,w){return f===null||f.tag!==6?(f=Vl(y,m.mode,w),f.return=m,f):(f=o(f,y),f.return=m,f)}function d(m,f,y,w){var k=y.type;return k===$r?h(m,f,y.props.children,w,y.key):f!==null&&(f.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===kn&&wd(k)===f.type)?(w=o(f,y.props),w.ref=ho(m,f,y),w.return=m,w):(w=Ji(y.type,y.key,y.props,null,m.mode,w),w.ref=ho(m,f,y),w.return=m,w)}function p(m,f,y,w){return f===null||f.tag!==4||f.stateNode.containerInfo!==y.containerInfo||f.stateNode.implementation!==y.implementation?(f=Kl(y,m.mode,w),f.return=m,f):(f=o(f,y.children||[]),f.return=m,f)}function h(m,f,y,w,k){return f===null||f.tag!==7?(f=nr(y,m.mode,w,k),f.return=m,f):(f=o(f,y),f.return=m,f)}function g(m,f,y){if(typeof f=="string"&&f!==""||typeof f=="number")return f=Vl(""+f,m.mode,y),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case hi:return y=Ji(f.type,f.key,f.props,null,m.mode,y),y.ref=ho(m,null,f),y.return=m,y;case xr:return f=Kl(f,m.mode,y),f.return=m,f;case kn:var w=f._init;return g(m,w(f._payload),y)}if(bo(f)||so(f))return f=nr(f,m.mode,y,null),f.return=m,f;Ci(m,f)}return null}function x(m,f,y,w){var k=f!==null?f.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return k!==null?null:c(m,f,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case hi:return y.key===k?d(m,f,y,w):null;case xr:return y.key===k?p(m,f,y,w):null;case kn:return k=y._init,x(m,f,k(y._payload),w)}if(bo(y)||so(y))return k!==null?null:h(m,f,y,w,null);Ci(m,y)}return null}function S(m,f,y,w,k){if(typeof w=="string"&&w!==""||typeof w=="number")return m=m.get(y)||null,c(f,m,""+w,k);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case hi:return m=m.get(w.key===null?y:w.key)||null,d(f,m,w,k);case xr:return m=m.get(w.key===null?y:w.key)||null,p(f,m,w,k);case kn:var C=w._init;return S(m,f,y,C(w._payload),k)}if(bo(w)||so(w))return m=m.get(y)||null,h(f,m,w,k,null);Ci(f,w)}return null}function _(m,f,y,w){for(var k=null,C=null,z=f,P=f=0,H=null;z!==null&&P<y.length;P++){z.index>P?(H=z,z=null):H=z.sibling;var T=x(m,z,y[P],w);if(T===null){z===null&&(z=H);break}e&&z&&T.alternate===null&&t(m,z),f=i(T,f,P),C===null?k=T:C.sibling=T,C=T,z=H}if(P===y.length)return n(m,z),Ee&&Gn(m,P),k;if(z===null){for(;P<y.length;P++)z=g(m,y[P],w),z!==null&&(f=i(z,f,P),C===null?k=z:C.sibling=z,C=z);return Ee&&Gn(m,P),k}for(z=r(m,z);P<y.length;P++)H=S(z,m,P,y[P],w),H!==null&&(e&&H.alternate!==null&&z.delete(H.key===null?P:H.key),f=i(H,f,P),C===null?k=H:C.sibling=H,C=H);return e&&z.forEach(function(L){return t(m,L)}),Ee&&Gn(m,P),k}function E(m,f,y,w){var k=so(y);if(typeof k!="function")throw Error(B(150));if(y=k.call(y),y==null)throw Error(B(151));for(var C=k=null,z=f,P=f=0,H=null,T=y.next();z!==null&&!T.done;P++,T=y.next()){z.index>P?(H=z,z=null):H=z.sibling;var L=x(m,z,T.value,w);if(L===null){z===null&&(z=H);break}e&&z&&L.alternate===null&&t(m,z),f=i(L,f,P),C===null?k=L:C.sibling=L,C=L,z=H}if(T.done)return n(m,z),Ee&&Gn(m,P),k;if(z===null){for(;!T.done;P++,T=y.next())T=g(m,T.value,w),T!==null&&(f=i(T,f,P),C===null?k=T:C.sibling=T,C=T);return Ee&&Gn(m,P),k}for(z=r(m,z);!T.done;P++,T=y.next())T=S(z,m,P,T.value,w),T!==null&&(e&&T.alternate!==null&&z.delete(T.key===null?P:T.key),f=i(T,f,P),C===null?k=T:C.sibling=T,C=T);return e&&z.forEach(function(Z){return t(m,Z)}),Ee&&Gn(m,P),k}function R(m,f,y,w){if(typeof y=="object"&&y!==null&&y.type===$r&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case hi:e:{for(var k=y.key,C=f;C!==null;){if(C.key===k){if(k=y.type,k===$r){if(C.tag===7){n(m,C.sibling),f=o(C,y.props.children),f.return=m,m=f;break e}}else if(C.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===kn&&wd(k)===C.type){n(m,C.sibling),f=o(C,y.props),f.ref=ho(m,C,y),f.return=m,m=f;break e}n(m,C);break}else t(m,C);C=C.sibling}y.type===$r?(f=nr(y.props.children,m.mode,w,y.key),f.return=m,m=f):(w=Ji(y.type,y.key,y.props,null,m.mode,w),w.ref=ho(m,f,y),w.return=m,m=w)}return s(m);case xr:e:{for(C=y.key;f!==null;){if(f.key===C)if(f.tag===4&&f.stateNode.containerInfo===y.containerInfo&&f.stateNode.implementation===y.implementation){n(m,f.sibling),f=o(f,y.children||[]),f.return=m,m=f;break e}else{n(m,f);break}else t(m,f);f=f.sibling}f=Kl(y,m.mode,w),f.return=m,m=f}return s(m);case kn:return C=y._init,R(m,f,C(y._payload),w)}if(bo(y))return _(m,f,y,w);if(so(y))return E(m,f,y,w);Ci(m,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,f!==null&&f.tag===6?(n(m,f.sibling),f=o(f,y),f.return=m,m=f):(n(m,f),f=Vl(y,m.mode,w),f.return=m,m=f),s(m)):n(m,f)}return R}var Wr=r0(!0),o0=r0(!1),fa=Hn(null),ha=null,zr=null,Vc=null;function Kc(){Vc=zr=ha=null}function Yc(e){var t=fa.current;_e(fa),e._currentValue=t}function Ws(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function Ir(e,t){ha=e,Vc=zr=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(ht=!0),e.firstContext=null)}function Ft(e){var t=e._currentValue;if(Vc!==e)if(e={context:e,memoizedValue:t,next:null},zr===null){if(ha===null)throw Error(B(308));zr=e,ha.dependencies={lanes:0,firstContext:e}}else zr=zr.next=e;return t}var Xn=null;function Gc(e){Xn===null?Xn=[e]:Xn.push(e)}function i0(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Gc(t)):(n.next=o.next,o.next=n),t.interleaved=n,mn(e,r)}function mn(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var bn=!1;function Zc(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function a0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function dn(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function An(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(me&2)!==0){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,mn(e,n)}return o=r.interleaved,o===null?(t.next=t,Gc(r)):(t.next=o.next,o.next=t),r.interleaved=t,mn(e,n)}function Ki(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Lc(e,n)}}function kd(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=s:i=i.next=s,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ga(e,t,n,r){var o=e.updateQueue;bn=!1;var i=o.firstBaseUpdate,s=o.lastBaseUpdate,c=o.shared.pending;if(c!==null){o.shared.pending=null;var d=c,p=d.next;d.next=null,s===null?i=p:s.next=p,s=d;var h=e.alternate;h!==null&&(h=h.updateQueue,c=h.lastBaseUpdate,c!==s&&(c===null?h.firstBaseUpdate=p:c.next=p,h.lastBaseUpdate=d))}if(i!==null){var g=o.baseState;s=0,h=p=d=null,c=i;do{var x=c.lane,S=c.eventTime;if((r&x)===x){h!==null&&(h=h.next={eventTime:S,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var _=e,E=c;switch(x=t,S=n,E.tag){case 1:if(_=E.payload,typeof _=="function"){g=_.call(S,g,x);break e}g=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=E.payload,x=typeof _=="function"?_.call(S,g,x):_,x==null)break e;g=Oe({},g,x);break e;case 2:bn=!0}}c.callback!==null&&c.lane!==0&&(e.flags|=64,x=o.effects,x===null?o.effects=[c]:x.push(c))}else S={eventTime:S,lane:x,tag:c.tag,payload:c.payload,callback:c.callback,next:null},h===null?(p=h=S,d=g):h=h.next=S,s|=x;if(c=c.next,c===null){if(c=o.shared.pending,c===null)break;x=c,c=x.next,x.next=null,o.lastBaseUpdate=x,o.shared.pending=null}}while(1);if(h===null&&(d=g),o.baseState=d,o.firstBaseUpdate=p,o.lastBaseUpdate=h,t=o.shared.interleaved,t!==null){o=t;do s|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);lr|=s,e.lanes=s,e.memoizedState=g}}function bd(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(B(191,o));o.call(r)}}}var di={},tn=Hn(di),Go=Hn(di),Zo=Hn(di);function Jn(e){if(e===di)throw Error(B(174));return e}function Qc(e,t){switch(ke(Zo,t),ke(Go,e),ke(tn,di),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Ss(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Ss(t,e)}_e(tn),ke(tn,t)}function Vr(){_e(tn),_e(Go),_e(Zo)}function l0(e){Jn(Zo.current);var t=Jn(tn.current),n=Ss(t,e.type);t!==n&&(ke(Go,e),ke(tn,n))}function Xc(e){Go.current===e&&(_e(tn),_e(Go))}var Te=Hn(0);function ma(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Dl=[];function Jc(){for(var e=0;e<Dl.length;e++)Dl[e]._workInProgressVersionPrimary=null;Dl.length=0}var Yi=yn.ReactCurrentDispatcher,Bl=yn.ReactCurrentBatchConfig,ar=0,Pe=null,je=null,We=null,va=!1,Po=!1,Qo=0,pm=0;function et(){throw Error(B(321))}function qc(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Yt(e[n],t[n]))return!1;return!0}function eu(e,t,n,r,o,i){if(ar=i,Pe=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Yi.current=e===null||e.memoizedState===null?mm:vm,e=n(r,o),Po){i=0;do{if(Po=!1,Qo=0,25<=i)throw Error(B(301));i+=1,We=je=null,t.updateQueue=null,Yi.current=ym,e=n(r,o)}while(Po)}if(Yi.current=ya,t=je!==null&&je.next!==null,ar=0,We=je=Pe=null,va=!1,t)throw Error(B(300));return e}function tu(){var e=Qo!==0;return Qo=0,e}function Jt(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return We===null?Pe.memoizedState=We=e:We=We.next=e,We}function It(){if(je===null){var e=Pe.alternate;e=e!==null?e.memoizedState:null}else e=je.next;var t=We===null?Pe.memoizedState:We.next;if(t!==null)We=t,je=e;else{if(e===null)throw Error(B(310));je=e,e={memoizedState:je.memoizedState,baseState:je.baseState,baseQueue:je.baseQueue,queue:je.queue,next:null},We===null?Pe.memoizedState=We=e:We=We.next=e}return We}function Xo(e,t){return typeof t=="function"?t(e):t}function jl(e){var t=It(),n=t.queue;if(n===null)throw Error(B(311));n.lastRenderedReducer=e;var r=je,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var s=o.next;o.next=i.next,i.next=s}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var c=s=null,d=null,p=i;do{var h=p.lane;if((ar&h)===h)d!==null&&(d=d.next={lane:0,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null}),r=p.hasEagerState?p.eagerState:e(r,p.action);else{var g={lane:h,action:p.action,hasEagerState:p.hasEagerState,eagerState:p.eagerState,next:null};d===null?(c=d=g,s=r):d=d.next=g,Pe.lanes|=h,lr|=h}p=p.next}while(p!==null&&p!==i);d===null?s=r:d.next=c,Yt(r,t.memoizedState)||(ht=!0),t.memoizedState=r,t.baseState=s,t.baseQueue=d,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,Pe.lanes|=i,lr|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Hl(e){var t=It(),n=t.queue;if(n===null)throw Error(B(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var s=o=o.next;do i=e(i,s.action),s=s.next;while(s!==o);Yt(i,t.memoizedState)||(ht=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function s0(){}function c0(e,t){var n=Pe,r=It(),o=t(),i=!Yt(r.memoizedState,o);if(i&&(r.memoizedState=o,ht=!0),r=r.queue,nu(p0.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||We!==null&&We.memoizedState.tag&1){if(n.flags|=2048,Jo(9,d0.bind(null,n,r,o,t),void 0,null),Ke===null)throw Error(B(349));(ar&30)!==0||u0(n,t,o)}return o}function u0(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function d0(e,t,n,r){t.value=n,t.getSnapshot=r,f0(t)&&h0(e)}function p0(e,t,n){return n(function(){f0(t)&&h0(e)})}function f0(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Yt(e,n)}catch{return!0}}function h0(e){var t=mn(e,1);t!==null&&Kt(t,e,1,-1)}function Sd(e){var t=Jt();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xo,lastRenderedState:e},t.queue=e,e=e.dispatch=gm.bind(null,Pe,e),[t.memoizedState,e]}function Jo(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=Pe.updateQueue,t===null?(t={lastEffect:null,stores:null},Pe.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function g0(){return It().memoizedState}function Gi(e,t,n,r){var o=Jt();Pe.flags|=e,o.memoizedState=Jo(1|t,n,void 0,r===void 0?null:r)}function Ra(e,t,n,r){var o=It();r=r===void 0?null:r;var i=void 0;if(je!==null){var s=je.memoizedState;if(i=s.destroy,r!==null&&qc(r,s.deps)){o.memoizedState=Jo(t,n,i,r);return}}Pe.flags|=e,o.memoizedState=Jo(1|t,n,i,r)}function Cd(e,t){return Gi(8390656,8,e,t)}function nu(e,t){return Ra(2048,8,e,t)}function m0(e,t){return Ra(4,2,e,t)}function v0(e,t){return Ra(4,4,e,t)}function y0(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function x0(e,t,n){return n=n!=null?n.concat([e]):null,Ra(4,4,y0.bind(null,t,e),n)}function ru(){}function $0(e,t){var n=It();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&qc(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function w0(e,t){var n=It();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&qc(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function k0(e,t,n){return(ar&21)===0?(e.baseState&&(e.baseState=!1,ht=!0),e.memoizedState=n):(Yt(n,t)||(n=Ef(),Pe.lanes|=n,lr|=n,e.baseState=!0),t)}function fm(e,t){var n=xe;xe=n!==0&&4>n?n:4,e(!0);var r=Bl.transition;Bl.transition={};try{e(!1),t()}finally{xe=n,Bl.transition=r}}function b0(){return It().memoizedState}function hm(e,t,n){var r=Rn(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},S0(e))C0(t,n);else if(n=i0(e,t,n,r),n!==null){var o=at();Kt(n,e,r,o),_0(n,t,r)}}function gm(e,t,n){var r=Rn(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(S0(e))C0(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,c=i(s,n);if(o.hasEagerState=!0,o.eagerState=c,Yt(c,s)){var d=t.interleaved;d===null?(o.next=o,Gc(t)):(o.next=d.next,d.next=o),t.interleaved=o;return}}catch{}finally{}n=i0(e,t,o,r),n!==null&&(o=at(),Kt(n,e,r,o),_0(n,t,r))}}function S0(e){var t=e.alternate;return e===Pe||t!==null&&t===Pe}function C0(e,t){Po=va=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function _0(e,t,n){if((n&4194240)!==0){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,Lc(e,n)}}var ya={readContext:Ft,useCallback:et,useContext:et,useEffect:et,useImperativeHandle:et,useInsertionEffect:et,useLayoutEffect:et,useMemo:et,useReducer:et,useRef:et,useState:et,useDebugValue:et,useDeferredValue:et,useTransition:et,useMutableSource:et,useSyncExternalStore:et,useId:et,unstable_isNewReconciler:!1},mm={readContext:Ft,useCallback:function(e,t){return Jt().memoizedState=[e,t===void 0?null:t],e},useContext:Ft,useEffect:Cd,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Gi(4194308,4,y0.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Gi(4194308,4,e,t)},useInsertionEffect:function(e,t){return Gi(4,2,e,t)},useMemo:function(e,t){var n=Jt();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=Jt();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=hm.bind(null,Pe,e),[r.memoizedState,e]},useRef:function(e){var t=Jt();return e={current:e},t.memoizedState=e},useState:Sd,useDebugValue:ru,useDeferredValue:function(e){return Jt().memoizedState=e},useTransition:function(){var e=Sd(!1),t=e[0];return e=fm.bind(null,e[1]),Jt().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=Pe,o=Jt();if(Ee){if(n===void 0)throw Error(B(407));n=n()}else{if(n=t(),Ke===null)throw Error(B(349));(ar&30)!==0||u0(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,Cd(p0.bind(null,r,i,e),[e]),r.flags|=2048,Jo(9,d0.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=Jt(),t=Ke.identifierPrefix;if(Ee){var n=un,r=cn;n=(r&~(1<<32-Vt(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=Qo++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=pm++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},vm={readContext:Ft,useCallback:$0,useContext:Ft,useEffect:nu,useImperativeHandle:x0,useInsertionEffect:m0,useLayoutEffect:v0,useMemo:w0,useReducer:jl,useRef:g0,useState:function(){return jl(Xo)},useDebugValue:ru,useDeferredValue:function(e){var t=It();return k0(t,je.memoizedState,e)},useTransition:function(){var e=jl(Xo)[0],t=It().memoizedState;return[e,t]},useMutableSource:s0,useSyncExternalStore:c0,useId:b0,unstable_isNewReconciler:!1},ym={readContext:Ft,useCallback:$0,useContext:Ft,useEffect:nu,useImperativeHandle:x0,useInsertionEffect:m0,useLayoutEffect:v0,useMemo:w0,useReducer:Hl,useRef:g0,useState:function(){return Hl(Xo)},useDebugValue:ru,useDeferredValue:function(e){var t=It();return je===null?t.memoizedState=e:k0(t,je.memoizedState,e)},useTransition:function(){var e=Hl(Xo)[0],t=It().memoizedState;return[e,t]},useMutableSource:s0,useSyncExternalStore:c0,useId:b0,unstable_isNewReconciler:!1};function jt(e,t){if(e&&e.defaultProps){t=Oe({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Vs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:Oe({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Na={isMounted:function(e){return(e=e._reactInternals)?fr(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=at(),o=Rn(e),i=dn(r,o);i.payload=t,n!=null&&(i.callback=n),t=An(e,i,o),t!==null&&(Kt(t,e,o,r),Ki(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=at(),o=Rn(e),i=dn(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=An(e,i,o),t!==null&&(Kt(t,e,o,r),Ki(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=at(),r=Rn(e),o=dn(n,r);o.tag=2,t!=null&&(o.callback=t),t=An(e,o,r),t!==null&&(Kt(t,e,r,n),Ki(t,e,r))}};function _d(e,t,n,r,o,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,s):t.prototype&&t.prototype.isPureReactComponent?!Wo(n,r)||!Wo(o,i):!0}function E0(e,t,n){var r=!1,o=Bn,i=t.contextType;return typeof i=="object"&&i!==null?i=Ft(i):(o=mt(t)?or:rt.current,r=t.contextTypes,i=(r=r!=null)?Hr(e,o):Bn),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Na,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function Ed(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Na.enqueueReplaceState(t,t.state,null)}function Ks(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Zc(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=Ft(i):(i=mt(t)?or:rt.current,o.context=Hr(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Vs(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Na.enqueueReplaceState(o,o.state,null),ga(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Kr(e,t){try{var n="",r=t;do n+=K1(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function Ul(e,t,n){return{value:e,source:null,stack:n!=null?n:null,digest:t!=null?t:null}}function Ys(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var xm=typeof WeakMap=="function"?WeakMap:Map;function z0(e,t,n){n=dn(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){$a||($a=!0,rc=r),Ys(e,t)},n}function M0(e,t,n){n=dn(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){Ys(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Ys(e,t),typeof r!="function"&&(Ln===null?Ln=new Set([this]):Ln.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function zd(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new xm;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Am.bind(null,e,t,n),t.then(e,e))}function Md(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Td(e,t,n,r,o){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=dn(-1,1),t.tag=2,An(n,t,1))),n.lanes|=1),e):(e.flags|=65536,e.lanes=o,e)}var $m=yn.ReactCurrentOwner,ht=!1;function ot(e,t,n,r){t.child=e===null?o0(t,null,n,r):Wr(t,e.child,n,r)}function Pd(e,t,n,r,o){n=n.render;var i=t.ref;return Ir(t,o),r=eu(e,t,n,r,i,o),n=tu(),e!==null&&!ht?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(Ee&&n&&Hc(t),t.flags|=1,ot(e,t,r,o),t.child)}function Od(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!du(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,T0(e,t,i,r,o)):(e=Ji(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,(e.lanes&o)===0){var s=i.memoizedProps;if(n=n.compare,n=n!==null?n:Wo,n(s,r)&&e.ref===t.ref)return vn(e,t,o)}return t.flags|=1,e=Nn(i,r),e.ref=t.ref,e.return=t,t.child=e}function T0(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(Wo(i,r)&&e.ref===t.ref)if(ht=!1,t.pendingProps=r=i,(e.lanes&o)!==0)(e.flags&131072)!==0&&(ht=!0);else return t.lanes=e.lanes,vn(e,t,o)}return Gs(e,t,n,r,o)}function P0(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ke(Tr,xt),xt|=n;else{if((n&1073741824)===0)return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ke(Tr,xt),xt|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,ke(Tr,xt),xt|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,ke(Tr,xt),xt|=r;return ot(e,t,o,n),t.child}function O0(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Gs(e,t,n,r,o){var i=mt(n)?or:rt.current;return i=Hr(t,i),Ir(t,o),n=eu(e,t,n,r,i,o),r=tu(),e!==null&&!ht?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,vn(e,t,o)):(Ee&&r&&Hc(t),t.flags|=1,ot(e,t,n,o),t.child)}function Ad(e,t,n,r,o){if(mt(n)){var i=!0;ua(t)}else i=!1;if(Ir(t,o),t.stateNode===null)Zi(e,t),E0(t,n,r),Ks(t,n,r,o),r=!0;else if(e===null){var s=t.stateNode,c=t.memoizedProps;s.props=c;var d=s.context,p=n.contextType;typeof p=="object"&&p!==null?p=Ft(p):(p=mt(n)?or:rt.current,p=Hr(t,p));var h=n.getDerivedStateFromProps,g=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function";g||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==r||d!==p)&&Ed(t,s,r,p),bn=!1;var x=t.memoizedState;s.state=x,ga(t,r,s,o),d=t.memoizedState,c!==r||x!==d||gt.current||bn?(typeof h=="function"&&(Vs(t,n,h,r),d=t.memoizedState),(c=bn||_d(t,n,c,r,x,d,p))?(g||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=d),s.props=r,s.state=d,s.context=p,r=c):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{s=t.stateNode,a0(e,t),c=t.memoizedProps,p=t.type===t.elementType?c:jt(t.type,c),s.props=p,g=t.pendingProps,x=s.context,d=n.contextType,typeof d=="object"&&d!==null?d=Ft(d):(d=mt(n)?or:rt.current,d=Hr(t,d));var S=n.getDerivedStateFromProps;(h=typeof S=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==g||x!==d)&&Ed(t,s,r,d),bn=!1,x=t.memoizedState,s.state=x,ga(t,r,s,o);var _=t.memoizedState;c!==g||x!==_||gt.current||bn?(typeof S=="function"&&(Vs(t,n,S,r),_=t.memoizedState),(p=bn||_d(t,n,p,r,x,_,d)||!1)?(h||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(r,_,d),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(r,_,d)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=_),s.props=r,s.state=_,s.context=d,r=p):(typeof s.componentDidUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&x===e.memoizedState||(t.flags|=1024),r=!1)}return Zs(e,t,n,r,i,o)}function Zs(e,t,n,r,o,i){O0(e,t);var s=(t.flags&128)!==0;if(!r&&!s)return o&&yd(t,n,!1),vn(e,t,i);r=t.stateNode,$m.current=t;var c=s&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&s?(t.child=Wr(t,e.child,null,i),t.child=Wr(t,null,c,i)):ot(e,t,c,i),t.memoizedState=r.state,o&&yd(t,n,!0),t.child}function A0(e){var t=e.stateNode;t.pendingContext?vd(e,t.pendingContext,t.pendingContext!==t.context):t.context&&vd(e,t.context,!1),Qc(e,t.containerInfo)}function Ld(e,t,n,r,o){return Ur(),Wc(o),t.flags|=256,ot(e,t,n,r),t.child}var Qs={dehydrated:null,treeContext:null,retryLane:0};function Xs(e){return{baseLanes:e,cachePool:null,transitions:null}}function L0(e,t,n){var r=t.pendingProps,o=Te.current,i=!1,s=(t.flags&128)!==0,c;if((c=s)||(c=e!==null&&e.memoizedState===null?!1:(o&2)!==0),c?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ke(Te,o&1),e===null)return Us(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(s=r.children,e=r.fallback,i?(r=t.mode,i=t.child,s={mode:"hidden",children:s},(r&1)===0&&i!==null?(i.childLanes=0,i.pendingProps=s):i=Da(s,r,0,null),e=nr(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=Xs(n),t.memoizedState=Qs,e):ou(t,s));if(o=e.memoizedState,o!==null&&(c=o.dehydrated,c!==null))return wm(e,t,s,r,c,o,n);if(i){i=r.fallback,s=t.mode,o=e.child,c=o.sibling;var d={mode:"hidden",children:r.children};return(s&1)===0&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=d,t.deletions=null):(r=Nn(o,d),r.subtreeFlags=o.subtreeFlags&14680064),c!==null?i=Nn(c,i):(i=nr(i,s,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,s=e.child.memoizedState,s=s===null?Xs(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~n,t.memoizedState=Qs,r}return i=e.child,e=i.sibling,r=Nn(i,{mode:"visible",children:r.children}),(t.mode&1)===0&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function ou(e,t){return t=Da({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function _i(e,t,n,r){return r!==null&&Wc(r),Wr(t,e.child,null,n),e=ou(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function wm(e,t,n,r,o,i,s){if(n)return t.flags&256?(t.flags&=-257,r=Ul(Error(B(422))),_i(e,t,s,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=Da({mode:"visible",children:r.children},o,0,null),i=nr(i,o,s,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,(t.mode&1)!==0&&Wr(t,e.child,null,s),t.child.memoizedState=Xs(s),t.memoizedState=Qs,i);if((t.mode&1)===0)return _i(e,t,s,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;return r=c,i=Error(B(419)),r=Ul(i,r,void 0),_i(e,t,s,r)}if(c=(s&e.childLanes)!==0,ht||c){if(r=Ke,r!==null){switch(s&-s){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=(o&(r.suspendedLanes|s))!==0?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,mn(e,o),Kt(r,e,o,-1))}return uu(),r=Ul(Error(B(421))),_i(e,t,s,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Lm.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,kt=On(o.nextSibling),bt=t,Ee=!0,Ut=null,e!==null&&(Ot[At++]=cn,Ot[At++]=un,Ot[At++]=ir,cn=e.id,un=e.overflow,ir=t),t=ou(t,r.children),t.flags|=4096,t)}function Rd(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ws(e.return,t,n)}function Wl(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function R0(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(ot(e,t,r.children,n),r=Te.current,(r&2)!==0)r=r&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Rd(e,n,t);else if(e.tag===19)Rd(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ke(Te,r),(t.mode&1)===0)t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&ma(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),Wl(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&ma(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}Wl(t,!0,n,null,i);break;case"together":Wl(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Zi(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function vn(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),lr|=t.lanes,(n&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(B(153));if(t.child!==null){for(e=t.child,n=Nn(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Nn(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function km(e,t,n){switch(t.tag){case 3:A0(t),Ur();break;case 5:l0(t);break;case 1:mt(t.type)&&ua(t);break;case 4:Qc(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;ke(fa,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ke(Te,Te.current&1),t.flags|=128,null):(n&t.child.childLanes)!==0?L0(e,t,n):(ke(Te,Te.current&1),e=vn(e,t,n),e!==null?e.sibling:null);ke(Te,Te.current&1);break;case 19:if(r=(n&t.childLanes)!==0,(e.flags&128)!==0){if(r)return R0(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ke(Te,Te.current),r)break;return null;case 22:case 23:return t.lanes=0,P0(e,t,n)}return vn(e,t,n)}var N0,Js,F0,I0;N0=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Js=function(){};F0=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Jn(tn.current);var i=null;switch(n){case"input":o=$s(e,o),r=$s(e,r),i=[];break;case"select":o=Oe({},o,{value:void 0}),r=Oe({},r,{value:void 0}),i=[];break;case"textarea":o=bs(e,o),r=bs(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=sa)}Cs(n,r);var s;n=null;for(p in o)if(!r.hasOwnProperty(p)&&o.hasOwnProperty(p)&&o[p]!=null)if(p==="style"){var c=o[p];for(s in c)c.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else p!=="dangerouslySetInnerHTML"&&p!=="children"&&p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&p!=="autoFocus"&&(Fo.hasOwnProperty(p)?i||(i=[]):(i=i||[]).push(p,null));for(p in r){var d=r[p];if(c=o!=null?o[p]:void 0,r.hasOwnProperty(p)&&d!==c&&(d!=null||c!=null))if(p==="style")if(c){for(s in c)!c.hasOwnProperty(s)||d&&d.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in d)d.hasOwnProperty(s)&&c[s]!==d[s]&&(n||(n={}),n[s]=d[s])}else n||(i||(i=[]),i.push(p,n)),n=d;else p==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,c=c?c.__html:void 0,d!=null&&c!==d&&(i=i||[]).push(p,d)):p==="children"?typeof d!="string"&&typeof d!="number"||(i=i||[]).push(p,""+d):p!=="suppressContentEditableWarning"&&p!=="suppressHydrationWarning"&&(Fo.hasOwnProperty(p)?(d!=null&&p==="onScroll"&&Se("scroll",e),i||c===d||(i=[])):(i=i||[]).push(p,d))}n&&(i=i||[]).push("style",n);var p=i;(t.updateQueue=p)&&(t.flags|=4)}};I0=function(e,t,n,r){n!==r&&(t.flags|=4)};function go(e,t){if(!Ee)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function tt(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bm(e,t,n){var r=t.pendingProps;switch(Uc(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tt(t),null;case 1:return mt(t.type)&&ca(),tt(t),null;case 3:return r=t.stateNode,Vr(),_e(gt),_e(rt),Jc(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Si(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,Ut!==null&&(ac(Ut),Ut=null))),Js(e,t),tt(t),null;case 5:Xc(t);var o=Jn(Zo.current);if(n=t.type,e!==null&&t.stateNode!=null)F0(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(B(166));return tt(t),null}if(e=Jn(tn.current),Si(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[qt]=t,r[Yo]=i,e=(t.mode&1)!==0,n){case"dialog":Se("cancel",r),Se("close",r);break;case"iframe":case"object":case"embed":Se("load",r);break;case"video":case"audio":for(o=0;o<Co.length;o++)Se(Co[o],r);break;case"source":Se("error",r);break;case"img":case"image":case"link":Se("error",r),Se("load",r);break;case"details":Se("toggle",r);break;case"input":Wu(r,i),Se("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Se("invalid",r);break;case"textarea":Ku(r,i),Se("invalid",r)}Cs(n,i),o=null;for(var s in i)if(i.hasOwnProperty(s)){var c=i[s];s==="children"?typeof c=="string"?r.textContent!==c&&(i.suppressHydrationWarning!==!0&&bi(r.textContent,c,e),o=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(i.suppressHydrationWarning!==!0&&bi(r.textContent,c,e),o=["children",""+c]):Fo.hasOwnProperty(s)&&c!=null&&s==="onScroll"&&Se("scroll",r)}switch(n){case"input":gi(r),Vu(r,i,!0);break;case"textarea":gi(r),Yu(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=sa)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{s=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=pf(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=s.createElement(n,{is:r.is}):(e=s.createElement(n),n==="select"&&(s=e,r.multiple?s.multiple=!0:r.size&&(s.size=r.size))):e=s.createElementNS(e,n),e[qt]=t,e[Yo]=r,N0(e,t,!1,!1),t.stateNode=e;e:{switch(s=_s(n,r),n){case"dialog":Se("cancel",e),Se("close",e),o=r;break;case"iframe":case"object":case"embed":Se("load",e),o=r;break;case"video":case"audio":for(o=0;o<Co.length;o++)Se(Co[o],e);o=r;break;case"source":Se("error",e),o=r;break;case"img":case"image":case"link":Se("error",e),Se("load",e),o=r;break;case"details":Se("toggle",e),o=r;break;case"input":Wu(e,r),o=$s(e,r),Se("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=Oe({},r,{value:void 0}),Se("invalid",e);break;case"textarea":Ku(e,r),o=bs(e,r),Se("invalid",e);break;default:o=r}Cs(n,o),c=o;for(i in c)if(c.hasOwnProperty(i)){var d=c[i];i==="style"?gf(e,d):i==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&ff(e,d)):i==="children"?typeof d=="string"?(n!=="textarea"||d!=="")&&Io(e,d):typeof d=="number"&&Io(e,""+d):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Fo.hasOwnProperty(i)?d!=null&&i==="onScroll"&&Se("scroll",e):d!=null&&zc(e,i,d,s))}switch(n){case"input":gi(e),Vu(e,r,!1);break;case"textarea":gi(e),Yu(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Dn(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?Lr(e,!!r.multiple,i,!1):r.defaultValue!=null&&Lr(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=sa)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return tt(t),null;case 6:if(e&&t.stateNode!=null)I0(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(B(166));if(n=Jn(Zo.current),Jn(tn.current),Si(t)){if(r=t.stateNode,n=t.memoizedProps,r[qt]=t,(i=r.nodeValue!==n)&&(e=bt,e!==null))switch(e.tag){case 3:bi(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&bi(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[qt]=t,t.stateNode=r}return tt(t),null;case 13:if(_e(Te),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(Ee&&kt!==null&&(t.mode&1)!==0&&(t.flags&128)===0)n0(),Ur(),t.flags|=98560,i=!1;else if(i=Si(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(B(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(B(317));i[qt]=t}else Ur(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;tt(t),i=!1}else Ut!==null&&(ac(Ut),Ut=null),i=!0;if(!i)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(Te.current&1)!==0?He===0&&(He=3):uu())),t.updateQueue!==null&&(t.flags|=4),tt(t),null);case 4:return Vr(),Js(e,t),e===null&&Vo(t.stateNode.containerInfo),tt(t),null;case 10:return Yc(t.type._context),tt(t),null;case 17:return mt(t.type)&&ca(),tt(t),null;case 19:if(_e(Te),i=t.memoizedState,i===null)return tt(t),null;if(r=(t.flags&128)!==0,s=i.rendering,s===null)if(r)go(i,!1);else{if(He!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(s=ma(e),s!==null){for(t.flags|=128,go(i,!1),r=s.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ke(Te,Te.current&1|2),t.child}e=e.sibling}i.tail!==null&&Le()>Yr&&(t.flags|=128,r=!0,go(i,!1),t.lanes=4194304)}else{if(!r)if(e=ma(s),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),go(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!Ee)return tt(t),null}else 2*Le()-i.renderingStartTime>Yr&&n!==1073741824&&(t.flags|=128,r=!0,go(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(n=i.last,n!==null?n.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=Le(),t.sibling=null,n=Te.current,ke(Te,r?n&1|2:n&1),t):(tt(t),null);case 22:case 23:return cu(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&(t.mode&1)!==0?(xt&1073741824)!==0&&(tt(t),t.subtreeFlags&6&&(t.flags|=8192)):tt(t),null;case 24:return null;case 25:return null}throw Error(B(156,t.tag))}function Sm(e,t){switch(Uc(t),t.tag){case 1:return mt(t.type)&&ca(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Vr(),_e(gt),_e(rt),Jc(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return Xc(t),null;case 13:if(_e(Te),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(B(340));Ur()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return _e(Te),null;case 4:return Vr(),null;case 10:return Yc(t.type._context),null;case 22:case 23:return cu(),null;case 24:return null;default:return null}}var Ei=!1,nt=!1,Cm=typeof WeakSet=="function"?WeakSet:Set,Q=null;function Mr(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Ae(e,t,r)}else n.current=null}function qs(e,t,n){try{n()}catch(r){Ae(e,t,r)}}var Nd=!1;function _m(e,t){if(Ns=ia,e=Uf(),jc(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var s=0,c=-1,d=-1,p=0,h=0,g=e,x=null;t:for(;;){for(var S;g!==n||o!==0&&g.nodeType!==3||(c=s+o),g!==i||r!==0&&g.nodeType!==3||(d=s+r),g.nodeType===3&&(s+=g.nodeValue.length),(S=g.firstChild)!==null;)x=g,g=S;for(;;){if(g===e)break t;if(x===n&&++p===o&&(c=s),x===i&&++h===r&&(d=s),(S=g.nextSibling)!==null)break;g=x,x=g.parentNode}g=S}n=c===-1||d===-1?null:{start:c,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(Fs={focusedElem:e,selectionRange:n},ia=!1,Q=t;Q!==null;)if(t=Q,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,Q=e;else for(;Q!==null;){t=Q;try{var _=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var E=_.memoizedProps,R=_.memoizedState,m=t.stateNode,f=m.getSnapshotBeforeUpdate(t.elementType===t.type?E:jt(t.type,E),R);m.__reactInternalSnapshotBeforeUpdate=f}break;case 3:var y=t.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(B(163))}}catch(w){Ae(t,t.return,w)}if(e=t.sibling,e!==null){e.return=t.return,Q=e;break}Q=t.return}return _=Nd,Nd=!1,_}function Oo(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&qs(t,n,i)}o=o.next}while(o!==r)}}function Fa(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function ec(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function D0(e){var t=e.alternate;t!==null&&(e.alternate=null,D0(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[qt],delete t[Yo],delete t[Bs],delete t[sm],delete t[cm])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function B0(e){return e.tag===5||e.tag===3||e.tag===4}function Fd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||B0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function tc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=sa));else if(r!==4&&(e=e.child,e!==null))for(tc(e,t,n),e=e.sibling;e!==null;)tc(e,t,n),e=e.sibling}function nc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(nc(e,t,n),e=e.sibling;e!==null;)nc(e,t,n),e=e.sibling}var Qe=null,Ht=!1;function $n(e,t,n){for(n=n.child;n!==null;)j0(e,t,n),n=n.sibling}function j0(e,t,n){if(en&&typeof en.onCommitFiberUnmount=="function")try{en.onCommitFiberUnmount(Ma,n)}catch{}switch(n.tag){case 5:nt||Mr(n,t);case 6:var r=Qe,o=Ht;Qe=null,$n(e,t,n),Qe=r,Ht=o,Qe!==null&&(Ht?(e=Qe,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):Qe.removeChild(n.stateNode));break;case 18:Qe!==null&&(Ht?(e=Qe,n=n.stateNode,e.nodeType===8?Fl(e.parentNode,n):e.nodeType===1&&Fl(e,n),Ho(e)):Fl(Qe,n.stateNode));break;case 4:r=Qe,o=Ht,Qe=n.stateNode.containerInfo,Ht=!0,$n(e,t,n),Qe=r,Ht=o;break;case 0:case 11:case 14:case 15:if(!nt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,s=i.destroy;i=i.tag,s!==void 0&&((i&2)!==0||(i&4)!==0)&&qs(n,t,s),o=o.next}while(o!==r)}$n(e,t,n);break;case 1:if(!nt&&(Mr(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(c){Ae(n,t,c)}$n(e,t,n);break;case 21:$n(e,t,n);break;case 22:n.mode&1?(nt=(r=nt)||n.memoizedState!==null,$n(e,t,n),nt=r):$n(e,t,n);break;default:$n(e,t,n)}}function Id(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new Cm),t.forEach(function(r){var o=Rm.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Bt(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,s=t,c=s;e:for(;c!==null;){switch(c.tag){case 5:Qe=c.stateNode,Ht=!1;break e;case 3:Qe=c.stateNode.containerInfo,Ht=!0;break e;case 4:Qe=c.stateNode.containerInfo,Ht=!0;break e}c=c.return}if(Qe===null)throw Error(B(160));j0(i,s,o),Qe=null,Ht=!1;var d=o.alternate;d!==null&&(d.return=null),o.return=null}catch(p){Ae(o,t,p)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)H0(t,e),t=t.sibling}function H0(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Bt(t,e),Zt(e),r&4){try{Oo(3,e,e.return),Fa(3,e)}catch(E){Ae(e,e.return,E)}try{Oo(5,e,e.return)}catch(E){Ae(e,e.return,E)}}break;case 1:Bt(t,e),Zt(e),r&512&&n!==null&&Mr(n,n.return);break;case 5:if(Bt(t,e),Zt(e),r&512&&n!==null&&Mr(n,n.return),e.flags&32){var o=e.stateNode;try{Io(o,"")}catch(E){Ae(e,e.return,E)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,s=n!==null?n.memoizedProps:i,c=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{c==="input"&&i.type==="radio"&&i.name!=null&&uf(o,i),_s(c,s);var p=_s(c,i);for(s=0;s<d.length;s+=2){var h=d[s],g=d[s+1];h==="style"?gf(o,g):h==="dangerouslySetInnerHTML"?ff(o,g):h==="children"?Io(o,g):zc(o,h,g,p)}switch(c){case"input":ws(o,i);break;case"textarea":df(o,i);break;case"select":var x=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var S=i.value;S!=null?Lr(o,!!i.multiple,S,!1):x!==!!i.multiple&&(i.defaultValue!=null?Lr(o,!!i.multiple,i.defaultValue,!0):Lr(o,!!i.multiple,i.multiple?[]:"",!1))}o[Yo]=i}catch(E){Ae(e,e.return,E)}}break;case 6:if(Bt(t,e),Zt(e),r&4){if(e.stateNode===null)throw Error(B(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(E){Ae(e,e.return,E)}}break;case 3:if(Bt(t,e),Zt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Ho(t.containerInfo)}catch(E){Ae(e,e.return,E)}break;case 4:Bt(t,e),Zt(e);break;case 13:Bt(t,e),Zt(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(lu=Le())),r&4&&Id(e);break;case 22:if(h=n!==null&&n.memoizedState!==null,e.mode&1?(nt=(p=nt)||h,Bt(t,e),nt=p):Bt(t,e),Zt(e),r&8192){if(p=e.memoizedState!==null,(e.stateNode.isHidden=p)&&!h&&(e.mode&1)!==0)for(Q=e,h=e.child;h!==null;){for(g=Q=h;Q!==null;){switch(x=Q,S=x.child,x.tag){case 0:case 11:case 14:case 15:Oo(4,x,x.return);break;case 1:Mr(x,x.return);var _=x.stateNode;if(typeof _.componentWillUnmount=="function"){r=x,n=x.return;try{t=r,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch(E){Ae(r,n,E)}}break;case 5:Mr(x,x.return);break;case 22:if(x.memoizedState!==null){Bd(g);continue}}S!==null?(S.return=x,Q=S):Bd(g)}h=h.sibling}e:for(h=null,g=e;;){if(g.tag===5){if(h===null){h=g;try{o=g.stateNode,p?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(c=g.stateNode,d=g.memoizedProps.style,s=d!=null&&d.hasOwnProperty("display")?d.display:null,c.style.display=hf("display",s))}catch(E){Ae(e,e.return,E)}}}else if(g.tag===6){if(h===null)try{g.stateNode.nodeValue=p?"":g.memoizedProps}catch(E){Ae(e,e.return,E)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===e)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===e)break e;for(;g.sibling===null;){if(g.return===null||g.return===e)break e;h===g&&(h=null),g=g.return}h===g&&(h=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:Bt(t,e),Zt(e),r&4&&Id(e);break;case 21:break;default:Bt(t,e),Zt(e)}}function Zt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(B0(n)){var r=n;break e}n=n.return}throw Error(B(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(Io(o,""),r.flags&=-33);var i=Fd(e);nc(e,i,o);break;case 3:case 4:var s=r.stateNode.containerInfo,c=Fd(e);tc(e,c,s);break;default:throw Error(B(161))}}catch(d){Ae(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Em(e,t,n){Q=e,U0(e)}function U0(e,t,n){for(var r=(e.mode&1)!==0;Q!==null;){var o=Q,i=o.child;if(o.tag===22&&r){var s=o.memoizedState!==null||Ei;if(!s){var c=o.alternate,d=c!==null&&c.memoizedState!==null||nt;c=Ei;var p=nt;if(Ei=s,(nt=d)&&!p)for(Q=o;Q!==null;)s=Q,d=s.child,s.tag===22&&s.memoizedState!==null?jd(o):d!==null?(d.return=s,Q=d):jd(o);for(;i!==null;)Q=i,U0(i),i=i.sibling;Q=o,Ei=c,nt=p}Dd(e)}else(o.subtreeFlags&8772)!==0&&i!==null?(i.return=o,Q=i):Dd(e)}}function Dd(e){for(;Q!==null;){var t=Q;if((t.flags&8772)!==0){var n=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:nt||Fa(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!nt)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:jt(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&bd(t,i,r);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}bd(t,s,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var d=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&n.focus();break;case"img":d.src&&(n.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var p=t.alternate;if(p!==null){var h=p.memoizedState;if(h!==null){var g=h.dehydrated;g!==null&&Ho(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(B(163))}nt||t.flags&512&&ec(t)}catch(x){Ae(t,t.return,x)}}if(t===e){Q=null;break}if(n=t.sibling,n!==null){n.return=t.return,Q=n;break}Q=t.return}}function Bd(e){for(;Q!==null;){var t=Q;if(t===e){Q=null;break}var n=t.sibling;if(n!==null){n.return=t.return,Q=n;break}Q=t.return}}function jd(e){for(;Q!==null;){var t=Q;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Fa(4,t)}catch(d){Ae(t,n,d)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(d){Ae(t,o,d)}}var i=t.return;try{ec(t)}catch(d){Ae(t,i,d)}break;case 5:var s=t.return;try{ec(t)}catch(d){Ae(t,s,d)}}}catch(d){Ae(t,t.return,d)}if(t===e){Q=null;break}var c=t.sibling;if(c!==null){c.return=t.return,Q=c;break}Q=t.return}}var zm=Math.ceil,xa=yn.ReactCurrentDispatcher,iu=yn.ReactCurrentOwner,Nt=yn.ReactCurrentBatchConfig,me=0,Ke=null,Fe=null,Xe=0,xt=0,Tr=Hn(0),He=0,qo=null,lr=0,Ia=0,au=0,Ao=null,ft=null,lu=0,Yr=1/0,ln=null,$a=!1,rc=null,Ln=null,zi=!1,zn=null,wa=0,Lo=0,oc=null,Qi=-1,Xi=0;function at(){return(me&6)!==0?Le():Qi!==-1?Qi:Qi=Le()}function Rn(e){return(e.mode&1)===0?1:(me&2)!==0&&Xe!==0?Xe&-Xe:dm.transition!==null?(Xi===0&&(Xi=Ef()),Xi):(e=xe,e!==0||(e=window.event,e=e===void 0?16:Lf(e.type)),e)}function Kt(e,t,n,r){if(50<Lo)throw Lo=0,oc=null,Error(B(185));si(e,n,r),((me&2)===0||e!==Ke)&&(e===Ke&&((me&2)===0&&(Ia|=n),He===4&&Cn(e,Xe)),vt(e,r),n===1&&me===0&&(t.mode&1)===0&&(Yr=Le()+500,La&&Un()))}function vt(e,t){var n=e.callbackNode;dg(e,t);var r=oa(e,e===Ke?Xe:0);if(r===0)n!==null&&Qu(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Qu(n),t===1)e.tag===0?um(Hd.bind(null,e)):qf(Hd.bind(null,e)),am(function(){(me&6)===0&&Un()}),n=null;else{switch(zf(r)){case 1:n=Ac;break;case 4:n=Cf;break;case 16:n=ra;break;case 536870912:n=_f;break;default:n=ra}n=X0(n,W0.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function W0(e,t){if(Qi=-1,Xi=0,(me&6)!==0)throw Error(B(327));var n=e.callbackNode;if(Dr()&&e.callbackNode!==n)return null;var r=oa(e,e===Ke?Xe:0);if(r===0)return null;if((r&30)!==0||(r&e.expiredLanes)!==0||t)t=ka(e,r);else{t=r;var o=me;me|=2;var i=K0();(Ke!==e||Xe!==t)&&(ln=null,Yr=Le()+500,tr(e,t));do try{Pm();break}catch(c){V0(e,c)}while(1);Kc(),xa.current=i,me=o,Fe!==null?t=0:(Ke=null,Xe=0,t=He)}if(t!==0){if(t===2&&(o=Ps(e),o!==0&&(r=o,t=ic(e,o))),t===1)throw n=qo,tr(e,0),Cn(e,r),vt(e,Le()),n;if(t===6)Cn(e,r);else{if(o=e.current.alternate,(r&30)===0&&!Mm(o)&&(t=ka(e,r),t===2&&(i=Ps(e),i!==0&&(r=i,t=ic(e,i))),t===1))throw n=qo,tr(e,0),Cn(e,r),vt(e,Le()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(B(345));case 2:Zn(e,ft,ln);break;case 3:if(Cn(e,r),(r&130023424)===r&&(t=lu+500-Le(),10<t)){if(oa(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){at(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Ds(Zn.bind(null,e,ft,ln),t);break}Zn(e,ft,ln);break;case 4:if(Cn(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var s=31-Vt(r);i=1<<s,s=t[s],s>o&&(o=s),r&=~i}if(r=o,r=Le()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*zm(r/1960))-r,10<r){e.timeoutHandle=Ds(Zn.bind(null,e,ft,ln),r);break}Zn(e,ft,ln);break;case 5:Zn(e,ft,ln);break;default:throw Error(B(329))}}}return vt(e,Le()),e.callbackNode===n?W0.bind(null,e):null}function ic(e,t){var n=Ao;return e.current.memoizedState.isDehydrated&&(tr(e,t).flags|=256),e=ka(e,t),e!==2&&(t=ft,ft=n,t!==null&&ac(t)),e}function ac(e){ft===null?ft=e:ft.push.apply(ft,e)}function Mm(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!Yt(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Cn(e,t){for(t&=~au,t&=~Ia,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-Vt(t),r=1<<n;e[n]=-1,t&=~r}}function Hd(e){if((me&6)!==0)throw Error(B(327));Dr();var t=oa(e,0);if((t&1)===0)return vt(e,Le()),null;var n=ka(e,t);if(e.tag!==0&&n===2){var r=Ps(e);r!==0&&(t=r,n=ic(e,r))}if(n===1)throw n=qo,tr(e,0),Cn(e,t),vt(e,Le()),n;if(n===6)throw Error(B(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Zn(e,ft,ln),vt(e,Le()),null}function su(e,t){var n=me;me|=1;try{return e(t)}finally{me=n,me===0&&(Yr=Le()+500,La&&Un())}}function sr(e){zn!==null&&zn.tag===0&&(me&6)===0&&Dr();var t=me;me|=1;var n=Nt.transition,r=xe;try{if(Nt.transition=null,xe=1,e)return e()}finally{xe=r,Nt.transition=n,me=t,(me&6)===0&&Un()}}function cu(){xt=Tr.current,_e(Tr)}function tr(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,im(n)),Fe!==null)for(n=Fe.return;n!==null;){var r=n;switch(Uc(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&ca();break;case 3:Vr(),_e(gt),_e(rt),Jc();break;case 5:Xc(r);break;case 4:Vr();break;case 13:_e(Te);break;case 19:_e(Te);break;case 10:Yc(r.type._context);break;case 22:case 23:cu()}n=n.return}if(Ke=e,Fe=e=Nn(e.current,null),Xe=xt=t,He=0,qo=null,au=Ia=lr=0,ft=Ao=null,Xn!==null){for(t=0;t<Xn.length;t++)if(n=Xn[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var s=i.next;i.next=o,r.next=s}n.pending=r}Xn=null}return e}function V0(e,t){do{var n=Fe;try{if(Kc(),Yi.current=ya,va){for(var r=Pe.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}va=!1}if(ar=0,We=je=Pe=null,Po=!1,Qo=0,iu.current=null,n===null||n.return===null){He=1,qo=t,Fe=null;break}e:{var i=e,s=n.return,c=n,d=t;if(t=Xe,c.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var p=d,h=c,g=h.tag;if((h.mode&1)===0&&(g===0||g===11||g===15)){var x=h.alternate;x?(h.updateQueue=x.updateQueue,h.memoizedState=x.memoizedState,h.lanes=x.lanes):(h.updateQueue=null,h.memoizedState=null)}var S=Md(s);if(S!==null){S.flags&=-257,Td(S,s,c,i,t),S.mode&1&&zd(i,p,t),t=S,d=p;var _=t.updateQueue;if(_===null){var E=new Set;E.add(d),t.updateQueue=E}else _.add(d);break e}else{if((t&1)===0){zd(i,p,t),uu();break e}d=Error(B(426))}}else if(Ee&&c.mode&1){var R=Md(s);if(R!==null){(R.flags&65536)===0&&(R.flags|=256),Td(R,s,c,i,t),Wc(Kr(d,c));break e}}i=d=Kr(d,c),He!==4&&(He=2),Ao===null?Ao=[i]:Ao.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var m=z0(i,d,t);kd(i,m);break e;case 1:c=d;var f=i.type,y=i.stateNode;if((i.flags&128)===0&&(typeof f.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Ln===null||!Ln.has(y)))){i.flags|=65536,t&=-t,i.lanes|=t;var w=M0(i,c,t);kd(i,w);break e}}i=i.return}while(i!==null)}G0(n)}catch(k){t=k,Fe===n&&n!==null&&(Fe=n=n.return);continue}break}while(1)}function K0(){var e=xa.current;return xa.current=ya,e===null?ya:e}function uu(){(He===0||He===3||He===2)&&(He=4),Ke===null||(lr&268435455)===0&&(Ia&268435455)===0||Cn(Ke,Xe)}function ka(e,t){var n=me;me|=2;var r=K0();(Ke!==e||Xe!==t)&&(ln=null,tr(e,t));do try{Tm();break}catch(o){V0(e,o)}while(1);if(Kc(),me=n,xa.current=r,Fe!==null)throw Error(B(261));return Ke=null,Xe=0,He}function Tm(){for(;Fe!==null;)Y0(Fe)}function Pm(){for(;Fe!==null&&!ng();)Y0(Fe)}function Y0(e){var t=Q0(e.alternate,e,xt);e.memoizedProps=e.pendingProps,t===null?G0(e):Fe=t,iu.current=null}function G0(e){var t=e;do{var n=t.alternate;if(e=t.return,(t.flags&32768)===0){if(n=bm(n,t,xt),n!==null){Fe=n;return}}else{if(n=Sm(n,t),n!==null){n.flags&=32767,Fe=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{He=6,Fe=null;return}}if(t=t.sibling,t!==null){Fe=t;return}Fe=t=e}while(t!==null);He===0&&(He=5)}function Zn(e,t,n){var r=xe,o=Nt.transition;try{Nt.transition=null,xe=1,Om(e,t,n,r)}finally{Nt.transition=o,xe=r}return null}function Om(e,t,n,r){do Dr();while(zn!==null);if((me&6)!==0)throw Error(B(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(B(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(pg(e,i),e===Ke&&(Fe=Ke=null,Xe=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||zi||(zi=!0,X0(ra,function(){return Dr(),null})),i=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||i){i=Nt.transition,Nt.transition=null;var s=xe;xe=1;var c=me;me|=4,iu.current=null,_m(e,n),H0(n,e),Jg(Fs),ia=!!Ns,Fs=Ns=null,e.current=n,Em(n),rg(),me=c,xe=s,Nt.transition=i}else e.current=n;if(zi&&(zi=!1,zn=e,wa=o),i=e.pendingLanes,i===0&&(Ln=null),ag(n.stateNode),vt(e,Le()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if($a)throw $a=!1,e=rc,rc=null,e;return(wa&1)!==0&&e.tag!==0&&Dr(),i=e.pendingLanes,(i&1)!==0?e===oc?Lo++:(Lo=0,oc=e):Lo=0,Un(),null}function Dr(){if(zn!==null){var e=zf(wa),t=Nt.transition,n=xe;try{if(Nt.transition=null,xe=16>e?16:e,zn===null)var r=!1;else{if(e=zn,zn=null,wa=0,(me&6)!==0)throw Error(B(331));var o=me;for(me|=4,Q=e.current;Q!==null;){var i=Q,s=i.child;if((Q.flags&16)!==0){var c=i.deletions;if(c!==null){for(var d=0;d<c.length;d++){var p=c[d];for(Q=p;Q!==null;){var h=Q;switch(h.tag){case 0:case 11:case 15:Oo(8,h,i)}var g=h.child;if(g!==null)g.return=h,Q=g;else for(;Q!==null;){h=Q;var x=h.sibling,S=h.return;if(D0(h),h===p){Q=null;break}if(x!==null){x.return=S,Q=x;break}Q=S}}}var _=i.alternate;if(_!==null){var E=_.child;if(E!==null){_.child=null;do{var R=E.sibling;E.sibling=null,E=R}while(E!==null)}}Q=i}}if((i.subtreeFlags&2064)!==0&&s!==null)s.return=i,Q=s;else e:for(;Q!==null;){if(i=Q,(i.flags&2048)!==0)switch(i.tag){case 0:case 11:case 15:Oo(9,i,i.return)}var m=i.sibling;if(m!==null){m.return=i.return,Q=m;break e}Q=i.return}}var f=e.current;for(Q=f;Q!==null;){s=Q;var y=s.child;if((s.subtreeFlags&2064)!==0&&y!==null)y.return=s,Q=y;else e:for(s=f;Q!==null;){if(c=Q,(c.flags&2048)!==0)try{switch(c.tag){case 0:case 11:case 15:Fa(9,c)}}catch(k){Ae(c,c.return,k)}if(c===s){Q=null;break e}var w=c.sibling;if(w!==null){w.return=c.return,Q=w;break e}Q=c.return}}if(me=o,Un(),en&&typeof en.onPostCommitFiberRoot=="function")try{en.onPostCommitFiberRoot(Ma,e)}catch{}r=!0}return r}finally{xe=n,Nt.transition=t}}return!1}function Ud(e,t,n){t=Kr(n,t),t=z0(e,t,1),e=An(e,t,1),t=at(),e!==null&&(si(e,1,t),vt(e,t))}function Ae(e,t,n){if(e.tag===3)Ud(e,e,n);else for(;t!==null;){if(t.tag===3){Ud(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ln===null||!Ln.has(r))){e=Kr(n,e),e=M0(t,e,1),t=An(t,e,1),e=at(),t!==null&&(si(t,1,e),vt(t,e));break}}t=t.return}}function Am(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=at(),e.pingedLanes|=e.suspendedLanes&n,Ke===e&&(Xe&n)===n&&(He===4||He===3&&(Xe&130023424)===Xe&&500>Le()-lu?tr(e,0):au|=n),vt(e,t)}function Z0(e,t){t===0&&((e.mode&1)===0?t=1:(t=yi,yi<<=1,(yi&130023424)===0&&(yi=4194304)));var n=at();e=mn(e,t),e!==null&&(si(e,t,n),vt(e,n))}function Lm(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Z0(e,n)}function Rm(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(B(314))}r!==null&&r.delete(t),Z0(e,n)}var Q0;Q0=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||gt.current)ht=!0;else{if((e.lanes&n)===0&&(t.flags&128)===0)return ht=!1,km(e,t,n);ht=(e.flags&131072)!==0}else ht=!1,Ee&&(t.flags&1048576)!==0&&e0(t,pa,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;Zi(e,t),e=t.pendingProps;var o=Hr(t,rt.current);Ir(t,n),o=eu(null,t,r,e,o,n);var i=tu();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,mt(r)?(i=!0,ua(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Zc(t),o.updater=Na,t.stateNode=o,o._reactInternals=t,Ks(t,r,e,n),t=Zs(null,t,r,!0,i,n)):(t.tag=0,Ee&&i&&Hc(t),ot(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(Zi(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Fm(r),e=jt(r,e),o){case 0:t=Gs(null,t,r,e,n);break e;case 1:t=Ad(null,t,r,e,n);break e;case 11:t=Pd(null,t,r,e,n);break e;case 14:t=Od(null,t,r,jt(r.type,e),n);break e}throw Error(B(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:jt(r,o),Gs(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:jt(r,o),Ad(e,t,r,o,n);case 3:e:{if(A0(t),e===null)throw Error(B(387));r=t.pendingProps,i=t.memoizedState,o=i.element,a0(e,t),ga(t,r,null,n);var s=t.memoizedState;if(r=s.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=Kr(Error(B(423)),t),t=Ld(e,t,r,n,o);break e}else if(r!==o){o=Kr(Error(B(424)),t),t=Ld(e,t,r,n,o);break e}else for(kt=On(t.stateNode.containerInfo.firstChild),bt=t,Ee=!0,Ut=null,n=o0(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ur(),r===o){t=vn(e,t,n);break e}ot(e,t,r,n)}t=t.child}return t;case 5:return l0(t),e===null&&Us(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,s=o.children,Is(r,o)?s=null:i!==null&&Is(r,i)&&(t.flags|=32),O0(e,t),ot(e,t,s,n),t.child;case 6:return e===null&&Us(t),null;case 13:return L0(e,t,n);case 4:return Qc(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Wr(t,null,r,n):ot(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:jt(r,o),Pd(e,t,r,o,n);case 7:return ot(e,t,t.pendingProps,n),t.child;case 8:return ot(e,t,t.pendingProps.children,n),t.child;case 12:return ot(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,s=o.value,ke(fa,r._currentValue),r._currentValue=s,i!==null)if(Yt(i.value,s)){if(i.children===o.children&&!gt.current){t=vn(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var c=i.dependencies;if(c!==null){s=i.child;for(var d=c.firstContext;d!==null;){if(d.context===r){if(i.tag===1){d=dn(-1,n&-n),d.tag=2;var p=i.updateQueue;if(p!==null){p=p.shared;var h=p.pending;h===null?d.next=d:(d.next=h.next,h.next=d),p.pending=d}}i.lanes|=n,d=i.alternate,d!==null&&(d.lanes|=n),Ws(i.return,n,t),c.lanes|=n;break}d=d.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(B(341));s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Ws(s,n,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}ot(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,Ir(t,n),o=Ft(o),r=r(o),t.flags|=1,ot(e,t,r,n),t.child;case 14:return r=t.type,o=jt(r,t.pendingProps),o=jt(r.type,o),Od(e,t,r,o,n);case 15:return T0(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:jt(r,o),Zi(e,t),t.tag=1,mt(r)?(e=!0,ua(t)):e=!1,Ir(t,n),E0(t,r,o),Ks(t,r,o,n),Zs(null,t,r,!0,e,n);case 19:return R0(e,t,n);case 22:return P0(e,t,n)}throw Error(B(156,t.tag))};function X0(e,t){return Sf(e,t)}function Nm(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Lt(e,t,n,r){return new Nm(e,t,n,r)}function du(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Fm(e){if(typeof e=="function")return du(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Tc)return 11;if(e===Pc)return 14}return 2}function Nn(e,t){var n=e.alternate;return n===null?(n=Lt(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Ji(e,t,n,r,o,i){var s=2;if(r=e,typeof e=="function")du(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case $r:return nr(n.children,o,i,t);case Mc:s=8,o|=8;break;case ms:return e=Lt(12,n,t,o|2),e.elementType=ms,e.lanes=i,e;case vs:return e=Lt(13,n,t,o),e.elementType=vs,e.lanes=i,e;case ys:return e=Lt(19,n,t,o),e.elementType=ys,e.lanes=i,e;case lf:return Da(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case of:s=10;break e;case af:s=9;break e;case Tc:s=11;break e;case Pc:s=14;break e;case kn:s=16,r=null;break e}throw Error(B(130,e==null?e:typeof e,""))}return t=Lt(s,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function nr(e,t,n,r){return e=Lt(7,e,r,t),e.lanes=n,e}function Da(e,t,n,r){return e=Lt(22,e,r,t),e.elementType=lf,e.lanes=n,e.stateNode={isHidden:!1},e}function Vl(e,t,n){return e=Lt(6,e,null,t),e.lanes=n,e}function Kl(e,t,n){return t=Lt(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Im(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=_l(0),this.expirationTimes=_l(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_l(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function pu(e,t,n,r,o,i,s,c,d){return e=new Im(e,t,n,c,d),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Lt(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zc(i),e}function Dm(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:xr,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function J0(e){if(!e)return Bn;e=e._reactInternals;e:{if(fr(e)!==e||e.tag!==1)throw Error(B(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(mt(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(B(171))}if(e.tag===1){var n=e.type;if(mt(n))return Jf(e,n,t)}return t}function q0(e,t,n,r,o,i,s,c,d){return e=pu(n,r,!0,e,o,i,s,c,d),e.context=J0(null),n=e.current,r=at(),o=Rn(n),i=dn(r,o),i.callback=t!=null?t:null,An(n,i,o),e.current.lanes=o,si(e,o,r),vt(e,r),e}function Ba(e,t,n,r){var o=t.current,i=at(),s=Rn(o);return n=J0(n),t.context===null?t.context=n:t.pendingContext=n,t=dn(i,s),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=An(o,t,s),e!==null&&(Kt(e,o,s,i),Ki(e,o,s)),s}function ba(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Wd(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function fu(e,t){Wd(e,t),(e=e.alternate)&&Wd(e,t)}function Bm(){return null}var eh=typeof reportError=="function"?reportError:function(e){console.error(e)};function hu(e){this._internalRoot=e}ja.prototype.render=hu.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(B(409));Ba(e,t,null,null)};ja.prototype.unmount=hu.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;sr(function(){Ba(null,e,null,null)}),t[gn]=null}};function ja(e){this._internalRoot=e}ja.prototype.unstable_scheduleHydration=function(e){if(e){var t=Pf();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Sn.length&&t!==0&&t<Sn[n].priority;n++);Sn.splice(n,0,e),n===0&&Af(e)}};function gu(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Ha(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Vd(){}function jm(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var p=ba(s);i.call(p)}}var s=q0(t,r,e,0,null,!1,!1,"",Vd);return e._reactRootContainer=s,e[gn]=s.current,Vo(e.nodeType===8?e.parentNode:e),sr(),s}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var c=r;r=function(){var p=ba(d);c.call(p)}}var d=pu(e,0,!1,null,null,!1,!1,"",Vd);return e._reactRootContainer=d,e[gn]=d.current,Vo(e.nodeType===8?e.parentNode:e),sr(function(){Ba(t,d,n,r)}),d}function Ua(e,t,n,r,o){var i=n._reactRootContainer;if(i){var s=i;if(typeof o=="function"){var c=o;o=function(){var d=ba(s);c.call(d)}}Ba(t,s,e,o)}else s=jm(n,t,e,o,r);return ba(s)}Mf=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=So(t.pendingLanes);n!==0&&(Lc(t,n|1),vt(t,Le()),(me&6)===0&&(Yr=Le()+500,Un()))}break;case 13:sr(function(){var r=mn(e,1);if(r!==null){var o=at();Kt(r,e,1,o)}}),fu(e,1)}};Rc=function(e){if(e.tag===13){var t=mn(e,134217728);if(t!==null){var n=at();Kt(t,e,134217728,n)}fu(e,134217728)}};Tf=function(e){if(e.tag===13){var t=Rn(e),n=mn(e,t);if(n!==null){var r=at();Kt(n,e,t,r)}fu(e,t)}};Pf=function(){return xe};Of=function(e,t){var n=xe;try{return xe=e,t()}finally{xe=n}};zs=function(e,t,n){switch(t){case"input":if(ws(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Aa(r);if(!o)throw Error(B(90));cf(r),ws(r,o)}}}break;case"textarea":df(e,n);break;case"select":t=n.value,t!=null&&Lr(e,!!n.multiple,t,!1)}};yf=su;xf=sr;var Hm={usingClientEntryPoint:!1,Events:[ui,Sr,Aa,mf,vf,su]},mo={findFiberByHostInstance:Qn,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Um={bundleType:mo.bundleType,version:mo.version,rendererPackageName:mo.rendererPackageName,rendererConfig:mo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:yn.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=kf(e),e===null?null:e.stateNode},findFiberByHostInstance:mo.findFiberByHostInstance||Bm,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__!="undefined"){var Mi=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Mi.isDisabled&&Mi.supportsFiber)try{Ma=Mi.inject(Um),en=Mi}catch{}}Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Hm;Ct.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gu(t))throw Error(B(200));return Dm(e,t,null,n)};Ct.createRoot=function(e,t){if(!gu(e))throw Error(B(299));var n=!1,r="",o=eh;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=pu(e,1,!1,null,null,n,!1,r,o),e[gn]=t.current,Vo(e.nodeType===8?e.parentNode:e),new hu(t)};Ct.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(B(188)):(e=Object.keys(e).join(","),Error(B(268,e)));return e=kf(t),e=e===null?null:e.stateNode,e};Ct.flushSync=function(e){return sr(e)};Ct.hydrate=function(e,t,n){if(!Ha(t))throw Error(B(200));return Ua(null,e,t,!0,n)};Ct.hydrateRoot=function(e,t,n){if(!gu(e))throw Error(B(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",s=eh;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=q0(t,null,e,1,n!=null?n:null,o,!1,i,s),e[gn]=t.current,Vo(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new ja(t)};Ct.render=function(e,t,n){if(!Ha(t))throw Error(B(200));return Ua(null,e,t,!1,n)};Ct.unmountComponentAtNode=function(e){if(!Ha(e))throw Error(B(40));return e._reactRootContainer?(sr(function(){Ua(null,null,e,!1,function(){e._reactRootContainer=null,e[gn]=null})}),!0):!1};Ct.unstable_batchedUpdates=su;Ct.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Ha(n))throw Error(B(200));if(e==null||e._reactInternals===void 0)throw Error(B(38));return Ua(e,t,n,!1,r)};Ct.version="18.3.1-next-f1338f8080-20240426";function th(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__=="undefined"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(th)}catch(e){console.error(e)}}th(),ef.exports=Ct;var nh,Kd=ef.exports;nh=Kd.createRoot,Kd.hydrateRoot;var mu={exports:{}},$e={};/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vu=Symbol.for("react.element"),yu=Symbol.for("react.portal"),Wa=Symbol.for("react.fragment"),Va=Symbol.for("react.strict_mode"),Ka=Symbol.for("react.profiler"),Ya=Symbol.for("react.provider"),Ga=Symbol.for("react.context"),Wm=Symbol.for("react.server_context"),Za=Symbol.for("react.forward_ref"),Qa=Symbol.for("react.suspense"),Xa=Symbol.for("react.suspense_list"),Ja=Symbol.for("react.memo"),qa=Symbol.for("react.lazy"),Vm=Symbol.for("react.offscreen"),rh;rh=Symbol.for("react.module.reference");function Dt(e){if(typeof e=="object"&&e!==null){var t=e.$$typeof;switch(t){case vu:switch(e=e.type,e){case Wa:case Ka:case Va:case Qa:case Xa:return e;default:switch(e=e&&e.$$typeof,e){case Wm:case Ga:case Za:case qa:case Ja:case Ya:return e;default:return t}}case yu:return t}}}$e.ContextConsumer=Ga;$e.ContextProvider=Ya;$e.Element=vu;$e.ForwardRef=Za;$e.Fragment=Wa;$e.Lazy=qa;$e.Memo=Ja;$e.Portal=yu;$e.Profiler=Ka;$e.StrictMode=Va;$e.Suspense=Qa;$e.SuspenseList=Xa;$e.isAsyncMode=function(){return!1};$e.isConcurrentMode=function(){return!1};$e.isContextConsumer=function(e){return Dt(e)===Ga};$e.isContextProvider=function(e){return Dt(e)===Ya};$e.isElement=function(e){return typeof e=="object"&&e!==null&&e.$$typeof===vu};$e.isForwardRef=function(e){return Dt(e)===Za};$e.isFragment=function(e){return Dt(e)===Wa};$e.isLazy=function(e){return Dt(e)===qa};$e.isMemo=function(e){return Dt(e)===Ja};$e.isPortal=function(e){return Dt(e)===yu};$e.isProfiler=function(e){return Dt(e)===Ka};$e.isStrictMode=function(e){return Dt(e)===Va};$e.isSuspense=function(e){return Dt(e)===Qa};$e.isSuspenseList=function(e){return Dt(e)===Xa};$e.isValidElementType=function(e){return typeof e=="string"||typeof e=="function"||e===Wa||e===Ka||e===Va||e===Qa||e===Xa||e===Vm||typeof e=="object"&&e!==null&&(e.$$typeof===qa||e.$$typeof===Ja||e.$$typeof===Ya||e.$$typeof===Ga||e.$$typeof===Za||e.$$typeof===rh||e.getModuleId!==void 0)};$e.typeOf=Dt;mu.exports=$e;function Km(e){function t(I,V,W,ne,M){for(var ce=0,D=0,fe=0,ge=0,se,ae,le=0,Ge=0,pe,Ne=pe=se=0,ve=0,Ie=0,Wn=0,De=0,hr=W.length,Vn=hr-1,yt,ie="",ze="",io="",ao="",Gt;ve<hr;){if(ae=W.charCodeAt(ve),ve===Vn&&D+ge+fe+ce!==0&&(D!==0&&(ae=D===47?10:47),ge=fe=ce=0,hr++,Vn++),D+ge+fe+ce===0){if(ve===Vn&&(0<Ie&&(ie=ie.replace(x,"")),0<ie.trim().length)){switch(ae){case 32:case 9:case 59:case 13:case 10:break;default:ie+=W.charAt(ve)}ae=59}switch(ae){case 123:for(ie=ie.trim(),se=ie.charCodeAt(0),pe=1,De=++ve;ve<hr;){switch(ae=W.charCodeAt(ve)){case 123:pe++;break;case 125:pe--;break;case 47:switch(ae=W.charCodeAt(ve+1)){case 42:case 47:e:{for(Ne=ve+1;Ne<Vn;++Ne)switch(W.charCodeAt(Ne)){case 47:if(ae===42&&W.charCodeAt(Ne-1)===42&&ve+2!==Ne){ve=Ne+1;break e}break;case 10:if(ae===47){ve=Ne+1;break e}}ve=Ne}}break;case 91:ae++;case 40:ae++;case 34:case 39:for(;ve++<Vn&&W.charCodeAt(ve)!==ae;);}if(pe===0)break;ve++}switch(pe=W.substring(De,ve),se===0&&(se=(ie=ie.replace(g,"").trim()).charCodeAt(0)),se){case 64:switch(0<Ie&&(ie=ie.replace(x,"")),ae=ie.charCodeAt(1),ae){case 100:case 109:case 115:case 45:Ie=V;break;default:Ie=X}if(pe=t(V,Ie,pe,ae,M+1),De=pe.length,0<F&&(Ie=n(X,ie,Wn),Gt=c(3,pe,Ie,V,q,Z,De,ae,M,ne),ie=Ie.join(""),Gt!==void 0&&(De=(pe=Gt.trim()).length)===0&&(ae=0,pe="")),0<De)switch(ae){case 115:ie=ie.replace(C,s);case 100:case 109:case 45:pe=ie+"{"+pe+"}";break;case 107:ie=ie.replace(f,"$1 $2"),pe=ie+"{"+pe+"}",pe=U===1||U===2&&i("@"+pe,3)?"@-webkit-"+pe+"@"+pe:"@"+pe;break;default:pe=ie+pe,ne===112&&(pe=(ze+=pe,""))}else pe="";break;default:pe=t(V,n(V,ie,Wn),pe,ne,M+1)}io+=pe,pe=Wn=Ie=Ne=se=0,ie="",ae=W.charCodeAt(++ve);break;case 125:case 59:if(ie=(0<Ie?ie.replace(x,""):ie).trim(),1<(De=ie.length))switch(Ne===0&&(se=ie.charCodeAt(0),se===45||96<se&&123>se)&&(De=(ie=ie.replace(" ",":")).length),0<F&&(Gt=c(1,ie,V,I,q,Z,ze.length,ne,M,ne))!==void 0&&(De=(ie=Gt.trim()).length)===0&&(ie="\0\0"),se=ie.charCodeAt(0),ae=ie.charCodeAt(1),se){case 0:break;case 64:if(ae===105||ae===99){ao+=ie+W.charAt(ve);break}default:ie.charCodeAt(De-1)!==58&&(ze+=o(ie,se,ae,ie.charCodeAt(2)))}Wn=Ie=Ne=se=0,ie="",ae=W.charCodeAt(++ve)}}switch(ae){case 13:case 10:D===47?D=0:1+se===0&&ne!==107&&0<ie.length&&(Ie=1,ie+="\0"),0<F*j&&c(0,ie,V,I,q,Z,ze.length,ne,M,ne),Z=1,q++;break;case 59:case 125:if(D+ge+fe+ce===0){Z++;break}default:switch(Z++,yt=W.charAt(ve),ae){case 9:case 32:if(ge+ce+D===0)switch(le){case 44:case 58:case 9:case 32:yt="";break;default:ae!==32&&(yt=" ")}break;case 0:yt="\\0";break;case 12:yt="\\f";break;case 11:yt="\\v";break;case 38:ge+D+ce===0&&(Ie=Wn=1,yt="\f"+yt);break;case 108:if(ge+D+ce+he===0&&0<Ne)switch(ve-Ne){case 2:le===112&&W.charCodeAt(ve-3)===58&&(he=le);case 8:Ge===111&&(he=Ge)}break;case 58:ge+D+ce===0&&(Ne=ve);break;case 44:D+fe+ge+ce===0&&(Ie=1,yt+="\r");break;case 34:case 39:D===0&&(ge=ge===ae?0:ge===0?ae:ge);break;case 91:ge+D+fe===0&&ce++;break;case 93:ge+D+fe===0&&ce--;break;case 41:ge+D+ce===0&&fe--;break;case 40:if(ge+D+ce===0){if(se===0)switch(2*le+3*Ge){case 533:break;default:se=1}fe++}break;case 64:D+fe+ge+ce+Ne+pe===0&&(pe=1);break;case 42:case 47:if(!(0<ge+ce+fe))switch(D){case 0:switch(2*ae+3*W.charCodeAt(ve+1)){case 235:D=47;break;case 220:De=ve,D=42}break;case 42:ae===47&&le===42&&De+2!==ve&&(W.charCodeAt(De+2)===33&&(ze+=W.substring(De,ve+1)),yt="",D=0)}}D===0&&(ie+=yt)}Ge=le,le=ae,ve++}if(De=ze.length,0<De){if(Ie=V,0<F&&(Gt=c(2,ze,Ie,I,q,Z,De,ne,M,ne),Gt!==void 0&&(ze=Gt).length===0))return ao+ze+io;if(ze=Ie.join(",")+"{"+ze+"}",U*he!==0){switch(U!==2||i(ze,2)||(he=0),he){case 111:ze=ze.replace(w,":-moz-$1")+ze;break;case 112:ze=ze.replace(y,"::-webkit-input-$1")+ze.replace(y,"::-moz-$1")+ze.replace(y,":-ms-input-$1")+ze}he=0}}return ao+ze+io}function n(I,V,W){var ne=V.trim().split(R);V=ne;var M=ne.length,ce=I.length;switch(ce){case 0:case 1:var D=0;for(I=ce===0?"":I[0]+" ";D<M;++D)V[D]=r(I,V[D],W).trim();break;default:var fe=D=0;for(V=[];D<M;++D)for(var ge=0;ge<ce;++ge)V[fe++]=r(I[ge]+" ",ne[D],W).trim()}return V}function r(I,V,W){var ne=V.charCodeAt(0);switch(33>ne&&(ne=(V=V.trim()).charCodeAt(0)),ne){case 38:return V.replace(m,"$1"+I.trim());case 58:return I.trim()+V.replace(m,"$1"+I.trim());default:if(0<1*W&&0<V.indexOf("\f"))return V.replace(m,(I.charCodeAt(0)===58?"":"$1")+I.trim())}return I+V}function o(I,V,W,ne){var M=I+";",ce=2*V+3*W+4*ne;if(ce===944){I=M.indexOf(":",9)+1;var D=M.substring(I,M.length-1).trim();return D=M.substring(0,I).trim()+D+";",U===1||U===2&&i(D,1)?"-webkit-"+D+D:D}if(U===0||U===2&&!i(M,1))return M;switch(ce){case 1015:return M.charCodeAt(10)===97?"-webkit-"+M+M:M;case 951:return M.charCodeAt(3)===116?"-webkit-"+M+M:M;case 963:return M.charCodeAt(5)===110?"-webkit-"+M+M:M;case 1009:if(M.charCodeAt(4)!==100)break;case 969:case 942:return"-webkit-"+M+M;case 978:return"-webkit-"+M+"-moz-"+M+M;case 1019:case 983:return"-webkit-"+M+"-moz-"+M+"-ms-"+M+M;case 883:if(M.charCodeAt(8)===45)return"-webkit-"+M+M;if(0<M.indexOf("image-set(",11))return M.replace(L,"$1-webkit-$2")+M;break;case 932:if(M.charCodeAt(4)===45)switch(M.charCodeAt(5)){case 103:return"-webkit-box-"+M.replace("-grow","")+"-webkit-"+M+"-ms-"+M.replace("grow","positive")+M;case 115:return"-webkit-"+M+"-ms-"+M.replace("shrink","negative")+M;case 98:return"-webkit-"+M+"-ms-"+M.replace("basis","preferred-size")+M}return"-webkit-"+M+"-ms-"+M+M;case 964:return"-webkit-"+M+"-ms-flex-"+M+M;case 1023:if(M.charCodeAt(8)!==99)break;return D=M.substring(M.indexOf(":",15)).replace("flex-","").replace("space-between","justify"),"-webkit-box-pack"+D+"-webkit-"+M+"-ms-flex-pack"+D+M;case 1005:return _.test(M)?M.replace(S,":-webkit-")+M.replace(S,":-moz-")+M:M;case 1e3:switch(D=M.substring(13).trim(),V=D.indexOf("-")+1,D.charCodeAt(0)+D.charCodeAt(V)){case 226:D=M.replace(k,"tb");break;case 232:D=M.replace(k,"tb-rl");break;case 220:D=M.replace(k,"lr");break;default:return M}return"-webkit-"+M+"-ms-"+D+M;case 1017:if(M.indexOf("sticky",9)===-1)break;case 975:switch(V=(M=I).length-10,D=(M.charCodeAt(V)===33?M.substring(0,V):M).substring(I.indexOf(":",7)+1).trim(),ce=D.charCodeAt(0)+(D.charCodeAt(7)|0)){case 203:if(111>D.charCodeAt(8))break;case 115:M=M.replace(D,"-webkit-"+D)+";"+M;break;case 207:case 102:M=M.replace(D,"-webkit-"+(102<ce?"inline-":"")+"box")+";"+M.replace(D,"-webkit-"+D)+";"+M.replace(D,"-ms-"+D+"box")+";"+M}return M+";";case 938:if(M.charCodeAt(5)===45)switch(M.charCodeAt(6)){case 105:return D=M.replace("-items",""),"-webkit-"+M+"-webkit-box-"+D+"-ms-flex-"+D+M;case 115:return"-webkit-"+M+"-ms-flex-item-"+M.replace(P,"")+M;default:return"-webkit-"+M+"-ms-flex-line-pack"+M.replace("align-content","").replace(P,"")+M}break;case 973:case 989:if(M.charCodeAt(3)!==45||M.charCodeAt(4)===122)break;case 931:case 953:if(T.test(I)===!0)return(D=I.substring(I.indexOf(":")+1)).charCodeAt(0)===115?o(I.replace("stretch","fill-available"),V,W,ne).replace(":fill-available",":stretch"):M.replace(D,"-webkit-"+D)+M.replace(D,"-moz-"+D.replace("fill-",""))+M;break;case 962:if(M="-webkit-"+M+(M.charCodeAt(5)===102?"-ms-"+M:"")+M,W+ne===211&&M.charCodeAt(13)===105&&0<M.indexOf("transform",10))return M.substring(0,M.indexOf(";",27)+1).replace(E,"$1-webkit-$2")+M}return M}function i(I,V){var W=I.indexOf(V===1?":":"{"),ne=I.substring(0,V!==3?W:10);return W=I.substring(W+1,I.length-1),N(V!==2?ne:ne.replace(H,"$1"),W,V)}function s(I,V){var W=o(V,V.charCodeAt(0),V.charCodeAt(1),V.charCodeAt(2));return W!==V+";"?W.replace(z," or ($1)").substring(4):"("+V+")"}function c(I,V,W,ne,M,ce,D,fe,ge,se){for(var ae=0,le=V,Ge;ae<F;++ae)switch(Ge=G[ae].call(h,I,le,W,ne,M,ce,D,fe,ge,se)){case void 0:case!1:case!0:case null:break;default:le=Ge}if(le!==V)return le}function d(I){switch(I){case void 0:case null:F=G.length=0;break;default:if(typeof I=="function")G[F++]=I;else if(typeof I=="object")for(var V=0,W=I.length;V<W;++V)d(I[V]);else j=!!I|0}return d}function p(I){return I=I.prefix,I!==void 0&&(N=null,I?typeof I!="function"?U=1:(U=2,N=I):U=0),p}function h(I,V){var W=I;if(33>W.charCodeAt(0)&&(W=W.trim()),re=W,W=[re],0<F){var ne=c(-1,V,W,W,q,Z,0,0,0,0);ne!==void 0&&typeof ne=="string"&&(V=ne)}var M=t(X,W,V,0,0);return 0<F&&(ne=c(-2,M,W,W,q,Z,M.length,0,0,0),ne!==void 0&&(M=ne)),re="",he=0,Z=q=1,M}var g=/^\0+/g,x=/[\0\r\f]/g,S=/: */g,_=/zoo|gra/,E=/([,: ])(transform)/g,R=/,\r+?/g,m=/([\t\r\n ])*\f?&/g,f=/@(k\w+)\s*(\S*)\s*/,y=/::(place)/g,w=/:(read-only)/g,k=/[svh]\w+-[tblr]{2}/,C=/\(\s*(.*)\s*\)/g,z=/([\s\S]*?);/g,P=/-self|flex-/g,H=/[^]*?(:[rp][el]a[\w-]+)[^]*/,T=/stretch|:\s*\w+\-(?:conte|avail)/,L=/([^-])(image-set\()/,Z=1,q=1,he=0,U=1,X=[],G=[],F=0,N=null,j=0,re="";return h.use=d,h.set=p,e!==void 0&&p(e),h}var Ym={animationIterationCount:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function Gm(e){var t=Object.create(null);return function(n){return t[n]===void 0&&(t[n]=e(n)),t[n]}}var Zm=/^((children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|disableRemotePlayback|download|draggable|encType|enterKeyHint|fetchpriority|fetchPriority|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|popover|popoverTarget|popoverTargetAction|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|d|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|r|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|x|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y|y1|y2|yChannelSelector|z|zoomAndPan|for|class|autofocus)|(([Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*))$/,Yd=Gm(function(e){return Zm.test(e)||e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)<91}),oh={exports:{}},we={};/** @license React v16.13.1
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ye=typeof Symbol=="function"&&Symbol.for,xu=Ye?Symbol.for("react.element"):60103,$u=Ye?Symbol.for("react.portal"):60106,el=Ye?Symbol.for("react.fragment"):60107,tl=Ye?Symbol.for("react.strict_mode"):60108,nl=Ye?Symbol.for("react.profiler"):60114,rl=Ye?Symbol.for("react.provider"):60109,ol=Ye?Symbol.for("react.context"):60110,wu=Ye?Symbol.for("react.async_mode"):60111,il=Ye?Symbol.for("react.concurrent_mode"):60111,al=Ye?Symbol.for("react.forward_ref"):60112,ll=Ye?Symbol.for("react.suspense"):60113,Qm=Ye?Symbol.for("react.suspense_list"):60120,sl=Ye?Symbol.for("react.memo"):60115,cl=Ye?Symbol.for("react.lazy"):60116,Xm=Ye?Symbol.for("react.block"):60121,Jm=Ye?Symbol.for("react.fundamental"):60117,qm=Ye?Symbol.for("react.responder"):60118,ev=Ye?Symbol.for("react.scope"):60119;function Et(e){if(typeof e=="object"&&e!==null){var t=e.$$typeof;switch(t){case xu:switch(e=e.type,e){case wu:case il:case el:case nl:case tl:case ll:return e;default:switch(e=e&&e.$$typeof,e){case ol:case al:case cl:case sl:case rl:return e;default:return t}}case $u:return t}}}function ih(e){return Et(e)===il}we.AsyncMode=wu;we.ConcurrentMode=il;we.ContextConsumer=ol;we.ContextProvider=rl;we.Element=xu;we.ForwardRef=al;we.Fragment=el;we.Lazy=cl;we.Memo=sl;we.Portal=$u;we.Profiler=nl;we.StrictMode=tl;we.Suspense=ll;we.isAsyncMode=function(e){return ih(e)||Et(e)===wu};we.isConcurrentMode=ih;we.isContextConsumer=function(e){return Et(e)===ol};we.isContextProvider=function(e){return Et(e)===rl};we.isElement=function(e){return typeof e=="object"&&e!==null&&e.$$typeof===xu};we.isForwardRef=function(e){return Et(e)===al};we.isFragment=function(e){return Et(e)===el};we.isLazy=function(e){return Et(e)===cl};we.isMemo=function(e){return Et(e)===sl};we.isPortal=function(e){return Et(e)===$u};we.isProfiler=function(e){return Et(e)===nl};we.isStrictMode=function(e){return Et(e)===tl};we.isSuspense=function(e){return Et(e)===ll};we.isValidElementType=function(e){return typeof e=="string"||typeof e=="function"||e===el||e===il||e===nl||e===tl||e===ll||e===Qm||typeof e=="object"&&e!==null&&(e.$$typeof===cl||e.$$typeof===sl||e.$$typeof===rl||e.$$typeof===ol||e.$$typeof===al||e.$$typeof===Jm||e.$$typeof===qm||e.$$typeof===ev||e.$$typeof===Xm)};we.typeOf=Et;oh.exports=we;var ku=oh.exports,tv={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},nv={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},rv={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},ah={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},bu={};bu[ku.ForwardRef]=rv;bu[ku.Memo]=ah;function Gd(e){return ku.isMemo(e)?ah:bu[e.$$typeof]||tv}var ov=Object.defineProperty,iv=Object.getOwnPropertyNames,Zd=Object.getOwnPropertySymbols,av=Object.getOwnPropertyDescriptor,lv=Object.getPrototypeOf,Qd=Object.prototype;function lh(e,t,n){if(typeof t!="string"){if(Qd){var r=lv(t);r&&r!==Qd&&lh(e,r,n)}var o=iv(t);Zd&&(o=o.concat(Zd(t)));for(var i=Gd(e),s=Gd(t),c=0;c<o.length;++c){var d=o[c];if(!nv[d]&&!(n&&n[d])&&!(s&&s[d])&&!(i&&i[d])){var p=av(t,d);try{ov(e,d,p)}catch{}}}}return e}var sv=lh;function Wt(){return(Wt=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e}).apply(this,arguments)}var Xd=function(e,t){for(var n=[e[0]],r=0,o=t.length;r<o;r+=1)n.push(t[r],e[r+1]);return n},lc=function(e){return e!==null&&typeof e=="object"&&(e.toString?e.toString():Object.prototype.toString.call(e))==="[object Object]"&&!mu.exports.typeOf(e)},Sa=Object.freeze([]),Fn=Object.freeze({});function Gr(e){return typeof e=="function"}function Jd(e){return e.displayName||e.name||"Component"}function Su(e){return e&&typeof e.styledComponentId=="string"}var Zr=typeof process!="undefined"&&process.env!==void 0&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||"data-styled",Cu=typeof window!="undefined"&&"HTMLElement"in window,cv=Boolean(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process!="undefined"&&process.env!==void 0&&({}.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&{}.REACT_APP_SC_DISABLE_SPEEDY!==""?{}.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&{}.REACT_APP_SC_DISABLE_SPEEDY:{}.SC_DISABLE_SPEEDY!==void 0&&{}.SC_DISABLE_SPEEDY!==""?{}.SC_DISABLE_SPEEDY!=="false"&&{}.SC_DISABLE_SPEEDY:!1)),uv={};function cr(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];throw new Error("An error occurred. See https://git.io/JUIaE#"+e+" for more information."+(n.length>0?" Args: "+n.join(", "):""))}var dv=function(){function e(n){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=n}var t=e.prototype;return t.indexOfGroup=function(n){for(var r=0,o=0;o<n;o++)r+=this.groupSizes[o];return r},t.insertRules=function(n,r){if(n>=this.groupSizes.length){for(var o=this.groupSizes,i=o.length,s=i;n>=s;)(s<<=1)<0&&cr(16,""+n);this.groupSizes=new Uint32Array(s),this.groupSizes.set(o),this.length=s;for(var c=i;c<s;c++)this.groupSizes[c]=0}for(var d=this.indexOfGroup(n+1),p=0,h=r.length;p<h;p++)this.tag.insertRule(d,r[p])&&(this.groupSizes[n]++,d++)},t.clearGroup=function(n){if(n<this.length){var r=this.groupSizes[n],o=this.indexOfGroup(n),i=o+r;this.groupSizes[n]=0;for(var s=o;s<i;s++)this.tag.deleteRule(o)}},t.getGroup=function(n){var r="";if(n>=this.length||this.groupSizes[n]===0)return r;for(var o=this.groupSizes[n],i=this.indexOfGroup(n),s=i+o,c=i;c<s;c++)r+=this.tag.getRule(c)+`/*!sc*/
`;return r},e}(),qi=new Map,Ca=new Map,Ro=1,Ti=function(e){if(qi.has(e))return qi.get(e);for(;Ca.has(Ro);)Ro++;var t=Ro++;return qi.set(e,t),Ca.set(t,e),t},pv=function(e){return Ca.get(e)},fv=function(e,t){t>=Ro&&(Ro=t+1),qi.set(e,t),Ca.set(t,e)},hv="style["+Zr+'][data-styled-version="5.3.11"]',gv=new RegExp("^"+Zr+'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)'),mv=function(e,t,n){for(var r,o=n.split(","),i=0,s=o.length;i<s;i++)(r=o[i])&&e.registerName(t,r)},vv=function(e,t){for(var n=(t.textContent||"").split(`/*!sc*/
`),r=[],o=0,i=n.length;o<i;o++){var s=n[o].trim();if(s){var c=s.match(gv);if(c){var d=0|parseInt(c[1],10),p=c[2];d!==0&&(fv(p,d),mv(e,p,c[3]),e.getTag().insertRules(d,r)),r.length=0}else r.push(s)}}},yv=function(){return typeof __webpack_nonce__!="undefined"?__webpack_nonce__:null},sh=function(e){var t=document.head,n=e||t,r=document.createElement("style"),o=function(c){for(var d=c.childNodes,p=d.length;p>=0;p--){var h=d[p];if(h&&h.nodeType===1&&h.hasAttribute(Zr))return h}}(n),i=o!==void 0?o.nextSibling:null;r.setAttribute(Zr,"active"),r.setAttribute("data-styled-version","5.3.11");var s=yv();return s&&r.setAttribute("nonce",s),n.insertBefore(r,i),r},xv=function(){function e(n){var r=this.element=sh(n);r.appendChild(document.createTextNode("")),this.sheet=function(o){if(o.sheet)return o.sheet;for(var i=document.styleSheets,s=0,c=i.length;s<c;s++){var d=i[s];if(d.ownerNode===o)return d}cr(17)}(r),this.length=0}var t=e.prototype;return t.insertRule=function(n,r){try{return this.sheet.insertRule(r,n),this.length++,!0}catch{return!1}},t.deleteRule=function(n){this.sheet.deleteRule(n),this.length--},t.getRule=function(n){var r=this.sheet.cssRules[n];return r!==void 0&&typeof r.cssText=="string"?r.cssText:""},e}(),$v=function(){function e(n){var r=this.element=sh(n);this.nodes=r.childNodes,this.length=0}var t=e.prototype;return t.insertRule=function(n,r){if(n<=this.length&&n>=0){var o=document.createTextNode(r),i=this.nodes[n];return this.element.insertBefore(o,i||null),this.length++,!0}return!1},t.deleteRule=function(n){this.element.removeChild(this.nodes[n]),this.length--},t.getRule=function(n){return n<this.length?this.nodes[n].textContent:""},e}(),wv=function(){function e(n){this.rules=[],this.length=0}var t=e.prototype;return t.insertRule=function(n,r){return n<=this.length&&(this.rules.splice(n,0,r),this.length++,!0)},t.deleteRule=function(n){this.rules.splice(n,1),this.length--},t.getRule=function(n){return n<this.length?this.rules[n]:""},e}(),qd=Cu,kv={isServer:!Cu,useCSSOMInjection:!cv},_a=function(){function e(n,r,o){n===void 0&&(n=Fn),r===void 0&&(r={}),this.options=Wt({},kv,{},n),this.gs=r,this.names=new Map(o),this.server=!!n.isServer,!this.server&&Cu&&qd&&(qd=!1,function(i){for(var s=document.querySelectorAll(hv),c=0,d=s.length;c<d;c++){var p=s[c];p&&p.getAttribute(Zr)!=="active"&&(vv(i,p),p.parentNode&&p.parentNode.removeChild(p))}}(this))}e.registerId=function(n){return Ti(n)};var t=e.prototype;return t.reconstructWithOptions=function(n,r){return r===void 0&&(r=!0),new e(Wt({},this.options,{},n),this.gs,r&&this.names||void 0)},t.allocateGSInstance=function(n){return this.gs[n]=(this.gs[n]||0)+1},t.getTag=function(){return this.tag||(this.tag=(o=(r=this.options).isServer,i=r.useCSSOMInjection,s=r.target,n=o?new wv(s):i?new xv(s):new $v(s),new dv(n)));var n,r,o,i,s},t.hasNameForId=function(n,r){return this.names.has(n)&&this.names.get(n).has(r)},t.registerName=function(n,r){if(Ti(n),this.names.has(n))this.names.get(n).add(r);else{var o=new Set;o.add(r),this.names.set(n,o)}},t.insertRules=function(n,r,o){this.registerName(n,r),this.getTag().insertRules(Ti(n),o)},t.clearNames=function(n){this.names.has(n)&&this.names.get(n).clear()},t.clearRules=function(n){this.getTag().clearGroup(Ti(n)),this.clearNames(n)},t.clearTag=function(){this.tag=void 0},t.toString=function(){return function(n){for(var r=n.getTag(),o=r.length,i="",s=0;s<o;s++){var c=pv(s);if(c!==void 0){var d=n.names.get(c),p=r.getGroup(s);if(d&&p&&d.size){var h=Zr+".g"+s+'[id="'+c+'"]',g="";d!==void 0&&d.forEach(function(x){x.length>0&&(g+=x+",")}),i+=""+p+h+'{content:"'+g+`"}/*!sc*/
`}}}return i}(this)},e}(),bv=/(a)(d)/gi,ep=function(e){return String.fromCharCode(e+(e>25?39:97))};function sc(e){var t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=ep(t%52)+n;return(ep(t%52)+n).replace(bv,"$1-$2")}var Pr=function(e,t){for(var n=t.length;n;)e=33*e^t.charCodeAt(--n);return e},ch=function(e){return Pr(5381,e)};function uh(e){for(var t=0;t<e.length;t+=1){var n=e[t];if(Gr(n)&&!Su(n))return!1}return!0}var Sv=ch("5.3.11"),Cv=function(){function e(t,n,r){this.rules=t,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&uh(t),this.componentId=n,this.baseHash=Pr(Sv,n),this.baseStyle=r,_a.registerId(n)}return e.prototype.generateAndInjectStyles=function(t,n,r){var o=this.componentId,i=[];if(this.baseStyle&&i.push(this.baseStyle.generateAndInjectStyles(t,n,r)),this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(o,this.staticRulesId))i.push(this.staticRulesId);else{var s=ur(this.rules,t,n,r).join(""),c=sc(Pr(this.baseHash,s)>>>0);if(!n.hasNameForId(o,c)){var d=r(s,"."+c,void 0,o);n.insertRules(o,c,d)}i.push(c),this.staticRulesId=c}else{for(var p=this.rules.length,h=Pr(this.baseHash,r.hash),g="",x=0;x<p;x++){var S=this.rules[x];if(typeof S=="string")g+=S;else if(S){var _=ur(S,t,n,r),E=Array.isArray(_)?_.join(""):_;h=Pr(h,E+x),g+=E}}if(g){var R=sc(h>>>0);if(!n.hasNameForId(o,R)){var m=r(g,"."+R,void 0,o);n.insertRules(o,R,m)}i.push(R)}}return i.join(" ")},e}(),_v=/^\s*\/\/.*$/gm,Ev=[":","[",".","#"];function zv(e){var t,n,r,o,i=e===void 0?Fn:e,s=i.options,c=s===void 0?Fn:s,d=i.plugins,p=d===void 0?Sa:d,h=new Km(c),g=[],x=function(E){function R(m){if(m)try{E(m+"}")}catch{}}return function(m,f,y,w,k,C,z,P,H,T){switch(m){case 1:if(H===0&&f.charCodeAt(0)===64)return E(f+";"),"";break;case 2:if(P===0)return f+"/*|*/";break;case 3:switch(P){case 102:case 112:return E(y[0]+f),"";default:return f+(T===0?"/*|*/":"")}case-2:f.split("/*|*/}").forEach(R)}}}(function(E){g.push(E)}),S=function(E,R,m){return R===0&&Ev.indexOf(m[n.length])!==-1||m.match(o)?E:"."+t};function _(E,R,m,f){f===void 0&&(f="&");var y=E.replace(_v,""),w=R&&m?m+" "+R+" { "+y+" }":y;return t=f,n=R,r=new RegExp("\\"+n+"\\b","g"),o=new RegExp("(\\"+n+"\\b){2,}"),h(m||!R?"":R,w)}return h.use([].concat(p,[function(E,R,m){E===2&&m.length&&m[0].lastIndexOf(n)>0&&(m[0]=m[0].replace(r,S))},x,function(E){if(E===-2){var R=g;return g=[],R}}])),_.hash=p.length?p.reduce(function(E,R){return R.name||cr(15),Pr(E,R.name)},5381).toString():"",_}var dh=on.createContext();dh.Consumer;var ph=on.createContext(),Mv=(ph.Consumer,new _a),cc=zv();function fh(){return $.exports.useContext(dh)||Mv}function hh(){return $.exports.useContext(ph)||cc}var Tv=function(){function e(t,n){var r=this;this.inject=function(o,i){i===void 0&&(i=cc);var s=r.name+i.hash;o.hasNameForId(r.id,s)||o.insertRules(r.id,s,i(r.rules,s,"@keyframes"))},this.toString=function(){return cr(12,String(r.name))},this.name=t,this.id="sc-keyframes-"+t,this.rules=n}return e.prototype.getName=function(t){return t===void 0&&(t=cc),this.name+t.hash},e}(),Pv=/([A-Z])/,Ov=/([A-Z])/g,Av=/^ms-/,Lv=function(e){return"-"+e.toLowerCase()};function tp(e){return Pv.test(e)?e.replace(Ov,Lv).replace(Av,"-ms-"):e}var np=function(e){return e==null||e===!1||e===""};function ur(e,t,n,r){if(Array.isArray(e)){for(var o,i=[],s=0,c=e.length;s<c;s+=1)(o=ur(e[s],t,n,r))!==""&&(Array.isArray(o)?i.push.apply(i,o):i.push(o));return i}if(np(e))return"";if(Su(e))return"."+e.styledComponentId;if(Gr(e)){if(typeof(p=e)!="function"||p.prototype&&p.prototype.isReactComponent||!t)return e;var d=e(t);return ur(d,t,n,r)}var p;return e instanceof Tv?n?(e.inject(n,r),e.getName(r)):e:lc(e)?function h(g,x){var S,_,E=[];for(var R in g)g.hasOwnProperty(R)&&!np(g[R])&&(Array.isArray(g[R])&&g[R].isCss||Gr(g[R])?E.push(tp(R)+":",g[R],";"):lc(g[R])?E.push.apply(E,h(g[R],R)):E.push(tp(R)+": "+(S=R,(_=g[R])==null||typeof _=="boolean"||_===""?"":typeof _!="number"||_===0||S in Ym||S.startsWith("--")?String(_).trim():_+"px")+";"));return x?[x+" {"].concat(E,["}"]):E}(e):e.toString()}var rp=function(e){return Array.isArray(e)&&(e.isCss=!0),e};function ye(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return Gr(e)||lc(e)?rp(ur(Xd(Sa,[e].concat(n)))):n.length===0&&e.length===1&&typeof e[0]=="string"?e:rp(ur(Xd(e,n)))}var gh=function(e,t,n){return n===void 0&&(n=Fn),e.theme!==n.theme&&e.theme||t||n.theme},Rv=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,Nv=/(^-|-$)/g;function Yl(e){return e.replace(Rv,"-").replace(Nv,"")}var mh=function(e){return sc(ch(e)>>>0)};function Pi(e){return typeof e=="string"&&!0}var uc=function(e){return typeof e=="function"||typeof e=="object"&&e!==null&&!Array.isArray(e)},Fv=function(e){return e!=="__proto__"&&e!=="constructor"&&e!=="prototype"};function Iv(e,t,n){var r=e[n];uc(t)&&uc(r)?vh(r,t):e[n]=t}function vh(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];for(var o=0,i=n;o<i.length;o++){var s=i[o];if(uc(s))for(var c in s)Fv(c)&&Iv(e,s[c],c)}return e}var Qr=on.createContext();Qr.Consumer;function Dv(e){var t=$.exports.useContext(Qr),n=$.exports.useMemo(function(){return function(r,o){if(!r)return cr(14);if(Gr(r)){var i=r(o);return i}return Array.isArray(r)||typeof r!="object"?cr(8):o?Wt({},o,{},r):r}(e.theme,t)},[e.theme,t]);return e.children?on.createElement(Qr.Provider,{value:n},e.children):null}var Gl={};function yh(e,t,n){var r=Su(e),o=!Pi(e),i=t.attrs,s=i===void 0?Sa:i,c=t.componentId,d=c===void 0?function(f,y){var w=typeof f!="string"?"sc":Yl(f);Gl[w]=(Gl[w]||0)+1;var k=w+"-"+mh("5.3.11"+w+Gl[w]);return y?y+"-"+k:k}(t.displayName,t.parentComponentId):c,p=t.displayName,h=p===void 0?function(f){return Pi(f)?"styled."+f:"Styled("+Jd(f)+")"}(e):p,g=t.displayName&&t.componentId?Yl(t.displayName)+"-"+t.componentId:t.componentId||d,x=r&&e.attrs?Array.prototype.concat(e.attrs,s).filter(Boolean):s,S=t.shouldForwardProp;r&&e.shouldForwardProp&&(S=t.shouldForwardProp?function(f,y,w){return e.shouldForwardProp(f,y,w)&&t.shouldForwardProp(f,y,w)}:e.shouldForwardProp);var _,E=new Cv(n,g,r?e.componentStyle:void 0),R=E.isStatic&&s.length===0,m=function(f,y){return function(w,k,C,z){var P=w.attrs,H=w.componentStyle,T=w.defaultProps,L=w.foldedComponentIds,Z=w.shouldForwardProp,q=w.styledComponentId,he=w.target,U=function(ne,M,ce){ne===void 0&&(ne=Fn);var D=Wt({},M,{theme:ne}),fe={};return ce.forEach(function(ge){var se,ae,le,Ge=ge;for(se in Gr(Ge)&&(Ge=Ge(D)),Ge)D[se]=fe[se]=se==="className"?(ae=fe[se],le=Ge[se],ae&&le?ae+" "+le:ae||le):Ge[se]}),[D,fe]}(gh(k,$.exports.useContext(Qr),T)||Fn,k,P),X=U[0],G=U[1],F=function(ne,M,ce,D){var fe=fh(),ge=hh(),se=M?ne.generateAndInjectStyles(Fn,fe,ge):ne.generateAndInjectStyles(ce,fe,ge);return se}(H,z,X),N=C,j=G.$as||k.$as||G.as||k.as||he,re=Pi(j),I=G!==k?Wt({},k,{},G):k,V={};for(var W in I)W[0]!=="$"&&W!=="as"&&(W==="forwardedAs"?V.as=I[W]:(Z?Z(W,Yd,j):!re||Yd(W))&&(V[W]=I[W]));return k.style&&G.style!==k.style&&(V.style=Wt({},k.style,{},G.style)),V.className=Array.prototype.concat(L,q,F!==q?F:null,k.className,G.className).filter(Boolean).join(" "),V.ref=N,$.exports.createElement(j,V)}(_,f,y,R)};return m.displayName=h,(_=on.forwardRef(m)).attrs=x,_.componentStyle=E,_.displayName=h,_.shouldForwardProp=S,_.foldedComponentIds=r?Array.prototype.concat(e.foldedComponentIds,e.styledComponentId):Sa,_.styledComponentId=g,_.target=r?e.target:e,_.withComponent=function(f){var y=t.componentId,w=function(C,z){if(C==null)return{};var P,H,T={},L=Object.keys(C);for(H=0;H<L.length;H++)P=L[H],z.indexOf(P)>=0||(T[P]=C[P]);return T}(t,["componentId"]),k=y&&y+"-"+(Pi(f)?f:Yl(Jd(f)));return yh(f,Wt({},w,{attrs:x,componentId:k}),n)},Object.defineProperty(_,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(f){this._foldedDefaultProps=r?vh({},e.defaultProps,f):f}}),Object.defineProperty(_,"toString",{value:function(){return"."+_.styledComponentId}}),o&&sv(_,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0,withComponent:!0}),_}var dc=function(e){return function t(n,r,o){if(o===void 0&&(o=Fn),!mu.exports.isValidElementType(r))return cr(1,String(r));var i=function(){return n(r,o,ye.apply(void 0,arguments))};return i.withConfig=function(s){return t(n,r,Wt({},o,{},s))},i.attrs=function(s){return t(n,r,Wt({},o,{attrs:Array.prototype.concat(o.attrs,s).filter(Boolean)}))},i}(yh,e)};["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","head","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","marquee","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","title","tr","track","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","textPath","tspan"].forEach(function(e){dc[e]=dc(e)});var Bv=function(){function e(n,r){this.rules=n,this.componentId=r,this.isStatic=uh(n),_a.registerId(this.componentId+1)}var t=e.prototype;return t.createStyles=function(n,r,o,i){var s=i(ur(this.rules,r,o,i).join(""),""),c=this.componentId+n;o.insertRules(c,c,s)},t.removeStyles=function(n,r){r.clearRules(this.componentId+n)},t.renderStyles=function(n,r,o,i){n>2&&_a.registerId(this.componentId+n),this.removeStyles(n,o),this.createStyles(n,r,o,i)},e}();function xh(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];var o=ye.apply(void 0,[e].concat(n)),i="sc-global-"+mh(JSON.stringify(o)),s=new Bv(o,i);function c(p){var h=fh(),g=hh(),x=$.exports.useContext(Qr),S=$.exports.useRef(h.allocateGSInstance(i)).current;return h.server&&d(S,p,h,x,g),$.exports.useLayoutEffect(function(){if(!h.server)return d(S,p,h,x,g),function(){return s.removeStyles(S,h)}},[S,p,h,x,g]),null}function d(p,h,g,x,S){if(s.isStatic)s.renderStyles(p,uv,g,S);else{var _=Wt({},h,{theme:gh(h,x,c.defaultProps)});s.renderStyles(p,_,g,S)}}return on.memo(c)}var _u=function(){return $.exports.useContext(Qr)},v=dc;const u=(e,t)=>t===void 0?`rgb(${e})`:`rgba(${e}, ${t})`,$h=["accent","accentHover","textOnAccent","bgPanel","surface","surfaceAlt","surfaceActive","text","textMuted","textFaint","border","borderSoft","success","warning","danger"];function jv(e){const t={...e};return $h.forEach(n=>{t[n]=`var(--rl-${n})`}),t}const wn={textOnAccent:"255, 255, 255",bgPanel:"11, 12, 15",surface:"20, 22, 27",surfaceAlt:"27, 30, 37",surfaceActive:"36, 40, 49",text:"236, 238, 243",textMuted:"151, 156, 168",textFaint:"99, 104, 116",border:"255, 255, 255",borderSoft:"255, 255, 255",success:"54, 211, 141",warning:"240, 177, 76",danger:"235, 87, 87",radius:"10px",radiusSmall:"7px",radiusLarge:"16px",chamfer:12,fontFamily:"Nexa-Book",panelSide:"left",brandName:"YOUR SERVER NAME",glow:.55,noise:!0,sheen:!0,sounds:!0},Or=[{...wn,id:"redline",label:"Redline",accent:"230, 57, 70",accentHover:"242, 84, 96"},{...wn,id:"midnight",label:"Midnight",accent:"77, 159, 255",accentHover:"110, 178, 255"},{...wn,id:"emerald",label:"Emerald",accent:"36, 213, 140",accentHover:"74, 226, 163",textOnAccent:"8, 24, 16"},{...wn,id:"royal",label:"Royal",accent:"158, 109, 255",accentHover:"178, 138, 255"},{...wn,id:"sunset",label:"Sunset",accent:"255, 138, 60",accentHover:"255, 160, 94",textOnAccent:"30, 16, 6"},{...wn,id:"neon",label:"Neon",accent:"255, 64, 160",accentHover:"255, 99, 180"},{...wn,id:"aurum",label:"Aurum",accent:"232, 190, 92",accentHover:"243, 208, 122",textOnAccent:"32, 24, 6"},{...wn,id:"ghost",label:"Ghost",accent:"235, 238, 245",accentHover:"255, 255, 255",textOnAccent:"12, 13, 16",glow:.3}],pc=Or[0],Hv=/^\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*$/,Be=(e,t)=>typeof e=="string"&&Hv.test(e)?e:t,Qt=(e,t)=>typeof e=="string"&&e.length>0?e:t,op=(e,t)=>typeof e=="number"&&isFinite(e)?e:t,Zl=(e,t)=>typeof e=="boolean"?e:t;function _n(e){const t=e||{},n=t,r=pc,o=Be(n.primaryBackgroundSelected,r.accent),i=Be(n.fontColor,r.text),s=Be(n.primaryBackground,r.surface),c=Be(n.secondaryBackground,r.bgPanel),d=Be(t.accent,o);return{id:Qt(t.id,"custom"),label:Qt(t.label,Qt(t.id,"Custom")),accent:d,accentHover:Be(t.accentHover,d),textOnAccent:Be(t.textOnAccent,r.textOnAccent),bgPanel:Be(t.bgPanel,c),surface:Be(t.surface,s),surfaceAlt:Be(t.surfaceAlt,r.surfaceAlt),surfaceActive:Be(t.surfaceActive,r.surfaceActive),text:Be(t.text,i),textMuted:Be(t.textMuted,r.textMuted),textFaint:Be(t.textFaint,r.textFaint),border:Be(t.border,r.border),borderSoft:Be(t.borderSoft,r.borderSoft),success:Be(t.success,r.success),warning:Be(t.warning,r.warning),danger:Be(t.danger,r.danger),radius:Qt(t.radius,Qt(n.borderRadius,r.radius)),radiusSmall:Qt(t.radiusSmall,r.radiusSmall),radiusLarge:Qt(t.radiusLarge,r.radiusLarge),chamfer:op(t.chamfer,r.chamfer),fontFamily:Qt(t.fontFamily,Qt(n.fontFamily,r.fontFamily)),panelSide:t.panelSide==="right"?"right":"left",brandName:Qt(t.brandName,r.brandName),glow:Math.max(0,Math.min(1,op(t.glow,r.glow))),noise:Zl(t.noise,r.noise),sheen:Zl(t.sheen,r.sheen),sounds:Zl(t.sounds,r.sounds)}}const ip=[{id:"brand",label:"Brand",tokens:[{key:"brandName",label:"Brand name",kind:"text"},{key:"accent",label:"Accent",kind:"color"},{key:"accentHover",label:"Accent hover",kind:"color"},{key:"textOnAccent",label:"Text on accent",kind:"color"}]},{id:"surfaces",label:"Surfaces",tokens:[{key:"bgPanel",label:"Panel",kind:"color"},{key:"surface",label:"Surface",kind:"color"},{key:"surfaceAlt",label:"Surface alt",kind:"color"},{key:"surfaceActive",label:"Surface active",kind:"color"}]},{id:"content",label:"Text",tokens:[{key:"text",label:"Text",kind:"color"},{key:"textMuted",label:"Muted",kind:"color"},{key:"textFaint",label:"Faint",kind:"color"}]},{id:"status",label:"Status",tokens:[{key:"success",label:"Success",kind:"color"},{key:"warning",label:"Warning",kind:"color"},{key:"danger",label:"Danger",kind:"color"}]},{id:"shape",label:"Shape & Layout",tokens:[{key:"radius",label:"Radius",kind:"text"},{key:"chamfer",label:"Chamfer",kind:"number"},{key:"panelSide",label:"Panel side",kind:"side"}]},{id:"effects",label:"Effects",tokens:[{key:"glow",label:"Glow",kind:"number"},{key:"noise",label:"Noise texture",kind:"boolean"},{key:"sheen",label:"Button sheen",kind:"boolean"},{key:"sounds",label:"UI sounds",kind:"boolean"}]}],vo=Array.from({length:30},(e,t)=>{const n=t/29;return[Math.round(30+200*n),Math.round(20+120*(1-Math.abs(n-.5)*2)),Math.round(18+40*(1-n))]}),Ql=Array.from({length:24},(e,t)=>{const n=t/23;return[Math.round(120+130*n),Math.round(40+60*(1-n)),Math.round(60+120*(1-n))]}),pt=(e,t)=>({min:e,max:t}),Ce=(e,t,n)=>({min:e,max:t,factor:n}),Xl=()=>({drawables:[],textures:[]}),Mt=(e,t)=>({style:pt(0,e),opacity:Ce(0,1,.1),...t?{color:{items:t}}:{}}),Uv=(e,t)=>({name:`mock_tat_${t}_${e}`,label:`Ink ${t.replace("ZONE_","").toLowerCase()} #${e}`,hashMale:`mp_tat_m_${e}`,hashFemale:`mp_tat_f_${e}`,zone:t,collection:"mpbeach_overlays",opacity:.1}),Wv=["ZONE_TORSO","ZONE_HEAD","ZONE_LEFT_ARM","ZONE_RIGHT_ARM","ZONE_LEFT_LEG","ZONE_RIGHT_LEG"];[1,3,4,5,6,7,8,9,10,11].map(e=>({component_id:e,drawable:pt(0,e===11?420:180),texture:pt(0,15),blacklist:Xl()})),[0,1,2,6,7].map(e=>({prop_id:e,drawable:pt(-1,e===0?160:40),texture:pt(-1,10),blacklist:Xl()})),pt(0,45),pt(0,45),pt(0,45),pt(0,45),pt(0,45),pt(0,45),Ce(0,1,.1),Ce(0,1,.1),Ce(0,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Ce(-1,1,.1),Mt(23),Mt(28,vo),Mt(33,vo),Mt(14),Mt(74,Ql),Mt(6,Ql),Mt(11),Mt(10),Mt(9,Ql),Mt(17),Mt(16,vo),Mt(11),pt(0,75),pt(0,6),Xl(),pt(0,31),Wv.reduce((e,t)=>(e[t]=Array.from({length:16},(n,r)=>Uv(r,t)),e),{}),Ce(.1,1,.1);const Jl=new WeakMap;function Vv(e){let t=e;for(;t&&t!==document.body;){if(t instanceof HTMLElement){const n=getComputedStyle(t);if((n.overflowY==="auto"||n.overflowY==="scroll")&&t.scrollHeight>t.clientHeight+1)return t}t=t.parentElement}return null}let ap=!1;function Kv(){ap||(ap=!0,window.addEventListener("wheel",e=>{if(e.ctrlKey)return;const t=Vv(e.target);if(!t)return;e.preventDefault();const n=t.scrollHeight-t.clientHeight;let r=Jl.get(t);const o=r&&r.raf?r.target:t.scrollTop,i=Math.max(0,Math.min(n,o+e.deltaY*1.1));if(r?r.target=i:(r={target:i,raf:0},Jl.set(t,r)),!r.raf){const s=()=>{const c=Jl.get(t);if(!c)return;const d=c.target-t.scrollTop;if(Math.abs(d)<.6){t.scrollTop=c.target,c.raf=0;return}t.scrollTop+=d*.16,c.raf=requestAnimationFrame(s)};r.raf=requestAnimationFrame(s)}},{passive:!1}))}const Eu={};async function Yv(e,t={}){const{timeout:n=15e3}=t,r=new AbortController,o=setTimeout(()=>r.abort(),n),i=await fetch(e,{...t,signal:r.signal});return clearTimeout(o),i}async function wh(e,t={},n=1){try{return await Yv(e,t)}catch(r){if(r.name==="AbortError"&&n>0)return wh(e,t,n-1)}return new Response(null,{status:408,statusText:"Request Timeout",headers:{"Content-Length":"0"}})}async function Gv(e,t={}){const n=`https://${GetParentResourceName()}/${e}`,r=await wh(n,{method:"post",headers:{"Content-type":"application/json; charset=UTF-8"},body:JSON.stringify(t)},5);try{return await r.json()}catch{return}}function Zv(e,t){Eu[e]=t}function Qv(e){delete Eu[e]}function Xv(e,t){window.dispatchEvent(new MessageEvent("message",{data:{type:e,payload:t}}))}const ee={post:Gv,onEvent:Zv,offEvent:Qv,emitEvent:Xv};let lp=!1,fc=null;function sp(e){fc=e}function Jv(e){if(!(e instanceof HTMLElement))return!1;const t=e.tagName;return t==="INPUT"||t==="TEXTAREA"||t==="SELECT"||e.isContentEditable}const qv=()=>(lp||(lp=!0,Kv(),window.addEventListener("message",e=>{var n;const t=Eu[(n=e.data)==null?void 0:n.type];t&&t(e.data.payload)}),window.addEventListener("keydown",e=>{Jv(e.target)||fc&&fc(e.key.toLowerCase(),e)})),null);var ey="./assets/Nexa-Book.ae4d42bd.ttf";const ty=xh`
  @font-face {
    font-family: 'Nexa-Book';
    src: url(${ey}) format('truetype');
    font-weight: normal;
    font-style: normal;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    -webkit-font-smoothing: antialiased;
    user-select: none;
  }

  /* Theme morphing: color tokens arrive as var(--rl-*), so a live theme change
     only mutates :root variables — these transitions turn that into a smooth
     cross-fade. Components with their own faster transitions override this. */
  *, *::before, *::after {
    transition:
      background-color 0.35s ease,
      color 0.35s ease,
      border-color 0.35s ease,
      outline-color 0.35s ease,
      box-shadow 0.35s ease,
      fill 0.35s ease,
      stroke 0.35s ease;
  }

  *::-webkit-scrollbar {
    width: 4px;
    height: 4px;
  }

  *::-webkit-scrollbar-track {
    background: transparent;
  }

  *::-webkit-scrollbar-thumb {
    background: ${({theme:e})=>u(e.accent,.55)};
    border-radius: 2px;
  }

  html, body, #root {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }

  body {
    font-family: ${({theme:e})=>e.fontFamily}, 'Segoe UI', sans-serif;
    color: ${({theme:e})=>u(e.text)};
    background: ${"transparent"};
  }

  input, button, textarea {
    font-family: inherit;
    color: inherit;
  }

  input {
    user-select: text;
  }

  @keyframes rl-fade-up {
    from { opacity: 0; transform: translateY(14px); }
    to { opacity: 1; transform: translateY(0); }
  }

  @keyframes rl-fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  @keyframes rl-pop {
    0% { transform: scale(0.94); opacity: 0; }
    70% { transform: scale(1.015); opacity: 1; }
    100% { transform: scale(1); opacity: 1; }
  }

  @keyframes rl-sheen {
    from { transform: translateX(-160%) skewX(-18deg); }
    to { transform: translateX(260%) skewX(-18deg); }
  }

  @keyframes rl-shimmer {
    from { background-position: -420px 0; }
    to { background-position: 420px 0; }
  }

  @keyframes rl-pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.45; }
  }

  @keyframes rl-spin {
    to { transform: rotate(360deg); }
  }

  @keyframes rl-shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-5px); }
    40% { transform: translateX(4px); }
    60% { transform: translateX(-3px); }
    80% { transform: translateX(2px); }
  }

  @keyframes rl-slide-left {
    from { opacity: 0; transform: translateX(-26px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes rl-slide-right {
    from { opacity: 0; transform: translateX(26px); }
    to { opacity: 1; transform: translateX(0); }
  }

  @keyframes rl-scanline {
    from { transform: translateY(-100%); }
    to { transform: translateY(100%); }
  }

  @keyframes rl-rail-scan {
    from { top: -18%; }
    to { top: 118%; }
  }
`;let Xt=null,kh=!0,nn=null,Xr=null;function ny(){if(Xt)return Xt;try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return null;Xt=new e,nn=Xt.createGain(),nn.gain.value=.085,nn.connect(Xt.destination);const t=Math.floor(Xt.sampleRate*.12);Xr=Xt.createBuffer(1,t,Xt.sampleRate);const n=Xr.getChannelData(0);for(let r=0;r<t;r+=1)n[r]=Math.random()*2-1}catch{Xt=null}return Xt}function ry(e){kh=e}function zu(){if(!kh)return null;const e=ny();return!e||!nn?null:(e.state==="suspended"&&e.resume().catch(()=>{}),e)}function vr(e={}){var c,d,p;const t=zu();if(!t||!nn||!Xr)return;const n=t.currentTime+(e.delay||0),r=(c=e.dur)!=null?c:.045,o=t.createBufferSource();o.buffer=Xr;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime((d=e.cutoff)!=null?d:1600,n),i.Q.value=.8;const s=t.createGain();s.gain.setValueAtTime((p=e.gain)!=null?p:.8,n),s.gain.exponentialRampToValueAtTime(1e-4,n+r),o.connect(i),i.connect(s),s.connect(nn),o.start(n),o.stop(n+r+.02)}function Kn(e){var s,c;const t=zu();if(!t||!nn)return;const n=t.currentTime+(e.delay||0),r=(s=e.dur)!=null?s:.12,o=t.createOscillator();o.type="sine",o.frequency.setValueAtTime(e.freq,n),e.endFreq&&o.frequency.exponentialRampToValueAtTime(e.endFreq,n+r);const i=t.createGain();i.gain.setValueAtTime(1e-4,n),i.gain.exponentialRampToValueAtTime((c=e.gain)!=null?c:.5,n+.012),i.gain.exponentialRampToValueAtTime(1e-4,n+r),o.connect(i),i.connect(nn),o.start(n),o.stop(n+r+.02)}const Y={tick(){vr({cutoff:1500,dur:.04,gain:.7}),Kn({freq:300,endFreq:240,dur:.05,gain:.16})},hover(){vr({cutoff:900,dur:.03,gain:.22})},select(){vr({cutoff:2200,dur:.05,gain:.55}),Kn({freq:340,endFreq:250,dur:.1,gain:.5})},confirm(){Kn({freq:392,dur:.16,gain:.5}),Kn({freq:587,dur:.22,gain:.4,delay:.09}),vr({cutoff:3200,dur:.05,gain:.25,delay:.09})},error(){Kn({freq:180,endFreq:150,dur:.09,gain:.45}),Kn({freq:150,endFreq:125,dur:.12,gain:.35,delay:.1})},whoosh(){const e=zu();if(!e||!nn||!Xr)return;const t=e.currentTime,n=e.createBufferSource();n.buffer=Xr,n.loop=!0;const r=e.createBiquadFilter();r.type="bandpass",r.Q.value=1.6,r.frequency.setValueAtTime(500,t),r.frequency.exponentialRampToValueAtTime(2400,t+.16);const o=e.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(.3,t+.05),o.gain.exponentialRampToValueAtTime(1e-4,t+.18),n.connect(r),r.connect(o),o.connect(nn),n.start(t),n.stop(t+.2)},shutter(){vr({cutoff:4200,dur:.035,gain:.8}),vr({cutoff:2e3,dur:.05,gain:.6,delay:.07}),Kn({freq:260,endFreq:210,dur:.06,gain:.25,delay:.07})}};var ul={exports:{}},dl={};/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var oy=$.exports,iy=Symbol.for("react.element"),ay=Symbol.for("react.fragment"),ly=Object.prototype.hasOwnProperty,sy=oy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,cy={key:!0,ref:!0,__self:!0,__source:!0};function bh(e,t,n){var r,o={},i=null,s=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(s=t.ref);for(r in t)ly.call(t,r)&&!cy.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:iy,type:e,key:i,ref:s,props:o,_owner:sy.current}}dl.Fragment=ay;dl.jsx=bh;dl.jsxs=bh;ul.exports=dl;const l=ul.exports.jsx,b=ul.exports.jsxs,oe=ul.exports.Fragment,hc={header:{title:"Appearance",subtitle:"Customize your character to your liking."},sidebar:{ped:"Character",headBlend:"Inheritance",faceFeatures:"Face Features",headOverlays:"Appearance",hair:"Hair",makeup:"Makeup",tattoos:"Tattoos",components:"Clothes",props:"Props",clothes:{hat:"Hat",torso:"Torso",pants:"Pants"}},camera:{head:"Head",torso:"Torso",legs:"Legs"},footer:{cancel:"Cancel",save:"Save"},controls:{rotateLeft:"Rotate Left",rotateRight:"Rotate Right"},modal:{save:{title:"Save changes?",description:"Apply and save your new look. This will overwrite your current appearance."},exit:{title:"Discard changes?",description:"Everything you changed in this session will be lost."},accept:"Confirm",decline:"Back"},ped:{title:"Character",model:"Model"},headBlend:{title:"Inheritance",shape:{title:"Face",firstOption:"Father",secondOption:"Mother",mix:"Mix"},skin:{title:"Skin",firstOption:"Father",secondOption:"Mother",mix:"Mix"},race:{title:"Race",shape:"Shape",skin:"Skin",mix:"Mix"}},faceFeatures:{title:"Face Features",nose:{title:"Nose",width:"Width",height:"Height",size:"Size",boneHeight:"Bone Height",boneTwist:"Bone Twist",peakHeight:"Peak Height"},eyebrows:{title:"Eyebrows",height:"Height",depth:"Depth"},cheeks:{title:"Cheeks",boneHeight:"Bone Height",boneWidth:"Bone Width",width:"Width"},eyesAndMouth:{title:"Eyes & Mouth",eyesOpening:"Eyes Opening",lipsThickness:"Lips Thickness"},jaw:{title:"Jaw",width:"Width",size:"Size"},chin:{title:"Chin",lowering:"Lowering",length:"Length",size:"Size",hole:"Chin Hole"},neck:{title:"Neck",thickness:"Thickness"}},headOverlays:{title:"Appearance",hair:{title:"Hair",style:"Style",color:"Color",highlight:"Highlight",fade:"Fade",texture:"Texture"},opacity:"Opacity",style:"Style",color:"Color",secondColor:"Second Color",blemishes:"Blemishes",beard:"Beard",eyebrows:"Eyebrows",ageing:"Ageing",makeUp:"Makeup",blush:"Blush",complexion:"Complexion",sunDamage:"Sun Damage",lipstick:"Lipstick",moleAndFreckles:"Moles & Freckles",chestHair:"Chest Hair",bodyBlemishes:"Body Blemishes",eyeColor:"Eye Color"},components:{title:"Clothes",drawable:"Item",texture:"Variant",mask:"Mask",upperBody:"Arms / Torso",lowerBody:"Pants",bags:"Bags & Parachutes",shoes:"Shoes",scarfAndChains:"Scarfs & Chains",shirt:"Shirt",bodyArmor:"Body Armor",decals:"Decals",jackets:"Jackets",head:"Head"},props:{title:"Props",drawable:"Item",texture:"Variant",hats:"Hats & Helmets",glasses:"Glasses",ear:"Ear Accessories",watches:"Watches",bracelets:"Bracelets"},tattoos:{title:"Tattoos",items:{ZONE_TORSO:"Torso",ZONE_HEAD:"Head",ZONE_LEFT_ARM:"Left Arm",ZONE_RIGHT_ARM:"Right Arm",ZONE_LEFT_LEG:"Left Leg",ZONE_RIGHT_LEG:"Right Leg",ZONE_HAIR:"Hair Fade"},apply:"Apply",delete:"Remove",deleteAll:"Remove all tattoos",opacity:"Opacity",done:"Done"},v2:{loading:"Preparing your wardrobe",actions:{undo:"Undo",redo:"Redo",search:"Search everything",randomize:"Randomize",randomAll:"Full random look",randomFace:"Random face",randomClothes:"Random outfit",compare:"Hold to compare with original",turntable:"Turntable 360\xB0",photo:"Photo mode",light:"Lighting",pose:"Pose"},lights:{default:"Default",studio:"Studio",day:"Day",sunset:"Sunset",night:"Night",warm:"Warm",cool:"Cool"},outfits:{title:"Wardrobe",subtitle:"Save, apply and share complete outfits.",empty:"No outfits saved yet",emptyHint:'Dress up and press "Save outfit" to build your wardrobe.',save:"Save outfit",namePlaceholder:"Outfit name...",apply:"Wear",delete:"Delete",share:"Share",shareTitle:"Outfit code",shareHint:"Anyone on this server can import this outfit with the code.",copy:"Copy code",copied:"Code copied!",import:"Import code",importPlaceholder:"Paste an outfit code...",importName:"Name for the imported outfit...",confirmDelete:"Delete this outfit?",confirmDeleteDesc:"This cannot be undone.",duplicate:"You already have an outfit with that name",saved:"Outfit saved"},dna:{title:"Look DNA",export:"Copy look DNA",exportHint:"A portable code with your full appearance.",import:"Paste look DNA",applied:"Look DNA applied",invalid:"Invalid DNA code",copied:"DNA copied to clipboard"},photo:{title:"Photo mode",pose:"Pose",lighting:"Lighting",shoot:"Take photo",exit:"Exit photo mode",taken:"Photo saved"},search:{placeholder:"Search sections, slots, tattoos...",empty:"Nothing found",go:"Open"},draft:{title:"Restore draft?",description:"You have an unsaved look from a previous session. Restore it?",restore:"Restore",discard:"Discard"},completeness:"Look progress",locks:"Randomizer locks",favorites:"Favorites",recent:"Recent",all:"All",theme:{title:"Theme Studio",subtitle:"Live-customize the editor look for the whole server.",presets:"Presets",custom:"Customization",preview:"Preview",apply:"Apply to server",saveAs:"Save as new theme",name:"Theme name...",delete:"Delete theme",applied:"Theme applied for everyone",saved:"Theme saved",exit:"Close studio",brandName:"Brand name",panelLeft:"Panel left",panelRight:"Panel right"},hairFade:"Fade",eyes:"Eyes",turnHints:"A / D or drag to rotate",showMore:"Show more",paymentDeclined:"Payment declined",saveFailed:"Could not save outfit",cam:{rotate:"Rotate",zoom:"Zoom",reset:"Reset"},browser:{overline:"Wardrobe",options:"options",variants:"Variants",apparel:"Apparel",accessory:"Accessory",back:"Back",remove:"Remove",locked:"Locked",none:"None"}}};function Sh(e,t){if(!t||typeof t!="object"||Array.isArray(t))return e;const n={...e};return Object.keys(t).forEach(r=>{const o=e[r],i=t[r];typeof i=="string"&&i.length>0?n[r]=i:i&&typeof i=="object"&&o&&typeof o=="object"?n[r]=Sh(o,i):i!=null&&o===void 0&&(n[r]=i)}),n}const Ch=$.exports.createContext(hc),qe=()=>$.exports.useContext(Ch),uy=({children:e})=>{const[t,n]=$.exports.useState(hc);return $.exports.useEffect(()=>{let r=!0;return ee.post("appearance_get_locales").then(o=>{r&&o&&n(Sh(hc,o))}),()=>{r=!1}},[]),l(Ch.Provider,{value:t,children:e})},_h="redline_prefs_v1",ql="redline_draft_v1",qn=(e,t)=>`${e}:${t}`,es={favorites:{},recents:{},gridMode:!0,pedFavorites:[],pedRecents:[]};let yo=null;function Pt(){if(yo)return yo;try{const e=localStorage.getItem(_h);yo=e?{...es,...JSON.parse(e)}:{...es}}catch{yo={...es}}return yo}function xo(){try{localStorage.setItem(_h,JSON.stringify(Pt()))}catch{}}const it={isFavorite(e,t){const n=Pt().favorites[e];return!!n&&n.indexOf(t)!==-1},toggleFavorite(e,t){const n=Pt(),r=n.favorites[e]||[],o=r.indexOf(t);return o===-1?n.favorites[e]=[...r,t]:n.favorites[e]=r.filter(i=>i!==t),xo(),o===-1},favoritesFor(e){return Pt().favorites[e]||[]},pushRecent(e,t,n=14){const r=Pt(),o=(r.recents[e]||[]).filter(i=>i!==t);o.unshift(t),r.recents[e]=o.slice(0,n),xo()},recentsFor(e){return Pt().recents[e]||[]},get gridMode(){return Pt().gridMode},set gridMode(e){Pt().gridMode=e,xo()},togglePedFavorite(e){const t=Pt(),n=t.pedFavorites.indexOf(e);return n===-1?t.pedFavorites.push(e):t.pedFavorites.splice(n,1),xo(),n===-1},pedFavorites(){return[...Pt().pedFavorites]},pushPedRecent(e,t=10){const n=Pt();n.pedRecents=[e,...n.pedRecents.filter(r=>r!==e)].slice(0,t),xo()},pedRecents(){return[...Pt().pedRecents]}},an={save(e){try{const t={savedAt:Date.now(),appearance:e};localStorage.setItem(ql,JSON.stringify(t))}catch{}},read(){try{const e=localStorage.getItem(ql);if(!e)return null;const t=JSON.parse(e);return!t||!t.appearance||!t.appearance.model?null:t}catch{return null}},clear(){try{localStorage.removeItem(ql)}catch{}}},pl=[{kind:"component",id:11,localeKey:"jackets",camera:"body",configKey:"jackets"},{kind:"component",id:8,localeKey:"shirt",camera:"body",configKey:"shirts"},{kind:"component",id:3,localeKey:"upperBody",camera:"body",configKey:"upperBody"},{kind:"component",id:4,localeKey:"lowerBody",camera:"legs",configKey:"lowerBody"},{kind:"component",id:6,localeKey:"shoes",camera:"feet",configKey:"shoes"},{kind:"component",id:1,localeKey:"mask",camera:"face",configKey:"masks"},{kind:"component",id:7,localeKey:"scarfAndChains",camera:"body",configKey:"scarfAndChains"},{kind:"component",id:9,localeKey:"bodyArmor",camera:"body",configKey:"bodyArmor"},{kind:"component",id:5,localeKey:"bags",camera:"body",configKey:"bags"},{kind:"component",id:10,localeKey:"decals",camera:"body",configKey:"decals"}],fl=[{kind:"prop",id:0,localeKey:"hats",camera:"face",configKey:"hats"},{kind:"prop",id:1,localeKey:"glasses",camera:"face",configKey:"glasses"},{kind:"prop",id:2,localeKey:"ear",camera:"face",configKey:"ear"},{kind:"prop",id:6,localeKey:"watches",camera:"body",configKey:"watches"},{kind:"prop",id:7,localeKey:"bracelets",camera:"body",configKey:"bracelets"}],yr=e=>JSON.parse(JSON.stringify(e)),dy=60,py=["mp_m_freemode_01","mp_f_freemode_01"],pi=e=>py.indexOf(e)!==-1,Ar=e=>e==="mp_m_freemode_01",Eh=$.exports.createContext({}),ut=()=>$.exports.useContext(Eh),fy=({children:e})=>{const t=qe(),[n,r]=$.exports.useState(!1),[o,i]=$.exports.useState(!0),[s,c]=$.exports.useState(null),[d,p]=$.exports.useState(null),[h,g]=$.exports.useState(null),[x,S]=$.exports.useState(null),[_,E]=$.exports.useState("editor"),[R,m]=$.exports.useState("ped"),[f,y]=$.exports.useState("default"),[w,k]=$.exports.useState([]),[C,z]=$.exports.useState(null),[P,H]=$.exports.useState(!1),[T,L]=$.exports.useState(0),Z=$.exports.useRef([]),[q,he]=$.exports.useState(new Set),[U,X]=$.exports.useState(!1),[G,F]=$.exports.useState(!1),[N,j]=$.exports.useState("default"),[re,I]=$.exports.useState([]),[V,W]=$.exports.useState({head:!0,body:!0,bottom:!0}),[ne,M]=$.exports.useState(!1),ce=$.exports.useRef(1),D=$.exports.useRef(null);D.current=h;const fe=$.exports.useCallback((A,O)=>{const K=ce.current++;k(J=>[...J.slice(-3),{id:K,tone:A,text:O}]),A==="error"&&Y.error(),window.setTimeout(()=>{k(J=>J.filter(de=>de.id!==K))},3600)},[]),ge=$.exports.useRef(0),se=$.exports.useCallback(A=>{const O=Z.current;L(K=>{const J=O.slice(0,K+1),de=JSON.stringify(A),Ue=J[J.length-1];if(Ue&&JSON.stringify(Ue)===de)return Z.current=J,J.length-1;const dt=Date.now();for(J.length>1&&dt-ge.current<450?J[J.length-1]=JSON.parse(de):J.push(JSON.parse(de)),ge.current=dt;J.length>dy;)J.shift();return Z.current=J,J.length-1})},[]),ae=$.exports.useCallback(A=>{Z.current=[yr(A)],L(0)},[]),le=$.exports.useCallback(A=>{g(A),se(A),an.save(A)},[se]),Ge=$.exports.useCallback(A=>{!A||p(O=>O&&{...O,components:O.components.map(K=>K.component_id===A.component_id?A:K)})},[]),pe=$.exports.useCallback(A=>{!A||p(O=>O&&{...O,props:O.props.map(K=>K.prop_id===A.prop_id?A:K)})},[]),Ne=$.exports.useCallback(A=>{y(A),ee.post("appearance_set_camera",A)},[]),ve=$.exports.useCallback(A=>{m(A),Y.whoosh(),Ne({ped:"default",headBlend:"face",faceFeatures:"face",headOverlays:"face",hair:"face",makeup:"face",components:"default",props:"default",tattoos:"body",outfits:"default"}[A])},[Ne]),Ie=$.exports.useCallback(async()=>{i(!0);try{const A=await ee.post("appearance_get_settings");A!=null&&A.appearanceSettings&&p(A.appearanceSettings);const O=await ee.post("appearance_get_data");if(O!=null&&O.appearanceData){c(O.config||null),g(O.appearanceData),S(yr(O.appearanceData)),ae(O.appearanceData);const K=an.read();K&&K.appearance.model===O.appearanceData.model&&M(!0)}}finally{i(!1)}},[ae]);$.exports.useEffect(()=>{ee.onEvent("appearance_display",()=>{r(!0),E("editor"),m("ped"),y("default"),X(!1),F(!1),j("default"),W({head:!0,body:!0,bottom:!0}),Ie()}),ee.onEvent("appearance_hide",()=>{r(!1),z(null),H(!1),g(null),S(null),c(null),Z.current=[],L(0)})},[]),$.exports.useEffect(()=>{if(!s)return;const A=[["ped",s.ped],["headBlend",s.headBlend],["faceFeatures",s.faceFeatures],["headOverlays",s.headOverlays],["hair",s.headOverlays],["makeup",s.headOverlays],["components",s.components],["props",s.props],["tattoos",s.tattoos]],O=A.find(([,K])=>K);O&&!A.find(([K,J])=>K===R&&J)&&m(O[0])},[s]);const Wn=$.exports.useCallback(async A=>{const O=await ee.post("appearance_change_model",A);O!=null&&O.appearanceData&&(p(O.appearanceSettings||null),g(O.appearanceData),se(O.appearanceData),it.pushPedRecent(A),Y.select())},[se]),De=$.exports.useCallback(A=>{const O=D.current;!O||(le({...O,headBlend:A}),ee.post("appearance_change_head_blend",A))},[le]),hr=$.exports.useCallback(A=>{const O=D.current;!O||(le({...O,faceFeatures:A}),ee.post("appearance_change_face_feature",A))},[le]),Vn=$.exports.useCallback(A=>{const O=D.current;!O||(le({...O,headOverlays:A}),ee.post("appearance_change_head_overlay",A))},[le]),yt=$.exports.useCallback(A=>{const O=D.current;!O||(le({...O,eyeColor:A}),ee.post("appearance_change_eye_color",A))},[le]),ie=$.exports.useCallback(async A=>{const O=D.current;if(!O)return;le({...O,hair:A}),it.pushRecent(`${qn("hair",2)}:${Ar(O.model)?"male":"female"}`,A.style);const K=await ee.post("appearance_change_hair",A);K&&p(J=>J&&{...J,hair:K})},[le]),ze=$.exports.useCallback(async(A,O,K)=>{const J=D.current;if(!J)return;const de={component_id:A,drawable:O,texture:K};le({...J,components:J.components.map(dt=>dt.component_id===A?de:dt)}),it.pushRecent(`${qn("component",A)}:${Ar(J.model)?"male":"female"}`,O);const Ue=await ee.post("appearance_change_component",de);Ge(Ue)},[le,Ge]),io=$.exports.useCallback(async(A,O,K)=>{const J=D.current;if(!J)return;const de={prop_id:A,drawable:O,texture:K};le({...J,props:J.props.map(dt=>dt.prop_id===A?de:dt)}),O>=0&&it.pushRecent(`${qn("prop",A)}:${Ar(J.model)?"male":"female"}`,O);const Ue=await ee.post("appearance_change_prop",de);pe(Ue)},[le,pe]),ao=$.exports.useCallback(async A=>{const O=D.current;if(!O)return;const K=A.zone,J=O.tattoos[K]?[...O.tattoos[K]]:[];if(J.find(dt=>dt.name===A.name))return;const de={...O.tattoos,[K]:[...J,A]};await ee.post("appearance_apply_tattoo",{tattoo:A,updatedTattoos:de})?(le({...O,tattoos:de}),Y.confirm()):(fe("error",t.v2.paymentDeclined),ee.post("appearance_preview_tattoo",{data:O.tattoos,tattoo:null}))},[le,fe,t]),Gt=$.exports.useCallback(A=>{const O=D.current;!O||ee.post("appearance_preview_tattoo",{data:O.tattoos,tattoo:A})},[]),Jh=$.exports.useCallback(A=>{const O=D.current;if(!O)return;const K=(O.tattoos[A.zone]||[]).filter(de=>de.name!==A.name),J={...O.tattoos,[A.zone]:K};le({...O,tattoos:J}),ee.post("appearance_delete_tattoo",J)},[le]),qh=$.exports.useCallback(()=>{const A=D.current;if(!A)return;const O={};Object.keys(A.tattoos).forEach(K=>{O[K]=K==="ZONE_HAIR"?A.tattoos[K]:[]}),le({...A,tattoos:O}),ee.post("appearance_delete_tattoo",O)},[le]),e1=$.exports.useCallback(A=>{const O=D.current,K=d;if(!O||!K)return;const de=(K.tattoos.items.ZONE_HAIR||[])[A],Ue={...O.tattoos,ZONE_HAIR:de?[de]:[]};le({...O,tattoos:Ue}),ee.post("appearance_apply_tattoo",Ue)},[le,d]),lo=$.exports.useCallback(async(A,O)=>{const K=await ee.post("appearance_apply_full",A);g(yr(A)),K!=null&&K.appearanceSettings&&p(K.appearanceSettings),O!=null&&O.silent||(se(A),an.save(A))},[se]),t1=T>0,n1=T<Z.current.length-1,r1=$.exports.useCallback(()=>{if(T<=0)return;const A=Z.current[T-1];L(T-1),Y.tick();const O=yr(A);g(O),an.save(O),ee.post("appearance_apply_full",O).then(K=>{K!=null&&K.appearanceSettings&&p(K.appearanceSettings)})},[T]),o1=$.exports.useCallback(()=>{if(T>=Z.current.length-1)return;const A=Z.current[T+1];L(T+1),Y.tick();const O=yr(A);g(O),an.save(O),ee.post("appearance_apply_full",O).then(K=>{K!=null&&K.appearanceSettings&&p(K.appearanceSettings)})},[T]),i1=$.exports.useCallback(A=>{he(O=>{const K=new Set(O);return K.has(A)?K.delete(A):K.add(A),K}),Y.tick()},[]),a1=$.exports.useCallback(async A=>{const O=D.current,K=d;if(!O||!K||!s)return;const J=yr(O),de=(be,Ze)=>Math.floor(Math.random()*(Ze-be+1))+be,Ue=(be,Ze)=>Math.random()*(Ze-be)+be,dt=A==="all"||A==="face",S1=A==="all"||A==="clothes",yl=pi(O.model);if(dt&&yl&&s.headBlend&&!q.has("section:headBlend")&&(J.headBlend={...J.headBlend,shapeFirst:de(0,45),shapeSecond:de(0,45),skinFirst:de(0,45),skinSecond:de(0,45),shapeMix:Math.round(Ue(.2,.8)*10)/10,skinMix:Math.round(Ue(.2,.8)*10)/10}),dt&&yl&&s.faceFeatures&&!q.has("section:faceFeatures")){const be=J.faceFeatures;Object.keys(be).forEach(Ze=>{be[Ze]=Math.round(Ue(-.6,.6)*10)/10})}if(dt&&yl&&s.headOverlays&&!q.has("section:hair")){const be=K.hair;let Ze=de(be.style.min,be.style.max),gr=0;for(;be.blacklist.drawables.indexOf(Ze)!==-1&&gr<40;)Ze=de(be.style.min,be.style.max),gr+=1;be.blacklist.drawables.indexOf(Ze)===-1&&(J.hair={...J.hair,style:Ze,color:be.color.items.length?de(0,be.color.items.length-1):0,highlight:be.highlight.items.length?de(0,be.highlight.items.length-1):0})}S1&&s.components&&pl.forEach(be=>{if(!s.componentConfig[be.configKey]||be.id===7&&s.hasTracker||q.has(qn("component",be.id)))return;const Ze=K.components.find($l=>$l.component_id===be.id);if(!Ze)return;let gr=de(Ze.drawable.min,Ze.drawable.max),Fu=0;for(;Ze.blacklist.drawables.indexOf(gr)!==-1&&Fu<40;)gr=de(Ze.drawable.min,Ze.drawable.max),Fu+=1;const xl=J.components.find($l=>$l.component_id===be.id);xl&&(xl.drawable=gr,xl.texture=0)}),await lo(J),Y.confirm()},[d,s,q,lo]),l1=$.exports.useCallback(A=>{X(O=>{if(O===A)return O;const K=D.current;return ee.post("appearance_preview_original",{enabled:A,current:A?void 0:K||void 0}),A})},[]),s1=$.exports.useCallback(()=>{F(A=>(ee.post("appearance_turntable",{enabled:!A}),!A)),Y.tick()},[]),c1=$.exports.useCallback(A=>{j(A),ee.post("appearance_set_light",{preset:A}),Y.tick()},[]),u1=$.exports.useCallback(async()=>{const A=await ee.post("appearance_get_outfits");A!=null&&A.outfits&&I(A.outfits)},[]),d1=$.exports.useCallback(async A=>{const O=await ee.post("appearance_apply_outfit",{id:A});O!=null&&O.appearanceData&&(g(O.appearanceData),O.appearanceSettings&&p(O.appearanceSettings),se(O.appearanceData),Y.confirm())},[se]),p1=$.exports.useCallback(async A=>{const O=await ee.post("appearance_save_outfit",{name:A});return O!=null&&O.ok?(O.outfits&&I(O.outfits),fe("success",t.v2.outfits.saved),Y.confirm(),!0):(fe("error",(O==null?void 0:O.reason)==="duplicate"?t.v2.outfits.duplicate:t.v2.saveFailed),!1)},[fe,t]),f1=$.exports.useCallback(async A=>{const O=await ee.post("appearance_delete_outfit",{id:A});O!=null&&O.outfits&&I(O.outfits)},[]),h1=$.exports.useCallback(async A=>{const O=await ee.post("appearance_generate_outfit_code",{id:A});return(O==null?void 0:O.code)||null},[]),g1=$.exports.useCallback(async(A,O)=>{const K=await ee.post("appearance_import_outfit_code",{name:A,code:O});return K!=null&&K.ok?(K.outfits&&I(K.outfits),fe("success","Outfit imported"),!0):(fe("error","Invalid outfit code"),!1)},[fe]),m1=$.exports.useCallback(()=>{const A=D.current;!A||(Y.confirm(),ee.post("appearance_save",A).then(()=>{an.clear()}))},[]),v1=$.exports.useCallback(()=>{an.clear(),ee.post("appearance_exit")},[]),y1=$.exports.useCallback((A,O)=>{const K=D.current;!K||(W(J=>({...J,[A]:O})),O?ee.post("appearance_wear_clothes",{data:K,key:A}):ee.post("appearance_remove_clothes",A))},[]),x1=$.exports.useCallback(async()=>{const A=an.read();M(!1),A&&(await lo(A.appearance),fe("success","Draft restored"))},[lo,fe]),$1=$.exports.useCallback(()=>{M(!1),an.clear()},[]),w1=$.exports.useMemo(()=>h&&Ar(h.model)?"male":"female",[h]),k1=$.exports.useMemo(()=>{if(!h||!x)return 0;let A=0,O=0;const K=(J,de)=>{O+=1,JSON.stringify(J)!==JSON.stringify(de)&&(A+=1)};return K(h.model,x.model),K(h.headBlend,x.headBlend),K(h.faceFeatures,x.faceFeatures),K(h.headOverlays,x.headOverlays),K(h.hair,x.hair),K(h.eyeColor,x.eyeColor),h.components.forEach(J=>{const de=x.components.find(Ue=>Ue.component_id===J.component_id);K(J,de)}),h.props.forEach(J=>{const de=x.props.find(Ue=>Ue.prop_id===J.prop_id);K(J,de)}),K(h.tattoos,x.tattoos),O===0?0:Math.round(A/O*100)},[h,x]),b1={visible:n,loading:o,config:s,settings:d,data:h,storedData:x,view:_,setView:E,section:R,setSection:ve,camera:f,setCamera:Ne,toasts:w,pushToast:fe,modal:C,setModal:z,searchOpen:P,setSearchOpen:H,canUndo:t1,canRedo:n1,undo:r1,redo:o1,historyCount:Z.current.length,locks:q,toggleLock:i1,comparing:U,setComparing:l1,turntable:G,toggleTurntable:s1,light:N,setLight:c1,changeModel:Wn,changeHeadBlend:De,changeFaceFeature:hr,changeHeadOverlay:Vn,changeEyeColor:yt,changeHair:ie,changeComponent:ze,changeProp:io,applyTattoo:ao,previewTattoo:Gt,deleteTattoo:Jh,deleteAllTattoos:qh,changeHairFade:e1,applyFull:lo,randomize:a1,outfits:re,refreshOutfits:u1,applyOutfit:d1,saveOutfit:p1,deleteOutfit:f1,generateOutfitCode:h1,importOutfitCode:g1,save:m1,exit:v1,wearClothes:y1,clothesState:V,thumbGender:w1,completeness:k1,draftAvailable:ne,restoreDraft:x1,dismissDraft:$1};return l(Eh.Provider,{value:b1,children:e})},cp=.88,a=e=>`calc(((${e/1920*100*cp}vw) + (${e/1080*100*cp}vh)) / 2)`,te=(e,t=!1)=>({size:r=20,strokeWidth:o=1.7,style:i,className:s})=>l("svg",{width:r,height:r,viewBox:"0 0 24 24",fill:t?"currentColor":"none",stroke:t?"none":"currentColor",strokeWidth:o,strokeLinecap:"round",strokeLinejoin:"round",style:i,className:s,children:e}),zh=te(b(oe,{children:[l("circle",{cx:"12",cy:"7.4",r:"3.4"}),l("path",{d:"M5.2 20.2c.8-4 3.4-6 6.8-6s6 2 6.8 6"})]})),Jr=te(b(oe,{children:[l("path",{d:"M7 3c0 5 10 7 10 12"}),l("path",{d:"M17 3c0 5-10 7-10 12"}),l("path",{d:"M7 15c0 2.4.8 4.2 2 6"}),l("path",{d:"M17 15c0 2.4-.8 4.2-2 6"}),l("path",{d:"M8.2 6.5h7.6"}),l("path",{d:"M8.2 17.5h7.6"})]})),qr=te(b(oe,{children:[l("path",{d:"M12 3.5c4.7 0 7.5 3 7.5 7.2 0 5-3.2 9.8-7.5 9.8s-7.5-4.8-7.5-9.8C4.5 6.5 7.3 3.5 12 3.5Z"}),l("path",{d:"M9 11h.01M15 11h.01",strokeWidth:2.4}),l("path",{d:"M10 15.5c1.3.9 2.7.9 4 0"})]})),Mu=te(b(oe,{children:[l("path",{d:"M12 3.6s6 6.2 6 10.4a6 6 0 0 1-12 0C6 9.8 12 3.6 12 3.6Z"}),l("path",{d:"M9.4 14.5a2.7 2.7 0 0 0 2.4 2.6"})]})),Mh=te(b(oe,{children:[l("path",{d:"M5.5 15.5C5.5 8 8 4.5 12 4.5s6.5 3.5 6.5 11"}),l("path",{d:"M5.5 15.5c0 2.4-.6 3.6-1.5 4.5 2 .6 3.7.2 4.7-1"}),l("path",{d:"M18.5 15.5c0 2.4.6 3.6 1.5 4.5-2 .6-3.7.2-4.7-1"}),l("path",{d:"M8.8 19.8c1 .8 2 1.2 3.2 1.2s2.2-.4 3.2-1.2"})]})),Tu=te(b(oe,{children:[l("path",{d:"M14.5 3.5l6 6-9.4 9.4a2.5 2.5 0 0 1-1.5.7l-4.2.5.5-4.2c.07-.55.32-1.07.7-1.5l7.9-7.9Z"}),l("path",{d:"M12.5 5.5l6 6"}),l("path",{d:"M5.6 16.4l2 2"})]})),In=te(l(oe,{children:l("path",{d:"M8.5 4.5 4 7.5l1.8 3.4 2-1V20h8.4v-10l2 1L20 7.5l-4.5-3c-.7 1.3-2 2-3.5 2s-2.8-.7-3.5-2Z"})})),ei=te(b(oe,{children:[l("circle",{cx:"7",cy:"14.5",r:"3.2"}),l("circle",{cx:"17",cy:"14.5",r:"3.2"}),l("path",{d:"M10.2 14.5c.6-1 3-1 3.6 0"}),l("path",{d:"M3.8 14.5 3 8.5l2-3M20.2 14.5l.8-6-2-3"})]})),ti=te(b(oe,{children:[l("path",{d:"M12 3.5v4"}),l("path",{d:"M9.5 5l5 0"}),l("path",{d:"M12 7.5c-3 3-4.5 5.2-4.5 8a4.5 4.5 0 0 0 9 0c0-2.8-1.5-5-4.5-8Z"}),l("path",{d:"M12 13.5v3.5",strokeWidth:2.2})]})),ni=te(b(oe,{children:[l("path",{d:"M12 4.2a1.6 1.6 0 1 1 1.6-1.6"}),l("path",{d:"M12 4.2 3.4 10c-.9.6-.5 2 .6 2h16c1.1 0 1.5-1.4.6-2L12 4.2Z"}),l("path",{d:"M6.5 12v8.5h11V12"}),l("path",{d:"M12 12v8.5"})]})),Pu=te(b(oe,{children:[l("path",{d:"M4 8h3l1.6-2.4h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z"}),l("circle",{cx:"12",cy:"13.4",r:"3.4"})]})),No=te(b(oe,{children:[l("rect",{x:"4",y:"4",width:"16",height:"16",rx:"3.5"}),l("path",{d:"M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01",strokeWidth:2.6})]})),Th=te(b(oe,{children:[l("path",{d:"M7.5 5 4 8.5 7.5 12"}),l("path",{d:"M4 8.5h9.5a6 6 0 0 1 0 12H9"})]})),hy=te(b(oe,{children:[l("path",{d:"M16.5 5 20 8.5 16.5 12"}),l("path",{d:"M20 8.5h-9.5a6 6 0 0 0 0 12H15"})]})),rr=te(b(oe,{children:[l("circle",{cx:"10.8",cy:"10.8",r:"6.3"}),l("path",{d:"m15.5 15.5 5 5"})]})),Ph=te(b(oe,{children:[l("ellipse",{cx:"12",cy:"15.5",rx:"8",ry:"3.4"}),l("path",{d:"M12 12.1V3.8"}),l("path",{d:"M8.8 6.4 12 3.4l3.2 3"})]})),gy=te(b(oe,{children:[l("path",{d:"M12 3v18",strokeDasharray:"2.5 2.6"}),l("path",{d:"M8.5 6.5 4 12l4.5 5.5"}),l("path",{d:"M15.5 6.5 20 12l-4.5 5.5"})]})),my=te(b(oe,{children:[l("circle",{cx:"12",cy:"11",r:"4.4"}),l("path",{d:"M12 2.8v2M12 17.2v2M3.5 11h2M18.5 11h2M5.6 4.6l1.5 1.5M16.9 4.6l-1.5 1.5M5.6 17.4l1.5-1.5M16.9 17.4l-1.5-1.5"})]})),vy=te(b(oe,{children:[l("path",{d:"M9 4.5 5.5 8 9 11.5"}),l("path",{d:"M5.5 8h8a5.5 5.5 0 1 1-5.4 11.5"})]})),yy=te(b(oe,{children:[l("path",{d:"M15 4.5 18.5 8 15 11.5"}),l("path",{d:"M18.5 8h-8a5.5 5.5 0 1 0 5.4 11.5"})]})),ri=te(l("path",{d:"m12 3.6 2.5 5.2 5.7.7-4.2 4 1.1 5.6L12 16.4l-5.1 2.7 1.1-5.6-4.2-4 5.7-.7L12 3.6Z"})),Ou=te(l("path",{d:"m12 3.6 2.5 5.2 5.7.7-4.2 4 1.1 5.6L12 16.4l-5.1 2.7 1.1-5.6-4.2-4 5.7-.7L12 3.6Z"}),!0),gc=te(b(oe,{children:[l("rect",{x:"5.5",y:"10.5",width:"13",height:"9.5",rx:"2"}),l("path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"}),l("path",{d:"M12 14.2v2.2",strokeWidth:2.2})]})),Ea=te(l("path",{d:"m4.5 12.5 5 5L19.5 7"})),mc=te(l("path",{d:"M6 6l12 12M18 6 6 18"})),oi=te(l("path",{d:"M14.5 5.5 8 12l6.5 6.5"})),ii=te(l("path",{d:"M9.5 5.5 16 12l-6.5 6.5"})),xy=te(l("path",{d:"m5.5 9.5 6.5 6 6.5-6"})),$y=te(l("path",{d:"M12 5v14M5 12h14"})),eo=te(b(oe,{children:[l("path",{d:"M4.5 6.8h15"}),l("path",{d:"M9.5 6.5V4.8a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v1.7"}),l("path",{d:"M6.5 6.8 7.4 20a1 1 0 0 0 1 .9h7.2a1 1 0 0 0 1-.9l.9-13.2"}),l("path",{d:"M10 10.5v6M14 10.5v6"})]})),wy=te(b(oe,{children:[l("rect",{x:"8.5",y:"8.5",width:"12",height:"12",rx:"2"}),l("path",{d:"M15.5 8.5v-3a2 2 0 0 0-2-2h-8a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"})]})),up=te(b(oe,{children:[l("path",{d:"M12 3.5v11"}),l("path",{d:"m7.5 10.5 4.5 4.5 4.5-4.5"}),l("path",{d:"M4.5 17v2.5a1 1 0 0 0 1 1h13a1 1 0 0 0 1-1V17"})]})),ky=te(b(oe,{children:[l("circle",{cx:"6",cy:"12",r:"2.6"}),l("circle",{cx:"17.5",cy:"5.5",r:"2.6"}),l("circle",{cx:"17.5",cy:"18.5",r:"2.6"}),l("path",{d:"m8.4 10.7 6.8-4M8.4 13.3l6.8 4"})]})),Oh=te(b(oe,{children:[l("path",{d:"M5 3.5h11l3.5 3.5v12a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V5A1.5 1.5 0 0 1 5 3.5Z"}),l("path",{d:"M7.5 3.5v5h8v-5"}),l("circle",{cx:"12",cy:"14.5",r:"2.8"})]})),by=te(b(oe,{children:[l("path",{d:"M14.5 8V5.5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h8.5a1 1 0 0 0 1-1V16"}),l("path",{d:"M9.5 12H21"}),l("path",{d:"m17.5 8.5 3.5 3.5-3.5 3.5"})]})),Au=te(b(oe,{children:[l("path",{d:"M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z"}),l("circle",{cx:"12",cy:"12",r:"2.8"})]})),Sy=te(b(oe,{children:[l("circle",{cx:"12",cy:"12",r:"8.5"}),l("path",{d:"M12 11v5"}),l("path",{d:"M12 7.8h.01",strokeWidth:2.6})]})),Cy=te(b(oe,{children:[l("path",{d:"M12 4 2.8 19.5h18.4L12 4Z"}),l("path",{d:"M12 10v4"}),l("path",{d:"M12 17h.01",strokeWidth:2.6})]})),vc=te(b(oe,{children:[l("circle",{cx:"12",cy:"12",r:"4"}),l("path",{d:"M12 3v2M12 19v2M3 12h2M19 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M5.2 18.8l1.4-1.4M17.4 6.6l1.4-1.4"})]})),yc=te(l("path",{d:"M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"})),Ah=te(b(oe,{children:[l("path",{d:"M4 15.5a8 8 0 0 1 16 0"}),l("path",{d:"M2.5 19h19M6.5 21.5h11"}),l("path",{d:"M12 4v3M6 6.5l1.5 1.5M18 6.5l-1.5 1.5"})]})),Lh=te(b(oe,{children:[l("circle",{cx:"12",cy:"9",r:"3.6"}),l("path",{d:"M12 5.4V3M12 12.6c-3.4.6-5.5 2.6-5.8 6.4h11.6c-.3-3.8-2.4-5.8-5.8-6.4Z"}),l("path",{d:"M4 5.5 6 7M20 5.5 18 7"})]})),_y=te(b(oe,{children:[l("rect",{x:"7.2",y:"3.8",width:"9.6",height:"16.4",rx:"4.8"}),l("rect",{x:"11.1",y:"6.6",width:"1.8",height:"4",rx:"0.9",fill:"currentColor",stroke:"none"})]})),Ey=te(b(oe,{children:[l("circle",{cx:"12",cy:"12",r:"2.1",fill:"currentColor",stroke:"none"}),l("path",{d:"M19.5 12a7.5 7.5 0 1 1-2.9-5.95"}),l("path",{d:"M19.9 2.9v3.8h-3.8"})]})),Rh=te(b(oe,{children:[l("circle",{cx:"12",cy:"12",r:"4.6"}),l("path",{d:"M12 9.8V12l1.6 1.2"}),l("path",{d:"M9 7.8 9.6 3.5h4.8L15 7.8M9 16.2l.6 4.3h4.8l.6-4.3"})]})),Nh=te(b(oe,{children:[l("path",{d:"M10.5 3.5h3"}),l("path",{d:"M12 3.5v3.2"}),l("circle",{cx:"12",cy:"12.8",r:"5.6"}),l("circle",{cx:"12",cy:"12.8",r:"2.2"})]})),Fh=te(b(oe,{children:[l("ellipse",{cx:"12",cy:"12",rx:"7.5",ry:"5.6"}),l("ellipse",{cx:"12",cy:"12",rx:"4.6",ry:"3.2"}),l("path",{d:"M12 6.4v2M12 15.6v2",opacity:.5})]})),Ih=te(b(oe,{children:[l("path",{d:"M12 3.8 14 8l4.6.5-3.4 3.1.9 4.6L12 14l-4.1 2.2.9-4.6L5.4 8.5 10 8l2-4.2Z"}),l("circle",{cx:"12",cy:"11",r:"8.6",strokeDasharray:"2.4 3",opacity:.55})]})),Dh=te(b(oe,{children:[l("circle",{cx:"12",cy:"5.6",r:"2.6"}),l("path",{d:"M7 21c.4-6.2 2-8.8 5-8.8s4.6 2.6 5 8.8",opacity:.35}),l("path",{d:"M7 21c.4-6.2 2-8.8 5-8.8s4.6 2.6 5 8.8",strokeDasharray:"1 3"})]})),Bh=te(b(oe,{children:[l("circle",{cx:"12",cy:"5.6",r:"2.6",opacity:.35}),l("path",{d:"M8 9.5h8l-1 7H9l-1-7Z"}),l("path",{d:"M9.5 16.5 9 21M14.5 16.5l.5 4.5",opacity:.35})]})),jh=te(b(oe,{children:[l("circle",{cx:"12",cy:"4.6",r:"2.2",opacity:.3}),l("path",{d:"M8.5 8h7",opacity:.3}),l("path",{d:"M9 11h6l1.2 9.5h-2.9L12 14l-1.3 6.5H7.8L9 11Z"})]})),zy=te(b(oe,{children:[l("path",{d:"M4 15.5V9.8c2.6 1 4.6.6 6-1.3 1.6 2.6 4 3.9 7.2 4.4 1.7.3 2.8 1.3 2.8 2.6v1.7a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"}),l("path",{d:"M4 15.5c4.2 1.6 8.4 1.6 16 .8",opacity:.5})]})),My=`url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E")`,Lu=e=>`polygon(0 0, calc(100% - ${e}px) 0, 100% ${e}px, 100% 100%, 0 100%)`,xn=ye`
  background:
    linear-gradient(155deg, ${({theme:e})=>u(e.border,.05)} 0%, transparent 42%),
    linear-gradient(180deg, ${({theme:e})=>u(e.bgPanel,.9)} 0%, ${({theme:e})=>u(e.bgPanel,.82)} 100%);
  box-shadow:
    inset 0 1px 0 ${({theme:e})=>u(e.border,.12)},
    inset 1px 0 0 ${({theme:e})=>u(e.border,.05)},
    0 ${a(18)} ${a(50)} rgba(0, 0, 0, 0.45);
`,zt=v.div`
  position: relative;
  border-radius: ${a(14)};
  border: 1px solid ${({theme:e,$active:t})=>u(t?e.accent:e.border,t?.65:.08)};
  background:
    radial-gradient(70% 46% at 14% 0%, ${({theme:e})=>u(e.border,.06)} 0%, transparent 62%),
    linear-gradient(
      170deg,
      ${({theme:e})=>u(e.border,.055)} 0%,
      ${({theme:e})=>u(e.border,.018)} 100%
    );
  box-shadow: inset 0 1px 0 ${({theme:e})=>u(e.border,.1)};
  transition: border-color 0.18s ease, box-shadow 0.18s ease, transform 0.18s ease;

  ${({$interactive:e})=>e&&ye`
      cursor: pointer;
      &:hover {
        border-color: ${({theme:t})=>u(t.accent,.5)};
        transform: translateY(-1px);
      }
    `}

  ${({$active:e,theme:t})=>e&&ye`
      box-shadow:
        inset 0 1px 0 ${u(t.border,.06)},
        0 0 ${a(22)} ${u(t.accent,.22*t.glow)};
    `}
`,hl=v.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background-image: ${My};
  background-size: ${a(190)};
  opacity: ${({theme:e})=>e.noise?.05:0};
  z-index: 0;
`,za=({count:e=2,size:t=26,style:n})=>l(Ty,{style:n,children:Array.from({length:e}).map((r,o)=>l(Py,{style:{width:t,opacity:1-o*.4}},o))}),Ty=v.div`
  display: flex;
  gap: ${a(7)};
  align-items: center;
`,Py=v.div`
  height: ${a(3)};
  background: ${({theme:e})=>u(e.accent)};
  transform: skewX(-30deg);
  border-radius: 1px;
  box-shadow: 0 0 ${a(10)} ${({theme:e})=>u(e.accent,.5*e.glow)};
`,Oy=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(8)};
`,Ay=v.div`
  width: ${a(58)};
  height: ${a(4)};
  background: linear-gradient(90deg, ${({theme:e})=>u(e.accent)}, ${({theme:e})=>u(e.accent,0)});
  border-radius: 2px;
`,Hh=v.h1`
  font-size: ${a(34)};
  letter-spacing: ${a(2.5)};
  text-transform: uppercase;
  font-weight: 800;
  color: ${({theme:e})=>u(e.text)};
  line-height: 1.05;
`,Uh=v.p`
  font-size: ${a(13.5)};
  color: ${({theme:e})=>u(e.textMuted)};
  letter-spacing: 0.4px;
`,Ly=({title:e,subtitle:t})=>b(Oy,{children:[l(Ay,{}),l(Hh,{children:e}),t?l(Uh,{children:t}):null]}),Ve=v.div`
  font-size: ${a(12)};
  letter-spacing: ${a(2.2)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.textMuted)};
  display: flex;
  align-items: center;
  gap: ${a(9)};

  &::before {
    content: '';
    width: ${a(5)};
    height: ${a(5)};
    border-radius: 50%;
    flex-shrink: 0;
    background: ${({theme:e})=>u(e.accent)};
    box-shadow: 0 0 ${a(8)} ${({theme:e})=>u(e.accent,.55*e.glow)};
  }

  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: linear-gradient(90deg, ${({theme:e})=>u(e.border,.14)}, transparent);
  }
`,pn=v.div`
  font-size: ${a(12.5)};
  color: ${({theme:e})=>u(e.textMuted)};
  letter-spacing: 0.4px;
`,Ry=ye`
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 46%;
    left: 0;
    background: linear-gradient(105deg, transparent 0%, rgba(255, 255, 255, 0.12) 50%, transparent 100%);
    transform: translateX(-160%) skewX(-18deg);
    pointer-events: none;
  }
  &:hover::after {
    animation: rl-sheen 0.7s ease forwards;
  }
`,Re=v.button`
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${a(9)};
  border: none;
  cursor: pointer;
  letter-spacing: ${a(.6)};
  font-weight: 700;
  border-radius: 999px;
  transition: filter 0.15s ease, transform 0.12s ease, box-shadow 0.18s ease, background 0.18s ease, color 0.15s ease;

  ${({$size:e="md"})=>e==="sm"?ye`
          height: ${a(36)};
          padding: 0 ${a(17)};
          font-size: ${a(12.5)};
        `:e==="lg"?ye`
          height: ${a(54)};
          padding: 0 ${a(30)};
          font-size: ${a(15.5)};
        `:ye`
          height: ${a(44)};
          padding: 0 ${a(24)};
          font-size: ${a(13.5)};
        `}

  ${({$variant:e="secondary",theme:t})=>e==="primary"?ye`
        color: ${u(t.textOnAccent)};
        background:
          radial-gradient(90% 65% at 50% 0%, rgba(255, 255, 255, 0.2) 0%, transparent 60%),
          linear-gradient(135deg, ${u(t.accentHover)} 0%, ${u(t.accent)} 70%);
        box-shadow:
          inset 0 1px 0 rgba(255, 255, 255, 0.28),
          inset 0 -1px 0 rgba(0, 0, 0, 0.18),
          0 ${a(4)} ${a(16)} ${u(t.accent,.3*t.glow)};
        &:hover {
          filter: brightness(1.07);
          transform: translateY(-1px);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.28),
            inset 0 -1px 0 rgba(0, 0, 0, 0.18),
            0 ${a(7)} ${a(24)} ${u(t.accent,.45*t.glow)};
        }
      `:e==="danger"?ye`
        color: ${u(t.danger)};
        background: ${u(t.danger,.1)};
        box-shadow: inset 0 0 0 1px ${u(t.danger,.35)};
        &:hover {
          color: ${u(t.text)};
          background: ${u(t.danger,.22)};
        }
      `:e==="ghost"?ye`
        color: ${u(t.textMuted)};
        background: transparent;
        box-shadow: inset 0 0 0 1px ${u(t.border,.1)};
        &:hover {
          color: ${u(t.text)};
          background: ${u(t.surfaceAlt,.55)};
        }
      `:ye`
      color: ${u(t.text)};
      background:
        radial-gradient(90% 60% at 50% 0%, ${u(t.border,.07)} 0%, transparent 60%),
        ${u(t.surfaceAlt,.85)};
      box-shadow:
        inset 0 1px 0 ${u(t.border,.1)},
        inset 0 0 0 1px ${u(t.border,.08)};
      &:hover {
        transform: translateY(-1px);
        background:
          radial-gradient(90% 60% at 50% 0%, ${u(t.border,.09)} 0%, transparent 60%),
          ${u(t.surfaceActive,.95)};
        box-shadow:
          inset 0 1px 0 ${u(t.border,.12)},
          inset 0 0 0 1px ${u(t.accent,.4)};
      }
    `}

  ${({theme:e})=>e.sheen&&Ry}

  &:active {
    transform: translateY(1px) scale(0.985);
  }

  &:disabled {
    opacity: 0.45;
    pointer-events: none;
  }
`,Rt=v.button`
  position: relative;
  width: ${a(38)};
  height: ${a(38)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  border: none;
  border-radius: ${a(11)};
  color: ${({theme:e,$active:t,$danger:n})=>u(n?e.danger:t?e.textOnAccent:e.textMuted)};
  background: ${({theme:e,$active:t})=>t?`linear-gradient(180deg, ${u(e.accentHover)} 0%, ${u(e.accent)} 100%)`:u(e.border,.06)};
  box-shadow: ${({theme:e,$active:t})=>t?`inset 0 1px 0 rgba(255,255,255,0.3), 0 0 ${a(16)} ${u(e.accent,.45*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.1)}`};
  transition: all 0.16s ease;

  &:hover {
    color: ${({theme:e,$active:t,$danger:n})=>u(n?e.danger:t?e.textOnAccent:e.text)};
    transform: translateY(-1px);
    box-shadow: ${({theme:e,$active:t})=>t?`inset 0 1px 0 rgba(255,255,255,0.3), 0 0 ${a(20)} ${u(e.accent,.55*e.glow)}`:`inset 0 0 0 1px ${u(e.accent,.5)}`};
  }

  &:active {
    transform: scale(0.94);
  }
`,Ny=e=>{switch(e){case"bottom":return ye`
        top: calc(100% + ${a(9)});
        left: 50%;
        transform: translateX(-50%) scale(0.92);
      `;case"left":return ye`
        right: calc(100% + ${a(10)});
        top: 50%;
        transform: translateY(-50%) scale(0.92);
      `;case"right":return ye`
        left: calc(100% + ${a(10)});
        top: 50%;
        transform: translateY(-50%) scale(0.92);
      `;default:return ye`
        bottom: calc(100% + ${a(9)});
        left: 50%;
        transform: translateX(-50%) scale(0.92);
      `}},Fy=e=>e==="left"||e==="right"?"translateY(-50%) scale(1)":"translateX(-50%) scale(1)",Me=v.div`
  position: relative;
  display: inline-flex;

  &::before {
    content: attr(data-tip);
    position: absolute;
    ${({$placement:e,$below:t})=>Ny(e||(t?"bottom":"top"))};
    background: ${({theme:e})=>u(e.bgPanel,.98)};
    color: ${({theme:e})=>u(e.text)};
    border: 1px solid ${({theme:e})=>u(e.accent,.35)};
    padding: ${a(6)} ${a(11)};
    border-radius: ${({theme:e})=>e.radiusSmall};
    font-size: ${a(11.5)};
    letter-spacing: 0.6px;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.15s ease, transform 0.15s ease;
    z-index: 300;
  }

  &:hover::before {
    opacity: 1;
    transform: ${({$placement:e,$below:t})=>Fy(e||(t?"bottom":"top"))};
  }
`,dp=v.button`
  width: ${a(30)};
  height: ${a(30)};
  flex-shrink: 0;
  border: none;
  cursor: pointer;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>u(e.textMuted)};
  background: ${({theme:e})=>u(e.border,.06)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.border,.11)};
  transition: all 0.15s ease;

  &:hover {
    color: ${({theme:e})=>u(e.textOnAccent)};
    background: linear-gradient(150deg, ${({theme:e})=>u(e.accentHover)}, ${({theme:e})=>u(e.accent)});
    box-shadow: 0 0 ${a(12)} ${({theme:e})=>u(e.accent,.4*e.glow)};
    transform: scale(1.08);
  }

  &:active {
    transform: scale(0.9);
  }
`,Iy=v.div`
  display: flex;
  align-items: center;
  gap: ${a(8)};
  height: ${a(38)};
`,Dy=v.div`
  flex: 1;
  min-width: 0;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${a(5)};
  border-radius: 999px;
  background: ${({theme:e})=>u(e.border,.045)};
  box-shadow:
    inset 0 1px 0 ${({theme:e})=>u(e.border,.08)},
    inset 0 0 0 1px ${({theme:e})=>u(e.border,.07)};
`,By=v.input`
  width: ${a(56)};
  min-width: 0;
  border: none;
  outline: none;
  text-align: center;
  font-size: ${a(16.5)};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.5px;
  color: ${({theme:e})=>u(e.text)};
  background: transparent;
`,jy=v.span`
  display: flex;
  align-items: center;
  font-size: ${a(10.5)};
  font-weight: 700;
  color: ${({theme:e})=>u(e.textFaint)};
`,dr=({value:e,min:t,max:n,onChange:r,blacklist:o,showMax:i=!0})=>{const[s,c]=$.exports.useState(null),d=$.exports.useCallback(g=>!!o&&o.indexOf(g)!==-1,[o]),p=$.exports.useCallback(g=>{if(n<t)return;const x=n-t+1;let S=e;for(let _=0;_<x&&(S+=g,S>n&&(S=t),S<t&&(S=n),!!d(S));_+=1);S!==e&&!d(S)&&(Y.tick(),r(S))},[e,t,n,d,r]),h=$.exports.useCallback(()=>{if(s===null)return;const g=parseInt(s,10);if(c(null),Number.isNaN(g))return;const x=Math.max(t,Math.min(n,g));!d(x)&&x!==e&&r(x)},[s,t,n,e,d,r]);return b(Iy,{children:[l(dp,{type:"button",onClick:()=>p(-1),children:l(oi,{size:a(13)})}),b(Dy,{children:[l(By,{value:s!==null?s:String(e),onChange:g=>c(g.target.value.replace(/[^0-9-]/g,"")),onBlur:h,onKeyDown:g=>{g.key==="Enter"&&h(),g.stopPropagation()}}),i&&b(jy,{children:["/ ",n]})]}),l(dp,{type:"button",onClick:()=>p(1),children:l(ii,{size:a(13)})})]})},Hy=v.div`
  display: flex;
  align-items: center;
  gap: ${a(12)};
`,Uy=v.input`
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  height: ${a(6)};
  border-radius: 3px;
  outline: none;
  cursor: pointer;
  background: linear-gradient(
    90deg,
    ${({theme:e})=>u(e.accent)} 0%,
    ${({theme:e})=>u(e.accent)} ${({$pct:e})=>e}%,
    ${({theme:e})=>u(e.surfaceActive,.9)} ${({$pct:e})=>e}%,
    ${({theme:e})=>u(e.surfaceActive,.9)} 100%
  );
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.45);

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: ${a(17)};
    height: ${a(17)};
    border-radius: 50%;
    background: #fff;
    border: ${a(4.5)} solid ${({theme:e})=>u(e.accent)};
    box-shadow: 0 0 ${a(10)} ${({theme:e})=>u(e.accent,.45*e.glow)};
    transition: transform 0.12s ease;
  }

  &::-webkit-slider-thumb:hover {
    transform: scale(1.15);
  }
`,Wy=v.div`
  min-width: ${a(46)};
  text-align: right;
  font-size: ${a(13)};
  font-weight: 700;
  letter-spacing: 0.6px;
  color: ${({theme:e})=>u(e.text)};
  font-variant-numeric: tabular-nums;
`,xc=({value:e,min:t,max:n,step:r=1,onChange:o,format:i})=>{const s=n===t?0:(e-t)/(n-t)*100,c=$.exports.useRef(e);return b(Hy,{children:[l(Uy,{type:"range",min:t,max:n,step:r,value:e,$pct:s,onChange:d=>{const p=parseFloat(d.target.value);Math.abs(p-c.current)>(n-t)/24&&(Y.tick(),c.current=p),o(p)}}),l(Wy,{children:i?i(e):e.toFixed(r<1?1:0)})]})},gl=({label:e,...t})=>b("div",{style:{display:"flex",flexDirection:"column",gap:a(6)},children:[l(pn,{children:e}),l(xc,{...t})]}),Vy=v.div`
  display: flex;
  padding: ${a(4)};
  gap: ${a(4)};
  border-radius: 999px;
  background: ${({theme:e})=>u(e.bgPanel,.7)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.border,.07)};
`,Ky=v.button`
  flex: 1;
  border: none;
  cursor: pointer;
  height: ${a(32)};
  padding: 0 ${a(14)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${a(7)};
  border-radius: 999px;
  font-size: ${a(12)};
  font-weight: 700;
  letter-spacing: 0.5px;
  white-space: nowrap;
  color: ${({theme:e,$active:t})=>u(t?e.textOnAccent:e.textMuted)};
  background: ${({theme:e,$active:t})=>t?`linear-gradient(180deg, ${u(e.accentHover)}, ${u(e.accent)})`:"transparent"};
  box-shadow: ${({theme:e,$active:t})=>t?`0 0 ${a(14)} ${u(e.accent,.35*e.glow)}`:"none"};
  transition: all 0.16s ease;

  &:hover {
    color: ${({theme:e,$active:t})=>u(t?e.textOnAccent:e.text)};
  }
`;function ml({options:e,value:t,onChange:n}){return l(Vy,{children:e.map(r=>l(Ky,{type:"button",$active:r.value===t,onClick:()=>{r.value!==t&&(Y.select(),n(r.value))},children:r.label},r.value))})}const Yy=v.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(${a(30)}, 1fr));
  gap: ${a(7)};
`,Gy=v.button`
  aspect-ratio: 1;
  border-radius: ${a(7)};
  cursor: pointer;
  border: 2px solid ${({theme:e,$active:t})=>t?u(e.accent):"transparent"};
  outline: 1px solid ${({theme:e})=>u(e.border,.12)};
  background: rgb(${({$rgb:e})=>e});
  box-shadow: ${({theme:e,$active:t})=>t?`0 0 ${a(12)} ${u(e.accent,.55*e.glow)}`:"inset 0 1px 1px rgba(255,255,255,0.18)"};
  transition: transform 0.13s ease, border-color 0.13s ease;

  &:hover {
    transform: scale(1.14);
  }
`,to=({items:e,value:t,onChange:n})=>l(Yy,{children:e.map((r,o)=>l(Gy,{type:"button",$rgb:`${r[0]}, ${r[1]}, ${r[2]}`,$active:o===t,onClick:()=>{Y.tick(),n(o)}},o))}),Zy=v.button`
  width: ${a(46)};
  height: ${a(24)};
  border: none;
  border-radius: 999px;
  position: relative;
  cursor: pointer;
  background: ${({theme:e,$on:t})=>t?`linear-gradient(90deg, ${u(e.accent)}, ${u(e.accentHover)})`:u(e.surfaceActive,.9)};
  box-shadow: ${({theme:e,$on:t})=>t?`0 0 ${a(12)} ${u(e.accent,.4*e.glow)}`:"inset 0 1px 3px rgba(0,0,0,0.5)"};
  transition: background 0.18s ease, box-shadow 0.18s ease;

  &::after {
    content: '';
    position: absolute;
    top: ${a(3)};
    left: ${({$on:e})=>e?`calc(100% - ${a(21)})`:a(3)};
    width: ${a(18)};
    height: ${a(18)};
    border-radius: 50%;
    background: #fff;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
    transition: left 0.18s cubic-bezier(0.6, 0, 0.2, 1.4);
  }
`,Qy=({on:e,onChange:t})=>l(Zy,{type:"button",$on:e,onClick:()=>{Y.tick(),t(!e)}}),$t=v.span`
  display: inline-flex;
  align-items: center;
  gap: ${a(5)};
  height: ${a(22)};
  padding: 0 ${a(9)};
  border-radius: 999px;
  font-size: ${a(10.5)};
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  ${({theme:e,$tone:t="muted"})=>{const r={accent:e.accent,muted:e.textMuted,success:e.success,danger:e.danger}[t];return ye`
      color: ${u(r)};
      background: ${u(r,.12)};
      box-shadow: inset 0 0 0 1px ${u(r,.3)};
    `}}
`;v.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${a(24)};
  height: ${a(24)};
  padding: 0 ${a(7)};
  border-radius: ${a(5)};
  font-size: ${a(11)};
  font-weight: 800;
  color: ${({theme:e})=>u(e.text)};
  background: linear-gradient(180deg, ${({theme:e})=>u(e.surfaceActive)}, ${({theme:e})=>u(e.surface)});
  box-shadow:
    inset 0 1px 0 ${({theme:e})=>u(e.border,.14)},
    0 2px 0 rgba(0, 0, 0, 0.45);
`;v.div`
  width: ${({$w:e})=>e||"100%"};
  height: ${({$h:e})=>e||a(16)};
  border-radius: ${({$r:e,theme:t})=>e||t.radiusSmall};
  background: linear-gradient(
    90deg,
    ${({theme:e})=>u(e.surfaceAlt,.6)} 25%,
    ${({theme:e})=>u(e.surfaceActive,.9)} 42%,
    ${({theme:e})=>u(e.surfaceAlt,.6)} 60%
  );
  background-size: 840px 100%;
  animation: rl-shimmer 1.3s linear infinite;
`;const vl=v.div`
  width: ${({$size:e=26})=>a(e)};
  height: ${({$size:e=26})=>a(e)};
  border-radius: 50%;
  border: ${a(3)} solid ${({theme:e})=>u(e.accent,.18)};
  border-top-color: ${({theme:e})=>u(e.accent)};
  animation: rl-spin 0.7s linear infinite;
`,Xy=({pct:e,size:t=44,label:n})=>{const o=2*Math.PI*15.9,i=Math.max(0,Math.min(100,e));return b(Jy,{style:{width:a(t),height:a(t)},"data-tip":n,children:[b("svg",{viewBox:"0 0 36 36",style:{width:"100%",height:"100%",transform:"rotate(-90deg)"},children:[l(qy,{cx:"18",cy:"18",r:15.9}),l(ex,{cx:"18",cy:"18",r:15.9,strokeDasharray:`${i/100*o} ${o}`})]}),l(tx,{children:Math.round(i)})]})},Jy=v.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
`,qy=v.circle`
  fill: none;
  stroke: ${({theme:e})=>u(e.surfaceActive,.9)};
  stroke-width: 3.4;
`,ex=v.circle`
  fill: none;
  stroke: ${({theme:e})=>u(e.accent)};
  stroke-width: 3.4;
  stroke-linecap: round;
  transition: stroke-dasharray 0.5s ease;
  filter: drop-shadow(0 0 3px ${({theme:e})=>u(e.accent,.6*e.glow)});
`,tx=v.span`
  position: absolute;
  font-size: ${a(11)};
  font-weight: 800;
  color: ${({theme:e})=>u(e.text)};
`,nx=v.div`
  display: flex;
  align-items: center;
  gap: ${a(9)};
  height: ${a(40)};
  padding: 0 ${a(13)};
  border-radius: ${({theme:e})=>e.radiusSmall};
  background: ${({theme:e})=>u(e.bgPanel,.72)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.border,.09)};
  color: ${({theme:e})=>u(e.textFaint)};
  transition: box-shadow 0.16s ease;

  &:focus-within {
    box-shadow:
      inset 0 0 0 1px ${({theme:e})=>u(e.accent,.6)},
      0 0 ${a(14)} ${({theme:e})=>u(e.accent,.2*e.glow)};
  }

  input {
    flex: 1;
    min-width: 0;
    border: none;
    outline: none;
    background: transparent;
    font-size: ${a(13)};
    letter-spacing: 0.4px;
    color: ${({theme:e})=>u(e.text)};

    &::placeholder {
      color: ${({theme:e})=>u(e.textFaint)};
    }
  }
`,er=({value:e,onChange:t,placeholder:n,autoFocus:r,icon:o})=>b(nx,{children:[o,l("input",{value:e,placeholder:n,autoFocus:r,onChange:i=>t(i.target.value),onKeyDown:i=>i.stopPropagation()})]}),lt=v.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e=14})=>a(e)};
`,wt=v.div`
  display: flex;
  align-items: center;
  gap: ${({$gap:e=10})=>a(e)};
  ${({$wrap:e})=>e&&"flex-wrap: wrap;"}
  ${({$between:e})=>e&&"justify-content: space-between;"}
`,rn=({icon:e,title:t,hint:n})=>b(rx,{children:[e,l("span",{children:t}),n?l("small",{children:n}):null]}),rx=v.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${a(9)};
  padding: ${a(34)} ${a(16)};
  color: ${({theme:e})=>u(e.textFaint)};
  text-align: center;

  span {
    font-size: ${a(14)};
    letter-spacing: 0.6px;
    color: ${({theme:e})=>u(e.textMuted)};
  }

  small {
    font-size: ${a(12)};
  }
`,ox=v.div`
  position: fixed;
  inset: 0;
  z-index: 400;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(90% 90% at 50% 50%, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.8) 100%);
  animation: rl-fade-in 0.2s ease both;
`,ix=v.div`
  position: relative;
  width: ${a(430)};
  padding: ${a(26)} ${a(28)};
  border-radius: ${({theme:e})=>e.radiusLarge};
  border: 1px solid ${({theme:e})=>u(e.accent,.28)};
  ${xn};
  animation: rl-pop 0.28s cubic-bezier(0.34, 1.3, 0.64, 1) both;
  overflow: hidden;
`,ax=v.h2`
  position: relative;
  margin-top: ${a(12)};
  font-size: ${a(22)};
  letter-spacing: ${a(1.8)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.text)};
  z-index: 1;
`,lx=v.p`
  position: relative;
  margin-top: ${a(8)};
  font-size: ${a(13.5)};
  line-height: 1.55;
  color: ${({theme:e})=>u(e.textMuted)};
  z-index: 1;
`,sx=v.div`
  position: relative;
  display: flex;
  gap: ${a(10)};
  margin-top: ${a(22)};
  z-index: 1;

  > * {
    flex: 1;
  }
`,Br=({title:e,description:t,acceptLabel:n,declineLabel:r,onAccept:o,onDecline:i,danger:s,children:c})=>l(ox,{onMouseDown:d=>d.target===d.currentTarget&&i(),children:b(ix,{children:[l(hl,{}),l(za,{}),l(ax,{children:e}),l(lx,{children:t}),c,b(sx,{children:[l(Re,{$variant:"ghost",onClick:i,children:r}),l(Re,{$variant:s?"danger":"primary",onClick:o,children:n})]})]})}),cx=v.div`
  position: fixed;
  top: ${a(24)};
  right: ${a(24)};
  display: flex;
  flex-direction: column;
  gap: ${a(9)};
  z-index: 500;
  pointer-events: none;
`,ux=v.div`
  display: flex;
  align-items: center;
  gap: ${a(10)};
  min-width: ${a(220)};
  max-width: ${a(340)};
  padding: ${a(11)} ${a(15)};
  border-radius: ${({theme:e})=>e.radiusSmall};
  font-size: ${a(13)};
  letter-spacing: 0.4px;
  color: ${({theme:e})=>u(e.text)};
  background: linear-gradient(180deg, ${({theme:e})=>u(e.surfaceAlt,.98)}, ${({theme:e})=>u(e.bgPanel,.98)});
  border-left: ${a(3)} solid
    ${({theme:e,$tone:t})=>u(t==="success"?e.success:t==="error"?e.danger:e.accent)};
  box-shadow: 0 ${a(8)} ${a(28)} rgba(0, 0, 0, 0.5);
  animation: rl-slide-right 0.3s cubic-bezier(0.3, 1.2, 0.5, 1) both;

  svg {
    flex-shrink: 0;
    color: ${({theme:e,$tone:t})=>u(t==="success"?e.success:t==="error"?e.danger:e.accent)};
  }
`,dx=()=>{const{toasts:e}=ut();return l(cx,{children:e.map(t=>b(ux,{$tone:t.tone,children:[t.tone==="success"?l(Ea,{size:a(15)}):t.tone==="error"?l(Cy,{size:a(15)}):l(Sy,{size:a(15)}),t.text]},t.id))})},Oi={freemode:"Freemode",citizens:"Citizens",unique:"Unique",animals:"Animals"},ts=["a_c_","a_m_","a_f_","mp_","u_m_","u_f_","s_m_","s_f_","ig_","csb_"],pp={mp_m_freemode_01:"Male",mp_f_freemode_01:"Female"},px=e=>{let t=e.toLowerCase();if(pp[t])return pp[t];for(let n=0;n<ts.length;n+=1)if(t.indexOf(ts[n])===0){t=t.slice(ts[n].length);break}return t.split("_").filter(n=>n.length>0).map(n=>n.charAt(0).toUpperCase()+n.slice(1)).join(" ")},fp=v.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: ${a(10)};
`,fx=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(10)};
  animation: rl-fade-up 0.4s ease both;
`,hx=v(zt)`
  padding: ${({$big:e})=>e?`${a(13)} ${a(13)}`:`${a(10)} ${a(11)}`};
  display: flex;
  flex-direction: ${({$col:e})=>e?"column":"row"};
  align-items: ${({$col:e})=>e?"stretch":"center"};
  gap: ${a(9)};
  overflow: hidden;
  animation: rl-fade-up 0.35s ease both;
`,gx=v.div`
  display: flex;
  align-items: center;
  gap: ${a(8)};
  min-width: 0;
`,mx=e=>`https://docs.fivem.net/peds/${e.toLowerCase()}.webp`,vx=v.div`
  position: relative;
  height: ${({$big:e})=>a(e?150:112)};
  display: flex;
  align-items: flex-end;
  justify-content: center;
  overflow: hidden;
  border-radius: ${a(10)};
  background: radial-gradient(58% 26% at 50% 97%, rgba(0, 0, 0, 0.45) 0%, transparent 75%);

  img {
    max-height: 97%;
    max-width: 100%;
    object-fit: contain;
    opacity: 0;
    transition: opacity 0.3s ease;
    filter: drop-shadow(0 ${a(5)} ${a(9)} rgba(0, 0, 0, 0.5));

    &.rl-loaded {
      opacity: 1;
    }
  }
`,yx=v.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    transparent 30%,
    ${({theme:e})=>u(e.border,.07)} 50%,
    transparent 70%
  );
  background-size: 220% 100%;
  animation: rl-shimmer 1.15s linear infinite;
`,xx=({model:e,big:t})=>{const[n,r]=$.exports.useState(!1),[o,i]=$.exports.useState(!1);return o?null:b(vx,{$big:t,children:[!n&&l(yx,{}),l("img",{src:mx(e),alt:"",loading:"lazy",draggable:!1,className:n?"rl-loaded":void 0,onLoad:()=>r(!0),onError:()=>i(!0)})]})},$x=v.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${a(3)};
`,wx=v.span`
  font-size: ${({$big:e})=>a(e?15.5:13)};
  font-weight: 700;
  letter-spacing: ${({$big:e})=>e?"0.8px":"0.5px"};
  ${({$big:e})=>e?"text-transform: uppercase;":""}
  color: ${({theme:e})=>u(e.text)};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,kx=v.span`
  font-size: ${a(10)};
  letter-spacing: 0.6px;
  color: ${({theme:e})=>u(e.textFaint)};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,bx=v.button`
  flex-shrink: 0;
  width: ${a(28)};
  height: ${a(28)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: pointer;
  border-radius: ${a(6)};
  color: ${({theme:e,$on:t})=>u(t?e.warning:e.textFaint)};
  background: ${({theme:e,$on:t})=>t?u(e.warning,.12):"transparent"};
  box-shadow: ${({theme:e,$on:t})=>t?`inset 0 0 0 1px ${u(e.warning,.35)}`:"none"};
  transition: all 0.14s ease;
  z-index: 1;

  &:hover {
    color: ${({theme:e,$on:t})=>u(t?e.warning:e.text)};
    transform: scale(1.12);
  }
`,Sx=v.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: inherit;
  background: ${({theme:e})=>u(e.bgPanel,.6)};
  z-index: 2;
  animation: rl-fade-in 0.15s ease both;
`,Cx=()=>{const e=ut(),t=qe(),[n,r]=$.exports.useState(""),[o,i]=$.exports.useState("all"),[s,c]=$.exports.useState(null),[d,p]=$.exports.useState(0),h=e.settings?e.settings.ped.model.items:[],g=e.data?e.data.model:"",x=$.exports.useMemo(()=>it.pedFavorites(),[d]),S=$.exports.useMemo(()=>it.pedRecents(),[d,g]),_=n.trim().toLowerCase(),E=_.length>0||o!=="all",R=$.exports.useMemo(()=>{let w;return o==="fav"?w=h.filter(k=>x.indexOf(k)!==-1):o==="recent"?w=S.filter(k=>h.indexOf(k)!==-1):w=h,_&&(w=w.filter(k=>k.toLowerCase().indexOf(_)!==-1)),w},[h,o,x,S,_]),m=$.exports.useMemo(()=>{const w=[],k=[],C=[],z=[];return h.forEach(P=>{const H=P.toLowerCase();H.indexOf("mp_")===0?w.push(P):H.indexOf("a_c_")===0?z.push(P):H.indexOf("u_")===0||H.indexOf("ig_")===0||H.indexOf("csb_")===0?C.push(P):k.push(P)}),[{id:"freemode",label:Oi.freemode,models:w,big:!0},{id:"citizens",label:Oi.citizens,models:k},{id:"unique",label:Oi.unique,models:C},{id:"animals",label:Oi.animals,models:z}].filter(P=>P.models.length>0)},[h]),f=async w=>{if(!(s!==null||w===g)){c(w);try{await e.changeModel(w)}finally{c(null)}}},y=(w,k,C)=>{const z=x.indexOf(w)!==-1,P=w.toLowerCase().indexOf("a_c_")!==0;return b(hx,{$interactive:!0,$active:w===g,$big:C,$col:P,style:{animationDelay:`${Math.min(k,12)*.03}s`},onClick:()=>f(w),children:[P&&l(xx,{model:w,big:C}),b(gx,{children:[b($x,{children:[l(wx,{$big:C,children:px(w)}),l(kx,{children:w})]}),l(bx,{type:"button",$on:z,onClick:H=>{H.stopPropagation(),Y.tick(),it.togglePedFavorite(w),p(T=>T+1)},children:z?l(Ou,{size:a(14)}):l(ri,{size:a(14)})})]}),s===w&&l(Sx,{children:l(vl,{$size:20})})]},w)};return b(lt,{$gap:16,children:[l(er,{value:n,onChange:r,placeholder:t.ped.model,icon:l(rr,{size:a(15)})}),l(ml,{value:o,onChange:i,options:[{value:"all",label:t.v2.all},{value:"fav",label:t.v2.favorites},{value:"recent",label:t.v2.recent}]}),E?R.length>0?l(fp,{children:R.map((w,k)=>y(w,k))}):l(rn,{icon:l(rr,{size:a(24)}),title:t.v2.search.empty}):m.length>0?m.map((w,k)=>b(fx,{style:{animationDelay:`${k*.06}s`},children:[l(Ve,{children:w.label}),l(fp,{children:w.models.map((C,z)=>y(C,z,w.big))})]},w.id)):l(rn,{icon:l(rr,{size:a(24)}),title:t.v2.search.empty})]})},_x=v(zt)`
  padding: ${a(15)} ${a(16)} ${a(17)};
  display: flex;
  flex-direction: column;
  gap: ${a(13)};
  animation: rl-fade-up 0.35s ease backwards;
  animation-delay: ${({$delay:e=0})=>e}s;
`,Ex=v.div`
  display: flex;
  align-items: center;
  gap: ${a(10)};
`,zx=v.span`
  display: inline-flex;
  align-items: center;
  color: ${({theme:e})=>u(e.accent)};
  filter: drop-shadow(0 0 ${a(6)} ${({theme:e})=>u(e.accent,.45*e.glow)});
`,Mx=v.div`
  position: relative;
  display: flex;
  align-items: stretch;
  gap: ${a(10)};
`,hp=v.div`
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${a(9)};
  padding: ${a(13)} ${a(10)} ${a(14)};
  border-radius: ${a(15)};
  overflow: hidden;
  background:
    radial-gradient(90% 55% at 50% 0%, ${({theme:e})=>u(e.border,.06)} 0%, transparent 60%),
    linear-gradient(
      180deg,
      ${({theme:e})=>u(e.border,.05)} 0%,
      ${({theme:e})=>u(e.border,.015)} 100%
    );
  box-shadow: ${({theme:e,$dominant:t})=>t?`inset 0 0 0 1px ${u(e.accent,.55)}, inset 0 1px 0 ${u(e.border,.1)}, 0 0 ${a(18)} ${u(e.accent,.12*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.09)}, inset 0 1px 0 ${u(e.border,.1)}`};
  transition: box-shadow 0.3s ease;
  z-index: 1;
`,gp=v.span`
  font-size: ${a(10)};
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: ${a(2)};
  color: ${({theme:e,$dominant:t})=>u(t?e.accent:e.textFaint)};
  transition: color 0.25s ease;
`,mp=v.div`
  display: flex;
  align-items: center;
  gap: ${a(10)};
  z-index: 1;
`,Ai=v.button`
  width: ${a(28)};
  height: ${a(28)};
  border: none;
  cursor: pointer;
  border-radius: 50%;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>u(e.textMuted)};
  background: ${({theme:e})=>u(e.border,.06)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.border,.11)};
  transition: all 0.15s ease;

  &:hover {
    color: ${({theme:e})=>u(e.textOnAccent)};
    background: linear-gradient(150deg, ${({theme:e})=>u(e.accentHover)}, ${({theme:e})=>u(e.accent)});
    box-shadow: 0 0 ${a(12)} ${({theme:e})=>u(e.accent,.4*e.glow)};
    transform: scale(1.08);
  }

  &:active {
    transform: scale(0.9);
  }
`,vp=v.span`
  min-width: ${a(42)};
  text-align: center;
  font-size: ${a(24)};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: ${({theme:e})=>u(e.text)};
  text-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
`,Tx=v.div`
  align-self: center;
  flex-shrink: 0;
  position: relative;
  width: ${a(46)};
  height: ${a(46)};
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: conic-gradient(
    ${({theme:e})=>u(e.accent)} 0% ${({$pct:e})=>e}%,
    ${({theme:e})=>u(e.border,.14)} ${({$pct:e})=>e}% 100%
  );
  box-shadow:
    0 0 ${a(14)} ${({theme:e})=>u(e.accent,.22*e.glow)},
    0 ${a(4)} ${a(10)} rgba(0, 0, 0, 0.4);
  z-index: 2;
  transition: background 0.25s ease;

  &::before {
    content: '';
    position: absolute;
    inset: ${a(3.5)};
    border-radius: 50%;
    background: linear-gradient(
      180deg,
      ${({theme:e})=>u(e.surfaceAlt,.98)} 0%,
      ${({theme:e})=>u(e.bgPanel,.99)} 100%
    );
  }
`,Px=v.span`
  position: relative;
  font-size: ${a(10.5)};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: ${({theme:e})=>u(e.text)};
`,Ox=v.div`
  display: flex;
  align-items: center;
  gap: ${a(10)};
`,yp=v.span`
  min-width: ${a(44)};
  height: ${a(23)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-size: ${a(10.5)};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: ${({theme:e,$dominant:t})=>u(t?e.textOnAccent:e.textFaint)};
  background: ${({theme:e,$dominant:t})=>t?`linear-gradient(150deg, ${u(e.accentHover)}, ${u(e.accent)})`:u(e.border,.05)};
  box-shadow: ${({theme:e,$dominant:t})=>t?`0 0 ${a(10)} ${u(e.accent,.35*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.1)}`};
  transition: all 0.25s ease;
`,Ax=v.input`
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  height: ${a(10)};
  border-radius: 999px;
  outline: none;
  cursor: pointer;
  background: linear-gradient(
    90deg,
    ${({theme:e})=>u(e.accent,.22)} 0%,
    ${({theme:e})=>u(e.accent)} ${({$pct:e})=>e}%,
    ${({theme:e})=>u(e.border,.09)} ${({$pct:e})=>e}%,
    ${({theme:e})=>u(e.border,.09)} 100%
  );
  box-shadow:
    inset 0 1px 3px rgba(0, 0, 0, 0.45),
    inset 0 0 0 1px ${({theme:e})=>u(e.border,.07)};

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: ${a(20)};
    height: ${a(20)};
    border-radius: 50%;
    background: #fff;
    border: ${a(5)} solid ${({theme:e})=>u(e.accent)};
    box-shadow:
      0 0 ${a(12)} ${({theme:e})=>u(e.accent,.5*e.glow)},
      0 2px 6px rgba(0, 0, 0, 0.45);
    transition: transform 0.12s ease;
  }

  &::-webkit-slider-thumb:hover {
    transform: scale(1.15);
  }
`,xp=(e,t,n)=>e>n?t:e<t?n:e,ns=({title:e,icon:t,firstLabel:n,secondLabel:r,first:o,second:i,mix:s,min:c,max:d,delay:p,onChange:h})=>{const g=Math.round((1-s)*100),x=100-g,S=(_,E)=>{Y.tick(),_==="first"?h(xp(o+E,c,d),i,s):h(o,xp(i+E,c,d),s)};return b(_x,{$delay:p,children:[b(Ex,{children:[l(zx,{children:t}),l(Ve,{style:{flex:1},children:e})]}),b(Mx,{children:[b(hp,{$dominant:g>=x,children:[l(gp,{$dominant:g>=x,children:n}),b(mp,{children:[l(Ai,{type:"button",onClick:()=>S("first",-1),children:l(oi,{size:a(13)})}),l(vp,{children:o}),l(Ai,{type:"button",onClick:()=>S("first",1),children:l(ii,{size:a(13)})})]})]}),l(Tx,{$pct:x,children:b(Px,{children:[x,"%"]})}),b(hp,{$dominant:x>g,children:[l(gp,{$dominant:x>g,children:r}),b(mp,{children:[l(Ai,{type:"button",onClick:()=>S("second",-1),children:l(oi,{size:a(13)})}),l(vp,{children:i}),l(Ai,{type:"button",onClick:()=>S("second",1),children:l(ii,{size:a(13)})})]})]})]}),b(Ox,{children:[b(yp,{$dominant:g>=x,children:[g,"%"]}),l(Ax,{type:"range",min:0,max:1,step:.1,value:s,$pct:x,onChange:_=>{const E=Math.round(parseFloat(_.target.value)*10)/10;E!==s&&(Y.tick(),h(o,i,E))}}),b(yp,{$dominant:x>g,children:[x,"%"]})]})]})},Lx=()=>{const e=ut(),t=qe(),{data:n,settings:r}=e;if(!n||!r)return null;if(!pi(n.model))return l(rn,{icon:l(Jr,{size:a(34)}),title:t.headBlend.title,hint:`${t.ped.model}: ${n.model}`});const o=n.headBlend,i=r.headBlend,s=c=>{e.changeHeadBlend({...o,...c})};return b(lt,{$gap:13,children:[l(ns,{title:t.headBlend.shape.title,icon:l(qr,{size:a(16)}),firstLabel:t.headBlend.shape.firstOption,secondLabel:t.headBlend.shape.secondOption,first:o.shapeFirst,second:o.shapeSecond,mix:o.shapeMix,min:i.shapeFirst.min,max:i.shapeFirst.max,onChange:(c,d,p)=>s({shapeFirst:c,shapeSecond:d,shapeMix:p})}),l(ns,{title:t.headBlend.skin.title,icon:l(qr,{size:a(16)}),firstLabel:t.headBlend.skin.firstOption,secondLabel:t.headBlend.skin.secondOption,first:o.skinFirst,second:o.skinSecond,mix:o.skinMix,min:i.skinFirst.min,max:i.skinFirst.max,delay:.06,onChange:(c,d,p)=>s({skinFirst:c,skinSecond:d,skinMix:p})}),l(ns,{title:t.headBlend.race.title,icon:l(Jr,{size:a(16)}),firstLabel:t.headBlend.race.shape,secondLabel:t.headBlend.race.skin,first:o.shapeThird,second:o.skinThird,mix:o.thirdMix,min:i.shapeThird.min,max:i.shapeThird.max,delay:.12,onChange:(c,d,p)=>s({shapeThird:c,skinThird:d,thirdMix:p})})]})},Wh=v.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  border-radius: ${a(16)};
  cursor: crosshair;
  overflow: hidden;
  background:
    radial-gradient(80% 80% at 50% 45%, ${({theme:e})=>u(e.border,.05)} 0%, transparent 75%),
    linear-gradient(180deg, ${({theme:e})=>u(e.bgPanel,.6)} 0%, ${({theme:e})=>u(e.bgPanel,.4)} 100%);
  box-shadow:
    inset 0 0 0 1px ${({theme:e})=>u(e.border,.09)},
    inset 0 1px 0 ${({theme:e})=>u(e.border,.08)};
  transition: box-shadow 0.2s ease;

  &:hover {
    box-shadow:
      inset 0 0 0 1px ${({theme:e})=>u(e.accent,.35)},
      inset 0 1px 0 ${({theme:e})=>u(e.border,.08)},
      0 0 ${a(16)} ${({theme:e})=>u(e.accent,.08*e.glow)};
  }
`,Rx=v.div`
  position: absolute;
  left: 6%;
  right: 6%;
  top: 50%;
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent,
    ${({theme:e})=>u(e.border,.14)} 20%,
    ${({theme:e})=>u(e.border,.14)} 80%,
    transparent
  );
  pointer-events: none;
`,Nx=v.div`
  position: absolute;
  top: 6%;
  bottom: 6%;
  left: 50%;
  width: 1px;
  background: linear-gradient(
    180deg,
    transparent,
    ${({theme:e})=>u(e.border,.14)} 20%,
    ${({theme:e})=>u(e.border,.14)} 80%,
    transparent
  );
  pointer-events: none;
`,Fx=v.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 22%;
  aspect-ratio: 1;
  transform: translate(-50%, -50%);
  border-radius: 50%;
  border: 1px dashed ${({theme:e})=>u(e.border,.13)};
  pointer-events: none;
`,Li=v.span`
  position: absolute;
  font-size: ${a(9)};
  font-weight: 700;
  letter-spacing: ${a(1.6)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.textFaint)};
  pointer-events: none;
  white-space: nowrap;
  transition: color 0.2s ease;

  ${Wh}:hover & {
    color: ${({theme:e})=>u(e.textMuted)};
  }

  ${({$edge:e})=>e==="top"?`top: ${a(7)}; left: 50%; transform: translateX(-50%);`:e==="bottom"?`bottom: ${a(7)}; left: 50%; transform: translateX(-50%);`:e==="left"?`left: ${a(9)}; top: 50%; transform: translateY(-50%) rotate(180deg); writing-mode: vertical-rl;`:`right: ${a(9)}; top: 50%; transform: translateY(-50%); writing-mode: vertical-rl;`}
`,$p=v.div`
  position: absolute;
  pointer-events: none;
  background: ${({theme:e})=>u(e.accent,.22)};
  opacity: ${({$show:e})=>e?1:0};
  transition: opacity 0.15s ease;
  ${({$vertical:e})=>e?"top: 4%; bottom: 4%; width: 1px;":"left: 4%; right: 4%; height: 1px;"}
`,Ix=v.div`
  position: absolute;
  left: ${({$x:e})=>e*100}%;
  top: ${({$y:e})=>e*100}%;
  width: ${a(16)};
  height: ${a(16)};
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(${({$dragging:e})=>e?1.25:1});
  background: #fff;
  border: ${a(4)} solid ${({theme:e})=>u(e.accent)};
  box-shadow:
    0 0 ${a(14)} ${({theme:e})=>u(e.accent,.65*e.glow)},
    0 2px 6px rgba(0, 0, 0, 0.5);
  transition: transform 0.14s cubic-bezier(0.3, 1.4, 0.5, 1);
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    inset: ${a(-9)};
    border-radius: 50%;
    border: 1px solid ${({theme:e})=>u(e.accent,.3)};
    opacity: ${({$dragging:e})=>e?1:0};
    transition: opacity 0.15s ease;
  }
`,Dx=({x:e,y:t,labelTop:n,labelBottom:r,labelLeft:o,labelRight:i,onChange:s})=>{const c=$.exports.useRef(null),d=$.exports.useRef(!1),[p,h]=on.useState(!1),g=$.exports.useRef({x:e,y:t});d.current||(g.current={x:e,y:t});const x=(e+1)/2,S=1-(t+1)/2,_=$.exports.useCallback((R,m)=>{const f=c.current;if(!f)return;const y=f.getBoundingClientRect(),w=Math.max(0,Math.min(1,(R-y.left)/y.width)),k=Math.max(0,Math.min(1,(m-y.top)/y.height)),C=Math.round((w*2-1)*10)/10,z=Math.round((1-k*2)*10)/10;(C!==g.current.x||z!==g.current.y)&&(g.current={x:C,y:z},s(C,z))},[s]),E=$.exports.useCallback(R=>{d.current=!0,h(!0),Y.tick(),_(R.clientX,R.clientY);const m=y=>{d.current&&_(y.clientX,y.clientY)},f=()=>{d.current=!1,h(!1),window.removeEventListener("mousemove",m),window.removeEventListener("mouseup",f)};window.addEventListener("mousemove",m),window.addEventListener("mouseup",f)},[_]);return b(Wh,{ref:c,onMouseDown:E,children:[l(Rx,{}),l(Nx,{}),l(Fx,{}),l($p,{$show:p,style:{top:`${S*100}%`}}),l($p,{$vertical:!0,$show:p,style:{left:`${x*100}%`}}),l(Li,{$edge:"top",children:n}),l(Li,{$edge:"bottom",children:r}),l(Li,{$edge:"left",children:o}),l(Li,{$edge:"right",children:i}),l(Ix,{$x:x,$y:S,$dragging:p})]})},Bx=["noseWidth","nosePeakHigh","nosePeakSize","noseBoneHigh","nosePeakLowering","noseBoneTwist"],jx=["eyeBrownHigh","eyeBrownForward"],Hx=["cheeksBoneHigh","cheeksBoneWidth","cheeksWidth"],Ux=["eyesOpening","lipsThickness"],Wx=["jawBoneWidth","jawBoneBackSize"],Vx=["chinBoneLowering","chinBoneLenght","chinBoneSize","chinHole"],Kx=["neckThickness"],Yn=v(zt)`
  padding: ${a(14)} ${a(15)} ${a(16)};
  display: flex;
  flex-direction: column;
  gap: ${a(12)};
  animation: rl-fade-up 0.35s ease both;
  animation-delay: ${({$idx:e})=>e*.05}s;
`,Yx=v.div`
  display: flex;
  align-items: center;
  gap: ${a(10)};
`,Ri=v(wt)`
  align-items: flex-start;
  justify-content: center;
`,Gx=v.div`
  flex: 1;
  min-width: 0;
  max-width: ${a(190)};
  display: flex;
  flex-direction: column;
  gap: ${a(7)};
`,Zx=v.div`
  display: flex;
  justify-content: center;
  gap: ${a(6)};
`,wp=v.span`
  display: inline-flex;
  align-items: center;
  gap: ${a(5)};
  height: ${a(21)};
  padding: 0 ${a(9)};
  border-radius: 999px;
  font-size: ${a(10)};
  font-weight: 700;
  letter-spacing: 0.4px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${({theme:e,$touched:t})=>u(t?e.accent:e.textFaint)};
  background: ${({theme:e,$touched:t})=>t?u(e.accent,.1):u(e.bgPanel,.5)};
  box-shadow: inset 0 0 0 1px ${({theme:e,$touched:t})=>u(t?e.accent:e.border,t?.3:.08)};
  transition: all 0.2s ease;
`,kp=e=>e.toFixed(1),$o=({xLabel:e,yLabel:t,x:n,y:r,onChange:o})=>b(Gx,{children:[l(Dx,{x:n,y:r,labelTop:`+ ${t}`,labelBottom:`\u2212 ${t}`,labelLeft:`\u2212 ${e}`,labelRight:`+ ${e}`,onChange:o}),b(Zx,{children:[b(wp,{$touched:n!==0,children:[e," ",kp(n)]}),b(wp,{$touched:r!==0,children:[t," ",kp(r)]})]})]}),Qx=()=>{const e=ut(),t=qe(),n=t.faceFeatures,r=e.data;if(!r)return null;if(!pi(r.model))return l(rn,{icon:l(qr,{size:a(34)}),title:n.title,hint:`${t.ped.model}: ${r.model}`});const o=r.faceFeatures,i=p=>{e.changeFaceFeature({...o,...p})},s=p=>{Y.tick();const h={};p.forEach(g=>{h[g]=0}),e.changeFaceFeature({...o,...h})},c=(p,h)=>b(Yx,{children:[l(Ve,{style:{flex:1},children:p}),l(Me,{"data-tip":t.v2.actions.undo,children:l(Re,{$variant:"ghost",$size:"sm",onClick:()=>s(h),children:l(Th,{size:a(13)})})})]}),d=(p,h)=>l(gl,{label:p,value:o[h],min:-1,max:1,step:.1,onChange:g=>i({[h]:g})});return b(lt,{$gap:14,children:[b(Yn,{$idx:0,children:[c(n.nose.title,Bx),b(Ri,{$gap:16,children:[l($o,{xLabel:n.nose.width,yLabel:n.nose.height,x:o.noseWidth,y:o.nosePeakHigh,onChange:(p,h)=>i({noseWidth:p,nosePeakHigh:h})}),l($o,{xLabel:n.nose.boneTwist,yLabel:n.nose.size,x:o.noseBoneTwist,y:o.nosePeakSize,onChange:(p,h)=>i({noseBoneTwist:p,nosePeakSize:h})})]}),d(n.nose.boneHeight,"noseBoneHigh"),d(n.nose.peakHeight,"nosePeakLowering")]}),b(Yn,{$idx:1,children:[c(n.eyebrows.title,jx),l(Ri,{$gap:16,children:l($o,{xLabel:n.eyebrows.depth,yLabel:n.eyebrows.height,x:o.eyeBrownForward,y:o.eyeBrownHigh,onChange:(p,h)=>i({eyeBrownForward:p,eyeBrownHigh:h})})})]}),b(Yn,{$idx:2,children:[c(n.cheeks.title,Hx),l(Ri,{$gap:16,children:l($o,{xLabel:n.cheeks.boneWidth,yLabel:n.cheeks.boneHeight,x:o.cheeksBoneWidth,y:o.cheeksBoneHigh,onChange:(p,h)=>i({cheeksBoneWidth:p,cheeksBoneHigh:h})})}),d(n.cheeks.width,"cheeksWidth")]}),b(Yn,{$idx:3,children:[c(n.eyesAndMouth.title,Ux),d(n.eyesAndMouth.eyesOpening,"eyesOpening"),d(n.eyesAndMouth.lipsThickness,"lipsThickness")]}),b(Yn,{$idx:4,children:[c(n.jaw.title,Wx),l(Ri,{$gap:16,children:l($o,{xLabel:n.jaw.width,yLabel:n.jaw.size,x:o.jawBoneWidth,y:o.jawBoneBackSize,onChange:(p,h)=>i({jawBoneWidth:p,jawBoneBackSize:h})})})]}),b(Yn,{$idx:5,children:[c(n.chin.title,Vx),d(n.chin.lowering,"chinBoneLowering"),d(n.chin.length,"chinBoneLenght"),d(n.chin.size,"chinBoneSize"),d(n.chin.hole,"chinHole")]}),b(Yn,{$idx:6,children:[c(n.neck.title,Kx),d(n.neck.thickness,"neckThickness")]})]})},rs=["complexion","blemishes","ageing","sunDamage","moleAndFreckles","bodyBlemishes","beard","eyebrows","chestHair"],bp=["68, 122, 62","43, 148, 92","124, 176, 210","46, 105, 165","160, 116, 70","86, 55, 36","129, 98, 54","90, 94, 100"],os=45,Sp=v(zt)`
  padding: ${a(14)} ${a(15)};
  display: flex;
  flex-direction: column;
  gap: ${a(11)};
  animation: rl-fade-up 0.35s ease both;
`,Cp=v.div`
  display: flex;
  align-items: center;
  gap: ${a(8)};
  opacity: ${({$off:e})=>e?.85:1};
  transition: opacity 0.2s ease;
`,_p=v(pn)`
  flex: 1;
  font-size: ${a(13.5)};
  font-weight: 700;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.text)};
`,Ep=v.span`
  width: ${a(14)};
  height: ${a(14)};
  flex-shrink: 0;
  border-radius: 50%;
  background: rgb(${({$rgb:e})=>e});
  box-shadow:
    inset 0 1px 1px rgba(255, 255, 255, 0.25),
    0 0 0 1px ${({theme:e})=>u(e.border,.16)};
`,Xx=v.div`
  display: flex;
  align-items: center;
  gap: ${a(8)};
`,Jx=v.button`
  width: ${a(28)};
  height: ${a(28)};
  flex-shrink: 0;
  border-radius: 50%;
  cursor: pointer;
  border: 2px solid ${({theme:e,$active:t})=>t?u(e.accent):"transparent"};
  outline: 1px solid ${({theme:e})=>u(e.border,.14)};
  background:
    radial-gradient(circle at 32% 30%, rgba(255, 255, 255, 0.45) 0%, rgba(255, 255, 255, 0) 34%),
    radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.55) 18%, transparent 20%),
    rgb(${({$rgb:e})=>e});
  box-shadow: ${({theme:e,$active:t})=>t?`0 0 ${a(12)} ${u(e.accent,.55*e.glow)}`:"inset 0 1px 1px rgba(255, 255, 255, 0.15)"};
  transition: transform 0.13s ease, border-color 0.13s ease, box-shadow 0.13s ease;

  &:hover {
    transform: scale(1.15);
  }

  &:active {
    transform: scale(0.96);
  }
`,qx=()=>{const e=ut(),t=qe(),{data:n,settings:r,changeHeadOverlay:o,changeEyeColor:i}=e,s=$.exports.useCallback((d,p)=>{if(!n)return;const h={...n.headOverlays};h[d]={...h[d],...p},o(h)},[n,o]);if(!n||!r)return null;if(!pi(n.model))return l(rn,{icon:l(Mu,{size:a(30)}),title:t.v2.search.empty});const c=bp[n.eyeColor]||null;return b(lt,{$gap:12,children:[rs.map((d,p)=>{const h=r.headOverlays[d],g=n.headOverlays[d],x=g.opacity<=0,S=h.color?h.color.items:null,_=g.color!==void 0?g.color:0,E=S?S[_]:void 0,R=E?`${E[0]}, ${E[1]}, ${E[2]}`:null;return b(Sp,{style:{animationDelay:`${p*os}ms`},children:[b(Cp,{$off:x,children:[l(_p,{children:t.headOverlays[d]}),R&&l(Ep,{$rgb:R})]}),l(dr,{value:g.style,min:h.style.min,max:h.style.max,onChange:m=>s(d,{style:m})}),l(gl,{label:t.headOverlays.opacity,value:g.opacity,min:0,max:1,step:.1,onChange:m=>s(d,{opacity:Math.round(m*10)/10})}),S&&b("div",{children:[l(pn,{style:{marginBottom:a(6)},children:t.headOverlays.color}),l(to,{items:S,value:_,onChange:m=>s(d,{color:m})})]})]},d)}),b(Ve,{style:{marginTop:a(8),animation:`rl-fade-up 0.35s ease ${rs.length*os}ms both`},children:[l(Au,{size:a(13)}),t.v2.eyes]}),b(Sp,{style:{animationDelay:`${(rs.length+1)*os}ms`},children:[b(Cp,{$off:!1,children:[l(_p,{children:t.headOverlays.eyeColor}),c&&l(Ep,{$rgb:c})]}),l(dr,{value:n.eyeColor,min:r.eyeColor.min,max:r.eyeColor.max,onChange:i}),l(Xx,{children:bp.map((d,p)=>l(Jx,{type:"button",$rgb:d,$active:n.eyeColor===p,onClick:()=>{n.eyeColor!==p&&(Y.tick(),i(p))}},p))})]})]})};function e$(e,t,n,r){const o=t==="prop"?`prop_${n}`:t==="overlay"?`overlay_${n}`:`${n}`;return`https://cfx-nui-oxlyn_recorder/shots/${e}/${o}/${r}.png`}const t$=v.div`
  display: grid;
  grid-template-columns: repeat(${({$cols:e})=>e}, 1fr);
  gap: ${a(9)};
`,Vh=v.button`
  position: relative;
  aspect-ratio: 1;
  border: none;
  cursor: ${({$locked:e})=>e?"not-allowed":"pointer"};
  border-radius: ${a(12)};
  overflow: hidden;
  /* backwards (not both): releases the transform after entry so :active works */
  animation: rl-fade-up 0.32s ease backwards;
  animation-delay: ${({$idx:e})=>e%12*.028}s;

  &:active {
    transform: scale(0.95);
  }
  /* light glass tile floating over the transparent panel */
  background:
    radial-gradient(110% 80% at 50% 0%, ${({theme:e})=>u(e.border,.07)} 0%, transparent 55%),
    linear-gradient(180deg, ${({theme:e})=>u(e.border,.075)} 0%, ${({theme:e})=>u(e.border,.025)} 100%);
  box-shadow: ${({theme:e,$active:t})=>t?`inset 0 0 0 1px ${u(e.accent,.85)}, inset 0 ${a(-3)} 0 ${u(e.accent)}, 0 0 ${a(18)} ${u(e.accent,.28*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.09)}, inset 0 1px 0 ${u(e.border,.1)}`};
  transition: box-shadow 0.15s ease, transform 0.15s ease, background 0.15s ease;

  &:hover {
    transform: ${({$locked:e})=>e?"none":"translateY(-2px)"};
    box-shadow: ${({theme:e,$active:t,$locked:n})=>n?`inset 0 0 0 1px ${u(e.danger,.55)}`:t?`inset 0 0 0 1px ${u(e.accent)}, inset 0 ${a(-3)} 0 ${u(e.accent)}, 0 0 ${a(22)} ${u(e.accent,.4*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.22)}, inset 0 1px 0 ${u(e.border,.12)}`};
  }

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: ${({$locked:e})=>e?"grayscale(0.9) brightness(0.5)":"none"};
    opacity: 0;
    transition: opacity 0.3s ease;

    &.rl-loaded {
      opacity: 1;
    }
  }
`,n$=v.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    100deg,
    transparent 30%,
    ${({theme:e})=>u(e.border,.07)} 50%,
    transparent 70%
  );
  background-size: 220% 100%;
  animation: rl-shimmer 1.15s linear infinite;
`,r$=v.span`
  position: absolute;
  left: ${a(6)};
  top: ${a(6)};
  min-width: ${a(21)};
  height: ${a(19)};
  padding: 0 ${a(6)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${a(6)};
  font-size: ${a(10)};
  font-weight: 800;
  letter-spacing: 0.5px;
  color: ${({theme:e,$active:t})=>t?u(e.textOnAccent):u(e.text,.85)};
  background: ${({theme:e,$active:t})=>t?u(e.accent):u(e.bgPanel,.8)};
  z-index: 2;
`,o$=v.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${a(12)};
  font-weight: 700;
  letter-spacing: ${a(2)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.textMuted)};
`,i$=v.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${a(6)};
  font-size: ${a(12)};
  font-weight: 700;
  letter-spacing: 0.8px;
  color: ${({theme:e})=>u(e.textFaint,.75)};

  &::before {
    content: '';
    width: ${a(30)};
    height: ${a(30)};
    border-radius: ${a(9)};
    background: ${({theme:e})=>u(e.surfaceActive,.55)};
    box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.border,.09)};
  }
`,a$=v.span`
  position: absolute;
  top: ${a(4)};
  right: ${a(4)};
  width: ${a(22)};
  height: ${a(22)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: ${a(5)};
  color: ${({theme:e,$on:t})=>u(t?e.warning:e.textFaint)};
  background: ${({theme:e})=>u(e.bgPanel,.75)};
  opacity: ${({$on:e})=>e?1:0};
  transition: opacity 0.15s ease, transform 0.15s ease;
  z-index: 2;

  ${Vh}:hover & {
    opacity: 1;
  }

  &:hover {
    transform: scale(1.15);
  }
`,l$=v.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({theme:e})=>u(e.danger,.9)};
  z-index: 2;
`,s$=$.exports.memo(function({kind:t,id:n,gender:r,drawable:o,active:i,locked:s,fav:c,noneLabel:d,idx:p,zoom:h,onSelect:g,onToggleFavorite:x}){const[S,_]=$.exports.useState(!1),[E,R]=$.exports.useState(!1),m=o>=0?e$(r,t,n,o):null;return b(Vh,{type:"button",$active:i,$locked:s,$idx:p,onClick:()=>{if(s){Y.error();return}g(o)},children:[o<0?l(o$,{children:d}):m&&!S?b(oe,{children:[!E&&l(n$,{}),l("img",{src:m,alt:"",loading:"lazy",draggable:!1,className:E?"rl-loaded":void 0,style:h?{transform:`scale(${h})`,transformOrigin:"50% 38%"}:void 0,onLoad:()=>R(!0),onError:()=>_(!0)})]}):b(i$,{children:["#",o]}),o>=0&&l(r$,{$active:i,children:o}),s&&l(l$,{children:l(gc,{size:a(22)})}),x&&o>=0&&l(a$,{$on:c,onClick:f=>{f.stopPropagation(),Y.tick(),x(o)},children:c?l(Ou,{size:a(13)}):l(ri,{size:a(13)})})]})}),c$=60,Kh=({kind:e,id:t,gender:n,min:r,max:o,value:i,blacklist:s,onSelect:c,favorites:d,onToggleFavorite:p,filter:h,cols:g=3,zoom:x})=>{const S=qe(),[_,E]=$.exports.useState(1);on.useEffect(()=>{E(1)},[e,t,n]);const R=$.exports.useMemo(()=>{if(h)return h.filter(y=>y>=r&&y<=o);const f=[];for(let y=r;y<=o;y+=1)f.push(y);return f},[r,o,h]),m=R.slice(0,_*c$);return b(oe,{children:[l(t$,{$cols:g,children:m.map((f,y)=>l(s$,{kind:e,id:t,gender:n,drawable:f,active:f===i,locked:!!s&&s.indexOf(f)!==-1,fav:!!d&&d.indexOf(f)!==-1,noneLabel:S.v2.browser.none,idx:y,zoom:x,onSelect:c,onToggleFavorite:p},`${e}:${t}:${n}:${f}`))}),m.length<R.length&&b(u$,{type:"button",onClick:()=>E(f=>f+1),children:[S.v2.showMore," (",R.length-m.length,")"]})]})},u$=v.button`
  width: 100%;
  margin-top: ${a(9)};
  height: ${a(34)};
  border: none;
  cursor: pointer;
  border-radius: ${({theme:e})=>e.radiusSmall};
  color: ${({theme:e})=>u(e.textMuted)};
  background: ${({theme:e})=>u(e.surfaceAlt,.7)};
  font-size: ${a(12)};
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: all 0.15s ease;

  &:hover {
    color: ${({theme:e})=>u(e.text)};
    background: ${({theme:e})=>u(e.surfaceActive,.9)};
  }
`,wo=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(11)};
  animation: rl-fade-up 0.35s ease both;
  animation-delay: ${({$i:e})=>e*.06}s;
`,d$=v.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${a(7)};
`,zp=v.button`
  min-width: ${a(36)};
  height: ${a(30)};
  padding: 0 ${a(11)};
  border: none;
  cursor: pointer;
  border-radius: ${a(7)};
  font-size: ${a(11.5)};
  font-weight: 800;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  color: ${({theme:e,$active:t})=>u(t?e.textOnAccent:e.textMuted)};
  background: ${({theme:e,$active:t})=>t?`linear-gradient(180deg, ${u(e.accentHover)}, ${u(e.accent)})`:u(e.bgPanel,.65)};
  box-shadow: ${({theme:e,$active:t})=>t?`inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 0 ${a(12)} ${u(e.accent,.4*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.08)}`};
  transition: all 0.14s ease;

  &:hover {
    color: ${({theme:e,$active:t})=>u(t?e.textOnAccent:e.text)};
    box-shadow: ${({theme:e,$active:t})=>t?`inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 0 ${a(16)} ${u(e.accent,.5*e.glow)}`:`inset 0 0 0 1px ${u(e.accent,.45)}`};
  }

  &:active {
    transform: scale(0.95);
  }
`,p$=()=>{const e=ut(),t=qe(),{config:n,data:r,settings:o,thumbGender:i}=e,s=`${qn("hair",2)}:${i}`,[c,d]=$.exports.useState("all"),[p,h]=$.exports.useState(0),g=r?r.hair.style:0,x=$.exports.useMemo(()=>it.favoritesFor(s),[s,p]),S=$.exports.useMemo(()=>it.recentsFor(s),[s,p,g]),_=$.exports.useMemo(()=>o&&o.tattoos.items.ZONE_HAIR||[],[o]),E=$.exports.useMemo(()=>{if(!r)return-1;const z=r.tattoos.ZONE_HAIR,P=z&&z.length?z[0]:void 0;return P?_.findIndex(H=>H.name===P.name):-1},[r,_]);if(!n||!r||!o)return null;const R=o.hair,m=r.hair,f=t.headOverlays.hair,y=z=>{e.changeHair({...m,...z})},w=c==="fav"?x:c==="recent"?S:null,k=!n.automaticFade&&_.length>0;let C=0;return b(lt,{$gap:20,children:[b(wo,{$i:C++,children:[l(Ve,{children:f.style}),l(dr,{value:m.style,min:R.style.min,max:R.style.max,blacklist:R.blacklist.drawables,onChange:z=>y({style:z,texture:0})}),l(ml,{value:c,onChange:d,options:[{value:"all",label:t.v2.all},{value:"fav",label:l(ri,{size:a(12)})},{value:"recent",label:t.v2.recent}]}),l(Kh,{kind:"component",id:2,gender:i,min:R.style.min,max:R.style.max,value:m.style,blacklist:R.blacklist.drawables,favorites:x,filter:w,cols:3,onSelect:z=>y({style:z,texture:0}),onToggleFavorite:z=>{it.toggleFavorite(s,z),h(P=>P+1)}})]}),R.texture.max>0&&b(wo,{$i:C++,children:[l(Ve,{children:f.texture}),l(dr,{value:m.texture,min:R.texture.min,max:R.texture.max,onChange:z=>y({texture:z})})]}),b(wo,{$i:C++,children:[l(Ve,{children:f.color}),l(to,{items:R.color.items,value:m.color,onChange:z=>y({color:z})})]}),b(wo,{$i:C++,children:[l(Ve,{children:f.highlight}),l(to,{items:R.highlight.items,value:m.highlight,onChange:z=>y({highlight:z})})]}),k&&b(wo,{$i:C++,children:[l(Ve,{children:f.fade}),b(d$,{children:[l(zp,{type:"button",$active:E===-1,onClick:()=>{E!==-1&&(Y.select(),e.changeHairFade(-1))},children:"OFF"}),_.map((z,P)=>l(Me,{"data-tip":z.label,children:l(zp,{type:"button",$active:E===P,onClick:()=>{E!==P&&(Y.select(),e.changeHairFade(P))},children:P+1})},z.name))]})]})]})},Ni=["makeUp","blush","lipstick"],f$=v(zt)`
  padding: ${a(15)} ${a(16)};
  display: flex;
  flex-direction: column;
  gap: ${a(12)};
  animation: rl-fade-up 0.35s ease both;
`,h$=v.div`
  display: flex;
  align-items: center;
  gap: ${a(9)};
`,g$=v(pn)`
  flex: 1;
  font-size: ${a(13.5)};
  color: ${({theme:e})=>u(e.text)};
  letter-spacing: ${a(1.8)};
  font-weight: 700;
  text-transform: uppercase;
`,Mp=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(8)};
  /* keep colors at full brightness — the opacity slider at 0 already tells
     the player the overlay is off (owner: dimming looked like a bug) */
  opacity: ${({$dim:e})=>e?.92:1};
  transition: opacity 0.25s ease;
`,m$=()=>{const e=ut(),t=qe(),{data:n,settings:r}=e;if(!n||!r)return null;if(!pi(n.model))return l(rn,{icon:l(Tu,{size:a(30)}),title:t.v2.search.empty});const o=(c,d)=>{const p={...n.headOverlays};p[c]={...p[c],...d},e.changeHeadOverlay(p)},i=()=>{const c={...n.headOverlays};Ni.forEach(d=>{c[d]={...c[d],opacity:0}}),e.changeHeadOverlay(c),Y.confirm()},s=Ni.some(c=>n.headOverlays[c].opacity>0);return b(lt,{$gap:14,children:[Ni.map((c,d)=>{const p=n.headOverlays[c],h=r.headOverlays[c],g=h.color?h.color.items:null,x=p.opacity>0;return b(f$,{$active:x,style:{animationDelay:`${d*.07}s`},children:[b(h$,{children:[l(g$,{children:t.headOverlays[c]}),x&&b($t,{$tone:"accent",children:[Math.round(p.opacity*100),"%"]})]}),b(Mp,{$dim:!x,children:[l(pn,{children:t.headOverlays.style}),l(dr,{value:p.style,min:h.style.min,max:h.style.max,onChange:S=>o(c,{style:S})})]}),l(gl,{label:t.headOverlays.opacity,value:p.opacity,min:0,max:1,step:.1,format:S=>`${Math.round(S*100)}%`,onChange:S=>o(c,{opacity:S})}),g&&g.length>0&&b(Mp,{$dim:!x,children:[l(pn,{children:t.headOverlays.color}),l(to,{items:g,value:p.color!==void 0?p.color:0,onChange:S=>o(c,{color:S})}),c==="makeUp"&&b(oe,{children:[l(pn,{style:{marginTop:a(4)},children:t.headOverlays.secondColor}),l(to,{items:g,value:p.secondColor!==void 0?p.secondColor:0,onChange:S=>o(c,{secondColor:S})})]})]})]},c)}),b(Re,{$variant:"ghost",onClick:i,disabled:!s,style:{animation:"rl-fade-up 0.35s ease both",animationDelay:`${Ni.length*.07}s`},children:[l(eo,{size:a(14)})," ",t.tattoos.delete]})]})};var v$="./assets/clothing_jacket.6216f87d.png",y$="./assets/clothing_shirt.ad49174c.png",x$="./assets/hands.b27a2cac.png",$$="./assets/clothing_pants.d7cc4705.png",w$="./assets/clothing_shoes.71bc586d.png",k$="./assets/clothing_mask.3f89e490.png",b$="./assets/clothing_chain.47a03047.png",S$="./assets/clothing_armor.165b09f7.png",C$="./assets/clothing_bag.0c82808e.png",_$="./assets/clothing_hat.f110d5aa.png",E$="./assets/clothing_glasses.796bedd3.png",z$="./assets/clothing_ears.3d213704.png",M$="./assets/clothing_watch.d2f490b3.png";const T$={11:v$,8:y$,3:x$,4:$$,6:w$,1:k$,7:b$,9:S$,5:C$},P$={0:_$,1:E$,2:z$,6:M$};function is(e,t){return(e==="prop"?P$:T$)[t]||null}const Tp={"component:3":l(In,{size:a(52),strokeWidth:1.2}),"component:10":l(Ih,{size:a(52),strokeWidth:1.2}),"prop:1":l(ei,{size:a(52),strokeWidth:1.2}),"prop:2":l(Nh,{size:a(52),strokeWidth:1.2}),"prop:6":l(Rh,{size:a(52),strokeWidth:1.2}),"prop:7":l(Fh,{size:a(52),strokeWidth:1.2})},O$={"prop:0":1.75,"prop:1":2.2,"prop:2":2.4},A$={"component:3":l(In,{size:a(20),strokeWidth:1.5}),"component:10":l(Ih,{size:a(20),strokeWidth:1.5}),"prop:1":l(ei,{size:a(20),strokeWidth:1.5}),"prop:2":l(Nh,{size:a(20),strokeWidth:1.5}),"prop:6":l(Rh,{size:a(20),strokeWidth:1.5}),"prop:7":l(Fh,{size:a(20),strokeWidth:1.5})},L$=v.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${a(12)};
`,ai=v.button`
  position: relative;
  aspect-ratio: 1 / 1.14;
  border: none;
  cursor: ${({$locked:e})=>e?"not-allowed":"pointer"};
  text-align: left;
  overflow: hidden;
  border-radius: ${a(18)};
  background:
    radial-gradient(90% 60% at 50% 0%, ${({theme:e})=>u(e.border,.05)} 0%, transparent 60%),
    linear-gradient(165deg, ${({theme:e})=>u(e.border,.055)} 0%, ${({theme:e})=>u(e.border,.015)} 100%);
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.border,.09)},
    inset 0 1px 0 ${({theme:e})=>u(e.border,.1)};
  transition: box-shadow 0.2s ease, transform 0.2s ease;
  animation: rl-fade-up 0.4s ease backwards;
  animation-delay: ${({$idx:e})=>.03+e*.045}s;

  ${({$locked:e,theme:t})=>!e&&ye`
      &:hover {
        transform: translateY(-3px);
        box-shadow:
          inset 0 0 0 1px ${u(t.accent,.6)},
          0 ${a(14)} ${a(32)} rgba(0, 0, 0, 0.5),
          0 0 ${a(26)} ${u(t.accent,.16*t.glow)};
      }
    `}

  &:active {
    transform: scale(0.97);
  }

  /* viewfinder corner brackets revealed on hover (brand motif) */
  &::before,
  &::after {
    content: '';
    position: absolute;
    width: ${a(15)};
    height: ${a(15)};
    opacity: 0;
    transition: opacity 0.22s ease, transform 0.22s ease;
    pointer-events: none;
    z-index: 3;
  }

  &::before {
    top: ${a(9)};
    right: ${a(9)};
    border-top: 2px solid ${({theme:e})=>u(e.accent,.8)};
    border-right: 2px solid ${({theme:e})=>u(e.accent,.8)};
    border-top-right-radius: ${a(5)};
    transform: translate(${a(-4)}, ${a(4)});
  }

  &::after {
    bottom: ${a(9)};
    left: ${a(9)};
    border-bottom: 2px solid ${({theme:e})=>u(e.accent,.8)};
    border-left: 2px solid ${({theme:e})=>u(e.accent,.8)};
    border-bottom-left-radius: ${a(5)};
    transform: translate(${a(4)}, ${a(-4)});
  }

  &:hover::before,
  &:hover::after {
    opacity: 1;
    transform: translate(0, 0);
  }
`,R$=v.span`
  position: absolute;
  top: ${a(-14)};
  left: ${a(6)};
  font-size: ${a(118)};
  font-weight: 900;
  line-height: 1;
  letter-spacing: -4px;
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.border,.055)};
  pointer-events: none;
  user-select: none;
`,N$=v.div`
  position: absolute;
  inset: -10%;
  background: linear-gradient(
    115deg,
    transparent 40%,
    ${({theme:e})=>u(e.accent,.14)} 50%,
    transparent 60%
  );
  transform: translateX(-18%);
  opacity: 0.55;
  transition: transform 0.55s ease, opacity 0.3s ease;
  pointer-events: none;

  ${ai}:hover & {
    transform: translateX(18%);
    opacity: 1;
  }
`,F$=v.div`
  position: absolute;
  top: 5%;
  left: 8%;
  right: 8%;
  bottom: 30%;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 ${a(8)} ${a(12)} rgba(0, 0, 0, 0.55));
    transition: transform 0.28s cubic-bezier(0.3, 1.2, 0.5, 1);
  }

  svg {
    color: ${({theme:e})=>u(e.textFaint)};
  }

  ${ai}:hover & img {
    transform: translateY(${a(-5)}) rotate(-4deg) scale(1.07);
  }

  ${ai}:hover & svg {
    transform: translateY(${a(-4)}) scale(1.1);
    color: ${({theme:e})=>u(e.textMuted)};
  }
`,I$=v.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 48%;
  background: linear-gradient(180deg, transparent 0%, ${({theme:e})=>u(e.bgPanel,.88)} 82%);
  pointer-events: none;
`,D$=v.div`
  position: absolute;
  left: ${a(15)};
  right: ${a(15)};
  bottom: ${a(13)};
  display: flex;
  flex-direction: column;
  gap: ${a(6)};
`,B$=v.span`
  font-size: ${a(15)};
  font-weight: 800;
  letter-spacing: ${a(1.4)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.text)};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,j$=v.div`
  height: ${a(3)};
  width: ${a(26)};
  border-radius: 2px;
  background: linear-gradient(90deg, ${({theme:e})=>u(e.accent)}, ${({theme:e})=>u(e.accent,.2)});
  box-shadow: 0 0 ${a(8)} ${({theme:e})=>u(e.accent,.4*e.glow)};
  transition: width 0.25s ease;

  ${ai}:hover & {
    width: ${a(58)};
  }
`,H$=v.span`
  font-size: ${a(10.5)};
  font-weight: 700;
  letter-spacing: 0.6px;
  color: ${({theme:e})=>u(e.textMuted)};
`,Fi=v.span`
  display: inline-flex;
  align-items: center;
  gap: ${a(5)};
  height: ${a(22)};
  padding: 0 ${a(10)};
  border-radius: 999px;
  font-size: ${a(10.5)};
  font-weight: 700;
  letter-spacing: 0.5px;
  width: fit-content;
  color: ${({theme:e,$accent:t})=>u(t?e.accent:e.textMuted)};
  background: ${({theme:e,$accent:t})=>t?u(e.accent,.12):u(e.bgPanel,.6)};
  box-shadow: inset 0 0 0 1px ${({theme:e,$accent:t})=>u(t?e.accent:e.border,t?.3:.1)};
`,U$=v.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${a(8)};
  color: ${({theme:e})=>u(e.danger)};
  background: ${({theme:e})=>u(e.bgPanel,.72)};
  font-size: ${a(12)};
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  z-index: 2;
`,W$=v(zt)`
  display: flex;
  align-items: center;
  gap: ${a(16)};
  padding: ${a(14)} ${a(18)};
  overflow: hidden;
  animation: rl-fade-up 0.35s ease both;
`,V$=v.div`
  position: relative;
  width: ${a(152)};
  height: ${a(138)};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${a(10)};
  border-radius: ${a(14)};
  background: linear-gradient(
    180deg,
    ${({theme:e})=>u(e.border,.06)} 0%,
    ${({theme:e})=>u(e.border,.02)} 100%
  );
  box-shadow: inset 0 1px 0 ${({theme:e})=>u(e.border,.1)};
  overflow: hidden;

  /* accent rim light bleeding from the right edge of the item */
  &::after {
    content: '';
    position: absolute;
    top: 6%;
    bottom: 6%;
    right: -14%;
    width: 52%;
    background: radial-gradient(58% 46% at 100% 50%, ${({theme:e})=>u(e.accent,.5)} 0%, transparent 72%);
    pointer-events: none;
  }

  img {
    position: relative;
    max-height: 100%;
    max-width: 100%;
    object-fit: contain;
    filter: drop-shadow(0 ${a(6)} ${a(10)} rgba(0, 0, 0, 0.55));
    animation: rl-fade-in 0.25s ease both;
    z-index: 1;
  }

  svg {
    position: relative;
    color: ${({theme:e})=>u(e.textMuted)};
    z-index: 1;
  }
`,K$=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(7)};
  min-width: 0;
`,Y$=v.span`
  font-size: ${a(10.5)};
  font-weight: 800;
  letter-spacing: ${a(3)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.accent)};
`,G$=v.span`
  font-size: ${a(24)};
  font-weight: 800;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.text)};
  line-height: 1.05;
`,Z$=v.div`
  position: sticky;
  bottom: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${a(10)};
  padding: ${a(8)} ${a(8)} ${a(8)} ${a(16)};
  border-radius: 999px;
  background: linear-gradient(
    180deg,
    ${({theme:e})=>u(e.surfaceAlt,.97)} 0%,
    ${({theme:e})=>u(e.bgPanel,.97)} 100%
  );
  box-shadow:
    inset 0 1px 0 ${({theme:e})=>u(e.border,.12)},
    0 ${a(8)} ${a(24)} rgba(0, 0, 0, 0.5);
  animation: rl-fade-up 0.3s ease both;
`,Q$=v.span`
  font-size: ${a(13)};
  font-weight: 700;
  letter-spacing: 0.4px;
  color: ${({theme:e})=>u(e.text)};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  b {
    color: ${({theme:e})=>u(e.accent)};
    font-weight: 800;
  }
`,X$=v.span`
  min-width: ${a(52)};
  text-align: center;
  font-size: ${a(12.5)};
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  color: ${({theme:e})=>u(e.textMuted)};
`,J$=v.div`
  position: fixed;
  top: 0;
  bottom: 0;
  ${({$side:e})=>e==="left"?`left: ${a(580)};`:`right: ${a(580)};`}
  display: flex;
  flex-direction: column;
  padding: ${a(14)} ${a(10)};
  /* overflow stays VISIBLE so tooltips and hover scaling are never clipped */
  z-index: 80;
  pointer-events: none;
`,q$=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(8)};
  /* auto margins = vertical centering without transforms */
  margin: auto 0;
  pointer-events: auto;
  animation: rl-fade-in 0.3s ease both;
`,e2=v.button`
  width: ${a(46)};
  height: ${a(46)};
  border: none;
  cursor: pointer;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${a(7)};
  overflow: hidden;
  background: linear-gradient(
    180deg,
    ${({theme:e})=>u(e.bgPanel,.9)} 0%,
    ${({theme:e})=>u(e.bgPanel,.8)} 100%
  );
  box-shadow: ${({theme:e,$active:t})=>t?`inset 0 0 0 2px ${u(e.accent)}, 0 0 ${a(20)} ${u(e.accent,.5*e.glow)}, 0 ${a(6)} ${a(16)} rgba(0,0,0,0.5)`:`inset 0 0 0 1px ${u(e.border,.14)}, 0 ${a(6)} ${a(16)} rgba(0,0,0,0.45)`};
  transition: box-shadow 0.16s ease, transform 0.16s ease;

  &:hover {
    transform: scale(1.08);
  }

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.6));
    animation: rl-fade-in 0.25s ease both;
  }

  svg {
    color: ${({theme:e,$active:t})=>u(t?e.accent:e.textMuted)};
  }
`,t2=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(9)};
  animation: rl-fade-up 0.35s ease both;
  animation-delay: ${({$delay:e=0})=>e}s;
`,Yh=({kind:e,header:t})=>{const n=ut(),r=qe(),o=_u(),{config:i,settings:s,data:c,thumbGender:d}=n,[p,h]=$.exports.useState(null),[g,x]=$.exports.useState("all"),[S,_]=$.exports.useState(0),E=$.exports.useMemo(()=>i?(e==="component"?pl:fl).filter(j=>e==="component"?i.componentConfig[j.configKey]:i.propConfig[j.configKey]):[],[i,e]),R=$.exports.useCallback(N=>e==="component"?s==null?void 0:s.components.find(j=>j.component_id===N):s==null?void 0:s.props.find(j=>j.prop_id===N),[s,e]),m=$.exports.useCallback(N=>e==="component"?c==null?void 0:c.components.find(j=>j.component_id===N):c==null?void 0:c.props.find(j=>j.prop_id===N),[c,e]),f=$.exports.useCallback(N=>e==="component"?r.components[N.localeKey]:r.props[N.localeKey],[r,e]),y=$.exports.useCallback((N,j,re)=>{e==="component"?n.changeComponent(N,j,re):n.changeProp(N,j,re)},[n,e]),w=$.exports.useCallback(N=>e==="component"&&N.id===7&&!!(i!=null&&i.hasTracker),[e,i]),k=E.find(N=>N.id===p)||null;if(!k)return b(oe,{children:[t,l(L$,{children:E.map((N,j)=>{const re=R(N.id),I=is(e,N.id),V=w(N),W=re?re.drawable.max-Math.max(0,re.drawable.min)+1:0,ne=f(N);return b(ai,{type:"button",$locked:V,$idx:j,onMouseEnter:()=>Y.hover(),onClick:()=>{if(V){Y.error();return}Y.select(),h(N.id),x("all"),n.setCamera(N.camera)},children:[l(R$,{children:(ne||"?")[0]}),l(N$,{}),l(F$,{children:I?l("img",{src:I,alt:"",draggable:!1}):Tp[`${e}:${N.id}`]||l(In,{size:a(52),strokeWidth:1.2})}),l(I$,{}),b(D$,{children:[l(B$,{children:ne}),l(j$,{}),b(H$,{children:[W," ",r.v2.browser.options]})]}),V&&b(U$,{children:[l(gc,{size:a(18)})," ",r.v2.browser.locked]})]},N.id)})})]});const C=R(k.id),z=m(k.id);if(!C||!z)return null;const P=is(e,k.id),H=`${qn(e,k.id)}:${d}`,T=it.favoritesFor(H),L=it.recentsFor(H),Z=g==="fav"?T:g==="recent"?L:null,q=C.drawable.max-Math.max(0,C.drawable.min)+1,he=it.isFavorite(H,z.drawable),U=qn(e,k.id),X=z.drawable>=0?Math.max(0,C.texture.min):C.texture.min,G=Math.max(0,C.texture.max-X+1),F=N=>{if(G<=1||z.drawable<0)return;let j=z.texture;for(let re=0;re<G&&(j+=N,j>C.texture.max&&(j=X),j<X&&(j=C.texture.max),C.blacklist.textures.length>0&&C.blacklist.textures.indexOf(j)!==-1);re+=1);j!==z.texture&&(Y.tick(),y(k.id,z.drawable,j))};return b(oe,{children:[b(wt,{$between:!0,children:[b(Re,{$variant:"ghost",$size:"sm",onClick:()=>{Y.tick(),h(null),n.setCamera("default")},children:[l(oi,{size:a(14)})," ",r.v2.browser.back]}),b(wt,{$gap:7,children:[l(Me,{"data-tip":(n.locks.has(U),r.v2.locks),children:l(Rt,{$danger:n.locks.has(U),$active:n.locks.has(U),onClick:()=>n.toggleLock(U),children:l(gc,{size:a(15)})})}),l(Me,{"data-tip":r.v2.favorites,children:l(Rt,{$active:he,onClick:()=>{it.toggleFavorite(H,z.drawable),_(N=>N+1),Y.tick()},children:he?l(Ou,{size:a(15)}):l(ri,{size:a(15)})})})]})]}),b(W$,{children:[l(V$,{children:P?l("img",{src:P,alt:"",draggable:!1}):Tp[`${e}:${k.id}`]||l(In,{size:a(46),strokeWidth:1.2})}),b(K$,{children:[l(Y$,{children:r.v2.browser.overline}),l(G$,{children:f(k)}),b(wt,{$gap:7,$wrap:!0,children:[l(Fi,{$accent:!0,children:z.drawable<0?"\xD7":`#${z.drawable}`}),b(Fi,{children:[q," ",r.v2.browser.options]}),l(Fi,{children:e==="component"?r.v2.browser.apparel:r.v2.browser.accessory}),G>1&&z.drawable>=0&&b(Fi,{children:[G," ",r.v2.browser.variants.toLowerCase()]})]})]})]}),b(t2,{$delay:.05,children:[b(wt,{$between:!0,children:[l(ml,{value:g,onChange:x,options:[{value:"all",label:r.v2.all},{value:"fav",label:l(ri,{size:a(12)})},{value:"recent",label:r.v2.recent}]}),l("div",{style:{width:a(148)},children:l(dr,{value:z.drawable,min:C.drawable.min,max:C.drawable.max,blacklist:C.blacklist.drawables,showMax:!1,onChange:N=>y(k.id,N,0)})})]}),l(Kh,{kind:e==="prop"?"prop":"component",id:k.id,gender:d,min:C.drawable.min,max:C.drawable.max,value:z.drawable,blacklist:C.blacklist.drawables,favorites:T,filter:Z,cols:3,zoom:O$[`${e}:${k.id}`],onSelect:N=>{Y.select(),y(k.id,N,0)},onToggleFavorite:N=>{it.toggleFavorite(H,N),_(j=>j+1)}})]}),b(Z$,{children:[b(Q$,{children:[f(k)," ",l("b",{children:z.drawable<0?r.v2.browser.none:`#${z.drawable}`})]}),G>1&&z.drawable>=0&&b(wt,{$gap:4,children:[l(Rt,{onClick:()=>F(-1),children:l(oi,{size:a(15)})}),b(X$,{children:[z.texture-X+1," / ",G]}),l(Rt,{onClick:()=>F(1),children:l(ii,{size:a(15)})})]})]}),l(J$,{$side:o.panelSide,children:l(q$,{children:E.map(N=>{const j=is(e,N.id);return w(N)?null:l(Me,{"data-tip":f(N),$placement:o.panelSide==="left"?"right":"left",children:l(e2,{type:"button",$active:N.id===k.id,onClick:()=>{N.id!==k.id&&(Y.select(),h(N.id),x("all"),n.setCamera(N.camera))},children:j?l("img",{src:j,alt:"",draggable:!1}):A$[`${e}:${N.id}`]||l(In,{size:a(20),strokeWidth:1.5})})},N.id)})})})]})},n2=v.div`
  display: flex;
  gap: ${a(8)};
  animation: rl-fade-up 0.32s ease backwards;
`,r2=v.button`
  flex: 1;
  height: ${a(44)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: ${a(7)};
  border: none;
  cursor: pointer;
  border-radius: 999px;
  font-size: ${a(11.5)};
  font-weight: 800;
  letter-spacing: ${a(1)};
  text-transform: uppercase;
  transition: all 0.18s ease;

  ${({theme:e,$on:t})=>t?`
        color: ${u(e.text)};
        background: linear-gradient(180deg, ${u(e.accent,.2)}, ${u(e.accent,.1)});
        box-shadow: inset 0 0 0 1px ${u(e.accent,.5)}, 0 0 ${a(14)} ${u(e.accent,.14*e.glow)};
      `:`
        color: ${u(e.textFaint)};
        background: ${u(e.border,.04)};
        box-shadow: inset 0 0 0 1px ${u(e.border,.09)};
        text-decoration: line-through;
      `}

  svg {
    color: ${({theme:e,$on:t})=>u(t?e.accent:e.textFaint)};
    transition: color 0.18s ease;
  }

  &:hover {
    color: ${({theme:e})=>u(e.text)};
    transform: translateY(-1px);
  }

  &:active {
    transform: scale(0.97);
  }
`,Ru=v.button`
  position: relative;
  width: 100%;
  height: ${a(50)};
  display: flex;
  align-items: center;
  gap: ${a(12)};
  padding: 0 ${a(8)} 0 ${a(6)};
  border: none;
  cursor: pointer;
  border-radius: 999px;
  overflow: hidden;
  background: linear-gradient(
    90deg,
    ${({theme:e})=>u(e.accent,.16)} 0%,
    ${({theme:e})=>u(e.border,.03)} 55%
  );
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.accent,.32)};
  transition: box-shadow 0.2s ease, transform 0.15s ease;
  animation: rl-fade-up 0.32s 0.05s ease backwards;

  /* sweeping light beam on hover */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 40%;
    left: 0;
    background: linear-gradient(105deg, transparent, rgba(255, 255, 255, 0.09), transparent);
    transform: translateX(-160%) skewX(-18deg);
    pointer-events: none;
  }

  &:hover {
    box-shadow:
      inset 0 0 0 1px ${({theme:e})=>u(e.accent,.6)},
      0 0 ${a(22)} ${({theme:e})=>u(e.accent,.2*e.glow)};

    &::after {
      animation: rl-sheen 0.7s ease forwards;
    }
  }

  &:active {
    transform: scale(0.985);
  }
`,o2=v.span`
  width: ${a(38)};
  height: ${a(38)};
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: ${({theme:e})=>u(e.textOnAccent)};
  background: linear-gradient(150deg, ${({theme:e})=>u(e.accentHover)}, ${({theme:e})=>u(e.accent)});
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.3),
    0 0 ${a(14)} ${({theme:e})=>u(e.accent,.45*e.glow)};

  svg {
    transition: transform 0.45s cubic-bezier(0.3, 1.4, 0.5, 1);
  }

  ${Ru}:hover & svg {
    transform: rotate(180deg);
  }
`,i2=v.span`
  flex: 1;
  text-align: left;
  font-size: ${a(13)};
  font-weight: 800;
  letter-spacing: ${a(1.2)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.text)};
`,a2=v.span`
  display: inline-flex;
  color: ${({theme:e})=>u(e.accent)};
  margin-right: ${a(8)};
  transition: transform 0.2s ease;

  ${Ru}:hover & {
    transform: translateX(${a(3)});
  }
`,l2=()=>{const e=ut(),t=qe(),n=[{key:"head",label:t.sidebar.clothes.hat,icon:l(Dh,{size:a(15)})},{key:"body",label:t.sidebar.clothes.torso,icon:l(Bh,{size:a(15)})},{key:"bottom",label:t.sidebar.clothes.pants,icon:l(jh,{size:a(15)})}],r=b(lt,{$gap:10,style:{marginBottom:a(12)},children:[l(n2,{children:n.map(o=>b(r2,{type:"button",$on:e.clothesState[o.key],onClick:()=>{Y.tick(),e.wearClothes(o.key,!e.clothesState[o.key])},children:[o.icon,o.label]},o.key))}),b(Ru,{type:"button",onClick:()=>e.randomize("clothes"),children:[l(o2,{children:l(No,{size:a(18)})}),l(i2,{children:t.v2.actions.randomClothes}),l(a2,{children:l(ii,{size:a(15)})})]})]});return l(lt,{$gap:12,children:l(Yh,{kind:"component",header:r})})},s2=()=>{const e=ut(),t=qe(),{config:n}=e,r=$.exports.useCallback(async()=>{if(!!n){Y.confirm();for(const i of fl)!n.propConfig[i.configKey]||await e.changeProp(i.id,-1,-1)}},[n,e]),o=b(Re,{$variant:"danger",onClick:r,style:{marginBottom:a(12),width:"100%"},children:[l(eo,{size:a(15)})," ",t.v2.browser.remove," \u2014 ",t.props.title]});return l(lt,{$gap:12,children:l(Yh,{kind:"prop",header:o})})},Pp=40,c2=v(zt)`
  padding: ${a(13)} ${a(14)};
  animation: rl-fade-up 0.35s ease both;
`,u2=v(zt)`
  display: flex;
  align-items: center;
  gap: ${a(10)};
  padding: ${a(9)} ${a(11)};
  animation: rl-fade-up 0.35s ease both;
`,d2=v(zt)`
  display: flex;
  align-items: center;
  gap: ${a(10)};
  padding: ${a(9)} ${a(12)};
  animation: rl-fade-up 0.3s ease both;

  &:hover {
    border-color: ${({theme:e})=>u(e.accent,.45)};
  }
`,Op=v.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${a(2)};
`,Ap=v.span`
  font-size: ${a(13)};
  font-weight: 700;
  letter-spacing: 0.4px;
  color: ${({theme:e})=>u(e.text)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,p2=v.span`
  font-size: ${a(10.5)};
  letter-spacing: ${a(1.4)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.textFaint)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,as=v.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: ${a(8)};
`,f2=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(9)};
  animation: rl-fade-up 0.35s ease both;
`,h2=v.button`
  display: flex;
  align-items: center;
  gap: ${a(10)};
  width: 100%;
  padding: ${a(5)} 0;
  border: none;
  background: transparent;
  cursor: pointer;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.85;
  }
`,g2=v(Ve)`
  flex: 1;
  text-align: left;
`,m2=v.span`
  display: inline-flex;
  align-items: center;
  color: ${({theme:e,$open:t})=>u(t?e.accent:e.textFaint)};
  transition: transform 0.2s ease, color 0.2s ease;
  transform: rotate(${({$open:e})=>e?"180deg":"0deg"});
`,v2=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(14)};
`,Lp=v.button`
  width: 100%;
  height: ${a(34)};
  border: none;
  cursor: pointer;
  border-radius: ${({theme:e})=>e.radiusSmall};
  color: ${({theme:e})=>u(e.textMuted)};
  background: ${({theme:e})=>u(e.surfaceAlt,.7)};
  font-size: ${a(12)};
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: all 0.15s ease;

  &:hover {
    color: ${({theme:e})=>u(e.text)};
    background: ${({theme:e})=>u(e.surfaceActive,.9)};
  }
`,y2=e=>e.replace(/^ZONE_/,"").toLowerCase().split("_").map(t=>t.length>0?t.charAt(0).toUpperCase()+t.slice(1):t).join(" "),x2=()=>{const e=ut(),t=qe(),{data:n,settings:r}=e,[o,i]=$.exports.useState(""),[s,c]=$.exports.useState(1),[d,p]=$.exports.useState({}),[h,g]=$.exports.useState({}),[x,S]=$.exports.useState(1),_=n?Ar(n.model):!1,E=$.exports.useRef(null);E.current=n?n.tattoos:null;const R=$.exports.useCallback(()=>{const L=E.current;!L||ee.post("appearance_preview_tattoo",{data:L,tattoo:null})},[]);$.exports.useEffect(()=>R,[R]);const m=$.exports.useMemo(()=>r?Object.keys(r.tattoos.items).filter(L=>L!=="ZONE_HAIR").map(L=>({zone:L,items:(r.tattoos.items[L]||[]).filter(Z=>{const q=_?Z.hashMale:Z.hashFemale;return typeof q=="string"&&q.length>0})})).filter(L=>L.items.length>0):[],[r,_]),f=o.trim().toLowerCase(),y=$.exports.useMemo(()=>{if(!f)return[];const L=[];return m.forEach(Z=>{Z.items.forEach(q=>{q.label.toLowerCase().indexOf(f)!==-1&&L.push(q)})}),L},[m,f]);$.exports.useEffect(()=>{S(1)},[f]);const w=$.exports.useMemo(()=>{if(!n)return[];const L=[];return Object.keys(n.tattoos).forEach(Z=>{Z!=="ZONE_HAIR"&&(n.tattoos[Z]||[]).forEach(q=>L.push(q))}),L},[n]),k=$.exports.useCallback(L=>n?!!(n.tattoos[L.zone]||[]).find(q=>q.name===L.name):!1,[n]);if(!n||!r)return null;const C=r.tattoos.opacity,z=L=>t.tattoos.items[L]||y2(L),P=L=>`${L.zone}:${L.collection}:${L.name}`,H=(L,Z,q)=>b(d2,{style:{animationDelay:`${Math.min(q,12)*.03}s`},onMouseEnter:()=>e.previewTattoo({...L,opacity:s}),children:[b(Op,{children:[l(Ap,{children:L.label}),l(p2,{children:L.collection})]}),Z&&l($t,{$tone:"muted",children:z(L.zone)}),k(L)?b($t,{$tone:"success",children:[l(Ea,{size:a(11)})," ",t.tattoos.done]}):l(Re,{$size:"sm",type:"button",onClick:()=>{e.applyTattoo({...L,opacity:s})},children:t.tattoos.apply})]},P(L)),T=y.slice(0,x*Pp);return b(lt,{$gap:16,children:[l(er,{value:o,onChange:i,placeholder:t.v2.search.placeholder,icon:l(rr,{size:a(15)})}),l(c2,{children:l(gl,{label:t.tattoos.opacity,value:s,min:C.min,max:C.max,step:C.factor,onChange:c,format:L=>L.toFixed(1)})}),w.length>0&&b(lt,{$gap:10,children:[b(Ve,{children:[t.tattoos.title," ",l($t,{$tone:"accent",children:w.length})]}),l(as,{children:w.map((L,Z)=>b(u2,{style:{animationDelay:`${Math.min(Z,12)*.03}s`},children:[l(Op,{children:l(Ap,{children:L.label})}),l($t,{$tone:"muted",children:z(L.zone)}),l(Me,{"data-tip":t.tattoos.delete,children:l(Rt,{$danger:!0,type:"button",onClick:()=>{Y.tick(),e.deleteTattoo(L)},children:l(eo,{size:a(15)})})})]},P(L)))}),b(Re,{$variant:"danger",type:"button",onClick:()=>{Y.whoosh(),e.deleteAllTattoos()},children:[l(eo,{size:a(14)})," ",t.tattoos.deleteAll]})]}),l(v2,{onMouseLeave:R,children:f?y.length===0?l(rn,{icon:l(ti,{size:a(30)}),title:t.v2.search.empty}):b(oe,{children:[l(as,{children:T.map((L,Z)=>H(L,!0,Z))}),T.length<y.length&&b(Lp,{type:"button",onClick:()=>S(L=>L+1),children:[t.v2.showMore," (",y.length-T.length,")"]})]}):m.length===0?l(rn,{icon:l(ti,{size:a(30)}),title:t.v2.search.empty}):m.map((L,Z)=>{const q=!!d[L.zone],he=h[L.zone]||1,U=L.items.slice(0,he*Pp);return b(f2,{style:{animationDelay:`${Math.min(Z,10)*.045}s`},children:[b(h2,{type:"button",onClick:()=>{Y.tick(),p(X=>({...X,[L.zone]:!q}))},children:[l(g2,{children:z(L.zone)}),l($t,{$tone:q?"accent":"muted",children:L.items.length}),l(m2,{$open:q,children:l(xy,{size:a(14)})})]}),q&&l(as,{children:U.map((X,G)=>H(X,!1,G))}),q&&U.length<L.items.length&&b(Lp,{type:"button",onClick:()=>g(X=>({...X,[L.zone]:he+1})),children:[t.v2.showMore," (",L.items.length-U.length,")"]})]},L.zone)})})]})},ls="RLDNA1:";async function Rp(e){try{return await navigator.clipboard.writeText(e),!0}catch{try{const t=document.createElement("textarea");t.value=e,t.style.position="fixed",t.style.opacity="0",document.body.appendChild(t),t.select();const n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}}function $2(e){if(!e.length)return new Array(25).fill(.15);const t=[];for(let n=0;n<5;n+=1)for(let r=0;r<5;r+=1){const o=r>2?4-r:r,i=e.charCodeAt((n*3+o)%e.length);t.push(i%2===0?.9-i%7*.05:.15+i%7*.05)}return t}const Ii=v(zt)`
  padding: ${a(15)} ${a(16)};
  display: flex;
  flex-direction: column;
  gap: ${a(12)};
  animation: rl-fade-up 0.35s ease both;
`,ss=v.div`
  flex: 1;
  min-width: 0;
`,w2=v.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${a(6)};
  align-items: flex-start;
`,k2=v.div`
  max-width: 100%;
  font-size: ${a(14.5)};
  font-weight: 800;
  letter-spacing: 0.5px;
  color: ${({theme:e})=>u(e.text)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,b2=v.div`
  position: relative;
  z-index: 1;
  margin-top: ${a(18)};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${a(16)};
  animation: rl-fade-in 0.3s ease both;
`,S2=v.div`
  display: grid;
  grid-template-columns: repeat(5, ${a(14)});
  grid-auto-rows: ${a(14)};
  gap: ${a(4)};
  justify-content: center;
`,C2=v.div`
  border-radius: ${a(3)};
  background: ${({theme:e,$a:t})=>u(e.accent,t)};
`,_2=v.div`
  width: 100%;
  padding: ${a(16)} ${a(14)};
  clip-path: ${({theme:e})=>Lu(e.chamfer)};
  background: ${({theme:e})=>u(e.bgPanel,.7)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.accent,.25)};
`,E2=v.div`
  font-size: ${a(28)};
  font-weight: 800;
  letter-spacing: ${a(6)};
  text-align: center;
  color: ${({theme:e})=>u(e.text)};
  font-variant-numeric: tabular-nums;
  text-shadow: 0 0 ${a(18)} ${({theme:e})=>u(e.accent,.35)};
  word-break: break-all;
`,z2=v.div`
  position: relative;
  z-index: 1;
  margin-top: ${a(20)};
  display: flex;
  justify-content: center;
`,M2=()=>{const{outfits:e,refreshOutfits:t,applyOutfit:n,saveOutfit:r,deleteOutfit:o,generateOutfitCode:i,importOutfitCode:s,applyFull:c,pushToast:d,data:p,config:h}=ut(),g=qe(),[x,S]=$.exports.useState(""),[_,E]=$.exports.useState(""),[R,m]=$.exports.useState(""),[f,y]=$.exports.useState(""),[w,k]=$.exports.useState(null),[C,z]=$.exports.useState(!1),[P,H]=$.exports.useState(null);$.exports.useEffect(()=>{t()},[t]);const T=$.exports.useCallback(async()=>{const G=x.trim();if(!G){Y.error();return}await r(G)&&S("")},[x,r]),L=$.exports.useCallback(G=>{Y.select(),H(null),z(!0),i(G).then(F=>{F?H(F):(z(!1),Y.error())})},[i]),Z=$.exports.useCallback(async()=>{if(!P)return;await Rp(P)?(Y.confirm(),d("success",g.v2.outfits.copied)):Y.error()},[P,d,g]),q=$.exports.useMemo(()=>P?$2(P):[],[P]),he=$.exports.useCallback(async()=>{const G=_.trim(),F=R.trim();if(!G||!F){Y.error();return}await s(G,F)&&(Y.confirm(),E(""),m(""))},[_,R,s]),U=$.exports.useCallback(async()=>{if(!!p)try{const G=ls+btoa(unescape(encodeURIComponent(JSON.stringify(p))));await Rp(G)?(Y.confirm(),d("success",g.v2.dna.copied)):Y.error()}catch{Y.error()}},[p,d,g]),X=$.exports.useCallback(async()=>{const G=f.trim();if(!G||G.indexOf(ls)!==0){d("error",g.v2.dna.invalid);return}try{const F=decodeURIComponent(escape(atob(G.slice(ls.length)))),N=JSON.parse(F);if(!N||typeof N.model!="string"||!Array.isArray(N.components))throw new Error("invalid");if(!p||!h)throw new Error("invalid");const j=JSON.parse(JSON.stringify(p));h.ped&&typeof N.model=="string"&&(j.model=N.model),h.headBlend&&N.headBlend&&(j.headBlend=N.headBlend),h.faceFeatures&&N.faceFeatures&&(j.faceFeatures=N.faceFeatures),h.headOverlays&&(N.headOverlays&&(j.headOverlays=N.headOverlays),N.hair&&(j.hair=N.hair),typeof N.eyeColor=="number"&&(j.eyeColor=N.eyeColor)),h.components&&Array.isArray(N.components)&&pl.forEach(re=>{if(!h.componentConfig[re.configKey]||re.id===7&&h.hasTracker)return;const I=N.components.find(W=>(W==null?void 0:W.component_id)===re.id),V=j.components.find(W=>W.component_id===re.id);I&&V&&typeof I.drawable=="number"&&(V.drawable=I.drawable,V.texture=typeof I.texture=="number"?I.texture:0)}),h.props&&Array.isArray(N.props)&&fl.forEach(re=>{if(!h.propConfig[re.configKey])return;const I=N.props.find(W=>(W==null?void 0:W.prop_id)===re.id),V=j.props.find(W=>W.prop_id===re.id);I&&V&&typeof I.drawable=="number"&&(V.drawable=I.drawable,V.texture=typeof I.texture=="number"?I.texture:-1)}),await c(j),Y.confirm(),d("success",g.v2.dna.applied),y("")}catch{d("error",g.v2.dna.invalid)}},[f,c,d,g,p,h]);return b(lt,{$gap:16,children:[l(Ii,{children:b(wt,{children:[l(ss,{children:l(er,{value:x,onChange:S,placeholder:g.v2.outfits.namePlaceholder,icon:l(ni,{size:a(15)})})}),b(Re,{$variant:"primary",onClick:T,disabled:!x.trim(),children:[l($y,{size:a(15)})," ",g.v2.outfits.save]})]})}),e.length===0?l(rn,{icon:l(ni,{size:a(38)}),title:g.v2.outfits.empty,hint:g.v2.outfits.emptyHint}):l(lt,{$gap:10,children:e.map((G,F)=>l(Ii,{style:{animationDelay:`${Math.min(F,8)*.045}s`},children:b(wt,{$gap:12,children:[b(w2,{children:[l(k2,{children:G.name}),l($t,{children:G.model})]}),b(wt,{$gap:7,children:[l(Re,{$size:"sm",$variant:"primary",onClick:()=>n(G.id),children:g.v2.outfits.apply}),l(Me,{"data-tip":g.v2.outfits.share,children:l(Rt,{onClick:()=>L(G.id),children:l(ky,{size:a(16)})})}),l(Me,{"data-tip":g.v2.outfits.delete,children:l(Rt,{$danger:!0,onClick:()=>{Y.tick(),k(G.id)},children:l(eo,{size:a(16)})})})]})]})},G.id))}),b(Ii,{style:{animationDelay:"0.08s"},children:[l(Ve,{children:g.v2.outfits.import}),l(er,{value:_,onChange:E,placeholder:g.v2.outfits.importName}),b(wt,{children:[l(ss,{children:l(er,{value:R,onChange:m,placeholder:g.v2.outfits.importPlaceholder,icon:l(up,{size:a(15)})})}),b(Re,{onClick:he,disabled:!_.trim()||!R.trim(),children:[l(up,{size:a(15)})," ",g.v2.outfits.import]})]})]}),b(Ii,{style:{animationDelay:"0.14s"},children:[l(Ve,{children:g.v2.dna.title}),l(pn,{children:g.v2.dna.exportHint}),b(Re,{onClick:U,disabled:!p,children:[l(wy,{size:a(15)})," ",g.v2.dna.export]}),b(wt,{children:[l(ss,{children:l(er,{value:f,onChange:y,placeholder:g.v2.dna.import,icon:l(Jr,{size:a(15)})})}),b(Re,{onClick:X,disabled:!f.trim(),children:[l(Jr,{size:a(15)})," ",g.v2.dna.import]})]})]}),C&&l(Br,{title:g.v2.outfits.shareTitle,description:g.v2.outfits.shareHint,acceptLabel:g.v2.outfits.copy,declineLabel:g.modal.decline,onAccept:Z,onDecline:()=>z(!1),children:P?b(b2,{children:[l(S2,{children:q.map((G,F)=>l(C2,{$a:G},F))}),l(_2,{children:l(E2,{children:P})})]}):l(z2,{children:l(vl,{})})}),w!==null&&l(Br,{danger:!0,title:g.v2.outfits.confirmDelete,description:g.v2.outfits.confirmDeleteDesc,acceptLabel:g.v2.outfits.delete,declineLabel:g.modal.decline,onAccept:()=>{const G=w;k(null),Y.confirm(),o(G)},onDecline:()=>k(null)})]})},T2=[{id:"none"},{id:"casual"},{id:"confident"},{id:"tough"},{id:"model"},{id:"phone"},{id:"lean"}],P2=["default","studio","day","sunset","night"],O2=e=>e.charAt(0).toUpperCase()+e.slice(1),A2=v.div`
  position: fixed;
  inset: 0;
  z-index: 350;
  overflow: hidden;
  pointer-events: none;
  animation: rl-fade-in 0.25s ease both;
`,L2=v.div`
  position: absolute;
  top: ${a(30)};
  left: ${a(42)};
  font-size: ${a(52)};
  font-weight: 900;
  letter-spacing: ${a(6)};
  text-transform: uppercase;
  white-space: nowrap;
  color: ${({theme:e})=>u(e.text)};
  opacity: 0.12;
  animation: rl-fade-in 0.6s 0.1s ease both;
`,R2=v.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(
    180deg,
    transparent 0%,
    ${({theme:e})=>u(e.accent,.04)} 50%,
    transparent 100%
  );
  background-size: 100% ${a(80)};
  background-repeat: no-repeat;
  background-position: 50% 100%;
  animation: rl-scanline 12s linear infinite;
`,Di=v.div`
  position: absolute;
  width: ${a(46)};
  height: ${a(46)};
  pointer-events: none;
  animation: rl-fade-in 0.5s ease both;

  ${({theme:e,$pos:t})=>{const n=`2px solid ${u(e.accent,.5)}`;switch(t){case"tl":return ye`
          top: ${a(20)};
          left: ${a(20)};
          border-top: ${n};
          border-left: ${n};
          animation-delay: 0.08s;
        `;case"tr":return ye`
          top: ${a(20)};
          right: ${a(20)};
          border-top: ${n};
          border-right: ${n};
          animation-delay: 0.16s;
        `;case"br":return ye`
          bottom: ${a(20)};
          right: ${a(20)};
          border-bottom: ${n};
          border-right: ${n};
          animation-delay: 0.24s;
        `;default:return ye`
          bottom: ${a(20)};
          left: ${a(20)};
          border-bottom: ${n};
          border-left: ${n};
          animation-delay: 0.32s;
        `}}}
`,N2=v.div`
  position: absolute;
  top: ${a(24)};
  right: ${a(24)};
  display: flex;
  align-items: center;
  gap: ${a(11)};
  padding: ${a(8)} ${a(8)} ${a(8)} ${a(15)};
  border-radius: ${a(14)};
  pointer-events: auto;
  ${xn};
  border: 1px solid ${({theme:e})=>u(e.border,.07)};
  animation: rl-fade-up 0.4s 0.05s ease both;
`,F2=v.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: ${a(28)};
  display: flex;
  justify-content: center;
  pointer-events: none;
`,I2=v.div`
  display: flex;
  align-items: stretch;
  gap: ${a(16)};
  padding: ${a(13)} ${a(18)};
  border-radius: ${a(16)};
  pointer-events: auto;
  ${xn};
  border: 1px solid ${({theme:e})=>u(e.border,.07)};
  animation: rl-fade-up 0.45s 0.12s ease both;
`,Np=v.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: ${a(7)};
`,cs=v.div`
  font-size: ${a(10.5)};
  font-weight: 700;
  letter-spacing: ${a(2.2)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.textFaint)};
`,Fp=v.div`
  display: flex;
  align-items: center;
  gap: ${a(6)};
`,Ip=v.div`
  width: 1px;
  align-self: stretch;
  margin: ${a(4)} ${a(2)};
  background: ${({theme:e})=>u(e.border,.12)};
`,D2=v.div`
  display: flex;
  align-items: center;
`,B2=v.button`
  height: ${a(30)};
  padding: 0 ${a(12)};
  border: none;
  cursor: pointer;
  clip-path: ${({theme:e})=>Lu(Math.max(6,e.chamfer-5))};
  font-size: ${a(11)};
  font-weight: 700;
  letter-spacing: ${a(1.2)};
  text-transform: uppercase;
  white-space: nowrap;
  color: ${({theme:e,$active:t})=>u(t?e.textOnAccent:e.textMuted)};
  background: ${({theme:e,$active:t})=>t?`linear-gradient(180deg, ${u(e.accentHover)}, ${u(e.accent)})`:`linear-gradient(180deg, ${u(e.surfaceActive,.7)}, ${u(e.surface,.85)})`};
  box-shadow: ${({theme:e,$active:t})=>t?`inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 0 ${a(14)} ${u(e.accent,.4*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.08)}`};
  transition: color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
  animation: rl-fade-up 0.35s ease both;

  &:hover {
    color: ${({theme:e,$active:t})=>u(t?e.textOnAccent:e.text)};
    box-shadow: ${({theme:e,$active:t})=>t?`inset 0 1px 0 rgba(255, 255, 255, 0.3), 0 0 ${a(18)} ${u(e.accent,.5*e.glow)}`:`inset 0 0 0 1px ${u(e.accent,.45)}`};
  }

  &:active {
    transform: translateY(1px);
  }
`,j2=v.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: rgba(255, 255, 255, 0.85);
  animation: rl-fade-in 0.35s ease both reverse;
`,H2=()=>{const e=ut(),t=qe(),n=_u(),[r,o]=$.exports.useState("none"),[i,s]=$.exports.useState(!1),[c,d]=$.exports.useState(!1),p=$.exports.useRef(null);$.exports.useEffect(()=>()=>{p.current!==null&&window.clearTimeout(p.current),ee.post("appearance_set_pose",{id:"none"})},[]);const h=S=>{S!==r&&(o(S),Y.select(),ee.post("appearance_set_pose",{id:S}))},g=async()=>{if(!i){s(!0);try{const S=await ee.post("appearance_take_photo");Y.shutter(),d(!0),p.current!==null&&window.clearTimeout(p.current),p.current=window.setTimeout(()=>d(!1),350),S!=null&&S.ok?e.pushToast("success",t.v2.photo.taken):e.pushToast("error",t.v2.photo.title)}finally{s(!1)}}},x={default:{icon:l(Au,{size:a(16)}),label:t.v2.lights.default},studio:{icon:l(Lh,{size:a(16)}),label:t.v2.lights.studio},day:{icon:l(vc,{size:a(16)}),label:t.v2.lights.day},sunset:{icon:l(Ah,{size:a(16)}),label:t.v2.lights.sunset},night:{icon:l(yc,{size:a(16)}),label:t.v2.lights.night},warm:{icon:l(vc,{size:a(16)}),label:t.v2.lights.warm},cool:{icon:l(yc,{size:a(16)}),label:t.v2.lights.cool}};return b(A2,{children:[l(R2,{}),l(L2,{children:n.brandName}),l(Di,{$pos:"tl"}),l(Di,{$pos:"tr"}),l(Di,{$pos:"br"}),l(Di,{$pos:"bl"}),b(N2,{children:[l(cs,{children:t.v2.photo.title}),l(Me,{"data-tip":t.v2.photo.exit,$below:!0,children:l(Rt,{onClick:()=>{Y.whoosh(),e.setView("editor")},children:l(mc,{size:a(17)})})})]}),l(F2,{children:b(I2,{children:[b(Np,{children:[l(cs,{children:t.v2.photo.pose}),l(Fp,{children:T2.map((S,_)=>l(B2,{type:"button",$active:r===S.id,style:{animationDelay:`${.15+_*.04}s`},onClick:()=>h(S.id),children:S.id==="none"?t.v2.lights.default:O2(S.id)},S.id))})]}),l(Ip,{}),b(Np,{children:[l(cs,{children:t.v2.photo.lighting}),l(Fp,{children:P2.map(S=>l(Me,{"data-tip":x[S].label,children:l(Rt,{$active:e.light===S,onClick:()=>e.setLight(S),children:x[S].icon})},S))})]}),l(Ip,{}),l(D2,{children:b(Re,{$variant:"primary",$size:"lg",disabled:i,onClick:g,children:[i?l(vl,{$size:17}):l(Pu,{size:a(17)}),t.v2.photo.shoot]})})]})}),c&&l(j2,{})]})},U2=Or.map(e=>e.id),fn=e=>isFinite(e)?Math.max(0,Math.min(255,Math.round(e))):0,$c=e=>{const t=e.split(",").map(n=>parseInt(n.trim(),10));return[fn(t[0]),fn(t[1]),fn(t[2])]},W2=(e,t,n)=>{const r=n*t,o=(e%360+360)%360/60,i=r*(1-Math.abs(o%2-1));let s=0,c=0,d=0;o<1?(s=r,c=i):o<2?(s=i,c=r):o<3?(c=r,d=i):o<4?(c=i,d=r):o<5?(s=i,d=r):(s=r,d=i);const p=n-r;return[fn((s+p)*255),fn((c+p)*255),fn((d+p)*255)]},Dp=e=>{const t=e[0]/255,n=e[1]/255,r=e[2]/255,o=Math.max(t,n,r),i=Math.min(t,n,r),s=o-i;let c=0;return s!==0&&(o===t?c=60*((n-r)/s%6):o===n?c=60*((r-t)/s+2):c=60*((t-n)/s+4)),c<0&&(c+=360),{h:c,s:o===0?0:s/o,v:o}},Bp=e=>(e/1920*window.innerWidth+e/1080*window.innerHeight)/2,V2=/^(\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})$/,K2=v.div`
  position: fixed;
  inset: 0;
  z-index: 450;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(90% 90% at 50% 50%, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.84) 100%);
  animation: rl-fade-in 0.2s ease both;
`,Y2=v.div`
  animation: rl-fade-up 0.3s cubic-bezier(0.25, 1, 0.4, 1) both;
  max-width: 96vw;
  max-height: 94vh;
`,G2=v.div`
  position: relative;
  width: ${a(1080)};
  height: ${a(760)};
  max-width: 96vw;
  max-height: 94vh;
  display: flex;
  flex-direction: column;
  border-radius: ${({theme:e})=>e.radiusLarge};
  border: 1px solid ${({theme:e})=>u(e.accent,.28)};
  ${xn};
  overflow: hidden;
`,Z2=v.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${a(16)};
  padding: ${a(24)} ${a(28)} ${a(16)};
  border-bottom: 1px solid ${({theme:e})=>u(e.border,.07)};
`,Q2=v(Hh)`
  font-size: ${a(26)};
`,X2=v.div`
  position: relative;
  z-index: 1;
  flex: 1;
  min-height: 0;
  display: flex;
  gap: ${a(20)};
  padding: ${a(18)} ${a(26)} ${a(22)};
`,us=v.div`
  ${({$w:e})=>e?`width: ${a(e)}; flex-shrink: 0;`:"flex: 1; min-width: 0;"}
  display: flex;
  flex-direction: column;
  gap: ${a(11)};
  min-height: 0;
  animation: rl-fade-up 0.4s ease both;
`,ds=v.div`
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: ${a(9)};
  padding-right: ${a(5)};
`,J2=v(zt)`
  padding: ${a(10)} ${a(12)};
  display: flex;
  align-items: center;
  gap: ${a(10)};
  flex-shrink: 0;
  animation: rl-fade-up 0.32s ease both;
`,q2=v.span`
  width: ${a(16)};
  height: ${a(16)};
  border-radius: 50%;
  flex-shrink: 0;
  background: rgb(${({$rgb:e})=>e});
  box-shadow:
    0 0 ${a(10)} rgba(${({$rgb:e})=>e}, 0.55),
    inset 0 1px 1px rgba(255, 255, 255, 0.28);
`,ew=v.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: ${a(2)};
`,tw=v.span`
  font-size: ${a(13)};
  font-weight: 700;
  letter-spacing: 0.5px;
  color: ${({theme:e})=>u(e.text)};
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`,nw=v.span`
  font-size: ${a(10.5)};
  letter-spacing: 0.6px;
  color: ${({theme:e})=>u(e.textFaint)};
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`,rw=v(Rt)`
  width: ${a(28)};
  height: ${a(28)};
  flex-shrink: 0;
`,ow=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(8)};
  flex-shrink: 0;
  animation: rl-fade-up 0.35s ease both;

  & + & {
    margin-top: ${a(10)};
  }
`,iw=v.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${a(10)};
  min-height: ${a(34)};
`,ps=v.div`
  width: ${a(200)};
  flex-shrink: 0;
`,wc=v.input`
  width: 100%;
  height: ${a(32)};
  padding: 0 ${a(10)};
  border: none;
  outline: none;
  font-family: inherit;
  border-radius: ${({theme:e})=>e.radiusSmall};
  background: ${({theme:e})=>u(e.bgPanel,.72)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.border,.09)};
  color: ${({theme:e})=>u(e.text)};
  font-size: ${a(12.5)};
  letter-spacing: 0.4px;
  transition: box-shadow 0.16s ease;

  &:focus {
    box-shadow:
      inset 0 0 0 1px ${({theme:e})=>u(e.accent,.6)},
      0 0 ${a(12)} ${({theme:e})=>u(e.accent,.18*e.glow)};
  }

  &::placeholder {
    color: ${({theme:e})=>u(e.textFaint)};
  }
`,aw=v.div`
  display: flex;
  align-items: center;
  gap: ${a(8)};
`,lw=v.button`
  width: ${a(26)};
  height: ${a(26)};
  flex-shrink: 0;
  border: none;
  cursor: pointer;
  border-radius: ${a(6)};
  background: rgb(${({$rgb:e})=>e});
  outline: 1px solid ${({theme:e})=>u(e.border,.16)};
  box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.2);
  transition: transform 0.13s ease;

  &:hover {
    transform: scale(1.12);
  }
`,sw=v(wc)`
  width: ${a(112)};
  text-align: center;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.5px;
`,cw=v.div`
  position: fixed;
  z-index: 460;
  width: ${a(210)};
  padding: ${a(12)};
  display: flex;
  flex-direction: column;
  gap: ${a(10)};
  border-radius: ${({theme:e})=>e.radius};
  border: 1px solid ${({theme:e})=>u(e.accent,.3)};
  ${xn};
  animation: rl-pop 0.18s ease both;
`,uw=v.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1;
  cursor: crosshair;
  border-radius: ${({theme:e})=>e.radiusSmall};
  overflow: hidden;
  background:
    linear-gradient(0deg, #000 0%, rgba(0, 0, 0, 0) 100%),
    linear-gradient(90deg, #fff 0%, rgba(255, 255, 255, 0) 100%),
    hsl(${({$hue:e})=>Math.round(e)}, 100%, 50%);
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.35);
`,dw=v.div`
  position: absolute;
  width: ${a(12)};
  height: ${a(12)};
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.95);
  box-shadow:
    0 0 0 1px rgba(0, 0, 0, 0.45),
    0 1px 4px rgba(0, 0, 0, 0.5);
  transform: translate(-50%, -50%);
  pointer-events: none;
`,pw=v.input`
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: ${a(10)};
  border-radius: 999px;
  outline: none;
  cursor: pointer;
  /* functional hue spectrum — not themable chrome */
  background: linear-gradient(
    90deg,
    hsl(0, 100%, 50%) 0%,
    hsl(60, 100%, 50%) 17%,
    hsl(120, 100%, 50%) 33%,
    hsl(180, 100%, 50%) 50%,
    hsl(240, 100%, 50%) 67%,
    hsl(300, 100%, 50%) 83%,
    hsl(360, 100%, 50%) 100%
  );
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.45);

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: ${a(14)};
    height: ${a(14)};
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.95);
    border: 2px solid rgba(0, 0, 0, 0.35);
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
    transition: transform 0.12s ease;
  }

  &::-webkit-slider-thumb:hover {
    transform: scale(1.12);
  }
`,fw=({value:e,onChange:t})=>{const[n,r]=$.exports.useState(null),[o,i]=$.exports.useState(!1),[s,c]=$.exports.useState({left:0,top:0}),[d,p]=$.exports.useState(()=>Dp($c(e))),h=$.exports.useRef(null),g=$.exports.useRef(null),x=$.exports.useRef(null),S=$.exports.useRef(d);S.current=d,$.exports.useEffect(()=>{if(!o)return;const w=k=>{const C=k.target;g.current&&g.current.contains(C)||h.current&&h.current.contains(C)||i(!1)};return window.addEventListener("mousedown",w),()=>window.removeEventListener("mousedown",w)},[o]);const _=w=>{const[k,C,z]=W2(w.h,w.s,w.v);t(`${k}, ${C}, ${z}`)},E=()=>{if(o){i(!1);return}const w=h.current;if(!w)return;const k=w.getBoundingClientRect(),C=Bp(210+26),z=Bp(270);let P=k.left;P+C>window.innerWidth-8&&(P=Math.max(8,window.innerWidth-C-8));let H=k.bottom+8;H+z>window.innerHeight-8&&(H=Math.max(8,k.top-z-8)),c({left:P,top:H}),p(Dp($c(e))),Y.tick(),i(!0)},R=(w,k)=>{const C=x.current;if(!C)return;const z=C.getBoundingClientRect(),P=Math.max(0,Math.min(1,(w-z.left)/z.width)),H=Math.max(0,Math.min(1,1-(k-z.top)/z.height)),T={...S.current,s:P,v:H};p(T),_(T)},m=w=>{R(w.clientX,w.clientY);const k=z=>R(z.clientX,z.clientY),C=()=>{window.removeEventListener("mousemove",k),window.removeEventListener("mouseup",C)};window.addEventListener("mousemove",k),window.addEventListener("mouseup",C)},f=w=>{const k=parseFloat(w.target.value),C={...S.current,h:isFinite(k)?k:0};p(C),_(C)},y=()=>{if(n===null)return;const w=V2.exec(n.trim());if(r(null),!w){Y.error();return}Y.tick(),t(`${fn(parseInt(w[1],10))}, ${fn(parseInt(w[2],10))}, ${fn(parseInt(w[3],10))}`)};return b(aw,{children:[l(lw,{ref:h,type:"button",$rgb:e,onClick:E}),l(sw,{value:n!==null?n:e,onChange:w=>r(w.target.value),onBlur:y,onKeyDown:w=>{w.key==="Enter"&&y(),w.stopPropagation()}}),o&&b(cw,{ref:g,style:{left:s.left,top:s.top},children:[l(uw,{ref:x,$hue:d.h,onMouseDown:m,children:l(dw,{style:{left:`${d.s*100}%`,top:`${(1-d.v)*100}%`}})}),l(pw,{type:"range",min:0,max:360,step:1,value:Math.round(d.h),onChange:f,onKeyDown:w=>w.stopPropagation()})]})]})},hw=v(zt)`
  padding: ${a(14)};
  display: flex;
  flex-direction: column;
  gap: ${a(13)};
  flex-shrink: 0;
  animation: rl-fade-up 0.35s 0.1s ease both;
`,gw=v(lt)`
  flex-shrink: 0;
  padding-top: ${a(12)};
  border-top: 1px solid ${({theme:e})=>u(e.border,.07)};
`,mw=v.div`
  display: flex;
  justify-content: center;
  animation: rl-fade-up 0.3s ease both;
`,jp=()=>{const e=Xh(),t=qe(),n=t.v2.theme,[r,o]=$.exports.useState(()=>_n(e.preview||e.active)),i=$.exports.useRef(r);i.current=r;const[s,c]=$.exports.useState(""),[d,p]=$.exports.useState(!1),[h,g]=$.exports.useState(null),[x,S]=$.exports.useState(null),_=$.exports.useRef(null),[E,R]=$.exports.useState(4),[m,f]=$.exports.useState(62),[y,w]=$.exports.useState(0);$.exports.useEffect(()=>()=>{_.current!==null&&window.clearTimeout(_.current)},[]);const k=$.exports.useMemo(()=>[r.accent,r.accentHover,r.success,r.warning,r.danger,r.textMuted].map($c),[r]),C=$.exports.useMemo(()=>{const U=ip.find(X=>X.id==="status");return U?U.tokens:[]},[]);if(!e.isAdmin||!e.editorOpen)return null;const z=(U,X)=>{const G={...i.current,[U]:X};o(G),e.setPreview(G)},P=U=>{g(U),_.current!==null&&window.clearTimeout(_.current),_.current=window.setTimeout(()=>g(null),2400)},H=U=>{Y.select();const X=_n(U);o(X),e.setPreview(X)},T=async()=>{if(!d){p(!0);try{const U=i.current,X=e.themes.find(F=>F.id===U.id);if((!X||JSON.stringify(_n(X))!==JSON.stringify(U))&&!await e.saveTheme(U)){Y.error();return}await e.applyTheme(U.id),Y.confirm(),P("applied")}finally{p(!1)}}},L=async()=>{if(d)return;const U=s.trim(),X=U.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");if(!X){Y.error();return}p(!0);try{const G={...i.current,id:X,label:U};await e.saveTheme(G)?(o(G),e.setPreview(G),c(""),Y.confirm(),P("saved")):Y.error()}finally{p(!1)}},Z=async()=>{const U=x;S(null),U&&(await e.deleteTheme(U.id),Y.tick())},q=()=>{Y.whoosh(),e.closeEditor()},he=U=>{switch(U.kind){case"color":return l(fw,{value:r[U.key],onChange:X=>z(U.key,X)});case"text":return l(ps,{children:l(wc,{value:r[U.key],onChange:X=>z(U.key,X.target.value),onKeyDown:X=>X.stopPropagation()})});case"number":{const X=U.key==="glow";return l(ps,{children:l(xc,{value:r[U.key],min:0,max:X?1:24,step:X?.05:1,onChange:G=>z(U.key,G),format:X?G=>G.toFixed(2):void 0})})}case"boolean":return l(Qy,{on:r[U.key],onChange:X=>z(U.key,X)});case"side":return l(ps,{children:l(ml,{value:r.panelSide,onChange:X=>z("panelSide",X),options:[{value:"left",label:n.panelLeft},{value:"right",label:n.panelRight}]})});default:return null}};return l(K2,{children:l(Y2,{children:b(G2,{children:[l(hl,{}),b(Z2,{children:[b(lt,{$gap:8,children:[l(za,{count:3,size:22}),l(Q2,{children:n.title}),l(Uh,{children:n.subtitle})]}),l(Rt,{onClick:q,children:l(mc,{size:a(17)})})]}),b(X2,{children:[b(us,{$w:250,style:{animationDelay:"0.05s"},children:[l(Ve,{children:n.presets}),l(ds,{children:e.themes.map((U,X)=>{const G=U2.indexOf(U.id)===-1;return b(J2,{$interactive:!0,$active:r.id===U.id,style:{animationDelay:`${.05+X*.03}s`},onClick:()=>H(U),children:[l(q2,{$rgb:U.accent}),b(ew,{children:[l(tw,{children:U.label}),l(nw,{children:U.id})]}),e.active.id===U.id&&l($t,{$tone:"accent",children:"ACTIVE"}),G&&l(rw,{$danger:!0,onClick:F=>{F.stopPropagation(),Y.tick(),S(U)},children:l(eo,{size:a(13)})})]},U.id)})})]}),b(us,{style:{animationDelay:"0.1s"},children:[l(Ve,{children:n.custom}),l(ds,{children:ip.map((U,X)=>b(ow,{style:{animationDelay:`${.08+X*.04}s`},children:[l(Ve,{children:U.label}),U.tokens.map(G=>b(iw,{children:[l(pn,{children:G.label}),he(G)]},G.key))]},U.id))})]}),b(us,{$w:300,style:{animationDelay:"0.15s"},children:[l(Ve,{children:n.preview}),l(ds,{children:b(hw,{children:[b(wt,{$gap:8,children:[l(Re,{$variant:"primary",$size:"sm",onClick:()=>Y.tick(),children:t.footer.save}),l(Re,{$variant:"secondary",$size:"sm",onClick:()=>Y.tick(),children:t.modal.decline})]}),l(dr,{value:E,min:0,max:9,onChange:R}),l(xc,{value:m,min:0,max:100,onChange:f}),l(to,{items:k,value:y,onChange:w}),b(wt,{$wrap:!0,$gap:6,children:[l($t,{$tone:"accent",children:r.label}),C.map((U,X)=>l($t,{$tone:X===0?"success":X===2?"danger":"muted",children:U.label},U.key))]})]})}),b(gw,{$gap:9,children:[h!==null&&l(mw,{children:b($t,{$tone:"success",children:[l(Ea,{size:a(11)})," ",h==="applied"?n.applied:n.saved]})}),b(Re,{$variant:"primary",disabled:d,onClick:T,children:[l(Ea,{size:a(15)})," ",n.apply]}),l(wc,{value:s,placeholder:n.name,onChange:U=>c(U.target.value),onKeyDown:U=>U.stopPropagation()}),b(Re,{$variant:"secondary",disabled:d,onClick:L,children:[l(Oh,{size:a(15)})," ",n.saveAs]}),b(Re,{$variant:"ghost",onClick:q,children:[l(mc,{size:a(15)})," ",n.exit]})]})]})]}),x!==null&&l(Br,{danger:!0,title:n.delete,description:t.v2.outfits.confirmDeleteDesc,acceptLabel:t.modal.accept,declineLabel:t.modal.decline,onAccept:Z,onDecline:()=>S(null)})]})})})},vw=15,yw=v.div`
  position: fixed;
  inset: 0;
  z-index: 420;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: radial-gradient(90% 90% at 50% 35%, rgba(0, 0, 0, 0.58) 0%, rgba(0, 0, 0, 0.84) 100%);
  animation: rl-fade-in 0.18s ease both;
`,xw=v.div`
  width: ${a(560)};
  margin-top: ${a(140)};
  display: flex;
  flex-direction: column;
  animation: rl-fade-up 0.32s cubic-bezier(0.25, 1, 0.4, 1) both;
`,$w=v.div`
  position: relative;
  border-radius: ${({theme:e})=>e.radiusLarge};
  border: 1px solid ${({theme:e})=>u(e.accent,.24)};
  ${xn};
  padding: ${a(16)} ${a(16)} ${a(14)};
  display: flex;
  flex-direction: column;
  gap: ${a(12)};
  overflow: hidden;
`,ww=v.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: ${a(12)};
`,kw=v.div`
  display: flex;
  flex-direction: column;
  gap: ${a(8)};
  max-height: ${a(560)};
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: ${a(3)};
`,bw=v(zt)`
  display: flex;
  align-items: center;
  gap: ${a(12)};
  padding: ${a(9)} ${a(12)};
  animation: rl-fade-up 0.26s ease both;
`,Sw=v.div`
  width: ${a(34)};
  height: ${a(34)};
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  clip-path: ${({theme:e})=>Lu(Math.max(6,e.chamfer-4))};
  color: ${({theme:e,$hl:t})=>u(t?e.textOnAccent:e.textMuted)};
  background: ${({theme:e,$hl:t})=>t?`linear-gradient(150deg, ${u(e.accentHover)}, ${u(e.accent)})`:`linear-gradient(180deg, ${u(e.surfaceActive,.55)}, ${u(e.surface,.7)})`};
  box-shadow: ${({theme:e,$hl:t})=>t?`0 0 ${a(16)} ${u(e.accent,.45*e.glow)}`:`inset 0 0 0 1px ${u(e.border,.07)}`};
  transition: all 0.16s ease;
`,Cw=v.span`
  flex: 1;
  min-width: 0;
  font-size: ${a(13.5)};
  font-weight: 700;
  letter-spacing: 0.5px;
  color: ${({theme:e})=>u(e.text)};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,_w=()=>{const e=ut(),t=qe(),{config:n,settings:r,data:o,outfits:i}=e,{setSection:s,setSearchOpen:c,setView:d,toggleTurntable:p,randomize:h,applyOutfit:g}=e,[x,S]=$.exports.useState(""),[_,E]=$.exports.useState(0),R=$.exports.useRef(null);$.exports.useEffect(()=>{Y.whoosh(),e.refreshOutfits()},[]);const m=$.exports.useMemo(()=>{if(!n)return[];const k=[],C=a(17);if([{id:"ped",icon:l(zh,{size:C}),title:t.sidebar.ped,enabled:n.ped},{id:"headBlend",icon:l(Jr,{size:C}),title:t.sidebar.headBlend,enabled:n.headBlend},{id:"faceFeatures",icon:l(qr,{size:C}),title:t.sidebar.faceFeatures,enabled:n.faceFeatures},{id:"headOverlays",icon:l(Mu,{size:C}),title:t.sidebar.headOverlays,enabled:n.headOverlays},{id:"hair",icon:l(Mh,{size:C}),title:t.sidebar.hair,enabled:n.headOverlays},{id:"makeup",icon:l(Tu,{size:C}),title:t.sidebar.makeup,enabled:n.headOverlays},{id:"components",icon:l(In,{size:C}),title:t.sidebar.components,enabled:n.components},{id:"props",icon:l(ei,{size:C}),title:t.sidebar.props,enabled:n.props},{id:"tattoos",icon:l(ti,{size:C}),title:t.sidebar.tattoos,enabled:n.tattoos},{id:"outfits",icon:l(ni,{size:C}),title:t.v2.outfits.title,enabled:n.outfits!==!1&&n.components}].filter(P=>P.enabled).forEach(P=>{k.push({key:`section:${P.id}`,kind:"section",icon:P.icon,title:P.title,badge:t.v2.search.go,run:()=>s(P.id)})}),n.components){const P=t.components;pl.forEach(H=>{!n.componentConfig[H.configKey]||k.push({key:`slot:component:${H.id}`,kind:"slot",icon:l(In,{size:C}),title:P[H.localeKey]||H.localeKey,badge:t.components.title,run:()=>s("components")})})}if(n.props){const P=t.props;fl.forEach(H=>{!n.propConfig[H.configKey]||k.push({key:`slot:prop:${H.id}`,kind:"prop",icon:l(ei,{size:C}),title:P[H.localeKey]||H.localeKey,badge:t.props.title,run:()=>s("props")})})}if(n.tattoos&&r){const P=o?Ar(o.model):!1,H=r.tattoos.items;Object.keys(H).forEach(T=>{if(T==="ZONE_HAIR")return;const L=H[T];!Array.isArray(L)||L.forEach((Z,q)=>{const he=P?Z.hashMale:Z.hashFemale;!he||he.length===0||k.push({key:`tattoo:${T}:${Z.collection}:${Z.name}:${q}`,kind:"tattoo",icon:l(ti,{size:C}),title:Z.label,badge:t.tattoos.title,run:()=>s("tattoos")})})})}return n.outfits!==!1&&n.components&&i.forEach(P=>{k.push({key:`outfit:${P.id}`,kind:"outfit",icon:l(ni,{size:C}),title:P.name,badge:t.v2.outfits.title,run:()=>{g(P.id)}})}),k.push({key:"action:randomAll",kind:"action",icon:l(No,{size:C}),title:t.v2.actions.randomAll,badge:t.v2.search.go,run:()=>{h("all")}}),k.push({key:"action:randomFace",kind:"action",icon:l(No,{size:C}),title:t.v2.actions.randomFace,badge:t.v2.search.go,run:()=>{h("face")}}),k.push({key:"action:randomClothes",kind:"action",icon:l(No,{size:C}),title:t.v2.actions.randomClothes,badge:t.v2.search.go,run:()=>{h("clothes")}}),n.photoMode!==!1&&k.push({key:"action:photo",kind:"action",icon:l(Pu,{size:C}),title:t.v2.actions.photo,badge:t.v2.search.go,run:()=>d("photo")}),k.push({key:"action:turntable",kind:"action",icon:l(Ph,{size:C}),title:t.v2.actions.turntable,badge:t.v2.search.go,run:()=>p()}),k},[n,r,o,i,t,s,d,p,h,g]),f=$.exports.useMemo(()=>{const k=x.trim().toLowerCase();if(!k)return m.filter(P=>P.kind==="section"||P.kind==="action");const C=[];let z=0;return m.forEach(P=>{if(P.title.toLowerCase().indexOf(k)!==-1){if(P.kind==="tattoo"){if(z>=vw)return;z+=1}C.push(P)}}),C},[m,x]);$.exports.useEffect(()=>{E(0)},[x]),$.exports.useEffect(()=>{E(k=>f.length===0?0:Math.min(k,f.length-1))},[f]),$.exports.useEffect(()=>{const k=R.current?R.current.querySelector('[data-hl="true"]'):null;k&&k.scrollIntoView({block:"nearest"})},[_,f]);const y=$.exports.useCallback(k=>{Y.select(),k.run(),c(!1)},[c]),w=$.exports.useCallback(k=>{if(k.key==="ArrowDown")k.preventDefault(),k.stopPropagation(),f.length>0&&(Y.tick(),E(C=>Math.min(f.length-1,C+1)));else if(k.key==="ArrowUp")k.preventDefault(),k.stopPropagation(),f.length>0&&(Y.tick(),E(C=>Math.max(0,C-1)));else if(k.key==="Enter"){k.preventDefault(),k.stopPropagation();const C=f[_];C&&y(C)}else k.key==="Escape"&&(k.preventDefault(),k.stopPropagation(),c(!1))},[f,_,y,c]);return l(yw,{onMouseDown:k=>k.target===k.currentTarget&&c(!1),children:l(xw,{onKeyDownCapture:w,children:b($w,{children:[l(hl,{}),b(ww,{children:[l(Ve,{children:t.v2.actions.search}),l(er,{value:x,onChange:S,placeholder:t.v2.search.placeholder,autoFocus:!0,icon:l(rr,{size:a(16)})}),f.length>0?l(kw,{ref:R,children:f.map((k,C)=>b(bw,{$interactive:!0,$active:C===_,"data-hl":C===_?"true":void 0,style:{animationDelay:`${Math.min(C,9)*30}ms`},onMouseEnter:()=>E(C),onClick:()=>y(k),children:[l(Sw,{$hl:C===_,children:k.icon}),l(Cw,{children:k.title}),l($t,{$tone:k.kind==="action"?"accent":"muted",children:k.badge})]},k.key))}):l(rn,{icon:l(rr,{size:a(22)}),title:t.v2.search.empty})]})]})})})},Ew=v.div`
  position: fixed;
  inset: 0;
  overflow: hidden;
`,zw=v.div`
  position: absolute;
  top: 0;
  bottom: 0;
  ${({$side:e})=>e==="left"?"left: 0;":"right: 0;"}
  display: flex;
  ${({$side:e})=>e==="right"&&"flex-direction: row-reverse;"}
  animation: ${({$side:e})=>e==="left"?"rl-slide-left":"rl-slide-right"} 0.45s cubic-bezier(0.25, 1, 0.4, 1) both;
`,Gh=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300' fill='none' stroke='%23ffffff' stroke-opacity='0.055' stroke-width='1'%3E%3Cpath d='M30 80c40-50 120-60 170-25s70 95 30 140-130 55-180 15S-10 130 30 80Z'/%3E%3Cpath d='M55 95c30-38 95-45 133-19s55 72 24 106-100 42-138 12S25 133 55 95Z'/%3E%3Cpath d='M80 110c20-25 65-30 90-13s37 48 16 71-68 28-93 8S60 135 80 110Z'/%3E%3Cpath d='M105 125c12-14 38-17 52-7s21 27 9 40-39 16-53 4S93 139 105 125Z'/%3E%3Cpath d='M200 258c25-24 70-20 90 4'/%3E%3Cpath d='M-8 224c22 28 66 40 100 24'/%3E%3Cpath d='M236 22c-20 18-24 48-6 70'/%3E%3C/svg%3E")`,Mw=v.div`
  width: ${a(104)};
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: ${a(18)} 0 ${a(14)};
  gap: ${a(4)};
  position: relative;
  ${xn};
  border-right: 1px solid ${({theme:e})=>u(e.border,.06)};
  overflow-y: auto;
  overflow-x: hidden;

  /* the rail scrolls on tiny screens but never shows a bar */
  &::-webkit-scrollbar {
    display: none;
  }

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background-image: ${Gh};
    background-size: ${a(280)};
    background-repeat: repeat;
    pointer-events: none;
  }

  /* accent beam bleeding from the top */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: ${a(190)};
    background: linear-gradient(180deg, ${({theme:e})=>u(e.accent,.12)} 0%, transparent 100%);
    pointer-events: none;
  }
`,Tw=v.div`
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
`,Pw=v.div`
  position: absolute;
  left: 0;
  right: 0;
  height: ${a(130)};
  background: linear-gradient(
    180deg,
    transparent 0%,
    ${({theme:e})=>u(e.accent,.06)} 50%,
    transparent 100%
  );
  animation: rl-rail-scan 8.5s linear infinite;
`,Ow=v.div`
  width: ${a(26)};
  height: 1px;
  flex-shrink: 0;
  margin: ${a(4)} 0;
  background: linear-gradient(
    90deg,
    transparent,
    ${({theme:e})=>u(e.border,.18)},
    transparent
  );
`,Aw=v.div`
  margin-top: auto;
  padding-top: ${a(12)};
  display: flex;
  flex-direction: column;
  gap: ${a(5)};
  align-items: center;
`,Lw=v.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${a(8)};
  margin-bottom: ${a(14)};
`,Hp=v.div`
  width: ${a(44)};
  height: ${a(44)};
  display: flex;
  align-items: center;
  justify-content: center;
  clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
  background: linear-gradient(145deg, ${({theme:e})=>u(e.accentHover)}, ${({theme:e})=>u(e.accent)});
  color: ${({theme:e})=>u(e.textOnAccent)};
  font-weight: 900;
  font-size: ${a(20)};
  letter-spacing: -1px;
  box-shadow: 0 0 ${a(22)} ${({theme:e})=>u(e.accent,.45*e.glow)};
`,Zh=v.button`
  position: relative;
  width: ${a(88)};
  padding: ${a(10)} 0 ${a(9)};
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${a(6)};
  border: none;
  cursor: pointer;
  border-radius: ${a(14)};
  color: ${({theme:e,$active:t})=>u(t?e.textOnAccent:e.textFaint)};
  transition: color 0.18s ease, transform 0.18s ease, background 0.22s ease, box-shadow 0.22s ease;
  animation: rl-slide-left 0.35s ease backwards;
  animation-delay: ${({$idx:e})=>.04+e*.035}s;
  z-index: 1;

  ${({theme:e,$active:t})=>t?ye`
          /* ACTIVE = full accent block */
          background:
            radial-gradient(90% 55% at 50% 0%, rgba(255, 255, 255, 0.18) 0%, transparent 60%),
            linear-gradient(165deg, ${u(e.accentHover)} 0%, ${u(e.accent)} 80%);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.28),
            0 ${a(6)} ${a(20)} rgba(0, 0, 0, 0.35),
            0 0 ${a(26)} ${u(e.accent,.45*e.glow)};
        `:ye`
          background: transparent;

          &:hover {
            color: ${u(e.text)};
            transform: translateY(-1px);
            background: ${u(e.border,.05)};
            box-shadow: inset 0 0 0 1px ${u(e.border,.09)};
          }
        `}

  &:active {
    transform: scale(0.96);
  }

  /* notch pointing into the panel when active */
  &::before {
    content: '';
    position: absolute;
    right: ${a(-4)};
    top: 50%;
    width: ${a(9)};
    height: ${a(9)};
    border-radius: ${a(2)};
    transform: translateY(-50%) rotate(45deg) scale(${({$active:e})=>e?1:0});
    background: ${({theme:e})=>u(e.accent)};
    box-shadow: 0 0 ${a(10)} ${({theme:e})=>u(e.accent,.6*e.glow)};
    transition: transform 0.22s cubic-bezier(0.3, 1.4, 0.5, 1);
  }
`,Rw=v.div`
  width: ${a(42)};
  height: ${a(42)};
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${a(13)};
  transition: all 0.2s ease;

  ${({theme:e,$active:t})=>t?ye`
          /* icon sits directly on the accent block */
          background: transparent;
          color: ${u(e.textOnAccent)};
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35));
          transform: scale(1.08);
        `:ye`
          background: linear-gradient(180deg, ${u(e.border,.06)}, ${u(e.border,.02)});
          box-shadow:
            inset 0 1px 0 ${u(e.border,.1)},
            inset 0 0 0 1px ${u(e.border,.08)};

          ${Zh}:hover & {
            background: linear-gradient(180deg, ${u(e.border,.1)}, ${u(e.border,.04)});
            box-shadow:
              inset 0 1px 0 ${u(e.border,.12)},
              inset 0 0 0 1px ${u(e.accent,.35)};
          }
        `}
`,Nw=v.span`
  font-size: ${a(10.2)};
  letter-spacing: ${a(.8)};
  text-transform: uppercase;
  font-weight: 800;
  max-width: ${a(92)};
  text-align: center;
  line-height: 1.2;
  transition: color 0.2s ease, text-shadow 0.2s ease;
  ${({$active:e})=>e&&ye`
      color: rgba(255, 255, 255, 0.95);
      text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
    `}
`,Fw=v.div`
  position: absolute;
  top: 0;
  bottom: 0;
  ${({$side:e})=>e==="left"?"right: 0;":"left: 0;"}
  width: 2px;
  background: linear-gradient(
    180deg,
    transparent 0%,
    ${({theme:e})=>u(e.accent,.7)} 18%,
    ${({theme:e})=>u(e.accent,.1)} 55%,
    transparent 100%
  );
`,Iw=v.div`
  width: ${a(470)};
  display: flex;
  flex-direction: column;
  position: relative;
  ${xn};

  /* accent aurora bloom behind the header */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: ${a(220)};
    background: radial-gradient(
      85% 75% at 24% 0%,
      ${({theme:e})=>u(e.accent,.08)} 0%,
      transparent 68%
    );
    pointer-events: none;
  }

  /* topo pattern fading out below the header (cohesion with the rail) */
  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: ${a(260)};
    background-image: ${Gh};
    background-size: ${a(420)};
    background-repeat: repeat;
    opacity: 0.5;
    -webkit-mask-image: linear-gradient(180deg, black 0%, transparent 92%);
    pointer-events: none;
  }
`,Dw=v.div`
  padding: ${a(26)} ${a(28)} ${a(16)};
  display: flex;
  flex-direction: column;
  gap: ${a(14)};
  position: relative;
  z-index: 1;
`,Bw=v.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`,jw=v.span`
  font-size: ${a(15)};
  font-weight: 900;
  letter-spacing: ${a(2.4)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.text)};
`,Hw=v.div`
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding: ${a(6)} ${a(28)} ${a(20)};
  position: relative;
  z-index: 1;
  /* entrance animations translate children; reserving the gutter stops the
     scrollbar from popping in/out during those few hundred ms */
  scrollbar-gutter: stable;
  /* keyed per section — every section change slides in smoothly */
  animation: rl-fade-up 0.28s ease;
`,Uw=v.div`
  padding: ${a(16)} ${a(28)} ${a(22)};
  display: flex;
  gap: ${a(11)};
  position: relative;
  z-index: 1;
  border-top: 1px solid ${({theme:e})=>u(e.border,.06)};

  > button {
    flex: 1;
  }
`,Nu=ye`
  display: flex;
  align-items: center;
  gap: ${a(6)};
  padding: ${a(7)} ${a(9)};
  border-radius: 999px;
  ${xn};
  border: 1px solid ${({theme:e})=>u(e.border,.09)};
`,Tt=v(Rt)`
  width: ${a(40)};
  height: ${a(40)};
  border-radius: 50%;
`,Ww=v.div`
  position: absolute;
  top: ${a(18)};
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${a(8)};
  pointer-events: none;
  z-index: 40;

  > * {
    pointer-events: auto;
  }
`,Vw=v.div`
  position: absolute;
  bottom: ${a(24)};
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  pointer-events: none;
  z-index: 40;

  > * {
    pointer-events: auto;
  }
`,Kw=v.div`
  position: absolute;
  top: 0;
  bottom: 0;
  ${({$side:e})=>e==="left"?`right: ${a(18)};`:`left: ${a(18)};`}
  display: flex;
  align-items: center;
  pointer-events: none;
  z-index: 40;

  > * {
    pointer-events: auto;
  }
`,Yw=v.div`
  ${Nu};
  animation: rl-fade-in 0.5s 0.15s ease backwards;
`,Gw=v.div`
  ${Nu};
  flex-direction: column;
  padding: ${a(9)} ${a(7)};
  animation: rl-fade-in 0.5s 0.25s ease backwards;
`,Zw=v.div`
  ${Nu};
  animation: rl-fade-in 0.25s ease backwards;
`,Bi=v.div`
  width: ${a(4)};
  height: ${a(4)};
  border-radius: 50%;
  align-self: center;
  margin: 0 ${a(3)};
  background: ${({theme:e})=>u(e.border,.25)};
`,Qw=v.div`
  display: flex;
  align-items: center;
  gap: ${a(2)};
  padding: ${a(5)} ${a(7)};
  border-radius: 999px;
  background:
    linear-gradient(155deg, ${({theme:e})=>u(e.border,.06)} 0%, transparent 45%),
    linear-gradient(
      180deg,
      ${({theme:e})=>u(e.surfaceAlt,.9)} 0%,
      ${({theme:e})=>u(e.bgPanel,.94)} 100%
    );
  box-shadow:
    inset 0 1px 0 ${({theme:e})=>u(e.border,.14)},
    inset 0 0 0 1px ${({theme:e})=>u(e.border,.08)},
    0 ${a(10)} ${a(26)} rgba(0, 0, 0, 0.5);
  animation: rl-fade-in 0.6s 0.5s ease both;
`,Up=v.span`
  width: ${a(3.5)};
  height: ${a(3.5)};
  border-radius: 50%;
  margin: 0 ${a(4)};
  background: ${({theme:e})=>u(e.border,.25)};
`,fs=v.div`
  display: flex;
  align-items: center;
  gap: ${a(8)};
  padding: ${a(5)} ${a(11)} ${a(5)} ${a(6)};
  border-radius: 999px;
  font-size: ${a(11.5)};
  font-weight: 700;
  letter-spacing: 0.5px;
  color: ${({theme:e})=>u(e.textMuted)};
  cursor: ${({$clickable:e})=>e?"pointer":"default"};
  transition: color 0.15s ease, background 0.15s ease;

  ${({$clickable:e,theme:t})=>e&&ye`
      &:hover {
        color: ${u(t.text)};
        background: ${u(t.border,.06)};
      }
    `}
`,Wp=v.span`
  width: ${a(26)};
  height: ${a(26)};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  color: ${({theme:e})=>u(e.accent)};
  background: ${({theme:e})=>u(e.accent,.1)};
  box-shadow: inset 0 0 0 1px ${({theme:e})=>u(e.accent,.28)};
`,hs=v.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: ${a(20)};
  height: ${a(20)};
  padding: 0 ${a(5)};
  border-radius: ${a(6)};
  font-size: ${a(10)};
  font-weight: 800;
  color: ${({theme:e})=>u(e.text)};
  background: linear-gradient(180deg, ${({theme:e})=>u(e.border,.12)}, ${({theme:e})=>u(e.border,.05)});
  box-shadow:
    inset 0 1px 0 ${({theme:e})=>u(e.border,.18)},
    inset 0 0 0 1px ${({theme:e})=>u(e.border,.1)},
    0 1px 2px rgba(0, 0, 0, 0.4);
`,Xw=v.div`
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${a(20)};
  z-index: 600;
  background: radial-gradient(80% 80% at 50% 45%, rgba(8, 9, 12, 0.82) 0%, rgba(5, 6, 8, 0.95) 100%);
  animation: rl-fade-in 0.2s ease both;
`,Jw=v.div`
  font-size: ${a(24)};
  font-weight: 900;
  letter-spacing: ${a(5)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.text)};
`,qw=v.div`
  width: ${a(240)};
  height: ${a(4)};
  border-radius: 2px;
  overflow: hidden;
  background: ${({theme:e})=>u(e.surfaceActive,.7)};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 40%;
    border-radius: 2px;
    background: linear-gradient(90deg, transparent, ${({theme:e})=>u(e.accent)}, transparent);
    animation: rl-shimmer 1.1s linear infinite;
    background-size: 840px 100%;
  }
`,e5=v.div`
  font-size: ${a(12.5)};
  letter-spacing: ${a(1.5)};
  text-transform: uppercase;
  color: ${({theme:e})=>u(e.textMuted)};
  animation: rl-pulse 1.6s ease infinite;
`,t5=()=>{const e=ut(),t=qe(),n=Xh(),r=_u(),[o,i]=$.exports.useState(!1),s=$.exports.useRef({dragging:!1,lastX:0,lastY:0,pending:0,pendingH:0,pendingZoom:0,raf:0}),c=$.exports.useRef(null),d=$.exports.useCallback(()=>{Y.tick(),ee.post("appearance_camera_adjust",{reset:!0})},[]),p=r.panelSide,{config:h,data:g,settings:x,visible:S,loading:_}=e;$.exports.useEffect(()=>(sp((T,L)=>{!e.visible||n.editorOpen||(T==="a"?ee.post("appearance_camera_orbit",{delta:-4}):T==="d"?ee.post("appearance_camera_orbit",{delta:4}):T==="r"&&!L.ctrlKey?d():T==="z"&&(L.ctrlKey||L.metaKey)&&!L.shiftKey?e.undo():T==="y"&&L.ctrlKey||T==="z"&&L.ctrlKey&&L.shiftKey?e.redo():T==="f"&&!L.ctrlKey?(L.preventDefault(),e.setSearchOpen(!0)):T==="escape"&&(e.modal?e.setModal(null):e.searchOpen?e.setSearchOpen(!1):e.view==="photo"?e.setView("editor"):h!=null&&h.enableExit&&e.setModal("exit")))}),()=>sp(null)),[e,n.editorOpen,h]);const E=$.exports.useCallback(()=>{const T=s.current;T.raf=0,T.pending!==0&&(ee.post("appearance_camera_orbit",{delta:T.pending}),T.pending=0),(T.pendingH!==0||T.pendingZoom!==0)&&(ee.post("appearance_camera_adjust",{height:T.pendingH,zoom:T.pendingZoom}),T.pendingH=0,T.pendingZoom=0)},[]),R=$.exports.useCallback(T=>{if(T.target!==T.currentTarget)return;const L=s.current;L.dragging=!0,L.lastX=T.clientX,L.lastY=T.clientY;const Z=he=>{if(!L.dragging)return;const U=he.clientX-L.lastX,X=he.clientY-L.lastY;L.lastX=he.clientX,L.lastY=he.clientY,L.pending+=U*.32,L.pendingH+=X*.0032,L.raf||(L.raf=window.requestAnimationFrame(E))},q=()=>{L.dragging=!1,window.removeEventListener("mousemove",Z),window.removeEventListener("mouseup",q)};window.addEventListener("mousemove",Z),window.addEventListener("mouseup",q)},[E]),m=$.exports.useCallback(T=>{if(T.target!==T.currentTarget)return;const L=s.current;L.pendingZoom+=Math.sign(T.deltaY)*.09,L.raf||(L.raf=window.requestAnimationFrame(E))},[E]),f=$.exports.useCallback(T=>{y(),ee.post("appearance_camera_orbit",{delta:T*3.5}),c.current=window.setInterval(()=>{ee.post("appearance_camera_orbit",{delta:T*3.5})},45)},[]),y=$.exports.useCallback(()=>{c.current!==null&&(window.clearInterval(c.current),c.current=null)},[]),w=$.exports.useMemo(()=>h?[{id:"ped",icon:l(zh,{size:a(21)}),label:t.sidebar.ped,enabled:h.ped},{id:"headBlend",icon:l(Jr,{size:a(21)}),label:t.sidebar.headBlend,enabled:h.headBlend},{id:"faceFeatures",icon:l(qr,{size:a(21)}),label:t.sidebar.faceFeatures,enabled:h.faceFeatures},{id:"headOverlays",icon:l(Mu,{size:a(21)}),label:t.sidebar.headOverlays,enabled:h.headOverlays},{id:"hair",icon:l(Mh,{size:a(21)}),label:t.sidebar.hair,enabled:h.headOverlays},{id:"makeup",icon:l(Tu,{size:a(21)}),label:t.sidebar.makeup,enabled:h.headOverlays},{id:"components",icon:l(In,{size:a(21)}),label:t.sidebar.components,enabled:h.components},{id:"props",icon:l(ei,{size:a(21)}),label:t.sidebar.props,enabled:h.props},{id:"tattoos",icon:l(ti,{size:a(21)}),label:t.sidebar.tattoos,enabled:h.tattoos},{id:"outfits",icon:l(ni,{size:a(21)}),label:t.v2.outfits.title,enabled:h.outfits!==!1&&h.components}].filter(T=>T.enabled):[],[h,t]),k=$.exports.useMemo(()=>({ped:{title:t.sidebar.ped,subtitle:t.header.subtitle},headBlend:{title:t.sidebar.headBlend,subtitle:t.header.subtitle},faceFeatures:{title:t.sidebar.faceFeatures,subtitle:t.header.subtitle},headOverlays:{title:t.sidebar.headOverlays,subtitle:t.header.subtitle},hair:{title:t.sidebar.hair,subtitle:t.header.subtitle},makeup:{title:t.sidebar.makeup,subtitle:t.header.subtitle},components:{title:t.sidebar.components,subtitle:t.header.subtitle},props:{title:t.sidebar.props,subtitle:t.header.subtitle},tattoos:{title:t.sidebar.tattoos,subtitle:t.header.subtitle},outfits:{title:t.v2.outfits.title,subtitle:t.v2.outfits.subtitle}}),[t]);if(!S)return n.editorOpen?l(jp,{}):null;if(_||!h||!g||!x)return b(Xw,{children:[l(Hp,{as:"div",children:(r.brandName||"R")[0]}),l(Jw,{children:r.brandName}),l(qw,{}),b(e5,{children:[t.v2.loading,"\u2026"]})]});const C=()=>{switch(e.section){case"ped":return l(Cx,{});case"headBlend":return l(Lx,{});case"faceFeatures":return l(Qx,{});case"headOverlays":return l(qx,{});case"hair":return l(p$,{});case"makeup":return l(m$,{});case"components":return l(l2,{});case"props":return l(s2,{});case"tattoos":return l(x2,{});case"outfits":return l(M2,{});default:return null}},z=[{id:"default",icon:l(Au,{size:a(16)}),label:t.v2.lights.default},{id:"studio",icon:l(Lh,{size:a(16)}),label:t.v2.lights.studio},{id:"day",icon:l(vc,{size:a(16)}),label:t.v2.lights.day},{id:"sunset",icon:l(Ah,{size:a(16)}),label:t.v2.lights.sunset},{id:"night",icon:l(yc,{size:a(16)}),label:t.v2.lights.night}],P=[{key:"face",icon:l(qr,{size:a(17)}),label:t.camera.head},{key:"body",icon:l(Bh,{size:a(17)}),label:t.camera.torso},{key:"legs",icon:l(jh,{size:a(17)}),label:t.camera.legs},{key:"feet",icon:l(zy,{size:a(17)}),label:t.components.shoes},{key:"default",icon:l(Dh,{size:a(17)}),label:"100%"}],H=e.view==="photo";return b(Ew,{onMouseDown:R,onWheel:m,children:[!H&&b(zw,{$side:p,children:[b(Mw,{children:[l(Tw,{children:l(Pw,{})}),b(Lw,{children:[l(Hp,{children:(r.brandName||"R")[0]}),l(za,{count:2,size:16})]}),w.map((T,L)=>b(on.Fragment,{children:[L>0&&l(Ow,{}),b(Zh,{$active:e.section===T.id,$idx:L,onMouseEnter:()=>Y.hover(),onClick:()=>e.setSection(T.id),children:[l(Rw,{$active:e.section===T.id,children:T.icon}),l(Nw,{$active:e.section===T.id,children:T.label})]})]},T.id)),l(Aw,{children:l(za,{count:2,size:14})}),l(Fw,{$side:p})]}),b(Iw,{children:[l(hl,{}),b(Dw,{children:[b(Bw,{children:[l(jw,{children:r.brandName}),l(Me,{"data-tip":t.v2.completeness,$below:!0,children:l(Xy,{pct:e.completeness,size:40})})]}),l(Ly,{title:k[e.section].title,subtitle:k[e.section].subtitle})]}),l(Hw,{children:C()},e.section),b(Uw,{children:[h.enableExit&&b(Re,{$variant:"ghost",onClick:()=>e.setModal("exit"),children:[l(by,{size:a(15)})," ",t.footer.cancel]}),b(n5,{$hot:e.canUndo,$variant:"primary",onClick:()=>e.setModal("save"),children:[l(Oh,{size:a(15)})," ",t.footer.save]})]})]})]}),!H&&b(Ww,{$side:p,children:[b(Yw,{children:[l(Me,{"data-tip":`${t.v2.actions.undo} (Ctrl+Z)`,$below:!0,children:l(Tt,{onClick:e.undo,disabled:!e.canUndo,style:{opacity:e.canUndo?1:.35},children:l(Th,{size:a(17)})})}),l(Me,{"data-tip":`${t.v2.actions.redo} (Ctrl+Y)`,$below:!0,children:l(Tt,{onClick:e.redo,disabled:!e.canRedo,style:{opacity:e.canRedo?1:.35},children:l(hy,{size:a(17)})})}),l(Bi,{}),l(Me,{"data-tip":`${t.v2.actions.search} (F)`,$below:!0,children:l(Tt,{onClick:()=>e.setSearchOpen(!0),children:l(rr,{size:a(17)})})}),l(Me,{"data-tip":t.v2.actions.randomize,$below:!0,children:l(Tt,{onClick:()=>e.randomize("all"),children:l(No,{size:a(17)})})}),l(Me,{"data-tip":t.v2.actions.compare,$below:!0,children:l(Tt,{$active:e.comparing,onMouseDown:()=>e.setComparing(!0),onMouseUp:()=>e.setComparing(!1),onMouseLeave:()=>e.comparing&&e.setComparing(!1),children:l(gy,{size:a(17)})})}),l(Bi,{}),l(Me,{"data-tip":t.v2.actions.turntable,$below:!0,children:l(Tt,{$active:e.turntable,onClick:e.toggleTurntable,children:l(Ph,{size:a(17)})})}),l(Me,{"data-tip":t.v2.actions.light,$below:!0,children:l(Tt,{$active:o||e.light!=="default",onClick:()=>i(T=>!T),children:l(my,{size:a(17)})})}),h.photoMode!==!1&&l(Me,{"data-tip":t.v2.actions.photo,$below:!0,children:l(Tt,{$active:e.view==="photo",onClick:()=>e.setView(e.view==="photo"?"editor":"photo"),children:l(Pu,{size:a(17)})})})]}),o&&l(Zw,{children:z.map(T=>l(Me,{"data-tip":T.label,$below:!0,children:l(Tt,{$active:e.light===T.id,onClick:()=>{e.setLight(T.id),i(!1)},children:T.icon})},T.id))})]}),!H&&l(Kw,{$side:p,children:b(Gw,{children:[l(Me,{"data-tip":t.controls.rotateLeft,$placement:p==="left"?"left":"right",children:l(Tt,{onMouseDown:()=>f(1),onMouseUp:y,onMouseLeave:y,children:l(vy,{size:a(17)})})}),l(Bi,{}),P.map(T=>l(Me,{"data-tip":T.label,$placement:p==="left"?"left":"right",children:l(Tt,{$active:e.camera===T.key,onClick:()=>e.setCamera(T.key),children:T.icon})},T.key)),l(Bi,{}),l(Me,{"data-tip":t.controls.rotateRight,$placement:p==="left"?"left":"right",children:l(Tt,{onMouseDown:()=>f(-1),onMouseUp:y,onMouseLeave:y,children:l(yy,{size:a(17)})})})]})}),!H&&l(Vw,{$side:p,children:b(Qw,{children:[b(fs,{children:[l(Wp,{children:l(Ey,{size:a(14)})}),t.v2.cam.rotate,l(hs,{children:"A"}),l(hs,{children:"D"})]}),l(Up,{}),b(fs,{children:[l(Wp,{children:l(_y,{size:a(14)})}),t.v2.cam.zoom]}),l(Up,{}),b(fs,{$clickable:!0,onClick:d,children:[l(hs,{children:"R"})," ",t.v2.cam.reset]})]})}),e.searchOpen&&l(_w,{}),e.view==="photo"&&l(H2,{}),n.editorOpen&&l(jp,{}),e.draftAvailable&&l(Br,{title:t.v2.draft.title,description:t.v2.draft.description,acceptLabel:t.v2.draft.restore,declineLabel:t.v2.draft.discard,onAccept:e.restoreDraft,onDecline:e.dismissDraft}),e.modal==="save"&&l(Br,{title:t.modal.save.title,description:t.modal.save.description,acceptLabel:t.modal.accept,declineLabel:t.modal.decline,onAccept:()=>{e.setModal(null),e.save()},onDecline:()=>e.setModal(null)}),e.modal==="exit"&&l(Br,{danger:!0,title:t.modal.exit.title,description:t.modal.exit.description,acceptLabel:t.modal.accept,declineLabel:t.modal.decline,onAccept:()=>{e.setModal(null),e.exit()},onDecline:()=>e.setModal(null)}),l(dx,{}),e.comparing&&l(r5,{children:l($t,{$tone:"accent",children:"ORIGINAL"})}),e.loading&&l(o5,{children:l(vl,{})})]})},n5=v(Re)`
  ${({$hot:e,theme:t})=>e&&ye`
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.22),
        0 ${a(4)} ${a(18)} ${u(t.accent,.5*t.glow)},
        0 0 ${a(30)} ${u(t.accent,.28*t.glow)};
    `}
`,r5=v.div`
  position: absolute;
  top: ${a(90)};
  left: 50%;
  transform: translateX(-50%);
  animation: rl-pulse 1.2s ease infinite;
`,o5=v.div`
  position: absolute;
  bottom: ${a(26)};
  left: 50%;
  transform: translateX(-50%);
`,Qh=$.exports.createContext({}),Xh=()=>$.exports.useContext(Qh),i5=xh`
  :root {
    ${({$t:e})=>$h.map(t=>`--rl-${t}: ${e[t]};`).join(`
    `)}
  }
`,a5=()=>{const[e,t]=$.exports.useState(pc),[n,r]=$.exports.useState(Or),[o,i]=$.exports.useState(!1),[s,c]=$.exports.useState(!1),[d,p]=$.exports.useState(null),h=$.exports.useCallback(w=>{const k=Or.find(C=>C.id===(w==null?void 0:w.id));return _n(k?{...k,...w}:w)},[]),g=$.exports.useCallback(async()=>{var H;const w=await ee.post("theme_get_all");if(!w)return;const k=Array.isArray(w.themes)?w.themes:[],C=[...Or.map(T=>{const L=k.find(Z=>(Z==null?void 0:Z.id)===T.id);return L?_n({...T,...L}):T}),...k.filter(T=>(T==null?void 0:T.id)&&!Or.some(L=>L.id===T.id)).map(_n)];r(C);const z=w.activeId||((H=w.active)==null?void 0:H.id),P=w.active?h(w.active):C.find(T=>T.id===z)||pc;t(P),i(!!w.isAdmin)},[h]);$.exports.useEffect(()=>{g(),ee.onEvent("appearance_theme_update",w=>{w&&t(h(w))}),ee.onEvent("appearance_open_theme_editor",()=>{g().then(()=>c(!0))})},[g,h]);const x=$.exports.useCallback(()=>c(!0),[]),S=$.exports.useCallback(()=>{c(!1),p(null),ee.post("theme_close_editor")},[]),_=$.exports.useCallback(async w=>{const k=await ee.post("theme_apply_active",{id:w});k!=null&&k.theme&&t(h(k.theme))},[h]),E=$.exports.useCallback(async w=>{const k=await ee.post("theme_save",{theme:w});return k!=null&&k.ok?(Array.isArray(k.themes)&&r(k.themes.map(_n)),!0):!1},[]),R=$.exports.useCallback(async w=>{const k=await ee.post("theme_delete",{id:w});(k==null?void 0:k.ok)&&Array.isArray(k.themes)&&r(k.themes.map(_n))},[]),m=$.exports.useMemo(()=>({active:e,themes:n,isAdmin:o,editorOpen:s,preview:d,setPreview:p,openEditor:x,closeEditor:S,applyTheme:_,saveTheme:E,deleteTheme:R,refresh:g}),[e,n,o,s,d,x,S,_,E,R,g]),f=d||e;$.exports.useEffect(()=>{ry(f.sounds)},[f.sounds]);const y=$.exports.useMemo(()=>jv(f),[f]);return l(Qh.Provider,{value:m,children:l(Dv,{theme:y,children:l(uy,{children:b(fy,{children:[l(qv,{}),l(t5,{}),l(i5,{$t:f}),l(ty,{})]})})})})},Vp=document.getElementById("root");Vp&&nh(Vp).render(l(on.StrictMode,{children:l(a5,{})}));
