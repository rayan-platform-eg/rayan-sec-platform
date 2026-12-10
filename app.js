(()=>{var ax=Object.create;var Ad=Object.defineProperty;var sx=Object.getOwnPropertyDescriptor;var nx=Object.getOwnPropertyNames;var ix=Object.getPrototypeOf,ox=Object.prototype.hasOwnProperty;var Ce=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(a){throw e=0,a}};var wx=(t,e,a,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of nx(e))!ox.call(t,n)&&n!==a&&Ad(t,n,{get:()=>e[n],enumerable:!(s=sx(e,n))||s.enumerable});return t};var _=(t,e,a)=>(a=t!=null?ax(ix(t)):{},wx(e||!t||!t.__esModule?Ad(a,"default",{value:t,enumerable:!0}):a,t));var wm=Ce(bt=>{"use strict";function Kc(t,e){var a=t.length;t.push(e);t:for(;0<a;){var s=a-1>>>1,n=t[s];if(0<go(n,e))t[s]=e,t[a]=n,a=s;else break t}}function Ue(t){return t.length===0?null:t[0]}function zo(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;t:for(var s=0,n=t.length,i=n>>>1;s<i;){var o=2*(s+1)-1,c=t[o],p=o+1,h=t[p];if(0>go(c,a))p<n&&0>go(h,c)?(t[s]=h,t[p]=a,s=p):(t[s]=c,t[o]=a,s=o);else if(p<n&&0>go(h,a))t[s]=h,t[p]=a,s=p;else break t}}return e}function go(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}bt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(_d=performance,bt.unstable_now=function(){return _d.now()}):(Uc=Date,$d=Uc.now(),bt.unstable_now=function(){return Uc.now()-$d});var _d,Uc,$d,ca=[],Na=[],cx=1,Xe=null,Bt=3,Hc=!1,_n=!1,$n=!1,Ec=!1,am=typeof setTimeout=="function"?setTimeout:null,sm=typeof clearTimeout=="function"?clearTimeout:null,tm=typeof setImmediate<"u"?setImmediate:null;function xo(t){for(var e=Ue(Na);e!==null;){if(e.callback===null)zo(Na);else if(e.startTime<=t)zo(Na),e.sortIndex=e.expirationTime,Kc(ca,e);else break;e=Ue(Na)}}function Qc(t){if($n=!1,xo(t),!_n)if(Ue(ca)!==null)_n=!0,js||(js=!0,Us());else{var e=Ue(Na);e!==null&&Bc(Qc,e.startTime-t)}}var js=!1,ti=-1,nm=5,im=-1;function om(){return Ec?!0:!(bt.unstable_now()-im<nm)}function jc(){if(Ec=!1,js){var t=bt.unstable_now();im=t;var e=!0;try{t:{_n=!1,$n&&($n=!1,sm(ti),ti=-1),Hc=!0;var a=Bt;try{e:{for(xo(t),Xe=Ue(ca);Xe!==null&&!(Xe.expirationTime>t&&om());){var s=Xe.callback;if(typeof s=="function"){Xe.callback=null,Bt=Xe.priorityLevel;var n=s(Xe.expirationTime<=t);if(t=bt.unstable_now(),typeof n=="function"){Xe.callback=n,xo(t),e=!0;break e}Xe===Ue(ca)&&zo(ca),xo(t)}else zo(ca);Xe=Ue(ca)}if(Xe!==null)e=!0;else{var i=Ue(Na);i!==null&&Bc(Qc,i.startTime-t),e=!1}}break t}finally{Xe=null,Bt=a,Hc=!1}e=void 0}}finally{e?Us():js=!1}}}var Us;typeof tm=="function"?Us=function(){tm(jc)}:typeof MessageChannel<"u"?(Oc=new MessageChannel,em=Oc.port2,Oc.port1.onmessage=jc,Us=function(){em.postMessage(null)}):Us=function(){am(jc,0)};var Oc,em;function Bc(t,e){ti=am(function(){t(bt.unstable_now())},e)}bt.unstable_IdlePriority=5;bt.unstable_ImmediatePriority=1;bt.unstable_LowPriority=4;bt.unstable_NormalPriority=3;bt.unstable_Profiling=null;bt.unstable_UserBlockingPriority=2;bt.unstable_cancelCallback=function(t){t.callback=null};bt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):nm=0<t?Math.floor(1e3/t):5};bt.unstable_getCurrentPriorityLevel=function(){return Bt};bt.unstable_next=function(t){switch(Bt){case 1:case 2:case 3:var e=3;break;default:e=Bt}var a=Bt;Bt=e;try{return t()}finally{Bt=a}};bt.unstable_requestPaint=function(){Ec=!0};bt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=Bt;Bt=t;try{return e()}finally{Bt=a}};bt.unstable_scheduleCallback=function(t,e,a){var s=bt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?s+a:s):a=s,t){case 1:var n=-1;break;case 2:n=250;break;case 5:n=1073741823;break;case 4:n=1e4;break;default:n=5e3}return n=a+n,t={id:cx++,callback:e,priorityLevel:t,startTime:a,expirationTime:n,sortIndex:-1},a>s?(t.sortIndex=a,Kc(Na,t),Ue(ca)===null&&t===Ue(Na)&&($n?(sm(ti),ti=-1):$n=!0,Bc(Qc,a-s))):(t.sortIndex=n,Kc(ca,t),_n||Hc||(_n=!0,js||(js=!0,Us()))),t};bt.unstable_shouldYield=om;bt.unstable_wrapCallback=function(t){var e=Bt;return function(){var a=Bt;Bt=e;try{return t.apply(this,arguments)}finally{Bt=a}}}});var pm=Ce((Y5,cm)=>{"use strict";cm.exports=wm()});var Gm=Ce(C=>{"use strict";var _c=Symbol.for("react.transitional.element"),px=Symbol.for("react.portal"),hx=Symbol.for("react.fragment"),yx=Symbol.for("react.strict_mode"),dx=Symbol.for("react.profiler"),mx=Symbol.for("react.consumer"),lx=Symbol.for("react.context"),ux=Symbol.for("react.forward_ref"),rx=Symbol.for("react.suspense"),bx=Symbol.for("react.memo"),lm=Symbol.for("react.lazy"),gx=Symbol.for("react.activity"),xx=Symbol.for("react.view_transition"),hm=Symbol.iterator;function zx(t){return t===null||typeof t!="object"?null:(t=hm&&t[hm]||t["@@iterator"],typeof t=="function"?t:null)}var um={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},rm=Object.assign,bm={};function Ks(t,e,a){this.props=t,this.context=e,this.refs=bm,this.updater=a||um}Ks.prototype.isReactComponent={};Ks.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ks.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function gm(){}gm.prototype=Ks.prototype;function $c(t,e,a){this.props=t,this.context=e,this.refs=bm,this.updater=a||um}var tp=$c.prototype=new gm;tp.constructor=$c;rm(tp,Ks.prototype);tp.isPureReactComponent=!0;var ym=Array.isArray;function Ac(){}var yt={H:null,A:null,T:null,S:null},xm=Object.prototype.hasOwnProperty;function ep(t,e,a){var s=a.ref;return{$$typeof:_c,type:t,key:e,ref:s!==void 0?s:null,props:a}}function Zx(t,e){return ep(t.type,e,t.props)}function ap(t){return typeof t=="object"&&t!==null&&t.$$typeof===_c}function Gx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var dm=/\/+/g;function Pc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Gx(""+t.key):e.toString(36)}function Wx(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Ac,Ac):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Os(t,e,a,s,n){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"bigint":case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case _c:case px:o=!0;break;case lm:return o=t._init,Os(o(t._payload),e,a,s,n)}}if(o)return n=n(t),o=s===""?"."+Pc(t,0):s,ym(n)?(a="",o!=null&&(a=o.replace(dm,"$&/")+"/"),Os(n,e,a,"",function(h){return h})):n!=null&&(ap(n)&&(n=Zx(n,a+(n.key==null||t&&t.key===n.key?"":(""+n.key).replace(dm,"$&/")+"/")+o)),e.push(n)),1;o=0;var c=s===""?".":s+":";if(ym(t))for(var p=0;p<t.length;p++)s=t[p],i=c+Pc(s,p),o+=Os(s,e,a,i,n);else if(p=zx(t),typeof p=="function")for(t=p.call(t),p=0;!(s=t.next()).done;)s=s.value,i=c+Pc(s,p++),o+=Os(s,e,a,i,n);else if(i==="object"){if(typeof t.then=="function")return Os(Wx(t),e,a,s,n);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return o}function Zo(t,e,a){if(t==null)return t;var s=[],n=0;return Os(t,s,"","",function(i){return e.call(a,i,n++)}),s}function Xx(t){if(t._status===-1){var e=t._result,a=e();a.then(function(s){(t._status===0||t._status===-1)&&(t._status=1,t._result=s,a.status===void 0&&(a.status="fulfilled",a.value=s))},function(s){(t._status===0||t._status===-1)&&(t._status=2,t._result=s,a.status===void 0&&(a.status="rejected",a.reason=s))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var mm=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function zm(t){var e=yt.T,a={};a.types=e!==null?e.types:null,yt.T=a;try{var s=t(),n=yt.S;n!==null&&n(a,s),typeof s=="object"&&s!==null&&typeof s.then=="function"&&s.then(Ac,mm)}catch(i){mm(i)}finally{e!==null&&a.types!==null&&(e.types=a.types),yt.T=e}}function Zm(t){var e=yt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else zm(Zm.bind(null,t))}var Yx={map:Zo,forEach:function(t,e,a){Zo(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Zo(t,function(){e++}),e},toArray:function(t){return Zo(t,function(e){return e})||[]},only:function(t){if(!ap(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};C.Activity=gx;C.Children=Yx;C.Component=Ks;C.Fragment=hx;C.Profiler=dx;C.PureComponent=$c;C.StrictMode=yx;C.Suspense=rx;C.ViewTransition=xx;C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=yt;C.__COMPILER_RUNTIME={__proto__:null,c:function(t){return yt.H.useMemoCache(t)}};C.addTransitionType=Zm;C.cache=function(t){return function(){return t.apply(null,arguments)}};C.cacheSignal=function(){return null};C.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var s=rm({},t.props),n=t.key;if(e!=null)for(i in e.key!==void 0&&(n=""+e.key),e)!xm.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(s[i]=e[i]);var i=arguments.length-2;if(i===1)s.children=a;else if(1<i){for(var o=Array(i),c=0;c<i;c++)o[c]=arguments[c+2];s.children=o}return ep(t.type,n,s)};C.createContext=function(t){return t={$$typeof:lx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:mx,_context:t},t};C.createElement=function(t,e,a){var s,n={},i=null;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)xm.call(e,s)&&s!=="key"&&s!=="__self"&&s!=="__source"&&(n[s]=e[s]);var o=arguments.length-2;if(o===1)n.children=a;else if(1<o){for(var c=Array(o),p=0;p<o;p++)c[p]=arguments[p+2];n.children=c}if(t&&t.defaultProps)for(s in o=t.defaultProps,o)n[s]===void 0&&(n[s]=o[s]);return ep(t,i,n)};C.createRef=function(){return{current:null}};C.forwardRef=function(t){return{$$typeof:ux,render:t}};C.isValidElement=ap;C.lazy=function(t){return{$$typeof:lm,_payload:{_status:-1,_result:t},_init:Xx}};C.memo=function(t,e){return{$$typeof:bx,type:t,compare:e===void 0?null:e}};C.startTransition=zm;C.unstable_useCacheRefresh=function(){return yt.H.useCacheRefresh()};C.use=function(t){return yt.H.use(t)};C.useActionState=function(t,e,a){return yt.H.useActionState(t,e,a)};C.useCallback=function(t,e){return yt.H.useCallback(t,e)};C.useContext=function(t){return yt.H.useContext(t)};C.useDebugValue=function(){};C.useDeferredValue=function(t,e){return yt.H.useDeferredValue(t,e)};C.useEffect=function(t,e){return yt.H.useEffect(t,e)};C.useEffectEvent=function(t){return yt.H.useEffectEvent(t)};C.useId=function(){return yt.H.useId()};C.useImperativeHandle=function(t,e,a){return yt.H.useImperativeHandle(t,e,a)};C.useInsertionEffect=function(t,e){return yt.H.useInsertionEffect(t,e)};C.useLayoutEffect=function(t,e){return yt.H.useLayoutEffect(t,e)};C.useMemo=function(t,e){return yt.H.useMemo(t,e)};C.useOptimistic=function(t,e){return yt.H.useOptimistic(t,e)};C.useReducer=function(t,e,a){return yt.H.useReducer(t,e,a)};C.useRef=function(t){return yt.H.useRef(t)};C.useState=function(t){return yt.H.useState(t)};C.useSyncExternalStore=function(t,e,a){return yt.H.useSyncExternalStore(t,e,a)};C.useTransition=function(){return yt.H.useTransition()};C.version="19.3.1"});var ne=Ce((M5,Wm)=>{"use strict";Wm.exports=Gm()});var Nm=Ce(Pt=>{"use strict";var Nx=ne();function Ym(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ma(){}var _t={d:{f:Ma,r:function(){throw Error(Ym(522))},D:Ma,C:Ma,L:Ma,m:Ma,X:Ma,S:Ma,M:Ma},p:0,findDOMNode:null},Mx=Symbol.for("react.portal"),qx=Symbol.for("react.recoverable"),Xm=Symbol.for("react.optimistic_key");function Vx(t,e,a){var s=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Mx,key:s==null?null:s===Xm?Xm:""+s,children:t,containerInfo:e,implementation:a}}var ei=Nx.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Go(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Pt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=_t;Pt.browser=function(t){return{$$typeof:qx,_reason:t}};Pt.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(Ym(299));return Vx(t,e,null,a)};Pt.flushSync=function(t){var e=ei.T,a=_t.p;try{if(ei.T=null,_t.p=2,t)return t()}finally{ei.T=e,_t.p=a,_t.d.f()}};Pt.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,_t.d.C(t,e))};Pt.prefetchDNS=function(t){typeof t=="string"&&_t.d.D(t)};Pt.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,s=Go(a,e.crossOrigin),n=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?_t.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:s,integrity:n,fetchPriority:i}):a==="script"&&_t.d.X(t,{crossOrigin:s,integrity:n,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Pt.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Go(e.as,e.crossOrigin);_t.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&_t.d.M(t)};Pt.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,s=Go(a,e.crossOrigin);_t.d.L(t,a,{crossOrigin:s,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Pt.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Go(e.as,e.crossOrigin);_t.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else _t.d.m(t)};Pt.requestFormReset=function(t){_t.d.r(t)};Pt.unstable_batchedUpdates=function(t,e){return t(e)};Pt.useFormState=function(t,e,a){return ei.H.useFormState(t,e,a)};Pt.useFormStatus=function(){return ei.H.useHostTransitionStatus()};Pt.version="19.3.1"});var Vm=Ce((V5,qm)=>{"use strict";function Mm(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Mm)}catch(t){console.error(t)}}Mm(),qm.exports=Nm()});var uu=Ce(sc=>{"use strict";var Rt=pm(),l0=ne(),Tx=Vm();function Y(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u0(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Ui(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function r0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function b0(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Tm(t){if(Ui(t)!==t)throw Error(Y(188))}function fx(t){var e=t.alternate;if(!e){if(e=Ui(t),e===null)throw Error(Y(188));return e!==t?null:t}for(var a=t,s=e;;){var n=a.return;if(n===null)break;var i=n.alternate;if(i===null){if(s=n.return,s!==null){a=s;continue}break}if(n.child===i.child){for(i=n.child;i;){if(i===a)return Tm(n),t;if(i===s)return Tm(n),e;i=i.sibling}throw Error(Y(188))}if(a.return!==s.return)a=n,s=i;else{for(var o=!1,c=n.child;c;){if(c===a){o=!0,a=n,s=i;break}if(c===s){o=!0,s=n,a=i;break}c=c.sibling}if(!o){for(c=i.child;c;){if(c===a){o=!0,a=i,s=n;break}if(c===s){o=!0,s=i,a=n;break}c=c.sibling}if(!o)throw Error(Y(189))}}if(a.alternate!==s)throw Error(Y(190))}if(a.tag!==3)throw Error(Y(188));return a.stateNode.current===a?t:e}function g0(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=g0(t),e!==null)return e;t=t.sibling}return null}function he(t,e,a,s,n,i){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,n,i)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&he(t.child,e,a,s,n,i))return!0;t=t.sibling}return!1}function fs(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function fm(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function x0(t){var e=[null,null],a=fs(t);return a===null||z0(e,t,a.child,{foundSelf:!1}),e}function z0(t,e,a,s){for(;a!==null;){if(a===e)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&z0(t,e,a.child,s))return!0;a=a.sibling}return!1}function Lt(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(Y(559))}}var _s=null,Ip=null;function Lx(t,e,a){return t===a?!0:t===e?(_s=t,!0):!1}function Rx(t,e,a){return t===a?(Ip=t,!1):t===e?(Ip!==null&&(_s=t),!0):!1}function Lm(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function vp(t,e,a){for(var s=0,n=t;n;n=a(n))s++;n=0;for(var i=e;i;i=a(i))n++;for(;0<s-n;)t=a(t),s--;for(;0<n-s;)e=a(e),n--;for(;s--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var ht=Object.assign,Ix=Symbol.for("react.element"),Wo=Symbol.for("react.transitional.element"),ci=Symbol.for("react.portal"),$s=Symbol.for("react.fragment"),Z0=Symbol.for("react.strict_mode"),kp=Symbol.for("react.profiler"),G0=Symbol.for("react.consumer"),Qe=Symbol.for("react.context"),Kh=Symbol.for("react.forward_ref"),Sp=Symbol.for("react.suspense"),Jp=Symbol.for("react.suspense_list"),Hh=Symbol.for("react.memo"),fa=Symbol.for("react.lazy"),Dp=Symbol.for("react.activity"),vx=Symbol.for("react.legacy_hidden"),kx=Symbol.for("react.memo_cache_sentinel"),Fp=Symbol.for("react.view_transition"),Sx=Symbol.for("react.recoverable"),Rm=Symbol.iterator;function ai(t){return t===null||typeof t!="object"?null:(t=Rm&&t[Rm]||t["@@iterator"],typeof t=="function"?t:null)}var Jx=Symbol.for("react.client.reference");function Cp(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Jx?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case $s:return"Fragment";case kp:return"Profiler";case Z0:return"StrictMode";case Sp:return"Suspense";case Jp:return"SuspenseList";case Dp:return"Activity";case Fp:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case ci:return"Portal";case Qe:return t.displayName||"Context";case G0:return(t._context.displayName||"Context")+".Consumer";case Kh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Hh:return e=t.displayName||null,e!==null?e:Cp(t.type)||"Memo";case fa:e=t._payload,t=t._init;try{return Cp(t(e))}catch{}}return null}var pi=Array.isArray,D=l0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,et=Tx.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,gs={pending:!1,data:null,method:null,action:null},Up=[],tn=-1;function ea(t){return{current:t}}function Ut(t){0>tn||(t.current=Up[tn],Up[tn]=null,tn--)}function lt(t,e){tn++,Up[tn]=t.current,t.current=e}var _e=ea(null),Ni=ea(null),Fa=ea(null),pw=ea(null);function hw(t,e){switch(lt(Fa,e),lt(Ni,t),lt(_e,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?El(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=El(e),t=O1(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ut(_e),lt(_e,t)}function Zn(){Ut(_e),Ut(Ni),Ut(Fa)}function jp(t){var e=t.memoizedState;e!==null&&(fn._currentValue=e.memoizedState,lt(pw,t)),e=_e.current;var a=O1(e,t.type);e!==a&&(lt(Ni,t),lt(_e,a))}function yw(t){Ni.current===t&&(Ut(_e),Ut(Ni)),pw.current===t&&(Ut(pw),fn._currentValue=gs)}var sp,Im;function Va(t){if(sp===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);sp=e&&e[1]||"",Im=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+sp+t+Im}var np=!1;function ip(t,e){if(!t||np)return"";np=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(e){var y=function(){throw Error()};if(Object.defineProperty(y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(y,[])}catch(x){var d=x}Reflect.construct(t,[],y)}else{try{y.call()}catch(x){d=x}y=!1;try{var r=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),y=!0,new t}finally{y&&(r!==void 0?Object.defineProperty(t.prototype,"props",r):delete t.prototype.props)}}}else{try{throw Error()}catch(x){d=x}(y=t())&&typeof y.catch=="function"&&y.catch(function(){})}}catch(x){if(x&&d&&typeof x.stack=="string")return[x.stack,d.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var n=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");n&&n.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=s.DetermineComponentFrameRoot(),o=i[0],c=i[1];if(o&&c){var p=o.split(`
`),h=c.split(`
`);for(n=s=0;s<p.length&&!p[s].includes("DetermineComponentFrameRoot");)s++;for(;n<h.length&&!h[n].includes("DetermineComponentFrameRoot");)n++;if(s===p.length||n===h.length)for(s=p.length-1,n=h.length-1;1<=s&&0<=n&&p[s]!==h[n];)n--;for(;1<=s&&0<=n;s--,n--)if(p[s]!==h[n]){if(s!==1||n!==1)do if(s--,n--,0>n||p[s]!==h[n]){var m=`
`+p[s].replace(" at new "," at ");return t.displayName&&m.includes("<anonymous>")&&(m=m.replace("<anonymous>",t.displayName)),m}while(1<=s&&0<=n);break}}}finally{np=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Va(a):""}function Dx(t,e){switch(t.tag){case 26:case 27:case 5:return Va(t.type);case 16:return Va("Lazy");case 13:return t.child!==e&&e!==null?Va("Suspense Fallback"):Va("Suspense");case 19:return Va("SuspenseList");case 0:case 15:return ip(t.type,!1);case 11:return ip(t.type.render,!1);case 1:return ip(t.type,!0);case 31:return Va("Activity");case 30:return Va("ViewTransition");default:return""}}function vm(t){try{var e="",a=null;do e+=Dx(t,a),a=t,t=t.return;while(t);return e}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var Op=Object.prototype.hasOwnProperty,Eh=Rt.unstable_scheduleCallback,op=Rt.unstable_cancelCallback,Fx=Rt.unstable_shouldYield,Cx=Rt.unstable_requestPaint,ge=Rt.unstable_now,Ux=Rt.unstable_getCurrentPriorityLevel,W0=Rt.unstable_ImmediatePriority,X0=Rt.unstable_UserBlockingPriority,dw=Rt.unstable_NormalPriority,jx=Rt.unstable_LowPriority,Y0=Rt.unstable_IdlePriority,Ox=Rt.log,Kx=Rt.unstable_setDisableYieldValue,ji=null,xe=null;function Ia(t){if(typeof Ox=="function"&&Kx(t),xe&&typeof xe.setStrictMode=="function")try{xe.setStrictMode(ji,t)}catch{}}var ze=Math.clz32?Math.clz32:Qx,Hx=Math.log,Ex=Math.LN2;function Qx(t){return t>>>=0,t===0?32:31-(Hx(t)/Ex|0)|0}var Xo=256,Yo=262144,No=4194304;function ms(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Jw(t,e,a){var s=t.pendingLanes;if(s===0)return 0;var n=0,i=t.suspendedLanes,o=t.pingedLanes;t=t.warmLanes;var c=s&134217727;return c!==0?(s=c&~i,s!==0?n=ms(s):(o&=c,o!==0?n=ms(o):a||(a=c&~t,a!==0&&(n=ms(a))))):(c=s&~i,c!==0?n=ms(c):o!==0?n=ms(o):a||(a=s&~t,a!==0&&(n=ms(a)))),n===0?0:e!==0&&e!==n&&(e&i)===0&&(i=n&-n,a=e&-e,i>=a||i===32&&(a&4194048)!==0)?e:n}function Oi(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function N0(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var s=31-ze(a),n=1<<s;e|=t[s],a&=~n}return e}function Bx(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function M0(){var t=No;return No<<=1,(No&62914560)===0&&(No=4194304),t}function wp(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function Ki(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Px(t,e,a,s,n,i){var o=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var c=t.entanglements,p=t.expirationTimes,h=t.hiddenUpdates;for(a=o&~a;0<a;){var m=31-ze(a),y=1<<m;c[m]=0,p[m]=-1;var d=h[m];if(d!==null)for(h[m]=null,m=0;m<d.length;m++){var r=d[m];r!==null&&(r.lane&=-536870913)}a&=~y}s!==0&&q0(t,s,0),i!==0&&n===0&&t.tag!==0&&(t.suspendedLanes|=i&~(o&~e))}function q0(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var s=31-ze(e);t.entangledLanes|=e,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function V0(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var s=31-ze(a),n=1<<s;n&e|t[s]&e&&(t[s]|=e),a&=~n}}function T0(t,e){var a=e&-e;return a=(a&42)!==0?1:Qh(a),(a&(t.suspendedLanes|e))!==0?0:a}function Qh(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Bh(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function f0(){var t=et.p;return t!==0?t:(t=window.event,t===void 0?32:du(t.type))}function km(t,e){var a=et.p;try{return et.p=t,e()}finally{et.p=a}}var Za=Math.random().toString(36).slice(2),Ft="__reactFiber$"+Za,ye="__reactProps$"+Za,In="__reactContainer$"+Za,Sm="__reactEvents$"+Za,Ax="__reactListeners$"+Za,_x="__reactHandles$"+Za,Jm="__reactResources$"+Za,Hi="__reactMarker$"+Za,mw="__reactLoad$"+Za;function Dw(t){delete t[Ft],delete t[ye],delete t[Ax],delete t[_x]}function rs(t){var e;if(e=t[Ft])return e;for(var a=t.parentNode;a;){if(e=a[In]||a[Ft]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=e0(t);t!==null;){if(a=t[Ft])return a;t=e0(t)}return e}t=a,a=t.parentNode}return null}function vn(t){if(t=t[Ft]||t[In]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function hi(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Y(33))}function yn(t){var e=t[Jm];return e||(e=t[Jm]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function kt(t){t[Hi]=!0}function L0(t){t[mw]=void 0}var R0=new Set,I0={};function Ls(t,e){Gn(t,e),Gn(t+"Capture",e)}function Gn(t,e){for(I0[t]=e,t=0;t<e.length;t++)R0.add(e[t])}var $x=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Dm={},Fm={};function tz(t){return Op.call(Fm,t)?!0:Op.call(Dm,t)?!1:$x.test(t)?Fm[t]=!0:(Dm[t]=!0,!1)}var $=!1;function Cm(){var t=$;return $=!1,t}function Oo(t,e,a){if(tz(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var s=e.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function Mo(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function pa(t,e,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,s)}}function le(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function v0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ez(t,e,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var n=s.get,i=s.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return n.call(this)},set:function(o){a=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(o){a=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Kp(t){if(!t._valueTracker){var e=v0(t)?"checked":"value";t._valueTracker=ez(t,e,""+t[e])}}function k0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),s="";return t&&(s=v0(t)?t.checked?"true":"false":t.value),t=s,t!==a?(e.setValue(t),!0):!1}var az=/[\n"\\]/g;function Ve(t){return t.replace(az,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Hp(t,e,a,s,n,i,o,c){t.name="",o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.type=o:t.removeAttribute("type"),e!=null?o==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+le(e)):t.value!==""+le(e)&&(t.value=""+le(e)):o!=="submit"&&o!=="reset"||t.removeAttribute("value"),e!=null?o==="number"&&t.value==e?cp(t,le(t.value)):cp(t,le(e)):a!=null?cp(t,le(a)):s!=null&&t.removeAttribute("value"),n==null&&i!=null&&(t.defaultChecked=!!i),n!=null&&(t.checked=n&&typeof n!="function"&&typeof n!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.name=""+le(c):t.removeAttribute("name")}function S0(t,e,a,s,n,i,o,c){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(t.type=i),e!=null||a!=null){if(!(i!=="submit"&&i!=="reset"||e!=null)){Kp(t);return}a=a!=null?""+le(a):"",e=e!=null?""+le(e):a,c||e===t.value||(t.value=e),t.defaultValue=e}s=s??n,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=c?t.checked:!!s,t.defaultChecked=!!s,o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(t.name=o),Kp(t)}function cp(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function dn(t,e,a,s){if(t=t.options,e){e={};for(var n=0;n<a.length;n++)e["$"+a[n]]=!0;for(a=0;a<t.length;a++)n=e.hasOwnProperty("$"+t[a].value),t[a].selected!==n&&(t[a].selected=n),n&&s&&(t[a].defaultSelected=!0)}else{for(a=""+le(a),e=null,n=0;n<t.length;n++){if(t[n].value===a){t[n].selected=!0,s&&(t[n].defaultSelected=!0);return}e!==null||t[n].disabled||(e=t[n])}e!==null&&(e.selected=!0)}}function J0(t,e,a){if(e!=null&&(e=""+le(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+le(a):""}function D0(t,e,a,s){if(e==null){if(s!=null){if(a!=null)throw Error(Y(92));if(pi(s)){if(1<s.length)throw Error(Y(93));s=s[0]}a=s}a==null&&(a=""),e=a}a=le(e),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Kp(t)}function Wn(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var sz=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Um(t,e,a){var s=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":s?t.setProperty(e,a):typeof a!="number"||a===0||sz.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function F0(t,e,a){if(e!=null&&typeof e!="object")throw Error(Y(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||e!=null&&e.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",$=!0);for(var n in e)s=e[n],e.hasOwnProperty(n)&&a[n]!==s&&(Um(t,n,s),$=!0)}else for(var i in e)e.hasOwnProperty(i)&&Um(t,i,e[i])}function Ph(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nz=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),iz=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ko(t){return iz.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Be(){}var Ep=null;function Ah(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var en=null,mn=null;function jm(t){var e=vn(t);if(e&&(t=e.stateNode)){var a=t[ye]||null;t:switch(t=e.stateNode,e.type){case"input":if(Hp(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ve(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var s=a[e];if(s!==t&&s.form===t.form){var n=s[ye]||null;if(!n)throw Error(Y(90));Hp(s,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name)}}for(e=0;e<a.length;e++)s=a[e],s.form===t.form&&k0(s)}break t;case"textarea":J0(t,a.value,a.defaultValue);break t;case"select":e=a.value,e!=null&&dn(t,!!a.multiple,e,!1)}}}var pp=!1;function C0(t,e,a){if(pp)return t(e,a);pp=!0;try{var s=t(e);return s}finally{if(pp=!1,(en!==null||mn!==null)&&($w(),en&&(e=en,t=mn,mn=en=null,jm(e),t)))for(e=0;e<t.length;e++)jm(t[e])}}function Mi(t,e){var a=t.stateNode;if(a===null)return null;var s=a[ye]||null;if(s===null)return null;a=s[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Y(231,e,typeof a));return a}var ua=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qp=!1;if(ua)try{Hs={},Object.defineProperty(Hs,"passive",{get:function(){Qp=!0}}),window.addEventListener("test",Hs,Hs),window.removeEventListener("test",Hs,Hs)}catch{Qp=!1}var Hs,va=null,_h=null,Ho=null;function U0(){if(Ho)return Ho;var t,e=_h,a=e.length,s,n="value"in va?va.value:va.textContent,i=n.length;for(t=0;t<a&&e[t]===n[t];t++);var o=a-t;for(s=1;s<=o&&e[a-s]===n[i-s];s++);return Ho=n.slice(t,1<s?1-s:void 0)}function Eo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function qo(){return!0}function Om(){return!1}function ae(t){function e(a,s,n,i,o){this._reactName=a,this._targetInst=n,this.type=s,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var c in t)t.hasOwnProperty(c)&&(a=t[c],this[c]=a?a(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?qo:Om,this.isPropagationStopped=Om,this}return ht(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=qo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=qo)},persist:function(){},isPersistent:qo}),e}var es={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Fw=ae(es),Ei=ht({},es,{view:0,detail:0}),oz=ae(Ei),hp,yp,si,Cw=ht({},Ei,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$h,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==si&&(si&&t.type==="mousemove"?(hp=t.screenX-si.screenX,yp=t.screenY-si.screenY):yp=hp=0,si=t),hp)},movementY:function(t){return"movementY"in t?t.movementY:yp}}),Km=ae(Cw),wz=ht({},Cw,{dataTransfer:0}),cz=ae(wz),pz=ht({},Ei,{relatedTarget:0}),dp=ae(pz),hz=ht({},es,{animationName:0,elapsedTime:0,pseudoElement:0}),yz=ae(hz),dz=ht({},es,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),mz=ae(dz),lz=ht({},es,{data:0}),Hm=ae(lz),uz={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},rz={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},bz={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gz(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=bz[t])?!!e[t]:!1}function $h(){return gz}var xz=ht({},Ei,{key:function(t){if(t.key){var e=uz[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Eo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?rz[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$h,charCode:function(t){return t.type==="keypress"?Eo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Eo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),zz=ae(xz),Zz=ht({},Cw,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Em=ae(Zz),Gz=ht({},es,{submitter:0}),Wz=ae(Gz),Xz=ht({},Ei,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$h}),Yz=ae(Xz),Nz=ht({},es,{propertyName:0,elapsedTime:0,pseudoElement:0}),Mz=ae(Nz),qz=ht({},Cw,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Vz=ae(qz),Tz=ht({},es,{newState:0,oldState:0,source:0}),fz=ae(Tz),Lz=[9,13,27,32],ty=ua&&"CompositionEvent"in window,mi=null;ua&&"documentMode"in document&&(mi=document.documentMode);var Rz=ua&&"TextEvent"in window&&!mi,j0=ua&&(!ty||mi&&8<mi&&11>=mi),Qm=" ",Bm=!1;function O0(t,e){switch(t){case"keyup":return Lz.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function K0(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var an=!1;function Iz(t,e){switch(t){case"compositionend":return K0(e);case"keypress":return e.which!==32?null:(Bm=!0,Qm);case"textInput":return t=e.data,t===Qm&&Bm?null:t;default:return null}}function vz(t,e){if(an)return t==="compositionend"||!ty&&O0(t,e)?(t=U0(),Ho=_h=va=null,an=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return j0&&e.locale!=="ko"?null:e.data;default:return null}}var kz={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!kz[t.type]:e==="textarea"}function H0(t,e,a,s){en?mn?mn.push(s):mn=[s]:en=s,e=vw(e,"onChange"),0<e.length&&(a=new Fw("onChange","change",null,a,s),t.push({event:a,listeners:e}))}var li=null,qi=null;function Sz(t){C1(t,0)}function Uw(t){var e=hi(t);if(k0(e))return t}function Am(t,e){if(t==="change")return e}var E0=!1;ua&&(ua?(To="oninput"in document,To||(mp=document.createElement("div"),mp.setAttribute("oninput","return;"),To=typeof mp.oninput=="function"),Vo=To):Vo=!1,E0=Vo&&(!document.documentMode||9<document.documentMode));var Vo,To,mp;function _m(){li&&(li.detachEvent("onpropertychange",Q0),qi=li=null)}function Q0(t){if(t.propertyName==="value"&&Uw(qi)){var e=[];H0(e,qi,t,Ah(t)),C0(Sz,e)}}function Jz(t,e,a){t==="focusin"?(_m(),li=e,qi=a,li.attachEvent("onpropertychange",Q0)):t==="focusout"&&_m()}function Dz(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Uw(qi)}function Fz(t,e){if(t==="click")return Uw(e)}function Cz(t,e){if(t==="input"||t==="change")return Uw(e)}function Uz(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Ge=typeof Object.is=="function"?Object.is:Uz;function Vi(t,e){if(Ge(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),s=Object.keys(e);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var n=a[s];if(!Op.call(e,n)||!Ge(t[n],e[n]))return!1}return!0}function Bp(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function $m(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function tl(t,e){var a=$m(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=e&&s>=e)return{node:a,offset:e-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=$m(a)}}function B0(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?B0(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function P0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Bp(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Bp(t.document)}return e}function ey(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var jz=ua&&"documentMode"in document&&11>=document.documentMode,sn=null,Pp=null,ui=null,Ap=!1;function el(t,e,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ap||sn==null||sn!==Bp(s)||(s=sn,"selectionStart"in s&&ey(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),ui&&Vi(ui,s)||(ui=s,s=vw(Pp,"onSelect"),0<s.length&&(e=new Fw("onSelect","select",null,e,a),t.push({event:e,listeners:s}),e.target=sn)))}function ys(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var nn={animationend:ys("Animation","AnimationEnd"),animationiteration:ys("Animation","AnimationIteration"),animationstart:ys("Animation","AnimationStart"),transitionrun:ys("Transition","TransitionRun"),transitionstart:ys("Transition","TransitionStart"),transitioncancel:ys("Transition","TransitionCancel"),transitionend:ys("Transition","TransitionEnd")},lp={},A0={};ua&&(A0=document.createElement("div").style,"AnimationEvent"in window||(delete nn.animationend.animation,delete nn.animationiteration.animation,delete nn.animationstart.animation),"TransitionEvent"in window||delete nn.transitionend.transition);function Rs(t){if(lp[t])return lp[t];if(!nn[t])return t;var e=nn[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in A0)return lp[t]=e[a];return t}var _0=Rs("animationend"),$0=Rs("animationiteration"),t2=Rs("animationstart"),Oz=Rs("transitionrun"),Kz=Rs("transitionstart"),Hz=Rs("transitioncancel"),e2=Rs("transitionend"),a2=new Map,_p="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_p.push("scrollEnd");function De(t,e){a2.set(t,e),Ls(e,[t])}var Ez=0;function ra(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Je.identifierPrefix;var a=Ez++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function al(t){if(t==null||typeof t=="string")return t;var e=null,a=zn;if(a!==null)for(var s=0;s<a.length;s++){var n=t[a[s]];if(n!=null){if(n==="none")return"none";e=e==null?n:e+(" "+n)}}return e??t.default}function Ga(t,e){return t=al(t),e=al(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var lw=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Ne=[],on=0,ay=0;function jw(){for(var t=on,e=ay=on=0;e<t;){var a=Ne[e];Ne[e++]=null;var s=Ne[e];Ne[e++]=null;var n=Ne[e];Ne[e++]=null;var i=Ne[e];if(Ne[e++]=null,s!==null&&n!==null){var o=s.pending;o===null?n.next=n:(n.next=o.next,o.next=n),s.pending=n}i!==0&&s2(a,n,i)}}function Ow(t,e,a,s){Ne[on++]=t,Ne[on++]=e,Ne[on++]=a,Ne[on++]=s,ay|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function sy(t,e,a,s){return Ow(t,e,a,s),uw(t)}function Is(t,e){return Ow(t,null,null,e),uw(t)}function s2(t,e,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var n=!1,i=t.return;i!==null;)i.childLanes|=a,s=i.alternate,s!==null&&(s.childLanes|=a),i.tag===22&&(t=i.stateNode,t===null||t._visibility&1||(n=!0)),t=i,i=i.return;return t.tag===3?(i=t.stateNode,n&&e!==null&&(n=31-ze(a),t=i.hiddenUpdates,s=t[n],s===null?t[n]=[e]:s.push(e),e.lane=a|536870912),i):null}function uw(t){if(50<Yi)throw Yi=0,sw=null,Error(Y(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var wn={};function Qz(t,e,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ce(t,e,a,s){return new Qz(t,e,a,s)}function ny(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,e){var a=t.alternate;return a===null?(a=ce(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function n2(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Qo(t,e,a,s,n,i){var o=0;if(s=t,typeof s=="function")ny(s)&&(o=1);else if(typeof s=="string")o=zG(t,a,_e.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Dp:return t=ce(31,a,e,n),t.elementType=Dp,t.lanes=i,t;case $s:return xs(a.children,n,i,e);case Z0:o=8,n|=24;break;case kp:return t=ce(12,a,e,n|2),t.elementType=kp,t.lanes=i,t;case Sp:return t=ce(13,a,e,n),t.elementType=Sp,t.lanes=i,t;case Jp:return t=ce(19,a,e,n),t.elementType=Jp,t.lanes=i,t;case vx:case Fp:return t=n|32,t=ce(30,a,e,t),t.elementType=Fp,t.lanes=i,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case Qe:o=10;break t;case G0:o=9;break t;case Kh:o=11;break t;case Hh:o=14;break t;case fa:o=16,s=null;break t}o=29,a=Error(Y(130,t===null?"null":typeof t,"")),s=null}return e=ce(o,a,e,n),e.elementType=t,e.type=s,e.lanes=i,e}function xs(t,e,a,s){return t=ce(7,t,s,e),t.lanes=a,t}function up(t,e,a){return t=ce(6,t,null,e),t.lanes=a,t}function i2(t){var e=ce(18,null,null,0);return e.stateNode=t,e}function rp(t,e,a){return e=ce(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var sl=new WeakMap;function Te(t,e){if(typeof t=="object"&&t!==null){var a=sl.get(t);return a!==void 0?a:(e={value:t,source:e,stack:vm(e)},sl.set(t,e),e)}return{value:t,source:e,stack:vm(e)}}var cn=[],pn=0,rw=null,Ti=0,Me=[],qe=0,Pa=null,Pe=1,Ae="";function ya(t,e){cn[pn++]=Ti,cn[pn++]=rw,rw=t,Ti=e}function o2(t,e,a){Me[qe++]=Pe,Me[qe++]=Ae,Me[qe++]=Pa,Pa=t;var s=Pe;t=Ae;var n=32-ze(s)-1;s&=~(1<<n),a+=1;var i=32-ze(e)+n;if(30<i){var o=n-n%5;i=(s&(1<<o)-1).toString(32),s>>=o,n-=o,Pe=1<<32-ze(e)+n|a<<n|s,Ae=i+t}else Pe=1<<i|a<<n|s,Ae=t}function Kw(t){t.return!==null&&(ya(t,1),o2(t,1,0))}function iy(t){for(;t===rw;)rw=cn[--pn],cn[pn]=null,Ti=cn[--pn],cn[pn]=null;for(;t===Pa;)Pa=Me[--qe],Me[qe]=null,Ae=Me[--qe],Me[qe]=null,Pe=Me[--qe],Me[qe]=null}function w2(t,e){Me[qe++]=Pe,Me[qe++]=Ae,Me[qe++]=Pa,Pe=e.id,Ae=e.overflow,Pa=t}var St=null,mt=null,H=!1,Ca=null,fe=!1,$p=Error(Y(519));function Aa(t){var e=Error(Y(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw fi(Te(e,t)),$p}function nl(t){var e=t.stateNode,a=t.type,s=t.memoizedProps;switch(e[Ft]=t,e[ye]=s,a){case"dialog":Q("cancel",e),Q("close",e);break;case"iframe":case"object":case"embed":Q("load",e);break;case"video":case"audio":for(a=0;a<vi.length;a++)Q(vi[a],e);break;case"source":Q("error",e);break;case"img":case"image":case"link":Q("error",e),Q("load",e);break;case"details":Q("toggle",e);break;case"input":Q("invalid",e),S0(e,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":Q("invalid",e);break;case"textarea":Q("invalid",e),D0(e,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||s.suppressHydrationWarning===!0||j1(e.textContent,a)?(s.popover!=null&&(Q("beforetoggle",e),Q("toggle",e)),s.onScroll!=null&&Q("scroll",e),s.onScrollEnd!=null&&Q("scrollend",e),s.onClick!=null&&(e.onclick=Be),e=!0):e=!1,e||Aa(t,!0)}function bw(t){for(St=t.return;St;)switch(St.tag){case 5:case 31:case 13:fe=!1;return;case 27:case 3:fe=!0;return;default:St=St.return}}function Es(t){if(t!==St)return!1;if(!H)return bw(t),H=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||Sh(t.type,t.memoizedProps)),a=!a),a&&mt&&Aa(t),bw(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));mt=t0(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(317));mt=t0(t)}else e===27?(e=mt,as(t.type)?(t=Ch,Ch=null,mt=t):mt=e):mt=St?Le(t.stateNode.nextSibling):null;return!0}function Ws(){mt=St=null,H=!1}function bp(){var t=Ca;return t!==null&&(oe===null?oe=t:oe.push.apply(oe,t),Ca=null),t}function fi(t){Ca===null?Ca=[t]:Ca.push(t)}var th=ea(null),vs=null,da=null;function ka(t,e,a){lt(th,e._currentValue),e._currentValue=a}function la(t){t._currentValue=th.current,Ut(th)}function Bo(t,e,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,s!==null&&(s.childLanes|=e)):s!==null&&(s.childLanes&e)!==e&&(s.childLanes|=e),t===a)break;t=t.return}}function eh(t,e,a,s){var n=t.child;for(n!==null&&(n.return=t);n!==null;){var i=n.dependencies;if(i!==null){var o=n.child;i=i.firstContext;t:for(;i!==null;){var c=i;i=n;for(var p=0;p<e.length;p++)if(c.context===e[p]){i.lanes|=a,c=i.alternate,c!==null&&(c.lanes|=a),Bo(i.return,a,t),s||(o=null);break t}i=c.next}}else if(n.tag===18){if(o=n.return,o===null)throw Error(Y(341));o.lanes|=a,i=o.alternate,i!==null&&(i.lanes|=a),Bo(o,a,t),o=null}else n.tag===13&&n.memoizedState!==null&&n.memoizedState.dehydrated===null?(n.lanes|=a,o=n.alternate,o!==null&&(o.lanes|=a),Bo(n.return,a,t),o=n.child,o=o!==null?o.sibling:null):o=n.child;if(o!==null)o.return=n;else for(o=n;o!==null;){if(o===t){o=null;break}if(n=o.sibling,n!==null){n.return=o.return,o=n;break}o=o.return}n=o}}function Xs(t,e,a,s){t=null;for(var n=e,i=!1;n!==null;){if(!i){if((n.flags&524288)!==0)i=!0;else if((n.flags&262144)!==0)break}if(n.tag===10){var o=n.alternate;if(o===null)throw Error(Y(387));if(o=o.memoizedProps,o!==null){var c=n.type;Ge(n.pendingProps.value,o.value)||(t!==null?t.push(c):t=[c])}}else if(n===pw.current){if(o=n.alternate,o===null)throw Error(Y(387));o.memoizedState.memoizedState!==n.memoizedState.memoizedState&&(t!==null?t.push(fn):t=[fn])}n=n.return}return t!==null&&eh(e,t,a,s),e.flags|=262144,t!==null}function gw(t){for(t=t.firstContext;t!==null;){if(!Ge(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ys(t){vs=t,da=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ct(t){return c2(vs,t)}function fo(t,e){return vs===null&&Ys(t),c2(t,e)}function c2(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},da===null){if(t===null)throw Error(Y(308));da=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else da=da.next=e;return a}var Bz=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},Pz=Rt.unstable_scheduleCallback,Az=Rt.unstable_NormalPriority,qt={$$typeof:Qe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function oy(){return{controller:new Bz,data:new Map,refCount:0}}function Qi(t){t.refCount--,t.refCount===0&&Pz(Az,function(){t.controller.abort()})}function il(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var s=e[t];a.indexOf(s)===-1&&a.push(s)}}}var yi=null;function _z(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var ri=null,ah=0,Ns=0,ln=null;function $z(t,e){if(ri===null){var a=ri=[];ah=0,Ns=Iy(),ln={status:"pending",value:void 0,then:function(s){a.push(s)}}}return ah++,e.then(ol,ol),e}function ol(){if(--ah===0&&(yi=null,ri!==null)){ln!==null&&(ln.status="fulfilled");var t=ri;ri=null,Ns=0,ln=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function tZ(t,e){var a=[],s={status:"pending",value:null,reason:null,then:function(n){a.push(n)}};return t.then(function(){s.status="fulfilled",s.value=e;for(var n=0;n<a.length;n++)(0,a[n])(e)},function(n){for(s.status="rejected",s.reason=n,n=0;n<a.length;n++)(0,a[n])(void 0)}),s}var wl=D.S;D.S=function(t,e){if(N1=ge(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&$z(t,e),yi!==null)for(var a=qn;a!==null;)il(a,yi),a=a.next;if(a=t.types,a!==null){for(var s=qn;s!==null;)il(s,a),s=s.next;if(Ns!==0){s=yi,s===null&&(s=yi=[]);for(var n=0;n<a.length;n++){var i=a[n];s.indexOf(i)===-1&&s.push(i)}}}wl!==null&&wl(t,e)};var zs=ea(null);function wy(){var t=zs.current;return t!==null?t:pt.pooledCache}function Po(t,e){e===null?lt(zs,zs.current):lt(zs,e.pool)}function p2(){var t=wy();return t===null?null:{parent:qt._currentValue,pool:t}}var kn=Error(Y(460)),cy=Error(Y(474)),Hw=Error(Y(542)),xw={then:function(){}};function cl(t){return t=t.status,t==="fulfilled"||t==="rejected"}function h2(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(Be,Be),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,hl(t),t===void 0&&!("reason"in e)?Error(Y(600)):t;default:if(typeof e.status=="string")e.then(Be,Be);else{if(t=pt,t!==null&&100<t.shellSuspendCounter)throw Error(Y(482));t=e,t.status="pending",t.then(function(s){if(e.status==="pending"){var n=e;n.status="fulfilled",n.value=s}},function(s){if(e.status==="pending"){var n=e;n.status="rejected",n.reason=s}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,hl(t),t}throw Zs=e,kn}}function ls(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Zs=a,kn):a}}var Zs=null;function pl(){if(Zs===null)throw Error(Y(459));var t=Zs;return Zs=null,t}function hl(t){if(t===kn||t===Hw)throw Error(Y(483))}var un=null,Li=0;function Lo(t){var e=Li;return Li+=1,un===null&&(un=[]),h2(un,t,e)}function qa(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Ro(t,e){throw e.$$typeof===Ix?Error(Y(525)):(t=Object.prototype.toString.call(e),Error(Y(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function y2(t){function e(u,l){if(t){var b=u.deletions;b===null?(u.deletions=[l],u.flags|=16):b.push(l)}}function a(u,l){if(!t)return null;for(;l!==null;)e(u,l),l=l.sibling;return null}function s(u){for(var l=new Map;u!==null;)u.key===null?l.set(u.index,u):l.set(u.key,u),u=u.sibling;return l}function n(u,l){return u=ma(u,l),u.index=0,u.sibling=null,u}function i(u,l,b){return u.index=b,t?(b=u.alternate,b!==null?(b=b.index,b<l?(u.flags|=2,l):b):(u.flags|=134217730,l)):(u.flags|=1048576,l)}function o(u){return t&&u.alternate===null&&(u.flags|=134217730),u}function c(u,l,b,Z){return l===null||l.tag!==6?(l=up(b,u.mode,Z),l.return=u,l):(l=n(l,b),l.return=u,l)}function p(u,l,b,Z){var W=b.type;return W===$s?(u=m(u,l,b.props.children,Z,b.key),qa(u,b),u):l!==null&&(l.elementType===W||typeof W=="object"&&W!==null&&W.$$typeof===fa&&ls(W)===l.type)?(l=n(l,b.props),qa(l,b),l.return=u,l):(l=Qo(b.type,b.key,b.props,null,u.mode,Z),qa(l,b),l.return=u,l)}function h(u,l,b,Z){return l===null||l.tag!==4||l.stateNode.containerInfo!==b.containerInfo||l.stateNode.implementation!==b.implementation?(l=rp(b,u.mode,Z),l.return=u,l):(l=n(l,b.children||[]),l.return=u,l)}function m(u,l,b,Z,W){return l===null||l.tag!==7?(l=xs(b,u.mode,Z,W),l.return=u,l):(l=n(l,b),l.return=u,l)}function y(u,l,b){if(typeof l=="string"&&l!==""||typeof l=="number"||typeof l=="bigint")return l=up(""+l,u.mode,b),l.return=u,l;if(typeof l=="object"&&l!==null){switch(l.$$typeof){case Wo:return b=Qo(l.type,l.key,l.props,null,u.mode,b),qa(b,l),b.return=u,b;case ci:return l=rp(l,u.mode,b),l.return=u,l;case fa:return l=ls(l),y(u,l,b)}if(pi(l)||ai(l))return l=xs(l,u.mode,b,null),l.return=u,l;if(typeof l.then=="function")return y(u,Lo(l),b);if(l.$$typeof===Qe)return y(u,fo(u,l),b);Ro(u,l)}return null}function d(u,l,b,Z){var W=l!==null?l.key:null;if(typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint")return W!==null?null:c(u,l,""+b,Z);if(typeof b=="object"&&b!==null){switch(b.$$typeof){case Wo:return b.key===W?p(u,l,b,Z):null;case ci:return b.key===W?h(u,l,b,Z):null;case fa:return b=ls(b),d(u,l,b,Z)}if(pi(b)||ai(b))return W!==null?null:m(u,l,b,Z,null);if(typeof b.then=="function")return d(u,l,Lo(b),Z);if(b.$$typeof===Qe)return d(u,l,fo(u,b),Z);Ro(u,b)}return null}function r(u,l,b,Z,W){if(typeof Z=="string"&&Z!==""||typeof Z=="number"||typeof Z=="bigint")return u=u.get(b)||null,c(l,u,""+Z,W);if(typeof Z=="object"&&Z!==null){switch(Z.$$typeof){case Wo:return u=u.get(Z.key===null?b:Z.key)||null,p(l,u,Z,W);case ci:return u=u.get(Z.key===null?b:Z.key)||null,h(l,u,Z,W);case fa:return Z=ls(Z),r(u,l,b,Z,W)}if(pi(Z)||ai(Z))return u=u.get(b)||null,m(l,u,Z,W,null);if(typeof Z.then=="function")return r(u,l,b,Lo(Z),W);if(Z.$$typeof===Qe)return r(u,l,b,fo(l,Z),W);Ro(l,Z)}return null}function x(u,l,b,Z){for(var W=null,M=null,X=l,G=l=0,q=null;X!==null&&G<b.length;G++){X.index>G?(q=X,X=null):q=X.sibling;var f=d(u,X,b[G],Z);if(f===null){X===null&&(X=q);break}t&&X&&f.alternate===null&&e(u,X),l=i(f,l,G),M===null?W=f:M.sibling=f,M=f,X=q}if(G===b.length)return a(u,X),H&&ya(u,G),W;if(X===null){for(;G<b.length;G++)X=y(u,b[G],Z),X!==null&&(l=i(X,l,G),M===null?W=X:M.sibling=X,M=X);return H&&ya(u,G),W}for(X=s(X);G<b.length;G++)q=r(X,u,G,b[G],Z),q!==null&&(t&&(f=q.alternate,f!==null&&X.delete(f.key===null?G:f.key)),l=i(q,l,G),M===null?W=q:M.sibling=q,M=q);return t&&X.forEach(function(v){return e(u,v)}),H&&ya(u,G),W}function g(u,l,b,Z){if(b==null)throw Error(Y(151));for(var W=null,M=null,X=l,G=l=0,q=null,f=b.next();X!==null&&!f.done;G++,f=b.next()){X.index>G?(q=X,X=null):q=X.sibling;var v=d(u,X,f.value,Z);if(v===null){X===null&&(X=q);break}t&&X&&v.alternate===null&&e(u,X),l=i(v,l,G),M===null?W=v:M.sibling=v,M=v,X=q}if(f.done)return a(u,X),H&&ya(u,G),W;if(X===null){for(;!f.done;G++,f=b.next())f=y(u,f.value,Z),f!==null&&(l=i(f,l,G),M===null?W=f:M.sibling=f,M=f);return H&&ya(u,G),W}for(X=s(X);!f.done;G++,f=b.next())f=r(X,u,G,f.value,Z),f!==null&&(t&&(q=f.alternate,q!==null&&X.delete(q.key===null?G:q.key)),l=i(f,l,G),M===null?W=f:M.sibling=f,M=f);return t&&X.forEach(function(J){return e(u,J)}),H&&ya(u,G),W}function z(u,l,b,Z){if(typeof b=="object"&&b!==null&&b.type===$s&&b.key===null&&b.props.ref===void 0&&(b=b.props.children),typeof b=="object"&&b!==null){switch(b.$$typeof){case Wo:t:{for(var W=b.key;l!==null;){if(l.key===W){if(W=b.type,W===$s){if(l.tag===7){a(u,l.sibling),Z=n(l,b.props.children),qa(Z,b),Z.return=u,u=Z;break t}}else if(l.elementType===W||typeof W=="object"&&W!==null&&W.$$typeof===fa&&ls(W)===l.type){a(u,l.sibling),Z=n(l,b.props),qa(Z,b),Z.return=u,u=Z;break t}a(u,l);break}else e(u,l);l=l.sibling}b.type===$s?(Z=xs(b.props.children,u.mode,Z,b.key),qa(Z,b),Z.return=u,u=Z):(Z=Qo(b.type,b.key,b.props,null,u.mode,Z),qa(Z,b),Z.return=u,u=Z)}return o(u);case ci:t:{for(W=b.key;l!==null;){if(l.key===W)if(l.tag===4&&l.stateNode.containerInfo===b.containerInfo&&l.stateNode.implementation===b.implementation){a(u,l.sibling),Z=n(l,b.children||[]),Z.return=u,u=Z;break t}else{a(u,l);break}else e(u,l);l=l.sibling}Z=rp(b,u.mode,Z),Z.return=u,u=Z}return o(u);case fa:return b=ls(b),z(u,l,b,Z)}if(pi(b))return x(u,l,b,Z);if(ai(b)){if(W=ai(b),typeof W!="function")throw Error(Y(150));return b=W.call(b),g(u,l,b,Z)}if(typeof b.then=="function")return z(u,l,Lo(b),Z);if(b.$$typeof===Qe)return z(u,l,fo(u,b),Z);Ro(u,b)}return typeof b=="string"&&b!==""||typeof b=="number"||typeof b=="bigint"?(b=""+b,l!==null&&l.tag===6?(a(u,l.sibling),Z=n(l,b),Z.return=u,u=Z):(a(u,l),Z=up(b,u.mode,Z),Z.return=u,u=Z),o(u)):a(u,l)}return function(u,l,b,Z){try{Li=0;var W=z(u,l,b,Z);return un=null,W}catch(X){if(X===kn||X===Hw)throw X;var M=ce(29,X,null,u.mode);return M.lanes=Z,M.return=u,M}}}var Ms=y2(!0),d2=y2(!1),La=!1;function py(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function sh(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ua(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ja(t,e,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(tt&2)!==0){var n=s.pending;return n===null?e.next=e:(e.next=n.next,n.next=e),s.pending=e,e=uw(t),s2(t,null,a),e}return Ow(t,s,e,a),uw(t)}function bi(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var s=e.lanes;s&=t.pendingLanes,a|=s,e.lanes=a,V0(t,a)}}function gp(t,e){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var n=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var o={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};i===null?n=i=o:i=i.next=o,a=a.next}while(a!==null);i===null?n=i=e:i=i.next=e}else n=i=e;a={baseState:s.baseState,firstBaseUpdate:n,lastBaseUpdate:i,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var nh=!1;function gi(){if(nh){var t=ln;if(t!==null)throw t}}function xi(t,e,a,s){nh=!1;var n=t.updateQueue;La=!1;var i=n.firstBaseUpdate,o=n.lastBaseUpdate,c=n.shared.pending;if(c!==null){n.shared.pending=null;var p=c,h=p.next;p.next=null,o===null?i=h:o.next=h,o=p;var m=t.alternate;m!==null&&(m=m.updateQueue,c=m.lastBaseUpdate,c!==o&&(c===null?m.firstBaseUpdate=h:c.next=h,m.lastBaseUpdate=p))}if(i!==null){var y=n.baseState;o=0,m=h=p=null,c=i;do{var d=c.lane&-536870913,r=d!==c.lane;if(r?(P&d)===d:(s&d)===d){d!==0&&d===Ns&&(nh=!0),m!==null&&(m=m.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});t:{var x=t,g=c;d=e;var z=a;switch(g.tag){case 1:if(x=g.payload,typeof x=="function"){y=x.call(z,y,d);break t}y=x;break t;case 3:x.flags=x.flags&-65537|128;case 0:if(x=g.payload,d=typeof x=="function"?x.call(z,y,d):x,d==null)break t;y=ht({},y,d);break t;case 2:La=!0}}d=c.callback,d!==null&&(t.flags|=64,r&&(t.flags|=8192),r=n.callbacks,r===null?n.callbacks=[d]:r.push(d))}else r={lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},m===null?(h=m=r,p=y):m=m.next=r,o|=d;if(c=c.next,c===null){if(c=n.shared.pending,c===null)break;r=c,c=r.next,r.next=null,n.lastBaseUpdate=r,n.shared.pending=null}}while(!0);m===null&&(p=y),n.baseState=p,n.firstBaseUpdate=h,n.lastBaseUpdate=m,i===null&&(n.shared.lanes=0),ts|=o,t.lanes=o,t.memoizedState=y}}function m2(t,e){if(typeof t!="function")throw Error(Y(191,t));t.call(e)}function l2(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)m2(a[t],e)}var _a=ea(null),zw=ea(0);function yl(t,e){t=za,lt(zw,t),lt(_a,e),za=t|e.baseLanes}function ih(){lt(zw,za),lt(_a,_a.current)}function hy(){za=zw.current,Ut(_a),Ut(zw)}var Kt=ea(null),At=null;function Oa(t){var e=t.alternate;lt(jt,jt.current&1),lt(Kt,t),At===null&&(e===null||_a.current!==null||e.memoizedState!==null)&&(At=t)}function oh(t){lt(jt,jt.current),lt(Kt,t),At===null&&(At=t)}function u2(t){t.tag===22?(lt(jt,jt.current),lt(Kt,t),At===null&&(At=t)):Ka()}function Ka(){lt(jt,jt.current),lt(Kt,Kt.current)}function ue(t){Ut(Kt),At===t&&(At=null),Ut(jt)}var jt=ea(0);function Ri(t,e){lt(Kt,Kt.current),lt(jt,e)}function yy(t){Ut(jt),Ut(Kt),At===t&&(At=null)}function Zw(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Fh(a)||Jy(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ba=0,j=null,wt=null,Mt=null,Gw=!1,rn=!1,qs=!1,Ww=0,Ii=0,bn=null,eZ=0;function zt(){throw Error(Y(321))}function dy(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Ge(t[a],e[a]))return!1;return!0}function my(t,e,a,s,n,i){return ba=i,j=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,D.H=t===null||t.memoizedState===null?H2:E2,qs=!1,i=a(s,n),qs=!1,rn&&(i=b2(e,a,s,n)),r2(t),i}function r2(t){D.H=Xw;var e=wt!==null&&wt.next!==null;if(ba=0,Mt=wt=j=null,Gw=!1,Ii=0,bn=null,e)throw Error(Y(300));t===null||Vt||(t=t.dependencies,t!==null&&gw(t)&&(Vt=!0))}function b2(t,e,a,s){j=t;var n=0;do{if(rn&&(bn=null),Ii=0,rn=!1,25<=n)throw Error(Y(301));if(n+=1,Mt=wt=null,t.updateQueue!=null){var i=t.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}D.H=pZ,i=e(a,s)}while(rn);return i}function aZ(){var t=D.H,e=t.useState()[0];return e=typeof e.then=="function"?Bi(e):e,t=t.useState()[0],(wt!==null?wt.memoizedState:null)!==t&&(j.flags|=1024),e}function ly(){var t=Ww!==0;return Ww=0,t}function uy(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function ry(t){if(Gw){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Gw=!1}ba=0,Mt=wt=j=null,rn=!1,Ii=Ww=0,bn=null}function ee(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mt===null?j.memoizedState=Mt=t:Mt=Mt.next=t,Mt}function Xt(){if(wt===null){var t=j.alternate;t=t!==null?t.memoizedState:null}else t=wt.next;var e=Mt===null?j.memoizedState:Mt.next;if(e!==null)Mt=e,wt=t;else{if(t===null)throw j.alternate===null?Error(Y(467)):Error(Y(310));wt=t,t={memoizedState:wt.memoizedState,baseState:wt.baseState,baseQueue:wt.baseQueue,queue:wt.queue,next:null},Mt===null?j.memoizedState=Mt=t:Mt=Mt.next=t}return Mt}function Ew(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Bi(t){var e=Ii;return Ii+=1,bn===null&&(bn=[]),t=h2(bn,t,e),e=j,(Mt===null?e.memoizedState:Mt.next)===null&&(e=e.alternate,D.H=e===null||e.memoizedState===null?H2:E2),t}function Qw(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Bi(t);if(t.$$typeof===Sx)return;if(t.$$typeof===Qe)return Ct(t)}throw Error(Y(438,String(t)))}function by(t){var e=null,a=j.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var s=j.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(e={data:s.data.map(function(n){return n.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=Ew(),j.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),s=0;s<t;s++)a[s]=kx;return e.index++,a}function ga(t,e){return typeof e=="function"?e(t):e}function Ao(t){var e=Xt();return gy(e,wt,t)}function gy(t,e,a){var s=t.queue;if(s===null)throw Error(Y(311));s.lastRenderedReducer=a;var n=t.baseQueue,i=s.pending;if(i!==null){if(n!==null){var o=n.next;n.next=i.next,i.next=o}e.baseQueue=n=i,s.pending=null}if(i=t.baseState,n===null)t.memoizedState=i;else{e=n.next;var c=o=null,p=null,h=e,m=!1;do{var y=h.lane&-536870913;if(y!==h.lane?(P&y)===y:(ba&y)===y){var d=h.revertLane;if(d===0)p!==null&&(p=p.next={lane:0,revertLane:0,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),y===Ns&&(m=!0);else if((ba&d)===d){h=h.next,d===Ns&&(m=!0);continue}else y={lane:0,revertLane:h.revertLane,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},p===null?(c=p=y,o=i):p=p.next=y,j.lanes|=d,ts|=d;y=h.action,qs&&a(i,y),i=h.hasEagerState?h.eagerState:a(i,y)}else d={lane:y,revertLane:h.revertLane,gesture:h.gesture,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},p===null?(c=p=d,o=i):p=p.next=d,j.lanes|=y,ts|=y;h=h.next}while(h!==null&&h!==e);if(p===null?o=i:p.next=c,!Ge(i,t.memoizedState)&&(Vt=!0,m&&(a=ln,a!==null)))throw a;t.memoizedState=i,t.baseState=o,t.baseQueue=p,s.lastRenderedState=i}return n===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function xp(t){var e=Xt(),a=e.queue;if(a===null)throw Error(Y(311));a.lastRenderedReducer=t;var s=a.dispatch,n=a.pending,i=e.memoizedState;if(n!==null){a.pending=null;var o=n=n.next;do i=t(i,o.action),o=o.next;while(o!==n);Ge(i,e.memoizedState)||(Vt=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),a.lastRenderedState=i}return[i,s]}function g2(t,e,a){var s=j,n=Xt(),i=H;if(i){if(a===void 0)throw Error(Y(407));a=a()}else a=e();var o=!Ge((wt||n).memoizedState,a);if(o&&(n.memoizedState=a,Vt=!0),n=n.queue,xy(Z2.bind(null,s,n,t),[t]),t=n.getSnapshot!==e||o||Mt!==null&&(Mt.memoizedState.tag&1)!==0,Xn(t?9:8,{destroy:void 0},z2.bind(null,s,n,a,e),null),t){if(s.flags|=2048,pt===null)throw Error(Y(349));i||(ba&127)!==0||x2(s,e,a)}return a}function x2(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=j.updateQueue,e===null?(e=Ew(),j.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function z2(t,e,a,s){e.value=a,e.getSnapshot=s,G2(e)&&W2(t)}function Z2(t,e,a){return a(function(){G2(e)&&W2(t)})}function G2(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Ge(t,a)}catch{return!0}}function W2(t){var e=Is(t,2);e!==null&&pe(e,t,2)}function wh(t){var e=ee();if(typeof t=="function"){var a=t;if(t=a(),qs){Ia(!0);try{a()}finally{Ia(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:t},e}function X2(t,e,a,s){return t.baseState=a,gy(t,wt,typeof s=="function"?s:ga)}function sZ(t,e,a,s,n){if(Pw(t))throw Error(Y(485));if(t=e.action,t!==null){var i={payload:n,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(o){i.listeners.push(o)}};D.T!==null?a(!0):i.isTransition=!1,s(i),a=e.pending,a===null?(i.next=e.pending=i,Y2(e,i)):(i.next=a.next,e.pending=a.next=i)}}function Y2(t,e){var a=e.action,s=e.payload,n=t.state;if(e.isTransition){var i=D.T,o={};o.types=i!==null?i.types:null,D.T=o;try{var c=a(n,s),p=D.S;p!==null&&p(o,c),dl(t,e,c)}catch(h){ch(t,e,h)}finally{i!==null&&o.types!==null&&(i.types=o.types),D.T=i}}else try{i=a(n,s),dl(t,e,i)}catch(h){ch(t,e,h)}}function dl(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){ml(t,e,s)},function(s){return ch(t,e,s)}):ml(t,e,a)}function ml(t,e,a){e.status="fulfilled",e.value=a,N2(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,Y2(t,a)))}function ch(t,e,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do e.status="rejected",e.reason=a,N2(e),e=e.next;while(e!==s)}t.action=null}function N2(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function M2(t,e){return e}function ll(t,e){if(H){var a=pt.formState;if(a!==null){t:{var s=j;if(H){if(mt){e:{for(var n=mt,i=fe;n.nodeType!==8;){if(!i){n=null;break e}if(n=Le(n.nextSibling),n===null){n=null;break e}}i=n.data,n=i==="F!"||i==="F"?n:null}if(n){mt=Le(n.nextSibling),s=n.data==="F!";break t}}Aa(s)}s=!1}s&&(e=a[0])}}return a=ee(),a.memoizedState=a.baseState=e,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:M2,lastRenderedState:e},a.queue=s,a=j2.bind(null,j,s),s.dispatch=a,s=wh(!1),i=Wy.bind(null,j,!1,s.queue),s=ee(),n={state:e,dispatch:null,action:t,pending:null},s.queue=n,a=sZ.bind(null,j,n,i,a),n.dispatch=a,s.memoizedState=t,[e,a,!1]}function ul(t){var e=Xt();return q2(e,wt,t)}function q2(t,e,a){if(e=gy(t,e,M2)[0],t=Ao(ga)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var s=Bi(e)}catch(o){throw o===kn?Hw:o}else s=e;e=Xt();var n=e.queue,i=n.dispatch;return a!==e.memoizedState&&(j.flags|=2048,Xn(9,{destroy:void 0},nZ.bind(null,n,a),null)),[s,i,t]}function nZ(t,e){t.action=e}function rl(t){var e=Xt(),a=wt;if(a!==null)return q2(e,a,t);Xt(),e=e.memoizedState,a=Xt();var s=a.queue.dispatch;return a.memoizedState=t,[e,s,!1]}function Xn(t,e,a,s){return t={tag:t,create:a,deps:s,inst:e,next:null},e=j.updateQueue,e===null&&(e=Ew(),j.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,e.lastEffect=t),t}function V2(){return Xt().memoizedState}function _o(t,e,a,s){var n=ee();j.flags|=t,n.memoizedState=Xn(1|e,{destroy:void 0},a,s===void 0?null:s)}function Bw(t,e,a,s){var n=Xt();s=s===void 0?null:s;var i=n.memoizedState.inst;wt!==null&&s!==null&&dy(s,wt.memoizedState.deps)?n.memoizedState=Xn(e,i,a,s):(j.flags|=t,n.memoizedState=Xn(1|e,i,a,s))}function bl(t,e){_o(8390656,8,t,e)}function xy(t,e){Bw(2048,8,t,e)}function iZ(t){j.flags|=4;var e=j.updateQueue;if(e===null)e=Ew(),j.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function T2(t){var e=Xt().memoizedState;return iZ({ref:e,nextImpl:t}),function(){if((tt&2)!==0)throw Error(Y(440));return e.impl.apply(void 0,arguments)}}function f2(t,e){return Bw(4,2,t,e)}function L2(t,e){return Bw(4,4,t,e)}function R2(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function I2(t,e,a){a=a!=null?a.concat([t]):null,Bw(4,4,R2.bind(null,e,t),a)}function zy(){}function v2(t,e){var a=Xt();e=e===void 0?null:e;var s=a.memoizedState;return e!==null&&dy(e,s[1])?s[0]:(a.memoizedState=[t,e],t)}function k2(t,e){var a=Xt();e=e===void 0?null:e;var s=a.memoizedState;if(e!==null&&dy(e,s[1]))return s[0];if(s=t(),qs){Ia(!0);try{t()}finally{Ia(!1)}}return a.memoizedState=[s,e],s}function Zy(t,e,a){return a===void 0||(ba&1073741824)!==0&&(P&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=q1(),j.lanes|=t,ts|=t,a)}function S2(t,e,a,s){return Ge(a,e)?a:_a.current!==null?(t=Zy(t,a,s),Ge(t,e)||(Vt=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(P&261930)===0?(Vt=!0,t.memoizedState=a):(t=q1(),j.lanes|=t,ts|=t,e)}function J2(t,e,a,s,n){var i=et.p;et.p=i!==0&&8>i?i:8;var o=D.T,c={};c.types=o!==null?o.types:null,D.T=c,Wy(t,!1,e,a);try{var p=n(),h=D.S;if(h!==null&&h(c,p),p!==null&&typeof p=="object"&&typeof p.then=="function"){var m=tZ(p,s);zi(t,e,m,Ze(t))}else zi(t,e,s,Ze(t))}catch(y){zi(t,e,{then:function(){},status:"rejected",reason:y},Ze())}finally{et.p=i,o!==null&&c.types!==null&&(o.types=c.types),D.T=o}}function oZ(){}function ph(t,e,a,s){if(t.tag!==5)throw Error(Y(476));var n=D2(t).queue;J2(t,n,e,gs,a===null?oZ:function(){return F2(t),a(s)})}function D2(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:gs,baseState:gs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:gs},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ga,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function F2(t){var e=D2(t);e.next===null&&(e=t.alternate.memoizedState),zi(t,e.next.queue,{},Ze())}function Gy(){return Ct(fn)}function C2(){return Xt().memoizedState}function U2(){return Xt().memoizedState}function wZ(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Ze();t=Ua(a);var s=ja(e,t,a);s!==null&&(pe(s,e,a),bi(s,e,a)),e={cache:oy()},t.payload=e;return}e=e.return}}function cZ(t,e,a){var s=Ze();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Pw(t)?O2(e,a):(a=sy(t,e,a,s),a!==null&&(pe(a,t,s),K2(a,e,s)))}function j2(t,e,a){var s=Ze();zi(t,e,a,s)}function zi(t,e,a,s){var n={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Pw(t))O2(e,n);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,c=i(o,a);if(n.hasEagerState=!0,n.eagerState=c,Ge(c,o))return Ow(t,e,n,0),pt===null&&jw(),!1}catch{}if(a=sy(t,e,n,s),a!==null)return pe(a,t,s),K2(a,e,s),!0}return!1}function Wy(t,e,a,s){if(s={lane:2,revertLane:Iy(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Pw(t)){if(e)throw Error(Y(479))}else e=sy(t,a,s,2),e!==null&&pe(e,t,2)}function Pw(t){var e=t.alternate;return t===j||e!==null&&e===j}function O2(t,e){rn=Gw=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function K2(t,e,a){if((a&4194048)!==0){var s=e.lanes;s&=t.pendingLanes,a|=s,e.lanes=a,V0(t,a)}}var Xw={readContext:Ct,use:Qw,useCallback:zt,useContext:zt,useEffect:zt,useImperativeHandle:zt,useLayoutEffect:zt,useInsertionEffect:zt,useMemo:zt,useReducer:zt,useRef:zt,useState:zt,useDebugValue:zt,useDeferredValue:zt,useTransition:zt,useSyncExternalStore:zt,useId:zt,useHostTransitionStatus:zt,useFormState:zt,useActionState:zt,useOptimistic:zt,useMemoCache:zt,useCacheRefresh:zt,useEffectEvent:zt},H2={readContext:Ct,use:Qw,useCallback:function(t,e){return ee().memoizedState=[t,e===void 0?null:e],t},useContext:Ct,useEffect:bl,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,_o(4194308,4,R2.bind(null,e,t),a)},useLayoutEffect:function(t,e){return _o(4194308,4,t,e)},useInsertionEffect:function(t,e){_o(4,2,t,e)},useMemo:function(t,e){var a=ee();e=e===void 0?null:e;var s=t();if(qs){Ia(!0);try{t()}finally{Ia(!1)}}return a.memoizedState=[s,e],s},useReducer:function(t,e,a){var s=ee();if(a!==void 0){var n=a(e);if(qs){Ia(!0);try{a(e)}finally{Ia(!1)}}}else n=e;return s.memoizedState=s.baseState=n,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:n},s.queue=t,t=t.dispatch=cZ.bind(null,j,t),[s.memoizedState,t]},useRef:function(t){var e=ee();return t={current:t},e.memoizedState=t},useState:function(t){t=wh(t);var e=t.queue,a=j2.bind(null,j,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:zy,useDeferredValue:function(t,e){var a=ee();return Zy(a,t,e)},useTransition:function(){var t=wh(!1);return t=J2.bind(null,j,t.queue,!0,!1),ee().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var s=j,n=ee();if(H){if(a===void 0)throw Error(Y(407));a=a()}else{if(a=e(),pt===null)throw Error(Y(349));(P&127)!==0||x2(s,e,a)}n.memoizedState=a;var i={value:a,getSnapshot:e};return n.queue=i,bl(Z2.bind(null,s,i,t),[t]),s.flags|=2048,Xn(9,{destroy:void 0},z2.bind(null,s,i,a,e),null),a},useId:function(){var t=ee(),e=pt.identifierPrefix;if(H){var a=Ae,s=Pe;a=(s&~(1<<32-ze(s)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Ww++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=eZ++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Gy,useFormState:ll,useActionState:ll,useOptimistic:function(t){var e=ee();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=Wy.bind(null,j,!0,a),a.dispatch=e,[t,e]},useMemoCache:by,useCacheRefresh:function(){return ee().memoizedState=wZ.bind(null,j)},useEffectEvent:function(t){var e=ee(),a={impl:t};return e.memoizedState=a,function(){if((tt&2)!==0)throw Error(Y(440));return a.impl.apply(void 0,arguments)}}},E2={readContext:Ct,use:Qw,useCallback:v2,useContext:Ct,useEffect:xy,useImperativeHandle:I2,useInsertionEffect:f2,useLayoutEffect:L2,useMemo:k2,useReducer:Ao,useRef:V2,useState:function(){return Ao(ga)},useDebugValue:zy,useDeferredValue:function(t,e){var a=Xt();return S2(a,wt.memoizedState,t,e)},useTransition:function(){var t=Ao(ga)[0],e=Xt().memoizedState;return[typeof t=="boolean"?t:Bi(t),e]},useSyncExternalStore:g2,useId:C2,useHostTransitionStatus:Gy,useFormState:ul,useActionState:ul,useOptimistic:function(t,e){var a=Xt();return X2(a,wt,t,e)},useMemoCache:by,useCacheRefresh:U2,useEffectEvent:T2},pZ={readContext:Ct,use:Qw,useCallback:v2,useContext:Ct,useEffect:xy,useImperativeHandle:I2,useInsertionEffect:f2,useLayoutEffect:L2,useMemo:k2,useReducer:xp,useRef:V2,useState:function(){return xp(ga)},useDebugValue:zy,useDeferredValue:function(t,e){var a=Xt();return wt===null?Zy(a,t,e):S2(a,wt.memoizedState,t,e)},useTransition:function(){var t=xp(ga)[0],e=Xt().memoizedState;return[typeof t=="boolean"?t:Bi(t),e]},useSyncExternalStore:g2,useId:C2,useHostTransitionStatus:Gy,useFormState:rl,useActionState:rl,useOptimistic:function(t,e){var a=Xt();return wt!==null?X2(a,wt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:by,useCacheRefresh:U2,useEffectEvent:T2};function zp(t,e,a,s){e=t.memoizedState,a=a(s,e),a=a==null?e:ht({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var hh={enqueueSetState:function(t,e,a){t=t._reactInternals;var s=Ze(),n=Ua(s);n.payload=e,a!=null&&(n.callback=a),e=ja(t,n,s),e!==null&&(pe(e,t,s),bi(e,t,s))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var s=Ze(),n=Ua(s);n.tag=1,n.payload=e,a!=null&&(n.callback=a),e=ja(t,n,s),e!==null&&(pe(e,t,s),bi(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Ze(),s=Ua(a);s.tag=2,e!=null&&(s.callback=e),e=ja(t,s,a),e!==null&&(pe(e,t,a),bi(e,t,a))}};function gl(t,e,a,s,n,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,i,o):e.prototype&&e.prototype.isPureReactComponent?!Vi(a,s)||!Vi(n,i):!0}function xl(t,e,a,s){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,s),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,s),e.state!==t&&hh.enqueueReplaceState(e,e.state,null)}function Vs(t,e){var a=e;if("ref"in e){a={};for(var s in e)s!=="ref"&&(a[s]=e[s])}if(t=t.defaultProps){a===e&&(a=ht({},a));for(var n in t)a[n]===void 0&&(a[n]=t[n])}return a}function Q2(t){lw(t)}function B2(t){console.error(t)}function P2(t){lw(t)}function Yw(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(s){setTimeout(function(){throw s})}}function zl(t,e,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(n){setTimeout(function(){throw n})}}function yh(t,e,a){return a=Ua(a),a.tag=3,a.payload={element:null},a.callback=function(){Yw(t,e)},a}function A2(t){return t=Ua(t),t.tag=3,t}function _2(t,e,a,s){var n=a.type.getDerivedStateFromError;if(typeof n=="function"){var i=s.value;t.payload=function(){return n(i)},t.callback=function(){zl(e,a,s)}}var o=a.stateNode;o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){zl(e,a,s),typeof n!="function"&&(Ha===null?Ha=new Set([this]):Ha.add(this));var c=s.stack;this.componentDidCatch(s.value,{componentStack:c!==null?c:""})})}function hZ(t,e,a,s,n){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(e=a.alternate,e!==null&&Xs(e,a,n,!0),a=Kt.current,a!==null){switch(a.tag){case 31:case 13:case 19:return At===null?Rw():a.alternate===null&&Zt===0&&(Zt=3),a.flags&=-257,a.flags|=65536,a.lanes=n,s===xw?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([s]):e.add(s),Mp(t,s,n)),!1;case 22:return a.flags|=65536,s===xw?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([s]):a.add(s)),Mp(t,s,n)),!1}throw Error(Y(435,a.tag))}return Mp(t,s,n),Rw(),!1}if(H)return e=Kt.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=n,s!==$p&&(t=Error(Y(422),{cause:s}),fi(Te(t,a)))):(s!==$p&&(e=Error(Y(423),{cause:s}),fi(Te(e,a))),t=t.current.alternate,t.flags|=65536,n&=-n,t.lanes|=n,s=Te(s,a),n=yh(t.stateNode,s,n),gp(t,n),Zt!==4&&(Zt=2)),!1;var i=Error(Y(520),{cause:s});if(i=Te(i,a),Xi===null?Xi=[i]:Xi.push(i),Zt!==4&&(Zt=2),e===null)return!0;s=Te(s,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=n&-n,a.lanes|=t,t=yh(a.stateNode,s,t),gp(a,t),!1;case 1:if(e=a.type,i=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Ha===null||!Ha.has(i))))return a.flags|=65536,n&=-n,a.lanes|=n,n=A2(n),_2(n,t,a,s),gp(a,n),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Xy=Error(Y(461)),Vt=!1;function ft(t,e,a,s){e.child=t===null?d2(e,null,a,s):Ms(e,t.child,a,s)}function Zl(t,e,a,s,n){a=a.render;var i=e.ref;if("ref"in s){var o={};for(var c in s)c!=="ref"&&(o[c]=s[c])}else o=s;return Ys(e),s=my(t,e,a,o,i,n),c=ly(),t!==null&&!Vt?(uy(t,e,n),xa(t,e,n)):(H&&c&&Kw(e),e.flags|=1,ft(t,e,s,n),e.child)}function Gl(t,e,a,s,n){if(t===null){var i=a.type;return typeof i=="function"&&!ny(i)&&i.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=i,$2(t,e,i,s,n)):(t=Qo(a.type,null,s,e,e.mode,n),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!Ny(t,n)){var o=i.memoizedProps;if(a=a.compare,a=a!==null?a:Vi,a(o,s)&&t.ref===e.ref)return xa(t,e,n)}return e.flags|=1,t=ma(i,s),t.ref=e.ref,t.return=e,e.child=t}function $2(t,e,a,s,n){if(t!==null){var i=t.memoizedProps;if(Vi(i,s)&&t.ref===e.ref)if(Vt=!1,e.pendingProps=s=i,Ny(t,n))(t.flags&131072)!==0&&(Vt=!0);else return e.lanes=t.lanes,xa(t,e,n)}return dh(t,e,a,s,n)}function t1(t,e,a,s){var n=s.children,i=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((e.flags&128)!==0){if(i=i!==null?i.baseLanes|a:a,t!==null){for(s=e.child=t.child,n=0;s!==null;)n=n|s.lanes|s.childLanes,s=s.sibling;s=n&~i}else s=0,e.child=null;return Wl(t,e,i,a,s)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Po(e,i!==null?i.cachePool:null),i!==null?yl(e,i):ih(),u2(e);else return s=e.lanes=536870912,Wl(t,e,i!==null?i.baseLanes|a:a,a,s)}else i!==null?(Po(e,i.cachePool),yl(e,i),Ka(),e.memoizedState=null):(t!==null&&Po(e,null),ih(),Ka());return ft(t,e,n,a),e.child}function Zi(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Wl(t,e,a,s,n){var i=wy();return i=i===null?null:{parent:qt._currentValue,pool:i},e.memoizedState={baseLanes:a,cachePool:i},t!==null&&Po(e,null),ih(),u2(e),t!==null&&Xs(t,e,s,!0),e.childLanes=n,null}function $o(t,e){return e=Aw({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Xl(t,e,a){return Ms(e,t.child,null,a),t=$o(e,e.pendingProps),t.flags|=2,ue(e),e.memoizedState=null,t}function yZ(t,e,a){var s=e.pendingProps,n=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(H){if(s.mode==="hidden")return t=$o(e,s),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Zi(null,t);if(oh(e),(t=mt)?(t=tu(t,fe),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Pe,overflow:Ae}:null,retryLane:536870912,hydrationErrors:null},a=i2(t),a.return=e,e.child=a,St=e,mt=null)):t=null,t===null)throw Aa(e);return e.lanes=536870912,null}return $o(e,s)}var i=t.memoizedState;if(i!==null){var o=i.dehydrated;if(oh(e),n)if(e.flags&256)e.flags&=-257,e=Xl(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Y(558));else if(Vt||Xs(t,e,a,!1),n=(a&t.childLanes)!==0,Vt||n){if(_a.current===null){if(s=pt,s!==null&&(o=T0(s,a),o!==0&&o!==i.retryLane))throw i.retryLane=o,Is(t,o),pe(s,t,o),Xy;Rw()}e=Xl(t,e,a)}else t=i.treeContext,mt=Le(o.nextSibling),St=e,H=!0,Ca=null,fe=!1,t!==null&&w2(e,t),e=$o(e,s),e.flags|=134221824;return e}return t=ma(t.child,{mode:s.mode,children:s.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Bs(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Y(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function dh(t,e,a,s,n){return Ys(e),a=my(t,e,a,s,void 0,n),s=ly(),t!==null&&!Vt?(uy(t,e,n),xa(t,e,n)):(H&&s&&Kw(e),e.flags|=1,ft(t,e,a,n),e.child)}function Yl(t,e,a,s,n,i){return Ys(e),e.updateQueue=null,a=b2(e,s,a,n),r2(t),s=ly(),t!==null&&!Vt?(uy(t,e,i),xa(t,e,i)):(H&&s&&Kw(e),e.flags|=1,ft(t,e,a,i),e.child)}function Nl(t,e,a,s,n){if(Ys(e),e.stateNode===null){var i=wn,o=a.contextType;typeof o=="object"&&o!==null&&(i=Ct(o)),i=new a(s,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=hh,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=s,i.state=e.memoizedState,i.refs={},py(e),o=a.contextType,i.context=typeof o=="object"&&o!==null?Ct(o):wn,i.state=e.memoizedState,o=a.getDerivedStateFromProps,typeof o=="function"&&(zp(e,a,o,s),i.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(o=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),o!==i.state&&hh.enqueueReplaceState(i,i.state,null),xi(e,s,i,n),gi(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),s=!0}else if(t===null){i=e.stateNode;var c=e.memoizedProps,p=Vs(a,c);i.props=p;var h=i.context,m=a.contextType;o=wn,typeof m=="object"&&m!==null&&(o=Ct(m));var y=a.getDerivedStateFromProps;m=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function",c=e.pendingProps!==c,m||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(c||h!==o)&&xl(e,i,s,o),La=!1;var d=e.memoizedState;i.state=d,xi(e,s,i,n),gi(),h=e.memoizedState,c||d!==h||La?(typeof y=="function"&&(zp(e,a,y,s),h=e.memoizedState),(p=La||gl(e,a,p,s,d,h,o))?(m||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=s,e.memoizedState=h),i.props=s,i.state=h,i.context=o,s=p):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),s=!1)}else{i=e.stateNode,sh(t,e),o=e.memoizedProps,m=Vs(a,o),i.props=m,y=e.pendingProps,d=i.context,h=a.contextType,p=wn,typeof h=="object"&&h!==null&&(p=Ct(h)),c=a.getDerivedStateFromProps,(h=typeof c=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o!==y||d!==p)&&xl(e,i,s,p),La=!1,d=e.memoizedState,i.state=d,xi(e,s,i,n),gi();var r=e.memoizedState;o!==y||d!==r||La||t!==null&&t.dependencies!==null&&gw(t.dependencies)?(typeof c=="function"&&(zp(e,a,c,s),r=e.memoizedState),(m=La||gl(e,a,m,s,d,r,p)||t!==null&&t.dependencies!==null&&gw(t.dependencies))?(h||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(s,r,p),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(s,r,p)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=s,e.memoizedState=r),i.props=s,i.state=r,i.context=p,s=m):(typeof i.componentDidUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),s=!1)}return i=s,Bs(t,e),s=(e.flags&128)!==0,i||s?(i=e.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,t!==null&&s?(e.child=Ms(e,t.child,null,n),e.child=Ms(e,null,a,n)):ft(t,e,a,n),e.memoizedState=i.state,t=e.child):t=xa(t,e,n),t}function Ml(t,e,a,s){return Ws(),e.flags|=256,ft(t,e,a,s),e.child}var mh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function lh(t){return{baseLanes:t,cachePool:p2()}}function uh(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=be),t}function e1(t,e,a){var s=e.pendingProps,n=!1,i=(e.flags&128)!==0,o;if((o=i)||(o=t!==null&&t.memoizedState===null?!1:(jt.current&2)!==0),o&&(n=!0,e.flags&=-129),o=(e.flags&32)!==0,e.flags&=-33,t===null){if(H){if(n?Oa(e):Ka(),(t=mt)?(t=tu(t,fe),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Pa!==null?{id:Pe,overflow:Ae}:null,retryLane:536870912,hydrationErrors:null},a=i2(t),a.return=e,e.child=a,St=e,mt=null)):t=null,t===null)throw Aa(e);return Jy(t)?e.lanes=32:e.lanes=536870912,null}return i=s.children,s=s.fallback,n?(Ka(),n=e.mode,i=Aw({mode:"hidden",children:i},n),s=xs(s,n,a,null),i.return=e,s.return=e,i.sibling=s,e.child=i,s=e.child,s.memoizedState=lh(a),s.childLanes=uh(t,o,a),e.memoizedState=mh,Zi(null,s)):(Oa(e),Yy(e,i))}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(p!==null)return dZ(t,e,i,o,s,p,c,a)}return n?(Ka(),n=s.fallback,i=e.mode,c=t.child,p=c.sibling,s=ma(c,{mode:"hidden",children:s.children}),s.subtreeFlags=c.subtreeFlags&1206910976,p!==null?n=ma(p,n):(n=xs(n,i,a,null),n.flags|=2),n.return=e,s.return=e,s.sibling=n,e.child=s,Zi(null,s),s=e.child,n=t.child.memoizedState,n===null?n=lh(a):(i=n.cachePool,i!==null?(c=qt._currentValue,i=i.parent!==c?{parent:c,pool:c}:i):i=p2(),n={baseLanes:n.baseLanes|a,cachePool:i}),s.memoizedState=n,s.childLanes=uh(t,o,a),e.memoizedState=mh,Zi(t.child,s)):(Oa(e),a=t.child,t=a.sibling,a=ma(a,{mode:"visible",children:s.children}),a.return=e,a.sibling=null,t!==null&&(o=e.deletions,o===null?(e.deletions=[t],e.flags|=16):o.push(t)),e.child=a,e.memoizedState=null,a)}function Yy(t,e){return e=Aw({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function Aw(t,e){return t=ce(22,t,null,e),t.lanes=0,t}function Io(t,e,a){return Ms(e,t.child,null,a),t=Yy(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function dZ(t,e,a,s,n,i,o,c){if(a)return e.flags&256?(Oa(e),e.flags&=-257,Io(t,e,c)):e.memoizedState!==null?(Ka(),e.child=t.child,e.flags|=128,null):(Ka(),i=n.fallback,o=e.mode,n=Aw({mode:"visible",children:n.children},o),i=xs(i,o,c,null),i.flags|=2,n.return=e,i.return=e,n.sibling=i,e.child=n,Ms(e,t.child,null,c),n=e.child,n.memoizedState=lh(c),n.childLanes=uh(t,s,c),e.memoizedState=mh,Zi(null,n));if(Oa(e),Jy(i)){if(s=i.nextSibling&&i.nextSibling.dataset,s)var p=s.dgst;return s=p,s!==""&&(n=Error(Y(419)),n.stack="",n.digest=s,fi({value:n,source:null,stack:null})),Io(t,e,c)}if(Vt||Xs(t,e,c,!1),s=(c&t.childLanes)!==0,Vt||s){if(_a.current!==null)return Io(t,e,c);if(s=pt,s!==null&&(n=T0(s,c),n!==0&&n!==o.retryLane))throw o.retryLane=n,Is(t,n),pe(s,t,n),Xy;return Fh(i)||Rw(),Io(t,e,c)}return Fh(i)?(e.flags|=192,e.child=t.child,null):(t=o.treeContext,mt=Le(i.nextSibling),St=e,H=!0,Ca=null,fe=!1,t!==null&&w2(e,t),e=Yy(e,n.children),e.flags|=134221824,e)}function ql(t,e,a){t.lanes|=e;var s=t.alternate;s!==null&&(s.lanes|=e),Bo(t.return,e,a)}function Vl(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Zw(a)===null&&(e=t),t=t.sibling}return e}function vo(t,e,a,s,n,i){var o=t.memoizedState;o===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:n,treeForkCount:i}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=s,o.tail=a,o.tailMode=n,o.treeForkCount=i)}function Zp(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function rh(t,e,a){var s=e.pendingProps,n=s.revealOrder,i=s.tail;s=s.children;var o=jt.current;if(e.flags&128)return Ri(e,o),null;var c=(o&2)!==0;if(c?(o=o&1|2,e.flags|=128):o&=1,Ri(e,o),n==="backwards"&&t!==null?(Zp(t),ft(t,e,s,a),Zp(t)):ft(t,e,s,a),s=H?Ti:0,!c&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ql(t,a,e);else if(t.tag===19)ql(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(n){case"backwards":a=Vl(e.child),a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null,Zp(e)),vo(e,!0,n,null,i,s);break;case"unstable_legacy-backwards":for(a=null,n=e.child,e.child=null;n!==null;){if(t=n.alternate,t!==null&&Zw(t)===null){e.child=n;break}t=n.sibling,n.sibling=a,a=n,n=t}vo(e,!0,a,null,i,s);break;case"together":vo(e,!1,null,null,void 0,s);break;case"independent":e.memoizedState=null;break;default:a=Vl(e.child),a===null?(n=e.child,e.child=null):(n=a.sibling,a.sibling=null),vo(e,!1,n,a,i,s)}return e.child}function Tl(t,e,a){var s=e.pendingProps;return ka(e,e.type,s.value),ft(t,e,s.children,a),e.child}function xa(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),ts|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Xs(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Y(153));if(e.child!==null){for(t=e.child,a=ma(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=ma(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function Ny(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&gw(t)))}function mZ(t,e,a){switch(e.tag){case 3:hw(e,e.stateNode.containerInfo),ka(e,qt,t.memoizedState.cache),Ws();break;case 27:case 5:jp(e);break;case 4:hw(e,e.stateNode.containerInfo);break;case 10:ka(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,oh(e),null;break;case 13:var s=e.memoizedState;if(s!==null){if(s.dehydrated!==null)return Oa(e),e.flags|=128,null;s=Xs(t,e,a,!1);var n=e.child.childLanes;return s||(a&n)!==0?e1(t,e,a):(Oa(e),t=xa(t,e,a),t!==null?t.sibling:null)}Oa(e);break;case 19:if(e.flags&128)return rh(t,e,a);if(n=(t.flags&128)!==0,s=(a&e.childLanes)!==0,s||(Xs(t,e,a,!1),s=(a&e.childLanes)!==0),n){if(s)return rh(t,e,a);e.flags|=128}if(n=e.memoizedState,n!==null&&(n.rendering=null,n.tail=null,n.lastEffect=null),Ri(e,jt.current),s)break;return null;case 22:return e.lanes=0,t1(t,e,a,e.pendingProps);case 24:ka(e,qt,t.memoizedState.cache)}return xa(t,e,a)}function a1(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)Vt=!0;else{if(!Ny(t,a)&&(e.flags&128)===0)return Vt=!1,mZ(t,e,a);Vt=(t.flags&131072)!==0}else Vt=!1,H&&(e.flags&1048576)!==0&&o2(e,Ti,e.index);switch(e.lanes=0,e.tag){case 16:t:{var s=e.pendingProps;if(t=ls(e.elementType),e.type=t,typeof t=="function")ny(t)?(s=Vs(t,s),e.tag=1,e=Nl(null,e,t,s,a)):(e.tag=0,e=dh(null,e,t,s,a));else{if(t!=null){var n=t.$$typeof;if(n===Kh){e.tag=11,e=Zl(null,e,t,s,a);break t}else if(n===Hh){e.tag=14,e=Gl(null,e,t,s,a);break t}else if(n===Qe){e.tag=10,e.type=t,e=Tl(null,e,a);break t}}throw e=Cp(t)||t,Error(Y(306,e,""))}}return e;case 0:return dh(t,e,e.type,e.pendingProps,a);case 1:return s=e.type,n=Vs(s,e.pendingProps),Nl(t,e,s,n,a);case 3:t:{if(hw(e,e.stateNode.containerInfo),t===null)throw Error(Y(387));s=e.pendingProps;var i=e.memoizedState;n=i.element,sh(t,e),xi(e,s,null,a);var o=e.memoizedState;if(s=o.cache,ka(e,qt,s),s!==i.cache&&eh(e,[qt],a,!0),gi(),s=o.element,i.isDehydrated)if(i={element:s,isDehydrated:!1,cache:o.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Ml(t,e,s,a);break t}else if(s!==n){n=Te(Error(Y(424)),e),fi(n),e=Ml(t,e,s,a);break t}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,mt=Le(t.firstChild),St=e,H=!0,Ca=null,fe=!0,a=d2(e,null,s,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Ws(),s===n){e=xa(t,e,a);break t}ft(t,e,s,a)}e=e.child}return e;case 26:return Bs(t,e),t===null?(a=s0(e.type,null,e.pendingProps,null))?e.memoizedState=a:H||(e.stateNode=K1(e.type,e.pendingProps,Fa.current,e)):e.memoizedState=s0(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return jp(e),t===null&&H&&(s=e.stateNode=eu(e.type,e.pendingProps,Fa.current),St=e,fe=!0,n=mt,as(e.type)?(Ch=n,mt=Le(s.firstChild)):mt=n),ft(t,e,e.pendingProps.children,a),Bs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&H&&((n=s=mt)&&(s=iG(s,e.type,e.pendingProps,fe),s!==null?(e.stateNode=s,St=e,mt=Le(s.firstChild),fe=!1,n=!0):n=!1),n||Aa(e)),jp(e),n=e.type,i=e.pendingProps,o=t!==null?t.memoizedProps:null,s=i.children,Sh(n,i)?s=null:o!==null&&Sh(n,o)&&(e.flags|=32),e.memoizedState!==null&&(n=my(t,e,aZ,null,null,a),fn._currentValue=n),Bs(t,e),ft(t,e,s,a),e.child;case 6:return t===null&&H&&((t=a=mt)&&(a=oG(a,e.pendingProps,fe),a!==null?(e.stateNode=a,St=e,mt=null,t=!0):t=!1),t||Aa(e)),null;case 13:return e1(t,e,a);case 4:return hw(e,e.stateNode.containerInfo),s=e.pendingProps,t===null?e.child=Ms(e,null,s,a):ft(t,e,s,a),e.child;case 11:return Zl(t,e,e.type,e.pendingProps,a);case 7:return s=e.pendingProps,Bs(t,e),ft(t,e,s,a),e.child;case 8:return ft(t,e,e.pendingProps.children,a),e.child;case 12:return ft(t,e,e.pendingProps.children,a),e.child;case 10:return Tl(t,e,a);case 9:return n=e.type._context,s=e.pendingProps.children,Ys(e),n=Ct(n),s=s(n),e.flags|=1,ft(t,e,s,a),e.child;case 14:return Gl(t,e,e.type,e.pendingProps,a);case 15:return $2(t,e,e.type,e.pendingProps,a);case 19:return rh(t,e,a);case 31:return yZ(t,e,a);case 22:return t1(t,e,a,e.pendingProps);case 24:return Ys(e),s=Ct(qt),t===null?(n=wy(),n===null&&(n=pt,i=oy(),n.pooledCache=i,i.refCount++,i!==null&&(n.pooledCacheLanes|=a),n=i),e.memoizedState={parent:s,cache:n},py(e),ka(e,qt,n)):((t.lanes&a)!==0&&(sh(t,e),xi(e,null,null,a),gi()),n=t.memoizedState,i=e.memoizedState,n.parent!==s?(n={parent:s,cache:s},e.memoizedState=n,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=n),ka(e,qt,s)):(s=i.cache,ka(e,qt,s),s!==n.cache&&eh(e,[qt],a,!0))),ft(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=e.pendingProps,s.name!=null&&s.name!=="auto"?e.flags|=t===null?18882560:18874368:H&&Kw(e),t!==null&&t.memoizedProps.name!==s.name?e.flags|=4194816:Bs(t,e),ft(t,e,s.children,a),e.child;case 29:throw e.pendingProps}throw Error(Y(156,e.tag))}function ha(t){t.flags|=4}function Gp(t,e,a,s,n){var i;if((i=(t.mode&32)!==0)&&(i=a===null?o0(e,s):o0(e,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),i){if(t.flags|=16777216,(n&335544128)===n)if(t.stateNode.complete)t.flags|=8192;else if(f1())t.flags|=8192;else throw Zs=xw,cy}else t.flags&=-16777217}function fl(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!iu(e))if(f1())t.flags|=8192;else throw Zs=xw,cy}function ko(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?M0():536870912,t.lanes|=e,Yn|=e)}function ni(t,e){if(!H)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function dt(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(e)for(var n=t.child;n!==null;)a|=n.lanes|n.childLanes,s|=n.subtreeFlags&1206910976,s|=n.flags&1206910976,n.return=t,n=n.sibling;else for(n=t.child;n!==null;)a|=n.lanes|n.childLanes,s|=n.subtreeFlags,s|=n.flags,n.return=t,n=n.sibling;return t.subtreeFlags|=s,t.childLanes=a,e}function lZ(t,e,a){var s=e.pendingProps;switch(iy(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dt(e),null;case 1:return dt(e),null;case 3:return a=e.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),e.memoizedState.cache!==s&&(e.flags|=2048),la(qt),Zn(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Es(e)?ha(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,bp())),dt(e),null;case 26:var n=e.type,i=e.memoizedState;return t===null?(ha(e),i!==null?(dt(e),fl(e,i)):(dt(e),Gp(e,n,null,s,a))):i?i!==t.memoizedState?(ha(e),dt(e),fl(e,i)):(dt(e),e.flags&=-16777217):(t=t.memoizedProps,t!==s&&ha(e),dt(e),Gp(e,n,t,s,a)),null;case 27:if(yw(e),a=Fa.current,n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==s&&ha(e);else{if(!s){if(e.stateNode===null)throw Error(Y(166));return dt(e),e.subtreeFlags&=-33554433,null}t=_e.current,Es(e)?nl(e,t):(t=eu(n,s,a),e.stateNode=t,ha(e))}return dt(e),e.subtreeFlags&=-33554433,null;case 5:if(yw(e),n=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==s&&ha(e);else{if(!s){if(e.stateNode===null)throw Error(Y(166));return dt(e),e.subtreeFlags&=-33554433,null}if(i=_e.current,Es(e))nl(e,i);else{var o=Si(Fa.current);switch(i){case 1:i=o.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:i=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":i=o.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":i=o.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":i=o.createElement("div"),i.innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i=typeof s.is=="string"?o.createElement("select",{is:s.is}):o.createElement("select"),s.multiple?i.multiple=!0:s.size&&(i.size=s.size);break;default:i=typeof s.is=="string"?o.createElement(n,{is:s.is}):o.createElement(n)}}i[Ft]=e,i[ye]=s;t:for(o=e.child;o!==null;){if(o.tag===5||o.tag===6)i.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===e)break t;for(;o.sibling===null;){if(o.return===null||o.return===e)break t;o=o.return}o.sibling.return=o.return,o=o.sibling}e.stateNode=i;t:switch(Ot(i,n,s),n){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&ha(e)}}return dt(e),e.subtreeFlags&=-33554433,Gp(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==s&&ha(e);else{if(typeof s!="string"&&e.stateNode===null)throw Error(Y(166));if(t=Fa.current,Es(e)){if(t=e.stateNode,a=e.memoizedProps,s=null,n=St,n!==null)switch(n.tag){case 27:case 5:s=n.memoizedProps}t[Ft]=e,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||j1(t.nodeValue,a)),t||Aa(e,!0)}else t=Si(t).createTextNode(s),t[Ft]=e,e.stateNode=t}return dt(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(s=Es(e),a!==null){if(t===null){if(!s)throw Error(Y(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Y(557));t[Ft]=e}else Ws(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;dt(e),t=!1}else a=bp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(ue(e),e):(ue(e),null);if((e.flags&128)!==0)throw Error(Y(558))}return dt(e),null;case 13:if(s=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(n=Es(e),s!==null&&s.dehydrated!==null){if(t===null){if(!n)throw Error(Y(318));if(n=e.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Y(317));n[Ft]=e}else Ws(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;dt(e),n=!1}else n=bp(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),n=!0;if(!n)return e.flags&256?(ue(e),e):(ue(e),null)}return ue(e),(e.flags&128)!==0?(e.lanes=a,e):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=e.child,n=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(n=s.alternate.memoizedState.cachePool.pool),i=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(i=s.memoizedState.cachePool.pool),i!==n&&(s.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),ko(e,e.updateQueue),dt(e),null);case 4:return Zn(),t===null&&vy(e.stateNode.containerInfo),e.flags|=67108864,dt(e),null;case 10:return la(e.type),dt(e),null;case 19:if(yy(e),s=e.memoizedState,s===null)return dt(e),null;if(n=(e.flags&128)!==0,i=s.rendering,i===null)if(n)ni(s,!1);else{if(Zt!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(i=Zw(t),i!==null){for(e.flags|=128,ni(s,!1),t=i.updateQueue,e.updateQueue=t,ko(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)n2(a,t),a=a.sibling;return Ri(e,jt.current&1|2),H&&ya(e,s.treeForkCount),e.child}t=t.sibling}s.tail!==null&&ge()>fw&&(e.flags|=128,n=!0,ni(s,!1),e.lanes=4194304)}else{if(!n)if(t=Zw(i),t!==null){if(e.flags|=128,n=!0,t=t.updateQueue,e.updateQueue=t,ko(e,t),ni(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!i.alternate&&!H)return dt(e),null}else 2*ge()-s.renderingStartTime>fw&&a!==536870912&&(e.flags|=128,n=!0,ni(s,!1),e.lanes=4194304);s.isBackwards?(i.sibling=e.child,e.child=i):(t=s.last,t!==null?t.sibling=i:e.child=i,s.last=i)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=ge(),t.sibling=null,i=jt.current,i=n?i&1|2:i&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||H?Ri(e,i):(a=i,lt(Kt,e),lt(jt,a),At===null&&(At=e)),H&&ya(e,s.treeForkCount),t}return dt(e),null;case 22:case 23:return ue(e),hy(),s=e.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(e.flags|=8192):s&&(e.flags|=8192),s?(a&536870912)!==0&&(e.flags&128)===0&&(dt(e),e.subtreeFlags&6&&(e.flags|=8192)):dt(e),a=e.updateQueue,a!==null&&ko(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(s=e.memoizedState.cachePool.pool),s!==a&&(e.flags|=2048),t!==null&&Ut(zs),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),la(qt),dt(e),null;case 25:return null;case 30:return e.flags|=33554432,dt(e),null}throw Error(Y(156,e.tag))}function uZ(t,e){switch(iy(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return la(qt),Zn(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return yw(e),null;case 31:if(e.memoizedState!==null){if(ue(e),e.alternate===null)throw Error(Y(340));Ws()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(ue(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Y(340));Ws()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return yy(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return Zn(),null;case 10:return la(e.type),null;case 22:case 23:return ue(e),hy(),t!==null&&Ut(zs),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return la(qt),null;case 25:return null;default:return null}}function s1(t,e){switch(iy(e),e.tag){case 3:la(qt),Zn();break;case 26:case 27:case 5:yw(e);break;case 4:Zn();break;case 31:e.memoizedState!==null&&ue(e);break;case 13:ue(e);break;case 19:yy(e);break;case 10:la(e.type);break;case 22:case 23:ue(e),hy(),t!==null&&Ut(zs);break;case 24:la(qt)}}function Pi(t,e){try{var a=e.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var n=s.next;a=n;do{if((a.tag&t)===t){s=void 0;var i=a.create,o=a.inst;s=i(),o.destroy=s}a=a.next}while(a!==n)}}catch(c){it(e,e.return,c)}}function $a(t,e,a){try{var s=e.updateQueue,n=s!==null?s.lastEffect:null;if(n!==null){var i=n.next;s=i;do{if((s.tag&t)===t){var o=s.inst,c=o.destroy;if(c!==void 0){o.destroy=void 0,n=e;var p=a,h=c;try{h()}catch(m){it(n,p,m)}}}s=s.next}while(s!==i)}}catch(m){it(e,e.return,m)}}function n1(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{l2(e,a)}catch(s){it(t,t.return,s)}}}function i1(t,e,a){a.props=Vs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){it(t,e,s)}}function He(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var n=t.stateNode,i=ra(t.memoizedProps,n);(n.ref===null||n.ref.name!==i)&&(n.ref=B1(i)),s=n.ref;break;case 7:if(t.stateNode===null){var o=new We(t);he(t.child,!1,sG,o,void 0,void 0),t.stateNode=o}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(c){it(t,e,c)}}function Dt(t,e){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(n){it(t,e,n)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(n){it(t,e,n)}else a.current=null}function Nw(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)$1(t.stateNode,e[a])}function Ll(t){for(var e=t.return;e!==null&&(qy(e)&&$1(t.stateNode,e.stateNode),!My(e));)e=e.return}function Gi(t){for(var e=t.return;e!==null&&(qy(e)&&nG(t.stateNode,e.stateNode),!My(e));)e=e.return}function My(t){return t.tag===5||t.tag===3||t.tag===27}function qy(t){return t&&t.tag===7&&t.stateNode!==null}function bh(t){var e=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(n){it(t,t.return,n)}}function Wp(t,e,a){try{var s=t.stateNode;DZ(s,t.type,a,e),s[ye]=e}catch(n){it(t,t.return,n)}}function o1(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&as(t.type)||t.tag===4}function Xp(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||o1(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&as(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gh(t,e,a,s){var n=t.tag;if(n===5||n===6)n=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(n,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(n),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=Be)),Nw(t,s),$=!0;else if(n!==4&&(n===27&&(Nw(t,s),s=null,as(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(gh(t,e,a,s),t=t.sibling;t!==null;)gh(t,e,a,s),t=t.sibling}function Mw(t,e,a,s){var n=t.tag;if(n===5||n===6)n=t.stateNode,e?a.insertBefore(n,e):a.appendChild(n),Nw(t,s),$=!0;else if(n!==4&&(n===27&&(Nw(t,s),s=null,as(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Mw(t,e,a,s),t=t.sibling;t!==null;)Mw(t,e,a,s),t=t.sibling}function w1(t){var e=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Ot(e,s,a),e[Ft]=t,e[ye]=a}catch(i){it(t,t.return,i)}}var qw=!1,re=null;function Rl(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(qw=!0)}var Ee=null;function Il(){var t=Ee;return Ee=null,t}var we=0;function Sn(t,e,a,s,n){return we=0,c1(t.child,e,a,s,n)}function c1(t,e,a,s,n){for(var i=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(s!==null){var c=Jh(o);s.push(c),c.view&&(i=!0)}else i||Jh(o).view&&(i=!0);qw=!0,H1(o,we===0?e:e+"_"+we,a),we++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||c1(t.child,e,a,s,n)&&(i=!0));t=t.sibling}return i}function ta(t,e){for(;t!==null;)t.tag===5?E1(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||ta(t.child,e)),t=t.sibling}function tw(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(tw(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(Y(544));var a=e.name;e=Ga(e.default,e.share),e!=="none"&&(Sn(t,a,e,null,!1)||ta(t.child,!1))}t=t.sibling}}function xh(t,e){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,n=ra(s,a),i=Ga(s.default,a.paired?s.share:s.enter);i!=="none"?Sn(t,n,i,null,!1)?(tw(t),a.paired||e||Nn(t,s.onEnter)):ta(t.child,!1):tw(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)xh(t,e),t=t.sibling;else tw(t)}function zh(t){if(re!==null&&re.size!==0){var e=re;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var n=e.get(s);if(n!==void 0){var i=Ga(a.default,a.share);if(i!=="none"&&(Sn(t,s,i,null,!1)?(i=t.stateNode,n.paired=i,i.paired=n,Nn(t,a.onShare)):ta(t.child,!1)),e.delete(s),e.size===0)break}}}zh(t)}t=t.sibling}}}function Zh(t){if(t.tag===30){var e=t.memoizedProps,a=ra(e,t.stateNode),s=re!==null?re.get(a):void 0,n=Ga(e.default,s!==void 0?e.share:e.exit);n!=="none"&&(Sn(t,a,n,null,!1)?s!==void 0?(n=t.stateNode,s.paired=n,n.paired=s,re.delete(a),Nn(t,e.onShare)):Nn(t,e.onExit):ta(t.child,!1)),re!==null&&zh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Zh(t),t=t.sibling;else re!==null&&zh(t)}function p1(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=ra(e,t.stateNode);e=Ga(e.default,e.update),t.flags&=-5,e!=="none"&&Sn(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&p1(t);t=t.sibling}}function Gh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,ta(t.child,!1))}Gh(t)}t=t.sibling}}function ew(t){if(t.tag===30)t.stateNode.paired=null,ta(t.child,!1),Gh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ew(t),t=t.sibling;else Gh(t)}function h1(t){for(t=t.child;t!==null;)t.tag===30?ta(t.child,!1):(t.subtreeFlags&33554432)!==0&&h1(t),t=t.sibling}function Vy(t,e,a,s,n,i,o){for(var c=!1;e!==null;){if(e.tag===5){var p=e.stateNode;if(i!==null&&we<i.length){var h=i[we],m=Jh(p);(h.view||m.view)&&(c=!0);var y;if(y=(t.flags&4)===0)if(m.clip)y=!0;else{y=h.rect;var d=m.rect;y=y.y!==d.y||y.x!==d.x||y.height!==d.height||y.width!==d.width}y&&(t.flags|=4),m.abs?m=!h.abs:(h=h.rect,m=m.rect,m=h.height!==m.height||h.width!==m.width),m&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&H1(p,we===0?a:a+"_"+we,n),c&&(t.flags&4)!==0||(Ee===null&&(Ee=[]),Ee.push(p,we===0?s:s+"_"+we,e.memoizedProps)),we++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&o?t.flags|=e.flags&32:Vy(t,e.child,a,s,n,i,o)&&(c=!0));e=e.sibling}return c}function y1(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,n=ra(a,s),i=Ga(a.default,a.update);if(e){s=s.clones;var o=s===null?null:s.map(KZ)}else o=t.memoizedState,t.memoizedState=null;s=t;var c=t.child;we=0,n=Vy(s,c,n,n,i,o,!1),(t.flags&4)!==0&&n&&(e||Nn(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&y1(t,e);t=t.sibling}}var It=!1,at=!1,je=!1,Yp=!1,vl=typeof WeakSet=="function"?WeakSet:Set,vt=null,Oe=!1,di=!1,Vw=!1,Wh=!1;function rZ(t,e,a){if(t=t.containerInfo,vh=Ln,t=P0(t),ey(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var n=s.getSelection&&s.getSelection();if(n&&n.rangeCount!==0){s=n.anchorNode;var i=n.anchorOffset,o=n.focusNode;n=n.focusOffset;try{s.nodeType,o.nodeType}catch{s=null;break t}var c=0,p=-1,h=-1,m=0,y=0,d=t,r=null;e:for(;;){for(var x;d!==s||i!==0&&d.nodeType!==3||(p=c+i),d!==o||n!==0&&d.nodeType!==3||(h=c+n),d.nodeType===3&&(c+=d.nodeValue.length),(x=d.firstChild)!==null;)r=d,d=x;for(;;){if(d===t)break e;if(r===s&&++m===i&&(p=c),r===o&&++y===n&&(h=c),(x=d.nextSibling)!==null)break;d=r,r=d.parentNode}d=x}s=p===-1||h===-1?null:{start:p,end:h}}else s=null}s=s||{start:0,end:0}}else s=null;for(kh={focusedElem:t,selectionRange:s},Ln=!1,a=(a&335544064)===a,vt=e,e=a?9270:1024;vt!==null;){if(t=vt,a&&(s=t.deletions,s!==null))for(i=0;i<s.length;i++)a&&Zh(s[i]);if(t.alternate===null&&(t.flags&2)!==0)a&&Rl(t),So(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&Zh(s),So(a);continue}else if(s!==null&&s.memoizedState!==null){a&&Rl(t),So(a);continue}}s=t.child,(t.subtreeFlags&e)!==0&&s!==null?(s.return=t,vt=s):(a&&p1(t),So(a))}}re=null}function So(t){for(;vt!==null;){var e=vt,a=t,s=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((n&1024)!==0&&s!==null){a=void 0,n=s.memoizedProps,s=s.memoizedState;var i=e.stateNode;try{var o=Vs(e.type,n);a=i.getSnapshotBeforeUpdate(o,s),i.__reactInternalSnapshotBeforeUpdate=a}catch(c){it(e,e.return,c)}}break;case 3:if((n&1024)!==0){if(s=e.stateNode.containerInfo,a=s.nodeType,a===9)Dh(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":Dh(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=ra(s.memoizedProps,s.stateNode),n=e.memoizedProps,n=Ga(n.default,n.update),n!=="none"&&Sn(s,a,n,s.memoizedState=[],!0));break;default:if((n&1024)!==0)throw Error(Y(163))}if(s=e.sibling,s!==null){s.return=e.return,vt=s;break}vt=e.return}}function d1(t,e,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:Ke(t,a),s&4&&Pi(5,a);break;case 1:if(Ke(t,a),s&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(o){it(a,a.return,o)}else{var n=Vs(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(n,e,t.__reactInternalSnapshotBeforeUpdate)}catch(o){it(a,a.return,o)}}s&64&&n1(a),s&512&&He(a,a.return);break;case 3:if(Ke(t,a),s&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{l2(t,e)}catch(o){it(a,a.return,o)}}break;case 27:e===null&&s&4&&w1(a);case 26:case 5:Ke(t,a),e===null&&s&4&&bh(a),s&512&&He(a,a.return);break;case 12:Ke(t,a);break;case 31:Ke(t,a),s&4&&r1(t,a);break;case 13:Ke(t,a),s&4&&b1(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=qZ.bind(null,a),wG(t,a))));break;case 22:if(s=a.memoizedState!==null||It,!s){var i=e!==null&&e.memoizedState!==null||at;e=It,n=at,It=s,(at=i)&&!n?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),ve(t,a,s)):Ke(t,a),It=e,at=n}break;case 30:Ke(t,a),s&512&&He(a,a.return);break;case 7:s&512&&He(a,a.return);default:Ke(t,a)}}function Xh(t,e){for(t=t.child;t!==null;)m1(t,e),t=t.sibling}function m1(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var n=t.stateNode,i=t.memoizedProps.style,o=i!=null&&i.hasOwnProperty("display")?i.display:null;n.style.display=o==null||typeof o=="boolean"?"":(""+o).trim()}}catch(p){it(t,t.return,p)}Yh(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,$=!0}catch(p){it(t,t.return,p)}break;case 18:try{var c=t.stateNode;e?Al(c,!0):Al(t.stateNode,!1)}catch(p){it(t,t.return,p)}break;case 22:case 23:t.memoizedState===null&&Xh(t,e);break;default:Xh(t,e)}}function Yh(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=e;switch(a.tag){case 4:m1(a,s);break t;case 22:a.memoizedState===null&&Yh(a,s);break t;default:Yh(a,s)}}t=t.sibling}}function l1(t){var e=t.alternate;e!==null&&(t.alternate=null,l1(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&Dw(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var gt=null,ie=!1;function Ie(t,e,a){for(a=a.child;a!==null;)u1(t,e,a),a=a.sibling}function u1(t,e,a){if(xe&&typeof xe.onCommitFiberUnmount=="function")try{xe.onCommitFiberUnmount(ji,a)}catch{}switch(a.tag){case 26:at||Dt(a,e),Ie(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!at&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:at||Dt(a,e),Gi(a);var s=gt,n=ie;as(a.type)&&(gt=a.stateNode,ie=!1),Ie(t,e,a),au(a.stateNode,a.type,a.memoizedProps),gt=s,ie=n;break;case 5:at||Dt(a,e),Gi(a);case 6:if(a.tag===6&&Gi(a),s=gt,n=ie,gt=null,Ie(t,e,a),gt=s,ie=n,gt!==null)if(ie)try{(gt.nodeType===9?gt.body:gt.nodeName==="HTML"?gt.ownerDocument.body:gt).removeChild(a.stateNode),$=!0}catch(i){it(a,e,i)}else try{gt.removeChild(a.stateNode),$=!0}catch(i){it(a,e,i)}break;case 18:gt!==null&&(ie?(t=gt,Pl(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Rn(t)):Pl(gt,a.stateNode));break;case 4:s=gt,n=ie,gt=a.stateNode.containerInfo,ie=!0,Ie(t,e,a),gt=s,ie=n;break;case 0:case 11:case 14:case 15:$a(2,a,e),at||$a(4,a,e),Ie(t,e,a);break;case 1:at||(Dt(a,e),s=a.stateNode,typeof s.componentWillUnmount=="function"&&i1(a,e,s)),Ie(t,e,a);break;case 21:Ie(t,e,a);break;case 22:at=(s=at)||a.memoizedState!==null,Ie(t,e,a),at=s;break;case 30:Dt(a,e),Ie(t,e,a);break;case 7:at||Dt(a,e),Ie(t,e,a);break;default:Ie(t,e,a)}}function r1(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Rn(t)}catch(a){it(e,e.return,a)}}}function b1(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Rn(t)}catch(a){it(e,e.return,a)}}function bZ(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new vl),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new vl),e;default:throw Error(Y(435,t.tag))}}function Jo(t,e){var a=bZ(t);e.forEach(function(s){if(!a.has(s)){a.add(s);var n=VZ.bind(null,t,s);s.then(n,n)}})}function $t(t,e,a){var s=e.deletions;if(s!==null)for(var n=0;n<s.length;n++){var i=s[n],o=t,c=e,p=c;t:for(;p!==null;){switch(p.tag){case 27:if(as(p.type)){gt=p.stateNode,ie=!1;break t}break;case 5:gt=p.stateNode,ie=!1;break t;case 3:case 4:gt=p.stateNode.containerInfo,ie=!0;break t}p=p.return}if(gt===null)throw Error(Y(160));u1(o,c,i),gt=null,ie=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)g1(e,t,a),e=e.sibling}var ke=null;function g1(t,e,a){var s=t.alternate,n=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(n&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var i=0;i<s.length;i++){var o=s[i];o.ref.impl=o.nextImpl}$t(e,t,a),te(t),n&4&&($a(3,t,t.return),Pi(3,t),$a(5,t,t.return));break;case 1:$t(e,t,a),te(t),n&512&&(at||s===null||Dt(s,s.return)),n&64&&It&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(i=ke,$t(e,t,a),te(t),n&512&&(at||s===null||Dt(s,s.return)),n&4)if(n=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(It)t.stateNode=K1(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,a=t.memoizedProps,n=i.ownerDocument||i;e:switch(e){case"title":s=n.getElementsByTagName("title")[0],(!s||s[Hi]||s[Ft]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=n.createElement(e),n.head.insertBefore(s,n.querySelector("head > title"))),Ot(s,e,a),s[Ft]=t,kt(s),e=s;break t;case"link":if(i=i0("link","href",n).get(e+(a.href||""))){for(o=0;o<i.length;o++)if(s=i[o],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){i.splice(o,1);break e}}s=n.createElement(e),Ot(s,e,a),n.head.appendChild(s);break;case"meta":if(i=i0("meta","content",n).get(e+(a.content||""))){for(o=0;o<i.length;o++)if(s=i[o],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){i.splice(o,1);break e}}s=n.createElement(e),Ot(s,e,a),n.head.appendChild(s);break;default:throw Error(Y(468,e))}s[Ft]=t,kt(s),e=s}t.stateNode=e}else It||Uh(i,t.type,t.stateNode);else t.stateNode=n0(i,a,t.memoizedProps);else n!==a?(n===null?(e=s.stateNode,e===null||at||e.parentNode.removeChild(e)):n.count--,a===null?It||Uh(i,t.type,t.stateNode):n0(i,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Wp(t,t.memoizedProps,s.memoizedProps);break;case 27:$t(e,t,a),te(t),n&512&&(at||s===null||Dt(s,s.return)),s!==null&&n&4&&Wp(t,t.memoizedProps,s.memoizedProps);break;case 5:if(i=je,je=!1,$t(e,t,a),je=i,te(t),n&512&&(at||s===null||Dt(s,s.return)),t.flags&32){e=t.stateNode;try{Wn(e,""),$=!0}catch(m){it(t,t.return,m)}}n&4&&t.stateNode!=null&&(e=t.memoizedProps,Wp(t,e,s!==null?s.memoizedProps:e)),n&1024&&(Yp=!0);break;case 6:if($t(e,t,a),te(t),n&4){if(t.stateNode===null)throw Error(Y(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,$=!0}catch(m){it(t,t.return,m)}}break;case 3:if($=!1,iw=null,i=ke,ke=Ji(e.containerInfo),$t(e,t,a),ke=i,te(t),n&4&&s!==null&&s.memoizedState.isDehydrated)try{Rn(e.containerInfo)}catch(m){it(t,t.return,m)}Yp&&(Yp=!1,x1(t)),$=!1;break;case 4:n=je,je=It,s=Cm(),i=ke,ke=Ji(t.stateNode.containerInfo),$t(e,t,a),te(t),ke=i,$&&di&&(Vw=!0),$=s,je=n;break;case 12:$t(e,t,a),te(t);break;case 31:$t(e,t,a),te(t),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jo(t,e)));break;case 13:$t(e,t,a),te(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(_w=ge()),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jo(t,e)));break;case 22:i=t.memoizedState!==null,o=s!==null&&s.memoizedState!==null;var c=It,p=at,h=je;It=c||i,je=h||i,at=p||o,$t(e,t,a),at=p,je=h,It=c,te(t),n&8192&&(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,!i||s===null||o||It||at||(e=o||at,a=It,s=at,It=i||It,at=e,Ta(t,2),It=a,at=s),!i&&je||Xh(t,i)),n&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,Jo(t,a))));break;case 19:$t(e,t,a),te(t),n&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jo(t,e)));break;case 30:n&512&&(at||s===null||Dt(s,s.return)),n=Cm(),i=di,o=(a&335544064)===a,c=t.memoizedProps,di=o&&Ga(c.default,c.update)!=="none",$t(e,t,a),te(t),o&&s!==null&&$&&(t.flags|=4),di=i,$=n;break;case 21:break;case 7:n&512&&(at||s===null||Dt(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:$t(e,t,a),te(t)}}function te(t){var e=t.flags;if(e&2){try{for(var a,s=t.return;s!==null;){if(o1(s)){a=s;break}s=s.return}s=null;for(var n=t.return;n!==null;){if(qy(n)){var i=n.stateNode;s===null?s=[i]:s.push(i)}if(My(n))break;n=n.return}var o=s;if(a==null)throw Error(Y(160));switch(a.tag){case 27:var c=a.stateNode,p=Xp(t);Mw(t,p,c,o);break;case 5:var h=a.stateNode;a.flags&32&&(Wn(h,""),a.flags&=-33);var m=Xp(t);Mw(t,m,h,o);break;case 3:case 4:var y=a.stateNode.containerInfo,d=Xp(t);gh(t,d,y,o);break;default:throw Error(Y(161))}}catch(r){it(t,t.return,r)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function x1(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;x1(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ln=!0,e.reset(),Ln=!1),t=t.sibling}}function Qs(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)z1(e,t),e=e.sibling;else y1(e,!1)}function z1(t,e){var a=t.alternate;if(a===null)xh(t,!1);else switch(t.tag){case 3:if(Wh=Oe=!1,Il(),Qs(e,t),!Oe&&!Vw){if(t=Ee,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var n=t[s+1];E1(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+n+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Wh=!0}Ee=null;break;case 5:Qs(e,t);break;case 4:s=Oe,Oe=!1,Qs(e,t),Oe&&(Vw=!0),Oe=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?xh(t,!1):Qs(e,t));break;case 30:s=Oe,n=Il(),Oe=!1,Qs(e,t),Oe&&(t.flags|=4);var i=t.memoizedProps,o=t.stateNode;e=ra(i,o),o=ra(a.memoizedProps,o);var c=Ga(i.default,i.update);c==="none"?e=!1:(i=a.memoizedState,a.memoizedState=null,a=t.child,we=0,e=Vy(t,a,e,o,c,i,!0),we!==(i===null?0:i.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Nn(t,t.memoizedProps.onUpdate),Ee=n):n!==null&&(n.push.apply(n,Ee),Ee=n),Oe=(t.flags&32)!==0?!0:s;break;default:Qs(e,t)}}function Ke(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)d1(t,e.alternate,e),e=e.sibling}function Ta(t,e){for(t=t.child;t!==null;){var a=t,s=e;switch(a.tag){case 0:case 11:case 14:case 15:$a(4,a,a.return),Ta(a,s);break;case 1:Dt(a,a.return);var n=a.stateNode;typeof n.componentWillUnmount=="function"&&i1(a,a.return,n),Ta(a,s);break;case 27:(s&2)!==0&&au(a.stateNode,a.type,a.memoizedProps);case 5:Dt(a,a.return),a.tag!==5&&a.tag!==27||Gi(a),Ta(a,s);break;case 6:Gi(a);break;case 26:Dt(a,a.return),n=a.stateNode,a.memoizedState!==null||n===null||at||n.parentNode.removeChild(n),Ta(a,s);break;case 22:a.memoizedState===null&&Ta(a,s);break;case 30:Dt(a,a.return),Ta(a,s);break;case 7:Dt(a,a.return);default:Ta(a,s)}t=t.sibling}}function ve(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var s=e.alternate,n=t,i=e,o=i.flags,c=(a&1)!==0;switch(i.tag){case 0:case 11:case 15:ve(n,i,a),Pi(4,i);break;case 1:if(ve(n,i,a),s=i,n=s.stateNode,typeof n.componentDidMount=="function")try{n.componentDidMount()}catch(m){it(s,s.return,m)}if(s=i,n=s.updateQueue,n!==null){var p=s.stateNode;try{var h=n.shared.hiddenCallbacks;if(h!==null)for(n.shared.hiddenCallbacks=null,n=0;n<h.length;n++)m2(h[n],p)}catch(m){it(s,s.return,m)}}c&&o&64&&n1(i),He(i,i.return);break;case 27:(a&2)!==0&&w1(i);case 5:i.tag!==5&&i.tag!==27||Ll(i),ve(n,i,a),c&&s===null&&o&4&&bh(i),He(i,i.return);break;case 6:Ll(i);break;case 26:p=i.stateNode,i.memoizedState!==null||p===null||It||Uh(Ji(p.ownerDocument),i.type,p),ve(n,i,a),c&&s===null&&o&4&&bh(i),He(i,i.return);break;case 12:ve(n,i,a);break;case 31:ve(n,i,a),c&&o&4&&r1(n,i);break;case 13:ve(n,i,a),c&&o&4&&b1(n,i);break;case 22:i.memoizedState===null&&ve(n,i,a),He(i,i.return);break;case 30:ve(n,i,a),He(i,i.return);break;case 7:He(i,i.return);default:ve(n,i,a)}e=e.sibling}}function Ty(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Qi(a))}function fy(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Qi(t))}function Ye(t,e,a,s){var n=(a&335544064)===a;if(e.subtreeFlags&(n?10262:10256))for(e=e.child;e!==null;)Z1(t,e,a,s),e=e.sibling;else n&&h1(e)}function Z1(t,e,a,s){var n=(a&335544064)===a;n&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&ew(e);var i=e.flags;switch(e.tag){case 0:case 11:case 15:Ye(t,e,a,s),i&2048&&Pi(9,e);break;case 1:Ye(t,e,a,s);break;case 3:Ye(t,e,a,s),n&&Wh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),i&2048&&(i=null,e.alternate!==null&&(i=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==i&&(e.refCount++,i!=null&&Qi(i)));break;case 12:if(i&2048){Ye(t,e,a,s),i=e.stateNode;try{var o=e.memoizedProps,c=o.id,p=o.onPostCommit;typeof p=="function"&&p(c,e.alternate===null?"mount":"update",i.passiveEffectDuration,-0)}catch(h){it(e,e.return,h)}}else Ye(t,e,a,s);break;case 31:Ye(t,e,a,s);break;case 13:Ye(t,e,a,s);break;case 23:break;case 22:o=e.stateNode,c=e.alternate,e.memoizedState!==null?(n&&c!==null&&c.memoizedState===null&&ew(c),o._visibility&2?Ye(t,e,a,s):Wi(t,e)):(n&&c!==null&&c.memoizedState!==null&&ew(e),o._visibility&2?Ye(t,e,a,s):(o._visibility|=2,Ps(t,e,a,s,(e.subtreeFlags&10256)!==0||!1))),i&2048&&Ty(c,e);break;case 24:Ye(t,e,a,s),i&2048&&fy(e.alternate,e);break;case 30:n&&(i=e.alternate,i!==null&&(ta(i.child,!0),ta(e.child,!0))),Ye(t,e,a,s);break;default:Ye(t,e,a,s)}}function Ps(t,e,a,s,n){for(n=n&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var i=t,o=e,c=a,p=s,h=o.flags;switch(o.tag){case 0:case 11:case 15:Ps(i,o,c,p,n),Pi(8,o);break;case 23:break;case 22:var m=o.stateNode;o.memoizedState!==null?m._visibility&2?Ps(i,o,c,p,n):Wi(i,o):(m._visibility|=2,Ps(i,o,c,p,n)),n&&h&2048&&Ty(o.alternate,o);break;case 24:Ps(i,o,c,p,n),n&&h&2048&&fy(o.alternate,o);break;default:Ps(i,o,c,p,n)}e=e.sibling}}function Wi(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,s=e,n=s.flags;switch(s.tag){case 22:Wi(a,s),n&2048&&Ty(s.alternate,s);break;case 24:Wi(a,s),n&2048&&fy(s.alternate,s);break;default:Wi(a,s)}e=e.sibling}}var us=8192;function ds(t,e,a){if(t.subtreeFlags&us)for(t=t.child;t!==null;)G1(t,e,a),t=t.sibling}function G1(t,e,a){switch(t.tag){case 26:ds(t,e,a),t.flags&us&&(t.memoizedState!==null?ZG(a,ke,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&w0(a,t)));break;case 5:ds(t,e,a),t.flags&us&&(t=t.stateNode,(e&335544128)===e&&w0(a,t));break;case 3:case 4:var s=ke;ke=Ji(t.stateNode.containerInfo),ds(t,e,a),ke=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=us,us=16777216,ds(t,e,a),us=s):ds(t,e,a));break;case 30:if((t.flags&us)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var n=t.stateNode;n.paired=null,re===null&&(re=new Map),re.set(s,n)}ds(t,e,a);break;default:ds(t,e,a)}}function W1(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function ii(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var s=e[a];vt=s,Y1(s,t)}W1(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)X1(t),t=t.sibling}function X1(t){switch(t.tag){case 0:case 11:case 15:ii(t),t.flags&2048&&$a(9,t,t.return);break;case 3:ii(t);break;case 12:ii(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,aw(t)):ii(t);break;default:ii(t)}}function aw(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var s=e[a];vt=s,Y1(s,t)}W1(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:$a(8,e,e.return),aw(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,aw(e));break;default:aw(e)}t=t.sibling}}function Y1(t,e){for(;vt!==null;){var a=vt;switch(a.tag){case 0:case 11:case 15:$a(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Qi(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,vt=s;else t:for(a=t;vt!==null;){s=vt;var n=s.sibling,i=s.return;if(l1(s),s===a){vt=null;break t}if(n!==null){n.return=i,vt=n;break t}vt=i}}}var gZ={getCacheForType:function(t){var e=Ct(qt),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Ct(qt).controller.signal}},xZ=typeof WeakMap=="function"?WeakMap:Map,tt=0,pt=null,B=null,P=0,st=0,me=null,Sa=!1,Jn=!1,Ly=!1,za=0,Zt=0,ts=0,Gs=0,Tw=0,be=0,Yn=0,Xi=null,oe=null,Nh=!1,_w=0,N1=0,fw=1/0,Lw=null,Ha=null,xt=0,Je=null,Ts=null,$e=0,Mh=0,qh=null,M1=null,gn=null,xn=null,zn=null,Yi=0,sw=null;function Ze(){return(tt&2)!==0&&P!==0?P&-P:D.T!==null?Iy():f0()}function q1(){if(be===0)if((P&536870912)===0||H){var t=Yo;Yo<<=1,(Yo&3932160)===0&&(Yo=262144),be=t}else be=536870912;return t=Kt.current,t!==null&&(t.flags|=32),be}function Nn(t,e){if(e!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=B1(ra(t.memoizedProps,a))),xn===null&&(xn=[]),xn.push(e.bind(null,s))}}function pe(t,e,a){(t===pt&&(st===2||st===9)||t.cancelPendingCommit!==null)&&(Mn(t,0),Ja(t,P,be,!1)),Ki(t,a),((tt&2)===0||t!==pt)&&(t===pt&&((tt&2)===0&&(Gs|=a),Zt===4&&Ja(t,P,be,!1)),aa(t))}function V1(t,e,a){if((tt&6)!==0)throw Error(Y(327));var s=!a&&(e&127)===0&&(e&t.expiredLanes)===0||Oi(t,e),n=s?GZ(t,e):Np(t,e,!0),i=s;do{if(n===0){Jn&&!s&&Ja(t,e,0,!1);break}else{if(a=t.current.alternate,i&&!zZ(a)){n=Np(t,e,!1),i=!1;continue}if(n===2){if(i=e,t.errorRecoveryDisabledLanes&i)var o=0;else o=t.pendingLanes&-536870913,o=o!==0?o:o&536870912?536870912:0;if(o!==0){e=o;t:{var c=t;n=Xi;var p=c.current.memoizedState.isDehydrated;if(p&&(Mn(c,o).flags|=256),o=Np(c,o,!1),o!==2&&o!==6){if(Ly&&!p){c.errorRecoveryDisabledLanes|=i,Gs|=i,n=4;break t}i=oe,oe=n,i!==null&&(oe===null?oe=i:oe.push.apply(oe,i))}n=o}if(i=!1,n!==2)continue}}if(n===1){Mn(t,0),Ja(t,e,0,!0);break}t:{switch(s=t,i=n,i){case 0:case 1:throw Error(Y(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ja(s,e,be,!Sa);break t;case 2:oe=null;break;case 3:case 5:break;default:throw Error(Y(329))}if((e&62914560)===e&&(n=_w+300-ge(),10<n)){if(Ja(s,e,be,!Sa),Jw(s,0,!0)!==0)break t;$e=e,s.timeoutHandle=ky(kl.bind(null,s,a,oe,Lw,Nh,e,be,Gs,Yn,Sa,i,"Throttled",-0,0),n);break t}kl(s,a,oe,Lw,Nh,e,be,Gs,Yn,Sa,i,null,-0,0)}}break}while(!0);aa(t)}function kl(t,e,a,s,n,i,o,c,p,h,m,y,d,r){t.timeoutHandle=-1;var x=e.subtreeFlags,g=(i&335544064)===i;if(y=null,(g||x&8192||(x&16785408)===16785408)&&(y={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Be},re=null,G1(e,i,y),g&&(x=y,g=t.containerInfo,g=(g.nodeType===9?g:g.ownerDocument).__reactViewTransition,g!=null&&(x.count++,x.waitingForViewTransition=!0,x=Di.bind(x),g.finished.then(x,x))),x=(i&62914560)===i?_w-ge():(i&4194048)===i?N1-ge():0,x=GG(y,x),x!==null)){$e=i,t.cancelPendingCommit=x(Jl.bind(null,t,e,i,a,s,n,o,c,p,h,m,y,null,d,r)),Ja(t,i,o,!h);return}Jl(t,e,i,a,s,n,o,c,p,h,m,y)}function zZ(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var n=a[s],i=n.getSnapshot;n=n.value;try{if(!Ge(i(),n))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ja(t,e,a,s){e=N0(t,e),e&=~Tw,e&=~Gs,t.suspendedLanes|=e,t.pingedLanes&=~e,s&&(t.warmLanes|=e),s=t.expirationTimes;for(var n=e;0<n;){var i=31-ze(n),o=1<<i;s[i]=-1,n&=~o}a!==0&&q0(t,a,e)}function $w(){return(tt&6)===0?(Ai(0,!1),!1):!0}function Ry(){if(B!==null){if(st===0)var t=B.return;else t=B,da=vs=null,ry(t),un=null,Li=0,t=B;for(;t!==null;)s1(t.alternate,t),t=t.return;B=null}}function Mn(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,UZ(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),$e=0,Ry(),pt=t,B=a=ma(t.current,null),P=e,st=0,me=null,Sa=!1,Jn=Oi(t,e),Ly=!1,Yn=be=Tw=Gs=ts=Zt=0,oe=Xi=null,Nh=!1,za=N0(t,e),jw(),a}function T1(t,e){j=null,D.H=Xw,e===kn||e===Hw?(e=pl(),st=3):e===cy?(e=pl(),st=4):st=e===Xy?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,me=e,B===null&&(Zt=1,Yw(t,Te(e,t.current)))}function f1(){var t=Kt.current;return t===null?!0:(P&4194048)===P?At===null:(P&62914560)===P||(P&536870912)!==0?t===At:!1}function L1(){var t=D.H;return D.H=Xw,t===null?Xw:t}function R1(){var t=D.A;return D.A=gZ,t}function Rw(){Zt=4,Sa||(P&4194048)!==P&&Kt.current!==null||(Jn=!0),(ts&134217727)===0&&(Gs&134217727)===0||pt===null||Ja(pt,P,be,!1)}function Np(t,e,a){var s=tt;tt|=2;var n=L1(),i=R1();(pt!==t||P!==e)&&(Lw=null,Mn(t,e)),e=!1;var o=Zt;t:do try{if(st!==0&&B!==null){var c=B,p=me;switch(st){case 8:Ry(),o=6;break t;case 3:case 2:case 9:case 6:Kt.current===null&&(e=!0);var h=st;if(st=0,me=null,hn(t,c,p,h),a&&Jn){o=0;break t}break;default:h=st,st=0,me=null,hn(t,c,p,h)}}ZZ(),o=Zt;break}catch(m){T1(t,m)}while(!0);return e&&t.shellSuspendCounter++,da=vs=null,tt=s,D.H=n,D.A=i,B===null&&(pt=null,P=0,jw()),o}function ZZ(){for(;B!==null;)I1(B)}function GZ(t,e){var a=tt;tt|=2;var s=L1(),n=R1();pt!==t||P!==e?(Lw=null,fw=ge()+500,Mn(t,e)):Jn=Oi(t,e);t:do try{if(st!==0&&B!==null){e=B;var i=me;e:switch(st){case 1:st=0,me=null,hn(t,e,i,1);break;case 2:case 9:if(cl(i)){st=0,me=null,Sl(e);break}e=function(){st!==2&&st!==9||pt!==t||(st=7),aa(t)},i.then(e,e);break t;case 3:st=7;break t;case 4:st=5;break t;case 7:cl(i)?(st=0,me=null,Sl(e)):(st=0,me=null,hn(t,e,i,7));break;case 5:var o=null;switch(B.tag){case 26:o=B.memoizedState;case 5:case 27:var c=B;if(o?iu(o):c.stateNode.complete){st=0,me=null;var p=c.sibling;if(p!==null)B=p;else{var h=c.return;h!==null?(B=h,tc(h)):B=null}break e}}st=0,me=null,hn(t,e,i,5);break;case 6:st=0,me=null,hn(t,e,i,6);break;case 8:Ry(),Zt=6;break t;default:throw Error(Y(462))}}WZ();break}catch(m){T1(t,m)}while(!0);return da=vs=null,D.H=s,D.A=n,tt=a,B!==null?0:(pt=null,P=0,jw(),Zt)}function WZ(){for(;B!==null&&!Fx();)I1(B)}function I1(t){var e=a1(t.alternate,t,za);t.memoizedProps=t.pendingProps,e===null?tc(t):B=e}function Sl(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=Yl(a,e,e.pendingProps,e.type,void 0,P);break;case 11:e=Yl(a,e,e.pendingProps,e.type.render,e.ref,P);break;case 5:ry(e);var s=e;s===St&&(H?(bw(s),s.tag===5&&s.stateNode!=null&&(mt=s.stateNode)):(bw(s),H=!0));default:s1(a,e),e=B=n2(e,za),e=a1(a,e,za)}t.memoizedProps=t.pendingProps,e===null?tc(t):B=e}function hn(t,e,a,s){da=vs=null,ry(e),un=null,Li=0;var n=e.return;try{if(hZ(t,n,e,a,P)){Zt=1,Yw(t,Te(a,t.current)),B=null;return}}catch(i){if(n!==null)throw B=n,i;Zt=1,Yw(t,Te(a,t.current)),B=null;return}e.flags&32768?(H||s===1?t=!0:Jn||(P&536870912)!==0?t=!1:(Sa=t=!0,(s===2||s===9||s===3||s===6)&&(s=Kt.current,s!==null&&s.tag===13&&(s.flags|=16384))),v1(e,t)):tc(e)}function tc(t){var e=t;do{if((e.flags&32768)!==0){v1(e,Sa);return}t=e.return;var a=lZ(e.alternate,e,za);if(a!==null){B=a;return}if(e=e.sibling,e!==null){B=e;return}B=e=t}while(e!==null);Zt===0&&(Zt=5)}function v1(t,e){do{var a=uZ(t.alternate,t);if(a!==null){a.flags&=32767,B=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){B=t;return}B=t=a}while(t!==null);Zt=6,B=null}function Jl(t,e,a,s,n,i,o,c,p,h,m,y){t.cancelPendingCommit=null;do ec();while(xt!==0);if((tt&6)!==0)throw Error(Y(327));if(e!==null){if(e===t.current)throw Error(Y(177));t===pt&&(B=pt=null,P=0),Ts=e,Je=t,$e=a,qh=n,M1=s,XZ(t,e,a,o,c,p,y)}}function XZ(t,e,a,s,n,i,o){var c=e.lanes|e.childLanes;if(Mh=c,c|=ay,Px(t,a,c,s,n,i),xn=null,(a&335544064)===a?(zn=_z(t),s=10262):(zn=null,s=10256),(e.subtreeFlags&s)!==0||(e.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,TZ(dw,function(){return Lh(),null})):(t.callbackNode=null,t.callbackPriority=0),qw=!1,s=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||s){s=D.T,D.T=null,n=et.p,et.p=2,i=tt,tt|=4;try{rZ(t,e,a)}finally{tt=i,et.p=n,D.T=s}}xt=1,qw?gn=QZ(o,t.containerInfo,zn,Vh,Th,NZ,fh,Lh,YZ,null,null):(Vh(),Th(),fh())}function YZ(t){if(xt!==0){var e=Je.onRecoverableError;e(t,{componentStack:null})}}function NZ(){xt===3&&(xt=0,z1(Ts,Je),xt=4)}function Vh(){if(xt===1){xt=0;var t=Je,e=Ts,a=$e,s=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||s){s=D.T,D.T=null;var n=et.p;et.p=2;var i=tt;tt|=4;try{di=Vw=!1,g1(e,t,a),a=kh;var o=P0(t.containerInfo),c=a.focusedElem,p=a.selectionRange;if(o!==c&&c&&c.ownerDocument&&B0(c.ownerDocument.documentElement,c)){if(p!==null&&ey(c)){var h=p.start,m=p.end;if(m===void 0&&(m=h),"selectionStart"in c)c.selectionStart=h,c.selectionEnd=Math.min(m,c.value.length);else{var y=c.ownerDocument||document,d=y&&y.defaultView||window;if(d.getSelection){var r=d.getSelection(),x=c.textContent.length,g=Math.min(p.start,x),z=p.end===void 0?g:Math.min(p.end,x);!r.extend&&g>z&&(o=z,z=g,g=o);var u=tl(c,g),l=tl(c,z);if(u&&l&&(r.rangeCount!==1||r.anchorNode!==u.node||r.anchorOffset!==u.offset||r.focusNode!==l.node||r.focusOffset!==l.offset)){var b=y.createRange();b.setStart(u.node,u.offset),r.removeAllRanges(),g>z?(r.addRange(b),r.extend(l.node,l.offset)):(b.setEnd(l.node,l.offset),r.addRange(b))}}}}for(y=[],r=c;r=r.parentNode;)r.nodeType===1&&y.push({element:r,left:r.scrollLeft,top:r.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<y.length;c++){var Z=y[c];Z.element.scrollLeft=Z.left,Z.element.scrollTop=Z.top}}Ln=!!vh,kh=vh=null}finally{tt=i,et.p=n,D.T=s}}t.current=e,xt=2}}function Th(){if(xt===2){xt=0;var t=Je,e=Ts,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=D.T,D.T=null;var s=et.p;et.p=2;var n=tt;tt|=4;try{d1(t,e.alternate,e)}finally{tt=n,et.p=s,D.T=a}}xt=3}}function fh(){if(xt===4||xt===3){xt=0;var t=gn;gn=null,Cx();var e=Je,a=Ts,s=$e,n=M1,i=(s&335544064)===s?10262:10256;if((a.subtreeFlags&i)!==0||(a.flags&i)!==0?xt=5:(xt=0,Ts=Je=null,k1(e,e.pendingLanes)),i=e.pendingLanes,i===0&&(Ha=null),Bh(s),a=a.stateNode,xe&&typeof xe.onCommitFiberRoot=="function")try{xe.onCommitFiberRoot(ji,a,void 0,(a.current.flags&128)===128)}catch{}if(n!==null){a=D.T,i=et.p,et.p=2,D.T=null;try{for(var o=e.onRecoverableError,c=0;c<n.length;c++){var p=n[c];o(p.value,{componentStack:p.stack})}}finally{D.T=a,et.p=i}}if(n=xn,o=zn,zn=null,n!==null&&(xn=null,o===null&&(o=[]),t!==null))for(p=0;p<n.length;p++)a=(0,n[p])(o),a!==void 0&&t.finished.finally(a);($e&3)!==0&&ec(),aa(e),i=e.pendingLanes,(s&261930)!==0&&(i&42)!==0?e===sw?Yi++:(Yi=0,sw=e):(Yi=0,sw=null),Ai(0,!1)}}function k1(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Qi(e)))}function ec(){return gn!==null&&(gn.skipTransition(),gn=null),Vh(),Th(),fh(),Lh()}function Lh(){if(xt!==5)return!1;var t=Je,e=Mh;Mh=0;var a=Bh($e),s=D.T,n=et.p;try{et.p=32>a?32:a,D.T=null,a=qh,qh=null;var i=Je,o=$e;if(xt=0,Ts=Je=null,$e=0,(tt&6)!==0)throw Error(Y(331));var c=tt;if(tt|=4,X1(i.current),Z1(i,i.current,o,a),tt=c,Ai(0,!1),xe&&typeof xe.onPostCommitFiberRoot=="function")try{xe.onPostCommitFiberRoot(ji,i)}catch{}return!0}finally{et.p=n,D.T=s,k1(t,e)}}function Dl(t,e,a){e=Te(a,e),e=yh(t.stateNode,e,2),t=ja(t,e,2),t!==null&&(Ki(t,2),aa(t))}function it(t,e,a){if(t.tag===3)Dl(t,t,a);else for(;e!==null;){if(e.tag===3){Dl(e,t,a);break}else if(e.tag===1){var s=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(Ha===null||!Ha.has(s))){t=Te(a,t),a=A2(2),s=ja(e,a,2),s!==null&&(_2(a,s,e,t),Ki(s,2),aa(s));break}}e=e.return}}function Mp(t,e,a){var s=t.pingCache;if(s===null){s=t.pingCache=new xZ;var n=new Set;s.set(e,n)}else n=s.get(e),n===void 0&&(n=new Set,s.set(e,n));n.has(a)||(Ly=!0,n.add(a),t=MZ.bind(null,t,e,a),e.then(t,t))}function MZ(t,e,a){var s=t.pingCache;s!==null&&s.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,pt===t&&(P&a)===a&&((Zt===4||Zt===3&&(P&62914560)===P&&300>ge()-_w)&&(tt&2)===0?Mn(t,0):Tw|=a,Yn===P&&(Yn=0)),aa(t)}function S1(t,e){e===0&&(e=M0()),t=Is(t,e),t!==null&&(Ki(t,e),aa(t))}function qZ(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),S1(t,a)}function VZ(t,e){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,n=t.memoizedState;n!==null&&(a=n.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(Y(314))}s!==null&&s.delete(e),S1(t,a)}function TZ(t,e){return Eh(t,e)}var qn=null,As=null,Rh=!1,Iw=!1,qp=!1,Da=0;function aa(t){t!==As&&t.next===null&&(As===null?qn=As=t:As=As.next=t),Iw=!0,Rh||(Rh=!0,LZ())}function Ai(t,e){if(!qp&&Iw){qp=!0;do for(var a=!1,s=qn;s!==null;){if(!e)if(t!==0){var n=s.pendingLanes;if(n===0)var i=0;else{var o=s.suspendedLanes,c=s.pingedLanes;i=(1<<31-ze(42|t)+1)-1,i&=n&~(o&~c),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(a=!0,Fl(s,i))}else i=P,i=Jw(s,s===pt?i:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(i&3)===0||Oi(s,i)||(a=!0,Fl(s,i));s=s.next}while(a);qp=!1}}function fZ(){J1()}function J1(){Iw=Rh=!1;var t=0;Da!==0&&CZ()&&(t=Da);for(var e=ge(),a=null,s=qn;s!==null;){var n=s.next,i=D1(s,e);i===0?(s.next=null,a===null?qn=n:a.next=n,n===null&&(As=a)):(a=s,(t!==0||(i&3)!==0)&&(Iw=!0)),s=n}xt!==0&&xt!==5||Ai(t,!1),Da!==0&&(Da=0)}function D1(t,e){for(var a=t.suspendedLanes,s=t.pingedLanes,n=t.expirationTimes,i=t.pendingLanes&-62914561;0<i;){var o=31-ze(i),c=1<<o,p=n[o];p===-1?((c&a)===0||(c&s)!==0)&&(n[o]=Bx(c,e)):p<=e&&(t.expiredLanes|=c),i&=~c}if(e=pt,a=P,a=Jw(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===e&&(st===2||st===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&op(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Oi(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(s!==null&&op(s),Bh(a)){case 2:case 8:a=X0;break;case 32:a=dw;break;case 268435456:a=Y0;break;default:a=dw}return s=F1.bind(null,t),a=Eh(a,s),t.callbackPriority=e,t.callbackNode=a,e}return s!==null&&s!==null&&op(s),t.callbackPriority=2,t.callbackNode=null,2}function F1(t,e){if(xt!==0&&xt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ec()&&t.callbackNode!==a)return null;var s=P;return s=Jw(t,t===pt?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(V1(t,s,e),D1(t,ge()),t.callbackNode!=null&&t.callbackNode===a?F1.bind(null,t):null)}function Fl(t,e){if(ec())return null;V1(t,e,!0)}function LZ(){jZ(function(){(tt&6)!==0?Eh(W0,fZ):J1()})}function Iy(){if(Da===0){var t=Ns;t===0&&(t=Xo,Xo<<=1,(Xo&261888)===0&&(Xo=256)),Da=t}return Da}function Cl(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Ko(t)}function RZ(t,e,a,s,n){if(e==="submit"&&a&&a.stateNode===n){var i=Cl((n[ye]||null).action),o=s.submitter;o&&(e=(e=o[ye]||null)?Cl(e.formAction):o.getAttribute("formAction"),e!==null&&(i=e,o=null));var c=new Fw("action","action",null,s,n);t.push({event:c,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(Da!==0){var p=new FormData(n,o);ph(a,{pending:!0,data:p,method:n.method,action:i},null,p)}}else typeof i=="function"&&(c.preventDefault(),p=new FormData(n,o),ph(a,{pending:!0,data:p,method:n.method,action:i},i,p))},currentTarget:n}]})}}for(Do=0;Do<_p.length;Do++)Fo=_p[Do],Ul=Fo.toLowerCase(),jl=Fo[0].toUpperCase()+Fo.slice(1),De(Ul,"on"+jl);var Fo,Ul,jl,Do;De(_0,"onAnimationEnd");De($0,"onAnimationIteration");De(t2,"onAnimationStart");De("dblclick","onDoubleClick");De("focusin","onFocus");De("focusout","onBlur");De(Oz,"onTransitionRun");De(Kz,"onTransitionStart");De(Hz,"onTransitionCancel");De(e2,"onTransitionEnd");Gn("onMouseEnter",["mouseout","mouseover"]);Gn("onMouseLeave",["mouseout","mouseover"]);Gn("onPointerEnter",["pointerout","pointerover"]);Gn("onPointerLeave",["pointerout","pointerover"]);Ls("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ls("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ls("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ls("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ls("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var vi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),IZ=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(vi));function C1(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],n=s.event;s=s.listeners;t:{var i=void 0;if(e)for(var o=s.length-1;0<=o;o--){var c=s[o],p=c.instance,h=c.currentTarget;if(c=c.listener,p!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=h;try{i(n)}catch(m){lw(m)}n.currentTarget=null,i=p}else for(o=0;o<s.length;o++){if(c=s[o],p=c.instance,h=c.currentTarget,c=c.listener,p!==i&&n.isPropagationStopped())break t;i=c,n.currentTarget=h;try{i(n)}catch(m){lw(m)}n.currentTarget=null,i=p}}}}function Q(t,e){var a=e[Sm];a===void 0&&(a=e[Sm]=new Set);var s=t+"__bubble";a.has(s)||(U1(e,t,2,!1),a.add(s))}function Vp(t,e,a){var s=0;e&&(s|=4),U1(a,t,s,e)}var Co="_reactListening"+Math.random().toString(36).slice(2);function vy(t){if(!t[Co]){t[Co]=!0,R0.forEach(function(a){a!=="selectionchange"&&(IZ.has(a)||Vp(a,!1,t),Vp(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Co]||(e[Co]=!0,Vp("selectionchange",!1,e))}}function U1(t,e,a,s){switch(du(e)){case 2:var n=NG;break;case 8:n=MG;break;default:n=Uy}a=n.bind(null,e,a,t),n=void 0,!Qp||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(n=!0),s?n!==void 0?t.addEventListener(e,a,{capture:!0,passive:n}):t.addEventListener(e,a,!0):n!==void 0?t.addEventListener(e,a,{passive:n}):t.addEventListener(e,a,!1)}function Tp(t,e,a,s,n){var i=s;if((e&1)===0&&(e&2)===0&&s!==null)t:for(;;){if(s===null)return;var o=s.tag;if(o===3||o===4){var c=s.stateNode.containerInfo;if(c===n)break;if(o===4)for(o=s.return;o!==null;){var p=o.tag;if((p===3||p===4)&&o.stateNode.containerInfo===n)return;o=o.return}for(;c!==null;){if(o=rs(c),o===null)return;if(p=o.tag,p===5||p===6||p===26||p===27){s=i=o;continue t}c=c.parentNode}}s=s.return}C0(function(){var h=i,m=Ah(a),y=[];t:{var d=a2.get(t);if(d!==void 0){var r=Fw,x=t;switch(t){case"keypress":if(Eo(a)===0)break t;case"keydown":case"keyup":r=zz;break;case"focusin":x="focus",r=dp;break;case"focusout":x="blur",r=dp;break;case"beforeblur":case"afterblur":r=dp;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":r=Km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":r=cz;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":r=Yz;break;case _0:case $0:case t2:r=yz;break;case e2:r=Mz;break;case"scroll":case"scrollend":r=oz;break;case"wheel":r=Vz;break;case"copy":case"cut":case"paste":r=mz;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":r=Em;break;case"submit":r=Wz;break;case"toggle":case"beforetoggle":r=fz}var g=(e&4)!==0,z=!g&&(t==="scroll"||t==="scrollend"),u=g?d!==null?d+"Capture":null:d;g=[];for(var l=h,b;l!==null;){var Z=l;if(b=Z.stateNode,Z=Z.tag,Z!==5&&Z!==26&&Z!==27||b===null||u===null||(Z=Mi(l,u),Z!=null&&g.push(ki(l,Z,b))),z)break;l=l.return}0<g.length&&(d=new r(d,x,null,a,m),y.push({event:d,listeners:g}))}}if((e&7)===0){t:{if(r=t==="mouseover"||t==="pointerover",d=t==="mouseout"||t==="pointerout",r&&a!==Ep&&(x=a.relatedTarget||a.fromElement)&&(rs(x)||x[In]))break t;(d||r)&&(x=m.window===m?m:(r=m.ownerDocument)?r.defaultView||r.parentWindow:window,d?(r=a.relatedTarget||a.toElement,d=h,r=r?rs(r):null,r!==null&&(z=Ui(r),g=r.tag,r!==z||g!==5&&g!==27&&g!==6)&&(r=null)):(d=null,r=h),d!==r&&(g=Km,Z="onMouseLeave",u="onMouseEnter",l="mouse",(t==="pointerout"||t==="pointerover")&&(g=Em,Z="onPointerLeave",u="onPointerEnter",l="pointer"),z=d==null?x:hi(d),b=r==null?x:hi(r),x=new g(Z,l+"leave",d,a,m),x.target=z,x.relatedTarget=b,Z=null,rs(m)===h&&(g=new g(u,l+"enter",r,a,m),g.target=b,g.relatedTarget=z,Z=g),z=Z,g=d&&r?vp(d,r,vZ):null,d!==null&&Ol(y,x,d,g,!1),r!==null&&z!==null&&Ol(y,z,r,g,!0)))}t:{if(d=h?hi(h):window,r=d.nodeName&&d.nodeName.toLowerCase(),r==="select"||r==="input"&&d.type==="file")var W=Am;else if(Pm(d))if(E0)W=Cz;else{W=Dz;var M=Jz}else r=d.nodeName,!r||r.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?h&&Ph(h.elementType)&&(W=Am):W=Fz;if(W&&(W=W(t,h))){H0(y,W,a,m);break t}M&&M(t,d,h)}switch(M=h?hi(h):window,t){case"focusin":(Pm(M)||M.contentEditable==="true")&&(sn=M,Pp=h,ui=null);break;case"focusout":ui=Pp=sn=null;break;case"mousedown":Ap=!0;break;case"contextmenu":case"mouseup":case"dragend":Ap=!1,el(y,a,m);break;case"selectionchange":if(jz)break;case"keydown":case"keyup":el(y,a,m)}var X;if(ty)t:{switch(t){case"compositionstart":var G="onCompositionStart";break t;case"compositionend":G="onCompositionEnd";break t;case"compositionupdate":G="onCompositionUpdate";break t}G=void 0}else an?O0(t,a)&&(G="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(G="onCompositionStart");G&&(j0&&a.locale!=="ko"&&(an||G!=="onCompositionStart"?G==="onCompositionEnd"&&an&&(X=U0()):(va=m,_h="value"in va?va.value:va.textContent,an=!0)),M=vw(h,G),0<M.length&&(G=new Hm(G,t,null,a,m),y.push({event:G,listeners:M}),X?G.data=X:(X=K0(a),X!==null&&(G.data=X)))),(X=Rz?Iz(t,a):vz(t,a))&&(G=vw(h,"onBeforeInput"),0<G.length&&(M=new Hm("onBeforeInput","beforeinput",null,a,m),y.push({event:M,listeners:G}),M.data=X)),RZ(y,t,h,a,m)}C1(y,e)})}function ki(t,e,a){return{instance:t,listener:e,currentTarget:a}}function vw(t,e){for(var a=e+"Capture",s=[];t!==null;){var n=t,i=n.stateNode;if(n=n.tag,n!==5&&n!==26&&n!==27||i===null||(n=Mi(t,a),n!=null&&s.unshift(ki(t,n,i)),n=Mi(t,e),n!=null&&s.push(ki(t,n,i))),t.tag===3)return s;t=t.return}return[]}function vZ(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Ol(t,e,a,s,n){for(var i=e._reactName,o=[];a!==null&&a!==s;){var c=a,p=c.alternate,h=c.stateNode;if(c=c.tag,p!==null&&p===s)break;c!==5&&c!==26&&c!==27||h===null||(p=h,n?(h=Mi(a,i),h!=null&&o.unshift(ki(a,h,p))):n||(h=Mi(a,i),h!=null&&o.push(ki(a,h,p)))),a=a.return}o.length!==0&&t.push({event:e,listeners:o})}var kZ=/\r\n?/g,SZ=/\u0000|�/g;function Kl(t){return(typeof t=="string"?t:""+t).replace(kZ,`
`).replace(SZ,"")}function j1(t,e){return e=Kl(e),Kl(t)===e}function nt(t,e,a,s,n,i){switch(a){case"children":if(typeof s=="string")e==="body"||e==="textarea"&&s===""||Wn(t,s);else if(typeof s=="number"||typeof s=="bigint")e!=="body"&&Wn(t,""+s);else return;break;case"className":Mo(t,"class",s);break;case"tabIndex":Mo(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":Mo(t,a,s);break;case"style":F0(t,s,i);return;case"data":if(e!=="object"){Mo(t,"data",s);break}case"src":case"href":if(s===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ko(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(a==="formAction"?(e!=="input"&&nt(t,e,"name",n.name,n,null),nt(t,e,"formEncType",n.formEncType,n,null),nt(t,e,"formMethod",n.formMethod,n,null),nt(t,e,"formTarget",n.formTarget,n,null)):(nt(t,e,"encType",n.encType,n,null),nt(t,e,"method",n.method,n,null),nt(t,e,"target",n.target,n,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Ko(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Be);return;case"onScroll":s!=null&&Q("scroll",t);return;case"onScrollEnd":s!=null&&Q("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(Y(61));if(a=s.__html,a!=null){if(n.children!=null)throw Error(Y(60));i?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Ko(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":Q("beforetoggle",t),Q("toggle",t),Oo(t,"popover",s);break;case"xlinkActuate":pa(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":pa(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":pa(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":pa(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":pa(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":pa(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":pa(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":pa(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":pa(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":Oo(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=nz.get(a)||a,Oo(t,a,s);else return}$=!0}function Ih(t,e,a,s,n,i){switch(a){case"style":F0(t,s,i);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(Y(61));if(a=s.__html,a!=null){if(n.children!=null)throw Error(Y(60));i?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")Wn(t,s);else if(typeof s=="number"||typeof s=="bigint")Wn(t,""+s);else return;break;case"onScroll":s!=null&&Q("scroll",t);return;case"onScrollEnd":s!=null&&Q("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Be);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!I0.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(n=a.endsWith("Capture"),i=a.slice(2,n?a.length-7:void 0),e=t[ye]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(i,e,n),typeof s=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(i,s,n);break t}$=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):Oo(t,a,s)}return}$=!0}function Ot(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Q("error",t),Q("load",t);var s=!1,n=!1,i;for(i in a)if(a.hasOwnProperty(i)){var o=a[i];if(o!=null)switch(i){case"src":s=!0;break;case"srcSet":n=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:nt(t,e,i,o,a,null)}}n&&nt(t,e,"srcSet",a.srcSet,a,null),s&&nt(t,e,"src",a.src,a,null);return;case"input":Q("invalid",t);var c=i=o=n=null,p=null,h=null;for(s in a)if(a.hasOwnProperty(s)){var m=a[s];if(m!=null)switch(s){case"name":n=m;break;case"type":o=m;break;case"checked":p=m;break;case"defaultChecked":h=m;break;case"value":i=m;break;case"defaultValue":c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(Y(137,e));break;default:nt(t,e,s,m,a,null)}}S0(t,i,c,p,h,o,n,!1);return;case"select":Q("invalid",t),s=o=i=null;for(n in a)if(a.hasOwnProperty(n)&&(c=a[n],c!=null))switch(n){case"value":i=c;break;case"defaultValue":o=c;break;case"multiple":s=c;default:nt(t,e,n,c,a,null)}e=i,a=o,t.multiple=!!s,e!=null?dn(t,!!s,e,!1):a!=null&&dn(t,!!s,a,!0);return;case"textarea":Q("invalid",t),i=n=s=null;for(o in a)if(a.hasOwnProperty(o)&&(c=a[o],c!=null))switch(o){case"value":s=c;break;case"defaultValue":n=c;break;case"children":i=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(Y(91));break;default:nt(t,e,o,c,a,null)}D0(t,s,n,i);return;case"option":for(p in a)a.hasOwnProperty(p)&&(s=a[p],s!=null)&&(p==="selected"?t.selected=s&&typeof s!="function"&&typeof s!="symbol":nt(t,e,p,s,a,null));return;case"dialog":Q("beforetoggle",t),Q("toggle",t),Q("cancel",t),Q("close",t);break;case"iframe":case"object":Q("load",t);break;case"video":case"audio":for(s=0;s<vi.length;s++)Q(vi[s],t);break;case"image":Q("error",t),Q("load",t);break;case"details":Q("toggle",t);break;case"embed":case"source":case"link":Q("error",t),Q("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(h in a)if(a.hasOwnProperty(h)&&(s=a[h],s!=null))switch(h){case"children":case"dangerouslySetInnerHTML":throw Error(Y(137,e));default:nt(t,e,h,s,a,null)}return;default:if(Ph(e)){for(m in a)a.hasOwnProperty(m)&&(s=a[m],s!==void 0&&Ih(t,e,m,s,a,void 0));return}}for(c in a)a.hasOwnProperty(c)&&(s=a[c],s!=null&&nt(t,e,c,s,a,null))}var JZ={};function DZ(t,e,a,s){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var n=null,i=null,o=null,c=null,p=null,h=null,m=null;for(r in a){var y=a[r];if(a.hasOwnProperty(r)&&y!=null)switch(r){case"checked":break;case"value":break;case"defaultValue":p=y;default:s.hasOwnProperty(r)||nt(t,e,r,null,s,y)}}for(var d in s){var r=s[d];if(y=a[d],s.hasOwnProperty(d)&&(r!=null||y!=null))switch(d){case"type":r!==y&&($=!0),i=r;break;case"name":r!==y&&($=!0),n=r;break;case"checked":r!==y&&($=!0),h=r;break;case"defaultChecked":r!==y&&($=!0),m=r;break;case"value":r!==y&&($=!0),o=r;break;case"defaultValue":r!==y&&($=!0),c=r;break;case"children":case"dangerouslySetInnerHTML":if(r!=null)throw Error(Y(137,e));break;default:r!==y&&nt(t,e,d,r,s,y)}}Hp(t,o,c,p,h,m,i,n);return;case"select":r=o=c=d=null;for(i in a)if(p=a[i],a.hasOwnProperty(i)&&p!=null)switch(i){case"value":break;case"multiple":r=p;default:s.hasOwnProperty(i)||nt(t,e,i,null,s,p)}for(n in s)if(i=s[n],p=a[n],s.hasOwnProperty(n)&&(i!=null||p!=null))switch(n){case"value":i!==p&&($=!0),d=i;break;case"defaultValue":i!==p&&($=!0),c=i;break;case"multiple":i!==p&&($=!0),o=i;default:i!==p&&nt(t,e,n,i,s,p)}e=c,a=o,s=r,d!=null?dn(t,!!a,d,!1):!!s!=!!a&&(e!=null?dn(t,!!a,e,!0):dn(t,!!a,a?[]:"",!1));return;case"textarea":r=d=null;for(c in a)if(n=a[c],a.hasOwnProperty(c)&&n!=null&&!s.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:nt(t,e,c,null,s,n)}for(o in s)if(n=s[o],i=a[o],s.hasOwnProperty(o)&&(n!=null||i!=null))switch(o){case"value":n!==i&&($=!0),d=n;break;case"defaultValue":n!==i&&($=!0),r=n;break;case"children":break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(Y(91));break;default:n!==i&&nt(t,e,o,n,s,i)}J0(t,d,r);return;case"option":for(var x in a)d=a[x],a.hasOwnProperty(x)&&d!=null&&!s.hasOwnProperty(x)&&(x==="selected"?t.selected=!1:nt(t,e,x,null,s,d));for(p in s)d=s[p],r=a[p],s.hasOwnProperty(p)&&d!==r&&(d!=null||r!=null)&&(p==="selected"?(d!==r&&($=!0),t.selected=d&&typeof d!="function"&&typeof d!="symbol"):nt(t,e,p,d,s,r));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var g in a)d=a[g],a.hasOwnProperty(g)&&d!=null&&!s.hasOwnProperty(g)&&nt(t,e,g,null,s,d);for(h in s)if(d=s[h],r=a[h],s.hasOwnProperty(h)&&d!==r&&(d!=null||r!=null))switch(h){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Y(137,e));break;default:nt(t,e,h,d,s,r)}return;default:if(Ph(e)){for(var z in a)d=a[z],a.hasOwnProperty(z)&&d!==void 0&&!s.hasOwnProperty(z)&&Ih(t,e,z,void 0,s,d);for(m in s)d=s[m],r=a[m],!s.hasOwnProperty(m)||d===r||d===void 0&&r===void 0||Ih(t,e,m,d,s,r);return}}for(var u in a)d=a[u],a.hasOwnProperty(u)&&d!=null&&!s.hasOwnProperty(u)&&nt(t,e,u,null,s,d);for(y in s)d=s[y],r=a[y],!s.hasOwnProperty(y)||d===r||d==null&&r==null||nt(t,e,y,d,s,r)}function Hl(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function FZ(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var n=a[s],i=n.transferSize,o=n.initiatorType,c=n.duration;if(i&&c&&Hl(o)){for(o=0,c=n.responseEnd,s+=1;s<a.length;s++){var p=a[s],h=p.startTime;if(h>c)break;var m=p.transferSize,y=p.initiatorType;m&&Hl(y)&&(p=p.responseEnd,o+=m*(p<c?1:(c-h)/(p-h)))}if(--s,e+=8*(i+o)/(n.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var vh=null,kh=null;function Si(t){return t.nodeType===9?t:t.ownerDocument}function El(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function O1(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function K1(t,e,a,s){return a=Si(a).createElement(t),a[Ft]=s,a[ye]=e,Ot(a,t,e),kt(a),a}function Sh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var fp=null;function CZ(){var t=window.event;return t&&t.type==="popstate"?t===fp?!1:(fp=t,!0):(fp=null,!1)}var ky=typeof setTimeout=="function"?setTimeout:void 0,UZ=typeof clearTimeout=="function"?clearTimeout:void 0,Ql=typeof Promise=="function"?Promise:void 0,Bl=typeof requestAnimationFrame=="function"?requestAnimationFrame:ky,jZ=typeof queueMicrotask=="function"?queueMicrotask:typeof Ql<"u"?function(t){return Ql.resolve(null).then(t).catch(OZ)}:ky;function OZ(t){setTimeout(function(){throw t})}function as(t){return t==="head"}function Pl(t,e){var a=e,s=0;do{var n=a.nextSibling;if(t.removeChild(a),n&&n.nodeType===8)if(a=n.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(n),Rn(e);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")Rp(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Rp(a);for(var i=a.firstChild;i;){var o=i.nextSibling,c=i.nodeName;i[Hi]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||a.removeChild(i),i=o}}else a==="body"&&Rp(t.ownerDocument.body);a=n}while(a);Rn(e)}function Al(t,e){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function H1(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var s=1;else for(var n=s=0;n<e.length;n++){var i=e[n];0<i.width&&0<i.height&&s++}s===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function E1(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Q1(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Jh(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return Q1(e,a,t)}function KZ(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return Q1(e,a,t)}function HZ(t){return t.documentElement.clientHeight}function EZ(t){this.addEventListener("load",t),this.addEventListener("error",t)}function QZ(t,e,a,s,n,i,o,c,p){var h=e.nodeType===9?e:e.ownerDocument;try{var m=h.startViewTransition({update:function(){var d=h.defaultView,r=d.navigation&&d.navigation.transition,x=h.fonts.status;s();var g=[];if(x==="loaded"&&(HZ(h),h.fonts.status==="loading"&&g.push(h.fonts.ready)),x=g.length,t!==null)for(var z=t.suspenseyImages,u=0,l=0;l<z.length;l++){var b=z[l];if(!b.complete){var Z=b.getBoundingClientRect();if(0<Z.bottom&&0<Z.right&&Z.top<d.innerHeight&&Z.left<d.innerWidth){if(u+=ou(b),u>ow){g.length=x;break}b=new Promise(EZ.bind(b)),g.push(b)}}}if(0<g.length)return d=Promise.race([Promise.all(g),new Promise(function(W){return setTimeout(W,500)})]).then(n,n),(r?Promise.allSettled([r.finished,d]):d).then(i,i);if(n(),r)return r.finished.then(i,i);i()},types:a});h.__reactViewTransition=m;var y=[];return m.ready.then(function(){for(var d=h.documentElement.getAnimations({subtree:!0}),r=0;r<d.length;r++){var x=d[r],g=x.effect,z=g.pseudoElement;if(z!=null&&z.startsWith("::view-transition")){y.push(x),x=g.getKeyframes();for(var u=z=void 0,l=!0,b=0;b<x.length;b++){var Z=x[b],W=Z.width;if(z===void 0)z=W;else if(z!==W){l=!1;break}if(W=Z.height,u===void 0)u=W;else if(u!==W){l=!1;break}delete Z.width,delete Z.height,Z.transform==="none"&&delete Z.transform}l&&z!==void 0&&u!==void 0&&(g.setKeyframes(x),l=getComputedStyle(g.target,g.pseudoElement),l.width!==z||l.height!==u)&&(l=x[0],l.width=z,l.height=u,l=x[x.length-1],l.width=z,l.height=u,g.setKeyframes(x))}}o()},function(d){h.__reactViewTransition===m&&(h.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&p(d)}finally{s(),n(),o()}}),m.finished.finally(function(){for(var d=0;d<y.length;d++)y[d].cancel();h.__reactViewTransition===m&&(h.__reactViewTransition=null),c()}),m}catch{return s(),n(),o(),null}}function bs(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}bs.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:ht({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};bs.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),s=[],n=0;n<a.length;n++){var i=a[n].effect;i!==null&&i.target===t&&i.pseudoElement===e&&s.push(a[n])}return s};bs.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function B1(t){return{name:t,group:new bs("group",t),imagePair:new bs("image-pair",t),old:new bs("old",t),new:new bs("new",t)}}function We(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}We.prototype.addEventListener=function(t,e,a){var s=null,n=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var i=this._eventListeners;if(P1(i,t,e,a)===-1){var o=this,c=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(c=function(p){o.removeEventListener(t,e,a),typeof e=="function"?e.call(this,p):e.handleEvent(p)}),s!==null&&(n=o.removeEventListener.bind(o,t,e,a),s.addEventListener("abort",n,{once:!0}),n=s.removeEventListener.bind(s,"abort",n)),s=Vn(a),i.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:c,cleanup:n}),he(this._fragmentFiber.child,!1,BZ,t,c,s)}this._eventListeners=i}};function BZ(t,e,a,s){return Lt(t).addEventListener(e,a,s),!1}We.prototype.removeEventListener=function(t,e,a){var s=this._eventListeners;if(s!==null&&(e=P1(s,t,e,a),e!==-1)){var n=s[e];a=n.attachedListener;var i=n.cleanup;n=Vn(n.optionsOrUseCapture),he(this._fragmentFiber.child,!1,PZ,t,a,n),s.splice(e,1),i!==null&&i()}};function PZ(t,e,a,s){return Lt(t).removeEventListener(e,a,s),!1}function Vn(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function _l(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function P1(t,e,a,s){if(t.length===0)return-1;s=_l(s);for(var n=0;n<t.length;n++){var i=t[n];if(i.type===e&&i.listener===a&&_l(i.optionsOrUseCapture)===s)return n}return-1}We.prototype.dispatchEvent=function(t){var e=fs(this._fragmentFiber);if(e===null)return!0;e=Lt(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var n=0;n<a.length;n++){var i=a[n];s.addEventListener(i.type,i.attachedListener,Vn(i.optionsOrUseCapture))}if(e.appendChild(s),t=s.dispatchEvent(t),a)for(n=0;n<a.length;n++)i=a[n],s.removeEventListener(i.type,i.attachedListener,Vn(i.optionsOrUseCapture));return e.removeChild(s),t}return e.dispatchEvent(t)};We.prototype.focus=function(t){he(this._fragmentFiber.child,!0,A1,t,void 0,void 0)};function A1(t,e){return t.tag===6?!1:(t=Lt(t),cG(t,e))}We.prototype.focusLast=function(t){var e=[];he(this._fragmentFiber.child,!0,Sy,e,void 0,void 0);for(var a=e.length-1;0<=a&&!A1(e[a],t);a--);};function Sy(t,e){return e.push(t),!1}We.prototype.blur=function(){var t=fs(this._fragmentFiber);t!==null&&(t=Lt(t),t=Si(t).activeElement,t!==null&&he(this._fragmentFiber.child,!1,AZ,t,void 0,void 0))};function AZ(t,e){return t.tag===6?!1:(t=Lt(t),t===e||t.contains(e)?(e.blur(),!0):!1)}We.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),he(this._fragmentFiber.child,!1,_Z,t,void 0,void 0)};function _Z(t,e){return t.tag===6||(t=Lt(t),e.observe(t)),!1}We.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),he(this._fragmentFiber.child,!1,$Z,t,void 0,void 0);for(var a=e=0;a<Se.length;a++){var s=Se[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Se[e++]=s}Se.length=e}};function $Z(t,e){return t.tag===6||(t=Lt(t),e.unobserve(t)),!1}var Se=[],Lp=!1;function tG(t,e,a){Se.push({fragmentInstance:t,observer:e,instance:a}),Lp||(Lp=!0,pG(function(){Lp=!1;var s=Se;Se=[];for(var n=0;n<s.length;n++){var i=s[n];i.observer.unobserve(i.instance)}}))}We.prototype.getClientRects=function(){var t=[];return he(this._fragmentFiber.child,!1,eG,t,void 0,void 0),t};function eG(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=Lt(t),e.push.apply(e,t.getClientRects());return!1}We.prototype.getRootNode=function(t){var e=fs(this._fragmentFiber);return e===null?this:Lt(e).getRootNode(t)};We.prototype.compareDocumentPosition=function(t){var e=fs(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];he(this._fragmentFiber.child,!1,Sy,a,void 0,void 0);var s=Lt(e);if(a.length===0){if(a=s,fm(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var n=s=a.compareDocumentPosition(t);return a===t?n=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=x0(e)[1],a===null?n=Node.DOCUMENT_POSITION_PRECEDING:(t=Lt(a).compareDocumentPosition(t),n=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),n|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=Lt(a[0]),n=Lt(a[a.length-1]);var i=fm(this._fragmentFiber)?e.parentElement:s;if(i==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=i.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,i=i.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=e.compareDocumentPosition(t),c=n.compareDocumentPosition(t),p=o&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=s&&i&&o&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,e=s&&e===t||i&&n===t||p||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&e===t||!i&&n===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||aG(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function aG(t,e,a,s,n){var i=rs(n);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!i)t:{for(;i!==null;){if(i.tag===7&&(i===e||i.alternate===e)){a=!0;break t}i=i.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(i===null)return i=n.ownerDocument,n===i||n===i.documentElement||n===i.body;t:{for(i=e,e=fs(e);i!==null;){if(!(i.tag!==5&&i.tag!==3&&i.tag!==27||i!==e&&i.alternate!==e)){i=!0;break t}i=i.return}i=!1}return i}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!i)&&!(e=i===a)&&(e=vp(a,i,Lm),e===null?e=!1:(he(e,!0,Lx,i,a),i=_s,_s=null,e=i!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!i)&&!(e=i===s)&&(e=vp(s,i,Lm),e===null?e=!1:(he(e,!0,Rx,i,s),i=_s,Ip=_s=null,e=i!==null)),e):!1}function $l(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}We.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(Y(566));var e=[];he(this._fragmentFiber.child,!1,Sy,e,void 0,void 0);var a=t!==!1;if(e.length===0){var s=x0(this._fragmentFiber);if(s=a?s[1]||s[0]||fs(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=Lt(s),$l(t,a);return}if(s=Lt(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?e.length-1:0;s!==(a?-1:e.length);){var n=e[s];n.tag===6?(n=Lt(n),$l(n,a)):Lt(n).scrollIntoView(t),s+=a?-1:1}};function sG(t,e){return t=Lt(t),_1(t,e),!1}function _1(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function $1(t,e){var a=e._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var n=a[s];t.addEventListener(n.type,n.attachedListener,Vn(n.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(i){for(var o=0,c=0;c<Se.length;c++){var p=Se[c];(p.fragmentInstance!==e||p.observer!==i||p.instance!==t)&&(Se[o++]=p)}Se.length=o,i.observe(t)}),_1(t,e))}function nG(t,e){var a=e._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var n=a[s];t.removeEventListener(n.type,n.attachedListener,Vn(n.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(i){typeof i.rootMargin=="string"?tG(e,i,t):i.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Dh(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Dh(a),Dw(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function iG(t,e,a,s){for(;t.nodeType===1;){var n=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Hi])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(i=t.getAttribute("rel"),i==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(i!==n.rel||t.getAttribute("href")!==(n.href==null||n.href===""?null:n.href)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin)||t.getAttribute("title")!==(n.title==null?null:n.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(i=t.getAttribute("src"),(i!==(n.src==null?null:n.src)||t.getAttribute("type")!==(n.type==null?null:n.type)||t.getAttribute("crossorigin")!==(n.crossOrigin==null?null:n.crossOrigin))&&i&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var i=n.name==null?null:""+n.name;if(n.type==="hidden"&&t.getAttribute("name")===i)return t}else return t;if(t=Le(t.nextSibling),t===null)break}return null}function oG(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Le(t.nextSibling),t===null))return null;return t}function tu(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Le(t.nextSibling),t===null))return null;return t}function Fh(t){return t.data==="$?"||t.data==="$~"}function Jy(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function wG(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var s=function(){e(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Le(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var Ch=null;function t0(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Le(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function e0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function cG(t,e){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function pG(t){Bl(function(){Bl(function(e){return t(e)})})}function eu(t,e,a){switch(e=Si(a),t){case"html":if(t=e.documentElement,!t)throw Error(Y(452));return t;case"head":if(t=e.head,!t)throw Error(Y(453));return t;case"body":if(t=e.body,!t)throw Error(Y(454));return t;default:throw Error(Y(451))}}function au(t,e,a){for(var s in a){var n=a[s];a.hasOwnProperty(s)&&n!=null&&nt(t,e,s,null,JZ,n)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Be&&(t.onclick=null),Dw(t)}function Rp(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);Dw(t)}var Re=new Map,a0=new Set;function Ji(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var Wa=et.d;et.d={f:hG,r:yG,D:dG,C:mG,L:lG,m:uG,X:bG,S:rG,M:gG};function hG(){var t=Wa.f(),e=$w();return t||e}function yG(t){var e=vn(t);e!==null&&e.tag===5&&e.type==="form"?F2(e):Wa.r(t)}var Dn=typeof document>"u"?null:document;function su(t,e,a){var s=Dn;if(s&&typeof e=="string"&&e){var n=Ve(e);n='link[rel="'+t+'"][href="'+n+'"]',typeof a=="string"&&(n+='[crossorigin="'+a+'"]'),a0.has(n)||(a0.add(n),t={rel:t,crossOrigin:a,href:e},s.querySelector(n)===null&&(e=s.createElement("link"),Ot(e,"link",t),kt(e),s.head.appendChild(e)))}}function dG(t){Wa.D(t),su("dns-prefetch",t,null)}function mG(t,e){Wa.C(t,e),su("preconnect",t,e)}function lG(t,e,a){Wa.L(t,e,a);var s=Dn;if(s&&t&&e){var n='link[rel="preload"][as="'+Ve(e)+'"]';e==="image"&&a&&a.imageSrcSet?(n+='[imagesrcset="'+Ve(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(n+='[imagesizes="'+Ve(a.imageSizes)+'"]')):n+='[href="'+Ve(t)+'"]';var i=n;switch(e){case"style":i=Tn(t);break;case"script":i=Fn(t)}if(!(Re.has(i)||(t=ht({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),Re.set(i,t),s.querySelector(n)!==null||e==="style"&&s.querySelector(_i(i))||e==="script"&&s.querySelector($i(i))))){var o=s.createElement("link");Ot(o,"link",t),e==="style"&&(o[mw]=!0,o.onload=o.onerror=function(){L0(o)}),kt(o),s.head.appendChild(o)}}}function uG(t,e){Wa.m(t,e);var a=Dn;if(a&&t){var s=e&&typeof e.as=="string"?e.as:"script",n='link[rel="modulepreload"][as="'+Ve(s)+'"][href="'+Ve(t)+'"]',i=n;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=Fn(t)}if(!Re.has(i)&&(t=ht({rel:"modulepreload",href:t},e),Re.set(i,t),a.querySelector(n)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector($i(i)))return}s=a.createElement("link"),Ot(s,"link",t),kt(s),a.head.appendChild(s)}}}function rG(t,e,a){Wa.S(t,e,a);var s=Dn;if(s&&t){var n=yn(s).hoistableStyles,i=Tn(t);e=e||"default";var o=n.get(i);if(!o){var c={loading:0,preload:null};if(o=s.querySelector(_i(i)))c.loading=5;else{t=ht({rel:"stylesheet",href:t,"data-precedence":e},a),(a=Re.get(i))&&Dy(t,a);var p=o=s.createElement("link");kt(p),Ot(p,"link",t),p._p=new Promise(function(h,m){p.onload=h,p.onerror=m}),p.addEventListener("load",function(){c.loading|=1}),p.addEventListener("error",function(){c.loading|=2}),c.loading|=4,nw(o,e,s)}o={type:"stylesheet",instance:o,count:1,state:c},n.set(i,o)}}}function bG(t,e){Wa.X(t,e);var a=Dn;if(a&&t){var s=yn(a).hoistableScripts,n=Fn(t),i=s.get(n);i||(i=a.querySelector($i(n)),i||(t=ht({src:t,async:!0},e),(e=Re.get(n))&&Fy(t,e),i=a.createElement("script"),kt(i),Ot(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},s.set(n,i))}}function gG(t,e){Wa.M(t,e);var a=Dn;if(a&&t){var s=yn(a).hoistableScripts,n=Fn(t),i=s.get(n);i||(i=a.querySelector($i(n)),i||(t=ht({src:t,async:!0,type:"module"},e),(e=Re.get(n))&&Fy(t,e),i=a.createElement("script"),kt(i),Ot(i,"link",t),a.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},s.set(n,i))}}function s0(t,e,a,s){var n=(n=Fa.current)?Ji(n):null;if(!n)throw Error(Y(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Tn(a.href),e=yn(n).hoistableStyles,s=e.get(a),s||(s={type:"style",instance:null,count:0,state:null},e.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Tn(a.href);var i=yn(n).hoistableStyles,o=i.get(t);if(o||(n=n.ownerDocument||n,o={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(t,o),(i=n.querySelector(_i(t)))?i._p||(o.instance=i,o.state.loading=5):(i=Re.get(t),i||(i={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Re.set(t,i)),xG(n,t,i,o.state))),e&&s===null)throw Error(Y(528,""));return o}if(e&&s!==null)throw Error(Y(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Fn(a),e=yn(n).hoistableScripts,s=e.get(a),s||(s={type:"script",instance:null,count:0,state:null},e.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(Y(444,t))}}function Tn(t){return'href="'+Ve(t)+'"'}function _i(t){return'link[rel="stylesheet"]['+t+"]"}function nu(t){return ht({},t,{"data-precedence":t.precedence,precedence:null})}function xG(t,e,a,s){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[mw]!==!0){s.loading=1;return}}else e=t.createElement("link"),e[mw]=!0,e.onload=e.onerror=L0.bind(null,e),Ot(e,"link",a),kt(e),t.head.appendChild(e);s.preload=e,e.addEventListener("load",function(){return s.loading|=1}),e.addEventListener("error",function(){return s.loading|=2})}function Fn(t){return'[src="'+Ve(t)+'"]'}function $i(t){return"script[async]"+t}function n0(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var s=t.querySelector('style[data-href~="'+Ve(a.href)+'"]');if(s)return e.instance=s,kt(s),s;var n=ht({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),kt(s),Ot(s,"style",n),nw(s,a.precedence,t),e.instance=s;case"stylesheet":n=Tn(a.href);var i=t.querySelector(_i(n));if(i)return e.state.loading|=4,e.instance=i,kt(i),i;s=nu(a),(n=Re.get(n))&&Dy(s,n),i=(t.ownerDocument||t).createElement("link"),kt(i);var o=i;return o._p=new Promise(function(c,p){o.onload=c,o.onerror=p}),Ot(i,"link",s),e.state.loading|=4,nw(i,a.precedence,t),e.instance=i;case"script":return i=Fn(a.src),(n=t.querySelector($i(i)))?(e.instance=n,kt(n),n):(s=a,(n=Re.get(i))&&(s=ht({},a),Fy(s,n)),t=t.ownerDocument||t,n=t.createElement("script"),kt(n),Ot(n,"link",s),t.head.appendChild(n),e.instance=n);case"void":return null;default:throw Error(Y(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(s=e.instance,e.state.loading|=4,nw(s,a.precedence,t));return e.instance}function nw(t,e,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),n=s.length?s[s.length-1]:null,i=n,o=0;o<s.length;o++){var c=s[o];if(c.dataset.precedence===e)i=c;else if(i!==n)break}i?i.parentNode.insertBefore(t,i.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Dy(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Fy(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var iw=null;function i0(t,e,a){if(iw===null){var s=new Map,n=iw=new Map;n.set(a,s)}else n=iw,s=n.get(a),s||(s=new Map,n.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),n=0;n<a.length;n++){var i=a[n];if(!(i[Hi]||i[Ft]||t==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var o=i.getAttribute(e)||"";o=t+o;var c=s.get(o);c?c.push(i):s.set(o,[i])}}return s}function Uh(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function zG(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function o0(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function iu(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ou(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function w0(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=ou(e),t.suspenseyImages.push(e)),t=WG.bind(t),e.decode().then(t,t))}function ZG(t,e,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var n=Tn(s.href),i=e.querySelector(_i(n));if(i){e=i._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Di.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=i,kt(i);return}i=e.ownerDocument||e,s=nu(s),(n=Re.get(n))&&Dy(s,n),i=i.createElement("link"),kt(i);var o=i;o._p=new Promise(function(c,p){o.onload=c,o.onerror=p}),Ot(i,"link",s),a.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=Di.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var ow=0;function GG(t,e){return t.stylesheets&&t.count===0&&ww(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&ww(t,t.stylesheets),t.unsuspend){var i=t.unsuspend;t.unsuspend=null,i()}},6e4+e);0<t.imgBytes&&ow===0&&(ow=62500*FZ());var n=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&ww(t,t.stylesheets),t.unsuspend)){var i=t.unsuspend;t.unsuspend=null,i()}},(t.imgBytes>ow?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(n)}}:null}function wu(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)ww(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function Di(){this.count--,wu(this)}function WG(){this.imgCount--,wu(this)}var kw=null;function ww(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,kw=new Map,e.forEach(XG,t),kw=null,Di.call(t))}function XG(t,e){if(!(e.state.loading&4)){var a=kw.get(t);if(a)var s=a.get(null);else{a=new Map,kw.set(t,a);for(var n=t.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<n.length;i++){var o=n[i];(o.nodeName==="LINK"||o.getAttribute("media")!=="not all")&&(a.set(o.dataset.precedence,o),s=o)}s&&a.set(null,s)}n=e.instance,o=n.getAttribute("data-precedence"),i=a.get(o)||s,i===s&&a.set(null,n),a.set(o,n),this.count++,s=Di.bind(this),n.addEventListener("load",s),n.addEventListener("error",s),i?i.parentNode.insertBefore(n,i.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(n,t.firstChild)),e.state.loading|=4}}var fn={$$typeof:Qe,Provider:null,Consumer:null,_currentValue:gs,_currentValue2:gs,_threadCount:0};function YG(t,e,a,s,n,i,o,c,p){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=wp(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=wp(0),this.hiddenUpdates=wp(null),this.identifierPrefix=s,this.onUncaughtError=n,this.onCaughtError=i,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=p,this.transitionTypes=null,this.incompleteTransitions=new Map}function cu(t,e,a,s,n,i,o,c,p,h,m,y){return t=new YG(t,e,a,o,p,h,m,y,c),e=1,i===!0&&(e|=24),i=ce(3,null,null,e),t.current=i,i.stateNode=t,e=oy(),e.refCount++,t.pooledCache=e,e.refCount++,i.memoizedState={element:s,isDehydrated:a,cache:e},py(i),t}function pu(t){return t?(t=wn,t):wn}function hu(t,e,a,s,n,i){n=pu(n),s.context===null?s.context=n:s.pendingContext=n,s=Ua(e),s.payload={element:a},i=i===void 0?null:i,i!==null&&(s.callback=i),a=ja(t,s,e),a!==null&&(pe(a,t,e),bi(a,t,e))}function c0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Cy(t,e){c0(t,e),(t=t.alternate)&&c0(t,e)}function yu(t){if(t.tag===13||t.tag===31){var e=Is(t,67108864);e!==null&&pe(e,t,67108864),Cy(t,67108864)}}function p0(t){if(t.tag===13||t.tag===31){var e=Ze();e=Qh(e);var a=Is(t,e);a!==null&&pe(a,t,e),Cy(t,e)}}var Ln=!0;function NG(t,e,a,s){var n=D.T;D.T=null;var i=et.p;try{et.p=2,Uy(t,e,a,s)}finally{et.p=i,D.T=n}}function MG(t,e,a,s){var n=D.T;D.T=null;var i=et.p;try{et.p=8,Uy(t,e,a,s)}finally{et.p=i,D.T=n}}function Uy(t,e,a,s){if(Ln){var n=jh(s);if(n===null)Tp(t,e,s,Sw,a),h0(t,s);else if(VG(n,t,e,a,s))s.stopPropagation();else if(h0(t,s),e&4&&-1<qG.indexOf(t)){for(;n!==null;){var i=vn(n);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var o=ms(i.pendingLanes);if(o!==0){var c=i;for(c.pendingLanes|=2,c.entangledLanes|=2;o;){var p=1<<31-ze(o);c.entanglements[1]|=p,o&=~p}aa(i),(tt&6)===0&&(fw=ge()+500,Ai(0,!1))}}break;case 31:case 13:c=Is(i,2),c!==null&&pe(c,i,2),$w(),Cy(i,2)}if(i=jh(s),i===null&&Tp(t,e,s,Sw,a),i===n)break;n=i}n!==null&&s.stopPropagation()}else Tp(t,e,s,null,a)}}function jh(t){return t=Ah(t),jy(t)}var Sw=null;function jy(t){if(Sw=null,t=rs(t),t!==null){var e=Ui(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=r0(e),t!==null)return t;t=null}else if(a===31){if(t=b0(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Sw=t,null}function du(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Ux()){case W0:return 2;case X0:return 8;case dw:case jx:return 32;case Y0:return 268435456;default:return 32}default:return 32}}var Oh=!1,Ea=null,Qa=null,Ba=null,Fi=new Map,Ci=new Map,Ra=[],qG="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function h0(t,e){switch(t){case"focusin":case"focusout":Ea=null;break;case"dragenter":case"dragleave":Qa=null;break;case"mouseover":case"mouseout":Ba=null;break;case"pointerover":case"pointerout":Fi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ci.delete(e.pointerId)}}function oi(t,e,a,s,n,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:a,eventSystemFlags:s,nativeEvent:i,targetContainers:[n]},e!==null&&(e=vn(e),e!==null&&yu(e)),t):(t.eventSystemFlags|=s,e=t.targetContainers,n!==null&&e.indexOf(n)===-1&&e.push(n),t)}function VG(t,e,a,s,n){switch(e){case"focusin":return Ea=oi(Ea,t,e,a,s,n),!0;case"dragenter":return Qa=oi(Qa,t,e,a,s,n),!0;case"mouseover":return Ba=oi(Ba,t,e,a,s,n),!0;case"pointerover":var i=n.pointerId;return Fi.set(i,oi(Fi.get(i)||null,t,e,a,s,n)),!0;case"gotpointercapture":return i=n.pointerId,Ci.set(i,oi(Ci.get(i)||null,t,e,a,s,n)),!0}return!1}function mu(t){var e=rs(t.target);if(e!==null){var a=Ui(e);if(a!==null){if(e=a.tag,e===13){if(e=r0(a),e!==null){t.blockedOn=e,km(t.priority,function(){p0(a)});return}}else if(e===31){if(e=b0(a),e!==null){t.blockedOn=e,km(t.priority,function(){p0(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function cw(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=jh(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Ep=s,a.target.dispatchEvent(s),Ep=null}else return e=vn(a),e!==null&&yu(e),t.blockedOn=a,!1;e.shift()}return!0}function y0(t,e,a){cw(t)&&a.delete(e)}function TG(){Oh=!1,Ea!==null&&cw(Ea)&&(Ea=null),Qa!==null&&cw(Qa)&&(Qa=null),Ba!==null&&cw(Ba)&&(Ba=null),Fi.forEach(y0),Ci.forEach(y0)}function Uo(t,e){t.blockedOn===e&&(t.blockedOn=null,Oh||(Oh=!0,Rt.unstable_scheduleCallback(Rt.unstable_NormalPriority,TG)))}var jo=null;function d0(t){jo!==t&&(jo=t,Rt.unstable_scheduleCallback(Rt.unstable_NormalPriority,function(){jo===t&&(jo=null);for(var e=0;e<t.length;e+=3){var a=t[e],s=t[e+1],n=t[e+2];if(typeof s!="function"){if(jy(s||a)===null)continue;break}var i=vn(a);i!==null&&(t.splice(e,3),e-=3,ph(i,{pending:!0,data:n,method:a.method,action:s},s,n))}}))}function Rn(t){function e(p){return Uo(p,t)}Ea!==null&&Uo(Ea,t),Qa!==null&&Uo(Qa,t),Ba!==null&&Uo(Ba,t),Fi.forEach(e),Ci.forEach(e);for(var a=0;a<Ra.length;a++){var s=Ra[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<Ra.length&&(a=Ra[0],a.blockedOn===null);)mu(a),a.blockedOn===null&&Ra.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var n=a[s],i=a[s+1],o=n[ye]||null;if(typeof i=="function")o||d0(a);else if(o){var c=null;if(i&&i.hasAttribute("formAction")){if(n=i,o=i[ye]||null)c=o.formAction;else if(jy(n)!==null)continue}else c=o.action;typeof c=="function"?a[s+1]=c:(a.splice(s,3),s-=3),d0(a)}}}function lu(){function t(i){i.canIntercept&&i.info==="react-transition"&&i.intercept({handler:function(){return new Promise(function(o){return n=o})},focusReset:"manual",scroll:"manual"})}function e(){n!==null&&(n(),n=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var i=navigation.currentEntry;i&&i.url!=null&&navigation.navigate(i.url,{state:i.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,n=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),n!==null&&(n(),n=null)}}}function Oy(t){this._internalRoot=t}ac.prototype.render=Oy.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Y(409));var a=e.current,s=Ze();hu(a,s,t,e,null,null)};ac.prototype.unmount=Oy.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hu(t.current,2,null,t,null,null),$w(),e[In]=null}};function ac(t){this._internalRoot=t}ac.prototype.unstable_scheduleHydration=function(t){if(t){var e=f0();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Ra.length&&e!==0&&e<Ra[a].priority;a++);Ra.splice(a,0,t),a===0&&mu(t)}};var m0=l0.version;if(m0!=="19.3.1")throw Error(Y(527,m0,"19.3.1"));et.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Y(188)):(t=Object.keys(t).join(","),Error(Y(268,t)));return t=fx(e),t=t!==null?g0(t):null,t=t===null?null:t.stateNode,t};var fG={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:D,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(wi=__REACT_DEVTOOLS_GLOBAL_HOOK__,!wi.isDisabled&&wi.supportsFiber))try{ji=wi.inject(fG),xe=wi}catch{}var wi;sc.createRoot=function(t,e){if(!u0(t))throw Error(Y(299));var a=!1,s="",n=Q2,i=B2,o=P2;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(s=e.identifierPrefix),e.onUncaughtError!==void 0&&(n=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(o=e.onRecoverableError)),e=cu(t,1,!1,null,null,a,s,null,n,i,o,lu),t[In]=e.current,vy(t),new Oy(e)};sc.hydrateRoot=function(t,e,a){if(!u0(t))throw Error(Y(299));var s=!1,n="",i=Q2,o=B2,c=P2,p=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(n=a.identifierPrefix),a.onUncaughtError!==void 0&&(i=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(c=a.onRecoverableError),a.formState!==void 0&&(p=a.formState)),e=cu(t,1,!0,e,a??null,s,n,p,i,o,c,lu),e.context=pu(null),a=e.current,s=Ze(),s=Qh(s),n=Ua(s),n.callback=null,ja(a,n,s),a=s,e.current.lanes=a,Ki(e,a),aa(e),t[In]=e.current,vy(t),new ac(e)};sc.version="19.3.1"});var gu=Ce((f5,bu)=>{"use strict";function ru(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ru)}catch(t){console.error(t)}}ru(),bu.exports=uu()});var zu=Ce(nc=>{"use strict";var LG=Symbol.for("react.transitional.element"),RG=Symbol.for("react.fragment");function xu(t,e,a){var s=null;if(a!==void 0&&(s=""+a),e.key!==void 0&&(s=""+e.key),"key"in e){a={};for(var n in e)n!=="key"&&(a[n]=e[n])}else a=e;return e=a.ref,{$$typeof:LG,type:t,key:s,ref:e!==void 0?e:null,props:a}}nc.Fragment=RG;nc.jsx=xu;nc.jsxs=xu});var Yt=Ce((R5,Zu)=>{"use strict";Zu.exports=zu()});var ex=_(gu());var Gu=_(ne()),Cn=_(Yt()),Wu=({children:t})=>(0,Cn.jsx)(Cn.Fragment,{children:t});function Xu(t,e){let[a,s]=(0,Gu.useState)(()=>{try{let i=localStorage.getItem("ry_"+t);return i?JSON.parse(i):e}catch{return e}});return[a,i=>{s(i);try{localStorage.setItem("ry_"+t,JSON.stringify(i))}catch{}},!0]}var Ht=({href:t,children:e,...a})=>(0,Cn.jsx)("a",{href:t,target:"_blank",rel:"noopener noreferrer",...a,children:e}),Yu=({text:t,label:e})=>(0,Cn.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>{let a=String(t||"");try{navigator.clipboard.writeText(a);return}catch{}try{let s=document.createElement("textarea");s.value=a,document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}catch{}},children:e||"نسخ"});var V=_(ne());var Ky=globalThis.__D.Ky,Nu=globalThis.__D.Nu,Hy=new Set(["الجزء","الحلقة","الدرس","الحصة","المحاضرة","الأول","الاول","الثاني","الثالث","الرابع","الوحدة","الترم","الصف","الفصل","شرح","كامل","كاملا","الإعدادي","الثانوي","الأزهري","الأدبي","العلمي","لغة","عربية","مراجعة","الباب","الفصل"]),Ey=t=>t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),Mu=globalThis.__D.Mu;function Qy(t,e=[],a={}){let s=["3kfH7QVeFpo","7vplwC0ISN0","FNYcgIqL0f0","GA8sSPakOMo","HwlkstqcWek","nkp3PrZ4Y4g","c_zhuMlTMbY","1_N4eBGlEMc","AQVL-wMzjWI","X6MLMbY0zgQ","lMwHv5o53go","n0skpM_dKdQ"],n=g=>{let z=String(g&&(g.u||g.url)||"");return s.some(u=>z.includes(u))};t.forEach(g=>Object.keys(g).forEach(z=>{let u=g[z];if(Array.isArray(u))for(let l=u.length-1;l>=0;l--)n(u[l])&&u.splice(l,1)}));for(let g=e.length-1;g>=0;g--)n(e[g])&&e.splice(g,1);Object.values(a).forEach(g=>{for(let z=g.length-1;z>=0;z--)n(g[z])&&g.splice(z,1)});let i=new Set(Nu),o={},c=g=>new Set(g.split(/[\s|\-–—:()\[\]«»"،,.]+/)).forEach(z=>{z&&(o[z]=(o[z]||0)+1)});t.forEach(g=>Object.values(g).forEach(z=>z.forEach(u=>{u.t&&c(u.t);let l=(u.c||"").trim();l.length>=5&&l.length<=40&&!/[()]|غير مؤكد|القناة غير/.test(l)&&i.add(l)}))),e.forEach(g=>{g.title&&c(g.title),g.ch&&g.ch.length>=5&&i.add(g.ch)});let p=Array.from(i).sort((g,z)=>z.length-g.length),h=Nu.slice().sort((g,z)=>z.length-g.length),m=new RegExp("(?<![\\p{L}])(?:"+Ky+")?(?:"+h.map(Ey).join("|")+")(?![\\p{L}])","giu"),y=new Set;p.forEach(g=>g.split(/[\s|\-–—@_.]+/).forEach(z=>{z.length>=3&&(o[z]||0)<8&&!Hy.has(z)&&y.add(z)}));let d=new RegExp('(^|[\\s|\\-–—:(\\[\xAB"/#@،,.)}{｜]|(?<=[\\u0600-\\u06FF\\d])(?=أ\\/|ع\\/أ))'+Ky+"("+Mu+")","g"),r=(g,z)=>{let u=g,l=new Set((z||"").split(/[\s|\-–—@_.]+/).filter(b=>b.length>=3&&!Hy.has(b)));if(u=u.replace(m," "),u=u.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F]/gu," ").replace(/(?:تانية|ثانية|الثانية|تالتة|ثالثة|الثالثة)?\s*بكالوريا\s*20\d\d/g," ").replace(/(?<![\p{L}])20(?:26|27)(?![\d])/gu,b=>b),z&&z.length>=4&&z.length<=40){let b=z.replace(/^(?:قناة|منصة)\s+/,"").trim();b.length>=4&&(u=u.replace(new RegExp("(?:قناة\\s+)?(?<![\\p{L}])"+Ey(b).replace(/\s+/g,"\\s*")+"(?![\\p{L}])","giu")," "))}if(z&&z.length<=40){let b=z.replace(/^(?:قناة|منصة)\s+/,"").split(/\s+/).filter(Boolean);for(let Z=b.length;Z>=2;Z--)for(let W=0;W+Z<=b.length;W++){let M=b.slice(W,W+Z).map(Ey).join("\\s*");M.length>=6&&(u=u.replace(new RegExp("(?<![\\p{L}])"+M+"(?![\\p{L}])","giu")," "))}}u=u.replace(/#[A-Za-z]+_[A-Z][A-Za-z]+/g," ").replace(/@\S+/g," ").replace(/#\S*(?:مستر|استاذ|الاستاذ|ميس|دكتور|الدكتور|معلم|الشيخ)\S*/g," ");for(let b=0;b<6;b++){d.lastIndex=0;let Z=d.exec(u);if(!Z)break;let W=Z.index+Z[0].length,M=u.slice(W),X=0,G=0;for(;G++<3;){let q=M.match(new RegExp("^\\s+("+Mu+")"));if(!q||!(l.has(q[1])||y.has(q[1])||G<=2&&!Hy.has(q[1])&&!/^(?:ال|لل|و|ب|في|من|على|عن|مع|لـ)/.test(q[1])&&!/\d/.test(q[1])&&q[1].length>=3&&(o[q[1]]||0)<25||G<=2&&q[1].startsWith("ال")&&q[1].length>=4&&(o[q[1]]||0)<6&&G>1))break;X+=q[0].length,M=M.slice(q[0].length)}u=u.slice(0,Z.index)+Z[1]+" "+u.slice(W+X)}u=u.replace(/أجميلة\s*السيد\s*(?:قنا[ةه]\s*ابن\s*مالك)?/g," "),u=u.replace(/(?<![\p{L}])قنا[ةه]\s+(?!السويس|الجزيرة العربية)(?:(?!(?:شرح|جديد|ترم|الصف|للمواد|للصف|الحلقة|الدرس|نحو|صرف|مطالعة|إنشاء|الإنشاء|أول|الأول)(?![\p{L}]))[^\s|\-–—:()\[\]«»"،,.\d٠-٩#]+\s*){1,3}/gu," "),u=u.replace(new RegExp("(^|[\\s|\\-\u2013\u2014:(/])"+Ky.replace(/\\s\+\)/g,"\\s*)")+"(?=$|[\\s|\\-\u2013\u2014:)\u060C,.])","g"),"$1 "),u=u.replace(/(^|[\s|\-–—])(?:مستر|ميس|أ\/|أ\.|د\.)(?=$|[\s|\-–—.،,])/g,"$1 "),u=u.replace(/(\d)\s*(?:مستر|ميس)\s*$/,"$1").replace(/(^|[\s|\-–—])(?:الأستاذ|الدكتور|أستاذ|دكتور)\s*$/,"$1"),u=u.replace(/(?:تانية|ثانية|الثانية|تالتة|ثالثة|الثالثة)?\s*بكالوريا\s*20\d\d/g," ");for(let b=0;b<3;b++)u=u.replace(/[\s|\-–—:،,.]+(?:تقديم|مع|الأستاذ|الاستاذ|أستاذ|استاذ|الدكتور|دكتور|الدكتورة|دكتورة|للأستاذ|للدكتور|بصوت|الشيخ|فضيلة|للشيخ|م)\s*$/u," ").replace(/^(?:تقديم|الأستاذ|الاستاذ|الدكتور)\s+(?=[|\-–—:])/u,"");u=u.replace(/[«»]\s*[«»]|"\s*"/g," ").replace(/\(\s*\)|\[\s*\]/g," "),u=u.replace(/(^|\s)[.]+(?=\s|$)/g," ").replace(/(\s*[|\-–—_/]\s*){2,}/g," | ").replace(/^[\s|\-–—:،,./_]+/,"").replace(/[\s|\-–—:،,/_]+$/,"").replace(/\s+/g," ").trim();for(let b=0;b<3;b++)u=u.replace(/[\s|\-–—:،,.]+(?:تقديم|وتقديم|إعداد وتقديم|إعداد|مع|الأستاذ|الاستاذ|أستاذ|استاذ|الدكتور|دكتور|الدكتورة|دكتورة|للأستاذ|للدكتور|بصوت|الشيخ|فضيلة|لفضيلة|للشيخ)\s*$/u,"").replace(/(?:^|\s)(?:إعداد وتقديم|وتقديم|لفضيلة)\s*$/u,"").replace(/[\s|\-–—:،,/_]+$/,"").trim();return u},x=(g,z,u="\u0641\u064A\u062F\u064A\u0648 \u0634\u0631\u062D \u0627\u0644\u062F\u0631\u0633")=>{if(!g)return g;let l=r(g,z);return l.replace(/[^؀-ۿA-Za-z0-9]/g,"").length<10?u:l};t.forEach(g=>Object.values(g).forEach(z=>z.forEach(u=>{u.t&&(u.t=x(u.t,u.c))}))),e.forEach(g=>{g.title&&(g.title=x(g.title,g.ch))}),Object.values(a).forEach(g=>g.forEach(z=>{z.d&&(z.d=x(z.d))}))}var ic=new Set(["0912SnS060U","0_ZjgnrpY0Y","1GuhhA9HJPI","1_N4eBGlEMc","26PD3-puh7g","3pijlYyH-8M","4uxtU4suA6I","57JzoVkEyRQ","5tQ31Ei_sIA","6U52QwLyNm0","6UNT4p_sO78","6lQSJfGywvE","7PelKCUoC1M","7WJxKcTBd0k","7Ye096UJMvE","7q7iZr_Wut4","87C8X71A1ak","9Jbk_x_3BeA","9lPwzMKMJVI","A7WcT8Y1Q5Y","AQVL-wMzjWI","AhmlDgjX-yI","CDeftGTAtvM","DieSI4pHd1Q","E4fAnDJtfjE","E94wfE_MIe4","F-jZiDe49Ws","FxnLfi-cR_g","G64Gl9D6dmg","GplBRRy8q4Q","HLHRFLuPtTw","HwlkstqcWek","IDeIoHkm-vU","IW6xTs14w9M","IydGSTmEILY","J6MhpCioef4","JU73kY_dTQ4","JtbOUCJOT6I","LH5i88KwnKE","L_2JxJhUY4I","ME-50O6XBVo","NJBAfGh-HqY","NSqAhrjOOzc","NgRhXDow4oo","O_F_ATBPScE","Or4hIeOUk24","PVL7l1Qdbmo","QjET0uZ7XuA","QyR7X1oHJmY","S4NjemkRrEA","SovQ90iYPws","SvxOnq6wgo4","UOpRAP1J324","V-uxpYj5iZc","V48ikc4vPvY","WszNSgU19T0","X6MLMbY0zgQ","YLtx0AOt3yg","YopCtfMJlBQ","Z1BbiQon8mI","ZeVTk5r9sz4","_a1QD9Ie574","_mbIamx0Cpo","aLkG__usEpk","b-gHPrtBA4c","cDIMpS-DV0U","eSDnJ7mzq3o","efvfrDWTkWw","f1PS4Devh0Q","fDpEDElcap0","hl1QLkp8FKA","iAfaJtm5MOA","iSp7jKiwpf0","kC-MOw4M5uM","lBy7khaNKX0","lMwHv5o53go","liD9pzZm09Y","n0skpM_dKdQ","nPYn9S0UV_o","o9zAEDBDT8s","oTa5KXVBbqw","q4tKEkXZfOk","qtRwtrO-JEM","sAhI5yWCBi4","sgE-SVe3lK8","t5fTQ0i1r4M","teCyjNVyoL4","uWs8PAPtlEA","vSbf9wurLMg","xCrJVt5F9cw","xGlF3LmLM6Q","y31bzfs9Beg","yWSQNsA8jeQ","yy-8JnzLeUY"]);var qu=globalThis.__D.qu;var Vu=globalThis.__D.Vu,Tu=globalThis.__D.Tu;var fu=globalThis.__D.fu,Lu=globalThis.__D.Lu;var Ru=globalThis.__D.Ru;var Iu=globalThis.__D.Iu;var vu=globalThis.__D.vu,ku=globalThis.__D.ku;var oc=globalThis.__D.oc,Su=globalThis.__D.Su;var Ju=globalThis.__D.Ju,Du=globalThis.__D.Du;var Fu=globalThis.__D.Fu,Cu=globalThis.__D.Cu;var Uu=globalThis.__D.Uu,ju=globalThis.__D.ju;var Ou=globalThis.__D.Ou,Ku=globalThis.__D.Ku;var Hu=globalThis.__D.Hu;var By=globalThis.__D.By;var de=globalThis.__D.de;var Eu=globalThis.__D.Eu,Qu=globalThis.__D.Qu;var Bu=globalThis.__D.Bu,Pu=globalThis.__D.Pu;var Au=globalThis.__D.Au,_u=globalThis.__D._u;var $u=globalThis.__D.$u,tr=globalThis.__D.tr;var er=globalThis.__D.er,ar=globalThis.__D.ar;var sr=globalThis.__D.sr,nr=globalThis.__D.nr;var ir=globalThis.__D.ir,or=globalThis.__D.or;var wr=globalThis.__D.wr,cr=globalThis.__D.cr;var pr=globalThis.__D.pr,hr=globalThis.__D.hr;var yr=globalThis.__D.yr,dr=globalThis.__D.dr;var mr=globalThis.__D.mr,lr=globalThis.__D.lr;var ur=globalThis.__D.ur,rr=globalThis.__D.rr;var br=globalThis.__D.br,gr=globalThis.__D.gr;var xr=globalThis.__D.xr,zr=globalThis.__D.zr;var Zr=globalThis.__D.Zr,Gr=globalThis.__D.Gr;var Wr=globalThis.__D.Wr,Xr=globalThis.__D.Xr;var Yr=globalThis.__D.Yr,Nr=globalThis.__D.Nr;var Mr=globalThis.__D.Mr,qr=globalThis.__D.qr;var Vr=globalThis.__D.Vr,Tr=globalThis.__D.Tr;var fr=globalThis.__D.fr,Lr=globalThis.__D.Lr;var Rr=globalThis.__D.Rr;var Ir=globalThis.__D.Ir;var vr=globalThis.__D.vr;var kr=globalThis.__D.kr;var Sr=globalThis.__D.Sr;var Jr=globalThis.__D.Jr;var Dr=globalThis.__D.Dr;var Fr=globalThis.__D.Fr;var Cr=globalThis.__D.Cr;var Or=globalThis.__D.Or,Ur=Object.fromEntries(Object.entries(Or).filter(([t])=>t.startsWith("g1-isc-")).map(([t,e])=>[t.replace("g1-isc-","g1-azisc-"),e])),vG=globalThis.__D.vG,kG=Object.fromEntries(Object.entries(Ku).filter(([t])=>vG.indexOf(t)<0)),ut=globalThis.__D.ut,wc=globalThis.__D.wc;;;;;;;;var Kr=globalThis.__D.Kr;;;var SG=globalThis.__D.SG;;;var jr=t=>{let e=/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(t||"");return e?e[1]:""};;var Hr=globalThis.__D.Hr;var cc=globalThis.__D.cc,Py=t=>"https://www.youtube.com/watch?v="+t;var Er=globalThis.__D.Er,Qr=globalThis.__D.Qr,Br=globalThis.__D.Br;var Ay=globalThis.__D.Ay;var to=globalThis.__D.to;;;;var JG=/(?<![\p{L}])(?:لل?شيخ|الشيخ|فضيلة|الأستاذ[ةه]?|الاستاذ[ةه]?|أستاذ[ةه]?|استاذ[ةه]?|المستر|مستر|الدكتور[ةه]?|دكتور|د\.|أ\/|م\/)\s*\/?\s*(?:[ء-ي]{2,}(?:\s+|$)){1,3}/gu,DG=t=>t.replace(/\s*[|\-–—:،,./_]+\s*$/g,"").replace(/\s+/g," ").trim();;var mo=_(ne());var pc=globalThis.__D.pc,Un=t=>[t.s,t.g,t.y,t.gov].filter(Boolean).join(" - ");var eo=t=>(t||"").replace(/\([^)]*\)/g," ").replace(/[إأآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[ًٌٍَُِّْ]/g,"").replace(/\s+/g," ").trim(),ao=t=>{let e=eo(t);return/مسيحي/.test(e)?"تربيه دينيه مسيحيه":/فرنس|فرنكو|فرنساوي/.test(e)?/ثانيه|فرنساوي/.test(eo(t.replace(/[()]/g," ")))?"لغه اجنبيه ثانيه":"فرنسيه":/الماني|اسبان|ايطال/.test(e)?"لغه اجنبيه ثانيه":/استرشادي/.test(e)?"نماذج استرشاديه":/انجليز/.test(e)?"انجليزيه":/^عربي|عربيه|لغه عربيه/.test(e)||e==="عربي"?"عربيه":/رياضيات|جبر|هندسه|حساب/.test(e)?/تطبيق/.test(e)?"رياضيات تطبيقيه":"رياضيات":/علوم (ال)?متكامله/.test(e)?"علوم متكامله":/^علوم|^العلوم/.test(e)?"علوم":/دراسات (ال)?اجتماعيه/.test(e)?"دراسات اجتماعيه":/فلسفه|منطق/.test(e)&&!/توحيد/.test(e)?"فلسفه ومنطق":/نفس|اجتماع/.test(e)?"علم نفس واجتماع":/فنيه/.test(e)?"تربيه فنيه":/دينيه|تربيه اسلاميه/.test(e)?"تربيه دينيه":e.replace(/^(ال)/,"").replace(/ ال/g," ")},FG=t=>/اول|الاول/.test(eo(t))?1:/ثاني|تاني/.test(eo(t))?2:/ثالث|تالت/.test(eo(t))?3:0,CG=t=>t.g.includes("الأزهري"),Pr=(t,e)=>pc.filter(a=>CG(a)===t&&FG(a.g)===e);var Qt=_(ne());var _y=globalThis.__D._y,$y=globalThis.__D.$y;var Et=globalThis.__D.Et,sa=globalThis.__D.sa,hc=globalThis.__D.hc,td=globalThis.__D.td,Ar=globalThis.__D.Ar,so=(t,e)=>(hc[e?t+"-"+e:t]||hc[t]||[]).map(a=>sa.find(s=>s.id===a)),no=t=>{let e=Et.find(s=>s.id===t);return(e?.branches?Array.from(new Set(e.branches.flatMap(s=>hc[t+"-"+s.id]||[]))):hc[t]||[]).map(s=>sa.find(n=>n.id===s))};var _r=globalThis.__D._r,jn=t=>String(t).toLowerCase().replace(/[ً-ٰٟ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[٠-٩]/g,e=>String("٠١٢٣٤٥٦٧٨٩".indexOf(e))).replace(/[\s.،؟]/g,"").replace(/^ال/,"").replace(/(.{3,})ا$/,"$1"),$r=(t,e)=>e.split("|").some(a=>jn(a)===jn(t))&&jn(t).length>0;var I=(t,e,a,s)=>({id:t,name:e,icon:a,desc:s}),ed=globalThis.__D.ed,ad=globalThis.__D.ad,io=globalThis.__D.io,UG=globalThis.__D.UG,oo=I("azen","اللغة الأجنبية الأولى","🔤","الإنجليزية"),tb=I("azl2","اللغة الأجنبية الثانية","🗣️","اللغة الأجنبية الثانية"),jG=globalThis.__D.jG,OG=globalThis.__D.OG,KG=ed.map(t=>t.id==="aztafsir"?I("aztafsirl","التفسير","📜","تيسير تفسير النسفي (القسم الأدبي)"):t.id==="azfiqh"?I("azfiqhl","الفقه","⚖️","حسب المذهب (القسم الأدبي): شافعي أو حنفي أو مالكي"):t.id==="azhadith"?I("azhadithl","الحديث","📚","تيسير فتح المبدي (القسم الأدبي)"):t.id==="aztawhid"?I("aztawhidl","التوحيد","🕋","العقيدة الإسلامية (القسم الأدبي)"):t),HG=globalThis.__D.HG,EG=globalThis.__D.EG,QG=globalThis.__D.QG,BG=io.map(t=>t.id==="azsarf"?I("azsarfl","الصرف","🔡","كتاب الصرف الميسر (القسم الأدبي)"):t.id==="aznahw"?I("aznahwl","النحو","✏️","شرح بن عقيل (القسم الأدبي)"):t),PG=globalThis.__D.PG,wo=globalThis.__D.wo,eb=globalThis.__D.eb,ks=(t,e)=>eb[e?t+"-"+e:t]||[],co=Array.from(new Map(Object.values(eb).flat().map(t=>[t.id,t])).values()),sd=globalThis.__D.sd,ab=globalThis.__D.ab,sb=globalThis.__D.sb;var nd=globalThis.__D.nd,nb=globalThis.__D.nb;var ib=globalThis.__D.ib;var T=_(Yt()),Ss=({size:t=26})=>(0,T.jsxs)("svg",{width:Math.round(t*.84),height:t,viewBox:"0 0 20 24",fill:"none","aria-hidden":"true",style:{flex:"none",verticalAlign:"-5px"},children:[(0,T.jsx)("rect",{x:"1.9",y:"1.9",width:"16.2",height:"20.2",rx:"2.6",fill:"currentColor",opacity:".16"}),(0,T.jsx)("rect",{x:"1.9",y:"1.9",width:"16.2",height:"20.2",rx:"2.6",stroke:"currentColor",strokeWidth:"2"}),(0,T.jsx)("path",{d:"M6 1.9v20.2",stroke:"currentColor",strokeWidth:"2.2"}),(0,T.jsx)("path",{d:"M8.9 7.4h6.2M8.9 10.8h6.2M8.9 14.2h4.2",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",opacity:".65"})]}),On=({tone:t,children:e,label:a})=>(0,T.jsxs)("span",{className:"icb icb-"+t,children:[e,(0,T.jsx)("bdi",{children:a})]}),po=({label:t="PDF"})=>(0,T.jsx)(On,{tone:"pdf",label:t}),id=({label:t="يوتيوب"})=>(0,T.jsx)(On,{tone:"yt",label:t,children:"▶"}),od=({label:t="امتحان"})=>(0,T.jsx)(On,{tone:"exam",label:t,children:"📝"}),AG=({label:t="خارجي"})=>(0,T.jsx)(On,{tone:"link",label:t,children:"🔗"}),ho=({label:t="رسمي"})=>(0,T.jsx)(On,{tone:"gov",label:t,children:"🏛"}),cb=({label:t="مراجعة"})=>(0,T.jsx)(On,{tone:"rev",label:t,children:"📑"}),_G=t=>t==="pdf"?(0,T.jsx)(po,{}):t==="yt"?(0,T.jsx)(id,{}):t==="exam"?(0,T.jsx)(od,{}):t==="book"?(0,T.jsx)(Ss,{size:18}):(0,T.jsx)(AG,{}),$G=t=>{try{return new URL(t).hostname.replace(/^www\./,"")}catch{return""}},tW=t=>/\.pdf(\?|#|$)/i.test(t||""),dc=t=>(t||[]).filter(e=>tW(e.u)),ob=({s:t})=>(0,T.jsxs)("div",{className:"ed-book src-row",children:[(0,T.jsx)("span",{className:"src-ic",children:_G(t.k)}),(0,T.jsxs)("div",{className:"grow",children:[(0,T.jsx)("b",{children:t.t}),(0,T.jsxs)("div",{className:"ed-mut ed-note",children:[t.n?t.n+" \xB7 ":"",(0,T.jsx)("bdi",{dir:"ltr",children:$G(t.u)})]})]}),(0,T.jsx)("a",{className:"ed-btn sm",href:t.u,target:"_blank",rel:"noopener noreferrer",children:"فتح"})]}),mc=(t,e)=>{try{window.dispatchEvent(new CustomEvent("ry-pdf",{detail:{u:t,t:e}}))}catch{}};var wb=t=>ib[t]||t,yc=globalThis.__D.yc,eW=()=>yc||(yc=new Promise((t,e)=>{try{let a=window;if(a.pdfjsLib)return t(a.pdfjsLib);if(!nd)return e(new Error("no-embed"));let s=(o,c)=>{let p=atob(o),h=new Uint8Array(p.length);for(let m=0;m<p.length;m++)h[m]=p.charCodeAt(m);return URL.createObjectURL(new Blob([h],{type:c}))},n=s(nb,"text/javascript"),i=document.createElement("script");i.src=s(nd,"text/javascript"),i.onload=()=>{let o=window.pdfjsLib;if(!o)return e(new Error("no-lib"));o.GlobalWorkerOptions.workerSrc=n,t(o)},i.onerror=()=>e(new Error("script-fail")),document.head.appendChild(i)}catch(a){e(a)}}),yc),wd=t=>{try{let e=new URL(t,window.location.href).host;return!!e&&e!==window.location.host&&!/(^|\.)surge\.sh$/i.test(e)}catch{return!1}},Xa=({u:t,t:e,label:a,className:s})=>wd(t)?(0,T.jsx)("a",{className:s||"ed-btn sm",href:t,target:"_blank",rel:"noopener noreferrer",children:"افتح الكتاب"}):(0,T.jsx)("button",{type:"button",className:s||"ed-btn sm",onClick:()=>mc(t,e),children:a||"📖 اقرأ"}),pb=({route:t,back:e})=>{let a=!!(t&&t.noext),s=t.u||"",n=t.t||"ملف PDF",i=wb(s),o=(()=>{try{return new URL(i,window.location.href).host}catch{return""}})(),c=!!o&&o!==window.location.host&&!/(^|\.)surge\.sh$/i.test(o),[p,h]=Qt.default.useState(null),[m,y]=Qt.default.useState(null),d=t&&t.a?wb(t.a):"",r=p?p.numPages:0,x=r+(m?m.numPages:0),[g,z]=Qt.default.useState(1),[u,l]=Qt.default.useState(1),[b,Z]=Qt.default.useState(!0),[W,M]=Qt.default.useState(""),[X,G]=Qt.default.useState(!1),q=Qt.default.useRef(null),f=Qt.default.useRef(null);Qt.default.useEffect(()=>{let E=!0;return(async()=>{if(c){Z(!1);return}try{let L=await eW(),ct=async()=>{try{return await L.getDocument({url:i,rangeChunkSize:262144,disableAutoFetch:!0,disableStream:!1,withCredentials:!1}).promise}catch{return await new Promise(wa=>setTimeout(wa,1500)),await L.getDocument({url:i,rangeChunkSize:262144,disableAutoFetch:!0,disableStream:!1,withCredentials:!1}).promise}},se=null;try{se=await ct()}catch{let wa=await fetch(i,{credentials:"omit"});if(!wa.ok)throw new Error("http-"+wa.status);let Cc=await wa.arrayBuffer();se=await L.getDocument({data:Cc}).promise}if(!E)return;if(d)try{y(await L.getDocument({url:d,rangeChunkSize:262144,disableAutoFetch:!0,withCredentials:!1}).promise)}catch{}h(se),Z(!1)}catch(L){if(!E)return;try{window.__pdfErr=String(L&&L.message||L)}catch{}Z(!1),G(!0),M(a?"الملف مش متاح للقراءة دلوقتي، جرّب تحديث الصفحة.":"الملف مش متاح للقراءة جوه المنصة من السيرفر ده، استخدم \xABتحميل\xBB أو \xABفتح في تاب جديد\xBB.")}})(),()=>{E=!1}},[i,d,c]);let v=Qt.default.useRef(null),J=Qt.default.useRef({}),A=Qt.default.useRef({}),Nt=E=>{let L=v.current,ct=Math.max(1,Math.min(x||1,E));z(ct),L&&L.scrollTo({left:(ct-1)*L.clientWidth,behavior:"smooth"})},oa=Qt.default.useRef(null),U=E=>{let L=v.current;if(!L||!E.touches||E.touches.length!==1){oa.current=null;return}oa.current={x:E.touches[0].clientX,y:E.touches[0].clientY,p:Math.round(L.scrollLeft/(L.clientWidth||1))+1}},ot=E=>{let L=oa.current;oa.current=null;let ct=v.current;if(!L||!ct||!E.changedTouches||!E.changedTouches[0])return;let se=L.x-E.changedTouches[0].clientX,Cs=L.y-E.changedTouches[0].clientY,wa=Math.max(50,ct.clientWidth*.15);Math.abs(se)>=wa&&Math.abs(se)>Math.abs(Cs)*1.2&&Nt(L.p+(se>0?1:-1))},S=()=>{let E=v.current;if(!E||!E.clientWidth)return;let L=Math.round(E.scrollLeft/E.clientWidth)+1;L!==g&&L>=1&&L<=(x||1)&&z(L)};Qt.default.useEffect(()=>{A.current={}},[u,p,m]),Qt.default.useEffect(()=>{let E=!0;return(async()=>{if(p)for(let L of[g,g+1,g-1,g+2]){if(L<1||L>x||!E)continue;let ct=String(u);if(A.current[L]!==ct)try{let se=L<=r?await p.getPage(L):await m.getPage(L-r),Cs=se.getViewport({scale:1}),wa=(v.current?v.current.clientWidth:window.innerWidth)-16,Cc=Math.max(280,Math.min(wa,900))/Cs.width*u,Bd=Math.min(window.devicePixelRatio||1,2),bo=se.getViewport({scale:Cc*Bd}),hs=J.current[L];if(!hs||!E)return;hs.width=Math.round(bo.width),hs.height=Math.round(bo.height),hs.style.width=Math.round(bo.width/Bd)+"px",hs.dir="ltr",hs.style.direction="ltr";let Pd=hs.getContext("2d");try{Pd.direction="ltr"}catch{}await se.render({canvasContext:Pd,viewport:bo}).promise,A.current[L]=ct}catch{}}})(),()=>{E=!1}},[p,m,g,u]);let rt=()=>{let E=J.current[g];if(E)try{E.toBlob(L=>{if(!L)return;let ct=document.createElement("a");ct.href=URL.createObjectURL(L),ct.download="page-"+g+".png",document.body.appendChild(ct),ct.click(),setTimeout(()=>{URL.revokeObjectURL(ct.href),ct.remove()},500)},"image/png")}catch{}},Jt=x;return(0,T.jsxs)("div",{className:"pdfv",children:[(0,T.jsxs)("div",{className:"pdfv-bar",children:[(0,T.jsx)("button",{type:"button",className:"ed-back",onClick:e,children:"← رجوع"}),(0,T.jsx)("b",{className:"pdfv-title",children:n}),p&&(0,T.jsxs)("span",{className:"pdfv-pg",children:[(0,T.jsx)("button",{type:"button",className:"pdfv-nav",onClick:()=>Nt(g-1),disabled:g<=1,children:"›"}),(0,T.jsxs)("bdi",{dir:"ltr",children:[g," / ",Jt]}),(0,T.jsx)("button",{type:"button",className:"pdfv-nav",onClick:()=>Nt(g+1),disabled:g>=Jt,children:"‹"})]})]}),(0,T.jsxs)("div",{className:"pdfv-body",ref:f,children:[b&&(0,T.jsx)("div",{className:"pdfv-load",children:"⏳ بنجهّز الصفحات… الملفات الكبيرة بتاخد وقت أطول."}),!b&&!X&&p&&(0,T.jsx)("div",{className:"pdfv-strip",ref:v,onScroll:S,onTouchStart:U,onTouchEnd:ot,dir:"ltr",children:Array.from({length:x},(E,L)=>(0,T.jsxs)("div",{className:"pdfv-slide",children:[m&&(L===0||L===r)&&(0,T.jsx)("div",{className:"pdfv-tag",children:L===0?"📄 ورقة الأسئلة":"✅ الإجابة النموذجية"}),(0,T.jsx)("canvas",{ref:ct=>{J.current[L+1]=ct},className:"pdfv-cv"})]},L))}),(X||c)&&(0,T.jsx)("iframe",{className:"pdfv-frame",src:i+(i.includes("#")?"":"#view=FitH"),title:n}),X&&!c&&(0,T.jsx)("div",{className:"pdfv-msg",children:W})]}),(0,T.jsxs)("div",{className:"pdfv-foot",children:[(0,T.jsx)("a",{className:"ed-btn",href:i,download:!0,children:d?"⬇ تحميل الأسئلة":"⬇ تحميل PDF كامل"}),d&&(0,T.jsx)("a",{className:"ed-btn",href:d,download:!0,children:"⬇ تحميل الإجابة النموذجية"}),!d&&t.pend&&(0,T.jsx)("button",{type:"button",className:"ed-btn ghost",disabled:!0,children:"الإجابة النموذجية قريباً"}),!X&&p&&(0,T.jsx)("button",{type:"button",className:"ed-btn",onClick:rt,children:"🖼 تحميل الصفحة"}),!a&&(0,T.jsx)("a",{className:"ed-btn ghost",href:i,target:"_blank",rel:"noopener noreferrer",children:"فتح في تاب جديد"}),!X&&(0,T.jsxs)("span",{className:"pdfv-zoom",children:[(0,T.jsx)("button",{type:"button",className:"pdfv-nav",onClick:()=>l(Math.max(1,+(u-.25).toFixed(2))),children:"−"}),(0,T.jsxs)("bdi",{dir:"ltr",children:[Math.round(u*100),"%"]}),(0,T.jsx)("button",{type:"button",className:"pdfv-nav",onClick:()=>l(Math.min(3,+(u+.25).toFixed(2))),children:"+"})]}),(0,T.jsx)("span",{className:"ed-mut ed-note",children:"الملفات الكبيرة (أكتر من 20 ميجا) بتحتاج وقت أطول لأول صفحة."})]})]})},cd=({sys:t,g:e,br:a,go:s})=>{let n=t==="azhar"?ks(e,a||""):so(e,a||""),i=dc(_y[t+"|"+e]||[]).length;return n.forEach(o=>{i+=dc($y[t+"|"+e+"|"+o.name]||[]).length}),i?(0,T.jsxs)("button",{type:"button",className:"src-tile",onClick:()=>s({p:"sources",sys:t,g:e,br:a||""}),children:[(0,T.jsx)("span",{className:"src-tile-ic","aria-hidden":"true",children:(0,T.jsxs)("svg",{width:"30",height:"30",viewBox:"0 0 24 24",fill:"none",children:[(0,T.jsx)("path",{d:"M2.5 5.6h8c1 0 1.5.6 1.5 1.5v12.3c0-.9-.6-1.5-1.5-1.5H2.5V5.6Z",fill:"#fff",opacity:".95"}),(0,T.jsx)("path",{d:"M21.5 5.6h-8c-1 0-1.5.6-1.5 1.5v12.3c0-.9.6-1.5 1.5-1.5h8V5.6Z",fill:"#fff",opacity:".68"}),(0,T.jsx)("path",{d:"M4.6 9h4M4.6 12h4M15.4 9h4M15.4 12h4",stroke:"#8e2043",strokeWidth:"1.2",strokeLinecap:"round",opacity:".5"})]})}),(0,T.jsxs)("span",{className:"src-tile-txt",children:[(0,T.jsx)("b",{children:"كتب خارجية ومصادر خارجية"}),(0,T.jsxs)("small",{children:[n.length," مادة \xB7 ",i," لينك مفحوص \xB7 مذكرات وامتحانات وشرح مجاني"]})]}),(0,T.jsx)("span",{className:"src-tile-go",children:"افتح ←"})]}):null},hb=({route:t,back:e})=>{let a=t.sys==="azhar"?"azhar":"moe",s=t.g||"g3",n=t.br||"",i=Et.find(h=>h.id===s)||{name:"",short:""},o=(i.branches||[]).find(h=>h.id===n)?.name||"",c=a==="azhar"?ks(s,n):so(s,n),p=dc(_y[a+"|"+s]||[]);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)("button",{type:"button",className:"ed-back",onClick:e,children:"← رجوع"}),(0,T.jsxs)("h2",{className:"ed-h2",children:[(0,T.jsx)(Ss,{size:26})," كتب خارجية ومصادر خارجية"]}),(0,T.jsxs)("p",{className:"ed-mut ed-note",children:[i.name,o?" \xB7 "+o:"",a==="azhar"?" \xB7 التعليم الأزهري":""," \xB7 الفصل الدراسي الأول 2026-2027"]}),(0,T.jsx)("div",{className:"ed-mut ed-note",children:"لينكات لمصادر خارجية مجانية على النت، كلها مفحوصة وبتفتح. المنصة مش تابعة للمواقع دي، والمرجع الأساسي هو الكتاب المدرسي."}),p.length>0&&(0,T.jsxs)("div",{className:"ed-card",children:[(0,T.jsx)("b",{children:"🌐 مصادر عامة للصف"}),p.map((h,m)=>(0,T.jsx)(ob,{s:h},"g"+m))]}),c.map(h=>{let m=dc($y[a+"|"+s+"|"+h.name]||[]);return(0,T.jsxs)("div",{className:"ed-card src-card",children:[(0,T.jsxs)("b",{className:"src-head",children:[(0,T.jsx)(Ss,{size:22})," ",h.name]}),m.length===0?(0,T.jsx)("p",{className:"ed-miss",children:"مفيش مصدر خارجي متحقق للمادة دي لحد الآن. أي لينك يتحقق هنضيفه هنا."}):m.map((y,d)=>(0,T.jsx)(ob,{s:y},d))]},h.id)}),(0,T.jsx)("p",{className:"ed-mut ed-note",children:"اللينكات بتفتح على مواقعها الأصلية في تاب جديد. بعض المواقع بتعرض جزء مجاني والباقي باشتراك، وده مكتوب جنب كل لينك. تحميل أي ملف من موقع خارجي مسؤولية المستخدم."})]})};var lc=globalThis.__D.lc;var pd=globalThis.__D.pd;var uc=globalThis.__D.uc;var rc=globalThis.__D.rc;var bc=globalThis.__D.bc;var gc=globalThis.__D.gc;var xc=globalThis.__D.xc;var zc=globalThis.__D.zc;var Zc=globalThis.__D.Zc;var hd=globalThis.__D.hd;var yd=globalThis.__D.yd;var yb=globalThis.__D.yb;var db=globalThis.__D.db;var mb=globalThis.__D.mb;var lb=globalThis.__D.lb;var ub=globalThis.__D.ub;var rb=globalThis.__D.rb;var bb=globalThis.__D.bb;var gb=globalThis.__D.gb;var xb=globalThis.__D.xb;var zb=globalThis.__D.zb;var Zb=globalThis.__D.Zb;var Gb=globalThis.__D.Gb;var Wb=globalThis.__D.Wb;var Xb=globalThis.__D.Xb;var Yb=globalThis.__D.Yb;var Nb=globalThis.__D.Nb;var Mb=globalThis.__D.Mb;var qb=globalThis.__D.qb;var Vb=globalThis.__D.Vb;var Tb=globalThis.__D.Tb;var fb=globalThis.__D.fb;var Lb=globalThis.__D.Lb;var Rb=globalThis.__D.Rb;var Ib=globalThis.__D.Ib;var vb=globalThis.__D.vb;var kb=globalThis.__D.kb;var Sb=globalThis.__D.Sb;var Jb=globalThis.__D.Jb;var Db=globalThis.__D.Db;var Fb=globalThis.__D.Fb;var Cb=globalThis.__D.Cb;var Ub=globalThis.__D.Ub;var jb=globalThis.__D.jb;var Ob=globalThis.__D.Ob;var Kb=globalThis.__D.Kb;var Hb=globalThis.__D.Hb;var Eb=globalThis.__D.Eb;var Qb=globalThis.__D.Qb;var Bb=globalThis.__D.Bb,Pb=globalThis.__D.Pb;var Ab=globalThis.__D.Ab;var _b=globalThis.__D._b;var $b=globalThis.__D.$b;var tg=globalThis.__D.tg;var eg=globalThis.__D.eg;var ag=globalThis.__D.ag;var sg=globalThis.__D.sg;var ng=globalThis.__D.ng;var ig=globalThis.__D.ig;var og=globalThis.__D.og;var wg=globalThis.__D.wg;var cg=globalThis.__D.cg;var pg=globalThis.__D.pg;var hg=globalThis.__D.hg;var yg=globalThis.__D.yg;var dg=globalThis.__D.dg;var mg=globalThis.__D.mg;var lg=globalThis.__D.lg;var ug=globalThis.__D.ug;var rg=globalThis.__D.rg;var bg=globalThis.__D.bg;var gg=globalThis.__D.gg;var xg=globalThis.__D.xg;var dd=globalThis.__D.dd;var zg=globalThis.__D.zg;var Gc=globalThis.__D.Gc;var Zg=globalThis.__D.Zg;var Gg=globalThis.__D.Gg;var Wc=globalThis.__D.Wc;var Wg=globalThis.__D.Wg;var Xg=globalThis.__D.Xg;var Yg=globalThis.__D.Yg;var Ng=globalThis.__D.Ng;var Mg=globalThis.__D.Mg;var qg=globalThis.__D.qg;var Vg=globalThis.__D.Vg;var Tg=globalThis.__D.Tg;var fg=globalThis.__D.fg;var Lg=globalThis.__D.Lg;var Rg=globalThis.__D.Rg;var Ig=globalThis.__D.Ig;var vg=globalThis.__D.vg;var kg=globalThis.__D.kg;var Sg=globalThis.__D.Sg;var Jg=globalThis.__D.Jg;var Dg=globalThis.__D.Dg;var Fg=globalThis.__D.Fg;var Cg=globalThis.__D.Cg;var Ug=globalThis.__D.Ug;var jg=globalThis.__D.jg;var Og=globalThis.__D.Og;var Kg=globalThis.__D.Kg;var Hg=globalThis.__D.Hg;var md=globalThis.__D.md;var Xc=globalThis.__D.Xc;var Eg=globalThis.__D.Eg;var ld=globalThis.__D.ld,ud=globalThis.__D.ud,Js=globalThis.__D.Js,yo=globalThis.__D.yo,Qg=globalThis.__D.Qg,Bg=globalThis.__D.Bg;var Ya=globalThis.__D.Ya,N=globalThis.__D.N;;;;var K=t=>(t||"").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\p{L}\p{N} ]/gu," ").replace(/\s+/g," ").trim();;;;;;;;;var Pg=N["g3-azgeopol"];;var Ag=N["g3-azmech"];;var nW=/(الفصل\s*الدراسي\s*الثاني|الفصل\s*الدراسى\s*الثانى|الترم\s*الثاني|الترم\s*التانى|ترم\s*ثاني|ترم\s*تانى)/;;;var _g=globalThis.__D._g;;;;var $g=globalThis.__D.$g,t3=globalThis.__D.t3;;;;;;;;;;;;;;;;;;;;;;;var e3=globalThis.__D.e3;;;var iW=globalThis.__D.iW;;;;;;;;;;;;;;;;;;;;;;;;;/* ===== add-20-lessons patch (secondary) — 2026-12-08 =====
   Adds 20 lesson objects (titles + verbatim points from sec-points-20) to the
   live cell structure N, and attaches each lesson's questions from the Eg bank
   by the app's own title-normalisation rule. Idempotent: skips a lesson whose
   normalised title already exists in the target unit. */
;;

var oW=t=>{let e=/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(t||"");return e?e[1]:""};;var O=_(Yt()),Yc=globalThis.__D.Yc,a3=({route:t,go:e,back:a,grades:s,subsFor:n,azOk:i,sysLabels:o})=>{let c=globalThis.__exmem=globalThis.__exmem||{},p=!!(t.g||t.sys),[h,m]=mo.default.useState(t.sys?t.sys==="azhar"||t.sys==="az"?"az":"moe":!p&&c.sys||"moe"),[y,d]=mo.default.useState(t.g||!p&&c.gid||(s.length===1?s[0].id:"")),[r,x]=mo.default.useState(t.sk||!p&&c.sk||"");mo.default.useEffect(()=>{c.sys=h,c.gid=y,c.sk=r},[h,y,r]);let g=y?+y.replace(/\D/g,""):0,z=h==="az",u=y?Pr(z,g):[],l=[];y&&((z?[]:n("moe",y)).forEach(G=>l.push({key:ao(G.name),name:G.name,icon:G.icon,rows:[]})),u.forEach(G=>{let q=ao(G.s),f=l.find(v=>v.key===q);f||(f={key:q,name:G.s.replace(/\s*\([^)]*\)\s*/g," ").trim(),rows:[]},l.push(f)),f.rows.push(G)}));let b=r?l.filter(G=>G.key===r):l.filter(G=>G.rows.length>0);r&&y&&!b.length&&(b=[{key:r,name:t.sn||"\u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629",rows:[]}]);let Z=new Set(Object.keys(N)),W=z&&y?lc.filter(G=>G.gn===g&&Z.has(G.s)):[],M=Array.from(new Set(W.map(G=>G.s))),X=u.length+W.length;return(0,O.jsxs)(O.Fragment,{children:[a&&(0,O.jsx)("button",{type:"button",className:"ed-back",onClick:a,children:"\u2190 \u0631\u062C\u0648\u0639"}),(0,O.jsx)("h2",{className:"ed-h2",children:"\u{1F4C4} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0633\u0627\u0628\u0642\u0629"}),(0,O.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0646\u0638\u0627\u0645 \u062B\u0645 \u0627\u0644\u0635\u0641\u060C \u0648\u062A\u0638\u0647\u0631 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0635\u0641 \u0645\u0631\u062A\u0628\u0629 \u0628\u0627\u0644\u0645\u0627\u062F\u0629. \u0643\u0644 \u0627\u0645\u062A\u062D\u0627\u0646 \u0628\u064A\u0641\u062A\u062D \u062C\u0648\u0647 \u0627\u0644\u0645\u0646\u0635\u0629 \u0645\u0639 \u0625\u062C\u0627\u0628\u062A\u0647 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629."}),i&&(0,O.jsxs)("div",{className:"ed-row",style:{gap:8,flexWrap:"wrap",margin:"10px 0"},children:[(0,O.jsx)("button",{type:"button",className:"ed-btn "+(z?"ghost":""),onClick:()=>{m("moe"),x("")},children:o[0]}),(0,O.jsx)("button",{type:"button",className:"ed-btn "+(z?"":"ghost"),onClick:()=>{m("az"),x("")},children:o[1]})]}),s.length>1&&(0,O.jsx)("div",{className:"ed-row",style:{gap:8,flexWrap:"wrap",margin:"10px 0"},children:s.map(G=>(0,O.jsx)("button",{type:"button",className:"ed-btn sm "+(y===G.id?"":"ghost"),onClick:()=>{d(G.id),x("")},children:G.short},G.id))}),!y&&(0,O.jsx)("p",{className:"ed-mut",children:"\u0627\u062E\u062A\u0631 \u0627\u0644\u0635\u0641 \u0627\u0644\u062F\u0631\u0627\u0633\u064A."}),y&&!r&&X===0&&(0,O.jsxs)("div",{className:"ed-card",children:[(0,O.jsx)("b",{children:"\u0644\u0627 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u0646\u0634\u0648\u0631\u0629"}),(0,O.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0647\u0630\u0627 \u0627\u0644\u0635\u0641 \u063A\u064A\u0631 \u0645\u0646\u0634\u0648\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0642\u0639 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646\u060C \u0648\u062A\u062C\u062F \u0623\u0633\u0626\u0644\u0629 \u0643\u0644 \u062F\u0631\u0633 \u0648\u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0627\u062F\u0629."})]}),y&&(r||X>0)&&(0,O.jsxs)(O.Fragment,{children:[r&&(0,O.jsx)("div",{className:"ed-row",style:{margin:"4px 0 10px"},children:(0,O.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>x(""),children:"\u0639\u0631\u0636 \u0643\u0644 \u0645\u0648\u0627\u062F \u0627\u0644\u0635\u0641"})}),b.map((G,q)=>(0,O.jsxs)("div",{className:"ed-card pa-block","data-exblock":G.key,style:{marginBottom:14,padding:0,overflow:"hidden",border:"2px solid "+Yc[q%Yc.length]+"66"},children:[(0,O.jsxs)("div",{className:"pa-head","data-exhead":"1",style:{background:Yc[q%Yc.length],color:"#fff",display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,padding:"13px 16px",fontSize:18,fontWeight:800,boxShadow:"0 4px 10px rgba(0,0,0,.18)"},children:[(0,O.jsxs)("span",{style:{color:"#fff",fontWeight:800,fontSize:18,lineHeight:1.5},children:[G.icon?G.icon+" ":"",G.name]}),(0,O.jsx)("span",{className:"pa-count",style:{background:"rgba(255,255,255,.24)",color:"#fff",fontWeight:800,fontSize:14,padding:"4px 11px",borderRadius:999,whiteSpace:"nowrap"},children:G.rows.length===0?"\u0644\u0627 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A":G.rows.length===1?"1 \u0648\u0631\u0642\u0629":G.rows.length===2?"\u0648\u0631\u0642\u062A\u0627\u0646":G.rows.length<=10?G.rows.length+" \u0648\u0631\u0642\u0627\u062A":G.rows.length+" \u0648\u0631\u0642\u0629"})]}),(0,O.jsxs)("div",{style:{padding:"8px 12px 12px"},children:[G.rows.length===0&&(0,O.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0633\u0627\u0628\u0642\u0629 \u0645\u0646\u0634\u0648\u0631\u0629 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u062D\u0627\u0644\u064A\u064B\u0627. \u0648\u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u062A\u062F\u0631\u0651\u0628 \u0628\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062F\u0631\u0648\u0633 \u0648\u0645\u0644\u062E\u0635\u0627\u062A \u0627\u0644\u0643\u062A\u0627\u0628."}),G.rows.map((f,v)=>(0,O.jsxs)("div",{className:"ed-book",children:[(0,O.jsxs)("div",{className:"grow",children:[(0,O.jsx)("b",{children:Un(f)}),(0,O.jsx)("div",{className:"ed-mut ed-note",children:f.qo?"\u0648\u0631\u0642\u0629 \u0623\u0633\u0626\u0644\u0629 \u0641\u0642\u0637 (\u0628\u062F\u0648\u0646 \u0625\u062C\u0627\u0628\u0629 \u0646\u0645\u0648\u0630\u062C\u064A\u0629)":f.a?f.gov.indexOf("\u0627\u0633\u062A\u0631\u0634\u0627\u062F\u064A")>=0?"\u0646\u0645\u0648\u0630\u062C \u0627\u0633\u062A\u0631\u0634\u0627\u062F\u064A \u063A\u064A\u0631 \u0631\u0633\u0645\u064A \u0644\u0644\u062A\u062F\u0631\u064A\u0628 \xB7 \u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u062A\u062D\u062A\u0647\u0627 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629":"\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u062A\u062D\u062A\u0647\u0627 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629":"\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \xB7 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u0642\u0631\u064A\u0628\u0627\u064B"})]}),(0,O.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>e({p:"pdf",u:f.f,a:f.a,pend:!f.a&&!f.qo,t:Un(f)}),children:"\u0627\u0641\u062A\u062D \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"})]},v))]})]},G.key)),z&&W.length>0&&(!r||M.includes(r))&&(0,O.jsxs)("div",{className:"ed-card",style:{marginBottom:14},children:[(0,O.jsx)("b",{children:"\u{1F4DA} \u0623\u0631\u0634\u064A\u0641 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0662\u0660\u0661\u0666-\u0662\u0660\u0661\u0669"}),(0,O.jsx)("p",{className:"ed-mut ed-note",children:"\u0623\u0648\u0631\u0627\u0642 \u0631\u0633\u0645\u064A\u0629 \u0645\u0646 \u0627\u0644\u0623\u0632\u0647\u0631 \u0644\u0633\u0646\u0648\u0627\u062A \u0633\u0627\u0628\u0642\u0629\u060C \u0645\u0646\u0641\u0635\u0644\u0629 \u0639\u0646 \u0646\u0645\u0627\u0630\u062C \u0662\u0660\u0662\u0666. \u0643\u0644 \u0648\u0631\u0642\u0629 \u0645\u0643\u062A\u0648\u0628 \u0639\u0644\u064A\u0647\u0627 \u0627\u0644\u0633\u0646\u0629 \u0648\u0627\u0644\u062F\u0648\u0631 \u0648\u0627\u0644\u0641\u0635\u0644."}),M.filter(G=>!r||G===r).map(G=>(0,O.jsxs)("div",{style:{marginTop:10},children:[(0,O.jsx)("div",{className:"sum-term2",children:(W.find(q=>q.s===G)||{}).sn||G}),W.filter(q=>q.s===G).map((q,f)=>(0,O.jsxs)("div",{className:"ed-book",children:[(0,O.jsx)("div",{className:"grow",children:(0,O.jsxs)("b",{children:[q.y||"\u0628\u062F\u0648\u0646 \u0633\u0646\u0629"," \xB7 ",q.r||(q.term==="first"?"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644":q.term==="second"?"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u062B\u0627\u0646\u064A":"\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0639\u0627\u0645")," \xB7 ",q.kind==="answer"?"\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629":"\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629"]})}),(0,O.jsx)(Xa,{u:q.u,t:(q.sn||G)+" \xB7 "+(q.y||"\u0628\u062F\u0648\u0646 \u0633\u0646\u0629"),label:q.kind==="answer"?"\u0627\u0641\u062A\u062D \u0627\u0644\u0625\u062C\u0627\u0628\u0629":"\u0627\u0641\u062A\u062D \u0627\u0644\u0648\u0631\u0642\u0629"}),(0,O.jsx)("a",{className:"ed-btn sm ghost",href:q.u,download:!0,children:"\u2B07 \u062A\u062D\u0645\u064A\u0644"})]},G+f))]},G))]})]})]})};var ss=_(ne());var Kn=globalThis.__D.Kn,s3=globalThis.__D.s3,n3=globalThis.__D.n3;var wW=globalThis.__D.wW,cW=globalThis.__D.cW,rd=()=>{try{return atob((wW+cW).split("").reverse().join(""))}catch{return""}};var Tt=_(Yt()),Nc=()=>{try{return/[?&]owner=1\b/.test(window.location.search)||/[?&]owner=1\b/.test(window.location.hash)}catch{return!1}};function bd(t,e){try{if(!Kn||Nc()||typeof navigator<"u"&&navigator.onLine===!1)return;let a=new Image;a.referrerPolicy="no-referrer",a.src=`https://${Kn}.goatcounter.com/count?p=${encodeURIComponent(t)}&t=${encodeURIComponent(e)}&s=${screen.width},${screen.height},${window.devicePixelRatio||1}&rnd=${Math.random().toString(36).slice(2)}`}catch{}}function i3({onOwner:t}){let[e,a]=(0,ss.useState)(!1),[s,n]=(0,ss.useState)(""),[i,o]=(0,ss.useState)(""),[c,p]=(0,ss.useState)("idle"),[h,m]=(0,ss.useState)(!1);(0,ss.useEffect)(()=>{m(Nc())},[]);let y=async()=>{if(!(s.trim().length<3)){p("sending");try{let r=await(await fetch(s3,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:n3,subject:"\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 - \u0645\u0644\u0627\u062D\u0638\u0629 \u062C\u062F\u064A\u062F\u0629",name:i.trim()||"\u0628\u062F\u0648\u0646 \u0627\u0633\u0645",message:s.trim(),from_name:"\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646",botcheck:""})})).json().catch(()=>({}));r&&r.success===!0?(p("ok"),n("")):p("err")}catch{p("err")}}};return(0,Tt.jsxs)(Tt.Fragment,{children:[(0,Tt.jsxs)("button",{type:"button",className:"fb-fab",onClick:()=>{a(!0),p("idle")},"aria-label":"\u0622\u0631\u0627\u0621 \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A",children:[(0,Tt.jsx)("span",{"aria-hidden":!0,children:"\u{1F4A1}"})," \u0622\u0631\u0627\u0621 \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A"]}),h&&Kn&&t&&(0,Tt.jsx)("button",{type:"button",className:"fb-owner",onClick:t,"aria-label":"\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A (\u0644\u0644\u0645\u0627\u0644\u0643)",children:"\u{1F4CA}"}),e&&(0,Tt.jsx)("div",{className:"fb-back",role:"dialog","aria-modal":"true","aria-label":"\u0622\u0631\u0627\u0621 \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A",onClick:d=>{d.target===d.currentTarget&&a(!1)},children:(0,Tt.jsxs)("div",{className:"fb-box",children:[(0,Tt.jsx)("button",{type:"button",className:"fb-x",onClick:()=>a(!1),"aria-label":"\u0625\u063A\u0644\u0627\u0642",children:"\u2715"}),(0,Tt.jsx)("h3",{children:"\u{1F4A1} \u0622\u0631\u0627\u0621 \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A"}),c==="ok"?(0,Tt.jsx)("p",{className:"fb-ok",children:"\u0634\u0643\u0631\u064B\u0627 \u0644\u0643! \u0648\u0635\u0644\u062A \u0631\u0633\u0627\u0644\u062A\u0643 \u2705"}):(0,Tt.jsxs)(Tt.Fragment,{children:[(0,Tt.jsx)("p",{className:"fb-note",children:"\u0627\u0643\u062A\u0628 \u0631\u0623\u064A\u0643 \u0623\u0648 \u0627\u0642\u062A\u0631\u0627\u062D\u0643 \u0623\u0648 \u0623\u064A \u062E\u0637\u0623 \u0644\u0627\u062D\u0638\u062A\u0647. \u0644\u0627 \u064A\u064F\u0631\u0633\u0644 \u0625\u0644\u0627 \u0645\u0627 \u062A\u0643\u062A\u0628\u0647 \u0647\u0646\u0627\u060C \u0648\u0627\u0644\u0627\u0633\u0645 \u0627\u062E\u062A\u064A\u0627\u0631\u064A."}),(0,Tt.jsx)("input",{className:"fb-in",value:i,maxLength:60,onChange:d=>o(d.target.value),placeholder:"\u0627\u0644\u0627\u0633\u0645 (\u0627\u062E\u062A\u064A\u0627\u0631\u064A)"}),(0,Tt.jsx)("textarea",{className:"fb-in",rows:5,maxLength:2e3,value:s,onChange:d=>n(d.target.value),placeholder:"\u0631\u0623\u064A\u0643 \u0623\u0648 \u0627\u0642\u062A\u0631\u0627\u062D\u0643..."}),c==="err"&&(0,Tt.jsx)("p",{className:"fb-err",children:"\u062A\u0639\u0630\u0651\u0631 \u0627\u0644\u0625\u0631\u0633\u0627\u0644\u060C \u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u0628\u0639\u062F \u0642\u0644\u064A\u0644."}),(0,Tt.jsx)("button",{type:"button",className:"fb-send",disabled:c==="sending"||s.trim().length<3,onClick:y,children:c==="sending"?"\u062C\u0627\u0631\u064D \u0627\u0644\u0625\u0631\u0633\u0627\u0644...":"\u0625\u0631\u0633\u0627\u0644"})]})]})})]})}var ns=_(ne());var F=_(Yt()),pW=globalThis.__D.pW,zd=globalThis.__D.zd,Zd=globalThis.__D.Zd,hW=()=>{try{return window.localStorage.getItem(zd)||Zd||rd()}catch{return Zd||rd()}},gd=t=>{Zd=t;try{t?window.localStorage.setItem(zd,t):window.localStorage.removeItem(zd)}catch{}},yW=()=>{try{return window.localStorage.setItem("_t","1"),window.localStorage.removeItem("_t"),!0}catch{return!1}},Mc=t=>{let e=new Date(t);return e.setMinutes(0,0,0),e.toISOString().replace(/\.\d+Z$/,"Z")},Gd=t=>new Promise(e=>setTimeout(e,t));async function xd(t,e){for(let a=0;a<3;a++){let s=await fetch(pW+t,{headers:{Authorization:"Bearer "+e,"Content-Type":"application/json"}});if(s.status===429){await Gd(1200);continue}if(s.status===401||s.status===403)throw new Error("auth");if(!s.ok)throw new Error("http"+s.status);return s.json()}throw new Error("rate")}var Hn=t=>(t||0).toLocaleString("ar-EG"),dW=globalThis.__D.dW;function o3({back:t}){let[e,a]=(0,ns.useState)(hW()),[s,n]=(0,ns.useState)(""),[i,o]=(0,ns.useState)(null),[c,p]=(0,ns.useState)(""),[h,m]=(0,ns.useState)(!1),y=async W=>{m(!0),p("");try{let M=new Date,X=J=>new Date(M.getTime()-J*864e5),G=Mc(new Date(M.getTime()+36e5)),q=null;try{q=await xd(`/stats/total?start=${Mc(X(365))}&end=${G}`,W)}catch(J){if(J&&J.message==="auth")throw J}await Gd(300);let f=await xd(`/stats/hits?start=${Mc(X(30))}&end=${G}&limit=100`,W);if(await Gd(300),!q){let J={};(f.hits||[]).forEach(A=>(A.stats||[]).forEach(Nt=>{J[Nt.day]=(J[Nt.day]||0)+(Nt.daily||0)})),q={total:f.total||0,stats:Object.keys(J).sort().map(A=>({day:A,daily:J[A]}))}}let v={stats:[]};try{v=await xd(`/stats/systems?start=${Mc(X(30))}&end=${G}&limit=10`,W)}catch(J){if(J&&J.message==="auth")throw J}o({tot:q,hits:f,sys:v})}catch(M){M&&M.message==="auth"?(gd(""),a(""),p("\u0627\u0644\u0631\u0645\u0632 \u063A\u064A\u0631 \u0635\u062D\u064A\u062D \u0623\u0648 \u0627\u0646\u062A\u0647\u062A \u0635\u0644\u0627\u062D\u064A\u062A\u0647. \u0623\u0644\u0635\u0642 \u0631\u0645\u0632\u064B\u0627 \u062C\u062F\u064A\u062F\u064B\u0627.")):p("\u062A\u0639\u0630\u0651\u0631 \u062C\u0644\u0628 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0622\u0646\u060C \u062D\u0627\u0648\u0644 \u0628\u0639\u062F \u0642\u0644\u064A\u0644.")}m(!1)};(0,ns.useEffect)(()=>{e&&y(e)},[e]);let d=()=>{let W=s.trim();W.length<10||(gd(W),a(W),n(""))},r=i?(i.tot.stats||[]).map(W=>({day:W.day,n:W.daily})):[],x=r.slice(-14),g=Math.max(1,...x.map(W=>W.n)),z=r.length?r[r.length-1].n:0,u=r.slice(-7).reduce((W,M)=>W+M.n,0),l=i?(i.hits.hits||[]).filter(W=>String(W.path).startsWith("/lesson/")).slice(0,10):[],b=i?(i.sys.stats||[]).slice(0,6):[],Z=Math.max(1,...b.map(W=>W.count));return(0,F.jsxs)("div",{dir:"rtl",children:[(0,F.jsx)("button",{type:"button",className:"ed-back",onClick:t,children:"\u2190 \u0631\u062C\u0648\u0639"}),(0,F.jsx)("h2",{className:"ed-h2",children:"\u{1F4CA} \u0625\u062D\u0635\u0627\u0621\u0627\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A (\u0644\u0644\u0645\u0627\u0644\u0643 \u0641\u0642\u0637)"}),!e&&(0,F.jsxs)("div",{className:"ed-card",children:[(0,F.jsx)("b",{children:"\u0631\u0645\u0632 \u0627\u0644\u062F\u062E\u0648\u0644"}),(0,F.jsxs)("p",{className:"ed-mut ed-note",children:["\u0623\u0644\u0635\u0642 \u0631\u0645\u0632 GoatCounter \u0645\u0631\u0629 \u0648\u0627\u062D\u062F\u0629. \u064A\u064F\u062D\u0641\u0638 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u0641\u0642\u0637 \u0648\u0644\u0627 \u064A\u0638\u0647\u0631 \u0641\u064A \u0627\u0644\u0643\u0648\u062F \u0648\u0644\u0627 \u0644\u0623\u064A \u0637\u0627\u0644\u0628.",yW()?"":" \u0647\u0630\u0627 \u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0644\u0627 \u064A\u062D\u0641\u0638\u0647\u060C \u0648\u0633\u064A\u064F\u0637\u0644\u0628 \u0645\u0646\u0643 \u0639\u0646\u062F \u0643\u0644 \u0641\u062A\u062D."]}),(0,F.jsx)("input",{className:"ed-search",type:"password",autoComplete:"off",value:s,onChange:W=>n(W.target.value),placeholder:"\u0627\u0644\u0635\u0642 \u0627\u0644\u0631\u0645\u0632 \u0647\u0646\u0627","aria-label":"\u0631\u0645\u0632 GoatCounter"}),(0,F.jsx)("button",{type:"button",className:"ed-btn",onClick:d,disabled:s.trim().length<10,children:"\u062D\u0641\u0638 \u0648\u0639\u0631\u0636 \u0627\u0644\u0625\u062D\u0635\u0627\u0621\u0627\u062A"})]}),c&&(0,F.jsx)("p",{className:"fb-err",children:c}),e&&h&&!i&&(0,F.jsx)("p",{className:"ed-mut",children:"\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u0645\u064A\u0644..."}),i&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsxs)("div",{className:"ed-grid3",children:[(0,F.jsxs)("div",{className:"ed-card st-n",children:[(0,F.jsx)("small",{className:"ed-mut",children:"\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u064A\u0648\u0645"}),(0,F.jsx)("b",{children:Hn(z)})]}),(0,F.jsxs)("div",{className:"ed-card st-n",children:[(0,F.jsx)("small",{className:"ed-mut",children:"\u0622\u062E\u0631 7 \u0623\u064A\u0627\u0645"}),(0,F.jsx)("b",{children:Hn(u)})]}),(0,F.jsxs)("div",{className:"ed-card st-n",children:[(0,F.jsx)("small",{className:"ed-mut",children:"\u0627\u0644\u0625\u062C\u0645\u0627\u0644\u064A (\u0622\u062E\u0631 \u0633\u0646\u0629)"}),(0,F.jsx)("b",{children:Hn(i.tot.total)})]})]}),(0,F.jsxs)("div",{className:"ed-card",children:[(0,F.jsx)("b",{children:"\u0622\u062E\u0631 14 \u064A\u0648\u0645\u064B\u0627"}),(0,F.jsx)("div",{className:"st-chart",role:"img","aria-label":"\u0645\u062E\u0637\u0637 \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A \u0627\u0644\u064A\u0648\u0645\u064A\u0629",children:x.map((W,M)=>(0,F.jsxs)("div",{className:"st-col",children:[(0,F.jsx)("i",{style:{height:Math.max(3,Math.round(100*W.n/g))+"%"},title:Hn(W.n)}),(0,F.jsx)("small",{children:String(W.day).slice(8,10)})]},M))})]}),(0,F.jsxs)("div",{className:"ed-card",children:[(0,F.jsx)("b",{children:"\u0623\u0643\u062B\u0631 \u0627\u0644\u062F\u0631\u0648\u0633 \u0641\u062A\u062D\u064B\u0627 (\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627)"}),l.length===0&&(0,F.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u0628\u064A\u0627\u0646\u0627\u062A \u062F\u0631\u0648\u0633 \u0628\u0639\u062F. \u062A\u0638\u0647\u0631 \u0647\u0646\u0627 \u0628\u0639\u062F \u0641\u062A\u062D \u0627\u0644\u0637\u0644\u0627\u0628 \u0644\u0644\u062F\u0631\u0648\u0633."}),l.map((W,M)=>(0,F.jsxs)("div",{className:"ed-lrow",children:[(0,F.jsx)("span",{className:"grow",children:W.title||W.path}),(0,F.jsx)("b",{children:Hn(W.count)})]},M))]}),(0,F.jsxs)("div",{className:"ed-card",children:[(0,F.jsx)("b",{children:"\u0627\u0644\u0623\u062C\u0647\u0632\u0629 (\u0622\u062E\u0631 30 \u064A\u0648\u0645\u064B\u0627)"}),b.length===0&&(0,F.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u0628\u064A\u0627\u0646\u0627\u062A \u0628\u0639\u062F."}),b.map((W,M)=>(0,F.jsxs)("div",{className:"st-row",children:[(0,F.jsx)("span",{children:dW[W.name]||W.name}),(0,F.jsx)("div",{className:"st-bar",children:(0,F.jsx)("i",{style:{width:Math.round(100*W.count/Z)+"%"}})}),(0,F.jsx)("b",{children:Hn(W.count)})]},M))]}),(0,F.jsxs)("div",{className:"ed-row",children:[(0,F.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>y(e),disabled:h,children:h?"\u062C\u0627\u0631\u064D \u0627\u0644\u062A\u062D\u062F\u064A\u062B...":"\u{1F504} \u062A\u062D\u062F\u064A\u062B"}),(0,F.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>{gd(""),a(""),o(null)},children:"\u0646\u0633\u064A\u0627\u0646 \u0627\u0644\u0631\u0645\u0632 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632"})]})]})]})}var En=_(ne());var mW=new Set(["\u062C\u062A\u0627","\u062C\u0627","\u0638\u0627","\u0638\u062A\u0627","\u0642\u0627","\u0642\u062A\u0627","\u0638\u0627\u0633","\u062C\u0627\u0633","\u0644\u0648","\u0647\u0640","\u0645\u0642\u064A\u0627\u0633","\u0633\u0639\u0629"]),c3=/[=^θπ√×÷≥≤≠∫∑∞±≈∝→⇌Ͱ-Ͽ]|[A-Za-zÀ-ɏ]|[0-9٠-٩]/,lW=/[∆∞∉∈∏∂∇∠⊥∥∴∵∫∑α-ωÀ-ɏ«»’'Ͱ-Ͽ=+^()<>≥≤≠≈∝→⇌±√×÷θπ°²³⁴ⁿ∞∑∫′″\d٠-٩A-Za-z_/\-−–*\[\]{}|]/,p3=t=>/[()]/.test(t)?(t.match(/\(/g)||[]).length!==(t.match(/\)/g)||[]).length||/[ء-ي]{3,}/.test(t)||/[A-Za-z]{4,}/.test(t)?!1:/[٠-٩\d]/.test(t)&&/[=+\-−×÷/^]/.test(t):!0,Wd=t=>{let e=t.replace(/[،.:؛؟,!]+$/,"").replace(/ـ/g,"");return e?mW.has(e)||e.length===1&&/[ء-ي]/.test(e)&&e!=="\u0648"?!0:/^[ء-يً-ْ]{2,}$/.test(e)?!1:lW.test(e)&&!/[ء-ي]{3,}/.test(e.replace(/جتا|جا|ظتا|ظا|قتا|قا/g,"")):!1},w3=/^[+\-−=×÷≈]$/,qc=(t,e)=>{if(/^[?!»«]+$/.test(t[e])&&e>0&&Wd(t[e-1])&&/[A-Za-zÀ-ɏ]/.test(t[e-1])||Wd(t[e]))return!0;let a=t[e].replace(/[،.:؛؟,!]+$/,"").replace(/ـ/g,"");return/^[ء-ي]{2,3}$/.test(a)&&!/^(ال|في|من|هي|هو|ان|إن|أن|إذا|اذا|ثم|او|أو|لا|ما|كل|عن|على|إلى|إلى)/.test(a)?e>0&&w3.test(t[e-1])&&(e+1<t.length&&w3.test(t[e+1])||/[٠-٩\d²³]/.test(t[e-2]||"")||Wd(t[e-2]||"")):!1},h3=t=>!/[=^≠≥≤≈<>\d]/.test(t)&&(t.match(/[A-Za-zÀ-ɏ]{2,}/g)||[]).length>=2;function Gt(t){if(typeof t!="string"||!/[=^θπ√×÷≥≤≠∫∑≈A-Za-zͰ-Ͽ0-9٠-٩]/.test(t))return t;let e=t.split(" "),a=[],s=0;for(;s<e.length;){if(!qc(e,s)){a.push(e[s]),s++;continue}let n=s;for(;n<e.length&&qc(e,n);)n++;let i=e.slice(s,n).join(" "),o="",c=i.match(/[،.:؛؟,!]+$/);c&&!h3(i)&&(o=c[0],i=i.slice(0,i.length-o.length)),a.push(c3.test(i)&&p3(i)?"\u2066"+i+"\u2069"+o:i+o),s=n}return a.join(" ")}function Xd(t){if(typeof t!="string")return[{t:String(t),math:!1,block:!1}];let e=t.split(" "),a=[],s=[],n=()=>{s.length&&(a.push({t:s.join(" "),math:!1,block:!1}),s=[])},i=0;for(;i<e.length;){if(!qc(e,i)){s.push(e[i]),i++;continue}let o=i;for(;o<e.length&&qc(e,o);)o++;let c=e.slice(i,o).join(" "),p="",h=c.match(/[،.:؛؟,!]+$/);if(h&&!h3(c)&&(p=h[0],c=c.slice(0,c.length-p.length)),c3.test(c)&&p3(c)){let m=!/[()]/.test(c)&&c.trim().length>=15&&(/[=^≠≥≤≈<>]/.test(c)||c.length>18&&/[A-Za-zÀ-ɏ]/.test(c));n(),a.push({t:c,math:!0,block:m}),p&&s.push(p)}else s.push(e.slice(i,o).join(" "));i=o}return n(),uW(a)}function uW(t){let e=[];for(let a=0;a<t.length;a++){let s=t[a],n=e[e.length-1];if(!s.math&&n&&n.math){let i=s.t.trim(),o=t[a+1];if(i.length<=2&&o&&o.math){n.t=n.t+" "+i+" "+o.t,n.block=!/[()]/.test(n.t)&&n.t.trim().length>=15,a++;continue}if(i.length>0&&/^[،.:؛؟,!]+$/.test(i)){n.t=n.t+i;continue}}if(s.math&&n&&n.math){n.t=n.t+" "+s.t,n.block=n.block||s.block;continue}e.push({...s})}return e}var k=_(Yt()),os=t=>String(t||"").toLowerCase().replace(/[ً-ٰٟـ]/g,"").replace(/[أإآٱ]/g,"\u0627").replace(/ة/g,"\u0647").replace(/ى/g,"\u064A").replace(/ؤ/g,"\u0648").replace(/ئ/g,"\u064A").replace(/[٠-٩]/g,e=>String("\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669".indexOf(e))),Tc=new Set("\u0641\u064A \u0645\u0646 \u0639\u0644\u064A \u0627\u0644\u064A \u0639\u0646 \u0645\u0627 \u0645\u0627\u0630\u0627 \u0647\u0644 \u0643\u064A\u0641 \u0644\u0645\u0627\u0630\u0627 \u0645\u062A\u064A \u0627\u064A\u0646 \u0647\u0648 \u0647\u064A \u0647\u0645 \u0647\u0630\u0627 \u0647\u0630\u0647 \u0630\u0644\u0643 \u062A\u0644\u0643 \u0627\u0644\u062A\u064A \u0627\u0644\u0630\u064A \u0627\u0644\u0630\u064A\u0646 \u0643\u0627\u0646 \u064A\u0643\u0648\u0646 \u062A\u0643\u0648\u0646 \u0643\u0644 \u0627\u064A \u0627\u0646 \u0625\u0646 \u0645\u0639 \u0628\u064A\u0646 \u0639\u0646\u062F \u0627\u0648 \u062B\u0645 \u0644\u0627 \u0644\u0645 \u0644\u0646 \u0642\u062F \u062D\u062A\u064A \u0643\u0645 \u0627\u0630\u0643\u0631 \u0639\u0631\u0641 \u0648\u0636\u062D \u0627\u0634\u0631\u062D \u0641\u0633\u0631 \u0639\u0644\u0644 \u0639\u062F\u062F \u0628\u064A\u0646 \u0645\u0627\u0647\u0648 \u0645\u0627\u0647\u064A \u0645\u0627 \u0647\u0648 \u0645\u0627 \u0647\u064A \u0647\u0645\u0627 \u0646\u062D\u0648 \u064A\u0639\u0646\u064A \u062A\u0639\u0646\u064A \u0645\u0639\u0646\u064A \u0645\u0641\u0647\u0648\u0645 \u064A\u0633\u0645\u064A \u062A\u0633\u0645\u064A \u064A\u0642\u0627\u0644 \u0627\u064A\u0636\u0627 \u0648\u0647\u0648 \u0648\u0647\u064A \u0648\u0645\u0627 \u0648\u0645\u0646 \u0648\u0641\u064A \u0648\u0644\u0627 \u0627\u0644\u0627 \u0627\u0646\u0647 \u0627\u0646\u0647\u0627 \u0644\u0647 \u0644\u0647\u0627 \u0628\u0647 \u0628\u0647\u0627 \u0641\u064A\u0647 \u0641\u064A\u0647\u0627 \u0645\u0646\u0647 \u0645\u0646\u0647\u0627 \u0647\u0646\u0627\u0643 \u0627\u0630\u0627 \u0644\u0648 \u0627\u064A \u0627\u064A\u0647 \u0627\u064A\u0647\u0645\u0627 \u064A\u062C\u0628 \u0627\u0633\u064A\u0644\u0647 \u0627\u0633\u0626\u0644\u0647 \u0633\u0648\u0627\u0644 \u0633\u0624\u0627\u0644 \u0627\u0633\u0626\u0644\u0629 \u0627\u062C\u0627\u0628\u0647 \u0627\u062C\u0627\u0628\u0629 \u0627\u0646\u0648\u0627\u0639 \u0627\u0642\u0633\u0627\u0645 \u0627\u0634\u0643\u0627\u0644 \u0635\u0648\u0631 \u0627\u0645\u062B\u0644\u0647 \u062A\u0639\u0631\u064A\u0641 \u0627\u0647\u0645\u064A\u0647 \u0641\u0648\u0627\u0626\u062F \u062E\u0635\u0627\u0626\u0635 \u0645\u0643\u0648\u0646\u0627\u062A \u062E\u0637\u0648\u0627\u062A \u0645\u0631\u0627\u062D\u0644 \u0633\u0624\u0627\u0644 \u0627\u0633\u0626\u0644\u0647 \u0627\u0633\u0626\u0644\u0629 \u0627\u062F\u064A\u0646\u064A \u0639\u0627\u064A\u0632 \u0639\u0627\u0648\u0632 \u0647\u0627\u062A \u0627\u0639\u0637\u0646\u064A \u0627\u0639\u0637\u064A\u0646\u064A \u0627\u0643\u062A\u0628 \u0645\u0645\u0643\u0646 \u0633\u0645\u062D\u062A \u0627\u062E\u062A\u0628\u0631\u0646\u064A \u0627\u0645\u062A\u062D\u0646 \u0627\u062E\u062A\u0628\u0631 \u062D\u0644 \u0627\u0633\u0627\u0644 \u0627\u0633\u0623\u0644".split(" ").map(os)),ws=t=>{let e=t;for(let a of["\u0648\u0628\u0627\u0644","\u0648\u0627\u0644","\u0641\u0627\u0644","\u0628\u0627\u0644","\u0643\u0627\u0644","\u0644\u0644","\u0627\u0644","\u0648"])if(e.startsWith(a)&&e.length-a.length>=3){e=e.slice(a.length);break}for(let a of["\u0627\u062A","\u0648\u0646","\u064A\u0646","\u0627\u0646","\u0647","\u0627"])if(e.endsWith(a)&&e.length-a.length>=3){e=e.slice(0,-a.length);break}return e},lo=t=>os(t).split(/[^ء-يa-z0-9]+/).filter(Boolean),is=t=>(t.split("-")[1]||"").startsWith("az"),Vc=globalThis.__D.Vc,d3=t=>t.type==="mcq"?String(t.options?.[t.answer]??""):t.type==="tf"?t.answer===0?"\u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u0635\u062D\u064A\u062D\u0629":"\u0627\u0644\u0639\u0628\u0627\u0631\u0629 \u062E\u0627\u0637\u0626\u0629":String(t.answer??"");function rW(){if(Vc)return Vc;let t=[],e=new Map,a=s=>{let n=Array.from(new Set(lo(s.text+" "+(s.ans||"")).filter(i=>!Tc.has(i)).map(ws)));t.push({...s,stems:n}),n.forEach(i=>e.set(i,(e.get(i)||0)+1))};for(let s of Object.keys(N)){let n=N[s],i=s.split("-")[2]?"-"+s.split("-")[2]:"";n.units.forEach((o,c)=>o.lessons.forEach((p,h)=>{let m={k:s,i:c,j:h,title:p.title,unit:o.title,subject:n.subject,grade:n.grade,mad:i};a({...m,kind:"title",text:p.title+" "+o.title}),(p.points||[]).forEach(y=>a({...m,kind:"point",text:y})),(p.qs||[]).forEach(y=>a({...m,kind:"qa",text:y.text+(y.type==="mcq",""),ans:d3(y)+(y.why&&!/^\s*الإجابة الصحيحة/.test(String(y.why))?" "+y.why:"")}))}))}return Vc={docs:t,df:e,vocab:Array.from(e.keys())},Vc}function y3(t,e){let a=rW(),s=Array.from(new Set(lo(t).filter(g=>!Tc.has(g)).map(ws))).filter(g=>g.length>=2);if(!s.length)return{same:[],other:[],qt:s};let n=a.docs.length,i=g=>Math.log(1+n/(1+(a.df.get(g)||0))),o=s.map(g=>{let z=new Map;if(z.set(g,1),g.length>=4)for(let u of a.vocab)u!==g&&u.length>=4&&(u.startsWith(g)||g.startsWith(u))&&Math.abs(u.length-g.length)<=2&&z.set(u,.7);return z}),c=s.map(i),p=c.reduce((g,z)=>g+z,0),h=s.join(" "),m=0;c.forEach((g,z)=>{g>c[m]&&(m=z)});let y=[];for(let g of a.docs){let z=g.stems,u=0,l=[];if(o.forEach((f,v)=>{let J=0;for(let A of z){let Nt=f.get(A);if(Nt&&Nt>J&&(J=Nt,Nt===1))break}J&&(u+=c[v]*J,l.push(v))}),!u)continue;let b=u/p,W=os(g.title).split(/[^ء-يa-z0-9]+/).filter(Boolean).map(ws),M=s.filter(f=>W.includes(f)).length,X=l.includes(m),G=W.includes(s[m]);if(s.length>1&&!X&&!G||s.length>1&&b<.4||s.length===1&&b<.7)continue;let q=b*12+l.length/s.length*3;g.kind==="title"&&(q*=1.3),g.kind==="qa"&&(q*=1.05),M&&(q+=M*2.4),os(g.text).includes(os(t.trim()))&&(q+=3),g.text.length>900&&(q*=.92),y.push({d:g,sc:q})}y.sort((g,z)=>z.sc-g.sc);let d=(g,z)=>{let u=new Set,l=[],b={};for(let Z of g){let W=Z.d.k+"-"+Z.d.i+"-"+Z.d.j,M=W+Z.d.kind+Z.d.text.slice(0,40);if(!u.has(M)&&!((b[W]=(b[W]||0)+1)>2)&&(u.add(M),l.push(Z),l.length>=z))break}return l},r=d(y.filter(g=>!e||g.d.grade===e),10),x=e?d(y.filter(g=>g.d.grade!==e),6):[];return{same:r,other:x,qt:s,exp:o,top:s[m]}}var Yd=(t,e)=>{let a=new Set;return e.forEach(s=>s.forEach((n,i)=>a.add(i))),t.split(/(\s+)/).map((s,n)=>lo(s).filter(o=>!Tc.has(o)).map(ws).some(o=>a.has(o))?(0,k.jsx)("mark",{children:s},n):Gt(s))};function bW(t,e){if(t.kind!=="point"||t.text.length<280)return t.text;let a=t.text.replace(/([.؟!؛])\s+/g,"$1").split(""),s=0,n=0;a.forEach((c,p)=>{let h=new Set(lo(c).map(ws)),m=e.filter(y=>h.has(y)).length;m>s&&(s=m,n=p)});let i=n>0&&a[0].length<120&&/^(الشرح|التعريف|ملخص)/.test(a[0])?a[0]+" ":"",o=i+a[n];return o.length<200&&a[n+1]&&(o+=" "+a[n+1]),(n>0&&!i?"\u2026 ":"")+(o.length>420?o.slice(0,420)+"\u2026":o)}function gW(t,e){let a=[...t.same||[],...t.other||[]];if(!a.length)return{none:!0,q:e};let s=Array.from(new Set(lo(e).filter(z=>!Tc.has(z)).map(ws))).filter(z=>z.length>=2),n=z=>{let u=os(z.d.title).split(/[^ء-يa-z0-9]+/).filter(Boolean).map(ws);return s.filter(l=>u.includes(l)).length},i=a.map((z,u)=>({r:z,i:u,t:n(z)})).sort((z,u)=>u.t-z.t||z.i-u.i).map(z=>z.r),o=t&&t.top||"",c=os(i[0].d.title).split(/[^ء-يa-z0-9]+/).filter(Boolean).map(ws),p=n(i[0])===0||(o?!c.includes(o):!1),h=os(e),m=/سؤال|اسئل|اسأل|امتحن|اختبر/.test(h),y=i[0].d,d=y.k+"-"+y.i+"-"+y.j,r=i.filter(z=>z.d.k+"-"+z.d.i+"-"+z.d.j===d),x=r.filter(z=>z.d.kind==="point").map(z=>z.d.text).slice(0,3),g=r.find(z=>z.d.kind==="qa")||i.find(z=>z.d.kind==="qa");if(m){let z=N[y.k]&&N[y.k].units[y.i]&&N[y.k].units[y.i].lessons[y.j],u=z&&(z.qs||[])[0];u&&(g={d:{k:y.k,i:y.i,j:y.j,kind:"qa",text:u.text,ans:d3(u),title:y.title,unit:y.unit,subject:y.subject,grade:y.grade,mad:y.mad,stems:[]},sc:99})}return{best:y,pts:x,qaRow:g,wantsQ:m,lk:d,weak:p}}function xW({res:t,q:e,go:a}){let s=(0,En.useMemo)(()=>gW(t,e),[t,e]);if(!s)return null;if(s.none)return(0,k.jsxs)("div",{className:"ed-card",style:{marginBottom:10,borderColor:"#f0c2c2"},children:[(0,k.jsx)("b",{children:"\u274C \u0644\u0627 \u062A\u0648\u062C\u062F \u0625\u062C\u0627\u0628\u0629 \u0645\u0624\u0643\u062F\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0633\u0624\u0627\u0644 \u0641\u064A \u0627\u0644\u0645\u0642\u0631\u0631"}),(0,k.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u062A\u064F\u0635\u0627\u063A \u0625\u062C\u0627\u0628\u0627\u062A \u0645\u0646 \u062E\u0627\u0631\u062C \u0627\u0644\u0645\u0646\u0647\u062C. \u062C\u0631\u0651\u0628 \u0635\u064A\u0627\u063A\u0629 \u0627\u0644\u0633\u0624\u0627\u0644 \u0628\u0643\u0644\u0645\u0627\u062A \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0628 (\u0627\u0633\u0645 \u0627\u0644\u062F\u0631\u0633 \u0623\u0648 \u0645\u0635\u0637\u0644\u062D \u0645\u0646\u0647) \u0644\u062A\u0638\u0647\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0645\u0646 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0631\u0633\u0645\u064A."})]});let n=s,i=n.best;if(n.weak)return(0,k.jsxs)("div",{className:"ed-card",style:{marginBottom:10,borderColor:"#f0e0b8"},children:[(0,k.jsx)("b",{children:"\u{1F50E} \u0623\u0642\u0631\u0628 \u0645\u062D\u062A\u0648\u0649 \u0645\u0637\u0627\u0628\u0642 \u0641\u064A \u0627\u0644\u0645\u0646\u0635\u0629"}),(0,k.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0647\u064A \u0623\u0642\u0631\u0628 \u0645\u0627 \u0648\u064F\u062C\u062F \u0641\u064A \u0627\u0644\u0645\u0646\u0635\u0629 \u0644\u0647\u0630\u0627 \u0627\u0644\u0633\u0624\u0627\u0644. \u0631\u0627\u062C\u0639 \u0627\u0644\u062F\u0631\u0633 \u0644\u0644\u062A\u0623\u0643\u062F \u0645\u0646 \u0645\u0637\u0627\u0628\u0642\u0629 \u0627\u0644\u0635\u064A\u0627\u063A\u0629."})]});let o=`${i.subject} \xB7 ${i.title} \xB7 ${i.unit} \xB7 ${Ya[i.grade]}${is(i.k)?" \u0627\u0644\u0623\u0632\u0647\u0631\u064A":""}`,c=()=>a({p:is(i.k)?"azsubject":"subject",g:"g"+i.grade,s:i.k.split("-")[1],mad:i.mad,open:i.i+"-"+i.j});if(n.wantsQ&&!n.qaRow)return(0,k.jsxs)("div",{className:"ed-card",style:{marginBottom:10,borderColor:"#f0e0b8"},children:[(0,k.jsx)("b",{children:"\u2139\uFE0F \u0647\u0630\u0627 \u0627\u0644\u062F\u0631\u0633 \u0644\u0627 \u064A\u062D\u062A\u0648\u064A \u0623\u0633\u0626\u0644\u0629 \u062C\u0627\u0647\u0632\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629"}),(0,k.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u062A\u064F\u0635\u0627\u063A \u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u062E\u0627\u0631\u062C \u0627\u0644\u0645\u0646\u0647\u062C. \u0627\u0644\u0634\u0631\u062D \u0648\u0627\u0644\u0646\u0642\u0627\u0637 \u0643\u0627\u0645\u0644\u0629 \u062F\u0627\u062E\u0644 \u0627\u0644\u062F\u0631\u0633\u060C \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062A\u062F\u0631\u064A\u0628\u064A\u0629 \u0645\u0648\u062C\u0648\u062F\u0629 \u0641\u064A \u062F\u0631\u0648\u0633 \u0623\u062E\u0631\u0649 \u0645\u0646 \u0627\u0644\u0645\u0627\u062F\u0629 \u0646\u0641\u0633\u0647\u0627."}),(0,k.jsx)("button",{type:"button",className:"ed-btn sm",onClick:c,children:"\u{1F4D6} \u0627\u0641\u062A\u062D \u0627\u0644\u062F\u0631\u0633 \u0643\u0627\u0645\u0644"})]});if(n.wantsQ&&n.qaRow){let p=n.qaRow.d;return(0,k.jsxs)("div",{className:"ed-card",style:{marginBottom:10,borderColor:"#bfe3c8"},children:[(0,k.jsx)("b",{children:"\u2705 \u0633\u0624\u0627\u0644 \u0645\u0646 \u0627\u0644\u0645\u0646\u0647\u062C \u0645\u0639 \u0627\u0644\u0625\u062C\u0627\u0628\u0629"}),(0,k.jsxs)("p",{style:{margin:"6px 0"},children:[(0,k.jsx)("b",{children:"\u0627\u0644\u0633\u0624\u0627\u0644:"})," ",Gt(p.text)]}),(0,k.jsxs)("p",{style:{margin:"6px 0"},children:[(0,k.jsx)("b",{children:"\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629:"})," ",Gt(p.ans||"")]}),(0,k.jsxs)("div",{className:"ed-mut ed-note",children:["\u0627\u0644\u0645\u0635\u062F\u0631: ",`${p.subject} \xB7 ${p.title} \xB7 ${p.unit} \xB7 ${Ya[p.grade]}${is(p.k)?" \u0627\u0644\u0623\u0632\u0647\u0631\u064A":""}`]}),(0,k.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>a({p:is(p.k)?"azsubject":"subject",g:"g"+p.grade,s:p.k.split("-")[1],mad:p.mad,open:p.i+"-"+p.j}),children:"\u{1F4D6} \u0627\u0641\u062A\u062D \u0627\u0644\u062F\u0631\u0633"})]})}return(0,k.jsxs)("div",{className:"ed-card",style:{marginBottom:10,borderColor:"#bfe3c8"},children:[(0,k.jsx)("b",{children:"\u2705 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0645\u0646 \u0627\u0644\u0645\u0646\u0647\u062C"}),n.pts.length>0?(0,k.jsx)("ul",{style:{margin:"6px 0"},children:n.pts.map((p,h)=>(0,k.jsx)("li",{children:Gt(p)},h))}):(0,k.jsx)("p",{style:{margin:"6px 0"},children:Gt(i.text)}),(0,k.jsxs)("div",{className:"ed-mut ed-note",children:["\u0627\u0644\u0645\u0635\u062F\u0631: ",o]}),(0,k.jsx)("button",{type:"button",className:"ed-btn sm",onClick:c,children:"\u{1F4D6} \u0627\u0641\u062A\u062D \u0627\u0644\u062F\u0631\u0633 \u0643\u0627\u0645\u0644"})]})}function Nd({go:t,user:e,sys:a}){let s=e&&/^g[123]$/.test(e.grade||"")?Number(e.grade.slice(1)):0,[n,i]=(0,En.useState)(""),[o,c]=(0,En.useState)(s),p=y=>!a||a==="az"==!!is(y.d.k),h=(0,En.useMemo)(()=>{let y=n.trim().length>=2?y3(n,o):null;if(y&&a&&(y.same=y.same.filter(p),y.other=y.other.filter(p),a==="az"&&y.same.length+y.other.length===0)){let d=y3(n,o);y.fb=d.same.concat(d.other).filter(r=>!is(r.d.k)).slice(0,4)}return y},[n,o,a]),m=(y,d)=>{let r=y.d;return(0,k.jsxs)("div",{className:"sr-card",children:[(0,k.jsxs)("div",{className:"sr-meta",children:[r.subject," \xB7 ",Ya[r.grade],is(r.k)?" \u0627\u0644\u0623\u0632\u0647\u0631\u064A":""," \xB7 ",r.unit]}),(0,k.jsx)("div",{className:"sr-lt",children:Gt(r.title)}),r.kind==="qa"?(0,k.jsxs)(k.Fragment,{children:[(0,k.jsxs)("p",{className:"sr-q",children:[(0,k.jsx)("b",{children:"\u0633\u0624\u0627\u0644:"})," ",Yd(r.text,h.exp)]}),(0,k.jsxs)("p",{className:"sr-a",children:[(0,k.jsx)("b",{children:(r.ans||"").startsWith("\u0627\u0644\u0639\u0628\u0627\u0631\u0629 ")?"\u0627\u0644\u062D\u0643\u0645:":"\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629:"})," ",Yd(r.ans||"",h.exp)]})]}):r.kind==="title"?(0,k.jsx)("p",{className:"ed-mut ed-note",children:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062F\u0631\u0633 \u064A\u0637\u0627\u0628\u0642 \u0628\u062D\u062B\u0643."}):(0,k.jsx)("p",{className:"sr-p",children:Yd(bW(r,h.qt),h.exp)}),(0,k.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>t({p:is(r.k)?"azsubject":"subject",g:"g"+r.grade,s:r.k.split("-")[1],mad:r.mad,open:r.i+"-"+r.j}),children:"\u{1F4D6} \u0627\u0641\u062A\u062D \u0627\u0644\u062F\u0631\u0633"})]},d)};return(0,k.jsxs)("div",{className:"ed-card",children:[a==="az"?(0,k.jsx)("b",{children:"\u{1F50E} \u0627\u0633\u0623\u0644 \u0627\u0644\u0645\u0646\u0647\u062C \u0627\u0644\u0623\u0632\u0647\u0631\u064A: \u0627\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u062F\u0631\u0648\u0633 \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629"}):a==="moe"?(0,k.jsx)("b",{children:"\u{1F50E} \u0627\u0633\u0623\u0644 \u0645\u0646\u0647\u062C \u0627\u0644\u0648\u0632\u0627\u0631\u0629: \u0627\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u062F\u0631\u0648\u0633 \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629"}):(0,k.jsx)("b",{children:"\u{1F50E} \u0627\u0633\u0623\u0644 \u0627\u0644\u0645\u0646\u0647\u062C: \u0627\u0628\u062D\u062B \u0641\u064A \u0627\u0644\u062F\u0631\u0648\u0633 \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629"}),(0,k.jsx)("input",{className:"ed-search",type:"search",value:n,onChange:y=>i(y.target.value),placeholder:a==="az"?"\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0641\u064A \u0627\u0644\u0645\u0646\u0647\u062C \u0627\u0644\u0623\u0632\u0647\u0631\u064A\u060C \u0645\u062B\u0627\u0644: \u0634\u0631\u0648\u0637 \u0648\u062C\u0648\u0628 \u0627\u0644\u0632\u0643\u0627\u0629":a==="moe"?"\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0641\u064A \u0645\u0646\u0647\u062C \u0627\u0644\u0648\u0632\u0627\u0631\u0629\u060C \u0645\u062B\u0627\u0644: \u0642\u0627\u0646\u0648\u0646 \u0646\u064A\u0648\u062A\u0646 \u0627\u0644\u062B\u0627\u0646\u064A":"\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0623\u0648 \u0643\u0644\u0645\u0627\u062A \u0645\u0646 \u0627\u0644\u062F\u0631\u0633\u060C \u0645\u062B\u0627\u0644: \u0634\u0631\u0648\u0637 \u0648\u062C\u0648\u0628 \u0627\u0644\u0632\u0643\u0627\u0629 \u0623\u0648 \u0642\u0627\u0646\u0648\u0646 \u0646\u064A\u0648\u062A\u0646","aria-label":"\u0627\u0628\u062D\u062B \u0641\u064A \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0646\u0635\u0629"}),(0,k.jsx)("div",{className:"ed-tabs",children:[[0,"\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641"],[1,"\u0627\u0644\u0623\u0648\u0644"],[2,"\u0627\u0644\u062B\u0627\u0646\u064A"],[3,"\u0627\u0644\u062B\u0627\u0644\u062B"]].map(([y,d])=>(0,k.jsx)("button",{type:"button",className:o===y?"on":"",onClick:()=>c(y),children:d},y))}),h&&(0,k.jsx)(xW,{res:h,q:n,go:t}),!h&&(0,k.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0628\u062D\u062B \u062F\u0627\u062E\u0644 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0646\u0635\u0629 \u0641\u0642\u0637 (\u0634\u0631\u0648\u062D \u0648\u0623\u0633\u0626\u0644\u0629 \u0648\u0625\u062C\u0627\u0628\u0627\u062A\u0647\u0627)\u060C \u0648\u0627\u0644\u0646\u062A\u0627\u0626\u062C \u0627\u0644\u0623\u0642\u0631\u0628 \u0644\u0635\u0641\u0643 \u062A\u0638\u0647\u0631 \u0623\u0648\u0644\u064B\u0627. \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A \u0647\u0648 \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A."}),h&&h.same.length===0&&h.other.length===0&&!(h.fb&&h.fb.length)&&(0,k.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629 \u0641\u064A \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0645\u0646\u0635\u0629. \u062C\u0631\u0651\u0628 \u0635\u064A\u0627\u063A\u0629 \u0623\u0642\u0635\u0631 \u0623\u0648 \u0643\u0644\u0645\u0627\u062A \u0623\u0642\u0644."}),h&&h.same.map(m),h&&h.other.length>0&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"sr-sep",children:"\u0646\u062A\u0627\u0626\u062C \u0645\u0646 \u0635\u0641\u0648\u0641 \u0623\u062E\u0631\u0649"}),h.other.map((y,d)=>m(y,100+d))]}),h&&h.fb&&h.fb.length>0&&(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)("div",{className:"sr-sep",children:"\u0645\u0646 \u0645\u0646\u0647\u062C \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u2014 \u0645\u0648\u0627\u062F \u0645\u0634\u062A\u0631\u0643\u0629"}),(0,k.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0645\u0648\u0636\u0648\u0639 \u062F\u0647 \u0645\u0634 \u0645\u0648\u062C\u0648\u062F \u0641\u064A \u0645\u0646\u0647\u062C \u0627\u0644\u0623\u0632\u0647\u0631\u060C \u0648\u0627\u0644\u0646\u062A\u0627\u064A\u062C \u062F\u064A \u0645\u0646 \u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u0644\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u0645\u0634\u062A\u0631\u0643\u0629."}),h.fb.map((y,d)=>m(y,200+d))]})]})}var m3=t=>"https://www.youtube.com/playlist?list="+t,l3=globalThis.__D.l3;var Md=globalThis.__D.Md;var zW=(()=>{let t={};for(let e of Md)!e||!e.s||!e.u||(t[e.s]=t[e.s]||[]).push(e);for(let e of Object.keys(t))t[e].sort((a,s)=>s.y-a.y||a.g.localeCompare(s.g,"ar"));return t})(),fc=t=>zW[t]||[],ZW=(()=>{let t={};for(let e of Md){if(!e||!e.u)continue;let a="g"+(e.gn||3);(t[a]=t[a]||[]).push(e)}for(let e of Object.keys(t))t[e].sort((a,s)=>s.y-a.y||a.sn.localeCompare(s.sn,"ar"));return t})(),u3=t=>ZW[t]||[];var GW=globalThis.__D.GW,r3=GW.filter(t=>!/mtrl\.azhar\.gov\.eg|azhar\.eg/i.test(t.u||""));var WW=(()=>{let t={};for(let e of r3)!e||!e.s||!e.u||!e.t||(t[e.s]=t[e.s]||[]).push(e);return t})(),Lc=t=>WW[t]||[];var Z3=_(ne());var qd=globalThis.__D.qd,b3=globalThis.__D.b3;var R=_(Yt()),XW=globalThis.__D.XW,G3=(0,R.jsxs)("p",{className:"ed-note",style:{background:"#fff5e6",border:"1px solid #e0b070",borderRadius:10,padding:"8px 12px",fontWeight:700,color:"#7a4a00",margin:"6px 0 10px"},children:["\u26A0\uFE0F ",XW]}),g3=t=>t===1?"1 \u0648\u0631\u0642\u0629":t===2?"\u0648\u0631\u0642\u062A\u0627\u0646":t>=3&&t<=10?t+" \u0648\u0631\u0642\u0627\u062A":t+" \u0648\u0631\u0642\u0629",x3=t=>{let e=t.n||"";return e.includes("\u0645\u0647\u064A\u0651\u0623\u0629")||e.includes("\u0627\u0644\u0625\u0639\u0627\u0642\u0629")},z3=({r:t})=>(0,R.jsxs)("div",{className:"ed-book",children:[(0,R.jsxs)("div",{className:"grow",children:[(0,R.jsxs)("b",{children:[t.g," \xB7 ",(0,R.jsx)("bdi",{dir:"ltr",children:t.y})," \xB7 ",t.r]}),t.vl&&(0,R.jsx)("span",{className:"ed-tag",children:t.vl}),t.n&&(0,R.jsx)("div",{className:"ed-mut ed-note",children:t.n})]}),(0,R.jsx)("a",{className:"ed-btn sm",href:t.u,target:"_blank",rel:"noreferrer",children:"\u0627\u0644\u0648\u0631\u0642\u0629"}),t.a&&(0,R.jsx)("a",{className:"ed-btn sm ghost",href:t.a,target:"_blank",rel:"noreferrer",children:"\u0627\u0644\u0625\u062C\u0627\u0628\u0629"})]}),W3=({rows:t,title:e})=>{let a=t.filter(n=>!x3(n)),s=t.filter(n=>x3(n));return(0,R.jsxs)("div",{className:"ed-card",children:[(0,R.jsxs)("b",{children:["\u{1F4C4} ",e," (",g3(t.length),")"]}),(0,R.jsx)("p",{className:"ed-mut ed-note",children:"\u0623\u0648\u0631\u0627\u0642 \u0631\u0633\u0645\u064A\u0629 \u0645\u0646 \u0645\u0648\u0642\u0639 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645\u060C \u062A\u064F\u0641\u062A\u062D \u0639\u0644\u0649 \u0645\u0635\u062F\u0631\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A."}),t.length===0&&(0,R.jsx)("p",{className:"ed-miss",children:"\u0645\u0641\u064A\u0634 \u0623\u0648\u0631\u0627\u0642 \u0631\u0633\u0645\u064A\u0629 \u0645\u0646\u0634\u0648\u0631\u0629 \u0644\u0644\u0645\u0627\u062F\u0629 \u062F\u064A \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629 \u0644\u062D\u062F \u0627\u0644\u0622\u0646. \u0645\u0634 \u0628\u0646\u062D\u0637 \u0645\u062D\u062A\u0648\u0649 \u063A\u064A\u0631 \u0631\u0633\u0645\u064A \u0628\u062F\u0627\u0644\u0647\u0627."}),a.map((n,i)=>(0,R.jsx)(z3,{r:n},"r"+i)),s.length>0&&(0,R.jsxs)(R.Fragment,{children:[(0,R.jsxs)("div",{className:"sum-utitle",style:{marginTop:10},children:["\u267F \u0646\u0633\u062E \u0645\u0647\u064A\u0651\u0623\u0629 \u0644\u0630\u0648\u064A \u0627\u0644\u0627\u062D\u062A\u064A\u0627\u062C\u0627\u062A ",(0,R.jsx)("span",{className:"sum-ucount",children:g3(s.length)})]}),s.map((n,i)=>(0,R.jsx)(z3,{r:n},"a"+i))]})]})},Td=({s:t,g:e,back:a})=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(YW,{back:a}),(0,R.jsxs)("h2",{className:"ed-h2",children:[t.icon," ",t.name," ",(0,R.jsxs)("small",{className:"ed-mut",children:["\xB7 ",e.short]})]}),G3]}),YW=({back:t})=>(0,R.jsx)("button",{type:"button",className:"ed-back",onClick:t,children:"\u2190 \u0631\u062C\u0648\u0639"}),Vd=globalThis.__D.Vd,NW=globalThis.__D.NW,MW=globalThis.__D.MW,qW=({b:t})=>(0,R.jsxs)("div",{className:"ed-book",children:[(0,R.jsxs)("div",{className:"grow",children:[(0,R.jsx)("b",{children:t.t}),(0,R.jsx)("div",{className:"ed-mut ed-note",children:t.a||t.src||""})]}),(0,R.jsx)("a",{className:"ed-btn sm",href:t.u,target:"_blank",rel:"noreferrer",children:"\u0641\u062A\u062D"})]}),fd=({match:t,need:e,missNote:a})=>{let s=Lc("g3-all").filter(n=>t.some(i=>(n.t||"").includes(i))&&(!e||(n.t||"").includes(e)));return(0,R.jsxs)("div",{className:"ed-card",children:[(0,R.jsx)("b",{children:"\u{1F4D6} \u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0627\u0644\u0631\u0633\u0645\u064A"}),s.map((n,i)=>(0,R.jsx)(qW,{b:n},i)),s.length===0&&(0,R.jsx)("p",{className:"ed-miss",children:a||"\u0645\u0641\u064A\u0634 \u0643\u062A\u0627\u0628 \u0645\u062F\u0631\u0633\u064A \u0631\u0633\u0645\u064A \u0645\u062A\u062D\u0642\u0642 \u0645\u0646\u0647 \u0644\u0644\u0645\u0627\u062F\u0629 \u062F\u064A \u0644\u062D\u062F \u0627\u0644\u0622\u0646\u060C \u0648\u0645\u0634 \u0628\u0646\u062D\u0637 \u0644\u064A\u0646\u0643 \u063A\u064A\u0631 \u0645\u062A\u062D\u0642\u0642."}),(0,R.jsx)("p",{className:"ed-mut ed-note",children:MW})]})},X3=()=>G3,Y3=()=>(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(fd,{match:["\u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u062F\u064A\u0646\u064A\u0629"]}),(0,R.jsx)(Ld,{what:"\u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u062F\u064A\u0646\u064A\u0629"})]}),Ld=({what:t})=>(0,R.jsxs)("div",{className:"ed-card",children:[(0,R.jsx)("b",{children:"\u{1F4D1} \u0645\u062D\u062A\u0648\u064A\u0627\u062A \u0648\u0645\u0644\u062E\u0635\u0627\u062A \u0627\u0644\u062F\u0631\u0648\u0633"}),(0,R.jsxs)("p",{className:"ed-mut ed-note",children:["\u0645\u0644\u062E\u0635\u0627\u062A \u062F\u0631\u0648\u0633 ",t," \u0644\u0633\u0647 \u0645\u0634 \u0645\u0646\u0634\u0648\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629\u060C \u0648\u0645\u0634 \u0628\u0646\u0643\u062A\u0628 \u0645\u062D\u062A\u0648\u0649 \u0645\u0646 \u0639\u0646\u062F\u0646\u0627 \u0648\u0646\u0642\u062F\u0651\u0645\u0647 \u0643\u0623\u0646\u0647 \u0631\u0633\u0645\u064A. \u0627\u0644\u0645\u062A\u0627\u062D \u062F\u0644\u0648\u0642\u062A\u064A: \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A \u0627\u0644\u0631\u0633\u0645\u064A (\u0644\u064A\u0646\u0643 \u0645\u0628\u0627\u0634\u0631 \u0641\u0648\u0642) \u0648\u0623\u0631\u0634\u064A\u0641 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645\u064A. \u0623\u0648\u0644 \u0645\u0627 \u0646\u062C\u0647\u0651\u0632 \u0645\u0644\u062E\u0635\u0627\u062A \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0643\u062A\u0627\u0628 \u0647\u0646\u0636\u064A\u0641\u0647\u0627 \u0647\u0646\u0627 \u0628\u0646\u0641\u0633 \u062A\u0631\u062A\u064A\u0628 \u0628\u0627\u0642\u064A \u0627\u0644\u0645\u0648\u0627\u062F."]})]});function N3({g:t,s:e,back:a}){let[s,n]=(0,Z3.useState)("fr"),i=qd[s]||[];return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Td,{s:e,g:t,back:a}),(0,R.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u062C\u0646\u0628\u064A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 \u0628\u062A\u062A\u062D\u062F\u062F \u062D\u0633\u0628 \u0627\u0644\u0644\u064A \u0627\u0644\u0637\u0627\u0644\u0628 \u0628\u064A\u062F\u0631\u0633\u0647\u060C \u0641\u0627\u062E\u062A\u0627\u0631 \u0644\u063A\u062A\u0643 \u062A\u0634\u0648\u0641 \u0623\u0631\u0634\u064A\u0641\u0647\u0627 \u0627\u0644\u0631\u0633\u0645\u064A."}),(0,R.jsx)("div",{className:"ed-row",style:{flexWrap:"wrap",gap:8},children:Vd.map(([o,c])=>{let p=(qd[o]||[]).length;return(0,R.jsxs)("button",{type:"button",className:"ed-btn "+(s===o?"":"ghost"),onClick:()=>n(o),children:[c," ",(0,R.jsxs)("small",{children:["(",p,")"]})]},o)})}),(0,R.jsx)(fd,{match:[NW[s]],need:"\u062B\u0627\u0646\u064A\u0629",missNote:"\u0645\u0641\u064A\u0634 \u0643\u062A\u0627\u0628 \u0645\u062F\u0631\u0633\u064A \u0631\u0633\u0645\u064A \u0645\u062A\u062D\u0642\u0642 \u0645\u0646\u0647 \u0644\u0644\u063A\u0629 \u062F\u064A \u0644\u062D\u062F \u0627\u0644\u0622\u0646."}),(0,R.jsx)(Ld,{what:"\u0627\u0644\u0644\u063A\u0629 \u0627\u0644\u0623\u062C\u0646\u0628\u064A\u0629 \u0627\u0644\u062B\u0627\u0646\u064A\u0629 ("+(Vd.find(o=>o[0]===s)||["",""])[1]+")"}),(0,R.jsx)(W3,{rows:i,title:"\u0623\u0648\u0631\u0627\u0642 "+(Vd.find(o=>o[0]===s)||["",""])[1]+" \u0627\u0644\u0631\u0633\u0645\u064A\u0629"})]})}function M3({g:t,s:e,back:a}){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Td,{s:e,g:t,back:a}),(0,R.jsxs)("div",{className:"ed-card",children:[(0,R.jsx)("b",{children:"\u{1F3C3} \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629"}),(0,R.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u0631\u064A\u0627\u0636\u064A\u0629 \u0645\u0627\u062F\u0629 \u0639\u0645\u0644\u064A\u0629 \u0646\u062C\u0627\u062D \u0648\u0631\u0633\u0648\u0628\u060C \u0648\u0645\u0641\u064A\u0634 \u0644\u0647\u0627 \u0627\u0645\u062A\u062D\u0627\u0646 \u062A\u062D\u0631\u064A\u0631\u064A \u0641\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u0627\u0644\u0639\u0627\u0645\u0629\u060C \u0641\u0645\u0641\u064A\u0634 \u0623\u0631\u0634\u064A\u0641 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0644\u0627 \u0643\u062A\u0627\u0628 \u0645\u062F\u0631\u0633\u064A \u0646\u0631\u0641\u0639\u0647 \u0647\u0646\u0627. \u0627\u0644\u062A\u0642\u064A\u064A\u0645 \u0628\u064A\u0643\u0648\u0646 \u0645\u0646 \u0627\u0644\u0645\u062F\u0631\u0633\u0629 \u0639\u0644\u0649 \u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u0627\u0644\u0623\u0646\u0634\u0637\u0629 \u0627\u0644\u0639\u0645\u0644\u064A\u0629."}),(0,R.jsx)("p",{className:"ed-mut ed-note",children:"\u0645\u0628\u0646\u062D\u0637\u0634 \u0645\u062D\u062A\u0648\u0649 \u0645\u0635\u0637\u0646\u0639 \u0623\u0648 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u063A\u064A\u0631 \u0631\u0633\u0645\u064A\u0629 \u0644\u0644\u0645\u0627\u062F\u0629 \u062F\u064A. \u0627\u0644\u0644\u064A \u0628\u064A\u062E\u0635 \u0627\u0644\u0637\u0627\u0644\u0628: \u0627\u0644\u062D\u0636\u0648\u0631 \u0648\u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u0641\u064A \u062D\u0635\u0635 \u0627\u0644\u0646\u0634\u0627\u0637 \u0627\u0644\u0631\u064A\u0627\u0636\u064A \u0628\u0627\u0644\u0645\u062F\u0631\u0633\u0629."})]})]})}function q3({g:t,s:e,back:a}){return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(Td,{s:e,g:t,back:a}),(0,R.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u0648\u0637\u0646\u064A\u0629 \u0645\u0627\u062F\u0629 \u0646\u062C\u0627\u062D \u0648\u0631\u0633\u0648\u0628\u060C \u0648\u0627\u0644\u0645\u062A\u0627\u062D \u0639\u0644\u064A\u0647\u0627 \u0647\u0646\u0627 \u0623\u0631\u0634\u064A\u0641 \u0627\u0644\u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u0631\u0633\u0645\u064A\u0629 \u0628\u0633."}),(0,R.jsx)(fd,{match:["\u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u0648\u0637\u0646\u064A\u0629"]}),(0,R.jsx)(Ld,{what:"\u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u0648\u0637\u0646\u064A\u0629"}),(0,R.jsx)(W3,{rows:b3,title:"\u0623\u0648\u0631\u0627\u0642 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u0648\u0637\u0646\u064A\u0629 \u0627\u0644\u0631\u0633\u0645\u064A\u0629"})]})}var Rc=globalThis.__D.Rc,V3=globalThis.__D.V3,VW=globalThis.__D.VW,TW=t=>{let e=t;for(let[a,s]of VW)e=e.replace(a,s);return e=e.replace(/\s+\)/g,")").replace(/\)\s*\(/g,") (").replace(/\)(?=[؀-ۿ])/g,") "),e.replace(/\s{2,}/g," ").trim()},fW=t=>V3.filter(e=>t.includes(e))[0]||"",LW=t=>{let e=t;for(let a of V3)e=e.split("(\u0628\u0627\u0644\u0644\u063A\u0629 "+a+")").join(""),e=e.split("(\u0628"+a+")").join(""),e=e.split("("+a+")").join(""),e=e.split("\u0628\u0627\u0644\u0644\u063A\u0629 "+a).join(""),e=e.split("\u0628"+a).join(""),e=e.split(a).join("");return e.replace(/\(\s*\)/g,"").replace(/\(ب\)/g,"").replace(/\sب\s*\(/g," (").replace(/\sب\s*$/g,"").replace(/\s+/g," ").replace(/\s*-\s*$/,"").replace(/^[\s\-]+/,"").trim()},RW=t=>{let e=fW(t);return e?/باللغة|\(ب/.test(t)?e+" (\u0646\u0633\u062E\u0629 \u0628\u0627\u0644\u0644\u063A\u0629)":e:""},IW=t=>{let e=t.map(i=>({...i,t:TW(i.t)})),a={},s=[];for(let i of e){let o=LW(i.t)||i.t;a[o]||(a[o]=[],s.push(o)),a[o].push(i)}let n=[];for(let i of s){let o=a[i],c=o.map(h=>RW(h.t));if(o.length>=2&&c.every(h=>!!h)&&new Set(c).size===c.length)n.push({t:i,opts:o.map((h,m)=>({n:c[m],u:String(h.u||"")}))});else for(let h of o)n.push(h)}return n};;var Rd=t=>Rc[t]||[];var Ic=globalThis.__D.Ic;var T3=globalThis.__D.T3;var f3=globalThis.__D.f3;var cs=typeof window<"u"&&window.__OFFA?window.__OFFA:{};var L3=globalThis.__D.L3,Qn=globalThis.__D.Qn,R3=(t,e)=>cs[`pdfpages/${t}/${String(e).padStart(3,"0")}.jpg`]||"";;var Id=_(ne());var Wt=_(Yt()),I3=({back:t,go:e})=>{let[a,s]=Id.default.useState("\u0648\u0632\u0627\u0631\u0629"),n=m=>m.g.includes("\u0627\u0644\u0623\u0632\u0647\u0631\u064A"),i=pc.filter(m=>a==="\u0623\u0632\u0647\u0631\u064A"===n(m)),o=Array.from(new Set(i.map(m=>m.g))),[c,p]=Id.default.useState(""),h=c?i.filter(m=>m.g===c):i;return(0,Wt.jsxs)(Wt.Fragment,{children:[t&&(0,Wt.jsx)("button",{type:"button",className:"ed-back",onClick:t,children:"\u2190 \u0631\u062C\u0648\u0639"}),(0,Wt.jsx)("h2",{className:"ed-h2",children:"\u{1F4DD} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A"}),(0,Wt.jsx)("p",{className:"ed-mut ed-note",children:"\u0643\u0644 \u0641\u0648\u0644\u062F\u0631 \u0641\u064A\u0647 \u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u062A\u062D\u062A\u0647\u0627 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629 (\u0644\u0648 \u0645\u062A\u0627\u062D\u0629)\u060C \u0628\u062A\u0641\u062A\u062D \u062C\u0648\u0647 \u0627\u0644\u0645\u0646\u0635\u0629 \u0648\u062A\u0642\u0644\u0628 \u0627\u0644\u0635\u0641\u062D\u0627\u062A \u0628\u0627\u0644\u0633\u062D\u0628\u060C \u0648\u062A\u0642\u062F\u0631 \u062A\u062D\u0645\u0651\u0644 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0643\u0644 \u0648\u0627\u062D\u062F \u0644\u0648\u062D\u062F\u0647."}),(0,Wt.jsxs)("div",{className:"ed-row",style:{gap:8,flexWrap:"wrap",margin:"10px 0 6px"},children:[(0,Wt.jsx)("button",{type:"button",className:"ed-btn"+(a==="\u0648\u0632\u0627\u0631\u0629"?" on":""),onClick:()=>{s("\u0648\u0632\u0627\u0631\u0629"),p("")},children:"\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645"}),(0,Wt.jsx)("button",{type:"button",className:"ed-btn"+(a==="\u0623\u0632\u0647\u0631\u064A"?" on":""),onClick:()=>{s("\u0623\u0632\u0647\u0631\u064A"),p("")},children:"\u{1F54C} \u0627\u0644\u0623\u0632\u0647\u0631\u064A"})]}),o.length>1&&(0,Wt.jsxs)("div",{className:"ed-row",style:{gap:8,flexWrap:"wrap",margin:"10px 0 14px"},children:[(0,Wt.jsx)("button",{type:"button",className:"ed-btn sm"+(c===""?" on":""),onClick:()=>p(""),children:"\u0643\u0644 \u0627\u0644\u0635\u0641\u0648\u0641"}),o.map(m=>(0,Wt.jsx)("button",{type:"button",className:"ed-btn sm"+(c===m?" on":""),onClick:()=>p(m),children:m},m))]}),h.length>0?(0,Wt.jsx)("div",{className:"ed-grid",children:h.map((m,y)=>(0,Wt.jsx)("div",{className:"ed-card",children:(0,Wt.jsxs)("div",{className:"ed-row",style:{justifyContent:"space-between",gap:10,flexWrap:"wrap"},children:[(0,Wt.jsxs)("div",{className:"grow",children:[(0,Wt.jsxs)("b",{children:["\u{1F4C1} ",Un(m)]}),(0,Wt.jsx)("div",{className:"ed-mut ed-note",children:m.qo?"\u0648\u0631\u0642\u0629 \u0623\u0633\u0626\u0644\u0629 \u0641\u0642\u0637 (\u0628\u062F\u0648\u0646 \u0625\u062C\u0627\u0628\u0629 \u0646\u0645\u0648\u0630\u062C\u064A\u0629)":m.a?"\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u062A\u062D\u062A\u0647\u0627 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629":"\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \xB7 \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u0642\u0631\u064A\u0628\u0627\u064B"})]}),(0,Wt.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>e({p:"pdf",u:m.f,a:m.a,pend:!m.a&&!m.qo,t:Un(m)}),children:"\u0627\u0641\u062A\u062D \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"})]})},y))}):(0,Wt.jsx)("p",{className:"ed-miss",children:"\u0645\u0641\u064A\u0634 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u0636\u0627\u0641\u0629 \u0644\u062D\u062F \u0627\u0644\u0622\u0646."})]})};var v3=globalThis.__D.v3;var vW=globalThis.__D.vW,vd=globalThis.__D.vd;;var w=_(Yt()),jd=_(ne()),Sc=!1,kW=({m:t})=>{let[e,a]=(0,V.useState)(0),s="\u0646\u0645\u0648\u0630\u062C \u0627\u0633\u062A\u0631\u0634\u0627\u062F\u064A \u0631\u0633\u0645\u064A \u0645\u0646 \u0645\u0648\u0642\u0639 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645 (\u0645\u0634 \u0627\u0645\u062A\u062D\u0627\u0646 \u0633\u0646\u0629 \u0633\u0627\u0628\u0642\u0629)";if(!t.opts||!t.opts.length)return(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:t.t}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:s})]}),(0,w.jsx)(Ht,{href:t.u,children:"\u0641\u062A\u062D"})]});let n=t.opts[Math.min(e,t.opts.length-1)]||t.opts[0];return(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:t.t}),(0,w.jsxs)("div",{className:"ed-mut ed-note",children:[s," \xB7 \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0644\u063A\u0629"]}),(0,w.jsx)("select",{value:e,onChange:i=>a(Number(i.target.value)),"aria-label":"\u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0644\u063A\u0629",style:{marginTop:8,padding:"7px 10px",borderRadius:10,border:"1.5px solid var(--line)",fontFamily:"inherit",fontSize:14,background:"#fff",color:"var(--ink)",maxWidth:"100%"},children:t.opts.map((i,o)=>(0,w.jsx)("option",{value:o,children:i.n},o))})]}),(0,w.jsx)(Ht,{href:n.u,children:"\u0641\u062A\u062D"})]})},k3=t=>t===1?"1 \u0648\u0631\u0642\u0629":t===2?"\u0648\u0631\u0642\u062A\u0627\u0646":t>=3&&t<=10?t+" \u0648\u0631\u0642\u0627\u062A":t+" \u0648\u0631\u0642\u0629",Jc=({href:t,children:e})=>typeof navigator<"u"&&navigator.onLine===!1?(0,w.jsx)("span",{className:"ed-mut",children:"\u0647\u0630\u0627 \u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u064A\u062D\u062A\u0627\u062C \u0625\u0646\u062A\u0631\u0646\u062A"}):(0,w.jsxs)("span",{className:"ed-row",style:{gap:6},children:[(0,w.jsx)(id,{}),(0,w.jsx)("a",{className:"ed-btn sm",href:t,target:"_blank",rel:"noopener noreferrer",children:e})]}),Ds=t=>{let e=N[t];return e?e.units.filter(a=>Sc||a.term!==2).reduce((a,s)=>a+s.lessons.length,0):0};var Od=t=>{let e=N[t];return e?e.units.reduce((a,s)=>a+s.lessons.reduce((n,i)=>n+(i.qs?i.qs.length:0),0),0)+(e.final?e.final.qs.length:0):0},S3=Object.keys(N).reduce((t,e)=>t+Ds(e),0),SW=t=>{let e=N[t];return e?e.units.flatMap((a,s)=>a.lessons.map((n,i)=>t+"-"+s+"-"+i)):[]},Kd=(t,e)=>{let a=SW(t);return a.length?Math.round(100*a.filter(s=>e(s)).length/a.length):0},na=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5),An=t=>{t=[...t];for(let e=t.length-1;e>0;e--){let a=Math.floor(Math.random()*(e+1));[t[e],t[a]]=[t[a],t[e]]}return t},Jd=t=>String(Math.floor(Math.max(0,t)/60)).padStart(2,"0")+":"+String(Math.floor(Math.max(0,t)%60)).padStart(2,"0"),Fs=t=>Et.find(e=>e.id===t),Pn=globalThis.__D.Pn,j3=t=>sa.find(e=>e.id===t),Dc=t=>t===1?"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644":"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u062B\u0627\u0646\u064A",kd=globalThis.__D.kd,J3=globalThis.__D.J3;function vc(t,e){let[a,s,n]=Xu(t,e),i=(0,V.useRef)(a);i.current=a;let o=n==null?!0:typeof n=="boolean"?n:!!(n&&n.ready);return[a,c=>{o&&s(c)},o]}function O3(){let[t,e,a]=vc("edu.auth.v1",{users:[],cur:null,dark:!1}),[s,n,i]=vc("edu.data.v1",{}),[o,c,p]=vc("edu.custom.v1",{lessons:[],removed:[],books:[]}),[h,m,y]=vc("edu.music.off.v2",!0),[d,r]=(0,V.useState)(Nc()?[{p:"home"},{p:"owner"}]:[{p:"home"}]),x=d[d.length-1];(0,V.useEffect)(()=>{try{window.history.replaceState({stack:[{p:"home"}]},"")}catch{}let U=ot=>{let S=ot&&ot.state&&Array.isArray(ot.state.stack)?ot.state.stack:null;r(rt=>S&&S.length?S:rt.length>1?rt.slice(0,-1):rt),window.scrollTo(0,0)};return window.addEventListener("popstate",U),()=>window.removeEventListener("popstate",U)},[]),V.default.useEffect(()=>{let U=ot=>{try{g({p:"pdf",u:ot.detail.u,t:ot.detail.t})}catch{}};return window.addEventListener("ry-pdf",U),()=>window.removeEventListener("ry-pdf",U)},[]),V.default.useEffect(()=>{try{let U=/^#\/lesson\/([^\/]+)\/(\d+)-(\d+)$/.exec(window.location.hash||"");if(!U)return;let ot=decodeURIComponent(U[1]),S=+U[2],rt=+U[3],Jt=N[ot];Jt&&Jt.units&&Jt.units[S]&&Jt.units[S].lessons&&Jt.units[S].lessons[rt]&&g({p:"subject",g:ot.split("-")[0],s:ot,open:S+"-"+rt})}catch{}},[]);let g=U=>{let ot=[...d,U];try{window.history.pushState({stack:ot},"")}catch{}r(ot),window.scrollTo(0,0)},z=()=>{if(d.length>1)try{window.history.back()}catch{r(d.slice(0,-1))}},u=(U={p:"home"})=>{try{window.history.pushState({stack:[U]},"")}catch{}r([U]),window.scrollTo(0,0)};(0,V.useEffect)(()=>{if(x.p==="owner")return;let U=x.s?"/"+x.g+"-"+x.s+(x.mad||""):x.g?"/"+x.g:"";bd("/"+x.p+U,"\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629")},[x.p,x.g,x.s,x.mad]);let[l,b]=(0,V.useState)(!1),[Z,W]=(0,V.useState)(""),M=U=>{W(U),setTimeout(()=>W(""),3500)},X=t.users.find(U=>U.id===t.cur)||null,G=X?{...J3,...s[X.id]||{}}:J3,q=U=>{X&&n({...s,[X.id]:{...G,...U}})},f=(0,V.useMemo)(()=>[..._r,...o.lessons].filter(U=>!o.removed.includes(U.id)),[o]),v=U=>(G.prog[U]?.best??-1)>=60,J=(U,ot=[],S,rt={})=>{let Jt=S||G.prog,E=Object.values(Jt).filter(se=>se.best>=60).length,L=G.xp+U,ct=new Set([...G.badges,...ot]);L>=100&&ct.add("xp100"),L>=500&&ct.add("xp500"),E>=3&&ct.add("unit3"),E>=10&&ct.add("unit10"),q({xp:L,prog:Jt,badges:[...ct],...rt})};(0,V.useEffect)(()=>{if(!a||!i)return;let U=L=>L&&typeof L.id=="string"&&(L.id.startsWith("demo-")||L.id.startsWith("guest-")),ot=t.users.filter(L=>!U(L)),S=t.users.some(L=>U(L)&&(L.contact!==void 0||L.pass!==void 0));if(ot.length===0&&!S)return;let rt=t.users.filter(U).map(L=>({id:L.id,name:L.name,grade:L.grade||"g1",role:L.role||"student"})),Jt=t.cur,E=ot.find(L=>L.id===t.cur);if(E){rt.some(ct=>ct.id==="guest-student")||rt.push({id:"guest-student",name:"\u0637\u0627\u0644\u0628 (\u0636\u064A\u0641)",grade:E.grade||"g1",role:"student"});let L={...s};L[E.id]&&(L["guest-student"]||(L["guest-student"]=L[E.id]),delete L[E.id]),n(L),Jt="guest-student"}Jt&&!rt.some(L=>L.id===Jt)&&(Jt=null),e({...t,users:rt,cur:Jt})},[a,i]);let A={auth:t,user:X,me:G,data:s,custom:o,setCustom:c,lessons:f,isDone:v,go:g,back:z,home:u,say:M,award:J,saveMe:q,route:x},Nt=t.dark,oa=[["\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629","home",{p:"home"}],["\u0627\u0644\u0635\u0641\u0648\u0641","grades",{p:"grades"}],["\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A","examp",{p:"examp"}],["\u0644\u0648\u062D\u062A\u064A","dash",{p:"dash"}]];return X?.role==="teacher"&&oa.push(["\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645","admin",{p:"admin"}]),(0,w.jsxs)("div",{className:"ed"+(Nt?" dark":""),dir:"rtl",lang:"ar",children:[(0,w.jsx)("div",{className:"ed-ticker",role:"note",tabIndex:0,title:"\u0645\u0631\u0651\u0631 \u0623\u0648 \u0627\u0636\u063A\u0637 \u0644\u0644\u0625\u064A\u0642\u0627\u0641","aria-label":"\u062A\u0646\u0628\u064A\u0647 \u0646\u0637\u0627\u0642 \u0627\u0644\u0645\u062D\u062A\u0648\u0649",children:(0,w.jsx)("div",{className:"ed-ticker-track",children:[0,1].map(U=>(0,w.jsxs)("span",{"aria-hidden":U===1,children:["\u{1F4E2} ",(0,w.jsxs)("b",{children:["\u0627\u0644\u0645\u0646\u0635\u0629 \u062A\u063A\u0637\u064A \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644 ",Gt("(\u20662026-2027\u2069)")]})," \u2726 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645: \u0635\u0641\u0648\u0641 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u0627\u0644\u062B\u0644\u0627\u062B\u0629 \u2726 \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0623\u0632\u0647\u0631\u064A: \u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0627 \u0644\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u060C \u0648\u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0642\u062F\u064A\u0645 \u0644\u0644\u0635\u0641\u064A\u0646 \u0627\u0644\u062B\u0627\u0646\u064A \u0648\u0627\u0644\u062B\u0627\u0644\u062B \u0627\u0644\u062B\u0627\u0646\u0648\u064A \u2726 \u0647\u0630\u0647 \u0627\u0644\u0645\u0646\u0635\u0629 \u0645\u0628\u0627\u062F\u0631\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u063A\u064A\u0631 \u062A\u0627\u0628\u0639\u0629 \u0644\u0644\u0623\u0632\u0647\u0631 \u0623\u0648 \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u2726 \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0647\u0648 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A \u2726 \u062D\u0642\u0648\u0642 \u0627\u0644\u0643\u062A\u0628 \u0644\u0623\u0635\u062D\u0627\u0628\u0647\u0627 \u2726 \u0634\u0627\u0631\u0643\u0647\u0627 \u0628\u0645\u0633\u0624\u0648\u0644\u064A\u0629 \u2726\xA0"]},U))})}),(0,w.jsx)("header",{className:"ed-top",children:(0,w.jsxs)("div",{className:"ed-wrap ed-bar",children:[(0,w.jsxs)("button",{type:"button",className:"ed-logo",onClick:()=>u(),children:["\u{1F393} ",(0,w.jsx)("b",{children:"\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629"})]}),(0,w.jsx)("nav",{className:"ed-nav"+(l?" open":""),children:oa.map(([U,ot,S])=>(0,w.jsx)("button",{type:"button",className:"ed-link"+(x.p===ot?" on":""),onClick:()=>{b(!1),u(S)},children:U},ot))}),(0,w.jsxs)("div",{className:"ed-act",children:[(0,w.jsx)(jW,{active:!0,off:h,setOff:m,ok:y}),(0,w.jsx)("button",{type:"button",className:"ed-ic","aria-label":"\u0627\u0644\u0648\u0636\u0639 \u0627\u0644\u0644\u064A\u0644\u064A",onClick:()=>e({...t,dark:!Nt}),children:Nt?"\u2600\uFE0F":"\u{1F319}"}),X?(0,w.jsxs)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>{e({...t,cur:null}),u(),M("\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u062E\u0631\u0648\u062C")},children:["\u062E\u0631\u0648\u062C (",X.name.split(" ")[0],")"]}):(0,w.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>u({p:"auth"}),children:"\u062F\u062E\u0648\u0644"}),(0,w.jsx)("button",{type:"button",className:"ed-ic ed-burger","aria-label":"\u0627\u0644\u0642\u0627\u0626\u0645\u0629",onClick:()=>b(!l),children:"\u2630"})]})]})}),(0,w.jsxs)("main",{className:"ed-wrap ed-main",children:[x.p==="home"&&(0,w.jsx)(QW,{...A}),x.p==="auth"&&(0,w.jsx)(BW,{...A,setAuth:e}),x.p==="grades"&&(0,w.jsx)(_W,{...A}),x.p==="grade"&&(0,w.jsx)($W,{...A}),x.p==="subject"&&(0,w.jsx)(t5,{...A}),x.p==="azhar"&&(0,w.jsx)(e5,{...A}),x.p==="azgrade"&&(0,w.jsx)(a5,{...A}),x.p==="azsubject"&&(0,w.jsx)(s5,{...A}),x.p==="lesson"&&(0,jd.createElement)(d5,{...A,key:x.id}),x.p==="quiz"&&(0,jd.createElement)(l5,{...A,key:x.key}),x.p==="portal"&&(0,w.jsx)(EW,{route:x,go:g,back:z}),x.p==="dash"&&(0,w.jsx)(u5,{...A}),x.p==="admin"&&(0,w.jsx)(r5,{...A}),x.p==="owner"&&(0,w.jsx)(o3,{back:z}),x.p==="about"&&(0,w.jsx)(Z5,{...A}),x.p==="sources"&&(0,w.jsx)(hb,{route:x,back:z}),x.p==="exams"&&(0,w.jsx)(I3,{back:z,go:g}),x.p==="examp"&&(0,w.jsx)(a3,{route:x,go:g,back:z,grades:Et,subsFor:(U,ot)=>no(ot),azOk:HW,sysLabels:["\u{1F3EB} \u062B\u0627\u0646\u0648\u064A \u0648\u0632\u0627\u0631\u064A","\u{1F54C} \u062B\u0627\u0646\u0648\u064A \u0623\u0632\u0647\u0631"]}),x.p==="pdf"&&(0,w.jsx)(pb,{route:x,back:z})]}),(0,w.jsxs)("footer",{className:"ed-foot ed-wrap",children:["\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \xB7 \u0645\u0628\u0627\u062F\u0631\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u063A\u064A\u0631 \u062A\u0627\u0628\u0639\u0629 \u0644\u0644\u0623\u0632\u0647\u0631 \u0623\u0648 \u0627\u0644\u0648\u0632\u0627\u0631\u0629\u060C \u0648\u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0647\u0648 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A. \u062D\u0642\u0648\u0642 \u0627\u0644\u0643\u062A\u0628 \u0644\u0623\u0635\u062D\u0627\u0628\u0647\u0627. ",(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:()=>g({p:"about"}),children:"\u2139\uFE0F \u0639\u0646 \u0627\u0644\u0645\u0646\u0635\u0629 \u0648\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629 \u0648\u0627\u0644\u062D\u0642\u0648\u0642"})]}),(0,w.jsx)(OW,{off:h,ok:y}),Z&&(0,w.jsx)("div",{className:"ed-toast",role:"status",children:Z}),(0,w.jsx)(i3,{onOwner:()=>g({p:"owner"})})]})}var ia=({back:t})=>(0,w.jsx)("button",{type:"button",className:"ed-back",onClick:t,children:"\u2190 \u0631\u062C\u0648\u0639"}),JW=cs["music/calm-loop.mp3"],DW=cs["music/tick.mp3"],FW=cs["music/tick-back.mp3"],D3=globalThis.__D.D3,CW=globalThis.__D.CW,UW=globalThis.__D.UW;function jW({active:t,off:e,setOff:a,ok:s}){let n=(0,V.useRef)(null),i=(0,V.useRef)(null),o=(p,h,m)=>{i.current&&clearInterval(i.current);let y=n.current;if(!y)return;let d=y.volume,r=Math.max(1,Math.round(h/50)),x=0;i.current=setInterval(()=>{x+=1;try{y.volume=Math.max(0,Math.min(1,d+(p-d)*(x/r)))}catch{}x>=r&&(clearInterval(i.current),i.current=null,m&&m())},50)};(0,V.useEffect)(()=>{let p=new Audio(JW);p.loop=!0,p.preload="auto",p.volume=0,p.style.display="none",n.current=p;try{document.body.appendChild(p)}catch{}return()=>{i.current&&clearInterval(i.current),p.pause();try{p.remove()}catch{}n.current=null}},[]),(0,V.useEffect)(()=>{if(!s)return;let p=n.current;if(!p)return;let h=()=>{try{p.volume=.03}catch{}let m=p.play();m&&m.catch&&m.catch(()=>{}),o(D3,260)};if(!(t&&!e)){p.paused||o(0,600,()=>p.pause());return}p.paused?h():o(D3,800)},[s,t,e]);let c=()=>{let p=n.current;if(e&&p)try{p.volume=.05;let h=p.play();h&&h.catch&&h.catch(()=>{})}catch{}a(!e)};return(0,w.jsx)("button",{type:"button",className:"ed-ic ed-music"+(e?" off":" on"),"aria-label":e?"\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649":"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649",title:e?"\u062A\u0634\u063A\u064A\u0644 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649":"\u0625\u064A\u0642\u0627\u0641 \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649","aria-pressed":!e,onClick:c,children:"\u{1F3B5}"})}function OW({off:t,ok:e}){let a=(0,V.useRef)(null),s=(0,V.useRef)(null),n=(0,V.useRef)(0),i=(o,c)=>{let p=new Audio(o);p.preload="auto",p.volume=c,p.style.display="none";try{document.body.appendChild(p)}catch{}return p};return(0,V.useEffect)(()=>(a.current=i(DW,CW),s.current=i(FW,UW),()=>{try{a.current&&a.current.remove()}catch{}try{s.current&&s.current.remove()}catch{}a.current=null,s.current=null}),[]),(0,V.useEffect)(()=>{if(!e||t)return;let o='button, a, [role="button"], summary, label, .ed-card, .ed-tile',c=h=>!h||!h.classList?!1:h.classList.contains("ed-back")?!0:/رجوع/.test((h.textContent||"")+" "+(h.getAttribute("aria-label")||"")),p=h=>{let m=h.target&&h.target.closest?h.target.closest(o):null;if(!m||m.hasAttribute("disabled")||m.getAttribute("aria-disabled")==="true")return;let y=Date.now();if(y-n.current<180)return;n.current=y;let d=c(m)?s.current:a.current;if(d)try{d.currentTime=0;let r=d.play();r&&r.catch&&r.catch(()=>{})}catch{}};return document.addEventListener("click",p,!0),()=>document.removeEventListener("click",p,!0)},[e,t]),null}function KW({go:t}){let[e,a]=(0,V.useState)(""),s=(0,V.useMemo)(()=>{let n=jn(e.trim());if(n.length<2)return[];let i=[];for(let c of Object.keys(N)){let p=N[c],[h,m]=c.split("-");p.units.forEach((y,d)=>y.lessons.forEach((r,x)=>{jn(r.title+" "+y.title+" "+p.subject).includes(n)&&i.push({k:c,g:h,s:m,u:y.title,l:r,i:d,j:x,subject:p.subject,grade:p.grade})}))}let o={};return i.filter(c=>(o[c.k]=(o[c.k]||0)+1)<=3).slice(0,36)},[e]);return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F50E} \u0627\u0628\u062D\u062B \u0639\u0646 \u062F\u0631\u0633 \u0628\u0627\u0644\u0627\u0633\u0645"}),(0,w.jsx)("input",{className:"ed-search",type:"search",value:e,onChange:n=>a(n.target.value),placeholder:"\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u062F\u0631\u0633\u060C \u0645\u062B\u0627\u0644: \u0638\u0646 \u0648\u0623\u062E\u0648\u0627\u062A\u0647\u0627 \u0623\u0648 \u0627\u0644\u062A\u0643\u0627\u0645\u0644 \u0627\u0644\u0645\u062D\u062F\u062F","aria-label":"\u0627\u0628\u062D\u062B \u0639\u0646 \u062F\u0631\u0633 \u0628\u0627\u0644\u0627\u0633\u0645"}),e.trim().length>=2&&s.length===0&&(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0646\u062A\u0627\u0626\u062C \u0645\u0637\u0627\u0628\u0642\u0629. \u062C\u0631\u0651\u0628 \u0643\u0644\u0645\u0629 \u0623\u0628\u0633\u0637 \u0645\u0646 \u0627\u0633\u0645 \u0627\u0644\u062F\u0631\u0633 \u0623\u0648 \u0627\u0644\u0645\u0627\u062F\u0629."}),s.map((n,i)=>(0,w.jsxs)("div",{className:"ed-lrow",children:[(0,w.jsxs)("button",{type:"button",className:"ed-lbtn grow",onClick:()=>t({p:n.s.startsWith("az")?"azsubject":"subject",g:n.g,s:n.s}),children:[n.l.title,(0,w.jsxs)("div",{className:"ed-mut ed-note",children:[n.subject," \xB7 ",Ya[n.grade],n.s.startsWith("az")?" \u0627\u0644\u0623\u0632\u0647\u0631\u064A":""," \xB7 ",n.u]})]}),(n.l.qs||[]).length>0&&(0,w.jsxs)("button",{type:"button",className:"ed-btn sm",onClick:()=>t({p:"quiz",key:na(),title:"\u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643: "+n.l.title,qs:An(n.l.qs),minutes:Math.max(2,n.l.qs.length),lessonId:n.k+"-"+n.i+"-"+n.j}),children:["\u{1F3AF} \u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643 (",n.l.qs.length,")"]})]},i))]})}function F3(t){let e=N[t];return!e||!e.units?0:e.units.filter(a=>a.term!==2).reduce((a,s)=>a+s.lessons.length,0)}var K3=t=>{try{t&&localStorage.setItem("ry.lastGrade",t)}catch{}},HW=!0;function Dd({go:t,sys:e,g:a,s,br:n}){return(0,w.jsxs)("div",{className:"ed-row",style:{flexWrap:"wrap",gap:8,margin:"6px 0"},children:[(0,w.jsx)("button",{type:"button",className:"ed-btn ghost",onClick:()=>t({p:"portal",mode:"learn",sys:e,g:a,s,br:n}),children:"\u{1F3AC} \u0627\u0644\u0634\u0631\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629"}),(0,w.jsx)("button",{type:"button",className:"ed-btn ghost",onClick:()=>t({p:"portal",mode:"practice",sys:e,g:a,s,br:n}),children:"\u2705 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629"}),(0,w.jsx)("button",{type:"button",className:"ed-btn ghost",onClick:()=>t({p:"examp",sys:e,g:a,sn:sa.find(i=>i.id===s)?.name||(co.find(i=>i.id===s)||{}).name||"",sk:ao(sa.find(i=>i.id===s)?.name||(co.find(i=>i.id===s)||{}).name||"")}),children:"\u{1F4C4} \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0633\u0627\u0628\u0642\u0629"})]})}function EW({route:t,go:e,back:a}){let s=t.mode==="practice"?"practice":"learn",[n,i]=(0,V.useState)(t.sys||"moe"),[o,c]=(0,V.useState)(t.g||""),[p,h]=(0,V.useState)(t.s||""),[m,y]=(0,V.useState)(t.br||((wo[t.g||""]||[{}])[0]||{}).id||""),[d,r]=(0,V.useState)(!t.g);V.default.useEffect(()=>{o&&K3(o)},[o]);let x=s==="learn"?"\u{1F3AC} \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0634\u0631\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629":"\u2705 \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629",g=s==="learn"?{p:"portal",mode:"practice",sys:n,g:o,s:p,br:m}:{p:"portal",mode:"learn",sys:n,g:o,s:p,br:m},z=n==="azhar"&&o&&wo[o]||null,u=!!(z&&z.length&&!m),l=(!o||u?[]:n==="azhar"?ks(o,m).map(G=>({id:G.id,name:G.name,icon:G.icon})):no(o).map(G=>({id:G.id,name:G.name,icon:G.icon}))).filter(G=>s==="practice"?Od(o+"-"+G.id)>0:F3(o+"-"+G.id)>0),b=o&&p?o+"-"+p:"",Z=b?N[b]:null,W=Z?Z.units.filter(G=>G.term!==2):[],M=(G,q)=>e(n==="azhar"?{p:"azsubject",g:o,s:p,open:G+"-"+q}:{p:"subject",g:o,s:p,open:G+"-"+q}),X=(G,q,f)=>G.length&&e({p:"quiz",key:na(),title:q,qs:An(G),minutes:Math.max(2,G.length),lessonId:f});return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsx)("h2",{className:"ed-h2",children:x}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:d?"\u0627\u062E\u062A\u0631 \u0627\u0644\u0646\u0638\u0627\u0645\u060C \u062B\u0645 \u0627\u0644\u0635\u0641\u060C \u062B\u0645 \u0627\u0644\u0645\u0627\u062F\u0629. \u0648\u064A\u0645\u0643\u0646 \u0627\u0644\u0627\u0646\u062A\u0642\u0627\u0644 \u0625\u0644\u0649 \u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0623\u062E\u0631\u0649 \u0641\u064A \u0623\u064A \u0648\u0642\u062A.":"\u0627\u062E\u062A\u0631 \u0627\u0644\u0645\u0627\u062F\u0629 \u0645\u0628\u0627\u0634\u0631\u0629. \u0648\u064A\u0645\u0643\u0646\u0643 \u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0635\u0641 \u0623\u0648 \u0627\u0644\u0646\u0638\u0627\u0645 \u0641\u064A \u0623\u064A \u0648\u0642\u062A."}),d?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("div",{className:"ed-row",style:{marginBottom:10},children:[(0,w.jsx)("button",{type:"button",className:"ed-btn "+(n==="moe"?"":"ghost"),onClick:()=>{i("moe"),c(""),h(""),y("")},children:"\u{1F3EB} \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645"}),(0,w.jsx)("button",{type:"button",className:"ed-btn "+(n==="azhar"?"":"ghost"),onClick:()=>{i("azhar"),c(""),h(""),y("")},children:"\u{1F54C} \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0623\u0632\u0647\u0631\u064A"})]}),n&&Et.length>1&&(0,w.jsx)("div",{className:"ed-row",style:{marginBottom:10},children:Et.map(G=>(0,w.jsx)("button",{type:"button",className:"ed-btn sm "+(o===G.id?"":"ghost"),onClick:()=>{c(G.id),h(""),y(((wo[G.id]||[{}])[0]||{}).id||"")},children:G.short},G.id))})]}):(0,w.jsxs)("div",{className:"ed-row",style:{marginBottom:10},children:[(0,w.jsxs)("b",{children:[n==="azhar"?"\u0627\u0644\u0623\u0632\u0647\u0631":"\u0627\u0644\u0648\u0632\u0627\u0631\u0629"," \xB7 ",Fs(o).short]}),(0,w.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>{r(!0),h("")},children:"\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0635\u0641"})]}),u&&(0,w.jsx)("div",{className:"ed-row",style:{marginBottom:10},children:(z||[]).map(G=>(0,w.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>{y(G.id),h("")},children:G.name},G.id))}),o&&!p&&!u&&!l.length&&(0,w.jsx)("p",{className:"ed-mut",children:"\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u062D\u062A\u0648\u0649 \u0645\u0646\u0634\u0648\u0631 \u0644\u0647\u0630\u0627 \u0627\u0644\u0635\u0641 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."}),o&&!p&&!u&&l.length>0&&(0,w.jsx)("div",{className:"ed-grid3",children:l.map(G=>(0,w.jsxs)("button",{type:"button",className:"ed-card ed-subj",onClick:()=>h(G.id),children:[(0,w.jsxs)("span",{className:"ed-subj-head",children:[(0,w.jsx)(Ss,{size:24}),(0,w.jsx)("b",{children:G.name})]}),(0,w.jsx)("small",{className:"ed-mut",children:ps(F3(o+"-"+G.id))})]},G.id))}),o&&p&&(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsxs)("div",{className:"ed-row",style:{justifyContent:"space-between"},children:[(0,w.jsx)("b",{children:Z?Z.subject:"\u0627\u0644\u0645\u0627\u062F\u0629"}),(0,w.jsxs)("span",{className:"ed-row",children:[(0,w.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>e(g),children:s==="learn"?"\u2705 \u0643\u0644 \u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u0645\u0627\u062F\u0629":"\u{1F3AC} \u0634\u0631\u0648\u062D\u0627\u062A \u0627\u0644\u0645\u0627\u062F\u0629"}),(0,w.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>h(""),children:"\u062A\u063A\u064A\u064A\u0631 \u0627\u0644\u0645\u0627\u062F\u0629"})]})]}),!Z&&(0,w.jsx)("p",{className:"ed-mut",children:"\u0645\u062D\u062A\u0648\u0649 \u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0642\u064A\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F."}),W.map((G,q)=>(0,w.jsxs)("div",{style:{marginTop:10},children:[(0,w.jsxs)("div",{className:"sum-utitle",children:[G.title," ",(0,w.jsx)("span",{className:"sum-ucount",children:ps(G.lessons.length)})]}),G.lessons.filter(f=>s==="learn"||(f.qs||[]).length>0).map((f,v)=>{let J=f.qs||[];return(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:f.title}),s==="practice"&&(0,w.jsx)("div",{className:"ed-mut ed-note",children:ro(J.length)})]}),s==="learn"?(0,w.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>M(q,v),children:"\u{1F4D6} \u0627\u0644\u0634\u0631\u062D"}):(0,w.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>X(J,"\u0627\u062E\u062A\u0628\u0627\u0631: "+f.title,b+"-"+q+"-"+v),children:"\u{1F3AF} \u0627\u0628\u062F\u0623 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631"})]},v)})]},q))]})]})}function QW({go:t,user:e,home:a}){return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("section",{className:"ed-hero",children:[(0,w.jsx)("div",{className:"ed-heroart","aria-hidden":"true",children:"\u{1F393} \u{1F4D0} \u{1F54C}"}),(0,w.jsx)("h1",{children:"\u062A\u0639\u0644\u0651\u0645 \u0628\u0630\u0643\u0627\u0621\u060C \u0648\u062D\u0642\u0651\u0642 \u062F\u0631\u062C\u0627\u062A \u0623\u0639\u0644\u0649 \u{1F680}"}),(0,w.jsx)("p",{children:"\u0634\u0631\u0648\u062D\u0627\u062A \u0645\u0628\u0633\u0637\u0629 \u0648\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u062A\u0641\u0627\u0639\u0644\u064A\u0629 \u0648\u062A\u0635\u062D\u064A\u062D \u0641\u0648\u0631\u064A \u0644\u0637\u0644\u0627\u0628 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629\u060C \u0645\u0646 \u0627\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u062D\u062A\u0649 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u0627\u0644\u0639\u0627\u0645\u0629\u060C \u0648\u0632\u0627\u0631\u0629 \u0648\u0623\u0632\u0647\u0631."}),(0,w.jsxs)("div",{className:"ed-row",children:[(0,w.jsx)("button",{type:"button",className:"ed-btn big",onClick:()=>t({p:"grades"}),children:"\u0627\u0628\u062F\u0623 \u0627\u0644\u062A\u0639\u0644\u0645 \u0641\u0648\u0631\u064B\u0627"}),(0,w.jsx)("button",{type:"button",className:"ed-btn big ghost",onClick:()=>t({p:"auth"}),children:"\u0627\u062F\u062E\u0644 \u0643\u0636\u064A\u0641"})]}),(0,w.jsxs)("div",{className:"ed-hstats",children:[(0,w.jsxs)("span",{children:[(0,w.jsx)("b",{children:S3})," ",H3(S3)]}),(0,w.jsxs)("span",{children:[Fd(sa.length)," \u0648\u0632\u0627\u0631\u064A\u0629"]}),(0,w.jsxs)("span",{children:[Fd(co.length)," \u0623\u0632\u0647\u0631\u064A\u0629"]}),(0,w.jsxs)("span",{children:[(0,w.jsx)("b",{children:"3"})," \u0635\u0641\u0648\u0641"]})]})]}),(0,w.jsx)("h2",{className:"ed-h2",children:"\u0627\u062E\u062A\u0631 \u0646\u0638\u0627\u0645\u0643 \u0627\u0644\u062A\u0639\u0644\u064A\u0645\u064A"}),(0,w.jsxs)("div",{className:"ed-grid2",children:[(0,w.jsxs)("button",{type:"button",className:"ed-syscard",style:{"--c":"#8e2043"},onClick:()=>t({p:"grades"}),children:[(0,w.jsx)("span",{className:"ed-sysi",children:"\u{1F3DB}\uFE0F"}),(0,w.jsxs)("div",{children:[(0,w.jsx)("b",{children:"\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645"}),(0,w.jsx)("small",{children:"\u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0627 \u0644\u0644\u0635\u0641\u064A\u0646 \u0627\u0644\u0623\u0648\u0644 \u0648\u0627\u0644\u062B\u0627\u0646\u064A \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u060C \u0648\u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0628\u0646\u0638\u0627\u0645\u0647\u0627 \u0627\u0644\u0642\u062F\u064A\u0645 \u0644\u0644\u0635\u0641 \u0627\u0644\u062B\u0627\u0644\u062B: \u0634\u0631\u062D \u0648\u0623\u0633\u0626\u0644\u0629 \u0648\u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0646\u0647\u0627\u0626\u064A\u0629"})]})]}),(0,w.jsxs)("button",{type:"button",className:"ed-syscard",style:{"--c":"#5b2d8e"},onClick:()=>t({p:"azhar"}),children:[(0,w.jsx)("span",{className:"ed-sysi",children:"\u{1F54C}"}),(0,w.jsxs)("div",{children:[(0,w.jsx)("b",{children:"\u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0623\u0632\u0647\u0631\u064A"}),(0,w.jsx)("small",{children:"\u0627\u0644\u0628\u0643\u0627\u0644\u0648\u0631\u064A\u0627 \u0627\u0644\u0623\u0632\u0647\u0631\u064A\u0629 \u0644\u0644\u0635\u0641 \u0627\u0644\u0623\u0648\u0644 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u060C \u0648\u0627\u0644\u0646\u0638\u0627\u0645 \u0627\u0644\u0642\u062F\u064A\u0645 \u0628\u0634\u0639\u0628\u0647 \u0627\u0644\u0631\u0633\u0645\u064A\u0629 \u0644\u0644\u0635\u0641\u064A\u0646 \u0627\u0644\u062B\u0627\u0646\u064A \u0648\u0627\u0644\u062B\u0627\u0644\u062B"})]})]})]}),(0,w.jsx)("h2",{className:"ed-h2",children:"\u0644\u0645\u0627\u0630\u0627 \u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629\u061F"}),(0,w.jsx)("div",{className:"ed-grid4",children:[["\u{1F3AC}","\u0634\u0631\u0648\u062D\u0627\u062A \u062A\u0641\u0627\u0639\u0644\u064A\u0629","\u0643\u0644 \u062F\u0631\u0648\u0633 \u0627\u0644\u0645\u0646\u0647\u062C \u0628\u0627\u0644\u0646\u0638\u0627\u0645 \u0648\u0627\u0644\u0635\u0641 \u0648\u0627\u0644\u0645\u0627\u062F\u0629\u060C \u0645\u0639 \u0645\u0644\u062E\u0635\u0627\u062A \u0648\u0623\u0633\u0626\u0644\u0629",()=>t({p:"portal",mode:"learn",g:Et.length===1?Et[0].id:void 0})],["\u2705","\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u062A\u0641\u0627\u0639\u0644\u064A\u0629","\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0645\u062A\u0639\u062F\u062F \u0648\u0635\u062D \u0648\u062E\u0637\u0623 \u0648\u0623\u0643\u0645\u0644 \u0645\u0639 \u062A\u0635\u062D\u064A\u062D \u0641\u0648\u0631\u064A",()=>t({p:"portal",mode:"practice",g:Et.length===1?Et[0].id:void 0})],["\u{1F4C4}","\u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0633\u0627\u0628\u0642\u0629","\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0643\u0644 \u0635\u0641 \u0645\u0631\u062A\u0628\u0629 \u0628\u0627\u0644\u0645\u0627\u062F\u0629 \u0628\u0627\u0644\u0646\u0638\u0627\u0645 \u0648\u0627\u0644\u0635\u0641\u060C \u0645\u0639 \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629",()=>t({p:"examp",g:Et.length===1?Et[0].id:void 0})],["\u{1F4C8}","\u0645\u062A\u0627\u0628\u0639\u0629 \u0645\u0633\u062A\u0645\u0631\u0629","\u0634\u0631\u064A\u0637 \u062A\u0642\u062F\u0645 \u0648\u0633\u062C\u0644 \u062F\u0631\u062C\u0627\u062A \u0644\u0643\u0644 \u0645\u0627\u062F\u0629",()=>t({p:"dash"})]].map(s=>(0,w.jsxs)("button",{type:"button",className:"ed-card ed-feat ed-featbtn",onClick:s[3],children:[(0,w.jsx)("div",{className:"ed-fi",children:s[0]}),(0,w.jsx)("b",{children:s[1]}),(0,w.jsx)("p",{className:"ed-mut",children:s[2]})]},s[1]))}),(0,w.jsx)(h5,{})]})}function BW({auth:t,setAuth:e,home:a,say:s}){let n=i=>{let o=i==="teacher"?"guest-teacher":"guest-student",c=i==="teacher"?"\u0645\u0639\u0644\u0645 \u062A\u062C\u0631\u064A\u0628\u064A":"\u0637\u0627\u0644\u0628 (\u0636\u064A\u0641)",p=t.users.find(m=>m.id===o);if(p){e({...t,cur:o}),s("\u0623\u0647\u0644\u064B\u0627 "+p.name),a({p:i==="teacher"?"admin":"dash"});return}let h={id:o,name:c,grade:"g1",role:i};e({...t,users:[...t.users,h],cur:o}),s("\u0623\u0647\u0644\u064B\u0627 "+c),a({p:i==="teacher"?"admin":"dash"})};return(0,w.jsx)("div",{className:"ed-auth",children:(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("div",{className:"ed-tabs",children:(0,w.jsx)("button",{type:"button",className:"on",children:"\u062F\u062E\u0648\u0644 \u0643\u0636\u064A\u0641"})}),(0,w.jsx)("p",{className:"ed-mut",children:"\u062A\u0642\u062F\u0651\u0645\u0643 \u0641\u064A \u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u064A\u064F\u062D\u0641\u0638 \u0628\u0627\u0633\u0645 \u0645\u0633\u062A\u0639\u0627\u0631 (\u0644\u0642\u0628) \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0641\u0642\u0637. \u0644\u0627 \u0646\u0637\u0644\u0628 \u0628\u0631\u064A\u062F\u064B\u0627 \u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u064B\u0627 \u0648\u0644\u0627 \u0647\u0627\u062A\u0641\u064B\u0627 \u0648\u0644\u0627 \u0643\u0644\u0645\u0629 \u0645\u0631\u0648\u0631. \u0627\u0644\u0645\u0648\u0642\u0639 \u064A\u0633\u062A\u062E\u062F\u0645 \u0639\u062F\u0651\u0627\u062F \u0632\u064A\u0627\u0631\u0627\u062A \u0645\u062C\u0647\u0648\u0644 \u0644\u0645\u0639\u0631\u0641\u0629 \u0639\u062F\u062F \u0627\u0644\u0632\u064A\u0627\u0631\u0627\u062A\u060C \u0648\u0625\u0630\u0627 \u0623\u0631\u0633\u0644\u062A \u0645\u0644\u0627\u062D\u0638\u0629 \u0627\u062E\u062A\u064A\u0627\u0631\u064A\u0629 \u062A\u0635\u0644 \u0625\u0644\u064A\u0646\u0627 \u0639\u0628\u0631 \u062E\u062F\u0645\u0629 \u0625\u0631\u0633\u0627\u0644 \u0646\u0645\u0627\u0630\u062C. \u0645\u0646 \u0641\u0636\u0644\u0643 \u0644\u0627 \u062A\u0643\u062A\u0628 \u0641\u064A \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u0627\u0633\u0645\u0643 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0648\u0644\u0627 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641\u0643 \u0648\u0644\u0627 \u0623\u064A \u0628\u064A\u0627\u0646\u0627\u062A \u062A\u0639\u0631\u064A\u0641\u064A\u0629\u060C \u0648\u0627\u0633\u062A\u062E\u062F\u0645 \u0627\u0633\u0645\u064B\u0627 \u0645\u0633\u062A\u0639\u0627\u0631\u064B\u0627 \u0623\u0648 \u0627\u062A\u0631\u0643\u0647 \u0641\u0627\u0631\u063A\u064B\u0627."}),(0,w.jsx)("button",{type:"button",className:"ed-btn big wide",onClick:()=>n("student"),children:"\u0627\u0628\u062F\u0623 \u0643\u0637\u0627\u0644\u0628 (\u0636\u064A\u0641)"}),(0,w.jsx)("p",{className:"ed-mut ed-c",children:"\u0623\u0648:"}),(0,w.jsx)("div",{className:"ed-row",children:(0,w.jsx)("button",{type:"button",className:"ed-btn ghost grow",onClick:()=>n("teacher"),children:"\u062F\u062E\u0648\u0644 \u0643\u0645\u0639\u0644\u0645 \u062A\u062C\u0631\u064A\u0628\u064A"})}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u062A\u0642\u062F\u0645 \u0645\u062D\u0641\u0648\u0638 \u062A\u062D\u062A \u0644\u0642\u0628\u0643 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0641\u0642\u0637\u060C \u0648\u0623\u064A \u062D\u0633\u0627\u0628\u0627\u062A \u0642\u062F\u064A\u0645\u0629 \u0628\u0628\u064A\u0627\u0646\u0627\u062A \u0634\u062E\u0635\u064A\u0629 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u064A\u062A\u0645 \u062A\u062C\u0627\u0647\u0644\u0647\u0627. \u0627\u0644\u062D\u0633\u0627\u0628\u0627\u062A \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0648\u0642\u0627\u0639\u062F\u0629 \u0627\u0644\u0628\u064A\u0627\u0646\u0627\u062A \u062A\u0623\u062A\u064A \u0645\u0639 \u0627\u0644\u062E\u0627\u062F\u0645 \u0641\u064A \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629."})]})})}function ps(t){return t===1?"\u062F\u0631\u0633 \u0648\u0627\u062D\u062F":t===2?"\u062F\u0631\u0633\u0627\u0646":t>=3&&t<=10?t+" \u062F\u0631\u0648\u0633":t+" \u062F\u0631\u0633\u064B\u0627"}function H3(t){return t===1?"\u062F\u0631\u0633":t===2?"\u062F\u0631\u0633\u0627\u0646":t>=3&&t<=10?"\u062F\u0631\u0648\u0633":"\u062F\u0631\u0633\u064B\u0627"}function ro(t){return t===1?"\u0633\u0624\u0627\u0644 \u0648\u0627\u062D\u062F":t===2?"\u0633\u0624\u0627\u0644\u0627\u0646":t>=3&&t<=10?t+" \u0623\u0633\u0626\u0644\u0629":t+" \u0633\u0624\u0627\u0644\u064B\u0627"}function PW(t){return t===1?"\u0633\u0624\u0627\u0644 \u062A\u062F\u0631\u064A\u0628\u064A \u0648\u0627\u062D\u062F":t===2?"\u0633\u0624\u0627\u0644\u0627\u0646 \u062A\u062F\u0631\u064A\u0628\u064A\u0627\u0646":t>=3&&t<=10?t+" \u0623\u0633\u0626\u0644\u0629 \u062A\u062F\u0631\u064A\u0628\u064A\u0629":t+" \u0633\u0624\u0627\u0644\u064B\u0627 \u062A\u062F\u0631\u064A\u0628\u064A\u064B\u0627"}function Fd(t){return t===1?"\u0645\u0627\u062F\u0629 \u0648\u0627\u062D\u062F\u0629":t===2?"\u0645\u0627\u062F\u062A\u0627\u0646":t>=3&&t<=10?t+" \u0645\u0648\u0627\u062F":t+" \u0645\u0627\u062F\u0629"}function AW(t){return t===1?"\u0648\u062D\u062F\u0629 \u0648\u0627\u062D\u062F\u0629":t===2?"\u0648\u062D\u062F\u062A\u0627\u0646":t>=3&&t<=10?t+" \u0648\u062D\u062F\u0627\u062A":t+" \u0648\u062D\u062F\u0629"}function _W({go:t,user:e}){return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(KW,{go:t}),(0,w.jsx)(Nd,{go:t,user:e,sys:"moe"}),(0,w.jsx)("h2",{className:"ed-h2",children:"\u0627\u062E\u062A\u0631 \u0635\u0641\u0643 \u0627\u0644\u062F\u0631\u0627\u0633\u064A"}),(0,w.jsx)("div",{className:"ed-grid3",children:Et.map(a=>(0,w.jsxs)("button",{type:"button",className:"ed-gcard",style:{"--c":a.color},onClick:()=>t({p:"grade",g:a.id}),children:[(0,w.jsx)("span",{className:"ed-gnum",children:a.id.slice(1)}),(0,w.jsxs)("div",{children:[(0,w.jsx)("b",{children:a.name}),(0,w.jsxs)("small",{children:[a.sys," \xB7 ",Fd(no(a.id).length)]})]})]},a.id))})]})}function $W({route:t,go:e,back:a,isDone:s,user:n}){let i=Fs(t.g);V.default.useEffect(()=>{K3(i.id)},[i.id]);let[o,c]=(0,V.useState)(i.branches?i.branches[0].id:""),[p,h]=(0,V.useState)(!1),m=so(i.id,o).filter(y=>Ds(i.id+"-"+y.id)>0);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsx)("h2",{className:"ed-h2",children:i.name}),(0,w.jsxs)("p",{className:"ed-mut ed-note",children:[i.sys," \xB7 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644 \u20662026-2027\u2069"]}),!n&&(0,w.jsx)("p",{className:"ed-mut",children:"\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0644\u062D\u0641\u0638 \u062A\u0642\u062F\u0645\u0643 \u0648\u0646\u0642\u0627\u0637\u0643."}),i.branches&&(0,w.jsx)("div",{className:"ed-brs",children:i.branches.map((y,d)=>{let r=Pn[d%Pn.length];return(0,w.jsx)("button",{type:"button",className:o===y.id?"on":"",style:{"--bc":r},onClick:()=>c(y.id),children:y.name},y.id)})}),td[i.id+"-"+o]&&(0,w.jsx)("p",{className:"ed-mut ed-note",children:td[i.id+"-"+o]}),(0,w.jsxs)("p",{className:"ed-mut ed-note",children:["\u0645\u0648\u0627\u062F \u062E\u0627\u0631\u062C \u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0641\u064A ",i.short,": ",Ar[i.id]]}),(0,w.jsx)("div",{className:"ed-grid3",children:m.map(y=>{let d=Ds(i.id+"-"+y.id),r=Od(i.id+"-"+y.id),x=Kd(i.id+"-"+y.id,s);return(0,w.jsxs)("button",{type:"button",className:"ed-card ed-subj",onClick:()=>e({p:"subject",g:i.id,s:y.id}),children:[(0,w.jsxs)("span",{className:"ed-subj-head",children:[(0,w.jsx)(Ss,{size:24}),(0,w.jsx)("b",{children:y.name})]}),y.id==="re"||y.id==="civ"||y.id==="pe"||y.id==="l2"&&!(N[i.id+"-"+y.id]&&N[i.id+"-"+y.id].units.length)?(0,w.jsx)("small",{className:"ed-mut",children:"\u{1F4C4} \u0623\u0631\u0634\u064A\u0641 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0631\u0633\u0645\u064A\u0629 \xB7 \u0646\u062C\u0627\u062D \u0648\u0631\u0633\u0648\u0628"}):d>0?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("small",{className:"ed-mut",children:[ps(d)," \xB7 ",ro(r)," \u0641\u064A \u0628\u0646\u0643 \u0627\u0644\u0645\u0627\u062F\u0629"]}),(0,w.jsx)("div",{className:"ed-bar2",children:(0,w.jsx)("i",{style:{width:x+"%"}})}),(0,w.jsxs)("small",{children:[x,"% \u062A\u0642\u062F\u0645"]})]}):(0,w.jsx)("small",{className:"ed-mut",children:"\u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u0627\u064B"})]},y.id)})}),(0,w.jsx)(cd,{sys:"moe",g:i.id,br:o,go:e}),(0,w.jsx)("div",{className:"ed-card",children:(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsxs)("b",{children:[(0,w.jsx)(cb,{label:"PDF"})," \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0644\u0643\u0644 \u0627\u0644\u0645\u0648\u0627\u062F"]}),(0,w.jsxs)("div",{className:"ed-mut ed-note",children:["\u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637 \u0642\u0628\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0644\u0643\u0644 \u0645\u0648\u0627\u062F ",i.short," \u0641\u064A \u0645\u0644\u0641 \u0648\u0627\u062D\u062F (\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644 \u20662026-2027\u2069). \u064A\u0641\u062A\u062D \u0639\u0644\u0649 \u0623\u064A \u0647\u0627\u062A\u0641 \u062F\u0648\u0646 \u0628\u0631\u0627\u0645\u062C."]})]}),(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:()=>h(!0),children:"\u{1F4C4} \u0639\u0631\u0636 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629"})]})}),Ic.filter(y=>y.g===i.id&&!sa.some(d=>d.id===y.s)).length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("h3",{className:"ed-h2",style:{marginTop:24},children:["\u{1F4DA} \u0643\u062A\u0628 ",i.short," \u0627\u0644\u0631\u0633\u0645\u064A\u0629 (\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u0623\u0648\u0644 \u20662026-2027\u2069)"]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645."}),(0,w.jsx)("div",{className:"ed-card",children:Ic.filter(y=>y.g===i.id&&!sa.some(d=>d.id===y.s)).map((y,d)=>(0,w.jsx)(Hd,{b:y},d))})]}),(0,w.jsx)(Fc,{k:i.id+"-all"}),(0,w.jsx)(o5,{g:i.id}),p&&(0,w.jsx)("div",{className:"pdf-ov",role:"dialog","aria-modal":"true","aria-label":"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629",onClick:y=>{y.target===y.currentTarget&&h(!1)},children:(0,w.jsxs)("div",{className:"pdf-ov-box",children:[(0,w.jsxs)("div",{className:"pdf-ov-bar",children:[(0,w.jsxs)("b",{children:["\u{1F4C4} \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \xB7 ",i.short]}),(0,w.jsxs)("span",{className:"ed-row",children:[(0,w.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>mc(Qn[i.id],"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0627\u062A \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \xB7 "+i.short),children:"\u{1F4D6} \u0627\u0642\u0631\u0623 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0646\u0635\u0629"}),(0,w.jsx)("a",{className:"ed-btn sm ghost",href:Qn[i.id],download:!0,children:"\u2B07 \u062A\u062D\u0645\u064A\u0644"}),(0,w.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>h(!1),children:"\u0625\u063A\u0644\u0627\u0642"})]})]}),(0,w.jsx)("div",{className:"pdf-ov-scroll",children:Array.from({length:L3[i.id]||0},(y,d)=>(0,w.jsx)("img",{className:"pdf-ov-page",src:R3(i.id,d+1),alt:"\u0635\u0641\u062D\u0629 "+(d+1),loading:d<2?"eager":"lazy"},d))})]})})]})}var Hd=({b:t,go:e})=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("span",{className:"src-ic",children:(0,w.jsx)(po,{})}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:t.label})," ",t.v!=="ar"&&(0,w.jsx)("span",{className:"ed-tag",children:T3[t.v]}),(0,w.jsxs)("div",{className:"ed-mut ed-note",children:["\u0637\u0628\u0639\u0629 ",(0,w.jsx)("bdi",{dir:"ltr",children:t.ed}),t.pages>0?` \xB7 ${t.pages} صفحة`:"",t.mb>0?(0,w.jsxs)(w.Fragment,{children:[" \xB7 ",(0,w.jsxs)("bdi",{dir:"ltr",children:[t.mb," MB"]}),t.mb>60?" (\u0645\u0644\u0641 \u0643\u0628\u064A\u0631\u060C \u0642\u062F \u064A\u0633\u062A\u063A\u0631\u0642 \u0627\u0644\u0641\u062A\u062D \u062F\u0642\u064A\u0642\u0629)":""]}):""]})]}),(0,w.jsx)(Xa,{u:t.url,t:t.label,label:"\u{1F4D6} \u0627\u0642\u0631\u0623 \u0627\u0644\u0643\u062A\u0627\u0628"})]});function t5({route:t,go:e,back:a,lessons:s,isDone:n,custom:i}){let o=Fs(t.g),c=j3(t.s),[p,h]=(0,V.useState)(1),m=s.filter(l=>l.grade===o.id&&l.subject===c.id&&l.term===p&&l.custom),y=Ic.filter(l=>l.g===o.id&&l.s===c.id&&l.t===p).sort((l,b)=>(l.v==="ar"?0:1)-(b.v==="ar"?0:1)),d=i.books.filter(l=>l.key===o.id+"-"+c.id),r=Qr[o.id+"-"+c.id]||[],x=Er[o.id]||[],g=o.id+"-"+c.id,z=fc(g),u=o.id==="g3"?fc("x-\u0627\u0644\u062A\u0631\u0628\u064A\u0629-\u0627\u0644\u062F\u064A\u0646\u064A\u0629"):[];return c.id==="l2"&&!(N[g]&&N[g].units.length)?(0,w.jsx)(N3,{g:o,s:c,back:a}):c.id==="civ"?(0,w.jsx)(q3,{g:o,s:c,back:a}):c.id==="pe"?(0,w.jsx)(M3,{g:o,s:c,back:a}):c.id==="re"?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsxs)("h2",{className:"ed-h2",children:[c.icon," ",c.name," ",(0,w.jsxs)("small",{className:"ed-mut",children:["\xB7 ",o.short]})]}),(0,w.jsx)(Dd,{go:e,sys:"moe",g:o.id,s:c.id}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0627\u0644\u0645\u062A\u0627\u062D \u0644\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u062F\u064A\u0646\u064A\u0629 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629 \u0647\u0648 \u0623\u0631\u0634\u064A\u0641 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645\u064A \u0628\u0633. \u0645\u0641\u064A\u0634 \u0643\u062A\u0627\u0628 \u0645\u062F\u0631\u0633\u064A \u0648\u0644\u0627 \u062F\u0631\u0648\u0633 \u0645\u0646\u0634\u0648\u0631\u0629 \u0644\u0644\u0645\u0627\u062F\u0629 \u062F\u064A\u060C \u0648\u0628\u0646\u0636\u064A\u0641 \u0623\u064A \u0623\u0648\u0631\u0627\u0642 \u0631\u0633\u0645\u064A\u0629 \u062C\u062F\u064A\u062F\u0629 \u0623\u0648\u0644 \u0645\u0627 \u062A\u062A\u0648\u0641\u0631."}),(0,w.jsx)(X3,{}),(0,w.jsx)(Y3,{}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F4C4} \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0633\u0627\u0628\u0642\u0629 \u0631\u0633\u0645\u064A\u0629"}),u.map((l,b)=>(0,w.jsx)(uo,{r:l},"o"+b)),u.length===0&&(0,w.jsxs)("p",{className:"ed-miss",children:["\u0645\u0641\u064A\u0634 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0633\u0627\u0628\u0642\u0629 \u0645\u0646\u0634\u0648\u0631\u0629 \u0631\u0633\u0645\u064A\u064B\u0627 \u0644\u0644\u062A\u0631\u0628\u064A\u0629 \u0627\u0644\u062F\u064A\u0646\u064A\u0629 \u0641\u064A ",o.short," \u0644\u062D\u062F \u0627\u0644\u0622\u0646."]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0623\u0648\u0631\u0627\u0642 \u0645\u0646 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645\u060C \u062A\u064F\u0641\u062A\u062D \u0639\u0644\u0649 \u0645\u0635\u062F\u0631\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A. \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u0628\u062A\u062A\u0636\u0627\u0641 \u0628\u0633 \u0644\u0648 \u0643\u0627\u0646\u062A \u0631\u0633\u0645\u064A\u0629."})]})]}):(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsxs)("h2",{className:"ed-h2",children:[c.icon," ",c.name," ",(0,w.jsxs)("small",{className:"ed-mut",children:["\xB7 ",o.short]})]}),(0,w.jsx)(Dd,{go:e,sys:"moe",g:o.id,s:c.id}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644 \u20662026-2027\u2069 \u0641\u0642\u0637"}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F4D8} \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A \u0627\u0644\u0631\u0633\u0645\u064A"}),y.length===0&&d.length===0&&(0,w.jsxs)("p",{className:"ed-mut",children:["\u0643\u062A\u0627\u0628 \u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0641\u064A ",Dc(p)," \u0644\u0645 \u064A\u064F\u0639\u062B\u0631 \u0639\u0644\u064A\u0647 \u0628\u0639\u062F \u0641\u064A \u0627\u0644\u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0633\u0645\u064A."]}),y.map((l,b)=>(0,w.jsx)(Hd,{b:l,go:e},b)),d.map((l,b)=>(0,w.jsxs)("p",{children:[(0,w.jsx)(po,{})," ",wd(l.url)?(0,w.jsx)("a",{className:"ed-link",href:l.url,target:"_blank",rel:"noopener noreferrer",children:l.title}):(0,w.jsx)("button",{type:"button",className:"ed-link",onClick:()=>mc(l.url,l.title),children:l.title})]},"m"+b)),y.length>0&&(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0645\u0628\u0627\u0634\u0631\u0629 \u0645\u0646 \u0645\u0648\u0642\u0639 \u0627\u0644\u0645\u062D\u062A\u0648\u0649 \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645."})]}),(0,w.jsx)(Fc,{k:g}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F4D1} \u062F\u0631\u0648\u0633 \u0627\u0644\u0643\u062A\u0627\u0628 \u0648\u0645\u062D\u062A\u0648\u0627\u0647"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0636\u063A\u0637 \u0627\u0644\u0648\u062D\u062F\u0629 \u062B\u0645 \u0627\u0644\u062F\u0631\u0633: \u062A\u0644\u0627\u0642\u064A \u062C\u0648\u0627\u0647 \u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637\u060C \u0648\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0634\u0631\u062D\u060C \u0648\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062F\u0631\u0633 \u0648\u0625\u062C\u0627\u0628\u0627\u062A\u0647\u0627."}),(0,w.jsx)(_3,{k:g,go:e,open:t.open,bare:!0})]}),N[g]&&(0,w.jsx)(Ed,{cur:N[g],k:g}),(0,w.jsx)(i5,{k:g,go:e}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F3AC} \u0634\u0631\u062D \u0645\u062C\u0627\u0646\u064A"}),l3.filter(l=>l.g===o.id&&l.s===c.id&&l.t===p).map(l=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:l.lang?"\u0642\u0627\u0626\u0645\u0629 \u0634\u0631\u062D \u0631\u0633\u0645\u064A\u0629 (\u0644\u063A\u0627\u062A)":"\u0642\u0627\u0626\u0645\u0629 \u0634\u0631\u062D \u0631\u0633\u0645\u064A\u0629 \u0645\u0646 \u0642\u0646\u0627\u0629 \u0645\u062F\u0631\u0633\u062A\u0646\u0627"}),(0,w.jsxs)("div",{className:"ed-mut ed-note",children:["\u0627\u0644\u0639\u0627\u0645 \u0627\u0644\u062F\u0631\u0627\u0633\u064A ",(0,w.jsx)("bdi",{dir:"ltr",children:l.ed})]})]}),(0,w.jsx)(Jc,{href:m3(l.id),children:"\u0641\u062A\u062D"})]},l.id)),(0,w.jsx)(y5,{g:o.id,s:c.id,t:p}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0643\u0644 \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u062A\u064F\u0641\u062A\u062D \u0639\u0644\u0649 \u0645\u0648\u0642\u0639\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A. \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0627\u0644\u0645\u0639\u0644\u0645\u064A\u0646 \u0623\u0645\u062B\u0644\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0648\u0644\u064A\u0633\u062A \u062C\u0632\u0621\u064B\u0627 \u0645\u0646 \u0627\u0644\u0645\u0646\u0647\u062C \u0627\u0644\u0631\u0633\u0645\u064A."})]}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F4DA} \u0645\u0631\u0627\u062C\u0639 \u0648\u0643\u062A\u0628 \u0631\u0633\u0645\u064A\u0629 \u0645\u062C\u0627\u0646\u064A\u0629"}),Br[o.id].map((l,b)=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:l.t}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:l.n})]}),(0,w.jsx)(Ht,{href:l.u,children:"\u0641\u062A\u062D"})]},"x"+b)),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0645\u0635\u0627\u062F\u0631 \u0631\u0633\u0645\u064A\u0629 \u0648\u0642\u0627\u0646\u0648\u0646\u064A\u0629 \u0641\u0642\u0637. \u0627\u0644\u0643\u062A\u0628 \u0627\u0644\u062A\u062C\u0627\u0631\u064A\u0629 \u0627\u0644\u0643\u0627\u0645\u0644\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D\u0629 \u0645\u062C\u0627\u0646\u064B\u0627 \u0628\u0634\u0643\u0644 \u0642\u0627\u0646\u0648\u0646\u064A\u060C \u0641\u0644\u0627 \u0646\u0631\u0628\u0637 \u0623\u064A \u0646\u0633\u062E \u0645\u062E\u0627\u0644\u0641\u0629."})]}),m.length>0&&(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F9D1}\u200D\u{1F3EB} \u062F\u0631\u0648\u0633 \u0623\u0636\u0627\u0641\u0647\u0627 \u0627\u0644\u0645\u0639\u0644\u0645"}),m.map(l=>(0,w.jsx)("div",{className:"ed-lrow",children:(0,w.jsxs)("button",{type:"button",className:"ed-lbtn",onClick:()=>e({p:"lesson",id:l.id}),children:[n(l.id)?"\u2705":"\u25B6\uFE0F"," ",l.title]})},l.id))]}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F4C4} \u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0633\u0627\u0628\u0642\u0629 \u0648\u0646\u0645\u0627\u0630\u062C \u0631\u0633\u0645\u064A\u0629"}),x.map((l,b)=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:l.t}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0646\u0645\u0648\u0630\u062C \u0627\u0645\u062A\u062D\u0627\u0646 \u0631\u0633\u0645\u064A \u0645\u062C\u0645\u0639 \u064A\u0634\u0645\u0644 \u0643\u0644 \u0627\u0644\u0645\u0648\u0627\u062F \xB7 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644 \xB7 \u0645\u0648\u0642\u0639 \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0631\u0633\u0645\u064A"})]}),(0,w.jsx)(Ht,{href:l.u,children:"\u0641\u062A\u062D"})]},"m"+b)),Rd(g).map((l,b)=>(0,w.jsx)(kW,{m:l},"me"+b)),z.map((l,b)=>(0,w.jsx)(uo,{r:l},"o"+b)),r.map((l,b)=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:l.t}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0627\u0645\u062A\u062D\u0627\u0646 \u0645\u062D\u0627\u0641\u0638\u0629 \u0633\u0627\u0628\u0642 \xB7 \u064A\u064F\u0641\u062A\u062D \u0639\u0644\u0649 \u0645\u0648\u0642\u0639\u0647 \u0627\u0644\u0623\u0635\u0644\u064A"})]}),(0,w.jsx)(Ht,{href:l.u,children:"\u0641\u062A\u062D"})]},"p"+b)),x.length===0&&r.length===0&&z.length===0&&Rd(g).length===0&&(0,w.jsx)("p",{className:"ed-miss",children:"\u0645\u0641\u064A\u0634 \u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0633\u0627\u0628\u0642\u0629 \u0645\u062A\u0627\u062D\u0629 \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0644\u062D\u062F \u0627\u0644\u0622\u0646. \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u0645\u0634 \u0628\u062A\u0646\u0634\u0631 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0646\u0647\u0627\u0626\u064A\u0629 \u0645\u0648\u062D\u062F\u0629 \u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0646\u0642\u0644\u060C \u0641\u0628\u0646\u0636\u064A\u0641 \u0627\u0644\u0644\u064A \u064A\u062A\u0648\u0641\u0631 \u0631\u0633\u0645\u064A\u064B\u0627. \u0628\u062F\u0644\u0647\u0627: \u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 \u0641\u0648\u0642\u060C \u0648\u0623\u0633\u0626\u0644\u0629 \u0643\u0644 \u062F\u0631\u0633."}),z.length>0&&(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0623\u0648\u0631\u0627\u0642 \u0631\u0633\u0645\u064A\u0629 \u0645\u0646 \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u0623\u0648 \u0627\u0644\u0623\u0632\u0647\u0631\u060C \u062A\u064F\u0641\u062A\u062D \u0639\u0644\u0649 \u0645\u0635\u062F\u0631\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A. \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u0628\u062A\u062A\u0636\u0627\u0641 \u0628\u0633 \u0644\u0648 \u0643\u0627\u0646\u062A \u0631\u0633\u0645\u064A\u0629."}),x.length>0&&(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0646\u0645\u0627\u0630\u062C \u0627\u0644\u0627\u0633\u062A\u0631\u0634\u0627\u062F\u064A\u0629 \u0645\u0646 \u0645\u0648\u0642\u0639 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0645\u0628\u0627\u0634\u0631\u0629\u060C \u0648\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A \u0631\u0648\u0627\u0628\u0637 \u0644\u0645\u0635\u0627\u062F\u0631 \u062E\u0627\u0631\u062C\u064A\u0629 \u0645\u0648\u062B\u0642\u0629. \u0644\u0627 \u062A\u0646\u0634\u0631 \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0646\u0647\u0627\u0626\u064A\u0629 \u0645\u0648\u062D\u062F\u0629 \u0644\u0635\u0641\u0648\u0641 \u0627\u0644\u0646\u0642\u0644\u061B \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0645\u062D\u0627\u0641\u0638\u0627\u062A \u0627\u0644\u0641\u0639\u0644\u064A\u0629 \u0645\u062A\u0627\u062D\u0629 \u0628\u0634\u0643\u0644 \u0623\u0633\u0627\u0633\u064A \u0644\u0644\u0634\u0647\u0627\u062F\u0629 \u0627\u0644\u0625\u0639\u062F\u0627\u062F\u064A\u0629."})]})]})}function e5({go:t,back:e,user:a}){return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:e}),(0,w.jsx)(Nd,{go:t,user:a,sys:"az"}),(0,w.jsx)("h2",{className:"ed-h2",children:"\u{1F54C} \u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0623\u0632\u0647\u0631\u064A: \u0627\u062E\u062A\u0631 \u0635\u0641\u0643"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:ab}),(0,w.jsx)("div",{className:"ed-grid3",children:Et.map(s=>(0,w.jsxs)("button",{type:"button",className:"ed-gcard",style:{"--c":"#5b2d8e"},onClick:()=>t({p:"azgrade",g:s.id}),children:[(0,w.jsx)("span",{className:"ed-gnum",style:{background:"#5b2d8e"},children:s.id.slice(1)}),(0,w.jsxs)("div",{children:[(0,w.jsxs)("b",{children:[s.name.replace(/\s*\(الثانوية العامة\)/,"")," \u0627\u0644\u0623\u0632\u0647\u0631\u064A"]}),(0,w.jsxs)("small",{children:[wo[s.id]?wo[s.id].map(n=>n.name).join("\u060C "):ks(s.id,"").length+" \u0645\u0627\u062F\u0629"," \xB7 ",sd[s.id]]})]})]},s.id))})]})}function a5({route:t,go:e,back:a,isDone:s}){let n=Fs(t.g),i=wo[n.id],[o,c]=(0,V.useState)(i?i[0].id:""),p=ks(n.id,o);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsxs)("h2",{className:"ed-h2",children:[n.name.replace(/\s*\(الثانوية العامة\)/,"")," \u0627\u0644\u0623\u0632\u0647\u0631\u064A"]}),(0,w.jsxs)("p",{className:"ed-mut ed-note",children:[sd[n.id]," \xB7 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644 \u20662026-2027\u2069"]}),i&&(0,w.jsx)("div",{className:"ed-brs",children:i.map((h,m)=>{let y=Pn[m%Pn.length];return(0,w.jsx)("button",{type:"button",className:o===h.id?"on":"",style:{"--bc":y},onClick:()=>c(h.id),children:h.name},h.id)})}),(0,w.jsxs)("div",{className:"ed-grid2",style:{marginBottom:12},children:[(0,w.jsxs)("button",{type:"button",className:"ed-card ed-subj",onClick:()=>e({p:"portal",mode:"learn",sys:"azhar",g:n.id,br:o}),children:[(0,w.jsx)("span",{className:"ed-si",children:"\u{1F3AC}"}),(0,w.jsx)("b",{children:"\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0634\u0631\u0648\u062D\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629"}),(0,w.jsx)("small",{className:"ed-mut",children:"\u0643\u0644 \u062F\u0631\u0648\u0633 \u0627\u0644\u0645\u0646\u0647\u062C \u0645\u0627\u062F\u0629 \u0645\u0627\u062F\u0629\u060C \u0645\u0639 \u0627\u0644\u0645\u0644\u062E\u0635\u0627\u062A \u0648\u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629"})]}),(0,w.jsxs)("button",{type:"button",className:"ed-card ed-subj",onClick:()=>e({p:"portal",mode:"practice",sys:"azhar",g:n.id,br:o}),children:[(0,w.jsx)("span",{className:"ed-si",children:"\u2705"}),(0,w.jsx)("b",{children:"\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0627\u0644\u062A\u0641\u0627\u0639\u0644\u064A\u0629"}),(0,w.jsx)("small",{className:"ed-mut",children:"\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A \u0644\u0643\u0644 \u0645\u0627\u062F\u0629 \u0645\u0639 \u062A\u0635\u062D\u064A\u062D \u0641\u0648\u0631\u064A \u0648\u0646\u062A\u064A\u062C\u0629"})]})]}),p.filter(h=>Ds(n.id+"-"+h.id)>0).length===0&&(0,w.jsx)("p",{className:"ed-mut",children:"\u0644\u0627 \u064A\u0648\u062C\u062F \u0645\u062D\u062A\u0648\u0649 \u0645\u0646\u0634\u0648\u0631 \u0644\u0647\u0630\u0627 \u0627\u0644\u0635\u0641 \u0639\u0644\u0649 \u0627\u0644\u0645\u0646\u0635\u0629 \u062D\u062A\u0649 \u0627\u0644\u0622\u0646."}),(0,w.jsx)("div",{className:"ed-grid3",children:p.filter(h=>Ds(n.id+"-"+h.id)>0).map(h=>{let m=n.id+"-"+h.id,y=Ds(m),d=Od(m),r=Kd(m,s);return(0,w.jsxs)("button",{type:"button",className:"ed-card ed-subj",onClick:()=>e({p:"azsubject",g:n.id,s:h.id}),children:[(0,w.jsxs)("span",{className:"ed-subj-head",children:[(0,w.jsx)(Ss,{size:24}),(0,w.jsx)("b",{children:h.name})]}),(0,w.jsx)("small",{className:"ed-mut",children:h.desc}),(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("small",{className:"ed-mut",children:[ps(y),d>0?" \xB7 "+ro(d)+" \u0641\u064A \u0628\u0646\u0643 \u0627\u0644\u0645\u0627\u062F\u0629":""]}),(0,w.jsx)("div",{className:"ed-bar2",children:(0,w.jsx)("i",{style:{width:r+"%"}})}),(0,w.jsxs)("small",{children:[r,"% \u062A\u0642\u062F\u0645"]})]})]},h.id)})}),(0,w.jsx)(cd,{sys:"azhar",g:n.id,br:o,go:e})]})}function s5({route:t,go:e,back:a}){let s=Fs(t.g),n=co.find(y=>y.id===t.s),i=s.id+"-"+n.id,[o,c]=(0,V.useState)(t.mad||""),p=n.id==="azfiqh"||n.id==="azfiqhl"?[["","\u0627\u0644\u0634\u0627\u0641\u0639\u064A"],["-hanafi","\u0627\u0644\u062D\u0646\u0641\u064A"],["-maliki","\u0627\u0644\u0645\u0627\u0644\u0643\u064A"]].filter(([y])=>y===""||N[i+y]):[],h=N[i+o]?i+o:i,m=sb[h]||[];return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsxs)("h2",{className:"ed-h2",children:[n.icon," ",n.name," ",(0,w.jsxs)("small",{className:"ed-mut",children:["\xB7 ",s.short," \u0627\u0644\u0623\u0632\u0647\u0631\u064A"]})]}),(0,w.jsx)(Dd,{go:e,sys:"azhar",g:s.id,s:n.id,br:t.br}),p.length>1&&(0,w.jsx)("div",{className:"ed-brs",children:p.map(([y,d],r)=>{let x=Pn[r%Pn.length];return(0,w.jsxs)("button",{type:"button",className:o===y?"on":"",style:{"--bc":x},onClick:()=>c(y),children:["\u0641\u0642\u0647 ",d]},y)})}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F4D1} \u062F\u0631\u0648\u0633 \u0627\u0644\u0643\u062A\u0627\u0628 \u0648\u0645\u062D\u062A\u0648\u0627\u0647"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0636\u063A\u0637 \u0627\u0644\u0648\u062D\u062F\u0629 \u062B\u0645 \u0627\u0644\u062F\u0631\u0633: \u062A\u0644\u0627\u0642\u064A \u062C\u0648\u0627\u0647 \u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637\u060C \u0648\u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u0634\u0631\u062D\u060C \u0648\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062F\u0631\u0633 \u0648\u0625\u062C\u0627\u0628\u0627\u062A\u0647\u0627."}),(0,w.jsx)(_3,{k:h,go:e,open:t.open,bare:!0})]}),N[h]&&(0,w.jsx)(Ed,{cur:N[h],k:h}),(0,w.jsx)(Fc,{k:h}),(0,w.jsx)(P3,{k:h}),(0,w.jsx)(B3,{k:h}),(0,w.jsx)(Q3,{k:h}),m.length>0&&(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u{1F4DA} \u0643\u062A\u0628 \u0648\u0645\u0648\u0627\u062F \u0623\u062E\u0631\u0649"}),m.map((y,d)=>(0,w.jsx)(Hd,{b:y},d))]})]})}function n5(t){let e=[`ملخص ${t.subject}، ${Ya[t.grade]} (الفصل الدراسي الأول 2026-2027)`,t.intro,""];for(let a of t.units){e.push(a.title,"");for(let s of a.lessons){e.push(s.title);for(let n of s.points)e.push("- "+n);e.push("")}for(let s of a.boxes||[]){e.push("["+s.label+"]");for(let n of s.items)e.push("- "+n);e.push("")}}return e.push("\u0645\u0646 \u0625\u0639\u062F\u0627\u062F \u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629\u060C \u0645\u0644\u062E\u0635 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0648\u0644\u064A\u0633 \u0628\u062F\u064A\u0644\u064B\u0627 \u0639\u0646 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A."),e.join(`
`)}function i5({k:t,go:e}){let a=N[t];if(!a||!a.final)return null;let s=a.final.qs,n=a.final2;return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(C3,{cur:a,f:a.final,k:t,go:e,t:""}),Sc&&n&&n.points.length>0&&(0,w.jsx)(C3,{cur:a,f:n,k:t,go:e,t:"2"})]})}function C3({cur:t,f:e,k:a,go:s,t:n}){let i=e.qs;return(0,w.jsxs)("div",{className:"ed-card sum-final",id:"sum-final",children:[(0,w.jsxs)("div",{className:"sum-utitle sum-final-t",children:["\u{1F31F} \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629",n?" \u0644\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u062B\u0627\u0646\u064A":"",": \u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637 \u0642\u0628\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646"]}),(0,w.jsxs)("div",{className:"sum-ubody",children:[(0,w.jsx)("ul",{children:e.points.map((o,c)=>(0,w.jsx)("li",{children:(0,w.jsx)(E3,{s:o})},c))}),s&&i.length>0&&(0,w.jsxs)("button",{type:"button",className:"ed-btn",onClick:()=>s({p:"quiz",key:na(),title:"\u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629"+(n?" \u0644\u0644\u0641\u0635\u0644 \u0627\u0644\u062B\u0627\u0646\u064A":"")+": "+t.subject,qs:An(i),minutes:Math.max(3,i.length),lessonId:a+"-final"+n}),children:["\u{1F3AF} \u0627\u062E\u062A\u0628\u0627\u0631 \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629 (",ro(i.length),")"]})]})]})}var Bn=({t})=>{if(typeof t!="string"||!/[\^_]/.test(t)||/:\/\/|@/.test(t))return(0,w.jsx)(w.Fragment,{children:t});let e=[],a="",s=()=>{a&&(e.push(a),a="")};for(let n=0;n<t.length;n++){let i=t[n];if(i==="^"||i==="_"){let o=n+1,c="";if(t[o]==="{"){let p=t.indexOf("}",o);p>o&&(c=t.slice(o+1,p),o=p+1)}else for(;o<t.length&&!/[\s^_]/.test(t[o]);)c+=t[o],o++;if(c){s(),e.push(i==="^"?(0,w.jsx)("sup",{children:c},"ss"+n):(0,w.jsx)("sub",{children:c},"ss"+n)),n=o-1;continue}}a+=i}return s(),(0,w.jsx)(w.Fragment,{children:e.map((n,i)=>typeof n=="string"?(0,w.jsx)(V.default.Fragment,{children:n},"st"+i):n)})},Fe=({s:t})=>(0,w.jsx)(Bn,{t:String(Gt(t)??"")}),Cd=/[ء-ي]/,Ud=/[=^≠≥≤≈<>±×÷²³⁴ⁿ√π]/,E3=({s:t})=>{let e=Xd(t);return(0,w.jsx)(w.Fragment,{children:e.map((a,s)=>{let n=e[s+1],i=n&&!n.math&&/^[،.:؛؟!]/.test(n.t)?"":" ";return a.math?a.block?(0,w.jsx)("span",{className:"fx"+(Cd.test(a.t)&&Ud.test(a.t)?" fxo":""),dir:"ltr",children:(0,w.jsx)(Bn,{t:a.t})},s):(0,w.jsxs)(V.default.Fragment,{children:[(0,w.jsx)("span",{className:"fxi"+(Cd.test(a.t)&&Ud.test(a.t)?" fxo":""),dir:"ltr",children:(0,w.jsx)(Bn,{t:a.t})}),i]},s):(0,w.jsxs)("span",{children:[(0,w.jsx)(Bn,{t:a.t})," "]},s)})})},kc=({s:t})=>{let e=Xd(t);return(0,w.jsx)(w.Fragment,{children:e.map((a,s)=>{let n=e[s+1],i=n&&!n.math&&/^[،.:؛؟!]/.test(n.t)?"":" ";return a.math?(0,w.jsxs)(V.default.Fragment,{children:[(0,w.jsx)("span",{className:"fxi"+(Cd.test(a.t)&&Ud.test(a.t)?" fxo":""),dir:"ltr",children:(0,w.jsx)(Bn,{t:a.t})}),i]},s):(0,w.jsxs)("span",{children:[(0,w.jsx)(Bn,{t:a.t})," "]},s)})})},uo=({r:t})=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("span",{className:"src-ic",children:(0,w.jsx)(od,{})}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsxs)("b",{children:[t.sys," \xB7 ",t.g," \xB7 ",(0,w.jsx)("bdi",{dir:"ltr",children:t.y})," \xB7 ",t.r," \xB7 ",t.r==="\u062A\u062C\u0631\u064A\u0628\u064A"?"\u0646\u0645\u0648\u0630\u062C \u0631\u0633\u0645\u064A":"\u0627\u0645\u062A\u062D\u0627\u0646 \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0639\u0627\u0645 \u2014 \u0627\u0644\u0645\u0646\u0647\u062C \u0643\u0627\u0645\u0644"]}),t.vl&&(0,w.jsx)("span",{className:"ed-tag",children:t.vl})]}),(0,w.jsx)(Xa,{u:t.u,t:(t.sys||"")+" \xB7 "+(t.g||"")+" \xB7 "+(t.r||"\u0648\u0631\u0642\u0629 \u0627\u0645\u062A\u062D\u0627\u0646"),label:"\u0627\u0644\u0648\u0631\u0642\u0629"}),t.a&&(0,w.jsx)(Xa,{u:t.a,t:(t.sys||"")+" \xB7 \u0625\u062C\u0627\u0628\u0629 \u0646\u0645\u0648\u0630\u062C\u064A\u0629",label:"\u0627\u0644\u0625\u062C\u0627\u0628\u0629"})]});function Ed({cur:t,k:e}){let a=t.units.filter(h=>h.term!==2),s=a.flatMap(h=>h.lessons);if(!s.length)return null;let n=s.reduce((h,m)=>h+(m.qs||[]).length,0),i=0;a.forEach((h,m)=>h.lessons.forEach((y,d)=>{let r=e+"-"+m+"-"+d;A3(e,r,y)&&i++}));let o=t.final&&t.final.points.length||0,c={},p=[];for(let h of Object.keys(ut))if(h.startsWith(e+"-"))for(let m of ut[h])/مراجعة|ليلة الامتحان|بوكليت/.test(m.t||"")&&(c[m.u]||(c[m.u]=!0,p.push(m)));return(0,w.jsxs)("div",{className:"ed-card",style:{marginTop:12},children:[(0,w.jsx)("b",{children:"\u{1F9ED} \u0645\u0631\u0627\u062C\u0639\u0629 \u0634\u0627\u0645\u0644\u0629"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0643\u0644 \u0645\u0627 \u064A\u062D\u062A\u0627\u062C\u0647 \u0627\u0644\u0637\u0627\u0644\u0628 \u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0645\u0627\u062F\u0629 \u0642\u0628\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0641\u064A \u0645\u0643\u0627\u0646 \u0648\u0627\u062D\u062F: \u0627\u0644\u0645\u0644\u062E\u0635\u0627\u062A\u060C \u0648\u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637\u060C \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629\u060C \u0648\u0623\u0648\u0631\u0627\u0642 \u0631\u0633\u0645\u064A\u0629."}),(0,w.jsx)("div",{className:"ed-book",children:(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsxs)("b",{children:[AW(a.length)," \xB7 ",ps(s.length)]}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0645\u0644\u062E\u0635\u0627\u062A \u0643\u0644 \u062F\u0631\u0648\u0633 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644\u060C \u0639\u0644\u0649 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0643\u062A\u0627\u0628."})]})}),i>0&&(0,w.jsx)("div",{className:"ed-book",children:(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsxs)("b",{children:[ps(i)," \u0628\u0641\u064A\u062F\u064A\u0648 \u0634\u0631\u062D"]}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0641\u064A\u062F\u064A\u0648 \u0638\u0627\u0647\u0631 \u062C\u0648\u0647 \u0643\u0644 \u062F\u0631\u0633 \u062A\u062D\u062A \u0627\u0644\u0645\u0644\u062E\u0635."})]})}),n>0&&(0,w.jsx)("div",{className:"ed-book",children:(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:PW(n)}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0627\u0636\u063A\u0637 \u0623\u064A \u062F\u0631\u0633 \u0648\u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643 \u0641\u064A\u0647 \u0645\u0628\u0627\u0634\u0631\u0629."})]})}),p.slice(0,4).map((h,m)=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("div",{className:"grow",children:(0,w.jsxs)("b",{children:["\u{1F3AC} ",Gt(h.t||"\u0641\u064A\u062F\u064A\u0648 \u0634\u0631\u062D \u0627\u0644\u062F\u0631\u0633")]})}),(0,w.jsx)(Jc,{href:h.u,children:"\u25B6 \u0645\u0634\u0627\u0647\u062F\u0629"})]},"rv"+m)),o>0&&(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsxs)("b",{children:[o," \u0646\u0642\u0637\u0629 \u0641\u064A \u0627\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629"]}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637 \u0642\u0628\u0644 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646 \u0641\u064A \u0622\u062E\u0631 \u0627\u0644\u0635\u0641\u062D\u0629."})]}),(0,w.jsx)("button",{type:"button",className:"ed-btn sm",onClick:()=>{let h=document.getElementById("sum-final");h&&h.scrollIntoView({behavior:"smooth",block:"start"})},children:"\u0631\u0648\u062D \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0646\u0647\u0627\u0626\u064A\u0629"})]})]})}function Q3({k:t}){let e=v3[t];return!e||!e.u?null:(0,w.jsxs)("div",{className:"ed-card",style:{marginTop:12},children:[(0,w.jsx)("b",{children:"\u{1F4D5} \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A \u0627\u0644\u0631\u0633\u0645\u064A"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0646\u0633\u062E\u0629 PDF \u0645\u0646 \u0643\u062A\u0627\u0628 \u0642\u0637\u0627\u0639 \u0627\u0644\u0645\u0639\u0627\u0647\u062F \u0627\u0644\u0623\u0632\u0647\u0631\u064A\u0629 \u0646\u0641\u0633\u0647\u060C \u0645\u0641\u062A\u0648\u062D\u0629 \u0645\u0646 \u0645\u0648\u0642\u0639 \u0627\u0644\u0623\u0632\u0647\u0631 \u0627\u0644\u0631\u0633\u0645\u064A."}),(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("div",{className:"grow",children:(0,w.jsx)("b",{children:e.t})}),(0,w.jsx)(Xa,{u:e.u,t:e.t,label:"\u0641\u062A\u062D \u0627\u0644\u0643\u062A\u0627\u0628"})]})]})}function B3({k:t}){let e=lc.filter(n=>n.s===t);if(!e.length)return null;let a=Array.from(new Set(e.map(n=>n.y))).sort().reverse(),s=n=>n==="first"?"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644":n==="second"?"\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u062B\u0627\u0646\u064A":"\u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0639\u0627\u0645";return(0,w.jsxs)("div",{className:"ed-card",style:{marginTop:12},children:[(0,w.jsx)("b",{children:"\u{1F4DA} \u0623\u0631\u0634\u064A\u0641 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0662\u0660\u0661\u0666-\u0662\u0660\u0661\u0669"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0623\u0648\u0631\u0627\u0642 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0631\u0633\u0645\u064A\u0629 \u0645\u0646 \u0627\u0644\u0623\u0632\u0647\u0631 \u0644\u0633\u0646\u0648\u0627\u062A \u0633\u0627\u0628\u0642\u0629\u060C \u0639\u0644\u0649 \u0646\u0641\u0633 \u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0643\u062A\u0627\u0628. \u0645\u0646\u0641\u0635\u0644\u0629 \u0639\u0646 \u0646\u0645\u0627\u0630\u062C \u0662\u0660\u0662\u0666 \u0627\u0644\u0644\u064A \u0641\u0648\u0642."}),a.map(n=>(0,w.jsxs)("div",{children:[(0,w.jsx)("div",{className:"sum-term2",style:{marginTop:8},children:n?"\u0633\u0646\u0629 "+String(n).replace("-","/"):"\u0628\u062F\u0648\u0646 \u0633\u0646\u0629 \u0645\u0637\u0628\u0648\u0639\u0629"}),e.filter(i=>i.y===n).map((i,o)=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("div",{className:"grow",children:(0,w.jsxs)("b",{children:[i.r||s(i.term)," \xB7 ",s(i.term)," \xB7 ",i.kind==="answer"?"\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629":"\u0648\u0631\u0642\u0629 \u0627\u0644\u0623\u0633\u0626\u0644\u0629"]})}),(0,w.jsx)(Xa,{u:i.u,t:(i.sn||t)+" \xB7 "+(n?String(n).replace("-","/"):"\u0628\u062F\u0648\u0646 \u0633\u0646\u0629")+(i.kind==="answer"?" \xB7 \u0625\u062C\u0627\u0628\u0629":""),label:i.kind==="answer"?"\u0627\u0641\u062A\u062D \u0627\u0644\u0625\u062C\u0627\u0628\u0629":"\u0627\u0641\u062A\u062D \u0627\u0644\u0648\u0631\u0642\u0629"}),(0,w.jsx)("a",{className:"ed-btn sm ghost",href:i.u,download:!0,children:"\u2B07 \u062A\u062D\u0645\u064A\u0644"})]},"a"+n+o))]},n))]})}function P3({k:t}){let e=fc(t),[a,s]=(0,V.useState)("");if(!e.length)return null;let n=Array.from(new Set(e.map(p=>p.y))).sort((p,h)=>h-p),i=e.filter(p=>!a||String(p.y)===a),o=i.filter(p=>p.r==="\u062A\u062C\u0631\u064A\u0628\u064A"),c=i.filter(p=>p.r!=="\u062A\u062C\u0631\u064A\u0628\u064A");return(0,w.jsxs)("div",{className:"ed-card",style:{marginTop:12},children:[(0,w.jsx)("b",{children:"\u{1F4C4} \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0648\u0646\u0645\u0627\u0630\u062C \u0631\u0633\u0645\u064A\u0629"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0623\u0648\u0631\u0627\u0642 \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0631\u0633\u0645\u064A\u0629 \u0645\u0646 \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u0648\u0627\u0644\u0623\u0632\u0647\u0631. \u0627\u0644\u0625\u062C\u0627\u0628\u0627\u062A \u0627\u0644\u0646\u0645\u0648\u0630\u062C\u064A\u0629 \u062A\u064F\u0636\u0627\u0641 \u0641\u0642\u0637 \u0644\u0648 \u0643\u0627\u0646\u062A \u0645\u0646 \u0645\u0635\u062F\u0631 \u0631\u0633\u0645\u064A. \u0645\u0641\u064A\u0634 \u0623\u064A \u0648\u0631\u0642\u0629 \u0644\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u062B\u0627\u0646\u064A: \u0627\u0644\u0644\u064A \u0645\u0648\u062C\u0648\u062F \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0639\u0627\u0645 (\u0627\u0644\u0645\u0646\u0647\u062C \u0643\u0627\u0645\u0644) \u0648\u0646\u0645\u0627\u0630\u062C \u0631\u0633\u0645\u064A\u0629."}),(0,w.jsx)("div",{className:"ed-row",children:(0,w.jsxs)("select",{className:"ed-in",value:a,onChange:p=>s(p.target.value),"aria-label":"\u0627\u0644\u0633\u0646\u0629",children:[(0,w.jsx)("option",{value:"",children:"\u0643\u0644 \u0627\u0644\u0633\u0646\u0648\u0627\u062A"}),n.map(p=>(0,w.jsx)("option",{value:p,children:p},p))]})}),i.length===0&&(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0627 \u062A\u0648\u062C\u062F \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0645\u0637\u0627\u0628\u0642\u0629 \u0644\u0644\u0641\u0644\u062A\u0631\u0629."}),o.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("div",{className:"sum-term2",style:{marginTop:8},children:"\u{1F9EA} \u0646\u0645\u0627\u0630\u062C \u062A\u062C\u0631\u064A\u0628\u064A\u0629 2026 (\u0628\u0648\u0643\u0644\u064A\u062A \u0631\u0633\u0645\u064A)"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0646\u0645\u0627\u0630\u062C \u0627\u0633\u062A\u0631\u0634\u0627\u062F\u064A\u0629 \u0631\u0633\u0645\u064A\u0629 \u0644\u0644\u0639\u0627\u0645 2026\u060C \u0648\u0644\u064A\u0633\u062A \u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0633\u0646\u0648\u0627\u062A \u0633\u0627\u0628\u0642\u0629."}),o.map((p,h)=>(0,w.jsx)(uo,{r:p},"t"+h))]}),c.map((p,h)=>(0,w.jsx)(uo,{r:p},"r"+h))]})}var U3=globalThis.__D.U3;function o5({g:t}){let e=u3(t);(0,V.useEffect)(()=>{let m=()=>{let y=0;[".ed-ticker",".ed-top"].forEach(d=>{let r=document.querySelector(d);r&&getComputedStyle(r).position==="sticky"&&(y+=r.offsetHeight)}),document.documentElement.style.setProperty("--pa-top",y+6+"px")};return m(),window.addEventListener("resize",m),()=>window.removeEventListener("resize",m)},[]);let[a,s]=(0,V.useState)(""),[n,i]=(0,V.useState)("");if(!e.length)return null;let o=Array.from(new Set(e.map(m=>m.y))).sort((m,y)=>y-m),c=Array.from(new Set(e.map(m=>m.sn))),p=e.filter(m=>(!a||String(m.y)===a)&&(!n||m.sn===n)),h={};for(let m of p)(h[m.sn]=h[m.sn]||[]).push(m);return(0,w.jsxs)("div",{className:"ed-card",style:{marginTop:12},children:[(0,w.jsxs)("b",{children:["\u{1F5C2}\uFE0F \u0623\u0631\u0634\u064A\u0641 \u0627\u0644\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0633\u0645\u064A\u0629 (",k3(e.length),")"]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0623\u0631\u0634\u064A\u0641 \u0628\u064A\u0648\u0636\u0651\u062D \u0646\u0648\u0639 \u0643\u0644 \u0648\u0631\u0642\u0629: \xAB\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u0623\u0648\u0644\xBB \u0623\u0648 \xAB\u0627\u0645\u062A\u062D\u0627\u0646\u0627\u062A \u0646\u0647\u0627\u064A\u0629 \u0627\u0644\u0639\u0627\u0645 (\u0627\u0644\u0645\u0646\u0647\u062C \u0643\u0627\u0645\u0644)\xBB. \u0645\u0641\u064A\u0634 \u0641\u064A \u0627\u0644\u0623\u0631\u0634\u064A\u0641 \u0623\u064A \u0648\u0631\u0642\u0629 \u0644\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u062B\u0627\u0646\u064A."}),(0,w.jsxs)("div",{className:"ed-row",children:[(0,w.jsxs)("select",{className:"ed-in",value:a,onChange:m=>s(m.target.value),"aria-label":"\u0627\u0644\u0633\u0646\u0629",children:[(0,w.jsx)("option",{value:"",children:"\u0643\u0644 \u0627\u0644\u0633\u0646\u0648\u0627\u062A"}),o.map(m=>(0,w.jsx)("option",{value:m,children:m},m))]}),(0,w.jsxs)("select",{className:"ed-in",value:n,onChange:m=>i(m.target.value),"aria-label":"\u0627\u0644\u0645\u0627\u062F\u0629",children:[(0,w.jsx)("option",{value:"",children:"\u0643\u0644 \u0627\u0644\u0645\u0648\u0627\u062F"}),c.map(m=>(0,w.jsx)("option",{value:m,children:m},m))]})]}),Object.keys(h).map((m,y)=>{let d=U3[y%U3.length];return(0,w.jsxs)("div",{className:"pa-block",style:{border:"2px solid "+d+"66",borderRadius:14,marginBottom:18,background:"#fff",boxShadow:"0 2px 8px rgba(0,0,0,.10)"},children:[(0,w.jsxs)("div",{className:"pa-head",style:{background:d,color:"#fff",position:"sticky",top:"var(--pa-top, 96px)",zIndex:4,display:"flex",alignItems:"center",justifyContent:"space-between",gap:10,padding:"13px 16px",fontSize:18,fontWeight:800,borderRadius:"12px 12px 0 0",boxShadow:"0 5px 12px rgba(0,0,0,.28)"},children:[(0,w.jsx)("span",{style:{color:"#fff",fontWeight:800,fontSize:18,lineHeight:1.5},children:m}),(0,w.jsx)("span",{className:"pa-count",style:{background:"rgba(255,255,255,.24)",color:"#fff",fontWeight:800,fontSize:14,padding:"4px 11px",borderRadius:999,whiteSpace:"nowrap"},children:k3(h[m].length)})]}),(0,w.jsx)("div",{style:{padding:"8px 12px 12px"},children:h[m].map((r,x)=>(0,w.jsx)(uo,{r},m+x))})]},m)})]})}function Fc({k:t}){let e=Lc(t),[a,s]=(0,V.useState)("");if(!e.length)return t==="g3-phil"?(0,w.jsxs)("div",{className:"ed-card",style:{marginTop:12},children:[(0,w.jsx)("b",{children:"\u{1F4DA} \u0645\u0631\u0627\u062C\u0639 \u0648\u0643\u062A\u0628 \u0631\u0633\u0645\u064A\u0629"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0645\u0644\u062E\u0635\u0627\u062A \u0627\u0644\u0645\u0627\u062F\u0629 \u0648\u0623\u0633\u0626\u0644\u062A\u0647\u0627 \u062C\u0627\u0647\u0632\u0629 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629. \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A \u0627\u0644\u0631\u0633\u0645\u064A \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u063A\u064A\u0631 \u0645\u062A\u0627\u062D \u0644\u0644\u062A\u062D\u0645\u064A\u0644 \u0645\u0646 \u0645\u0648\u0642\u0639 \u0627\u0644\u0648\u0632\u0627\u0631\u0629."})]}):null;let n=Array.from(new Set(e.map(o=>o.kind).filter(Boolean))),i=e.filter(o=>!a||o.kind===a);return(0,w.jsxs)("div",{className:"ed-card",style:{marginTop:12},children:[(0,w.jsx)("b",{children:"\u{1F4DA} \u0645\u0631\u0627\u062C\u0639 \u0648\u0643\u062A\u0628 \u0631\u0633\u0645\u064A\u0629"}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0643\u062A\u0628 \u0648\u0645\u0631\u0627\u062C\u0639 \u0631\u0633\u0645\u064A\u0629 \u0648\u0645\u062C\u0627\u0646\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0643\u062A\u0628\u0629 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629 \u0644\u0644\u0648\u0632\u0627\u0631\u0629 \u0648\u0628\u0646\u0643 \u0627\u0644\u0645\u0639\u0631\u0641\u0629. \u062A\u064F\u0641\u062A\u062D \u0639\u0644\u0649 \u0645\u0648\u0642\u0639\u0647\u0627 \u0627\u0644\u0623\u0635\u0644\u064A\u060C \u0648\u062D\u0642\u0648\u0642\u0647\u0627 \u0644\u0623\u0635\u062D\u0627\u0628\u0647\u0627."}),n.length>1&&(0,w.jsx)("div",{className:"ed-row",children:(0,w.jsxs)("select",{className:"ed-in",value:a,onChange:o=>s(o.target.value),"aria-label":"\u0627\u0644\u0646\u0648\u0639",children:[(0,w.jsx)("option",{value:"",children:"\u0643\u0644 \u0627\u0644\u0623\u0646\u0648\u0627\u0639"}),n.map(o=>(0,w.jsx)("option",{value:o,children:o},o))]})}),i.map((o,c)=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("span",{className:"src-ic",children:(0,w.jsx)(po,{})}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:Gt(o.t)}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:Gt([o.a,o.y,o.kind].filter(Boolean).join(" \xB7 "))}),o.src&&(0,w.jsxs)("div",{className:"ed-mut ed-note",children:["\u0627\u0644\u0645\u0635\u062F\u0631: ",Gt(o.src)]})]}),/\.pdf(\?|#|$)/i.test(o.u)?(0,w.jsx)(Xa,{u:o.u,t:Gt(o.t),label:"\u0641\u062A\u062D"}):(0,w.jsx)(Ht,{href:o.u,children:"\u0641\u062A\u062D"})]},c))]})}function w5(t){let e=/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/.exec(String(t||""));if(!e)return"";let a=to[e[1]],s=a&&a[0]&&a[0].t?String(a[0].t):"";return!s||s==="\u0641\u064A\u062F\u064A\u0648 \u0634\u0631\u062D \u0627\u0644\u062F\u0631\u0633"?"":s}function A3(t,e,a){let s=(ut[e]||[]).map(o=>({...o}));(vd[e]||[]).filter(o=>!/A0RPnb9gd70|hIMiL8DBmuA/.test(String(o&&o.u||""))).forEach(o=>{s.some(c=>c.u===o.u)||s.push({u:o.u,t:o.t,c:o.c})}),a&&a.video&&s.push({u:Py(a.video),t:"\u0641\u064A\u062F\u064A\u0648 \u0634\u0631\u062D \u0627\u0644\u062F\u0631\u0633"});let n=/المادة كاملة|شرح المادة|مراجعة/,i=s.filter(o=>o&&o.u);return i.find(o=>!n.test(String(o.t||"")+" "+String(o.c||"")))||i[0]||null}function c5({cur:t,k:e,i:a,j:s,onClose:n,go:i}){let o=(Sc?t.units:t.units.filter(y=>y.term!==2))[a],c=o.lessons[s],p=A3(e,e+"-"+a+"-"+s,c),h=p?[{u:p.u,t:w5(p.u)}]:[];{let y=f3[e+"-"+a+"-"+s];y&&h.forEach(d=>{Object.keys(y).forEach(r=>{String(d.u||"").indexOf(r)>=0&&(d.u=String(d.u)+(String(d.u).indexOf("?")>=0?"&":"?")+"t="+y[r]+"s")})})}let m=c.qs||[];return(0,w.jsx)("div",{className:"ed-lp",id:"ed-lp",children:(0,w.jsxs)("div",{className:"ed-lp-p",children:[(0,w.jsxs)("div",{className:"ed-lp-h",style:{background:t.color},children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsxs)("small",{className:"ed-lp-c",children:[Gt(o.title)," \xB7 \u0627\u0644\u062F\u0631\u0633 ",s+1]}),(0,w.jsx)("h3",{children:(0,w.jsx)(Fe,{s:c.title})})]}),(0,w.jsx)("button",{type:"button",className:"ed-lp-x",title:"\u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u062F\u0631\u0633","aria-label":"\u0646\u0633\u062E \u0631\u0627\u0628\u0637 \u0627\u0644\u062F\u0631\u0633",onClick:()=>{try{navigator.clipboard.writeText(window.location.href)}catch{}},children:"\u{1F517}"}),(0,w.jsx)("button",{type:"button",className:"ed-lp-x",onClick:n,"aria-label":"\u0625\u063A\u0644\u0627\u0642",children:"\u2715"})]}),(0,w.jsxs)("div",{className:"ed-lp-b",children:[(c.exp||c.explanation)&&(c.exp||c.explanation).length>0&&(0,w.jsx)("div",{className:"ed-lp-exp",children:(c.exp||c.explanation).map((y,d)=>(0,w.jsx)("p",{children:(0,w.jsx)(kc,{s:y})},"e"+d))}),(0,w.jsx)("div",{className:"ed-lp-s",children:"\u{1F4D6} \u0627\u0644\u0634\u0631\u062D \u0648\u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637"}),(0,w.jsx)("ul",{className:"ed-lp-ul",children:c.points.map((y,d)=>(0,w.jsx)("li",{children:(0,w.jsx)(E3,{s:y})},d))}),h.length>0&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("div",{className:"ed-lp-s",children:"\u{1F3AC} \u0641\u064A\u062F\u064A\u0648 \u0627\u0644\u062F\u0631\u0633"}),h.map((y,d)=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[y.t?(0,w.jsxs)("b",{children:["\u{1F3AC} ",Gt(y.t)]}):null,(y.k==="rev"||y.k==="review")&&(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0648\u062D\u062F\u0629"})]}),(0,w.jsx)(Jc,{href:y.u,children:"\u25B6 \u0645\u0634\u0627\u0647\u062F\u0629"})]},"v"+d))]}),c.pdf?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("div",{className:"ed-lp-s",children:"\u{1F4C4} \u0645\u0644\u0641\u0627\u062A \u0627\u0644\u062F\u0631\u0633"}),(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsxs)("b",{children:[(0,w.jsx)(Fe,{s:c.title})," (PDF)"]}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0645\u0644\u0641 \u0627\u0644\u062F\u0631\u0633 \u0627\u0644\u0645\u0631\u0641\u0648\u0639 \u0645\u0646 \u0627\u0644\u0645\u0639\u0644\u0645."})]}),(0,w.jsx)(Ht,{href:c.pdf,children:"\u0641\u062A\u062D"})]})]}):null,(0,w.jsxs)("div",{className:"ed-lp-s",children:["\u{1F4DD} \u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u062F\u0631\u0633 \u0648\u0625\u062C\u0627\u0628\u0627\u062A\u0647\u0627 (",m.length,")"]}),m.length>0?(0,w.jsx)("ol",{className:"ed-lp-q",children:m.map((y,d)=>(0,w.jsxs)("li",{children:[(0,w.jsx)("div",{children:(0,w.jsx)(Fe,{s:y.text})}),y.options&&y.options.length>0&&(0,w.jsx)("ul",{children:y.options.map((r,x)=>(0,w.jsxs)("li",{className:x===y.answer?"ok":"",children:[x===y.answer?"\u2705 ":"",(0,w.jsx)(Fe,{s:r})]},x))}),y.type==="fill"&&(0,w.jsxs)("div",{children:[(0,w.jsx)("b",{children:"\u0627\u0644\u0625\u062C\u0627\u0628\u0629: "}),Gt(String(y.answer||"").split("|")[0])]}),y.why&&(0,w.jsx)("div",{className:"ed-mut ed-note",children:(0,w.jsx)(Fe,{s:y.why})})]},d))}):(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0645\u0641\u064A\u0634 \u0623\u0633\u0626\u0644\u0629 \u0645\u0636\u0627\u0641\u0629 \u0644\u0644\u062F\u0631\u0633 \u062F\u0647 \u0644\u062D\u062F \u0627\u0644\u0622\u0646."})]}),i&&m.length>0&&(0,w.jsx)("div",{className:"ed-lp-f",children:(0,w.jsxs)("button",{type:"button",className:"ed-btn",onClick:()=>{n(),i({p:"quiz",key:na(),title:"\u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643: "+c.title,qs:An(m),minutes:Math.max(2,m.length),lessonId:e+"-"+a+"-"+s})},children:["\u{1F3AF} \u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643 \u0641\u064A \u0647\u0630\u0627 \u0627\u0644\u062F\u0631\u0633 (",m.length," \u0623\u0633\u0626\u0644\u0629)"]})})]})})}function p5({cur:t,k:e,go:a,open:s}){let n=Sc?t.units:t.units.filter(p=>p.term!==2),[i,o]=(0,V.useState)(s||""),c=(p,h)=>{bd("/lesson/"+e+"/"+p+"-"+h,n[p].lessons[h].title),o(p+"-"+h),setTimeout(()=>{let m=document.getElementById("ed-lp");m&&m.scrollIntoView&&m.scrollIntoView({block:"start",behavior:"smooth"})},80)};return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("div",{className:"ed-idx",children:n.map((p,h)=>(0,w.jsxs)("div",{className:"ed-idx-u",style:{borderColor:t.color+"55"},children:[(0,w.jsxs)("div",{className:"ed-idx-h",style:{background:t.color},children:[(0,w.jsx)("span",{className:"ed-idx-n",children:h+1}),(0,w.jsx)("b",{children:Gt(p.title)}),(0,w.jsx)("small",{children:ps(p.lessons.length)})]}),(0,w.jsx)("div",{className:"ed-idx-l",children:p.lessons.map((m,y)=>{let d=(ut[e+"-"+h+"-"+y]||[]).length||(m.video?1:0),r=(m.qs||[]).length;return(0,w.jsxs)("button",{type:"button",className:"ed-idx-b",onClick:()=>c(h,y),children:[(0,w.jsxs)("span",{className:"ed-idx-bn",children:[h+1,".",y+1]}),(0,w.jsx)("span",{className:"ed-idx-bt",children:(0,w.jsx)(Fe,{s:m.title})}),(0,w.jsxs)("span",{className:"ed-idx-bm",children:[d>0?"\u{1F3AC}":"",r>0?" \u{1F4DD}":""]})]},y)})})]},h))}),i&&(()=>{let[p,h]=i.split("-").map(Number);return n[p]&&n[p].lessons[h]?(0,w.jsx)(c5,{cur:t,k:e,i:p,j:h,go:a,onClose:()=>o("")}):null})()]})}function _3({k:t,go:e,open:a,bare:s}){let n=N[t],[i,o]=(0,V.useState)(a?Number(a.split("-")[0]):-1),[c,p]=(0,V.useState)(a||"");return n?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("div",{className:"sum-head",style:{backgroundColor:n.color},children:[(0,w.jsx)("span",{className:"sum-badge",style:{color:n.color},children:n.subject.replace(/^ال/,"")[0]}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("h3",{children:n.subject}),(0,w.jsxs)("p",{children:[Ya[n.grade]," \xB7 ",Gt(n.intro)]}),(0,w.jsxs)("p",{className:"ed-note",children:["\u0627\u0644\u0645\u0631\u062C\u0639: \u0643\u062A\u0627\u0628 ",n.subject," \xB7 ",Ya[n.grade]," \xB7 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A \u0627\u0644\u0623\u0648\u0644 \u20662026-2027\u2069 (",t.startsWith("g")&&t.split("-")[1].startsWith("az")?"\u0642\u0637\u0627\u0639 \u0627\u0644\u0645\u0639\u0627\u0647\u062F \u0627\u0644\u0623\u0632\u0647\u0631\u064A\u0629":"\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645","). \u062D\u0642\u0648\u0642 \u0627\u0644\u0643\u062A\u0627\u0628 \u0644\u0623\u0635\u062D\u0627\u0628\u0647\u0627\u060C \u0648\u0647\u0630\u0627 \u0627\u0644\u0645\u0644\u062E\u0635 \u0635\u064A\u0627\u063A\u062A\u0646\u0627."]})]}),(0,w.jsx)(Yu,{text:n5(n),label:"\u{1F4CB} \u0646\u0633\u062E \u0627\u0644\u0645\u0644\u062E\u0635"})]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0641\u0647\u0631\u0633 \u0627\u0644\u0643\u062A\u0627\u0628: \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0648\u062D\u062F\u0629\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u062F\u0631\u0633 \u0644\u064A\u0641\u062A\u062D \u0644\u0648\u062D\u0629 \u0627\u0644\u062F\u0631\u0633 \u0643\u0627\u0645\u0644\u0629 (\u0627\u0644\u0634\u0631\u062D\u060C \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A\u060C \u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0648\u0625\u062C\u0627\u0628\u0627\u062A\u0647\u0627\u060C \u0648\u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631)."}),(0,w.jsx)(p5,{cur:n,k:t,go:e,open:a}),!s&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(Ed,{cur:n,k:t}),(0,w.jsx)(P3,{k:t}),(0,w.jsx)(B3,{k:t}),(0,w.jsx)(Q3,{k:t}),(0,w.jsx)(Fc,{k:t})]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0647\u0630\u0627 \u0627\u0644\u0645\u0644\u062E\u0635 \u0644\u0644\u0645\u0631\u0627\u062C\u0639\u0629 \u0627\u0644\u0633\u0631\u064A\u0639\u0629 \u0648\u0644\u064A\u0633 \u0628\u062F\u064A\u0644\u064B\u0627 \u0639\u0646 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A. \u0643\u0644 \u062F\u0631\u0633 \u064A\u064F\u0639\u0631\u0636 \u0628\u0645\u0633\u062A\u0648\u0649 \u0627\u0644\u062A\u0641\u0635\u064A\u0644 \u0627\u0644\u0645\u062A\u0627\u062D \u062D\u0627\u0644\u064A\u064B\u0627."})]}):(0,w.jsx)("p",{className:"ed-mut",children:"\u0645\u0644\u062E\u0635 \u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0642\u064A\u062F \u0627\u0644\u0625\u0639\u062F\u0627\u062F."})}var h5=()=>(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("h2",{className:"ed-h2",children:"\u{1F517} \u0631\u0648\u0627\u0628\u0637 \u0645\u0633\u0627\u0639\u062F\u0629 \u0644\u0644\u0645\u0630\u0627\u0643\u0631\u0629 (\u0645\u0635\u0627\u062F\u0631 \u0631\u0633\u0645\u064A\u0629)"}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("span",{className:"src-ic",children:(0,w.jsx)(ho,{})}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:"\u0628\u0646\u0643 \u0627\u0644\u0645\u0639\u0631\u0641\u0629 \u0627\u0644\u0645\u0635\u0631\u064A"}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0645\u0643\u062A\u0628\u0629 \u0631\u0642\u0645\u064A\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0643\u0644 \u0627\u0644\u0637\u0644\u0627\u0628: \u0634\u0631\u0648\u062D\u0627\u062A \u0648\u0645\u0631\u0627\u062C\u0639 \u0648\u0623\u0628\u062D\u0627\u062B"})]}),(0,w.jsx)(Ht,{href:"https://www.ekb.eg",children:"ekb.eg"})]}),(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("span",{className:"src-ic",children:(0,w.jsx)(ho,{})}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:"\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062F\u0631\u0648\u0633 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629\u060C \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645"}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u062F\u0631\u0648\u0633 \u0645\u0635\u0646\u0641\u0629 \u0628\u0627\u0644\u0635\u0641 \u0648\u0627\u0644\u0645\u0627\u062F\u0629 \u0645\u0646 \u0627\u0644\u0648\u0632\u0627\u0631\u0629"})]}),(0,w.jsx)(Ht,{href:"https://lessons.moe.gov.eg",children:"lessons.moe.gov.eg"})]}),(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("span",{className:"src-ic",children:(0,w.jsx)(ho,{})}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:"\u0645\u0646\u0635\u0629 \u0627\u0644\u062F\u0631\u0627\u0633\u0629 \u0627\u0644\u0625\u0644\u0643\u062A\u0631\u0648\u0646\u064A\u0629\u060C \u0628\u0646\u0643 \u0627\u0644\u0645\u0639\u0631\u0641\u0629"}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0645\u0630\u0627\u0643\u0631\u0629 \u0648\u0645\u062D\u062A\u0648\u0649 \u062A\u0639\u0644\u064A\u0645\u064A \u0628\u0627\u0644\u0645\u0646\u0627\u0647\u062C \u0627\u0644\u0645\u0635\u0631\u064A\u0629"})]}),(0,w.jsx)(Ht,{href:"https://study.moe.gov.eg",children:"study.moe.gov.eg"})]}),(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("span",{className:"src-ic",children:(0,w.jsx)(ho,{})}),(0,w.jsxs)("div",{className:"grow",children:[(0,w.jsx)("b",{children:"\u0645\u0648\u0642\u0639 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0627\u0644\u0641\u0646\u064A"}),(0,w.jsx)("div",{className:"ed-mut ed-note",children:"\u0623\u062E\u0628\u0627\u0631 \u0648\u0645\u0633\u062A\u062C\u062F\u0627\u062A \u0648\u0645\u0648\u0627\u062F \u062A\u0639\u0644\u064A\u0645\u064A\u0629 \u0631\u0633\u0645\u064A\u0629"})]}),(0,w.jsx)(Ht,{href:"https://moe.gov.eg",children:"moe.gov.eg"})]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0644\u0648 \u0644\u0645 \u064A\u0641\u062A\u062D \u0623\u064A \u0631\u0627\u0628\u0637 \u0645\u0646 \u062F\u0627\u062E\u0644 \u0627\u0644\u0645\u0646\u0635\u0629\u060C \u0627\u0636\u063A\u0637 \xAB\u0646\u0633\u062E\xBB \u0648\u0627\u0644\u0635\u0642\u0647 \u0641\u064A \u0645\u062A\u0635\u0641\u062D\u0643."})]})]});var y5=({g:t,s:e,t:a})=>{let s=cc.filter(n=>n.g===t&&n.t===a&&(!e||n.s===e));return(0,w.jsx)(w.Fragment,{children:s.map(n=>(0,w.jsxs)("div",{className:"ed-book",children:[(0,w.jsx)("div",{className:"grow",children:(0,w.jsx)("b",{children:n.title})}),(0,w.jsx)(Jc,{href:Py(n.vid),children:"\u0645\u0634\u0627\u0647\u062F\u0629 \u0639\u0644\u0649 \u064A\u0648\u062A\u064A\u0648\u0628"})]},n.vid))})};function d5({route:t,go:e,back:a,lessons:s,me:n,award:i,saveMe:o,say:c,user:p}){let h=s.find(S=>S.id===t.id),[m,y]=(0,V.useState)("pdf"),[d,r]=(0,V.useState)(!1),[x,g]=(0,V.useState)(0),[z,u]=(0,V.useState)(1),[l,b]=(0,V.useState)("480p"),Z=150,W=(0,V.useRef)(!1);(0,V.useEffect)(()=>{if(!d)return;let S=setInterval(()=>g(rt=>Math.min(Z,rt+z)),1e3);return()=>clearInterval(S)},[d,z]),(0,V.useEffect)(()=>{x>=Z&&r(!1),x>=Z*.9&&!W.current&&p&&!n.prog[h?.id||""]?.watched&&(W.current=!0,i(10,[],{...n.prog,[h.id]:{...n.prog[h.id]||{best:-1},watched:!0}}),c("+10 \u0646\u0642\u0627\u0637 \u0644\u0645\u0634\u0627\u0647\u062F\u0629 \u0627\u0644\u062F\u0631\u0633"))},[x]);let[M,X]=(0,V.useState)(n.notes[t.id]||""),[G,q]=(0,V.useState)("");if(!h)return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsx)("p",{children:"\u0627\u0644\u062F\u0631\u0633 \u063A\u064A\u0631 \u0645\u0648\u062C\u0648\u062F."})]});let f=Fs(h.grade),v=j3(h.subject),J=Z/h.points.length,A=Math.min(h.points.length-1,Math.floor(x/J)),Nt=n.comments[h.id]||[],oa=()=>{if(!G.trim())return;if(!p)return c("\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0623\u0648\u0644\u064B\u0627");let S=[...Nt,{by:p.name,text:G.trim(),ts:Date.now()}];o({comments:{...n.comments,[h.id]:S.slice(-20)}}),q("")},U=()=>{if(!p)return c("\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0623\u0648\u0644\u064B\u0627");o({notes:{...n.notes,[h.id]:M.slice(0,800)},badges:Array.from(new Set([...n.badges,"note"]))}),c("\u062A\u0645 \u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0629")},ot=()=>e({p:"quiz",key:na(),title:"\u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643: "+h.unitTitle,qs:An(h.qs),minutes:3,lessonId:h.id});return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:a}),(0,w.jsxs)("p",{className:"ed-mut",children:[f.short," \xB7 ",v.name," \xB7 ",Dc(h.term)," \xB7 \u0627\u0644\u0648\u062D\u062F\u0629 ",h.unit]}),(0,w.jsx)("h2",{className:"ed-h2",children:(0,w.jsx)(Fe,{s:h.title})}),!h.custom&&(0,w.jsx)("p",{className:"ed-tag",style:{marginInlineStart:0},children:"\u062F\u0631\u0633 \u0646\u0645\u0648\u0630\u062C\u064A \u0644\u0644\u062A\u062C\u0631\u0628\u0629\u060C \u0644\u064A\u0633 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A"}),(0,w.jsxs)("div",{className:"ed-player",dir:"ltr",children:[(0,w.jsxs)("div",{className:"ed-screen",dir:"rtl",children:[(0,w.jsx)("small",{children:h.video?"\u0645\u0644\u0641 \u0627\u0644\u0641\u064A\u062F\u064A\u0648: "+h.video:"\u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0634\u0631\u062D (\u0641\u064A\u062F\u064A\u0648 \u062A\u062C\u0631\u064A\u0628\u064A)"}),(0,w.jsxs)("div",{className:"ed-slide",children:[(0,w.jsx)("span",{children:(0,w.jsxs)("bdi",{dir:"ltr",children:[A+1," / ",h.points.length]})}),(0,w.jsx)("p",{children:(0,w.jsx)(kc,{s:h.points[A]})})]},A),(0,w.jsx)("button",{type:"button",className:"ed-play","aria-label":d?"\u0625\u064A\u0642\u0627\u0641":"\u062A\u0634\u063A\u064A\u0644",onClick:()=>{x>=Z&&g(0),r(!d)},children:d?"\u23F8":"\u25B6"})]}),(0,w.jsxs)("div",{className:"ed-ctrl",children:[(0,w.jsx)("button",{type:"button",onClick:()=>g(Math.max(0,x-10)),children:"\u23EA10"}),(0,w.jsx)("button",{type:"button",onClick:()=>r(!d),children:d?"\u23F8":"\u25B6"}),(0,w.jsx)("button",{type:"button",onClick:()=>g(Math.min(Z,x+10)),children:"10\u23E9"}),(0,w.jsx)("input",{type:"range",min:0,max:Z,value:x,onChange:S=>g(+S.target.value),"aria-label":"\u0634\u0631\u064A\u0637 \u0627\u0644\u062A\u0642\u062F\u0645"}),(0,w.jsxs)("span",{dir:"ltr",children:[Jd(x)," / ",Jd(Z)]}),(0,w.jsx)("select",{value:z,onChange:S=>u(+S.target.value),"aria-label":"\u0627\u0644\u0633\u0631\u0639\u0629",children:[.5,1,1.25,1.5,2].map(S=>(0,w.jsxs)("option",{value:S,children:[S,"x"]},S))}),(0,w.jsx)("select",{value:l,onChange:S=>b(S.target.value),"aria-label":"\u0627\u0644\u062C\u0648\u062F\u0629",children:["360p","480p","720p","1080p"].map(S=>(0,w.jsx)("option",{children:S},S))})]})]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0627\u0644\u0641\u064A\u062F\u064A\u0648 \u0647\u0646\u0627 \u0645\u0639\u0627\u064A\u0646\u0629 \u0646\u0635\u064A\u0629 \u0645\u062A\u062D\u0631\u0643\u0629 \u0644\u0644\u0634\u0631\u062D. \u062A\u0634\u063A\u064A\u0644 \u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0627\u0644\u0645\u0639\u0644\u0645 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u064A\u0623\u062A\u064A \u0645\u0639 \u0631\u0641\u0639 \u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0639\u0644\u0649 \u0627\u0644\u062E\u0627\u062F\u0645."}),(0,w.jsx)("div",{className:"ed-tabs",children:[["pdf","\u0645\u0644\u062E\u0635 PDF"],["pts","\u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637"],["note","\u0645\u0644\u0627\u062D\u0638\u0627\u062A\u064A"],["qa","\u0623\u0633\u0626\u0644\u0629 \u0648\u062A\u0639\u0644\u064A\u0642\u0627\u062A"]].map(([S,rt])=>(0,w.jsx)("button",{type:"button",className:m===S?"on":"",onClick:()=>y(S),children:rt},S))}),(0,w.jsxs)("div",{className:"ed-card",children:[m==="pdf"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("div",{className:"ed-pdf",children:[(0,w.jsxs)("b",{children:["\u0645\u0644\u062E\u0635: ",h.unitTitle]}),(0,w.jsx)("ul",{children:h.points.map((S,rt)=>(0,w.jsx)("li",{children:(0,w.jsx)(kc,{s:S})},rt))})]}),h.pdf&&(0,w.jsxs)("p",{className:"ed-mut",children:["\u0645\u0644\u0641 PDF \u0627\u0644\u0645\u0631\u0641\u0648\u0639: ",h.pdf]}),(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0647\u0630\u0647 \u0645\u0639\u0627\u064A\u0646\u0629 \u0627\u0644\u0645\u0644\u062E\u0635 \u062F\u0627\u062E\u0644 \u0627\u0644\u0635\u0641\u062D\u0629. \u062A\u062D\u0645\u064A\u0644 \u0645\u0644\u0641 PDF \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0645\u062A\u0627\u062D \u0628\u0639\u062F \u0631\u0628\u0637 \u0627\u0644\u0643\u062A\u0628 \u0648\u0627\u0644\u0645\u0644\u0641\u0627\u062A."})]}),m==="pts"&&(0,w.jsx)("ol",{className:"ed-pts",children:h.points.map((S,rt)=>(0,w.jsx)("li",{children:(0,w.jsx)(kc,{s:S})},rt))}),m==="note"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("textarea",{className:"ed-in ed-tall",placeholder:"\u0627\u0643\u062A\u0628 \u0645\u0644\u0627\u062D\u0638\u0627\u062A\u0643 \u0647\u0646\u0627\u2026",value:M,onChange:S=>X(S.target.value)}),(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:U,children:"\u062D\u0641\u0638 \u0627\u0644\u0645\u0644\u0627\u062D\u0638\u0629"})]}),m==="qa"&&(0,w.jsxs)(w.Fragment,{children:[Nt.length===0&&(0,w.jsx)("p",{className:"ed-mut",children:"\u0644\u0627 \u062A\u0648\u062C\u062F \u062A\u0639\u0644\u064A\u0642\u0627\u062A \u0628\u0639\u062F. \u0627\u0633\u0623\u0644 \u0627\u0644\u0645\u0639\u0644\u0645!"}),Nt.map((S,rt)=>(0,w.jsxs)("div",{className:"ed-cm"+(S.by==="\u0627\u0644\u0645\u0639\u0644\u0645"?" t":""),children:[(0,w.jsx)("b",{children:S.by}),(0,w.jsx)("p",{children:S.text})]},rt)),(0,w.jsx)("textarea",{className:"ed-in",placeholder:"\u0627\u0643\u062A\u0628 \u0633\u0624\u0627\u0644\u0643 \u0623\u0648 \u062A\u0639\u0644\u064A\u0642\u0643\u2026",value:G,onChange:S=>q(S.target.value)}),(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:oa,children:"\u0625\u0631\u0633\u0627\u0644"})]})]}),(0,w.jsx)("button",{type:"button",className:"ed-btn big wide",onClick:ot,children:"\u{1F3AF} \u0627\u062E\u062A\u0628\u0631 \u0646\u0641\u0633\u0643"})]})}var Sd=t=>{let e=2166136261;for(let a=0;a<t.length;a++)e^=t.charCodeAt(a),e=Math.imul(e,16777619);return e>>>0},m5=t=>{if(t.type!=="mcq"||!Array.isArray(t.options)||t.options.length<3||t.options.some(c=>/ما سبق|الإجابات السابقة|كلاهما|كلتا|مما سبق|لا شيء مما|^[أابجد]\)/.test(String(c))))return t;let e=t.options.length,s=Sd(String(t.id))%e,n=t.options.map((c,p)=>p).filter(c=>c!==t.answer);n.sort((c,p)=>Sd(t.id+":"+c)-Sd(t.id+":"+p));let i=[],o=0;for(let c=0;c<e;c++)i.push(c===s?t.answer:n[o++]);return{...t,options:i.map(c=>t.options[c]),answer:s}};function l5({route:t,back:e,home:a,user:s,me:n,award:i,saveMe:o,say:c,go:p}){let h=(0,V.useMemo)(()=>t.qs.map(m5),[t.qs]),[m,y]=(0,V.useState)(0),[d,r]=(0,V.useState)({}),[x,g]=(0,V.useState)(null),[z,u]=(0,V.useState)((t.minutes||3)*60),l=(0,V.useRef)(!1),b=(W=!1)=>{if(l.current)return;l.current=!0;let M=h.map(v=>{let J=d[v.id],A=v.type==="fill"?$r(J||"",v.answer):J===v.answer;return{q:v,a:J,ok:A}}),X=M.filter(v=>v.ok).length,G=Math.round(100*X/h.length),q=X*10+(G===100?20:0),f=["first"];if(G===100&&f.push("perfect"),s){let v=n.prog;t.lessonId&&(v={...v,[t.lessonId]:{...v[t.lessonId]||{},best:Math.max(G,v[t.lessonId]?.best??-1)}}),i(q,f,v,{attempts:[{t:t.title,p:G,score:X,n:h.length,ts:Date.now()},...n.attempts].slice(0,25)})}g({rows:M,score:X,p:G,xp:q,auto:W})};if((0,V.useEffect)(()=>{if(x)return;let W=setInterval(()=>u(M=>M-1),1e3);return()=>clearInterval(W)},[x]),(0,V.useEffect)(()=>{z<=0&&!x&&b(!0)},[z]),x)return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("h2",{className:"ed-h2",children:"\u0627\u0644\u0646\u062A\u064A\u062C\u0629"}),(0,w.jsxs)("div",{className:"ed-big "+(x.p>=60?"ok":"no"),children:[(0,w.jsxs)("bdi",{children:[x.score," / ",h.length]}),(0,w.jsxs)("small",{children:[x.p,"% \xB7 ",x.p>=60?"\u0646\u0627\u062C\u062D \u{1F389}":"\u062D\u0627\u0648\u0644 \u0645\u0631\u0629 \u0623\u062E\u0631\u0649 \u{1F4AA}"]})]}),(0,w.jsxs)("p",{className:"ed-c",children:[s?`+${x.xp} نقطة خبرة`:"\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0644\u062A\u062D\u0641\u0638 \u0646\u0642\u0627\u0637\u0643 \u0648\u062F\u0631\u062C\u0627\u062A\u0643.",x.auto?" (\u0627\u0646\u062A\u0647\u0649 \u0627\u0644\u0648\u0642\u062A \u0648\u062A\u0645 \u0627\u0644\u062A\u0633\u0644\u064A\u0645 \u062A\u0644\u0642\u0627\u0626\u064A\u064B\u0627)":""]}),x.rows.map((W,M)=>(0,w.jsxs)("div",{className:"ed-rev "+(W.ok?"ok":"no"),children:[(0,w.jsxs)("b",{children:[M+1,". ",(0,w.jsx)(Fe,{s:W.q.text})]}),(0,w.jsxs)("p",{children:["\u0625\u062C\u0627\u0628\u062A\u0643: ",W.q.type==="fill"?W.a||"\u0644\u0645 \u062A\u062C\u0628":W.a===void 0?"\u0644\u0645 \u062A\u062C\u0628":Gt(W.q.options[W.a])]}),!W.ok&&(0,w.jsxs)("p",{children:["\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629: ",W.q.type==="fill"?W.q.answer.split("|")[0]:Gt(W.q.options[W.q.answer])]}),W.q.why&&String(W.q.why).trim()&&!/^\s*الإجابة الصحيحة/.test(String(W.q.why))&&(0,w.jsxs)("p",{className:"ed-exp",children:["\u{1F4A1} ",(0,w.jsx)(Fe,{s:W.q.why})]})]},M)),(0,w.jsxs)("div",{className:"ed-row",children:[(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:()=>p({...t,key:na(),qs:An(h)}),children:"\u0625\u0639\u0627\u062F\u0629 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631"}),(0,w.jsx)("button",{type:"button",className:"ed-btn ghost",onClick:e,children:"\u0631\u062C\u0648\u0639"})]})]});let Z=h[m];return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsxs)("div",{className:"ed-row",children:[(0,w.jsx)("b",{className:"grow",children:t.title}),(0,w.jsxs)("span",{className:"ed-timer"+(z<30?" low":""),children:["\u23F1 ",Jd(z)]})]}),(0,w.jsx)("div",{className:"ed-bar2",children:(0,w.jsx)("i",{style:{width:(m+1)/h.length*100+"%"}})}),(0,w.jsxs)("p",{className:"ed-mut",children:["\u0627\u0644\u0633\u0624\u0627\u0644 ",m+1," \u0645\u0646 ",h.length]}),(0,w.jsx)("h3",{children:(0,w.jsx)(Fe,{s:Z.text})}),Z.type==="fill"?(0,w.jsx)("input",{className:"ed-in",value:d[Z.id]||"",placeholder:"\u0627\u0643\u062A\u0628 \u0625\u062C\u0627\u0628\u062A\u0643",dir:"auto",onChange:W=>r({...d,[Z.id]:W.target.value})}):Z.options.map((W,M)=>(0,w.jsx)("button",{type:"button",className:"ed-opt"+(d[Z.id]===M?" sel":""),onClick:()=>r({...d,[Z.id]:M}),children:(0,w.jsx)(Fe,{s:W})},M)),(0,w.jsxs)("div",{className:"ed-row",children:[(0,w.jsx)("button",{type:"button",className:"ed-btn ghost",disabled:m===0,onClick:()=>y(m-1),children:"\u0627\u0644\u0633\u0627\u0628\u0642"}),m<h.length-1?(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:()=>y(m+1),children:"\u0627\u0644\u062A\u0627\u0644\u064A"}):(0,w.jsx)("button",{type:"button",className:"ed-btn big",onClick:()=>b(),children:"\u062A\u0633\u0644\u064A\u0645 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631"})]})]})}function u5({user:t,me:e,home:a,go:s,isDone:n}){if(!t)return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("p",{children:"\u0633\u062C\u0651\u0644 \u062F\u062E\u0648\u0644\u0643 \u0644\u0639\u0631\u0636 \u0644\u0648\u062D\u062A\u0643."}),(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:()=>s({p:"auth"}),children:"\u062F\u062E\u0648\u0644"})]});let i=Fs(t.grade),o=Math.floor(e.xp/100)+1;return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsxs)("h2",{className:"ed-h2",children:["\u0623\u0647\u0644\u064B\u0627 ",t.name," \u{1F44B}"]}),(0,w.jsx)("p",{className:"ed-mut",children:i.name}),(0,w.jsxs)("div",{className:"ed-grid4",children:[(0,w.jsxs)("div",{className:"ed-stat",children:[(0,w.jsx)("b",{children:e.xp}),"\u0646\u0642\u0637\u0629 \u062E\u0628\u0631\u0629"]}),(0,w.jsxs)("div",{className:"ed-stat",children:[(0,w.jsx)("b",{children:o}),"\u0627\u0644\u0645\u0633\u062A\u0648\u0649"]}),(0,w.jsxs)("div",{className:"ed-stat",children:[(0,w.jsx)("b",{children:Object.values(e.prog).filter(c=>c.best>=60).length}),"\u062F\u0631\u0648\u0633 \u0645\u0643\u062A\u0645\u0644\u0629"]}),(0,w.jsxs)("div",{className:"ed-stat",children:[(0,w.jsx)("b",{children:e.attempts.length}),"\u0627\u062E\u062A\u0628\u0627\u0631\u0627\u062A"]})]}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsxs)("b",{children:["\u0645\u0633\u062A\u0648\u0649 ",o,": ",e.xp%100,"/100"]}),(0,w.jsx)("div",{className:"ed-bar2",children:(0,w.jsx)("i",{style:{width:e.xp%100+"%"}})})]}),(0,w.jsx)("h3",{children:"\u062A\u0642\u062F\u0645\u0643 \u0641\u064A \u0627\u0644\u0645\u0648\u0627\u062F"}),(0,w.jsx)("div",{className:"ed-card",children:no(t.grade).map(c=>{let p=Ds(t.grade+"-"+c.id),h=Kd(t.grade+"-"+c.id,n);return(0,w.jsxs)("button",{type:"button",className:"ed-prow",onClick:()=>s({p:"subject",g:t.grade,s:c.id}),children:[(0,w.jsxs)("span",{children:[c.icon," ",c.name," ",(0,w.jsxs)("small",{className:"ed-mut",children:["(",ps(p),")"]})]}),(0,w.jsx)("div",{className:"ed-bar2",children:(0,w.jsx)("i",{style:{width:h+"%"}})}),(0,w.jsxs)("span",{children:[h,"%"]})]},c.id)})}),(0,w.jsx)("h3",{children:"\u0627\u0644\u0623\u0648\u0633\u0645\u0629"}),(0,w.jsx)("div",{className:"ed-badges",children:Object.keys(kd).map(c=>(0,w.jsxs)("div",{className:"ed-badge"+(e.badges.includes(c)?" on":""),children:[(0,w.jsx)("span",{children:kd[c][0]}),(0,w.jsx)("small",{children:kd[c][1]})]},c))}),(0,w.jsx)("h3",{children:"\u0633\u062C\u0644 \u0627\u0644\u062F\u0631\u062C\u0627\u062A"}),(0,w.jsx)("div",{className:"ed-card",children:e.attempts.length===0?(0,w.jsx)("p",{className:"ed-mut",children:"\u0644\u0645 \u062A\u064F\u062C\u0631\u0650 \u0623\u064A \u0627\u062E\u062A\u0628\u0627\u0631 \u0628\u0639\u062F."}):e.attempts.map((c,p)=>(0,w.jsxs)("div",{className:"ed-hist",children:[(0,w.jsx)("span",{children:c.t}),(0,w.jsxs)("b",{className:c.p>=60?"ok":"no",children:[(0,w.jsxs)("bdi",{children:[c.score,"/",c.n]})," \xB7 ",c.p,"%"]})]},p))})]})}function r5({user:t,custom:e,setCustom:a,lessons:s,auth:n,say:i,go:o}){let[c,p]=(0,V.useState)("stats"),[h,m]=(0,V.useState)("g1"),[y,d]=(0,V.useState)("ar"),[r,x]=(0,V.useState)("");if(t?.role!=="teacher")return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("p",{children:"\u0647\u0630\u0647 \u0627\u0644\u0635\u0641\u062D\u0629 \u0644\u0644\u0645\u0639\u0644\u0645\u064A\u0646 \u0641\u0642\u0637."}),(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:()=>o({p:"auth"}),children:"\u062F\u062E\u0648\u0644 \u0643\u0645\u0639\u0644\u0645 \u062A\u062C\u0631\u064A\u0628\u064A"})]});let g=s.filter(z=>z.grade===h&&z.subject===y);return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("h2",{className:"ed-h2",children:"\u0644\u0648\u062D\u0629 \u0627\u0644\u0645\u0639\u0644\u0645"}),(0,w.jsx)("div",{className:"ed-tabs",children:[["stats","\u0627\u0644\u0625\u062D\u0635\u0627\u0626\u064A\u0627\u062A"],["content","\u0627\u0644\u062F\u0631\u0648\u0633"],["add","\u0625\u0636\u0627\u0641\u0629 \u062F\u0631\u0633"],["q","\u0625\u0636\u0627\u0641\u0629 \u0633\u0624\u0627\u0644"],["books","\u0627\u0644\u0643\u062A\u0628"]].map(([z,u])=>(0,w.jsx)("button",{type:"button",className:c===z?"on":"",onClick:()=>p(z),children:u},z))}),c==="stats"&&(0,w.jsx)(b5,{lessons:s,auth:n}),c!=="stats"&&(0,w.jsxs)("div",{className:"ed-row",children:[(0,w.jsx)("select",{className:"ed-in",value:h,onChange:z=>m(z.target.value),children:Et.map(z=>(0,w.jsx)("option",{value:z.id,children:z.name},z.id))}),(0,w.jsx)("select",{className:"ed-in",value:y,onChange:z=>d(z.target.value),children:sa.map(z=>(0,w.jsx)("option",{value:z.id,children:z.name},z.id))})]}),c==="content"&&(0,w.jsxs)("div",{className:"ed-card",children:[g.map(z=>(0,w.jsxs)("div",{className:"ed-lrow",children:[(0,w.jsxs)("span",{className:"grow",children:[Dc(z.term)," \xB7 ",z.title," ",(0,w.jsxs)("small",{className:"ed-mut",children:["(",ro(z.qs.length),")"]})]}),r===z.id?(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("button",{type:"button",className:"ed-btn sm danger",onClick:()=>{a({...e,removed:[...e.removed,z.id],lessons:e.lessons.filter(u=>u.id!==z.id)}),x(""),i("\u062A\u0645 \u062D\u0630\u0641 \u0627\u0644\u062F\u0631\u0633")},children:"\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u062D\u0630\u0641"}),(0,w.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>x(""),children:"\u0625\u0644\u063A\u0627\u0621"})]}):(0,w.jsx)("button",{type:"button",className:"ed-btn sm ghost",onClick:()=>x(z.id),children:"\u062D\u0630\u0641"})]},z.id)),g.length===0&&(0,w.jsx)("p",{className:"ed-mut",children:"\u0644\u0627 \u062A\u0648\u062C\u062F \u062F\u0631\u0648\u0633."})]}),c==="add"&&(0,w.jsx)(g5,{g:h,s:y,custom:e,setCustom:a,say:i}),c==="q"&&(0,w.jsx)(x5,{ls:g,custom:e,setCustom:a,say:i}),c==="books"&&(0,w.jsx)(z5,{g:h,s:y,custom:e,setCustom:a,say:i})]})}function b5({lessons:t,auth:e}){let a=e.users.filter(s=>s.role==="student").length;return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("p",{className:"ed-mut ed-note",children:"\u0623\u0631\u0642\u0627\u0645 \u062D\u0642\u064A\u0642\u064A\u0629 \u0645\u0646 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632 \u0641\u0642\u0637\u060C \u0648\u0644\u0627 \u062A\u064F\u062C\u0645\u0639 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0637\u0644\u0627\u0628 \u0639\u0644\u0649 \u0623\u064A \u062E\u0627\u062F\u0645."}),(0,w.jsxs)("div",{className:"ed-grid4",children:[(0,w.jsxs)("div",{className:"ed-stat",children:[(0,w.jsx)("b",{children:a}),"\u0637\u0644\u0627\u0628 \u0645\u0633\u062C\u0644\u0648\u0646 \u0639\u0644\u0649 \u0647\u0630\u0627 \u0627\u0644\u062C\u0647\u0627\u0632"]}),(0,w.jsxs)("div",{className:"ed-stat",children:[(0,w.jsx)("b",{children:t.length})," ",H3(t.length)]})]})]})}function g5({g:t,s:e,custom:a,setCustom:s,say:n}){let[i,o]=(0,V.useState)({term:1,unit:"",title:"",points:"",video:"",pdf:""}),[c,p]=(0,V.useState)(""),h=(y,d)=>o({...i,[y]:d}),m=()=>{let y=i.points.split(`
`).map(g=>g.trim()).filter(Boolean);if(!i.title.trim()||!i.unit.trim()||y.length<1)return p("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645 \u0627\u0644\u0648\u062D\u062F\u0629 \u0648\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062F\u0631\u0633 \u0648\u0646\u0642\u0637\u0629 \u0648\u0627\u062D\u062F\u0629 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644");let d="c-"+na(),r=3+a.lessons.filter(g=>g.grade===t&&g.subject===e&&g.term===i.term).length,x={id:d,grade:t,subject:e,term:+i.term,unit:r,unitTitle:i.unit.trim(),title:i.title.trim(),points:y,qs:[],custom:!0,video:i.video,pdf:i.pdf};s({...a,lessons:[...a.lessons,x]}),o({term:1,unit:"",title:"",points:"",video:"",pdf:""}),p(""),n("\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u062F\u0631\u0633. \u0623\u0636\u0641 \u0644\u0647 \u0623\u0633\u0626\u0644\u0629 \u0645\u0646 \u062A\u0628\u0648\u064A\u0628 \u0625\u0636\u0627\u0641\u0629 \u0633\u0624\u0627\u0644")};return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("label",{children:"\u0627\u0644\u0641\u0635\u0644"}),(0,w.jsx)("select",{className:"ed-in",value:i.term,onChange:y=>h("term",+y.target.value),children:(0,w.jsx)("option",{value:1,children:"\u0627\u0644\u0623\u0648\u0644"})}),(0,w.jsx)("label",{children:"\u0627\u0633\u0645 \u0627\u0644\u0648\u062D\u062F\u0629"}),(0,w.jsx)("input",{className:"ed-in",value:i.unit,onChange:y=>h("unit",y.target.value)}),(0,w.jsx)("label",{children:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062F\u0631\u0633"}),(0,w.jsx)("input",{className:"ed-in",value:i.title,onChange:y=>h("title",y.target.value)}),(0,w.jsx)("label",{children:"\u0623\u0647\u0645 \u0627\u0644\u0646\u0642\u0627\u0637 (\u0643\u0644 \u0646\u0642\u0637\u0629 \u0641\u064A \u0633\u0637\u0631)"}),(0,w.jsx)("textarea",{className:"ed-in ed-tall",value:i.points,onChange:y=>h("points",y.target.value)}),(0,w.jsx)("label",{children:"\u0631\u0641\u0639 \u0641\u064A\u062F\u064A\u0648 (\u0627\u0633\u0645 \u0627\u0644\u0645\u0644\u0641 \u0641\u0642\u0637 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629)"}),(0,w.jsx)("input",{className:"ed-in",type:"file",accept:"video/*",onChange:y=>h("video",y.target.files?.[0]?.name||"")}),(0,w.jsx)("label",{children:"\u0631\u0641\u0639 \u0645\u0644\u0641 PDF (\u0627\u0633\u0645 \u0627\u0644\u0645\u0644\u0641 \u0641\u0642\u0637 \u0641\u064A \u0647\u0630\u0647 \u0627\u0644\u0646\u0633\u062E\u0629)"}),(0,w.jsx)("input",{className:"ed-in",type:"file",accept:"application/pdf",onChange:y=>h("pdf",y.target.files?.[0]?.name||"")}),c&&(0,w.jsx)("p",{className:"ed-bad",children:c}),(0,w.jsx)("button",{type:"button",className:"ed-btn big",onClick:m,children:"\u062D\u0641\u0638 \u0627\u0644\u062F\u0631\u0633"})]})}function x5({ls:t,custom:e,setCustom:a,say:s}){let[n,i]=(0,V.useState)(""),[o,c]=(0,V.useState)("mcq"),[p,h]=(0,V.useState)(""),[m,y]=(0,V.useState)(["","","",""]),[d,r]=(0,V.useState)(0),[x,g]=(0,V.useState)(0),[z,u]=(0,V.useState)(""),[l,b]=(0,V.useState)(""),[Z,W]=(0,V.useState)(""),M=()=>{let X=t.find(v=>v.id===n);if(!X)return W("\u0627\u062E\u062A\u0631 \u0627\u0644\u062F\u0631\u0633");if(!p.trim())return W("\u0627\u0643\u062A\u0628 \u0646\u0635 \u0627\u0644\u0633\u0624\u0627\u0644");let G;if(o==="mcq"){if(m.map(J=>J.trim()).filter(Boolean).length<2||!m[d]?.trim())return W("\u0627\u0643\u062A\u0628 \u062E\u064A\u0627\u0631\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0623\u0642\u0644 \u0648\u062D\u062F\u062F \u0627\u0644\u0635\u062D\u064A\u062D");G={id:na(),type:"mcq",text:p.trim(),options:m.map(J=>J.trim()),answer:d,why:l}}else if(o==="tf")G={id:na(),type:"tf",text:p.trim(),options:["\u0635\u062D","\u062E\u0637\u0623"],answer:x,why:l};else{if(!z.trim())return W("\u0627\u0643\u062A\u0628 \u0627\u0644\u0625\u062C\u0627\u0628\u0629");G={id:na(),type:"fill",text:p.trim(),options:[],answer:z.trim(),why:l}}if(G.type==="mcq"){let v=G.options.map((J,A)=>[J,A]).filter(J=>J[0]);G={...G,options:v.map(J=>J[0]),answer:v.findIndex(J=>J[1]===d)}}let q={...X,qs:[...X.qs,G],custom:!0},f=!X.custom;a({...e,removed:f?[...e.removed,X.id]:e.removed,lessons:[...e.lessons.filter(v=>v.id!==X.id),q]}),h(""),y(["","","",""]),u(""),b(""),W(""),s("\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0633\u0624\u0627\u0644")};return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("label",{children:"\u0627\u0644\u062F\u0631\u0633"}),(0,w.jsxs)("select",{className:"ed-in",value:n,onChange:X=>i(X.target.value),children:[(0,w.jsx)("option",{value:"",children:"\u0627\u062E\u062A\u0631\u2026"}),t.map(X=>(0,w.jsxs)("option",{value:X.id,children:[Dc(X.term)," \xB7 ",X.unitTitle]},X.id))]}),(0,w.jsx)("label",{children:"\u0646\u0648\u0639 \u0627\u0644\u0633\u0624\u0627\u0644"}),(0,w.jsxs)("select",{className:"ed-in",value:o,onChange:X=>c(X.target.value),children:[(0,w.jsx)("option",{value:"mcq",children:"\u0627\u062E\u062A\u064A\u0627\u0631 \u0645\u0646 \u0645\u062A\u0639\u062F\u062F"}),(0,w.jsx)("option",{value:"tf",children:"\u0635\u062D \u0648\u062E\u0637\u0623"}),(0,w.jsx)("option",{value:"fill",children:"\u0623\u0643\u0645\u0644"})]}),(0,w.jsx)("label",{children:"\u0646\u0635 \u0627\u0644\u0633\u0624\u0627\u0644"}),(0,w.jsx)("input",{className:"ed-in",value:p,onChange:X=>h(X.target.value)}),o==="mcq"&&m.map((X,G)=>(0,w.jsxs)("div",{className:"ed-row",children:[(0,w.jsx)("input",{type:"radio",name:"okopt",checked:d===G,onChange:()=>r(G),"aria-label":"\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629"}),(0,w.jsx)("input",{className:"ed-in grow",placeholder:"\u0627\u0644\u062E\u064A\u0627\u0631 "+(G+1),value:X,onChange:q=>y(m.map((f,v)=>v===G?q.target.value:f))})]},G)),o==="tf"&&(0,w.jsxs)("select",{className:"ed-in",value:x,onChange:X=>g(+X.target.value),children:[(0,w.jsx)("option",{value:0,children:"\u0627\u0644\u0625\u062C\u0627\u0628\u0629: \u0635\u062D"}),(0,w.jsx)("option",{value:1,children:"\u0627\u0644\u0625\u062C\u0627\u0628\u0629: \u062E\u0637\u0623"})]}),o==="fill"&&(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)("label",{children:"\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D\u064A\u062D\u0629 (\u0627\u0641\u0635\u0644 \u0627\u0644\u0628\u062F\u0627\u0626\u0644 \u0628\u0640 |)"}),(0,w.jsx)("input",{className:"ed-in",value:z,onChange:X=>u(X.target.value)})]}),(0,w.jsx)("label",{children:"\u062A\u0641\u0633\u064A\u0631 \u0627\u0644\u0625\u062C\u0627\u0628\u0629"}),(0,w.jsx)("input",{className:"ed-in",value:l,onChange:X=>b(X.target.value)}),Z&&(0,w.jsx)("p",{className:"ed-bad",children:Z}),(0,w.jsx)("button",{type:"button",className:"ed-btn big",onClick:M,children:"\u062D\u0641\u0638 \u0627\u0644\u0633\u0624\u0627\u0644"})]})}function z5({g:t,s:e,custom:a,setCustom:s,say:n}){let[i,o]=(0,V.useState)(""),[c,p]=(0,V.useState)(""),h=t+"-"+e,m=a.books.filter(d=>d.key===h),y=()=>{if(!i.trim()||!/^https:\/\//.test(c.trim()))return n("\u0627\u0643\u062A\u0628 \u0639\u0646\u0648\u0627\u0646\u064B\u0627 \u0648\u0631\u0627\u0628\u0637\u064B\u0627 \u064A\u0628\u062F\u0623 \u0628\u0640 https://");s({...a,books:[...a.books,{key:h,title:i.trim(),url:c.trim()}]}),o(""),p(""),n("\u062A\u0645\u062A \u0625\u0636\u0627\u0641\u0629 \u0627\u0644\u0643\u062A\u0627\u0628")};return(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("p",{className:"ed-mut",children:"\u0623\u0636\u0641 \u0631\u0627\u0628\u0637 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A \u0644\u0647\u0630\u0647 \u0627\u0644\u0645\u0627\u062F\u0629 \u0644\u064A\u0638\u0647\u0631 \u0644\u0644\u0637\u0644\u0627\u0628 \u0641\u064A \u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0627\u062F\u0629."}),m.map((d,r)=>(0,w.jsx)("p",{children:(0,w.jsx)(Ht,{href:d.url,children:d.title})},r)),(0,w.jsx)("label",{children:"\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u0643\u062A\u0627\u0628"}),(0,w.jsx)("input",{className:"ed-in",value:i,onChange:d=>o(d.target.value)}),(0,w.jsx)("label",{children:"\u0627\u0644\u0631\u0627\u0628\u0637"}),(0,w.jsx)("input",{className:"ed-in",dir:"ltr",value:c,onChange:d=>p(d.target.value)}),(0,w.jsx)("button",{type:"button",className:"ed-btn",onClick:y,children:"\u0625\u0636\u0627\u0641\u0629"})]})}function Z5({back:t}){return(0,w.jsxs)(w.Fragment,{children:[(0,w.jsx)(ia,{back:t}),(0,w.jsx)("h2",{className:"ed-h2",children:"\u2139\uFE0F \u0639\u0646 \u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629"}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u0639\u0646 \u0627\u0644\u0645\u0646\u0635\u0629"}),(0,w.jsx)("p",{children:"\u0645\u0646\u0635\u0629 \u0627\u0644\u0631\u064A\u0627\u0646 \u0644\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 \u0645\u0628\u0627\u062F\u0631\u0629 \u0634\u062E\u0635\u064A\u0629 \u0645\u062C\u0627\u0646\u064A\u0629 \u0644\u0645\u0630\u0627\u0643\u0631\u0629 \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062B\u0627\u0646\u0648\u064A\u0629 (\u20662026-2027\u2069)\u060C \u0648\u0647\u064A \u063A\u064A\u0631 \u062A\u0627\u0628\u0639\u0629 \u0644\u0644\u0623\u0632\u0647\u0631 \u0627\u0644\u0634\u0631\u064A\u0641 \u0648\u0644\u0627 \u0644\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645. \u0627\u0644\u0645\u0631\u062C\u0639 \u0627\u0644\u0623\u0633\u0627\u0633\u064A \u0647\u0648 \u0627\u0644\u0643\u062A\u0627\u0628 \u0627\u0644\u0645\u062F\u0631\u0633\u064A\u060C \u0648\u0627\u0644\u0645\u0644\u062E\u0635\u0627\u062A \u0645\u0628\u0646\u064A\u0629 \u0639\u0644\u064A\u0647. \u062D\u0642\u0648\u0642 \u0627\u0644\u0643\u062A\u0628 \u0644\u0623\u0635\u062D\u0627\u0628\u0647\u0627."})]}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u0627\u0644\u0645\u0635\u0627\u062F\u0631 \u0648\u0627\u0644\u062D\u0642\u0648\u0642"}),(0,w.jsx)("p",{children:"\u0627\u0644\u0645\u0644\u062E\u0635\u0627\u062A \u0648\u0627\u0644\u0623\u0633\u0626\u0644\u0629 \u0645\u0643\u062A\u0648\u0628\u0629 \u0628\u0635\u064A\u0627\u063A\u062A\u0646\u0627 \u0627\u0639\u062A\u0645\u0627\u062F\u064B\u0627 \u0639\u0644\u0649 \u0627\u0644\u0643\u062A\u0628 \u0627\u0644\u0631\u0633\u0645\u064A\u0629\u060C \u0648\u062A\u064F\u0630\u0643\u0631 \u0627\u0644\u0627\u0642\u062A\u0628\u0627\u0633\u0627\u062A \u0627\u0644\u0642\u0635\u064A\u0631\u0629 \u0645\u0639 \u0631\u0642\u0645 \u0627\u0644\u0635\u0641\u062D\u0629. \u062D\u0642\u0648\u0642 \u0627\u0644\u0643\u062A\u0628 \u0648\u0635\u0648\u0631\u0647\u0627 \u0648\u0646\u0635\u0648\u0635\u0647\u0627 \u0645\u062D\u0641\u0648\u0638\u0629 \u0644\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u062A\u0631\u0628\u064A\u0629 \u0648\u0627\u0644\u062A\u0639\u0644\u064A\u0645 \u0648\u0642\u0637\u0627\u0639 \u0627\u0644\u0645\u0639\u0627\u0647\u062F \u0627\u0644\u0623\u0632\u0647\u0631\u064A\u0629\u060C \u0648\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u0643\u062A\u0628 \u062A\u0641\u062A\u062D \u0645\u0646 \u0645\u0648\u0627\u0642\u0639\u0647\u0645 \u0627\u0644\u0631\u0633\u0645\u064A\u0629. \u0641\u064A \u0623\u0639\u0644\u0649 \u0643\u0644 \u0645\u0627\u062F\u0629 \u0630\u064F\u0643\u0631 \u0627\u0644\u0643\u062A\u0627\u0628 \u0648\u0627\u0644\u0635\u0641 \u0648\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062F\u0631\u0627\u0633\u064A. \u0627\u0644\u0641\u064A\u062F\u064A\u0648\u0647\u0627\u062A \u0631\u0648\u0627\u0628\u0637 \u0644\u0642\u0646\u0648\u0627\u062A \u0623\u0635\u062D\u0627\u0628\u0647\u0627 \u0639\u0644\u0649 \u064A\u0648\u062A\u064A\u0648\u0628 \u0648\u0644\u0627 \u0646\u0631\u0641\u0639 \u0623\u064A \u0645\u062D\u062A\u0648\u0649 \u0645\u0646\u0647\u0627."})]}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u0627\u0644\u0645\u0624\u062B\u0631\u0627\u062A \u0627\u0644\u0635\u0648\u062A\u064A\u0629"}),(0,w.jsxs)("p",{children:["\u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0627\u0644\u0647\u0627\u062F\u0626\u0629: \xABTheta Frequency (Lofi, Chill, Calm)\xBB \u0644\u0644\u0645\u0624\u0644\u0641 ",(0,w.jsx)("bdi",{dir:"ltr",children:"HoliznaCC0"})," \u0645\u0646 \u0623\u0644\u0628\u0648\u0645 ",(0,w.jsx)("bdi",{dir:"ltr",children:"Public Domain Lofi"}),"\u060C \u0628\u062A\u0631\u062E\u064A\u0635 ",(0,w.jsx)("bdi",{dir:"ltr",children:"CC0 1.0 Universal"})," (\u0645\u0644\u0643\u064A\u0629 \u0639\u0627\u0645\u0629) \u0639\u0644\u0649 Free Music Archive. ",(0,w.jsx)(Ht,{href:"https://freemusicarchive.org/music/holiznacc0/public-domain-lofi/theta-frequency-lofi-chill-calm/",children:"\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u0642\u0637\u0648\u0639\u0629"})," \xB7 ",(0,w.jsx)(Ht,{href:"https://creativecommons.org/publicdomain/zero/1.0/",children:"\u0646\u0635 \u0627\u0644\u062A\u0631\u062E\u064A\u0635"}),"."]}),(0,w.jsxs)("p",{children:["\u0645\u0624\u062B\u0631\u0627\u062A \u0627\u0644\u0636\u063A\u0637: \u0635\u0648\u062A\u0627\u0646 \u0645\u062E\u062A\u0644\u0641\u0627\u0646 (\u062A\u064A\u0643 \u0642\u0635\u064A\u0631 \u0644\u0644\u062F\u062E\u0648\u0644/\u0627\u0644\u0641\u062A\u062D\u060C \u0648\u0646\u063A\u0645\u0629 \u0623\u063A\u0644\u0638 \u0648\u0623\u0637\u0648\u0644 \u0642\u0644\u064A\u0644\u064B\u0627 \u0644\u0632\u0631 \xAB\u0631\u062C\u0648\u0639\xBB) \u0645\u0646 \u0645\u062C\u0645\u0648\u0639\u0629 \xAB51 UI sound effects (buttons, switches and clicks)\xBB \u0644\u0644\u0645\u0624\u0644\u0641 ",(0,w.jsx)("bdi",{dir:"ltr",children:"Kenney"})," (",(0,w.jsx)("bdi",{dir:"ltr",children:"kenney.nl"}),")\u060C \u0628\u062A\u0631\u062E\u064A\u0635 ",(0,w.jsx)("bdi",{dir:"ltr",children:"CC0"}),". ",(0,w.jsx)(Ht,{href:"https://opengameart.org/content/51-ui-sound-effects-buttons-switches-and-clicks",children:"\u0635\u0641\u062D\u0629 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629"})," \xB7 ",(0,w.jsx)(Ht,{href:"https://creativecommons.org/publicdomain/zero/1.0/",children:"\u0646\u0635 \u0627\u0644\u062A\u0631\u062E\u064A\u0635"}),"."]}),(0,w.jsx)("p",{children:"\u0627\u0644\u0645\u0644\u0641\u0627\u062A \u0623\u064F\u0639\u064A\u062F \u0636\u0628\u0637\u0647\u0627 (\u0642\u0635\u0651 \u0648\u062A\u0644\u0637\u064A\u0641) \u0644\u062A\u0639\u0645\u0644 \u0628\u0633\u0644\u0627\u0633\u0629. \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0628\u062A\u0634\u062A\u063A\u0644 \u0644\u0645\u0627 \u062A\u062F\u0648\u0633 \u0639\u0644\u0649 \u0632\u0631 \u{1F3B5} (\u0627\u0644\u0622\u064A\u0641\u0648\u0646 \u0645\u0634 \u0628\u064A\u0634\u063A\u0651\u0644 \u0635\u0648\u062A \u0644\u0648\u062D\u062F\u0647)\u060C \u0648\u0627\u0644\u0645\u0624\u062B\u0631 \u064A\u0639\u0645\u0644 \u0645\u0639 \u0643\u0644 \u0636\u063A\u0637\u0629 \u0639\u0644\u0649 \u0632\u0631 \u0623\u0648 \u0643\u0627\u0631\u062A \u0623\u0648 \u0627\u0646\u062A\u0642\u0627\u0644\u060C \u0648\u0632\u0631 \u0648\u0627\u062D\u062F (\u{1F3B5}/\u{1F507}) \u064A\u062A\u062D\u0643\u0645 \u0641\u064A \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0648\u0627\u0644\u0645\u0624\u062B\u0631\u0627\u062A \u0645\u0639\u064B\u0627 \u0648\u064A\u064F\u062D\u0641\u0638 \u0627\u062E\u062A\u064A\u0627\u0631\u0643 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643."})]}),(0,w.jsxs)("div",{className:"ed-card",children:[(0,w.jsx)("b",{children:"\u0627\u0644\u062E\u0635\u0648\u0635\u064A\u0629"}),(0,w.jsx)("p",{children:"\u0644\u0627 \u0646\u0637\u0644\u0628 \u0627\u0633\u0645\u0643 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0648\u0644\u0627 \u0647\u0627\u062A\u0641\u0643 \u0648\u0644\u0627 \u0628\u0631\u064A\u062F\u0643. \u062A\u0642\u062F\u0645\u0643 \u064A\u064F\u062D\u0641\u0638 \u0628\u0627\u0633\u0645 \u0645\u0633\u062A\u0639\u0627\u0631 (\u0644\u0642\u0628) \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643 \u0641\u0642\u0637\u060C \u0648\u0644\u0627 \u0646\u0633\u062A\u062E\u062F\u0645 \u0645\u0644\u0641\u0627\u062A \u062A\u0639\u0631\u064A\u0641 \u0627\u0644\u0627\u0631\u062A\u0628\u0627\u0637 \u0648\u0644\u0627 \u0625\u0639\u0644\u0627\u0646\u0627\u062A. \u0632\u0631 \xAB\u0622\u0631\u0627\u0621 \u0648\u0645\u0642\u062A\u0631\u062D\u0627\u062A\xBB \u064A\u0631\u0633\u0644 \u0641\u0642\u0637 \u0645\u0627 \u062A\u0643\u062A\u0628\u0647 \u0623\u0646\u062A (\u0648\u0627\u0644\u0627\u0633\u0645 \u0627\u062E\u062A\u064A\u0627\u0631\u064A). \u0627\u0644\u0631\u0648\u0627\u0628\u0637 \u0627\u0644\u062E\u0627\u0631\u062C\u064A\u0629 (\u0645\u062B\u0644 \u064A\u0648\u062A\u064A\u0648\u0628 \u0648\u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u0648\u0632\u0627\u0631\u0629 \u0648\u0627\u0644\u0623\u0632\u0647\u0631) \u062A\u0641\u062A\u062D \u0645\u0648\u0627\u0642\u0639\u0647\u0627 \u0648\u062A\u062E\u0636\u0639 \u0644\u0633\u064A\u0627\u0633\u0627\u062A\u0647\u0627 \u0647\u064A."})]})]})}var $3=globalThis.__D.$3;function tx(){try{let t=window.location;fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(e=>e.ok?e.json():null).then(e=>{if(!e||!e.v||e.v===$3||t.search.indexOf("_v="+e.v)>=0)return;let a=new URL(t.href);a.searchParams.set("_v",e.v),t.replace(a.toString())}).catch(()=>{})}catch{}}var Qd=_(Yt());
;;
;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
;;
;;
;;
;;
;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;

;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;
;;

;;
;;
(0,ex.createRoot)(document.getElementById("root")).render((0,Qd.jsx)(Wu,{children:(0,Qd.jsx)(O3,{})}));;;})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
