var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,w());else{var t=n(l);t!==null&&oe(ee,t.startTime-e)}}}var te=!1,x=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,te){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(x),x=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?w():te=!1}}}var w;if(typeof y==`function`)w=function(){y(C)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=C,w=function(){ae.postMessage(null)}}else w=function(){_(C,0)};function oe(t,n){x=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(x),x=-1):h=!0,oe(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,w()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var x=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function w(e,t){return C(e.type,t,e.props)}function ie(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ae(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function se(e,t){return typeof e==`object`&&e&&e.key!=null?ae(``+e.key):t.toString(36)}function ce(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function le(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,le(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+se(e,0):a,x(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),le(o,r,i,``,function(e){return e})):o!=null&&(ie(o)&&(o=w(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(x(e))for(var u=0;u<e.length;u++)a=e[u],s=l+se(a,u),c+=le(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+se(a,u++),c+=le(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return le(ce(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ue(e,t,n){if(e==null)return e;var r=[],i=0;return le(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function de(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function pe(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,fe)}catch(e){fe(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function me(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else pe(me.bind(null,e))}var he={map:ue,forEach:function(e,t,n){ue(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ue(e,function(){t++}),t},toArray:function(e){return ue(e,function(e){return e})||[]},only:function(e){if(!ie(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=he,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=me,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ie,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:de}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=pe,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=n(),r=i(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function x(e,t,n){return e===n||e===t&&(ee=e,!0)}function ne(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,w=Symbol.for(`react.element`),ie=Symbol.for(`react.transitional.element`),ae=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),se=Symbol.for(`react.strict_mode`),ce=Symbol.for(`react.profiler`),le=Symbol.for(`react.consumer`),ue=Symbol.for(`react.context`),de=Symbol.for(`react.forward_ref`),fe=Symbol.for(`react.suspense`),pe=Symbol.for(`react.suspense_list`),me=Symbol.for(`react.memo`),he=Symbol.for(`react.lazy`),ge=Symbol.for(`react.activity`),_e=Symbol.for(`react.legacy_hidden`),ve=Symbol.for(`react.memo_cache_sentinel`),ye=Symbol.for(`react.view_transition`),be=Symbol.for(`react.recoverable`),xe=Symbol.iterator;function Se(e){return typeof e!=`object`||!e?null:(e=xe&&e[xe]||e[`@@iterator`],typeof e==`function`?e:null)}var Ce=Symbol.for(`react.client.reference`);function we(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===Ce?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case ce:return`Profiler`;case se:return`StrictMode`;case fe:return`Suspense`;case pe:return`SuspenseList`;case ge:return`Activity`;case ye:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ae:return`Portal`;case ue:return e.displayName||`Context`;case le:return(e._context.displayName||`Context`)+`.Consumer`;case de:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case me:return t=e.displayName||null,t===null?we(e.type)||`Memo`:t;case he:t=e._payload,e=e._init;try{return we(e(t))}catch{}}return null}var Te=Array.isArray,T=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,E=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ee={pending:!1,data:null,method:null,action:null},D=[],De=-1;function O(e){return{current:e}}function k(e){0>De||(e.current=D[De],D[De]=null,De--)}function A(e,t){De++,D[De]=e.current,e.current=t}var Oe=O(null),ke=O(null),Ae=O(null),je=O(null);function j(e,t){switch(A(Ae,t),A(ke,e),A(Oe,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}k(Oe),A(Oe,e)}function Me(){k(Oe),k(ke),k(Ae)}function Ne(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,A(je,e)),t=Oe.current;var n=dp(t,e.type);t!==n&&(A(ke,e),A(Oe,n))}function Pe(e){ke.current===e&&(k(Oe),k(ke)),je.current===e&&(k(je),sh._currentValue=Ee)}var Fe,Ie;function Le(e){if(Fe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Fe=t&&t[1]||``,Ie=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Fe+e+Ie}var Re=!1;function ze(e,t){if(!e||Re)return``;Re=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Re=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Le(n):``}function Be(e,t){switch(e.tag){case 26:case 27:case 5:return Le(e.type);case 16:return Le(`Lazy`);case 13:return e.child!==t&&t!==null?Le(`Suspense Fallback`):Le(`Suspense`);case 19:return Le(`SuspenseList`);case 0:case 15:return ze(e.type,!1);case 11:return ze(e.type.render,!1);case 1:return ze(e.type,!0);case 31:return Le(`Activity`);case 30:return Le(`ViewTransition`);default:return``}}function Ve(e){try{var t=``,n=null;do t+=Be(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var He=Object.prototype.hasOwnProperty,Ue=t.unstable_scheduleCallback,We=t.unstable_cancelCallback,Ge=t.unstable_shouldYield,Ke=t.unstable_requestPaint,qe=t.unstable_now,Je=t.unstable_getCurrentPriorityLevel,Ye=t.unstable_ImmediatePriority,Xe=t.unstable_UserBlockingPriority,M=t.unstable_NormalPriority,Ze=t.unstable_LowPriority,Qe=t.unstable_IdlePriority,$e=t.log,et=t.unstable_setDisableYieldValue,tt=null,N=null;function nt(e){if(typeof $e==`function`&&et(e),N&&typeof N.setStrictMode==`function`)try{N.setStrictMode(tt,e)}catch{}}var rt=Math.clz32?Math.clz32:ot,it=Math.log,at=Math.LN2;function ot(e){return e>>>=0,e===0?32:31-(it(e)/at|0)|0}var st=256,ct=262144,lt=4194304;function ut(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function dt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ut(n))):i=ut(o):i=ut(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ut(n))):i=ut(o)):i=ut(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function ft(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function pt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-rt(n),i=1<<r;t|=e[r],n&=~i}return t}function mt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function ht(){var e=lt;return lt<<=1,!(lt&62914560)&&(lt=4194304),e}function P(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _t(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-rt(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&vt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function vt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-rt(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function yt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-rt(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function bt(e,t){var n=t&-t;return n=n&42?1:xt(n),(n&(e.suspendedLanes|t))===0?n:0}function xt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function St(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ct(){var e=E.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function wt(e,t){var n=E.p;try{return E.p=e,t()}finally{E.p=n}}var Tt=Math.random().toString(36).slice(2),Et=`__reactFiber$`+Tt,Dt=`__reactProps$`+Tt,Ot=`__reactContainer$`+Tt,kt=`__reactEvents$`+Tt,At=`__reactListeners$`+Tt,jt=`__reactHandles$`+Tt,Mt=`__reactResources$`+Tt,Nt=`__reactMarker$`+Tt,Pt=`__reactLoad$`+Tt;function Ft(e){delete e[Et],delete e[Dt],delete e[At],delete e[jt]}function It(e){var t;if(t=e[Et])return t;for(var n=e.parentNode;n;){if(t=n[Ot]||n[Et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Et])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Lt(e){if(e=e[Et]||e[Ot]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Rt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function zt(e){var t=e[Mt];return t||=e[Mt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function F(e){e[Nt]=!0}function Bt(e){e[Pt]=void 0}var Vt=new Set,Ht={};function Ut(e,t){Wt(e,t),Wt(e+`Capture`,t)}function Wt(e,t){for(Ht[e]=t,e=0;e<t.length;e++)Vt.add(t[e])}var Gt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Kt={},qt={};function Jt(e){return He.call(qt,e)?!0:He.call(Kt,e)?!1:Gt.test(e)?qt[e]=!0:(Kt[e]=!0,!1)}var I=!1;function Yt(){var e=I;return I=!1,e}function Xt(e,t,n){if(Jt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Zt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function Qt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function $t(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function en(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function tn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function nn(e){if(!e._valueTracker){var t=en(e)?`checked`:`value`;e._valueTracker=tn(e,t,``+e[t])}}function rn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=en(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var an=/[\n"\\]/g;function on(e){return e.replace(an,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function sn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+$t(t)):e.value!==``+$t(t)&&(e.value=``+$t(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):ln(e,$t(n)):o===`number`&&e.value==t?ln(e,$t(e.value)):ln(e,$t(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+$t(s):e.removeAttribute(`name`)}function cn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){nn(e);return}n=n==null?``:``+$t(n),t=t==null?n:``+$t(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),nn(e)}function ln(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function un(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+$t(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function dn(e,t,n){t!=null&&(t=``+$t(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+$t(n)}function fn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(Te(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=$t(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),nn(e)}function pn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var mn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function hn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||mn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function gn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,I=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(hn(e,i,r),I=!0)}else for(var a in t)t.hasOwnProperty(a)&&hn(e,a,t[a])}function _n(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var vn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),yn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function bn(e){return yn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function xn(){}var Sn=null;function Cn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var wn=null,Tn=null;function En(e){var t=Lt(e);if(t&&(e=t.stateNode)){var n=e[Dt]||null;switch(e=t.stateNode,t.type){case`input`:if(sn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+on(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Dt]||null;if(!i)throw Error(s(90));sn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&rn(r)}break;case`textarea`:dn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&un(e,!!n.multiple,t,!1)}}}var Dn=!1;function On(e,t,n){if(Dn)return e(t,n);Dn=!0;try{return e(t)}finally{if(Dn=!1,(wn!==null||Tn!==null)&&(zd(),wn&&(t=wn,e=Tn,Tn=wn=null,En(t),e)))for(t=0;t<e.length;t++)En(e[t])}}function kn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Dt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var An=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,jn=!1;if(An)try{var Mn={};Object.defineProperty(Mn,"passive",{get:function(){jn=!0}}),window.addEventListener(`test`,Mn,Mn),window.removeEventListener(`test`,Mn,Mn)}catch{jn=!1}var Nn=null,Pn=null,Fn=null;function In(){if(Fn)return Fn;var e,t=Pn,n=t.length,r,i=`value`in Nn?Nn.value:Nn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Fn=i.slice(e,1<r?1-r:void 0)}function Ln(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Rn(){return!0}function zn(){return!1}function Bn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Rn:zn,this.isPropagationStopped=zn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Rn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Rn)},persist:function(){},isPersistent:Rn}),t}var Vn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hn=Bn(Vn),Un=C({},Vn,{view:0,detail:0}),Wn=Bn(Un),Gn,Kn,qn,Jn=C({},Un,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ar,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==qn&&(qn&&e.type===`mousemove`?(Gn=e.screenX-qn.screenX,Kn=e.screenY-qn.screenY):Kn=Gn=0,qn=e),Gn)},movementY:function(e){return`movementY`in e?e.movementY:Kn}}),Yn=Bn(Jn),Xn=Bn(C({},Jn,{dataTransfer:0})),Zn=Bn(C({},Un,{relatedTarget:0})),Qn=Bn(C({},Vn,{animationName:0,elapsedTime:0,pseudoElement:0})),$n=Bn(C({},Vn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),er=Bn(C({},Vn,{data:0})),tr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},nr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},rr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ir(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rr[e])?!!t[e]:!1}function ar(){return ir}var or=Bn(C({},Un,{key:function(e){if(e.key){var t=tr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Ln(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?nr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ar,charCode:function(e){return e.type===`keypress`?Ln(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Ln(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),sr=Bn(C({},Jn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),cr=Bn(C({},Vn,{submitter:0})),lr=Bn(C({},Un,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ar})),ur=Bn(C({},Vn,{propertyName:0,elapsedTime:0,pseudoElement:0})),dr=Bn(C({},Jn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),fr=Bn(C({},Vn,{newState:0,oldState:0,source:0})),pr=[9,13,27,32],mr=An&&`CompositionEvent`in window,hr=null;An&&`documentMode`in document&&(hr=document.documentMode);var gr=An&&`TextEvent`in window&&!hr,_r=An&&(!mr||hr&&8<hr&&11>=hr),vr=` `,yr=!1;function br(e,t){switch(e){case`keyup`:return pr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function xr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Sr=!1;function Cr(e,t){switch(e){case`compositionend`:return xr(t);case`keypress`:return t.which===32?(yr=!0,vr):null;case`textInput`:return e=t.data,e===vr&&yr?null:e;default:return null}}function wr(e,t){if(Sr)return e===`compositionend`||!mr&&br(e,t)?(e=In(),Fn=Pn=Nn=null,Sr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return _r&&t.locale!==`ko`?null:t.data;default:return null}}var Tr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Er(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Tr[e.type]:t===`textarea`}function Dr(e,t,n,r){wn?Tn?Tn.push(r):Tn=[r]:wn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Hn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Or=null,kr=null;function Ar(e){Vf(e,0)}function jr(e){if(rn(Rt(e)))return e}function Mr(e,t){if(e===`change`)return t}var Nr=!1;if(An){var Pr;if(An){var Fr=`oninput`in document;if(!Fr){var Ir=document.createElement(`div`);Ir.setAttribute(`oninput`,`return;`),Fr=typeof Ir.oninput==`function`}Pr=Fr}else Pr=!1;Nr=Pr&&(!document.documentMode||9<document.documentMode)}function Lr(){Or&&(Or.detachEvent(`onpropertychange`,Rr),kr=Or=null)}function Rr(e){if(e.propertyName===`value`&&jr(kr)){var t=[];Dr(t,kr,e,Cn(e)),On(Ar,t)}}function zr(e,t,n){e===`focusin`?(Lr(),Or=t,kr=n,Or.attachEvent(`onpropertychange`,Rr)):e===`focusout`&&Lr()}function Br(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return jr(kr)}function Vr(e,t){if(e===`click`)return jr(t)}function Hr(e,t){if(e===`input`||e===`change`)return jr(t)}function Ur(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Wr=typeof Object.is==`function`?Object.is:Ur;function Gr(e,t){if(Wr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!He.call(t,i)||!Wr(e[i],t[i]))return!1}return!0}function Kr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function qr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jr(e,t){var n=qr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=qr(n)}}function Yr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Yr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Xr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Kr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kr(e.document)}return t}function Zr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Qr=An&&`documentMode`in document&&11>=document.documentMode,$r=null,ei=null,ti=null,ni=!1;function ri(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ni||$r==null||$r!==Kr(r)||(r=$r,`selectionStart`in r&&Zr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ti&&Gr(ti,r)||(ti=r,r=Jf(ei,`onSelect`),0<r.length&&(t=new Hn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=$r)))}function ii(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ai={animationend:ii(`Animation`,`AnimationEnd`),animationiteration:ii(`Animation`,`AnimationIteration`),animationstart:ii(`Animation`,`AnimationStart`),transitionrun:ii(`Transition`,`TransitionRun`),transitionstart:ii(`Transition`,`TransitionStart`),transitioncancel:ii(`Transition`,`TransitionCancel`),transitionend:ii(`Transition`,`TransitionEnd`)},oi={},si={};An&&(si=document.createElement(`div`).style,`AnimationEvent`in window||(delete ai.animationend.animation,delete ai.animationiteration.animation,delete ai.animationstart.animation),`TransitionEvent`in window||delete ai.transitionend.transition);function ci(e){if(oi[e])return oi[e];if(!ai[e])return e;var t=ai[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in si)return oi[e]=t[n];return e}var li=ci(`animationend`),ui=ci(`animationiteration`),di=ci(`animationstart`),fi=ci(`transitionrun`),pi=ci(`transitionstart`),mi=ci(`transitioncancel`),hi=ci(`transitionend`),gi=new Map,_i=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);_i.push(`scrollEnd`);function vi(e,t){gi.set(e,t),Ut(t,[e])}var yi=0;function bi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=yi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function xi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Si(e,t){return e=xi(e),t=xi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Ci=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},wi=[],Ti=0,Ei=0;function Di(){for(var e=Ti,t=Ei=Ti=0;t<e;){var n=wi[t];wi[t++]=null;var r=wi[t];wi[t++]=null;var i=wi[t];wi[t++]=null;var a=wi[t];if(wi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ji(n,i,a)}}function Oi(e,t,n,r){wi[Ti++]=e,wi[Ti++]=t,wi[Ti++]=n,wi[Ti++]=r,Ei|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ki(e,t,n,r){return Oi(e,t,n,r),Mi(e)}function Ai(e,t){return Oi(e,null,null,t),Mi(e)}function ji(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-rt(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Mi(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ni={};function Pi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fi(e,t,n,r){return new Pi(e,t,n,r)}function Ii(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Li(e,t){var n=e.alternate;return n===null?(n=Fi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ri(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function zi(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Ii(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Oe.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case ge:return e=Fi(31,n,t,i),e.elementType=ge,e.lanes=a,e;case oe:return Bi(n.children,i,a,t);case se:o=8,i|=24;break;case ce:return e=Fi(12,n,t,i|2),e.elementType=ce,e.lanes=a,e;case fe:return e=Fi(13,n,t,i),e.elementType=fe,e.lanes=a,e;case pe:return e=Fi(19,n,t,i),e.elementType=pe,e.lanes=a,e;case _e:case ye:return e=i|32,e=Fi(30,n,t,e),e.elementType=ye,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case ue:o=10;break e;case le:o=9;break e;case de:o=11;break e;case me:o=14;break e;case he:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Fi(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Bi(e,t,n,r){return e=Fi(7,e,r,t),e.lanes=n,e}function Vi(e,t,n){return e=Fi(6,e,null,t),e.lanes=n,e}function Hi(e){var t=Fi(18,null,null,0);return t.stateNode=e,t}function Ui(e,t,n){return t=Fi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Wi=new WeakMap;function Gi(e,t){if(typeof e==`object`&&e){var n=Wi.get(e);return n===void 0?(t={value:e,source:t,stack:Ve(t)},Wi.set(e,t),t):n}return{value:e,source:t,stack:Ve(t)}}var Ki=[],qi=0,Ji=null,Yi=0,Xi=[],Zi=0,Qi=null,$i=1,ea=``;function ta(e,t){Ki[qi++]=Yi,Ki[qi++]=Ji,Ji=e,Yi=t}function na(e,t,n){Xi[Zi++]=$i,Xi[Zi++]=ea,Xi[Zi++]=Qi,Qi=e;var r=$i;e=ea;var i=32-rt(r)-1;r&=~(1<<i),n+=1;var a=32-rt(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,$i=1<<32-rt(t)+i|n<<i|r,ea=a+e}else $i=1<<a|n<<i|r,ea=e}function ra(e){e.return!==null&&(ta(e,1),na(e,1,0))}function ia(e){for(;e===Ji;)Ji=Ki[--qi],Ki[qi]=null,Yi=Ki[--qi],Ki[qi]=null;for(;e===Qi;)Qi=Xi[--Zi],Xi[Zi]=null,ea=Xi[--Zi],Xi[Zi]=null,$i=Xi[--Zi],Xi[Zi]=null}function aa(e,t){Xi[Zi++]=$i,Xi[Zi++]=ea,Xi[Zi++]=Qi,$i=t.id,ea=t.overflow,Qi=e}var oa=null,L=null,R=!1,sa=null,ca=!1,la=Error(s(519));function ua(e){throw ga(Gi(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),la}function da(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Et]=e,t[Dt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),cn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),fn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=xn),t=!0):t=!1,t||ua(e,!0)}function fa(e){for(oa=e.return;oa;)switch(oa.tag){case 5:case 31:case 13:ca=!1;return;case 27:case 3:ca=!0;return;default:oa=oa.return}}function pa(e){if(e!==oa)return!1;if(!R)return fa(e),R=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&L&&ua(e),fa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));L=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));L=dm(e)}else t===27?(t=L,Sp(e.type)?(e=um,um=null,L=e):L=t):L=oa?lm(e.stateNode.nextSibling):null;return!0}function ma(){L=oa=null,R=!1}function ha(){var e=sa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),sa=null),e}function ga(e){sa===null?sa=[e]:sa.push(e)}var _a=O(null),va=null,ya=null;function ba(e,t,n){A(_a,t._currentValue),t._currentValue=n}function xa(e){e._currentValue=_a.current,k(_a)}function Sa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Ca(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Sa(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Sa(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Sa(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function wa(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Wr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===je.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&Ca(t,e,n,r),t.flags|=262144,e!==null}function Ta(e){for(e=e.firstContext;e!==null;){if(!Wr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ea(e){va=e,ya=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Da(e){return ka(va,e)}function Oa(e,t){return va===null&&Ea(e),ka(e,t)}function ka(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ya===null){if(e===null)throw Error(s(308));ya=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ya=ya.next=t;return n}var Aa=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ja=t.unstable_scheduleCallback,Ma=t.unstable_NormalPriority,Na={$$typeof:ue,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Pa(){return{controller:new Aa,data:new Map,refCount:0}}function Fa(e){e.refCount--,e.refCount===0&&ja(Ma,function(){e.controller.abort()})}function Ia(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var La=null;function Ra(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var za=null,Ba=0,Va=0,Ha=null;function Ua(e,t){if(za===null){var n=za=[];Ba=0,Va=Pf(),Ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Ba++,t.then(Wa,Wa),t}function Wa(){if(--Ba===0&&(La=null,za!==null)){Ha!==null&&(Ha.status=`fulfilled`);var e=za;za=null,Va=0,Ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ga(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ka=T.S;T.S=function(e,t){if(gd=qe(),typeof t==`object`&&t&&typeof t.then==`function`&&Ua(e,t),La!==null)for(var n=bf;n!==null;)Ia(n,La),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Ia(r,n),r=r.next;if(Va!==0){r=La,r===null&&(r=La=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ka!==null&&Ka(e,t)};var qa=O(null);function Ja(){var e=qa.current;return e===null?K.pooledCache:e}function Ya(e,t){t===null?A(qa,qa.current):A(qa,t.pool)}function Xa(){var e=Ja();return e===null?null:{parent:Na._currentValue,pool:e}}var Za=Error(s(460)),Qa=Error(s(474)),$a=Error(s(542)),eo={then:function(){}};function to(e){return e=e.status,e===`fulfilled`||e===`rejected`}function no(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(xn,xn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,oo(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(xn,xn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,oo(e),e}throw io=t,Za}}function ro(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(io=e,Za):e}}var io=null;function ao(){if(io===null)throw Error(s(459));var e=io;return io=null,e}function oo(e){if(e===Za||e===$a)throw Error(s(483))}var so=null,co=0;function lo(e){var t=co;return co+=1,so===null&&(so=[]),no(so,e,t)}function uo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function fo(e,t){throw t.$$typeof===w?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function po(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Li(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Vi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===oe?(e=d(e,t,n.props.children,r,n.key),uo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===he&&ro(a)===t.type)?(t=i(t,n.props),uo(t,n),t.return=e,t):(t=zi(n.type,n.key,n.props,null,e.mode,r),uo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ui(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Bi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Vi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ie:return n=zi(t.type,t.key,t.props,null,e.mode,n),uo(n,t),n.return=e,n;case ae:return t=Ui(t,e.mode,n),t.return=e,t;case he:return t=ro(t),f(e,t,n)}if(Te(t)||Se(t))return t=Bi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,lo(t),n);if(t.$$typeof===ue)return f(e,Oa(e,t),n);fo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ie:return n.key===i?l(e,t,n,r):null;case ae:return n.key===i?u(e,t,n,r):null;case he:return n=ro(n),p(e,t,n,r)}if(Te(n)||Se(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,lo(n),r);if(n.$$typeof===ue)return p(e,t,Oa(e,n),r);fo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ie:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ae:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case he:return r=ro(r),m(e,t,n,r,i)}if(Te(r)||Se(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,lo(r),i);if(r.$$typeof===ue)return m(e,t,n,Oa(t,r),i);fo(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),R&&ta(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return R&&ta(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),R&&ta(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),R&&ta(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return R&&ta(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),R&&ta(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===oe&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case ie:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===oe){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),uo(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===he&&ro(l)===r.type){n(e,r.sibling),c=i(r,a.props),uo(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===oe?(c=Bi(a.props.children,e.mode,c,a.key),uo(c,a),c.return=e,e=c):(c=zi(a.type,a.key,a.props,null,e.mode,c),uo(c,a),c.return=e,e=c)}return o(e);case ae:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ui(a,e.mode,c),c.return=e,e=c}return o(e);case he:return a=ro(a),_(e,r,a,c)}if(Te(a))return h(e,r,a,c);if(Se(a)){if(l=Se(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,lo(a),c);if(a.$$typeof===ue)return _(e,r,Oa(e,a),c);fo(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Vi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{co=0;var i=_(e,t,n,r);return so=null,i}catch(t){if(t===Za||t===$a)throw t;var a=Fi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var mo=po(!0),ho=po(!1),go=!1;function _o(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function vo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function yo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function bo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Mi(e),ji(e,null,n),t}return Oi(e,r,t,n),Mi(e)}function xo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}function So(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Co=!1;function wo(){if(Co){var e=Ha;if(e!==null)throw e}}function To(e,t,n,r){Co=!1;var i=e.updateQueue;go=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Va&&(Co=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:go=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Eo(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function Do(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Eo(n[e],t)}var Oo=O(null),ko=O(0);function Ao(e,t){e=ad,A(ko,e),A(Oo,t),ad=e|t.baseLanes}function jo(){A(ko,ad),A(Oo,Oo.current)}function Mo(){ad=ko.current,k(Oo),k(ko)}var No=O(null),Po=null;function Fo(e){var t=e.alternate;A(Bo,Bo.current&1),A(No,e),Po===null&&(t===null||Oo.current!==null||t.memoizedState!==null)&&(Po=e)}function Io(e){A(Bo,Bo.current),A(No,e),Po===null&&(Po=e)}function Lo(e){e.tag===22?(A(Bo,Bo.current),A(No,e),Po===null&&(Po=e)):Ro()}function Ro(){A(Bo,Bo.current),A(No,No.current)}function zo(e){k(No),Po===e&&(Po=null),k(Bo)}var Bo=O(0);function Vo(e,t){A(No,No.current),A(Bo,t)}function Ho(e){k(Bo),k(No),Po===e&&(Po=null)}function Uo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Wo=0,z=null,B=null,Go=null,Ko=!1,qo=!1,Jo=!1,Yo=0,Xo=0,Zo=null,Qo=0;function V(){throw Error(s(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Wr(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Wo=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=e===null||e.memoizedState===null?_c:vc,Jo=!1,a=n(r,i),Jo=!1,qo&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){T.H=gc;var t=B!==null&&B.next!==null;if(Wo=0,Go=B=z=null,Ko=!1,Xo=0,Zo=null,t)throw Error(s(300));e===null||Fc||(e=e.dependencies,e!==null&&Ta(e)&&(Fc=!0))}function ns(e,t,n,r){z=e;var i=0;do{if(qo&&(Zo=null),Xo=0,qo=!1,25<=i)throw Error(s(301));if(i+=1,Go=B=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}T.H=yc,a=t(n,r)}while(qo);return a}function rs(){var e=T.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function is(){var e=Yo!==0;return Yo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Ko){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Ko=!1}Wo=0,Go=B=z=null,qo=!1,Xo=Yo=0,Zo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Go===null?z.memoizedState=Go=e:Go=Go.next=e,Go}function cs(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=Go===null?z.memoizedState:Go.next;if(t!==null)Go=t,B=e;else{if(e===null)throw z.alternate===null?Error(s(467)):Error(s(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},Go===null?z.memoizedState=Go=e:Go=Go.next=e}return Go}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Xo;return Xo+=1,Zo===null&&(Zo=[]),e=no(Zo,e,t),t=z,(Go===null?t.memoizedState:Go.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===be)return;if(e.$$typeof===ue)return Da(e)}throw Error(s(438,String(e)))}function fs(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ve;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),B,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Wo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Va&&(d=!0);else if((Wo&p)===p){u=u.next,p===Va&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,z.lanes|=p,sd|=p;f=u.action,Jo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,z.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Wr(a,e.memoizedState)&&(Fc=!0,d&&(n=Ha,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Wr(a,t.memoizedState)||(Fc=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function _s(e,t,n){var r=z,i=cs(),a=R;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Wr((B||i).memoizedState,n);if(o&&(i.memoizedState=n,Fc=!0),i=i.queue,Hs(bs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Go!==null&&!!(Go.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,i,n,t),null),e){if(r.flags|=2048,K===null)throw Error(s(349));a||Wo&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=z.updateQueue,t===null?(t=ls(),z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Wr(e,n)}catch{return!0}}function Ss(e){var t=Ai(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),Jo){nt(!0);try{n()}finally{nt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,B,typeof r==`function`?r:ps)}function Ts(e,t,n,r,i){if(pc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};T.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Es(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=T.T,o={};o.types=a===null?null:a.types,T.T=o;try{var s=n(i,r),c=T.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),T.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(R){var n=K.formState;if(n!==null){e:{var r=z;if(R){if(L){t:{for(var i=L,a=ca;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){L=lm(i.nextSibling),r=i.data===`F!`;break e}}ua(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,z,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,z,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),B,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Za?$a:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=B;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=z.updateQueue,t===null&&(t=ls(),z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();z.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&$o(r,B.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(z.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=ls(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),Jo){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Wo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),z.lanes|=e,sd|=e,n)}function $s(e,t,n,r){return Wr(n,t)?n:Oo.current===null?!(Wo&106)||Wo&0x40000000&&!(J&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),z.lanes|=e,sd|=e,t):(e=Qs(e,n,r),Wr(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=E.p;E.p=a!==0&&8>a?a:8;var o=T.T,s={};s.types=o===null?null:o.types,T.T=s,fc(e,!1,t,n);try{var c=i(),l=T.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Ga(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{E.p=a,o!==null&&s.types!==null&&(o.types=s.types),T.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(s(476));ec(e,rc(e).queue,t,Ee,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ee,baseState:Ee,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:Ee},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return Da(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=yo(n);var r=bo(t,e,n);r!==null&&(Pd(r,t,n),xo(r,t,n)),t={cache:Pa()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=ki(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Wr(s,o))return Oi(e,t,i,0),K===null&&Di(),!1}catch{}if(n=ki(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(s(479))}else t=ki(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===z||t!==null&&t===z}function mc(e,t){qo=Ko=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}var gc={readContext:Da,use:ds,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V,useEffectEvent:V},_c={readContext:Da,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:Da,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(Jo){nt(!0);try{e()}finally{nt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(Jo){nt(!0);try{n(t)}finally{nt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,z,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,i=ss();if(R){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),K===null)throw Error(s(349));J&127||vs(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Vs(bs.bind(null,r,a,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,a,n,t),null),n},useId:function(){var e=ss(),t=K.identifierPrefix;if(R){var n=ea,r=$i;n=(r&~(1<<32-rt(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Qo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,z)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:Da,use:ds,useCallback:Xs,useContext:Da,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),B.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),B,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:Da,use:ds,useCallback:Xs,useContext:Da,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return B===null?Qs(n,e,t):$s(n,B.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return B===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,B,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=yo(r);i.payload=t,n!=null&&(i.callback=n),t=bo(e,i,r),t!==null&&(Pd(t,e,r),xo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=yo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=bo(e,i,r),t!==null&&(Pd(t,e,r),xo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=yo(n);r.tag=2,t!=null&&(r.callback=t),t=bo(e,r,n),t!==null&&(Pd(t,e,n),xo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Gr(n,r)||!Gr(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){Ci(e)}function Ec(e){console.error(e)}function Dc(e){Ci(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=yo(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=yo(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&wa(t,n,i,!0),n=No.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Po===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===eo?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===eo?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(R)return t=No.current,t===null?(r!==la&&(t=Error(s(423),{cause:r}),ga(Gi(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Gi(r,n),i=Ac(e.stateNode,r,i),So(e,i),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==la&&(e=Error(s(422),{cause:r}),ga(Gi(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Gi(a,n),fd===null?fd=[a]:fd.push(a),od!==4&&(od=2),t===null)return!0;r=Gi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=Ac(n.stateNode,r,e),So(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=jc(i),Mc(i,e,n,r),So(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(s(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?ho(t,null,n,r):mo(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ea(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(R&&s&&ra(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ii(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=zi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Gr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Li(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Gr(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ya(t,a===null?null:a.cachePool),a===null?jo():Ao(t,a),Lo(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ya(t,null),jo(),Ro()):(Ya(t,a.cachePool),Ao(t,a),Ro(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=Ja();return a=a===null?null:{parent:Na._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ya(t,null),jo(),Lo(t),e!==null&&wa(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return mo(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,zo(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(R){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Io(t),(e=L)?(e=am(e,ca),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qi===null?null:{id:$i,overflow:ea},retryLane:536870912,hydrationErrors:null},n=Hi(e),n.return=t,t.child=n,oa=t,L=null)):e=null,e===null)throw ua(t);return t.lanes=536870912,null}return Uc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Io(t),i){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Fc||wa(e,t,n,!1),i=(n&e.childLanes)!==0,Fc||i){if(Oo.current===null){if(r=K,r!==null&&(o=bt(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,Ai(e,o),Pd(r,e,o),Pc;Kd()}t=Wc(e,t,n)}else e=a.treeContext,L=lm(o.nextSibling),oa=t,R=!0,sa=null,ca=!1,e!==null&&aa(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Li(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Ea(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(R&&r&&ra(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Ea(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),dl(e,t,a)):(R&&r&&ra(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Ea(t),t.stateNode===null){var a=Ni,o=n.contextType;typeof o==`object`&&o&&(a=Da(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},_o(t),o=n.contextType,a.context=typeof o==`object`&&o?Da(o):Ni,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),To(t,r,a,i),wo(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ni,typeof u==`object`&&u&&(o=Da(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),go=!1;var f=t.memoizedState;a.state=f,To(t,r,a,i),wo(),l=t.memoizedState,s||f!==l||go?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=go||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,vo(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ni,typeof l==`object`&&l&&(c=Da(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),go=!1,f=t.memoizedState,a.state=f,To(t,r,a,i),wo();var p=t.memoizedState;o!==d||f!==p||go||e!==null&&e.dependencies!==null&&Ta(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=go||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ta(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=mo(t,e.child,null,i),t.child=mo(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return ma(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Xa()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Bo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(R){if(i?Fo(t):Ro(),(e=L)?(e=am(e,ca),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Qi===null?null:{id:$i,overflow:ea},retryLane:536870912,hydrationErrors:null},n=Hi(e),n.return=t,t.child=n,oa=t,L=null)):e=null,e===null)throw ua(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Ro(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=Bi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(Fo(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Ro(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Li(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Bi(i,a,n,null),i.flags|=2):i=Li(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Xa():(s=Na._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(Fo(t),n=e.child,e=n.sibling,n=Li(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Fi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return mo(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Fo(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Ro(),a=i.fallback,o=t.mode,i=nl({mode:`visible`,children:i.children},o),a=Bi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,mo(t,e.child,null,c),i=t.child,i.memoizedState=Qc(c),i.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,i)):(Ro(),t.child=e.child,t.flags|=128,null);if(Fo(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,ga({value:i,source:null,stack:null})),rl(e,t,c)}if(Fc||wa(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Oo.current!==null)return rl(e,t,c);if(r=K,r!==null&&(i=bt(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,Ai(e,i),Pd(r,e,i),Pc;return om(a)||Kd(),rl(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,L=lm(a.nextSibling),oa=t,R=!0,sa=null,ca=!1,e!==null&&aa(t,e),t=tl(t,i.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Sa(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Uo(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Bo.current;if(t.flags&128)return Vo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Vo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=R?Yi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Uo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return ba(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(wa(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Li(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Li(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ta(e)))}function pl(e,t,n){switch(t.tag){case 3:j(t,t.stateNode.containerInfo),ba(t,Na,e.memoizedState.cache),ma();break;case 27:case 5:Ne(t);break;case 4:j(t,t.stateNode.containerInfo);break;case 10:ba(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Io(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Fo(t),t.flags|=128,null;r=wa(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(Fo(t),e=dl(e,t,n),e===null?null:e.sibling)}Fo(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(wa(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Vo(t,Bo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:ba(t,Na,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,R&&t.flags&1048576&&na(t,Yi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=ro(t.elementType),t.type=e,typeof e==`function`)Ii(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===de){t.tag=11,t=Lc(null,t,e,r,n);break e}if(i===me){t.tag=14,t=Rc(null,t,e,r,n);break e}if(i===ue){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=we(e)||e,Error(s(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=wc(r,t.pendingProps),Yc(e,t,r,i,n);case 3:e:{if(j(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,vo(e,t),To(t,r,null,n);var o=t.memoizedState;if(r=o.cache,ba(t,Na,r),r!==a.cache&&Ca(t,[Na],n,!0),wo(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==i){i=Gi(Error(s(424)),t),ga(i),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,L=lm(e.firstChild),oa=t,R=!0,sa=null,ca=!0,n=ho(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ma(),r===i){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:R||(t.stateNode=fp(t.type,t.pendingProps,Ae.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ne(t),e===null&&R&&(r=t.stateNode=hm(t.type,t.pendingProps,Ae.current),oa=t,ca=!0,i=L,Sp(t.type)?(um=i,L=lm(r.firstChild)):L=i),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&R&&((i=r=L)&&(r=rm(r,t.type,t.pendingProps,ca),r===null?i=!1:(t.stateNode=r,oa=t,L=lm(r.firstChild),ca=!1,i=!0)),i||ua(t)),Ne(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=es(e,t,rs,null,null,n),sh._currentValue=i),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&R&&((e=n=L)&&(n=im(n,t.pendingProps,ca),n===null?e=!1:(t.stateNode=n,oa=t,L=null,e=!0)),e||ua(t)),null;case 13:return el(e,t,n);case 4:return j(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=mo(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Ea(t),i=Da(i),r=r(i),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Ea(t),r=Da(Na),e===null?(i=Ja(),i===null&&(i=K,a=Pa(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},_o(t),ba(t,Na,i)):((e.lanes&n)!==0&&(vo(e,t),To(t,null,null,n),wo()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,ba(t,Na,r),r!==i.cache&&Ca(t,[Na],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),ba(t,Na,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:R&&ra(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw io=eo,Qa}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw io=eo,Qa}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:ht(),e.lanes|=t,dd|=t)}function yl(e,t){if(!R)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ia(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),xa(Na),Me(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(pa(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ha())),H(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(hl(t),a===null?(H(t),gl(t,i,null,r,n)):(H(t),_l(t,a))):a?a===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,a)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,i,e,r,n)),null;case 27:if(Pe(t),n=Ae.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return H(t),t.subtreeFlags&=-33554433,null}e=Oe.current,pa(t)?da(t,e):(e=hm(i,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Pe(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return H(t),t.subtreeFlags&=-33554433,null}if(a=Oe.current,pa(t))da(t,a);else{var o=lp(Ae.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Et]=t,a[Dt]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Ae.current,pa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=oa,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Et]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||ua(t,!0)}else e=lp(e).createTextNode(r),e[Et]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=pa(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Et]=t}else ma(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ha(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(zo(t),t):(zo(t),null);if(t.flags&128)throw Error(s(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=pa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Et]=t}else ma(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),i=!1}else i=ha(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(zo(t),t):(zo(t),null)}return zo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Me(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return xa(t.type),H(t),null;case 19:if(Ho(t),r=t.memoizedState,r===null)return H(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Uo(e),a!==null){for(t.flags|=128,yl(r,!1),e=a.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ri(n,e),n=n.sibling;return Vo(t,Bo.current&1|2),R&&ta(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&qe()>_d&&(t.flags|=128,i=!0,yl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Uo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!R)return H(t),null}else 2*qe()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=qe(),e.sibling=null,a=Bo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||R?Vo(t,a):(n=a,A(No,t),A(Bo,n),Po===null&&(Po=t)),R&&ta(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return zo(t),Mo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&k(qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),xa(Na),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(s(156,t.tag))}function xl(e,t){switch(ia(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return xa(Na),Me(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Pe(t),null;case 31:if(t.memoizedState!==null){if(zo(t),t.alternate===null)throw Error(s(340));ma()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(zo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));ma()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ho(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Me(),null;case 10:return xa(t.type),null;case 22:case 23:return zo(t),Mo(),e!==null&&k(qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return xa(Na),null;default:return null}}function Sl(e,t){switch(ia(t),t.tag){case 3:xa(Na),Me();break;case 26:case 27:case 5:Pe(t);break;case 4:Me();break;case 31:t.memoizedState!==null&&zo(t);break;case 13:zo(t);break;case 19:Ho(t);break;case 10:xa(t.type);break;case 22:case 23:zo(t),Mo(),e!==null&&k(qa);break;case 24:xa(Na)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Do(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=bi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Dt]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=xn)),kl(e,r),I=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),I=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Et]=e,t[Dt]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=Si(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=bi(r,n),a=Si(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Si(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=bi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=Si(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=bi(t,e.stateNode);t=Si(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=bi(n,r),a=Si(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=Xr(e),Zr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=wc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=bi(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Si(i.default,i.update),i!==`none`&&ql(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Do(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,I=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ft(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(N&&typeof N.onCommitFiberUnmount==`function`)try{N.onCommitFiberUnmount(tt,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),I=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),I=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(s(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(s(160));wu(o,c,a),W=null,Su=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}ku(t,e,n),Mu(e),i&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),i&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=Au,ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Nt]||r[Et]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Et]=e,F(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Et]=e,F(r),t=r}e.stateNode=t}}else ou||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):i.count--,n===null?ou||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),i&512&&(U||r===null||Ol(r,r.return)),r!==null&&i&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=su,su=!1,ku(t,e,n),su=a,Mu(e),i&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{pn(t,``),I=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),i&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,I=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(I=!1,Wm=null,a=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=a,Mu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),I=!1;break;case 4:i=su,su=ou,r=Yt(),a=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=a,I&&fu&&(pu=!0),I=r,su=i;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=qe()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||a,su=u||a,U=l||o,ku(t,e,n),U=l,su=u,ou=c,Mu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||ou||U||(t=o||U,n=ou,r=U,ou=a||ou,U=t,Lu(e,2),ou=n,U=r),!a&&su||vu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:i&512&&(U||r===null||Ol(r,r.return)),i=Yt(),a=fu,o=(n&335544064)===n,c=e.memoizedProps,fu=o&&Si(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),o&&r!==null&&I&&(e.flags|=4),fu=a,I=i;break;case 21:break;case 7:i&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Nl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Ml(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(pn(l,``),n.flags&=-33),zl(e,Ll(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=bi(a,o),o=bi(n.memoizedProps,o);var s=Si(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Eo(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Fa(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Fa(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Fa(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Fa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=Da(Na),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Da(Na).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:T.T===null?Ct():Pf()}function Md(){if(ud===0){if(!(J&536870912)||R){var e=ct;ct<<=1,!(ct&3932160)&&(ct=262144),ud=e}else ud=536870912}return e=No.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(bi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),gt(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||ft(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-qe(),10<i)){if(Rd(r,t,ud,!nd),dt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:xn},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-qe():(a&4194048)===a?gd-qe():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Wr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=pt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-rt(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&vt(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,ya=va=null,os(e),so=null,co=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Li(e.current,null),J=t,Y=0,td=null,nd=!1,rd=ft(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=pt(e,t),Di(),n}function Hd(e,t){z=null,T.H=gc,t===Za||t===$a?(t=ao(),Y=3):t===Qa?(t=ao(),Y=4):Y=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,Oc(e,Gi(t,e.current)))}function Ud(){var e=No.current;return e===null?!0:(J&4194048)===J?Po===null:(J&62914560)===J||J&536870912?e===Po:!1}function Wd(){var e=T.H;return T.H=gc,e===null?gc:e}function Gd(){var e=T.A;return T.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&No.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:No.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ya=va=null,G=r,T.H=i,T.A=a,q===null&&(K=null,J=0,Di()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),i=Gd();K!==e||J!==t?(vd=null,_d=qe()+500,Vd(e,t)):rd=ft(e,t);e:do try{if(Y!==0&&q!==null){t=q;var a=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,a,1);break;case 2:case 9:if(to(a)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},a.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:to(a)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,a,7));break;case 5:var o=null;switch(q.tag){case 26:o=q.memoizedState;case 5:case 27:var c=q;if(o?Ym(o):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,a,5);break;case 6:Y=0,td=null,$d(e,t,a,6);break;case 8:Bd(),od=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ya=va=null,T.H=r,T.A=i,G=n,q===null?(K=null,J=0,Di(),od):0}function Xd(){for(;q!==null&&!Ge();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:os(t);var r=t;r===oa&&(R?(fa(r),r.tag===5&&r.stateNode!=null&&(L=r.stateNode)):(fa(r),R=!0));default:Sl(n,t),t=q=Ri(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){ya=va=null,os(t),so=null,co=0;var i=t.return;try{if(Nc(e,i,t,n,J)){od=1,Oc(e,Gi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,Oc(e,Gi(n,e.current)),q=null;return}t.flags&32768?(R||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=No.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ei,_t(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=Ra(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(M,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=T.T,T.T=null,i=E.p,E.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,E.p=i,T.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=T.T,T.T=null;var i=E.p;E.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=Xr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Yr(s.ownerDocument.documentElement,s)){if(c!==null&&Zr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Jr(s,h),v=Jr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,E.p=i,T.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=T.T,T.T=null;var r=E.p;E.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,E.p=r,T.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ke();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),St(r),n=n.stateNode,N&&typeof N.onCommitFiberRoot==`function`)try{N.onCommitFiberRoot(tt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=T.T,a=E.p,E.p=2,T.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{T.T=n,E.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Fa(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=St(Sd),r=T.T,i=E.p;try{E.p=32>n?32:n,T.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(s(331));var c=G;if(G|=4,Xu(a.current),Hu(a,a.current,o,n),G=c,Df(0,!1),N&&typeof N.onPostCommitFiberRoot==`function`)try{N.onPostCommitFiberRoot(tt,a)}catch{}return!0}finally{E.p=i,T.T=r,uf(e,t)}}function pf(e,t,n){t=Gi(n,t),t=Ac(e.stateNode,t,2),e=bo(e,t,2),e!==null&&(gt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Gi(n,e),n=jc(2),r=bo(t,n,2),r!==null&&(Mc(n,r,t,e),gt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>qe()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=ht()),e=Ai(e,t),e!==null&&(gt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ue(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-rt(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=dt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||ft(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=qe(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-rt(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=mt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=dt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&We(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ft(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&We(r),St(n)){case 2:case 8:n=Xe;break;case 32:n=M;break;case 268435456:n=Qe;break;default:n=M}return r=jf.bind(null,e),n=Ue(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&We(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=dt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,qe()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?Ue(Ye,Of):kf()})}function Pf(){if(Tf===0){var e=Va;e===0&&(e=st,st<<=1,!(st&261888)&&(st=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:bn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Dt]||null).action),o=r.submitter;o&&(t=(t=o[Dt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Hn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<_i.length;Lf++){var Rf=_i[Lf];vi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}vi(li,`onAnimationEnd`),vi(ui,`onAnimationIteration`),vi(di,`onAnimationStart`),vi(`dblclick`,`onDoubleClick`),vi(`focusin`,`onFocus`),vi(`focusout`,`onBlur`),vi(fi,`onTransitionRun`),vi(pi,`onTransitionStart`),vi(mi,`onTransitionCancel`),vi(hi,`onTransitionEnd`),Wt(`onMouseEnter`,[`mouseout`,`mouseover`]),Wt(`onMouseLeave`,[`mouseout`,`mouseover`]),Wt(`onPointerEnter`,[`pointerout`,`pointerover`]),Wt(`onPointerLeave`,[`pointerout`,`pointerover`]),Ut(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Ut(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Ut(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Ut(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Ut(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Ut(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ci(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Ci(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[kt];n===void 0&&(n=t[kt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Vt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!jn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=It(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}On(function(){var r=a,i=Cn(n),o=[];e:{var s=gi.get(e);if(s!==void 0){var c=Hn,u=e;switch(e){case`keypress`:if(Ln(n)===0)break e;case`keydown`:case`keyup`:c=or;break;case`focusin`:u=`focus`,c=Zn;break;case`focusout`:u=`blur`,c=Zn;break;case`beforeblur`:case`afterblur`:c=Zn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Yn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Xn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=lr;break;case li:case ui:case di:c=Qn;break;case hi:c=ur;break;case`scroll`:case`scrollend`:c=Wn;break;case`wheel`:c=dr;break;case`copy`:case`cut`:case`paste`:c=$n;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=sr;break;case`submit`:c=cr;break;case`toggle`:case`beforetoggle`:c=fr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=kn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==Sn&&(u=n.relatedTarget||n.fromElement)&&(It(u)||u[Ot]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?It(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Yn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=sr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:Rt(s),h=c==null?u:Rt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,It(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?re(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?Rt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Mr;else if(Er(s)){if(Nr)_=Hr;else{_=Br;var v=zr}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&_n(r.elementType)&&(_=Mr):_=Vr;if(_&&=_(e,r)){Dr(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?Rt(r):window,e){case`focusin`:(Er(v)||v.contentEditable===`true`)&&($r=v,ei=r,ti=null);break;case`focusout`:ti=ei=$r=null;break;case`mousedown`:ni=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ni=!1,ri(o,n,i);break;case`selectionchange`:if(Qr)break;case`keydown`:case`keyup`:ri(o,n,i)}var y;if(mr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Sr?br(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(_r&&n.locale!==`ko`&&(Sr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Sr&&(y=In()):(Nn=i,Pn=`value`in Nn?Nn.value:Nn.textContent,Sr=!0)),v=Jf(r,b),0<v.length&&(b=new er(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=xr(n),y!==null&&(b.data=y)))),(y=gr?Cr(e,n):wr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new er(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=kn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=kn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=kn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=kn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||pn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&pn(e,``+r);else return;break;case`className`:Zt(e,`class`,r);break;case`tabIndex`:Zt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Zt(e,n,r);break;case`style`:gn(e,r,a);return;case`data`:if(t!==`object`){Zt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=bn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=bn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=xn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=bn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Xt(e,`popover`,r);break;case`xlinkActuate`:Qt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Qt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Qt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Qt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Qt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Qt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Qt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Qt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Qt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Xt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=vn.get(n)||n,Xt(e,n,r);else return}I=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:gn(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)pn(e,r);else if(typeof r==`number`||typeof r==`bigint`)pn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=xn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Ht.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Dt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}I=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Xt(e,n,r)}return}I=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}cn(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&un(e,!!r,n,!0):un(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}fn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(_n(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(I=!0),a=m;break;case`name`:m!==f&&(I=!0),i=m;break;case`checked`:m!==f&&(I=!0),u=m;break;case`defaultChecked`:m!==f&&(I=!0),d=m;break;case`value`:m!==f&&(I=!0),o=m;break;case`defaultValue`:m!==f&&(I=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}sn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(I=!0),p=a;break;case`defaultValue`:a!==l&&(I=!0),c=a;break;case`multiple`:a!==l&&(I=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?un(e,!!n,n?[]:``,!1):un(e,!!n,t,!0)):un(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(I=!0),p=i;break;case`defaultValue`:i!==a&&(I=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}dn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(I=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(_n(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Et]=r,n[Dt]=t,np(n,e,t),F(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Nt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=It(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,x,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ft(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Nt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===xn&&(e.onclick=null),Ft(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ft(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=E.d;E.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Lt(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=on(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),F(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+on(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+on(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+on(n.imageSizes)+`"]`)):i+=`[href="`+on(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Pt]=!0,o.onload=o.onerror=function(){Bt(o)}),F(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+on(r)+`"][href="`+on(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),F(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=zt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);F(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=zt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),F(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=zt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),F(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Ae.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=zt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=zt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=zt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+on(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Pt]){r.loading=1;return}}else t=e.createElement(`link`),t[Pt]=!0,t.onload=t.onerror=Bt.bind(null,t),np(t,`link`,n),F(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+on(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+on(n.href)+`"]`);if(r)return t.instance=r,F(r),r;var i=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),F(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,F(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),F(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,F(i),i):(r=n,(i=vm.get(a))&&(r=C({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),F(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Nt]||a[Et]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,F(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),F(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:ue,Provider:null,Consumer:null,_currentValue:Ee,_currentValue2:Ee,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=P(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=P(0),this.hiddenUpdates=P(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Fi(3,null,null,t),e.current=a,a.stateNode=e,t=Pa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},_o(a),e}function uh(e){return e?(e=Ni,e):Ni}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=yo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=bo(e,r,t),n!==null&&(Pd(n,e,t),xo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=Ai(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=xt(t);var n=Ai(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=2,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function vh(e,t,n,r){var i=T.T;T.T=null;var a=E.p;try{E.p=8,yh(e,t,n,r)}finally{E.p=a,T.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Lt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ut(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-rt(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=qe()+500,Df(0,!1))}}break;case 31:case 13:s=Ai(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Cn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=It(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Je()){case Ye:return 2;case Xe:return 8;case M:case Ze:return 32;case Qe:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Lt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=It(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Sn=r,n.target.dispatchEvent(r),Sn=null}else return t=Lt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Lt(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Dt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Dt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ot]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ct();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));E.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:T,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{tt=Jh.inject(qh),N=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Tc,a=Ec,o=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[Ot]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),u=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),d=e=>{let t=u(e);return t.charAt(0).toUpperCase()+t.slice(1)},f=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),p=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},m={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},h=i(),g=(0,h.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,h.createElement)(`svg`,{ref:c,...m,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:f(`lucide`,i),...!a&&!p(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,h.createElement)(e,t)),...Array.isArray(a)?a:[a]])),_=(e,t)=>{let n=(0,h.forwardRef)(({className:n,...r},i)=>(0,h.createElement)(g,{ref:i,iconNode:t,className:f(`lucide-${l(d(e))}`,`lucide-${e}`,n),...r}));return n.displayName=d(e),n},v=_(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),y=_(`calendar-clock`,[[`path`,{d:`M16 14v2.2l1.6 1`,key:`fo4ql5`}],[`path`,{d:`M16 2v4`,key:`4m81vk`}],[`path`,{d:`M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5`,key:`1osxxc`}],[`path`,{d:`M3 10h5`,key:`r794hk`}],[`path`,{d:`M8 2v4`,key:`1cmpym`}],[`circle`,{cx:`16`,cy:`16`,r:`6`,key:`qoo3c4`}]]),b=_(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),ee=_(`circle-check`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`m9 12 2 2 4-4`,key:`dzmm74`}]]),te=_(`clock`,[[`path`,{d:`M12 6v6l4 2`,key:`mmk7yg`}],[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}]]),x=_(`code-xml`,[[`path`,{d:`m18 16 4-4-4-4`,key:`1inbqp`}],[`path`,{d:`m6 8-4 4 4 4`,key:`15zrgr`}],[`path`,{d:`m14.5 4-5 16`,key:`e7oirm`}]]),ne=_(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),S=_(`credit-card`,[[`rect`,{width:`20`,height:`14`,x:`2`,y:`5`,rx:`2`,key:`ynyp8z`}],[`line`,{x1:`2`,x2:`22`,y1:`10`,y2:`10`,key:`1b3vmo`}]]),re=_(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),C=_(`external-link`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`M10 14 21 3`,key:`gplh6r`}],[`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,key:`a6xqqp`}]]),w=_(`flame`,[[`path`,{d:`M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4`,key:`1slcih`}]]),ie=_(`gift`,[[`rect`,{x:`3`,y:`8`,width:`18`,height:`4`,rx:`1`,key:`bkv52`}],[`path`,{d:`M12 8v13`,key:`1c76mn`}],[`path`,{d:`M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7`,key:`6wjy6b`}],[`path`,{d:`M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5`,key:`1ihvrl`}]]),ae=_(`history`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}],[`path`,{d:`M12 7v5l4 2`,key:`1fdv2h`}]]),oe=_(`image`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}]]),se=_(`instagram`,[[`rect`,{width:`20`,height:`20`,x:`2`,y:`2`,rx:`5`,ry:`5`,key:`2e1cvw`}],[`path`,{d:`M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z`,key:`9exkf1`}],[`line`,{x1:`17.5`,x2:`17.51`,y1:`6.5`,y2:`6.5`,key:`r4j83e`}]]),ce=_(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),le=_(`map-pin`,[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]),ue=_(`message-circle`,[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]),de=_(`minus`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}]]),fe=_(`phone`,[[`path`,{d:`M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,key:`9njp5v`}]]),pe=_(`plus`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`M12 5v14`,key:`s699le`}]]),me=_(`receipt`,[[`path`,{d:`M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z`,key:`q3az6g`}],[`path`,{d:`M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8`,key:`1h4pet`}],[`path`,{d:`M12 17.5v-11`,key:`1jc1ny`}]]),he=_(`refresh-cw`,[[`path`,{d:`M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,key:`v9h5vc`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}],[`path`,{d:`M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,key:`3uifl3`}],[`path`,{d:`M8 16H3v5`,key:`1cv678`}]]),ge=_(`salad`,[[`path`,{d:`M7 21h10`,key:`1b0cd5`}],[`path`,{d:`M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z`,key:`4rw317`}],[`path`,{d:`M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1`,key:`10xrj0`}],[`path`,{d:`m13 12 4-4`,key:`1hckqy`}],[`path`,{d:`M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2`,key:`1p4srx`}]]),_e=_(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),ve=_(`send`,[[`path`,{d:`M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z`,key:`1ffxy3`}],[`path`,{d:`m21.854 2.147-10.94 10.939`,key:`12cjpa`}]]),ye=_(`shopping-bag`,[[`path`,{d:`M16 10a4 4 0 0 1-8 0`,key:`1ltviw`}],[`path`,{d:`M3.103 6.034h17.794`,key:`awc11p`}],[`path`,{d:`M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z`,key:`o988cm`}]]),be=_(`soup`,[[`path`,{d:`M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z`,key:`4rw317`}],[`path`,{d:`M7 21h10`,key:`1b0cd5`}],[`path`,{d:`M19.5 12 22 6`,key:`shfsr5`}],[`path`,{d:`M16.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.73 1.62`,key:`rpc6vp`}],[`path`,{d:`M11.25 3c.27.1.8.53.74 1.36-.05.83-.93 1.2-.98 2.02-.06.78.33 1.24.72 1.62`,key:`1lf63m`}],[`path`,{d:`M6.25 3c.27.1.8.53.75 1.36-.06.83-.93 1.2-1 2.02-.05.78.34 1.24.74 1.62`,key:`97tijn`}]]),xe=_(`sparkles`,[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]]),Se=_(`ticket`,[[`path`,{d:`M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z`,key:`qn84l0`}],[`path`,{d:`M13 5v2`,key:`dyzc3o`}],[`path`,{d:`M13 17v2`,key:`1ont0d`}],[`path`,{d:`M13 11v2`,key:`1wjjxi`}]]),Ce=_(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),we=_(`upload`,[[`path`,{d:`M12 3v12`,key:`1x0j5s`}],[`path`,{d:`m17 8-5-5-5 5`,key:`7q97r8`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}]]),Te=_(`user-plus`,[[`path`,{d:`M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2`,key:`1yyitq`}],[`circle`,{cx:`9`,cy:`7`,r:`4`,key:`nufk8`}],[`line`,{x1:`19`,x2:`19`,y1:`8`,y2:`14`,key:`1bvyxn`}],[`line`,{x1:`22`,x2:`16`,y1:`11`,y2:`11`,key:`1shjgl`}]]),T=_(`utensils`,[[`path`,{d:`M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2`,key:`cjf0a3`}],[`path`,{d:`M7 2v20`,key:`1473qp`}],[`path`,{d:`M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7`,key:`j28e5`}]]),E=_(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),Ee=c(),D={brand:`Catatumbo`,tagline:`Arepas, bowls y algo más.`,subtagline:`¡El Restaurant buffet con el mejor precio de Chapinero!`,address:`Cra. 9a #61-27, Bogotá`,mapsUrl:`https://www.google.com/maps?aep=16&hl=es&sca_esv=7810fbf201bb02ee&udm=50&mstk=AUtExfB2yiK1ETulM7p14TYOdgAuoXL3j5Yf-IFoKf8sTdZz2JdT6rCv5IiATXuP_jNPOUFqUbTUWWaM3KT1wNTbCYUiw1cK1nK02Sq3WXgDRb8B-r_j11fHGzXrw8gNLVIZAtC6Fjyn9KsFNPmOqXM3TMCCxG38j2MiGk9sElvECd0FTdxcNKmY_Is9o48WwQc4hzHSnT9-bsM2Stklgi954SY6v-8FR0NehNNgrFjTuERhgj1qNeKLTRryBAWT-KP2NUCiYJVD10WOjgw2AGAmexUM-oudkgJi93n8jQ065rkBKEyZx75sVlfYwDgb0xIXdnPv-7hbHuHMOg&pvq=Cg0vZy8xMXZ5c3I4eW52ShVjYXRhdHVtYm8gcmVzdGF1cmFudGViYhJgEl4KEmFyZXBhIHdpdGggZmlsbGluZwoMcHJvdGVpbiBib3dsChNyZXN0YXVyYW50IGludGVyaW9yCg9vdXRkb29yIHNlYXRpbmcKFGZhY2FkZSBvZiByZXN0YXVyYW50gAECkAEC&fvr=1&vet=10CAAQoqAOahcKEwiwu6j8obuYAxUAAAAAHQAAAAAQBQ..i&cs=1&um=1&ie=UTF-8&fb=1&gl=co&sa=X&ftid=0x8e3f9b83dd085d21:0x2308b2acf2d01061`,phoneDisplay:`314 764 3790`,phoneRaw:`573147643790`,secondaryPhone:`+57 302 849 9309`,instagram:`catatumbo.col`,bbvaHandle:`@bbva3147643790`,nequiNumber:`314 764 3790`,extraProteinPrice:6e3,planPrice:179900,planLunchesCount:10,planPricePerLunch:17900,bowlStandardPrice:19900,bowlPremiumPrice:25900,openHourText:`8:00 a.m.`,breakfastWindowText:`8:00 a.m. – 11:00 a.m.`,prepWindowText:`9:00 a.m. – 11:00 a.m.`,menuUpdateHourText:`10:00 a.m.`,lunchWindowText:`11:30 a.m. – 3:00 p.m.`},De=[{id:`slot-portada`,title:`Página 1 · Portada del Menú`,imageUrl:``,enabled:!0},{id:`slot-desayunos`,title:`Página 2 · Desayunos que enamoran`,imageUrl:``,enabled:!0},{id:`slot-favoritos`,title:`Página 3 · Nuestros Favoritos`,imageUrl:``,enabled:!0},{id:`slot-bowls`,title:`Página 4 · Bowl Tradicional y Premium`,imageUrl:``,enabled:!0},{id:`slot-extras`,title:`Página 5 · Extras y Bebidas`,imageUrl:``,enabled:!0},{id:`slot-cierre`,title:`Página 6 · Cierre y Contacto`,imageUrl:``,enabled:!0}],O={blanco:{label:`Blanco`,swatch:`#FFFFFF`,activeBg:`bg-white`,activeText:`text-[#181513]`,activeBorder:`border-[#181513] ring-1 ring-[#181513]`,idleBg:`bg-[#FAF7F2]`,idleText:`text-[#4B3F37]`,idleBorder:`border-[#D8C9B8]`},naranja:{label:`Naranja`,swatch:`#EB6B1D`,activeBg:`bg-[#EB6B1D]`,activeText:`text-white`,activeBorder:`border-[#C8530E]`,idleBg:`bg-[#FFF3EA]`,idleText:`text-[#9A3E08]`,idleBorder:`border-[#F3C8A8]`},vinotinto:{label:`Vinotinto`,swatch:`#64101B`,activeBg:`bg-[#64101B]`,activeText:`text-white`,activeBorder:`border-[#470911]`,idleBg:`bg-[#FCEEEF]`,idleText:`text-[#64101B]`,idleBorder:`border-[#E6B8BE]`},negro:{label:`Negro`,swatch:`#181513`,activeBg:`bg-[#181513]`,activeText:`text-white`,activeBorder:`border-[#181513]`,idleBg:`bg-[#EFECE8]`,idleText:`text-[#181513]`,idleBorder:`border-[#C9C1B8]`}},k={soups:[{id:`soup-espinaca`,label:`Crema de espinaca`,colorKey:`naranja`},{id:`soup-ahuyama`,label:`Crema de ahuyama`,colorKey:`naranja`},{id:`soup-verduras`,label:`Sopa de verduras`,colorKey:`blanco`},{id:`soup-ajiaco`,label:`Ajiaco santafereño`,colorKey:`vinotinto`},{id:`soup-lentejas`,label:`Sopa de lentejas`,colorKey:`negro`},{id:`soup-tomate`,label:`Crema de tomate asado`,colorKey:`vinotinto`}],bases:[{id:`base-arroz-blanco`,label:`Arroz blanco 🍚`,colorKey:`blanco`},{id:`base-arroz-amarillo`,label:`Arroz amarillo`,colorKey:`naranja`},{id:`base-pasta-bechamel`,label:`Pasta en salsa bechamel`,colorKey:`negro`},{id:`base-arroz-integral`,label:`Arroz integral`,colorKey:`vinotinto`},{id:`base-arroz-coco`,label:`Arroz con coco`,colorKey:`blanco`}],proteins:[{id:`prot-pollo-desm`,label:`Pollo desmechado`,colorKey:`naranja`},{id:`prot-lomo-cerdo`,label:`Lomo de cerdo en salsa rose con champiñones`,colorKey:`vinotinto`},{id:`prot-goulash`,label:`Goulash de res`,colorKey:`negro`},{id:`prot-pechuga`,label:`Pechuga a la plancha`,colorKey:`blanco`},{id:`prot-chicharron`,label:`Chicharrón crocante`,colorKey:`naranja`},{id:`prot-camarones`,label:`Camarones salteados`,colorKey:`vinotinto`},{id:`prot-carne-desm`,label:`Carne desmechada`,colorKey:`negro`}],sides:[{id:`side-lentejas`,label:`Lentejas`,colorKey:`negro`},{id:`side-arvejas`,label:`Arvejas`,colorKey:`blanco`},{id:`side-madurito`,label:`Madurito`,colorKey:`naranja`},{id:`side-zuchini`,label:`Zuchini salteado`,colorKey:`blanco`},{id:`side-pure-napolitana`,label:`Puré a la napolitana`,colorKey:`vinotinto`},{id:`side-habichuela`,label:`Habichuela salteada en salsa negra`,colorKey:`negro`},{id:`side-espinacas-huevo`,label:`Espinacas con huevo y papitas`,colorKey:`naranja`},{id:`side-frijoles`,label:`Fríjoles de la casa`,colorKey:`vinotinto`},{id:`side-aguacate`,label:`Aguacate 🥑`,colorKey:`blanco`}],salads:[{id:`sal-papas-mostaza`,label:`Papas con mostaza y perejil`,colorKey:`naranja`},{id:`sal-lechuga-huevo`,label:`Lechuga con huevo`,colorKey:`blanco`},{id:`sal-pepino`,label:`Pepino`,colorKey:`negro`},{id:`sal-zanahoria`,label:`Zanahoria rayada`,colorKey:`naranja`},{id:`sal-tomate-maiz`,label:`Tomate y maíz tierno`,colorKey:`vinotinto`}],juices:[{id:`jui-mora`,label:`Jugo de mora`,colorKey:`vinotinto`},{id:`jui-maracuya`,label:`Jugo de maracuyá`,colorKey:`naranja`},{id:`jui-lulo`,label:`Jugo de lulo`,colorKey:`blanco`},{id:`jui-mango`,label:`Jugo de mango`,colorKey:`naranja`},{id:`jui-limonada`,label:`Limonada natural`,colorKey:`negro`}]};function A(){try{return new Intl.DateTimeFormat(`en-CA`,{timeZone:`America/Bogota`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(new Date)}catch{return new Date().toISOString().slice(0,10)}}var Oe={dateISO:A(),publishedAt:`10:00 a.m.`,preparedTime:`11:30`,soupOrCream:[`Crema de espinaca`],bases:[`Arroz blanco 🍚`,`Arroz amarillo`,`Pasta en salsa bechamel`],proteins:[`Pollo desmechado`,`Lomo de cerdo en salsa rose con champiñones`,`Goulash de res`],sides:[`Lentejas`,`Arvejas`,`Madurito`,`Zuchini salteado`,`Puré a la napolitana`,`Habichuela salteada en salsa negra`,`Espinacas con huevo y papitas`],salads:[`Papas con mostaza y perejil`,`Lechuga con huevo`,`Pepino`,`Zanahoria rayada`],juices:[`Jugo de mora`],notes:`Almuerzos disponibles de 11:30 a.m. a 3:00 p.m. Si tienes Plan de 10 Almuerzos eliges 3 acompañamientos en lugar de 2.`},ke=[{id:`cli-1`,cardCode:`CAT-1235-TRE`,name:`Camila Andrea Torres`,phone:`3104829130`,totalLunches:10,remainingLunches:7,bonusProteinAvailable:!0,status:`activo`,createdAt:`2026-11-18T14:20:00Z`,updatedAt:`2026-12-03T17:15:00Z`,address:`Calle 63 #9-42, Piso 4`,notes:`Prefiere sin cebolla en la ensalada`},{id:`cli-2`,cardCode:`CAT-4820-KLM`,name:`Julián Esteban Mendoza`,phone:`3157904412`,totalLunches:10,remainingLunches:3,bonusProteinAvailable:!1,status:`activo`,createdAt:`2026-11-10T11:00:00Z`,updatedAt:`2026-12-04T12:40:00Z`,address:`Cra. 7 #62-15, Of. 302`,notes:`Suele pedir a las 12:30 p.m.`},{id:`cli-3`,cardCode:`CAT-7391-BVA`,name:`Valeria Gómez Pardo`,phone:`3208851944`,totalLunches:10,remainingLunches:10,bonusProteinAvailable:!0,status:`activo`,createdAt:`2026-12-04T09:15:00Z`,updatedAt:`2026-12-04T09:15:00Z`,address:`Cra. 11 #60-48, Apto 501`,notes:`Plan recién adquirido por BBVA`}],Ae=[{id:`tx-1`,cardCode:`CAT-1235-TRE`,clientName:`Camila Andrea Torres`,type:`compra_plan`,delta:10,balanceAfter:10,note:`Activación Plan 10 Almuerzos ($179.900)`,timestamp:`2026-11-18T14:20:00Z`},{id:`tx-2`,cardCode:`CAT-1235-TRE`,clientName:`Camila Andrea Torres`,type:`consumo`,delta:-1,balanceAfter:9,note:`Bowl tradicional`,timestamp:`2026-11-24T17:30:00Z`},{id:`tx-3`,cardCode:`CAT-1235-TRE`,clientName:`Camila Andrea Torres`,type:`consumo`,delta:-1,balanceAfter:8,note:`Bowl tradicional`,timestamp:`2026-11-28T17:10:00Z`},{id:`tx-4`,cardCode:`CAT-1235-TRE`,clientName:`Camila Andrea Torres`,type:`consumo`,delta:-1,balanceAfter:7,note:`Bowl tradicional`,timestamp:`2026-12-03T17:15:00Z`},{id:`tx-5`,cardCode:`CAT-4820-KLM`,clientName:`Julián Esteban Mendoza`,type:`consumo`,delta:-1,balanceAfter:4,note:`Bowl más proteína extra`,timestamp:`2026-12-01T17:45:00Z`},{id:`tx-6`,cardCode:`CAT-4820-KLM`,clientName:`Julián Esteban Mendoza`,type:`consumo`,delta:-1,balanceAfter:3,note:`Bowl tradicional`,timestamp:`2026-12-04T12:40:00Z`}],je=[{id:`ord-1`,orderCode:`PED-2401`,createdAt:new Date().toISOString(),deliveryTime:`12:30 p.m.`,customerName:`Camila Andrea Torres`,customerPhone:`3104829130`,deliveryAddress:`Calle 63 #9-42, Piso 4`,deliveryNeighborhood:`Chapinero Central`,items:[{id:`item-1`,name:`Bowl Plan 10 Almuerzos (3 acompañamientos)`,quantity:1,unitPrice:0,isCoveredByPlan:!0,details:`Base: Arroz blanco 🍚 · Proteína: Goulash de res · Acompañamientos (3): Lentejas, Madurito, Puré a la napolitana · Ensalada: Papas con mostaza y perejil, Pepino · Sopa: Crema de espinaca · Jugo: Jugo de mora`}],totalCOP:0,paymentMethod:`plan_tiquetera`,planCardCode:`CAT-1235-TRE`,planDeducted:!1,notes:`Timbrar en recepción`,status:`pendiente`}];function j(e){return new Intl.NumberFormat(`es-CO`,{style:`currency`,currency:`COP`,maximumFractionDigits:0}).format(e)}function Me(e,t,n){let r=(e||`https://script.google.com/macros/s/AKfycbwCPZ_sdTkW6wQ5UWW5t7Wmpe8C7OVSlORzRdFE8rkbkrUF96182s9C3Eg_BgRIJcvY/exec`).replace(/"/g,`&quot;`),i=(t||`1990`).replace(/"/g,`&quot;`),a=D.mapsUrl.replace(/"/g,`&quot;`),o=(n?.bbvaKey||D.bbvaHandle).replace(/"/g,`&quot;`),s=(n?.nequiNumber||D.nequiNumber).replace(/"/g,`&quot;`),c=n?.showBbvaToClient!==!1,l=n?.showNequiToClient!==!1,u=JSON.stringify(Oe).replace(/</g,`\\u003c`),d=JSON.stringify(k).replace(/</g,`\\u003c`);return`<!doctype html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Catatumbo — Menú Diario, Domicilios y Plan de Almuerzos</title>
  <meta name="description" content="Catatumbo · Cra. 9a #61-27, Bogotá · Tel: 314 764 3790. Bowl Tradicional $19.900 y tiquetera de 10 almuerzos." />
  <script src="https://cdn.tailwindcss.com"><\/script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@600;700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'Plus Jakarta Sans', system-ui, sans-serif; background: #FAF7F2; color: #1D1815; }
    h1, h2, .font-display { font-family: 'Fraunces', Georgia, serif; }
    .tabular { font-variant-numeric: tabular-nums; font-family: 'JetBrains Mono', monospace; }
  </style>
</head>
<body>
  <div id="app"></div>
  <script id="cat-seed" type="application/json">${JSON.stringify({visualMenuSlots:n?.visualMenuSlots&&n.visualMenuSlots.length>0?n.visualMenuSlots:De,hideDefaultMenuCards:!!n?.hideDefaultMenuCards}).replace(/</g,`\\u003c`)}<\/script>
  <script>
    var CONFIG = {
      APPS_SCRIPT_URL: "${r}",
      DEFAULT_PIN: "${i}",
      WHATSAPP: "573147643790",
      ADDRESS: "Cra. 9a #61-27, Bogotá",
      MAPS_URL: "${a}",
      PHONE: "314 764 3790",
      BOWL_PRICE: 19900,
      EXTRA_PROTEIN_PRICE: 6000
    };

    var DEFAULT_MENU = ${u};
    var DEFAULT_PRESETS = ${d};
    var SEED_OBJ = JSON.parse(document.getElementById('cat-seed').textContent || '{}');
    var CAPSULE_STYLES = {
      blanco: { active: '#FFFFFF', activeText: '#181513', idleBg: '#FAF7F2', idleText: '#4B3F37', border: '#D8C9B8' },
      naranja: { active: '#EB6B1D', activeText: '#FFFFFF', idleBg: '#FFF3EA', idleText: '#9A3E08', border: '#F3C8A8' },
      vinotinto: { active: '#64101B', activeText: '#FFFFFF', idleBg: '#FCEEEF', idleText: '#64101B', border: '#E6B8BE' },
      negro: { active: '#181513', activeText: '#FFFFFF', idleBg: '#EFECE8', idleText: '#181513', border: '#C9C1B8' }
    };

    function makeDefaultBowl(m) {
      return {
        base: (m.bases && m.bases[0]) || 'Arroz blanco 🍚',
        protein: (m.proteins && m.proteins[0]) || '',
        manualExtra: false,
        extraProtein: (m.proteins && (m.proteins[1] || m.proteins[0])) || '',
        sides: (m.sides || []).slice(0, 2),
        salads: (m.salads || []).slice(0, 2),
        soup: true,
        juice: true
      };
    }

    var loadedMenu = JSON.parse(localStorage.getItem('cat_menu') || JSON.stringify(DEFAULT_MENU));
    var loadedVisual = null;
    try { loadedVisual = JSON.parse(localStorage.getItem('cat_visual_slots') || 'null'); } catch(e) {}
    var loadedHideDef = localStorage.getItem('cat_visual_hide');

    var state = {
      tab: 'menu',
      storeOpen: true,
      bbvaKey: "${o}",
      nequiNumber: "${s}",
      showBbvaToClient: ${c?`true`:`false`},
      showNequiToClient: ${l?`true`:`false`},
      visualMenuSlots: Array.isArray(loadedVisual) && loadedVisual.length ? loadedVisual : (SEED_OBJ.visualMenuSlots || []),
      hideDefaultMenuCards: loadedHideDef !== null ? loadedHideDef === 'true' : Boolean(SEED_OBJ.hideDefaultMenuCards),
      clients: [],
      transactions: [],
      orders: [],
      expenses: [],
      dailyMenu: loadedMenu,
      presets: JSON.parse(localStorage.getItem('cat_presets') || JSON.stringify(DEFAULT_PRESETS)),
      orderMode: 'solicitud_domicilio',
      orderBowls: [makeDefaultBowl(loadedMenu)],
      orderForm: { name: '', phone: '', addr: '', time: '12:30 p.m.', planCode: '', notes: '' },
      planQuery: '',
      queueQuery: '',
      foundClients: [],
      adminUnlocked: false,
      adminSubTab: 'menu',
      loading: false,
      notice: ''
    };

    function money(n) { return '$' + Number(n || 0).toLocaleString('es-CO'); }
    function esc(s) { return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
    function copyText(val, label) {
      if (navigator.clipboard) navigator.clipboard.writeText(val);
      state.notice = (label || 'Texto') + ' copiado: ' + val;
      render();
    }

    function apiGet(action, params) {
      if (!CONFIG.APPS_SCRIPT_URL) return Promise.resolve({ ok: false });
      var q = new URLSearchParams(Object.assign({ action: action }, params || {}));
      var sep = CONFIG.APPS_SCRIPT_URL.indexOf('?') === -1 ? '?' : '&';
      return fetch(CONFIG.APPS_SCRIPT_URL + sep + q.toString()).then(function(r){ return r.json(); });
    }

    function apiPost(action, payload) {
      if (!CONFIG.APPS_SCRIPT_URL) {
        state.notice = 'Configura tu URL de Apps Script en Administración para guardar en Google Sheets.';
        render();
        return Promise.resolve({ ok: false });
      }
      state.loading = true; render();
      return fetch(CONFIG.APPS_SCRIPT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ action: action, payload: payload })
      }).then(function(r){ return r.json(); }).then(function(res){
        state.loading = false;
        if (res && res.ok) applyBootstrap(res);
        else state.notice = (res && res.error) || 'Error en Google Sheets';
        render();
        return res;
      }).catch(function(err){
        state.loading = false;
        state.notice = 'Error de conexión: ' + err.message;
        render();
      });
    }

    function applyBootstrap(data) {
      if (Array.isArray(data.clients)) state.clients = data.clients;
      if (Array.isArray(data.transactions)) state.transactions = data.transactions;
      if (Array.isArray(data.orders)) state.orders = data.orders;
      if (Array.isArray(data.expenses)) state.expenses = data.expenses;
      if (data.settings) {
        if (data.settings.storeOpen !== undefined) state.storeOpen = Boolean(data.settings.storeOpen);
        if (data.settings.bbvaKey) state.bbvaKey = data.settings.bbvaKey;
        if (data.settings.nequiNumber) state.nequiNumber = data.settings.nequiNumber;
        if (data.settings.showBbvaToClient !== undefined) state.showBbvaToClient = Boolean(data.settings.showBbvaToClient);
        if (data.settings.showNequiToClient !== undefined) state.showNequiToClient = Boolean(data.settings.showNequiToClient);
        if (Array.isArray(data.settings.visualMenuSlots) && data.settings.visualMenuSlots.length) {
          state.visualMenuSlots = data.settings.visualMenuSlots;
          try { localStorage.setItem('cat_visual_slots', JSON.stringify(state.visualMenuSlots)); } catch(e) {}
        }
        if (data.settings.hideDefaultMenuCards !== undefined) {
          state.hideDefaultMenuCards = Boolean(data.settings.hideDefaultMenuCards);
          localStorage.setItem('cat_visual_hide', String(state.hideDefaultMenuCards));
        }
      }
      if (data.dailyMenu && data.dailyMenu.bases) {
        state.dailyMenu = data.dailyMenu;
        localStorage.setItem('cat_menu', JSON.stringify(data.dailyMenu));
      }
      if (data.presets && data.presets.proteins) {
        state.presets = data.presets;
        localStorage.setItem('cat_presets', JSON.stringify(data.presets));
      }
    }

    function syncAll() {
      if (!CONFIG.APPS_SCRIPT_URL) return;
      state.loading = true; render();
      apiGet('bootstrap').then(function(res){
        state.loading = false;
        if (res && res.ok) applyBootstrap(res);
        render();
      }).catch(function(){ state.loading = false; render(); });
    }

    function bogotaDay(isoStr) {
      try {
        return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(isoStr));
      } catch(e) { return String(isoStr || '').slice(0, 10); }
    }
    function isTodayOrder(o) { return bogotaDay(o.createdAt) === bogotaDay(new Date().toISOString()); }

    function render() {
      var root = document.getElementById('app');
      var m = state.dailyMenu;
      var activeQ = state.orders.filter(function(o){ return isTodayOrder(o) && o.status !== 'entregado' && o.status !== 'cancelado'; }).length;
      var html = '';

      html += '<header class="bg-[#181513] text-white border-b border-white/10 sticky top-0 z-30">'
        + '<div class="max-w-6xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">'
        + '<a href="#" onclick="setTab(state.tab===\\'admin\\'?\\'menu\\':\\'admin\\');return false;" title="Abrir Administración" class="font-display text-xl font-bold tracking-tight whitespace-nowrap">CA<span style="color:#EB6B1D;">⚡</span>ATUMBO</a>'
        + '<nav class="flex items-center gap-6 text-sm font-medium text-stone-300">'
        + navBtn('menu', 'Menú de Hoy')
        + navBtn('carta', 'Menú')
        + navBtn('plan', 'Consultar tu Plan')
        + navBtn('cola', 'Pedidos en Cola (' + activeQ + ')')
        + '</nav>'
        + '<button onclick="setTab(\\'order\\')" class="px-4 py-2 rounded-lg bg-[#EB6B1D] hover:bg-[#d55d14] text-white text-xs font-semibold whitespace-nowrap">Pedir Domicilio</button>'
        + '</div></header>';

      if (state.notice) {
        html += '<div class="max-w-6xl mx-auto px-4 mt-4"><div class="p-3 rounded-lg bg-[#FCEEEF] border border-[#E6B8BE] text-[#64101B] text-sm flex justify-between items-center">'
          + '<span>' + esc(state.notice) + '</span>'
          + '<button onclick="state.notice=\\'\\';render();" class="font-bold px-2">×</button></div></div>';
      }

      html += '<main class="max-w-6xl mx-auto px-4 py-8">';
      if (state.tab === 'menu') html += renderMenuView(m);
      else if (state.tab === 'carta') html += renderCartaView();
      else if (state.tab === 'plan') html += renderPlanView();
      else if (state.tab === 'cola') html += renderQueueView();
      else if (state.tab === 'order') html += renderOrderView();
      else if (state.tab === 'admin') html += renderAdminView();
      html += '</main>';

      html += '<footer class="border-t border-[#E2D5C5] mt-12 py-8 bg-[#F2EAE0] text-sm text-[#5A4D44]">'
        + '<div class="max-w-6xl mx-auto px-4 flex flex-wrap justify-between gap-4">'
        + '<div><strong class="text-[#1D1815]">CA⚡ATUMBO · Arepas, bowls y algo más</strong><br/><a href="' + CONFIG.MAPS_URL + '" target="_blank" rel="noopener noreferrer" class="underline text-[#64101B]">' + CONFIG.ADDRESS + '</a> · Tel/WhatsApp: ' + CONFIG.PHONE + '</div>'
        + '<div class="text-right">' + (state.storeOpen ? 'Local abierto' : 'Local cerrado') + '<br/>Plan 10 Almuerzos: $179.900</div>'
        + '</div></footer>';

      root.innerHTML = html;
    }

    function navBtn(id, label) {
      var active = state.tab === id;
      return '<button onclick="setTab(\\'' + id + '\\')" class="whitespace-nowrap ' + (active ? 'text-[#EB6B1D] underline underline-offset-4' : 'hover:text-white') + '">' + label + '</button>';
    }

    function setTab(t) { state.tab = t; render(); }

    function renderMenuView(m) {
      var h = '<section class="grid lg:grid-cols-12 gap-8 items-start">';
      h += '<div class="lg:col-span-7 space-y-6">'
        + '<div class="text-xs font-medium text-[#64101B] uppercase tracking-wider">' + (state.storeOpen ? 'Local abierto' : 'Local cerrado') + ' · <a href="' + CONFIG.MAPS_URL + '" target="_blank" class="underline">' + CONFIG.ADDRESS + '</a> · ' + esc(m.dateISO) + '</div>'
        + '<div class="bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4">'
        + '<h1 class="font-display text-2xl font-bold text-[#64101B]">Combinación de Almuerzo · ' + esc(m.dateISO) + '</h1>'
        + groupRow('🍚 Base (escoge 1)', m.bases)
        + groupRow('🍗 Proteína', m.proteins)
        + groupRow('🥘 Acompañamientos', m.sides)
        + groupRow('🥗 Arma tu ensalada con toppings', m.salads)
        + groupRow('🥣 Sopa o Crema del día', m.soupOrCream)
        + groupRow('🥤 Jugo del día', m.juices)
        + '<div class="pt-3 border-t border-[#F2EAE0] flex flex-wrap gap-3 justify-end">'
        + '<button onclick="setTab(\\'order\\')" class="px-5 py-2.5 rounded-lg bg-[#EB6B1D] text-white text-sm font-semibold">Pedir Domicilio</button>'
        + '</div></div></div>';

      h += '<div class="lg:col-span-5 bg-[#181513] text-white rounded-xl p-6 space-y-4">'
        + '<div class="text-xs text-[#EB6B1D] font-semibold uppercase tracking-wider">Plan de 10 Almuerzos · $179.900</div>'
        + '<h2 class="font-display text-2xl font-bold">Ahorra y disfruta cada día ($17.900 c/u)</h2>'
        + '<ul class="text-sm text-stone-300 space-y-2 list-disc pl-5">'
        + '<li>10 almuerzos a tu elección</li>'
        + '<li>Domicilio GRATIS en cada pedido</li>'
        + '<li>1 proteína adicional SIN costo (válido en un almuerzo)</li>'
        + '<li>3 acompañamientos en lugar de 2 en cada almuerzo</li>'
        + '</ul>'
        + '<div class="pt-3 flex flex-wrap gap-3">'
        + '<button onclick="state.orderMode=\\'solicitud_domicilio\\';setTab(\\'order\\')" class="px-4 py-2.5 rounded-lg bg-[#EB6B1D] text-white text-sm font-semibold">Pedir Bowl $19.900</button>'
        + '<button onclick="setTab(\\'plan\\')" class="px-4 py-2.5 rounded-lg border border-white/25 text-white text-sm font-medium">Consultar tu Plan</button>'
        + '</div></div></section>';
      return h;
    }

    function pdfRow(name, price, desc, dark) {
      return '<div class="space-y-0.5"><div class="flex items-baseline gap-2">'
        + '<span class="font-bold text-base shrink-0" style="color:' + (dark ? '#231812' : '#2B1B14') + '">' + esc(name) + '</span>'
        + '<span class="flex-1 border-b-2 border-dotted border-current opacity-30"></span>'
        + '<span class="tabular font-extrabold text-lg shrink-0" style="color:' + (dark ? '#3D1908' : '#64101B') + '">' + esc(price) + '</span></div>'
        + (desc ? '<p class="text-xs leading-snug" style="color:' + (dark ? 'rgba(45,24,12,0.88)' : '#5A4D44') + '">' + esc(desc) + '</p>' : '')
        + '</div>';
    }

    function getVisualSlot(id) {
      for (var i = 0; i < state.visualMenuSlots.length; i++) {
        if (state.visualMenuSlots[i].id === id) return state.visualMenuSlots[i];
      }
      return null;
    }

    function hdImgCard(slot) {
      return '<div class="rounded-2xl overflow-hidden border border-[#E2D5C5] bg-white"><img src="' + esc(slot.imageUrl) + '" alt="' + esc(slot.title) + '" class="w-full h-auto block object-contain" /></div>';
    }

    function renderCartaView() {
      var h = '<section class="max-w-4xl mx-auto space-y-6">';
      var defIds = { 'slot-portada':1, 'slot-desayunos':1, 'slot-favoritos':1, 'slot-bowls':1, 'slot-extras':1, 'slot-cierre':1 };
      var sPortada = getVisualSlot('slot-portada');
      var sDes = getVisualSlot('slot-desayunos');
      var sFav = getVisualSlot('slot-favoritos');
      var sBowl = getVisualSlot('slot-bowls');
      var sExt = getVisualSlot('slot-extras');
      var sCierre = getVisualSlot('slot-cierre');
      var anyHd = state.visualMenuSlots.some(function(s){ return s.enabled !== false && s.imageUrl; });

      if (state.hideDefaultMenuCards && !anyHd) {
        h += '<div class="rounded-2xl border border-dashed border-[#D8C9B8] bg-white p-10 text-center space-y-2"><h2 class="font-display text-2xl font-bold">Espacios listos para tus imágenes HD</h2><p class="text-sm text-[#66584E]">Abre el panel Admin → Menú Visual (HD) para subir tus páginas del menú.</p></div>';
      }

      if (!sPortada || sPortada.enabled !== false) {
        if (sPortada && sPortada.imageUrl) h += hdImgCard(sPortada);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl overflow-hidden bg-[#181513] text-white text-center"><div class="px-6 py-9 space-y-3">'
            + '<div class="font-display text-2xl font-bold tracking-wide">CA<span style="color:#EB6B1D;">⚡</span>ATUMBO</div>'
            + '<h1 class="text-5xl font-black text-[#EB6B1D] leading-none">MENÚ</h1>'
            + '<div class="inline-block bg-[#D4B093] text-[#181513] px-5 py-1 text-sm italic font-medium">Arepas, bowls y algo más.</div>'
            + '</div><div class="bg-[#D4B093] text-[#181513] px-4 py-2.5 text-xs font-semibold">@catatumbo.col · +57 302 849 9309 · ' + CONFIG.ADDRESS + '</div></div>';
        }
      }

      var desHtml = '';
      if (!sDes || sDes.enabled !== false) {
        if (sDes && sDes.imageUrl) desHtml = hdImgCard(sDes);
        else if (!state.hideDefaultMenuCards) {
          desHtml = '<div class="rounded-2xl bg-[#EB6B1D] p-6 space-y-4"><h2 class="font-display text-3xl font-bold text-white italic text-center">Desayunos que enamoran</h2>'
            + pdfRow('Arepa rellena (1 sabor)', '$ 9.900', 'Clásica, doradita y rellena con tu sabor favorito.', true)
            + pdfRow('Arepa mixta (2 sabores)', '$ 14.900', 'Perfecta para los indecisos. ¡Dos sabores en una sola mordida!', true)
            + pdfRow('Huevos al gusto con arepitas', '$ 10.900', 'Tradicional y fresco.', true)
            + pdfRow('Arepa de choclo', '$ 9.900', 'Dorada, crujiente, con mucho queso derretido y suero costeño cremoso.', true)
            + '</div>';
        }
      }
      var favHtml = '';
      if (!sFav || sFav.enabled !== false) {
        if (sFav && sFav.imageUrl) favHtml = hdImgCard(sFav);
        else if (!state.hideDefaultMenuCards) {
          favHtml = '<div class="rounded-2xl bg-white border border-[#E2D5C5] p-6 space-y-4"><h2 class="font-display text-3xl font-bold text-[#EB6B1D] italic text-center">Nuestros Favoritos</h2>'
            + pdfRow('Huevos napolitanos', '$ 12.900', 'Huevos suaves en salsa napolitana, con perejil fresco y un toque de oliva. Acompañados de pan crujiente.', false)
            + pdfRow('Huevos poché libaneses', '$ 14.900', 'Huevos poché sobre pan pita con especias, tocineta, pimentón y perejil fresco. Cubiertos con nuestra salsa cremosa especial… ¡una delicia única!', false)
            + pdfRow('Desayuno típico', '$ 16.900', 'Dos arepitas, huevo frito, fríjoles, queso rallado, aguacate y proteína a elección. ¡Un clásico para comenzar el día con energía!', false)
            + '</div>';
        }
      }
      if (desHtml && favHtml && !(sDes && sDes.imageUrl) && !(sFav && sFav.imageUrl)) {
        h += '<div class="grid md:grid-cols-2 gap-6">' + desHtml + favHtml + '</div>';
      } else {
        h += desHtml + favHtml;
      }

      if (!sBowl || sBowl.enabled !== false) {
        if (sBowl && sBowl.imageUrl) h += hdImgCard(sBowl);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl bg-gradient-to-b from-[#231B16] via-[#5F3418] to-[#C86419] text-white p-7 space-y-5">'
            + '<div class="flex flex-wrap items-center justify-between gap-4"><div><div class="font-display text-3xl font-bold italic">Bowl Tradicional</div><p class="text-sm text-stone-200 mt-1"><strong>Arma tu bowl a tu gusto:</strong> elige 1 base, 1 proteína, 2 acompañamientos y ensalada. Incluye sopa o crema del día y jugo natural.</p></div><span class="tabular font-extrabold text-2xl bg-[#EB6B1D] px-4 py-1.5 rounded-xl">$ 19.900</span></div>'
            + '<div class="pt-4 border-t border-white/20 flex flex-wrap items-center justify-between gap-4"><div><div class="font-display text-3xl font-bold italic text-[#181513]">Bowl Premium</div><p class="text-sm">La versión más completa, con <strong>dos proteínas</strong> en lugar de una.</p></div><span class="tabular font-extrabold text-2xl bg-[#64101B] px-4 py-1.5 rounded-xl">$ 25.900</span></div>'
            + '</div>';
        }
      }

      if (!sExt || sExt.enabled !== false) {
        if (sExt && sExt.imageUrl) h += hdImgCard(sExt);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl bg-[#EED9C4] border border-[#DFC7B0] p-6 grid md:grid-cols-2 gap-8">'
            + '<div class="space-y-3"><h2 class="font-display text-2xl font-bold text-[#EB6B1D]">Extras</h2>'
            + pdfRow('Sopa o Crema', '$ 6.000', '', false)
            + pdfRow('Ensalada al gusto', '$ 5.000', '', false)
            + pdfRow('Acompañamientos', '$ 3.000', '', false)
            + '</div>'
            + '<div class="space-y-2.5"><h2 class="font-display text-2xl font-bold text-[#EB6B1D]">Bebidas</h2>'
            + pdfRow('Batido natural', '$ 6.900', '', false)
            + pdfRow('Milo caliente o frío', '$ 6.000', '', false)
            + pdfRow('Capuccino o americano', '$ 5.000', '', false)
            + pdfRow('Coca-Cola', '$ 3.000', '', false)
            + pdfRow('Ginger', '$ 4.000', '', false)
            + pdfRow('Agua (sin o con gas)', '$ 3.000', '', false)
            + pdfRow('Agua saborizada', '$ 3.000', '', false)
            + pdfRow('Jugo del día', '$ 3.000', '', false)
            + '</div></div>';
        }
      }

      if (!sCierre || sCierre.enabled !== false) {
        if (sCierre && sCierre.imageUrl) h += hdImgCard(sCierre);
        else if (!state.hideDefaultMenuCards) {
          h += '<div class="rounded-2xl bg-[#181513] text-white p-6 text-center space-y-1"><div class="font-display text-lg font-semibold">El balance perfecto, en las combinaciones de sabores.</div><div class="text-xs text-stone-300">@catatumbo.col · +57 302 849 9309 · Domicilios: ' + CONFIG.PHONE + '</div></div>';
        }
      }

      state.visualMenuSlots.forEach(function(s){
        if (!defIds[s.id] && s.enabled !== false && s.imageUrl) h += hdImgCard(s);
      });

      h += '</section>';
      return h;
    }

    function groupRow(title, arr) {
      return '<div class="border-b border-[#F2EAE0] pb-3 last:border-0 last:pb-0"><div class="text-xs font-semibold text-[#66584E] uppercase">' + title + '</div>'
        + '<div class="text-sm text-[#1D1815] mt-1">' + ((arr && arr.length) ? arr.map(esc).join(' · ') : 'No disponible hoy') + '</div></div>';
    }

    function renderPlanView() {
      var h = '<div class="max-w-2xl mx-auto space-y-6">'
        + '<h1 class="font-display text-3xl font-bold">Consulta tu Tiquetera de 10 Almuerzos</h1>'
        + '<form onsubmit="lookupPlan(event)" class="flex gap-3">'
        + '<input id="planSearch" value="' + esc(state.planQuery) + '" placeholder="Nombre, WhatsApp o código CAT-1235-TRE" class="flex-1 px-4 py-3 rounded-lg border border-[#D8C9B8] bg-white text-sm" />'
        + '<button class="px-5 py-3 rounded-lg bg-[#64101B] text-white text-sm font-semibold">Buscar Plan</button></form>';

      if (state.foundClients.length) {
        state.foundClients.forEach(function(c) {
          h += '<div class="bg-[#64101B] text-white rounded-xl p-6 space-y-4">'
            + '<div class="flex justify-between items-start"><div><div class="text-xs text-stone-300">Tarjeta Plan Catatumbo</div><h2 class="font-display text-2xl font-bold">' + esc(c.name) + '</h2><div class="text-xs text-stone-200">' + esc(c.phone) + '</div></div>'
            + '<div class="tabular text-lg font-bold px-3 py-1 rounded bg-white/15">' + esc(c.cardCode) + '</div></div>'
            + '<div class="text-3xl font-bold tabular">' + c.remainingLunches + ' / ' + c.totalLunches + ' <span class="text-sm font-normal">almuerzos disponibles</span></div>'
            + '</div>';
        });
      }
      h += '</div>';
      return h;
    }

    function renderQueueView() {
      var h = '<div class="space-y-4"><div class="flex justify-between items-center"><h1 class="font-display text-3xl font-bold">Pedidos en Cola de Hoy</h1><button onclick="syncAll()" class="px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-xs font-semibold">Actualizar</button></div>';
      h += '<input oninput="state.queueQuery=this.value;render();" value="' + esc(state.queueQuery) + '" placeholder="Buscar por orden (#1, PED-) o plan CAT-1235-TRE" class="w-full max-w-md px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-sm" />';
      var q = state.queueQuery.toLowerCase();
      var todays = state.orders.filter(isTodayOrder);
      var indexed = todays.map(function(o, idx){ return { o: o, num: todays.length - idx }; });
      var list = indexed.filter(function(entry){
        if (!q) return true;
        return (entry.o.orderCode || '').toLowerCase().indexOf(q) !== -1 || (entry.o.planCardCode || '').toLowerCase().indexOf(q) !== -1 || String(entry.num) === q.replace('#','');
      });
      if (!list.length) {
        h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-6 text-sm text-[#66584E]">No hay pedidos en cola hoy.</div>';
      } else {
        list.forEach(function(entry){
          var o = entry.o;
          h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-4 flex flex-wrap justify-between gap-3 text-sm">'
            + '<div><span class="tabular font-bold bg-[#181513] text-white px-2 py-0.5 rounded mr-2">Orden #' + entry.num + '</span>'
            + '<strong class="tabular text-[#64101B]">' + esc(o.orderCode) + '</strong>'
            + (o.planCardCode ? ' · <span class="tabular font-semibold text-[#64101B]">Plan ' + esc(o.planCardCode) + '</span>' : '')
            + ' · <span class="text-xs text-[#66584E]">Entrega: ' + esc(o.deliveryTime) + ' · ' + (o.paymentMethod === 'plan_tiquetera' ? 'Sin costo (Plan)' : money(o.totalCOP) + ' + envío') + '</span></div>'
            + '<div class="tabular font-semibold uppercase text-xs">' + esc(o.status) + '</div></div>';
        });
      }
      h += '</div>';
      return h;
    }

    function lookupPlan(e) {
      e.preventDefault();
      var q = document.getElementById('planSearch').value.trim();
      state.planQuery = q;
      if (!q) return;
      apiGet('lookupPlan', { query: q }).then(function(res){
        state.foundClients = (res && res.clients) || [];
        render();
      });
    }

    function setOrderQty(qty) {
      var n = Math.max(1, Math.min(30, parseInt(qty, 10) || 1));
      while (state.orderBowls.length < n) state.orderBowls.push(makeDefaultBowl(state.dailyMenu));
      if (state.orderBowls.length > n) state.orderBowls = state.orderBowls.slice(0, n);
      render();
    }

    function repeatPrevBowl(idx) {
      if (idx <= 0) return;
      var src = state.orderBowls[idx - 1];
      state.orderBowls[idx] = {
        base: src.base,
        protein: src.protein,
        manualExtra: src.manualExtra,
        extraProtein: src.extraProtein,
        sides: src.sides.slice(),
        salads: src.salads.slice(),
        soup: src.soup,
        juice: src.juice
      };
      render();
    }

    function toggleBowlSide(idx, val) {
      var maxSides = state.orderMode === 'plan_tiquetera' ? 3 : 2;
      var arr = state.orderBowls[idx].sides;
      var i = arr.indexOf(val);
      if (i !== -1) arr.splice(i, 1);
      else {
        if (arr.length >= maxSides) arr.shift();
        arr.push(val);
      }
      render();
    }

    function toggleBowlSalad(idx, val) {
      var arr = state.orderBowls[idx].salads;
      var i = arr.indexOf(val);
      if (i !== -1) arr.splice(i, 1); else arr.push(val);
      render();
    }

    function bowlUnitPrice(b) {
      if (state.orderMode === 'plan_tiquetera') return b.manualExtra ? CONFIG.EXTRA_PROTEIN_PRICE : 0;
      return b.manualExtra ? (CONFIG.BOWL_PRICE + CONFIG.EXTRA_PROTEIN_PRICE) : CONFIG.BOWL_PRICE;
    }

    function renderOrderView() {
      var m = state.dailyMenu;
      var isPlan = state.orderMode === 'plan_tiquetera';
      var maxSides = isPlan ? 3 : 2;
      var savedAddrs = [];
      state.clients.forEach(function(c){ if (c.address) savedAddrs.push(c.address); });
      state.orders.forEach(function(o){ if (o.deliveryAddress && savedAddrs.indexOf(o.deliveryAddress) === -1) savedAddrs.push(o.deliveryAddress); });

      var totalCOP = state.orderBowls.reduce(function(sum, b){ return sum + bowlUnitPrice(b); }, 0);

      var h = '<div class="max-w-2xl mx-auto space-y-6"><h1 class="font-display text-3xl font-bold">Pedir Domicilio</h1>';
      h += '<div class="grid grid-cols-2 gap-2 p-1 bg-[#F2EAE0] rounded-xl">'
        + '<button type="button" onclick="state.orderMode=\\'plan_tiquetera\\';render();" class="py-2.5 rounded-lg text-xs font-semibold ' + (isPlan ? 'bg-[#64101B] text-white' : 'text-[#181513]') + '">Con Plan (Sin costo)</button>'
        + '<button type="button" onclick="state.orderMode=\\'solicitud_domicilio\\';render();" class="py-2.5 rounded-lg text-xs font-semibold ' + (!isPlan ? 'bg-[#181513] text-white' : 'text-[#181513]') + '">Sin Plan ($19.900 + envío)</button>'
        + '</div>';

      h += '<form onsubmit="submitOrder(event)" class="space-y-5">';

      h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4">'
        + '<div class="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F2EAE0]">'
        + '<div><h2 class="font-bold text-base text-[#181513]">Armar Combinación de Almuerzo de Hoy</h2><p class="text-xs text-[#66584E]">Elige la cantidad y arma cada desglose.</p></div>'
        + '<div class="flex items-center gap-2"><span class="text-xs font-semibold">Cantidad:</span>'
        + '<button type="button" onclick="setOrderQty(' + (state.orderBowls.length - 1) + ')" class="px-2.5 py-1 rounded border border-[#D8C9B8] text-xs font-bold">-</button>'
        + '<input type="number" min="1" max="30" value="' + state.orderBowls.length + '" onchange="setOrderQty(this.value)" class="w-12 text-center py-1 rounded border border-[#D8C9B8] text-xs font-bold tabular" />'
        + '<button type="button" onclick="setOrderQty(' + (state.orderBowls.length + 1) + ')" class="px-2.5 py-1 rounded border border-[#D8C9B8] text-xs font-bold">+</button>'
        + '</div></div>';

      state.orderBowls.forEach(function(b, idx) {
        var unit = bowlUnitPrice(b);
        h += '<div class="rounded-xl border border-[#E2D5C5] bg-[#FAF7F2]/60 p-4 space-y-3">'
          + '<div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFE6DA]">'
          + '<div class="flex items-center gap-2"><span class="px-2 py-0.5 rounded bg-[#181513] text-white text-xs font-bold tabular">Pedido #' + (idx + 1) + '</span>'
          + (idx > 0 ? '<button type="button" onclick="repeatPrevBowl(' + idx + ')" class="px-2.5 py-1 rounded bg-[#FFF3EA] border border-[#F3C8A8] text-[#9A3E08] text-xs font-semibold">Repetir pedido anterior</button>' : '')
          + '</div><span class="tabular text-xs font-bold text-[#64101B]">' + (isPlan ? (unit > 0 ? 'Plan + ' + money(unit) : '1 almuerzo del plan') : money(unit)) + '</span></div>';

        h += '<div><div class="text-[11px] font-bold uppercase mb-1">Base (1)</div><div class="flex flex-wrap gap-1.5">'
          + (m.bases || []).map(function(it){
            var on = b.base === it;
            return '<button type="button" onclick="state.orderBowls[' + idx + '].base=\\'' + esc(it) + '\\';render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#181513] text-white border-[#181513]' : 'bg-white border-[#D8C9B8]') + '">' + esc(it) + '</button>';
          }).join('') + '</div></div>';

        h += '<div class="space-y-2"><div class="text-[11px] font-bold uppercase text-[#64101B]">Proteína (1)</div><div class="flex flex-wrap gap-1.5">'
          + (m.proteins || []).map(function(it){
            var on = b.protein === it;
            return '<button type="button" onclick="state.orderBowls[' + idx + '].protein=\\'' + esc(it) + '\\';render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white border-[#E6B8BE]') + '">' + esc(it) + '</button>';
          }).join('') + '</div>'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].manualExtra=!state.orderBowls[' + idx + '].manualExtra;render();" class="px-2.5 py-1 rounded-lg border text-xs font-semibold ' + (b.manualExtra ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white text-[#64101B] border-[#E6B8BE]') + '">' + (b.manualExtra ? '✓ Proteína extra manual (+$6.000)' : '+ Añadir proteína extra manual (+$6.000)') + '</button>'
          + (b.manualExtra ? '<div class="flex flex-wrap gap-1.5 pt-1">' + (m.proteins || []).map(function(it){
            var on = b.extraProtein === it;
            return '<button type="button" onclick="state.orderBowls[' + idx + '].extraProtein=\\'' + esc(it) + '\\';render();" class="px-2 py-1 rounded border text-xs ' + (on ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white border-[#E6B8BE]') + '">' + esc(it) + '</button>';
          }).join('') + '</div>' : '')
          + '</div>';

        h += '<div><div class="text-[11px] font-bold uppercase text-[#EB6B1D] mb-1">Acompañamientos (' + b.sides.length + '/' + maxSides + ')</div><div class="flex flex-wrap gap-1.5">'
          + (m.sides || []).map(function(it){
            var on = b.sides.indexOf(it) !== -1;
            return '<button type="button" onclick="toggleBowlSide(' + idx + ',\\'' + esc(it) + '\\')" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#EB6B1D] text-white border-[#EB6B1D]' : 'bg-white border-[#F3C8A8]') + '">' + esc(it) + '</button>';
          }).join('') + '</div></div>';

        h += '<div><div class="text-[11px] font-bold uppercase mb-1">Arma tu ensalada con toppings</div><div class="flex flex-wrap gap-1.5">'
          + (m.salads || []).map(function(it){
            var on = b.salads.indexOf(it) !== -1;
            return '<button type="button" onclick="toggleBowlSalad(' + idx + ',\\'' + esc(it) + '\\')" class="px-2.5 py-1 rounded-lg border text-xs ' + (on ? 'bg-[#181513] text-white border-[#181513]' : 'bg-white border-[#D8C9B8]') + '">' + esc(it) + '</button>';
          }).join('') + '</div></div>';

        h += '<div class="pt-2 border-t border-[#EFE6DA] flex flex-wrap items-center justify-between gap-2">'
          + '<div class="flex flex-wrap gap-1.5">'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].soup=!state.orderBowls[' + idx + '].soup;render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (b.soup ? 'bg-[#EB6B1D] text-white border-[#EB6B1D]' : 'bg-white border-[#D8C9B8]') + '">🥣 ' + (b.soup ? esc((m.soupOrCream && m.soupOrCream[0]) || 'Sopa del día') : 'Sin sopa') + '</button>'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].juice=!state.orderBowls[' + idx + '].juice;render();" class="px-2.5 py-1 rounded-lg border text-xs ' + (b.juice ? 'bg-[#64101B] text-white border-[#64101B]' : 'bg-white border-[#D8C9B8]') + '">🥤 ' + (b.juice ? esc((m.juices && m.juices[0]) || 'Jugo del día') : 'Sin jugo') + '</button>'
          + '</div>'
          + '<button type="button" onclick="state.orderBowls[' + idx + '].soup=false;state.orderBowls[' + idx + '].juice=false;render();" class="text-xs font-semibold text-[#64101B] underline">Solo el almuerzo</button>'
          + '</div></div>';
      });
      h += '</div>';

      h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">'
        + '<div class="grid md:grid-cols-2 gap-3">'
        + '<input required value="' + esc(state.orderForm.name) + '" oninput="state.orderForm.name=this.value" placeholder="Nombre completo" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '<input required value="' + esc(state.orderForm.phone) + '" oninput="state.orderForm.phone=this.value" placeholder="WhatsApp" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '<input required list="addrSuggestions" value="' + esc(state.orderForm.addr) + '" oninput="state.orderForm.addr=this.value" placeholder="🔍 Dirección de entrega" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '<datalist id="addrSuggestions">' + savedAddrs.map(function(a){ return '<option value="' + esc(a) + '"></option>'; }).join('') + '</datalist>'
        + '<input value="' + esc(state.orderForm.time) + '" oninput="state.orderForm.time=this.value" placeholder="Hora entrega" class="px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
        + '</div>'
        + (isPlan
          ? '<input required value="' + esc(state.orderForm.planCode) + '" oninput="state.orderForm.planCode=this.value" placeholder="Código único del plan (ej. CAT-1235-TRE)" class="w-full px-3 py-2.5 rounded-lg border border-[#D99DA6] bg-[#FAF7F2] text-sm tabular" />'
          : '<div class="space-y-2"><div class="p-3 rounded-lg bg-[#FFF3EA] border border-[#F3C8A8] text-xs text-[#7C3409]"><strong>$19.900 + envío variable:</strong> al enviar tu solicitud, Catatumbo calcula el domicilio y te responde por WhatsApp.</div>'
            + ((state.showBbvaToClient || state.showNequiToClient) ? '<div class="p-3 rounded-lg bg-[#FAF7F2] border border-[#D8C9B8] space-y-2 text-xs"><div class="font-bold">Métodos de pago habilitados por Catatumbo:</div><div class="grid sm:grid-cols-2 gap-2">'
              + (state.showBbvaToClient ? '<div class="flex justify-between items-center p-2 bg-white rounded border border-[#E2D5C5]"><div><span class="text-[10px] font-bold text-[#64101B] block">LLAVE BBVA</span><strong class="tabular">' + esc(state.bbvaKey) + '</strong></div><button type="button" onclick="copyText(\\'' + esc(state.bbvaKey) + '\\',\\'Llave BBVA\\')" class="px-2 py-1 rounded bg-[#181513] text-white text-[11px]">Copiar</button></div>' : '')
              + (state.showNequiToClient ? '<div class="flex justify-between items-center p-2 bg-white rounded border border-[#E2D5C5]"><div><span class="text-[10px] font-bold text-[#EB6B1D] block">NEQUI</span><strong class="tabular">' + esc(state.nequiNumber) + '</strong></div><button type="button" onclick="copyText(\\'' + esc(state.nequiNumber) + '\\',\\'Nequi\\')" class="px-2 py-1 rounded bg-[#181513] text-white text-[11px]">Copiar</button></div>' : '')
              + '</div></div>' : '')
            + '</div>')
        + '<div class="flex justify-between items-center pt-2 font-bold"><span>Total (' + state.orderBowls.length + ' pedido/s)</span><span class="tabular text-[#64101B]">' + (isPlan ? (totalCOP > 0 ? 'Plan + ' + money(totalCOP) : 'Sin costo (Plan)') : money(totalCOP) + ' + envío') + '</span></div>'
        + '<button class="w-full py-3 rounded-lg bg-[#EB6B1D] text-white font-semibold text-sm">Enviar Pedido</button>'
        + '</div></form></div>';
      return h;
    }

    function submitOrder(e) {
      e.preventDefault();
      var pay = state.orderMode;
      var planCode = (state.orderForm.planCode || '').toUpperCase().trim();
      var orderItems = state.orderBowls.map(function(b, idx){
        var prots = b.manualExtra ? (b.protein + ' + ' + b.extraProtein) : b.protein;
        var desc = 'Base: ' + b.base + ' · Proteína: ' + prots + ' · Acompañamientos: ' + b.sides.join(', ') + ' · Ensalada: ' + b.salads.join(', ') + ' · ' + (b.soup ? 'Con sopa' : 'Sin sopa') + ' · ' + (b.juice ? 'Con jugo' : 'Sin jugo');
        return { id: 'bowl-' + Date.now() + '-' + idx, name: 'Almuerzo #' + (idx + 1), quantity: 1, unitPrice: bowlUnitPrice(b), isCoveredByPlan: pay === 'plan_tiquetera', details: desc };
      });
      var totalCOP = orderItems.reduce(function(s, it){ return s + it.unitPrice; }, 0);
      var payload = {
        id: 'ord-' + Date.now(),
        orderCode: 'PED-' + Math.floor(1000 + Math.random() * 8999),
        createdAt: new Date().toISOString(),
        deliveryTime: state.orderForm.time,
        customerName: state.orderForm.name,
        customerPhone: state.orderForm.phone,
        deliveryAddress: state.orderForm.addr,
        deliveryNeighborhood: 'Bogotá',
        items: orderItems,
        totalCOP: totalCOP,
        paymentMethod: pay,
        planCardCode: pay === 'plan_tiquetera' ? planCode : '',
        status: 'pendiente'
      };
      apiPost('createOrder', payload).then(function(){
        if (pay === 'plan_tiquetera' && planCode) {
          apiPost('deductOrderFromPlan', { orderId: payload.id, cardCode: planCode, count: orderItems.length });
        }
        state.notice = 'Pedido ' + payload.orderCode + ' guardado en Pedidos en Cola.';
        state.tab = 'cola';
        render();
      });
    }

    function renderAdminView() {
      if (!state.adminUnlocked) {
        return '<div class="max-w-sm mx-auto bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4">'
          + '<h1 class="font-display text-2xl font-bold">Panel Administrativo</h1>'
          + '<form onsubmit="unlockAdmin(event)" class="space-y-3">'
          + '<input id="pinInput" type="password" placeholder="PIN de administrador" class="w-full px-3 py-2.5 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<button class="w-full py-2.5 rounded-lg bg-[#181513] text-white text-sm font-semibold">Ingresar</button>'
          + '</form></div>';
      }
      var h = '<div class="space-y-6"><div class="flex flex-wrap justify-between items-center gap-4">'
        + '<div><h1 class="font-display text-3xl font-bold">Administración Catatumbo</h1>'
        + '<button onclick="toggleStore()" class="mt-2 px-3 py-1 rounded border text-xs font-semibold">' + (state.storeOpen ? '● Local abierto (clic para cerrar)' : '○ Local cerrado (clic para abrir)') + '</button></div>'
        + '<div class="flex flex-wrap gap-2">'
        + adminTabBtn('menu', 'Menú Rápido')
        + adminTabBtn('carta', 'Menú Visual (HD)')
        + adminTabBtn('clients', 'Clientes y Tiqueteras')
        + adminTabBtn('orders', 'Pedidos')
        + adminTabBtn('expenses', 'Gastos y Facturas')
        + adminTabBtn('payments', 'Métodos de Pago')
        + '</div></div>';

      if (state.adminSubTab === 'carta') {
        h += '<div class="space-y-4">'
          + '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-wrap items-center justify-between gap-3">'
          + '<div><h2 class="font-bold text-lg">Editar Menú Visual en HD</h2><p class="text-xs text-[#66584E]">Sube cada página en HD o pega su enlace. Luego guarda y exporta tu index.html único.</p></div>'
          + '<div class="flex flex-wrap gap-2">'
          + '<button type="button" onclick="saveVisualMenu()" class="px-4 py-2 rounded-lg bg-[#EB6B1D] text-white text-xs font-semibold">Guardar Menú HD</button>'
          + '<button type="button" onclick="exportSelfHtml()" class="px-4 py-2 rounded-lg bg-[#181513] text-white text-xs font-semibold">Descargar index.html (1 archivo GitHub)</button>'
          + '</div></div>'
          + '<label class="flex items-center justify-between p-4 rounded-xl bg-white border border-[#E2D5C5] text-sm cursor-pointer">'
          + '<span><strong>Mostrar únicamente mis imágenes HD subidas</strong> (oculta bloques de texto sin foto)</span>'
          + '<input type="checkbox" ' + (state.hideDefaultMenuCards ? 'checked' : '') + ' onchange="state.hideDefaultMenuCards=this.checked;render();" /></label>'
          + '<div class="grid md:grid-cols-2 gap-4">';
        state.visualMenuSlots.forEach(function(sl, i){
          h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-3">'
            + '<div class="flex items-center justify-between gap-2">'
            + '<input value="' + esc(sl.title) + '" oninput="state.visualMenuSlots[' + i + '].title=this.value" class="flex-1 px-2.5 py-1.5 rounded border border-[#D8C9B8] text-xs font-bold" />'
            + '<label class="text-xs flex items-center gap-1"><input type="checkbox" ' + (sl.enabled !== false ? 'checked' : '') + ' onchange="state.visualMenuSlots[' + i + '].enabled=this.checked;render();" />Visible</label>'
            + '</div>'
            + (sl.imageUrl ? '<img src="' + esc(sl.imageUrl) + '" class="w-full max-h-48 object-contain rounded-lg border border-[#E2D5C5] bg-[#FAF7F2]" />' : '<div class="py-6 text-center text-xs text-[#8C7B6E] border border-dashed border-[#D8C9B8] rounded-lg">Espacio #' + (i + 1) + ' (tarjeta base activa)</div>')
            + '<div class="flex flex-wrap gap-2 items-center">'
            + '<label class="px-3 py-1.5 rounded-lg bg-[#64101B] text-white text-xs font-semibold cursor-pointer">Subir imagen HD<input type="file" accept="image/*" class="hidden" onchange="uploadSlotImg(' + i + ',this.files[0]);this.value=\\'\\';" /></label>'
            + (sl.imageUrl ? '<button type="button" onclick="state.visualMenuSlots[' + i + '].imageUrl=\\'\\';render();" class="px-2.5 py-1.5 rounded border border-[#D8C9B8] text-xs text-[#64101B]">Quitar</button>' : '')
            + '</div>'
            + '<input type="url" value="' + (sl.imageUrl && sl.imageUrl.indexOf('data:') === 0 ? '' : esc(sl.imageUrl)) + '" oninput="state.visualMenuSlots[' + i + '].imageUrl=this.value" placeholder="O pega URL de imagen HD" class="w-full px-2.5 py-1.5 rounded border border-[#D8C9B8] text-xs tabular" />'
            + '</div>';
        });
        h += '</div><button type="button" onclick="addVisualSlot()" class="px-4 py-2 rounded-lg border border-[#D8C9B8] bg-white text-xs font-semibold">+ Agregar otro espacio HD</button></div>';
      } else if (state.adminSubTab === 'menu') {
        h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-5">';
        [['bases','bases','🍚 Bases'],['proteins','proteins','🍗 Proteínas'],['sides','sides','🥘 Acompañamientos'],['salads','salads','🥗 Toppings'],['soupOrCream','soups','🥣 Sopa'],['juices','juices','🥤 Jugo']].forEach(function(pair){
          var selected = state.dailyMenu[pair[0]] || [];
          var opts = state.presets[pair[1]] || [];
          h += '<div class="space-y-2"><div class="text-xs font-bold uppercase text-[#5A4D44]">' + pair[2] + '</div><div class="flex flex-wrap gap-2">';
          opts.forEach(function(opt){
            var on = selected.indexOf(opt.label) !== -1;
            var st = CAPSULE_STYLES[opt.colorKey] || CAPSULE_STYLES.naranja;
            h += '<button onclick="toggleCap(\\'' + pair[0] + '\\',\\'' + esc(opt.label) + '\\')" style="background:' + (on ? st.active : st.idleBg) + ';color:' + (on ? st.activeText : st.idleText) + ';border-color:' + st.border + ';" class="px-3 py-1.5 rounded-lg border text-xs font-medium">' + (on ? '✓ ' : '') + esc(opt.label) + '</button>';
          });
          h += '</div></div>';
        });
        h += '<button onclick="publishMenu()" class="px-5 py-3 rounded-lg bg-[#EB6B1D] text-white font-semibold text-sm">Publicar Menú de Hoy</button></div>';
      } else if (state.adminSubTab === 'clients') {
        h += '<div class="grid lg:grid-cols-3 gap-6">'
          + '<form onsubmit="addClient(event)" class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">'
          + '<h2 class="font-bold text-base">Registrar Nuevo Plan</h2>'
          + '<input required id="cliName" placeholder="Nombre del cliente" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input required id="cliPhone" placeholder="Número celular" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input id="cliAddr" placeholder="Dirección frecuente" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input id="cliCode" placeholder="Código único (opcional)" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<button class="w-full py-2.5 rounded-lg bg-[#64101B] text-white text-sm font-semibold">Crear Tiquetera</button></form>'
          + '<div class="lg:col-span-2 bg-white border border-[#E2D5C5] rounded-xl p-5 overflow-x-auto">'
          + '<table class="w-full text-sm"><thead><tr class="text-left border-b border-[#E2D5C5]"><th class="py-2">Código</th><th>Cliente</th><th>Saldo</th><th class="text-right">Acciones</th></tr></thead><tbody>';
        state.clients.forEach(function(c){
          h += '<tr class="border-b border-[#F2EAE0]"><td class="py-2 tabular font-semibold">' + esc(c.cardCode) + '</td><td>' + esc(c.name) + '<div class="text-xs text-[#66584E]">' + esc(c.phone) + (c.address ? ' · ' + esc(c.address) : '') + '</div></td><td class="tabular font-bold">' + c.remainingLunches + ' / ' + c.totalLunches + '</td><td class="text-right space-x-2">'
            + '<button onclick="redeemOne(\\'' + esc(c.cardCode) + '\\')" class="px-2.5 py-1 rounded bg-[#EB6B1D] text-white text-xs">-1</button>'
            + '<button onclick="renewTen(\\'' + esc(c.cardCode) + '\\')" class="px-2.5 py-1 rounded bg-[#181513] text-white text-xs">Renovar</button></td></tr>';
        });
        h += '</tbody></table></div></div>';
      } else if (state.adminSubTab === 'orders') {
        h += '<div class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">';
        state.orders.forEach(function(o){
          h += '<div class="border-b border-[#F2EAE0] pb-3 flex flex-wrap justify-between gap-2 text-sm"><div><strong class="tabular">' + esc(o.orderCode) + '</strong> · ' + esc(o.customerName) + ' (' + esc(o.deliveryAddress) + ')</div>'
            + '<button onclick="apiPost(\\'updateOrderStatus\\',{orderId:\\'' + esc(o.id) + '\\',status:\\'entregado\\'})" class="px-2.5 py-1 rounded bg-[#2D6A4F] text-white text-xs">Entregado</button></div>';
        });
        h += '</div>';
      } else if (state.adminSubTab === 'expenses') {
        var todayD = new Date().toISOString().slice(0, 10);
        h += '<div class="grid lg:grid-cols-3 gap-6">'
          + '<form onsubmit="addExpense(event)" class="bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3">'
          + '<h2 class="font-bold text-base">Registrar Gasto o Factura</h2>'
          + '<select id="expCat" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm"><option value="gasto_diario">Gasto diario</option><option value="inventario">Reponer inventario</option><option value="salario">Salario</option><option value="factura">Factura a pagar</option></select>'
          + '<input required id="expDate" type="date" value="' + todayD + '" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input required id="expDesc" placeholder="Descripción" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input required id="expAmt" type="number" min="100" placeholder="Monto COP" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<input id="expDue" type="date" title="Fecha límite del mes" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm" />'
          + '<select id="expSt" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm"><option value="pagado">Pagado</option><option value="pendiente">Pendiente por pagar</option></select>'
          + '<button class="w-full py-2.5 rounded-lg bg-[#64101B] text-white text-sm font-semibold">Guardar Movimiento</button></form>'
          + '<div class="lg:col-span-2 bg-white border border-[#E2D5C5] rounded-xl p-5 overflow-x-auto"><table class="w-full text-sm"><thead><tr class="text-left border-b border-[#E2D5C5]"><th class="py-2">Fecha</th><th>Detalle</th><th class="text-right">Monto</th><th class="text-right">Estado</th></tr></thead><tbody>';
        state.expenses.forEach(function(ex){
          h += '<tr class="border-b border-[#F2EAE0]"><td class="py-2 tabular text-xs">' + esc(ex.dateISO) + '</td><td><strong>' + esc(ex.description) + '</strong><div class="text-xs text-[#66584E]">' + esc(ex.category) + (ex.dueDate ? ' · Límite: ' + esc(ex.dueDate) : '') + '</div></td><td class="text-right tabular font-bold">' + money(ex.amountCOP) + '</td><td class="text-right space-x-1"><button onclick="apiPost(\\'toggleExpenseStatus\\',{expenseId:\\'' + esc(ex.id) + '\\'})" class="px-2 py-1 rounded border text-xs">' + esc(ex.status) + '</button><button onclick="apiPost(\\'deleteExpense\\',{expenseId:\\'' + esc(ex.id) + '\\'})" class="px-2 py-1 rounded text-xs text-[#64101B]">×</button></td></tr>';
        });
        h += '</tbody></table></div></div>';
      } else {
        h += '<form onsubmit="savePayCfg(event)" class="max-w-xl bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4">'
          + '<h2 class="font-bold text-lg">Métodos de Pago de Catatumbo</h2>'
          + '<label class="flex items-center justify-between p-3 rounded-lg border border-[#D8C9B8]"><span class="text-sm font-semibold">Mostrar Llave BBVA al cliente</span><input type="checkbox" id="cfgShowBbva" ' + (state.showBbvaToClient ? 'checked' : '') + ' /></label>'
          + '<input id="cfgBbva" value="' + esc(state.bbvaKey) + '" placeholder="@bbva3147643790" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm tabular" />'
          + '<label class="flex items-center justify-between p-3 rounded-lg border border-[#D8C9B8]"><span class="text-sm font-semibold">Mostrar Nequi al cliente</span><input type="checkbox" id="cfgShowNequi" ' + (state.showNequiToClient ? 'checked' : '') + ' /></label>'
          + '<input id="cfgNequi" value="' + esc(state.nequiNumber) + '" placeholder="314 764 3790" class="w-full px-3 py-2 rounded-lg border border-[#D8C9B8] text-sm tabular" />'
          + '<button class="px-5 py-2.5 rounded-lg bg-[#EB6B1D] text-white text-sm font-semibold">Guardar y Mostrar al Cliente</button>'
          + '</form>';
      }
      h += '</div>';
      return h;
    }

    function adminTabBtn(id, label) {
      var active = state.adminSubTab === id;
      return '<button onclick="state.adminSubTab=\\'' + id + '\\';render();" class="px-3 py-1.5 rounded-lg text-xs font-semibold ' + (active ? 'bg-[#181513] text-white' : 'bg-white border border-[#E2D5C5]') + '">' + label + '</button>';
    }

    function unlockAdmin(e) {
      e.preventDefault();
      if (document.getElementById('pinInput').value === CONFIG.DEFAULT_PIN) {
        state.adminUnlocked = true;
        syncAll();
      } else {
        state.notice = 'PIN incorrecto.';
      }
      render();
    }

    function toggleStore() {
      state.storeOpen = !state.storeOpen;
      apiPost('updateConfig', { storeOpen: state.storeOpen });
      render();
    }

    function toggleCap(menuKey, label) {
      var arr = state.dailyMenu[menuKey] || [];
      var idx = arr.indexOf(label);
      if (idx === -1) arr.push(label); else arr.splice(idx, 1);
      state.dailyMenu[menuKey] = arr;
      render();
    }

    function publishMenu() {
      state.dailyMenu.dateISO = new Date().toISOString().slice(0, 10);
      apiPost('saveDailyMenu', { dailyMenu: state.dailyMenu, presets: state.presets }).then(function(){
        state.notice = 'Menú del día publicado.';
        state.tab = 'menu';
        render();
      });
    }

    function addClient(e) {
      e.preventDefault();
      apiPost('registerClient', {
        name: document.getElementById('cliName').value,
        phone: document.getElementById('cliPhone').value,
        address: document.getElementById('cliAddr').value,
        cardCode: document.getElementById('cliCode').value
      });
    }

    function addExpense(e) {
      e.preventDefault();
      apiPost('saveExpense', {
        id: 'exp-' + Date.now(),
        dateISO: document.getElementById('expDate').value,
        category: document.getElementById('expCat').value,
        description: document.getElementById('expDesc').value,
        amountCOP: Number(document.getElementById('expAmt').value || 0),
        dueDate: document.getElementById('expDue').value,
        status: document.getElementById('expSt').value
      });
    }

    function savePayCfg(e) {
      e.preventDefault();
      apiPost('updateConfig', {
        bbvaKey: document.getElementById('cfgBbva').value,
        nequiNumber: document.getElementById('cfgNequi').value,
        showBbvaToClient: document.getElementById('cfgShowBbva').checked,
        showNequiToClient: document.getElementById('cfgShowNequi').checked
      }).then(function(){ state.notice = 'Métodos de pago actualizados.'; render(); });
    }

    function redeemOne(code) { apiPost('redeemLunch', { cardCode: code, count: 1, note: 'Bowl tradicional' }); }
    function renewTen(code) { apiPost('renewPlan', { cardCode: code, addCount: 10 }); }

    function addVisualSlot() {
      state.visualMenuSlots.push({ id: 'slot-extra-' + Date.now(), title: 'Página ' + (state.visualMenuSlots.length + 1) + ' · Hoja HD', imageUrl: '', enabled: true });
      render();
    }

    function uploadSlotImg(idx, file) {
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function() {
        var dataUrl = String(reader.result || '');
        var img = new Image();
        img.onload = function() {
          var maxW = 1440;
          var scale = img.width > maxW ? maxW / img.width : 1;
          var w = Math.round(img.width * scale);
          var h = Math.round(img.height * scale);
          var cv = document.createElement('canvas');
          cv.width = w; cv.height = h;
          cv.getContext('2d').drawImage(img, 0, 0, w, h);
          var webp = cv.toDataURL('image/webp', 0.88);
          state.visualMenuSlots[idx].imageUrl = (webp.indexOf('data:image/webp') === 0 && webp.length < dataUrl.length) ? webp : cv.toDataURL('image/jpeg', 0.88);
          state.visualMenuSlots[idx].enabled = true;
          render();
        };
        img.src = dataUrl;
      };
      reader.readAsDataURL(file);
    }

    function saveVisualMenu() {
      try { localStorage.setItem('cat_visual_slots', JSON.stringify(state.visualMenuSlots)); } catch(e) {}
      localStorage.setItem('cat_visual_hide', String(state.hideDefaultMenuCards));
      if (CONFIG.APPS_SCRIPT_URL) {
        apiPost('updateConfig', { visualMenuSlots: state.visualMenuSlots, hideDefaultMenuCards: state.hideDefaultMenuCards });
      }
      state.notice = 'Menú Visual HD guardado. Ya puedes ver la pestaña Menú o descargar tu index.html actualizado.';
      render();
    }

    function exportSelfHtml() {
      var clone = document.documentElement.cloneNode(true);
      var appEl = clone.querySelector('#app');
      if (appEl) appEl.innerHTML = '';
      var seedEl = clone.querySelector('#cat-seed');
      if (seedEl) {
        seedEl.textContent = JSON.stringify({
          visualMenuSlots: state.visualMenuSlots,
          hideDefaultMenuCards: state.hideDefaultMenuCards
        }).replace(/</g, '\\\\u003c');
      }
      var htmlOut = '<!doctype html>\\n' + clone.outerHTML;
      var blob = new Blob([htmlOut], { type: 'text/html;charset=utf-8' });
      var href = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = href; a.download = 'index.html'; a.click();
      URL.revokeObjectURL(href);
    }

    syncAll();
    render();
  <\/script>
</body>
</html>`}var Ne=`catatumbo_portal_state_v1`,Pe=`https://script.google.com/macros/s/AKfycbxl7TvQA29Wm8WGLHtaiKHKPVoCu6SFGOKRtY09BkYTPiNZ7LAq2zSFMlr-kVDvNIP8/exec`,Fe=`https://script.google.com/macros/s/AKfycbwCPZ_sdTkW6wQ5UWW5t7Wmpe8C7OVSlORzRdFE8rkbkrUF96182s9C3Eg_BgRIJcvY/exec`;function Ie(){try{let e=localStorage.getItem(Ne);if(e){let t=JSON.parse(e),n=t.settings?.appsScriptUrl?.trim()||``,r=!n||n===Pe?Fe:n;return{clients:t.clients??ke,transactions:t.transactions??Ae,dailyMenu:t.dailyMenu??Oe,presets:t.presets??k,orders:t.orders??je,expenses:Array.isArray(t.expenses)?t.expenses:[],settings:{appsScriptUrl:r,adminPin:t.settings?.adminPin??`1990`,storeOpen:t.settings?.storeOpen??!0,bbvaKey:t.settings?.bbvaKey??D.bbvaHandle,nequiNumber:t.settings?.nequiNumber??D.nequiNumber,showBbvaToClient:t.settings?.showBbvaToClient??!0,showNequiToClient:t.settings?.showNequiToClient??!0,visualMenuSlots:Array.isArray(t.settings?.visualMenuSlots)&&t.settings.visualMenuSlots.length>0?t.settings.visualMenuSlots:De,hideDefaultMenuCards:t.settings?.hideDefaultMenuCards??!1,lastSyncAt:t.settings?.lastSyncAt}}}}catch{}return{clients:ke,transactions:Ae,dailyMenu:Oe,presets:k,orders:je,expenses:[],settings:{appsScriptUrl:Fe,adminPin:`1990`,storeOpen:!0,bbvaKey:D.bbvaHandle,nequiNumber:D.nequiNumber,showBbvaToClient:!0,showNequiToClient:!0,visualMenuSlots:De,hideDefaultMenuCards:!1}}}function Le(e){try{localStorage.setItem(Ne,JSON.stringify(e))}catch{}}function Re(e){return e.toLowerCase().normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).trim()}function ze(e){return e.replace(/\D/g,``)}function Be(e,t){let n=Re(t),r=ze(t);return n?e.filter(e=>{let t=Re(e.cardCode).includes(n),i=Re(e.name).includes(n),a=ze(e.phone),o=r.length>=3&&a.includes(r);return t||i||o}):[]}var Ve=`ABCDEFGHIJKLMNOPQRSTUVWXYZ`;function He(e){let t=new Uint8Array(e);if(typeof crypto<`u`&&crypto.getRandomValues)crypto.getRandomValues(t);else for(let n=0;n<e;n++)t[n]=Math.floor(Math.random()*256);let n=``;for(let r=0;r<e;r++)n+=Ve[t[r]%26];return n}function Ue(){let e=new Uint32Array(1),t;return typeof crypto<`u`&&crypto.getRandomValues?(crypto.getRandomValues(e),t=e[0]%1e4):t=Math.floor(Math.random()*1e4),String(t).padStart(4,`0`)}function We(e){let t=new Set(e.map(e=>e.cardCode.toUpperCase()));for(let e=0;e<80;e++){let e=`CAT-${Ue()}-${He(3)}`;if(!t.has(e))return e}return`CAT-${Ue()}-${He(3)}`}function Ge(e){try{return new Intl.DateTimeFormat(`en-CA`,{timeZone:`America/Bogota`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(new Date(e))}catch{return String(e||``).slice(0,10)}}function Ke(e){return Ge(e)===A()}function qe(){return`PED-${Math.floor(1e3+Math.random()*8999)}`}function Je(){let e=new Date,t=new Intl.DateTimeFormat(`es-CO`,{timeZone:`America/Bogota`,weekday:`long`}),n=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/Bogota`,hour:`numeric`,hour12:!1}),r=new Intl.DateTimeFormat(`en-US`,{timeZone:`America/Bogota`,minute:`numeric`}),i=new Intl.DateTimeFormat(`es-CO`,{timeZone:`America/Bogota`,hour:`2-digit`,minute:`2-digit`,hour12:!0}),a=t.format(e),o=Number(n.format(e)),s=Number(r.format(e)),c=o*60+s,l=!(a.toLowerCase().includes(`sábado`)||a.toLowerCase().includes(`domingo`)||a.toLowerCase().includes(`sabado`)),u=l&&c>=480&&c<660,d=!l||c>=660,f=l&&c>=600,p=l&&c>=690&&c<=900,m=`Abierto desde las 8:00 a.m. · Almuerzos 11:30 a.m. – 3:00 p.m.`;return l?u&&c<600?m=`Desayunos al momento (8:00–11:00 a.m.) · Preparando almuerzos`:u&&c>=600?m=`Desayunos hasta 11:00 a.m. · Menú de almuerzo listo para reservar`:p?m=`En servicio de almuerzos (11:30 a.m. – 3:00 p.m.)`:c>=660&&c<690&&(m=`Desayunos cerrados (11:00 a.m.) · Almuerzos listos a las 11:30 a.m.`):m=`Menú hábil · Próximo servicio lunes desde 8:00 a.m.`,{isBusinessDay:l,isBreakfastWindow:u,isPastBreakfast:d,isLunchWindow:p,isMenuReady:f,dayLabel:`${a.charAt(0).toUpperCase()}${a.slice(1)} · ${A()}`,bogotaTimeLabel:i.format(e),statusLabel:m}}function Ye(e){let t=e.trim();if(t.startsWith(`<`))return{ok:!1,error:`Apps Script pidió inicio de sesión en lugar de responder JSON. Verifica en Apps Script que implementaste codigo.gs como Aplicación web con "Quién tiene acceso: Cualquier persona".`};try{return{ok:!0,data:JSON.parse(t)}}catch{return{ok:!1,error:`Respuesta inválida de Apps Script.`}}}async function Xe(e,t,n={}){let r=e.trim();if(!r)return{ok:!1,error:`No hay URL de Apps Script configurada.`};try{let e=new URLSearchParams({action:t,...n}),i=r.includes(`?`)?`&`:`?`,a=await fetch(`${r}${i}${e.toString()}`,{method:`GET`,redirect:`follow`});return a.ok?Ye(await a.text()):{ok:!1,error:`HTTP ${a.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:`Error de red conectando con Google Sheets`}}}async function M(e,t,n){let r=e.trim();if(!r)return{ok:!1,error:`Modo local (sin URL de Google Apps Script)`};try{let e=await fetch(r,{method:`POST`,redirect:`follow`,headers:{"Content-Type":`text/plain;charset=utf-8`},body:JSON.stringify({action:t,payload:n})});return e.ok?Ye(await e.text()):{ok:!1,error:`HTTP ${e.status}`}}catch(e){return{ok:!1,error:e instanceof Error?e.message:`Error enviando datos a Apps Script`}}}function Ze(e,t,n,r,i,a){return{id:`tx-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,cardCode:e.cardCode,clientName:e.name,type:t,delta:n,balanceAfter:r,note:i,timestamp:new Date().toISOString(),orderId:a}}function Qe(e,t){let n=t.settings?.storeOpen===void 0?t.settings?.localAbierto===void 0?e.settings.storeOpen:String(t.settings.localAbierto).toLowerCase()!==`false`:!!t.settings.storeOpen,r=t.settings?.showBbvaToClient===void 0?t.settings?.mostrarBbva===void 0?e.settings.showBbvaToClient:String(t.settings.mostrarBbva).toLowerCase()!==`false`:String(t.settings.showBbvaToClient).toLowerCase()!==`false`,i=t.settings?.showNequiToClient===void 0?t.settings?.mostrarNequi===void 0?e.settings.showNequiToClient:String(t.settings.mostrarNequi).toLowerCase()!==`false`:String(t.settings.showNequiToClient).toLowerCase()!==`false`,a=Array.isArray(t.settings?.visualMenuSlots)&&t.settings.visualMenuSlots.length>0?t.settings.visualMenuSlots:e.settings.visualMenuSlots,o=t.settings?.hideDefaultMenuCards===void 0?e.settings.hideDefaultMenuCards:String(t.settings.hideDefaultMenuCards).toLowerCase()===`true`;return{clients:Array.isArray(t.clients)?t.clients:e.clients,transactions:Array.isArray(t.transactions)?t.transactions:e.transactions,dailyMenu:t.dailyMenu?.bases?t.dailyMenu:e.dailyMenu,presets:t.presets?.proteins?t.presets:e.presets,orders:Array.isArray(t.orders)?t.orders:e.orders,expenses:Array.isArray(t.expenses)?t.expenses:e.expenses,settings:{appsScriptUrl:e.settings.appsScriptUrl,adminPin:typeof t.settings?.adminPin==`string`&&t.settings.adminPin?t.settings.adminPin:e.settings.adminPin,storeOpen:n,bbvaKey:typeof t.settings?.bbvaKey==`string`&&t.settings.bbvaKey?t.settings.bbvaKey:e.settings.bbvaKey,nequiNumber:typeof t.settings?.nequiNumber==`string`&&t.settings.nequiNumber?t.settings.nequiNumber:e.settings.nequiNumber,showBbvaToClient:r,showNequiToClient:i,visualMenuSlots:a,hideDefaultMenuCards:o,lastSyncAt:new Date().toISOString()}}}async function $e(e){return new Promise((t,n)=>{let r=new FileReader;r.onerror=()=>n(Error(`No se pudo leer la imagen.`)),r.onload=()=>{let e=String(r.result||``),n=new Image;n.onerror=()=>t(e),n.onload=()=>{let r=1440,i=n.width>r?r/n.width:1,a=Math.round(n.width*i),o=Math.round(n.height*i),s=document.createElement(`canvas`);s.width=a,s.height=o;let c=s.getContext(`2d`);if(!c){t(e);return}c.drawImage(n,0,0,a,o);let l=s.toDataURL(`image/webp`,.88);if(l.startsWith(`data:image/webp`)&&l.length<e.length){t(l);return}let u=s.toDataURL(`image/jpeg`,.88);t(u.length<e.length?u:e)},n.src=e},r.readAsDataURL(e)})}var et={pendiente:`Pendiente`,preparando:`En preparación`,en_camino:`En camino`,entregado:`Entregado`,cancelado:`Cancelado`},tt=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),N=e(((e,t)=>{t.exports=tt()}))(),nt={gasto_diario:`Gasto diario`,inventario:`Reponer inventario`,salario:`Salario`,factura:`Factura a pagar`},rt=[{menuKey:`bases`,presetKey:`bases`,title:`🍚 Bases (escoge 1 · fijo Arroz blanco)`,defaultColor:`blanco`,placeholder:`Ej. Arroz con fideos`},{menuKey:`proteins`,presetKey:`proteins`,title:`🍗 Proteínas (pollo, cerdo y res)`,defaultColor:`vinotinto`,placeholder:`Ej. Sobrebarriga en salsa`},{menuKey:`sides`,presetKey:`sides`,title:`🥘 Acompañamientos (fijo Lentejas + opciones)`,defaultColor:`naranja`,placeholder:`Ej. Papa salada al perejil`},{menuKey:`salads`,presetKey:`salads`,title:`🥗 Arma tu ensalada con toppings`,defaultColor:`negro`,placeholder:`Ej. Maíz tierno con tomate`},{menuKey:`soupOrCream`,presetKey:`soups`,title:`🥣 Sopa o Crema del día (usualmente 1)`,defaultColor:`naranja`,placeholder:`Ej. Crema de maíz tierno`},{menuKey:`juices`,presetKey:`juices`,title:`🥤 Jugo del día (usualmente 1)`,defaultColor:`vinotinto`,placeholder:`Ej. Jugo de guanábana`}],it=Object.keys(O);function at({clients:e,transactions:t,dailyMenu:n,presets:r,orders:i,expenses:a,appsScriptUrl:o,adminPin:s,storeOpen:c,bbvaKey:l,nequiNumber:u,showBbvaToClient:d,showNequiToClient:f,visualMenuSlots:p,hideDefaultMenuCards:m,lastSyncAt:g,onRegisterClient:_,onRedeemLunch:v,onRenewPlan:ee,onToggleBonusProtein:te,onPublishDailyMenu:w,onSaveVisualMenu:se,onUpdateOrderStatus:le,onDeductOrderFromPlan:ue,onAddExpense:fe,onToggleExpenseStatus:ge,onDeleteExpense:ye,onSavePaymentSettings:be,onToggleStoreOpen:Se,onSaveSettings:T,onSyncFromSheets:E,onBackToPortal:Ee}){let[k,Oe]=(0,h.useState)(!1),[ke,Ae]=(0,h.useState)(``),[je,Ne]=(0,h.useState)(``),[Pe,Fe]=(0,h.useState)(`menu`),[Ie,Le]=(0,h.useState)(n),[Re,Ve]=(0,h.useState)(r),[He,Ue]=(0,h.useState)({}),[Ge,Ke]=(0,h.useState)({}),[qe,Je]=(0,h.useState)(``),[Ye,M]=(0,h.useState)(!1),[Ze,Qe]=(0,h.useState)(``),[tt,at]=(0,h.useState)(``),[ot,st]=(0,h.useState)(``),[ct,lt]=(0,h.useState)(``),[ut,dt]=(0,h.useState)(``),[ft,pt]=(0,h.useState)(``),[mt,ht]=(0,h.useState)(`todos`),[P,gt]=(0,h.useState)(null),[_t,vt]=(0,h.useState)(``),yt=A().slice(0,7),[bt,xt]=(0,h.useState)(`gasto_diario`),[St,Ct]=(0,h.useState)(A()),[wt,Tt]=(0,h.useState)(``),[Et,Dt]=(0,h.useState)(``),[Ot,kt]=(0,h.useState)(``),[At,jt]=(0,h.useState)(`pagado`),[Mt,Nt]=(0,h.useState)(``),[Pt,Ft]=(0,h.useState)(`todas`),[It,Lt]=(0,h.useState)(yt),[Rt,zt]=(0,h.useState)(l),[F,Bt]=(0,h.useState)(u),[Vt,Ht]=(0,h.useState)(d),[Ut,Wt]=(0,h.useState)(f),[Gt,Kt]=(0,h.useState)(``),[qt,Jt]=(0,h.useState)(p.length?p:De),[I,Yt]=(0,h.useState)(m),[Xt,Zt]=(0,h.useState)(``),[Qt,$t]=(0,h.useState)(``),[en,tn]=(0,h.useState)(o),[nn,rn]=(0,h.useState)(s),[an,on]=(0,h.useState)(``),[sn,cn]=(0,h.useState)(!1),[ln,un]=(0,h.useState)({});(0,h.useEffect)(()=>{Le(n)},[n]),(0,h.useEffect)(()=>{Ve(r)},[r]),(0,h.useEffect)(()=>{tn(o),rn(s)},[o,s]),(0,h.useEffect)(()=>{zt(l),Bt(u),Ht(d),Wt(f)},[l,u,d,f]),(0,h.useEffect)(()=>{Jt(p.length?p:De),Yt(m)},[p,m]);let dn=e=>{e.preventDefault(),ke.trim()===(s||`1990`)?(Oe(!0),Ne(``)):Ne(`PIN incorrecto. Verifica e intenta nuevamente.`)};if(!k)return(0,N.jsx)(`section`,{className:`max-w-md mx-auto px-4 py-16`,children:(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-2xl p-7 space-y-5`,children:[(0,N.jsx)(`div`,{className:`w-11 h-11 rounded-xl bg-[#181513] text-white flex items-center justify-center`,children:(0,N.jsx)(ce,{className:`w-5 h-5`})}),(0,N.jsxs)(`div`,{className:`space-y-1`,children:[(0,N.jsx)(`h2`,{className:`font-display text-2xl font-bold text-[#1D1815]`,children:`Panel Administrativo Catatumbo`}),(0,N.jsx)(`p`,{className:`text-sm text-[#66584E]`,children:`Ingresa el PIN de administración para actualizar el menú diario a las 10:00 a.m., gestionar tiqueteras de clientes, pedidos de almuerzo y Google Sheets.`})]}),(0,N.jsxs)(`form`,{onSubmit:dn,className:`space-y-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{htmlFor:`admin-pin`,className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`PIN de acceso`}),(0,N.jsx)(`input`,{id:`admin-pin`,type:`password`,value:ke,onChange:e=>Ae(e.target.value),placeholder:`Ingresa el PIN`,className:`w-full px-3.5 py-2.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono-tabular`})]}),je&&(0,N.jsx)(`p`,{className:`text-xs font-medium text-[#64101B]`,children:je}),(0,N.jsx)(`button`,{type:`submit`,className:`w-full py-2.5 rounded-lg bg-[#181513] hover:bg-[#332E2A] text-white text-sm font-semibold transition-colors`,children:`Desbloquear Panel`})]}),(0,N.jsxs)(`p`,{className:`text-xs text-[#8C7B6E] pt-2 border-t border-[#F2EAE0]`,children:[`PIN inicial por defecto: `,(0,N.jsx)(`span`,{className:`font-mono-tabular font-semibold`,children:`1990`}),` `,`(puedes cambiarlo en la pestaña Google Sheets y Deploy).`]})]})});let fn=(e,t)=>{Le(n=>{let r=n[e],i=r.includes(t)?r.filter(e=>e!==t):[...r,t];return{...n,[e]:i}})},pn=(e,t,n)=>{let r=(He[t]??``).trim();if(!r)return;let i=Ge[t]??n;if(!Re[t].some(e=>e.label.toLowerCase()===r.toLowerCase())){let e={id:`${t}-${Date.now()}`,label:r,colorKey:i};Ve(n=>({...n,[t]:[...n[t],e]}))}Le(t=>t[e].includes(r)?t:{...t,[e]:[...t[e],r]}),Ue(e=>({...e,[t]:``}))},mn=(e,t,n)=>{Ve(e=>({...e,[t]:e[t].filter(e=>e.label!==n)})),Le(t=>({...t,[e]:t[e].filter(e=>e!==n)}))},hn=e=>{Le(e===`clasico`?e=>({...e,soupOrCream:[`Crema de espinaca`],bases:[`Arroz blanco 🍚`,`Arroz amarillo`,`Pasta en salsa bechamel`],proteins:[`Pollo desmechado`,`Lomo de cerdo en salsa rose con champiñones`,`Goulash de res`],sides:[`Lentejas`,`Arvejas`,`Madurito`,`Zuchini salteado`,`Puré a la napolitana`,`Habichuela salteada en salsa negra`,`Espinacas con huevo y papitas`],salads:[`Papas con mostaza y perejil`,`Lechuga con huevo`,`Pepino`,`Zanahoria rayada`],juices:[`Jugo de mora`]}):e===`colombiano`?e=>({...e,soupOrCream:[`Ajiaco santafereño`],bases:[`Arroz blanco 🍚`,`Arroz con coco`],proteins:[`Pollo desmechado`,`Chicharrón crocante`,`Carne desmechada`],sides:[`Lentejas`,`Fríjoles de la casa`,`Madurito`,`Aguacate 🥑`],salads:[`Lechuga con huevo`,`Pepino`,`Tomate y maíz tierno`],juices:[`Jugo de lulo`]}):e=>({...e,soupOrCream:[`Sopa de verduras`],bases:[`Arroz blanco 🍚`,`Arroz integral`],proteins:[`Pechuga a la plancha`,`Camarones salteados`,`Goulash de res`],sides:[`Lentejas`,`Zuchini salteado`,`Espinacas con huevo y papitas`,`Aguacate 🥑`],salads:[`Pepino`,`Zanahoria rayada`,`Lechuga con huevo`],juices:[`Limonada natural`]}))},gn=()=>{let e=[`Hola. ☀️`,``,`Elige tu almuerzo con las siguientes opciones 😍 ⚡️🥑🍗🥘`];return Ie.bases.length>0&&e.push(``,`*Escoge una base:*`,``,...Ie.bases.map(e=>`- ${e}`)),Ie.proteins.length>0&&e.push(``,`*Escoge tu proteínas*`,``,...Ie.proteins.map(e=>`- ${e}`)),Ie.sides.length>0&&e.push(``,`*Escoge 2 acompañamientos:*`,``,...Ie.sides.map(e=>`- ${e}`)),Ie.salads.length>0&&e.push(``,`*Arma tu ensalada con toppings*`,``,...Ie.salads.map(e=>`- ${e}`)),(Ie.soupOrCream.length>0||Ie.juices.length>0)&&(e.push(``),Ie.soupOrCream.length>0&&e.push(`🥣 ${Ie.soupOrCream.join(` / `)}`),Ie.juices.length>0&&e.push(`🥤*${Ie.juices.join(` / `)}*`)),e.join(`
`)},_n=async()=>{vt(`menu`);let e={...Ie,dateISO:A(),publishedAt:new Intl.DateTimeFormat(`es-CO`,{timeZone:`America/Bogota`,hour:`2-digit`,minute:`2-digit`,hour12:!0}).format(new Date)};Le(e),await w(e,Re),vt(``),Je(`Menú del día publicado y sincronizado.`),setTimeout(()=>Je(``),3500)},vn=async t=>{t.preventDefault(),Ze.trim()&&tt.trim()&&(vt(`create-client`),await _({name:Ze.trim(),phone:tt.trim(),cardCode:ot.trim().toUpperCase()||We(e),address:ct.trim(),notes:ut.trim()}),Qe(``),at(``),st(``),lt(``),dt(``),vt(``))},yn=(ft.trim()?Be(e,ft):e).filter(e=>mt===`todos`||e.status===mt),bn=A(),xn=i.filter(e=>e.status===`pendiente`).length,Sn=e.filter(e=>e.remainingLunches>0).length,Cn=e.reduce((e,t)=>e+t.remainingLunches,0),wn=a.filter(e=>e.category===`factura`&&e.status===`pendiente`),Tn=wn.reduce((e,t)=>e+t.amountCOP,0),En=a.filter(e=>It===`todos`||(e.dateISO||``).slice(0,7)===It),Dn=En.reduce((e,t)=>e+t.amountCOP,0),On=En.filter(e=>e.category===`inventario`||e.category===`salario`).reduce((e,t)=>e+t.amountCOP,0),kn=En.filter(e=>Pt===`todas`||e.category===Pt),An=async e=>{e.preventDefault();let t=Number(Et);!wt.trim()||!Number.isFinite(t)||t<=0||(vt(`create-expense`),await fe({dateISO:St||bn,category:bt,description:wt.trim(),amountCOP:t,dueDate:bt===`factura`?Ot||bn:Ot||void 0,status:At,notes:Mt.trim()||void 0}),Tt(``),Dt(``),Nt(``),kt(``),vt(``))},jn=async e=>{e.preventDefault(),vt(`save-payments`),await be({bbvaKey:Rt.trim()||D.bbvaHandle,nequiNumber:F.trim()||D.nequiNumber,showBbvaToClient:Vt,showNequiToClient:Ut}),vt(``),Kt(`Métodos de pago guardados. El cliente ya ve los canales marcados.`),setTimeout(()=>Kt(``),3500)},Mn=async(e,t)=>{if(t){$t(e);try{let n=await $e(t);Jt(t=>t.map(t=>t.id===e?{...t,imageUrl:n,enabled:!0}:t))}finally{$t(``)}}},Nn=async()=>{vt(`save-visual-menu`),await se(qt,I),vt(``),Zt(`Menú Visual HD guardado. Ya se muestra en la pestaña Menú y se incluirá en tu index.html único.`),setTimeout(()=>Zt(``),4e3)},Pn=()=>{let e=Me(en.trim(),nn.trim()||`1990`,{bbvaKey:Rt.trim()||l,nequiNumber:F.trim()||u,showBbvaToClient:Vt,showNequiToClient:Ut,visualMenuSlots:qt,hideDefaultMenuCards:I}),t=new Blob([e],{type:`text/html;charset=utf-8`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`index.html`,r.click(),URL.revokeObjectURL(n)};return(0,N.jsxs)(`section`,{className:`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8`,children:[(0,N.jsxs)(`div`,{className:`flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#E2D5C5]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,N.jsxs)(`span`,{className:`text-xs font-semibold text-[#64101B] uppercase tracking-wider`,children:[`Consola Operativa ·`,` `,(0,N.jsx)(`a`,{href:D.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`underline underline-offset-2 hover:text-[#EB6B1D]`,children:D.address})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>void Se(!c),className:`px-3 py-1 rounded-lg text-xs font-semibold border transition-colors ${c?`bg-[#EEF6F0] text-[#2D6A4F] border-[#B7DBC2]`:`bg-[#FCEEEF] text-[#64101B] border-[#E6B8BE]`}`,children:c?`● Local abierto (clic para cerrar)`:`○ Local cerrado (clic para abrir)`}),Ee&&(0,N.jsx)(`button`,{type:`button`,onClick:Ee,className:`text-xs font-semibold text-[#EB6B1D] hover:underline`,children:`← Volver al portal`})]}),(0,N.jsx)(`h2`,{className:`font-display text-3xl font-bold text-[#1D1815] mt-1`,children:`Administración Catatumbo`})]}),(0,N.jsxs)(`div`,{className:`grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Planes activos`}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold text-[#1D1815]`,children:Sn})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Almuerzos por redimir`}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold text-[#64101B]`,children:Cn})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Pedidos pendientes`}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold text-[#EB6B1D]`,children:xn})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Facturas pendientes`}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold text-[#1D1815]`,children:wn.length})]})]})]}),(0,N.jsx)(`div`,{className:`flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2EAE0] rounded-xl w-fit`,children:[{id:`menu`,label:`Menú Rápido (10 AM)`},{id:`carta`,label:`Menú Visual (HD)`},{id:`clientes`,label:`Clientes & Tiqueteras`},{id:`pedidos`,label:`Pedidos Domicilio (${i.length})`},{id:`gastos`,label:`Gastos y Facturas`},{id:`pagos`,label:`Métodos de Pago`},{id:`sheets`,label:`Google Sheets & Deploy`}].map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>Fe(e.id),className:`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${Pe===e.id?`bg-[#181513] text-white`:`text-[#4B3F37] hover:text-[#1D1815]`}`,children:e.label},e.id))}),Pe===`carta`&&(0,N.jsxs)(`div`,{className:`space-y-6`,children:[(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4`,children:[(0,N.jsxs)(`div`,{className:`space-y-1`,children:[(0,N.jsx)(`h3`,{className:`font-display text-2xl font-bold text-[#1D1815]`,children:`Editar Menú Visual en HD (Carta completa)`}),(0,N.jsxs)(`p`,{className:`text-xs text-[#66584E] max-w-2xl leading-relaxed`,children:[`Sube las imágenes en HD de cada página/espacio de tu menú (reemplazan automáticamente los bloques actuales de la pestaña `,(0,N.jsx)(`strong`,{children:`Menú`}),`) o pega el enlace URL de cada imagen. Al descargar tu `,(0,N.jsx)(`strong`,{children:`index.html`}),` para GitHub, todas las imágenes subidas quedan guardadas dentro de ese único archivo.`]})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 shrink-0`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>void Nn(),disabled:_t===`save-visual-menu`,className:`px-4 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors disabled:opacity-60`,children:_t===`save-visual-menu`?`Guardando...`:`Guardar Menú Visual HD`}),(0,N.jsxs)(`button`,{type:`button`,onClick:Pn,className:`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#181513] hover:bg-[#332E2A] text-white text-xs sm:text-sm font-semibold transition-colors`,children:[(0,N.jsx)(re,{className:`w-4 h-4`}),(0,N.jsx)(`span`,{children:`Descargar 1 HTML (GitHub)`})]})]})]}),Xt&&(0,N.jsx)(`div`,{className:`p-3.5 rounded-xl bg-[#EEF6F0] border border-[#B7DBC2] text-[#2D6A4F] text-xs sm:text-sm font-semibold`,children:Xt}),(0,N.jsxs)(`label`,{className:`flex items-center justify-between gap-4 p-4 rounded-xl bg-[#FAF7F2] border border-[#D8C9B8] cursor-pointer`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-sm font-semibold text-[#1D1815]`,children:`Mostrar únicamente mis imágenes HD subidas`}),(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Oculta las tarjetas de texto por defecto en los espacios donde aún no hayas subido imagen HD.`})]}),(0,N.jsx)(`input`,{type:`checkbox`,checked:I,onChange:e=>Yt(e.target.checked),className:`w-4 h-4 accent-[#EB6B1D]`})]}),(0,N.jsx)(`div`,{className:`grid md:grid-cols-2 gap-6`,children:qt.map((e,t)=>{let n=De.some(t=>t.id===e.id);return(0,N.jsx)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4 flex flex-col justify-between`,children:(0,N.jsxs)(`div`,{className:`space-y-3`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,N.jsx)(`input`,{type:`text`,value:e.title,onChange:t=>Jt(n=>n.map(n=>n.id===e.id?{...n,title:t.target.value}:n)),className:`flex-1 px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-bold text-[#1D1815]`}),(0,N.jsxs)(`label`,{className:`inline-flex items-center gap-1.5 text-xs font-medium text-[#5A4D44] shrink-0`,children:[(0,N.jsx)(`input`,{type:`checkbox`,checked:e.enabled!==!1,onChange:t=>Jt(n=>n.map(n=>n.id===e.id?{...n,enabled:t.target.checked}:n)),className:`accent-[#64101B]`}),(0,N.jsx)(`span`,{children:`Visible`})]})]}),e.imageUrl?(0,N.jsx)(`div`,{className:`rounded-xl overflow-hidden border border-[#E2D5C5] bg-[#FAF7F2]`,children:(0,N.jsx)(`img`,{src:e.imageUrl,alt:e.title,className:`w-full max-h-64 object-contain mx-auto block`})}):(0,N.jsxs)(`div`,{className:`rounded-xl border border-dashed border-[#D8C9B8] bg-[#FAF7F2] py-10 px-4 text-center space-y-1`,children:[(0,N.jsx)(oe,{className:`w-7 h-7 mx-auto text-[#8C7B6E]`}),(0,N.jsxs)(`div`,{className:`text-xs font-semibold text-[#5A4D44]`,children:[`Espacio #`,t+1,` · `,n?`Mostrando tarjeta visual base`:`Sin imagen`]}),(0,N.jsx)(`div`,{className:`text-[11px] text-[#8C7B6E]`,children:`Sube tu imagen en HD o pega un enlace para reemplazar este bloque.`})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,N.jsxs)(`label`,{className:`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-xs font-semibold cursor-pointer transition-colors`,children:[(0,N.jsx)(we,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:Qt===e.id?`Optimizando HD...`:`Subir imagen HD`}),(0,N.jsx)(`input`,{type:`file`,accept:`image/*`,className:`hidden`,onChange:t=>{Mn(e.id,t.target.files?.[0]),t.target.value=``}})]}),e.imageUrl&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Jt(t=>t.map(t=>t.id===e.id?{...t,imageUrl:``}:t)),className:`inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-[#D8C9B8] text-xs font-medium text-[#64101B] hover:bg-[#FCEEEF]`,children:[(0,N.jsx)(Ce,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:`Quitar imagen`})]}),!n&&(0,N.jsx)(`button`,{type:`button`,onClick:()=>Jt(t=>t.filter(t=>t.id!==e.id)),className:`ml-auto text-xs font-semibold text-[#8C7B6E] hover:text-[#64101B]`,children:`Eliminar espacio`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-[11px] font-semibold text-[#66584E] mb-1`,children:`O pega enlace URL de imagen HD (opcional)`}),(0,N.jsx)(`input`,{type:`url`,value:e.imageUrl.startsWith(`data:`)?``:e.imageUrl,onChange:t=>Jt(n=>n.map(n=>n.id===e.id?{...n,imageUrl:t.target.value}:n)),placeholder:e.imageUrl.startsWith(`data:`)?`Imagen HD cargada desde archivo local`:`https://.../pagina-menu-hd.jpg`,className:`w-full px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular`})]})]})},e.id)})}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Jt(e=>[...e,{id:`slot-extra-${Date.now()}`,title:`Página ${e.length+1} · Hoja HD adicional`,imageUrl:``,enabled:!0}]),className:`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-[#D8C9B8] bg-white hover:bg-[#F2EAE0] text-xs font-semibold text-[#1D1815]`,children:[(0,N.jsx)(pe,{className:`w-4 h-4 text-[#EB6B1D]`}),(0,N.jsx)(`span`,{children:`Agregar otro espacio HD`})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>{Jt(De),Yt(!1)},className:`text-xs font-semibold text-[#66584E] hover:text-[#64101B] underline`,children:`Restaurar espacios iniciales`})]})]}),Pe===`menu`&&(0,N.jsxs)(`div`,{className:`grid lg:grid-cols-12 gap-8 items-start`,children:[(0,N.jsxs)(`div`,{className:`lg:col-span-8 space-y-6`,children:[(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-wrap items-center justify-between gap-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h3`,{className:`font-semibold text-base text-[#1D1815]`,children:`Constructor Rápido con Cápsulas`}),(0,N.jsx)(`p`,{className:`text-xs text-[#66584E]`,children:`Marca con un clic las opciones disponibles hoy o agrega una nueva si no existe.`})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>hn(`clasico`),className:`px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] hover:bg-[#EFE6DA] text-xs font-medium text-[#1D1815]`,children:`Plantilla Clásica`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>hn(`colombiano`),className:`px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] hover:bg-[#EFE6DA] text-xs font-medium text-[#1D1815]`,children:`Día Colombiano`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>hn(`fit`),className:`px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] hover:bg-[#EFE6DA] text-xs font-medium text-[#1D1815]`,children:`Bowl Fit`})]})]}),rt.map(e=>{let t=Ie[e.menuKey],n=Re[e.presetKey],r=Ge[e.presetKey]??e.defaultColor;return(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2`,children:[(0,N.jsx)(`h4`,{className:`font-semibold text-sm text-[#1D1815]`,children:e.title}),(0,N.jsxs)(`span`,{className:`text-xs font-mono-tabular text-[#66584E]`,children:[t.length,` seleccionadas`]})]}),(0,N.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:n.map(n=>{let r=t.includes(n.label),i=O[n.colorKey]??O.naranja;return(0,N.jsxs)(`div`,{className:`inline-flex items-center group`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:()=>fn(e.menuKey,n.label),className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-l-lg border text-xs font-medium transition-colors ${r?`${i.activeBg} ${i.activeText} ${i.activeBorder}`:`${i.idleBg} ${i.idleText} ${i.idleBorder} hover:opacity-90`}`,children:[r&&(0,N.jsx)(b,{className:`w-3.5 h-3.5 shrink-0`}),(0,N.jsx)(`span`,{children:n.label})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>mn(e.menuKey,e.presetKey,n.label),title:`Quitar "${n.label}" de las cápsulas`,"aria-label":`Quitar ${n.label}`,className:`px-1.5 py-1.5 rounded-r-lg border border-l-0 text-xs transition-colors ${r?`${i.activeBg} ${i.activeText} ${i.activeBorder} opacity-90 hover:opacity-100`:`${i.idleBg} ${i.idleText} ${i.idleBorder} opacity-60 hover:opacity-100`}`,children:`×`})]},n.id)})}),(0,N.jsxs)(`div`,{className:`pt-3 border-t border-[#F2EAE0] flex flex-wrap items-center gap-2.5`,children:[(0,N.jsx)(`input`,{type:`text`,value:He[e.presetKey]??``,onChange:t=>Ue(n=>({...n,[e.presetKey]:t.target.value})),onKeyDown:t=>{t.key===`Enter`&&(t.preventDefault(),pn(e.menuKey,e.presetKey,e.defaultColor))},placeholder:e.placeholder,className:`flex-1 min-w-[180px] px-3 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs`}),(0,N.jsx)(`div`,{className:`flex items-center gap-1.5`,role:`group`,"aria-label":`Color de cápsula`,children:it.map(t=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>Ke(n=>({...n,[e.presetKey]:t})),title:O[t].label,"aria-label":O[t].label,style:{backgroundColor:O[t].swatch},className:`w-5 h-5 rounded-full border border-[#C9C1B8] transition-transform ${r===t?`ring-2 ring-offset-1 ring-[#181513] scale-110`:`opacity-75 hover:opacity-100`}`},t))}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>pn(e.menuKey,e.presetKey,e.defaultColor),className:`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#181513] hover:bg-[#332E2A] text-white text-xs font-semibold whitespace-nowrap`,children:[(0,N.jsx)(pe,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:`Agregar y marcar`})]})]})]},e.presetKey)}),(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-2`,children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B]`,children:`Nota del día para clientes`}),(0,N.jsx)(`input`,{type:`text`,value:Ie.notes,onChange:e=>Le(t=>({...t,notes:e.target.value})),className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]})]}),(0,N.jsx)(`div`,{className:`lg:col-span-4 space-y-4 lg:sticky lg:top-24`,children:(0,N.jsxs)(`div`,{className:`bg-[#181513] text-white rounded-xl p-5 space-y-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs text-[#EB6B1D] font-semibold uppercase tracking-wider`,children:`Vista previa lista para publicar`}),(0,N.jsxs)(`h3`,{className:`font-display text-xl font-bold mt-1`,children:[`Menú de Hoy · `,A()]})]}),(0,N.jsx)(`pre`,{className:`text-xs text-stone-200 whitespace-pre-wrap font-sans bg-white/5 border border-white/10 rounded-lg p-3.5 leading-relaxed`,children:gn()}),(0,N.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:_n,disabled:_t===`menu`,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors disabled:opacity-60`,children:[(0,N.jsx)(ve,{className:`w-4 h-4`}),(0,N.jsx)(`span`,{children:_t===`menu`?`Publicando...`:`Publicar Menú de Hoy`})]}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>{navigator.clipboard.writeText(gn()),M(!0),setTimeout(()=>M(!1),2200)},className:`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 hover:bg-white/10 text-white text-xs font-medium transition-colors`,children:[(0,N.jsx)(ne,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:Ye?`Menú copiado para WhatsApp`:`Copiar texto para WhatsApp`})]})]}),qe&&(0,N.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,N.jsx)(`p`,{className:`text-xs text-emerald-300 font-medium`,children:qe}),Ee&&(0,N.jsx)(`button`,{type:`button`,onClick:Ee,className:`text-xs font-semibold text-[#EB6B1D] underline`,children:`Ver publicado en Menú de Hoy →`})]})]})})]}),Pe===`clientes`&&(0,N.jsxs)(`div`,{className:`grid lg:grid-cols-12 gap-8 items-start`,children:[(0,N.jsxs)(`form`,{onSubmit:vn,className:`lg:col-span-4 bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(Te,{className:`w-5 h-5 text-[#64101B]`}),(0,N.jsx)(`h3`,{className:`font-display text-xl font-bold text-[#1D1815]`,children:`Registrar Cliente y Plan`})]}),(0,N.jsxs)(`p`,{className:`text-xs text-[#66584E]`,children:[`Crea una tiquetera de 10 almuerzos (`,j(D.planPrice),`) con código único de tarjeta y proteína extra de regalo.`]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Nombre completo`}),(0,N.jsx)(`input`,{required:!0,type:`text`,value:Ze,onChange:e=>Qe(e.target.value),placeholder:`Ej. Andrés Felipe Ruiz`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Número celular`}),(0,N.jsx)(`input`,{required:!0,type:`tel`,value:tt,onChange:e=>at(e.target.value),placeholder:`312 456 7890`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Código único de tarjeta (opcional)`}),(0,N.jsx)(`input`,{type:`text`,value:ot,onChange:e=>st(e.target.value),placeholder:`Aleatorio automático (ej. CAT-1235-TRE)`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono-tabular`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Dirección frecuente (sugerida en la lupa de domicilio)`}),(0,N.jsx)(`input`,{type:`text`,value:ct,onChange:e=>lt(e.target.value),placeholder:`Ej. Calle 63 #9-42, Piso 4`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Notas (opcional)`}),(0,N.jsx)(`input`,{type:`text`,value:ut,onChange:e=>dt(e.target.value),placeholder:`Ej. Sin cilantro en la ensalada`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),(0,N.jsx)(`button`,{type:`submit`,disabled:_t===`create-client`,className:`w-full py-2.5 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-sm font-semibold transition-colors disabled:opacity-60`,children:_t===`create-client`?`Registrando...`:`Registrar Plan (10 Almuerzos)`})]}),(0,N.jsxs)(`div`,{className:`lg:col-span-8 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,N.jsxs)(`div`,{className:`relative flex-1 min-w-[220px]`,children:[(0,N.jsx)(_e,{className:`w-4 h-4 text-[#8C7B6E] absolute left-3 top-1/2 -translate-y-1/2`}),(0,N.jsx)(`input`,{type:`text`,value:ft,onChange:e=>pt(e.target.value),placeholder:`Filtrar por nombre, teléfono o código CAT-1235-TRE`,className:`w-full pl-9 pr-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs`})]}),(0,N.jsx)(`div`,{className:`flex items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg`,children:[`todos`,`activo`,`agotado`].map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>ht(e),className:`px-3 py-1 rounded-md text-xs font-medium capitalize ${mt===e?`bg-white text-[#1D1815]`:`text-[#66584E]`}`,children:e},e))})]}),(0,N.jsx)(`div`,{className:`overflow-x-auto`,children:(0,N.jsxs)(`table`,{className:`w-full text-sm`,children:[(0,N.jsx)(`thead`,{children:(0,N.jsxs)(`tr`,{className:`text-left text-xs text-[#66584E] border-b border-[#E2D5C5]`,children:[(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold`,children:`Código`}),(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold`,children:`Cliente`}),(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold text-right`,children:`Saldo`}),(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold`,children:`Prot. Extra`}),(0,N.jsx)(`th`,{className:`py-2.5 font-semibold text-right`,children:`Control Tiquetera`})]})}),(0,N.jsx)(`tbody`,{children:yn.length===0?(0,N.jsx)(`tr`,{children:(0,N.jsx)(`td`,{colSpan:5,className:`py-8 text-center text-xs text-[#66584E]`,children:`No hay clientes que coincidan con la búsqueda.`})}):yn.map(e=>(0,N.jsxs)(`tr`,{className:`border-b border-[#FAF7F2] hover:bg-[#FAF7F2]/70`,children:[(0,N.jsx)(`td`,{className:`py-3 pr-3 font-mono-tabular font-semibold text-[#64101B] whitespace-nowrap`,children:e.cardCode}),(0,N.jsxs)(`td`,{className:`py-3 pr-3`,children:[(0,N.jsx)(`div`,{className:`font-medium text-[#1D1815]`,children:e.name}),(0,N.jsxs)(`div`,{className:`text-xs text-[#66584E] font-mono-tabular`,children:[e.phone,e.address?` · ${e.address}`:``,e.notes?` · ${e.notes}`:``]})]}),(0,N.jsxs)(`td`,{className:`py-3 pr-3 text-right font-mono-tabular font-bold whitespace-nowrap`,children:[(0,N.jsx)(`span`,{className:e.remainingLunches===0?`text-[#64101B]`:`text-[#1D1815]`,children:e.remainingLunches}),` `,(0,N.jsxs)(`span`,{className:`text-xs font-normal text-[#66584E]`,children:[`/ `,e.totalLunches]})]}),(0,N.jsx)(`td`,{className:`py-3 pr-3 whitespace-nowrap`,children:(0,N.jsxs)(`button`,{type:`button`,onClick:()=>void te(e.cardCode),className:`inline-flex items-center gap-1 text-xs font-medium underline-offset-2 hover:underline ${e.bonusProteinAvailable?`text-[#2D6A4F]`:`text-[#8C7B6E]`}`,children:[(0,N.jsx)(ie,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:e.bonusProteinAvailable?`Disponible`:`Usada`})]})}),(0,N.jsx)(`td`,{className:`py-3 text-right whitespace-nowrap`,children:(0,N.jsxs)(`div`,{className:`inline-flex items-center gap-1.5`,children:[(0,N.jsxs)(`button`,{type:`button`,disabled:e.remainingLunches<=0,onClick:()=>void v(e.cardCode,!1,`Bowl tradicional`),className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs font-semibold disabled:opacity-40`,children:[(0,N.jsx)(de,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:`1 Almuerzo`})]}),(0,N.jsxs)(`button`,{type:`button`,title:`Renueva el plan asignando un nuevo código único de tarjeta`,onClick:()=>void ee(e.cardCode),className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-[#181513] hover:bg-[#332E2A] text-white text-xs font-semibold`,children:[(0,N.jsx)(pe,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:`Renovar`})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>gt(P===e.cardCode?null:e.cardCode),"aria-label":`Ver historial de ${e.name}`,className:`p-1.5 rounded-md border border-[#D8C9B8] text-[#5A2E1B] hover:bg-[#F2EAE0]`,children:(0,N.jsx)(ae,{className:`w-3.5 h-3.5`})})]})})]},e.id))})]})})]}),P&&(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-3`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,N.jsxs)(`h4`,{className:`font-semibold text-sm text-[#1D1815]`,children:[`Movimientos de la tarjeta`,` `,(0,N.jsx)(`span`,{className:`font-mono-tabular text-[#64101B]`,children:P})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>gt(null),className:`text-xs text-[#66584E] hover:text-[#1D1815]`,children:`Cerrar`})]}),(0,N.jsx)(`div`,{className:`space-y-2`,children:t.filter(e=>e.cardCode===P).map(e=>(0,N.jsxs)(`div`,{className:`flex items-center justify-between text-xs py-1.5 border-b border-[#FAF7F2] last:border-0`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`font-mono-tabular text-[#66584E] mr-2`,children:new Date(e.timestamp).toLocaleDateString(`es-CO`)}),(0,N.jsx)(`span`,{className:`text-[#1D1815]`,children:e.note})]}),(0,N.jsxs)(`div`,{className:`font-mono-tabular font-semibold`,children:[(0,N.jsx)(`span`,{className:e.delta<0?`text-[#64101B]`:`text-[#2D6A4F]`,children:e.delta>0?`+${e.delta}`:e.delta}),` `,`· Saldo `,e.balanceAfter]})]},e.id))})]})]})]}),Pe===`pedidos`&&(0,N.jsx)(`div`,{className:`space-y-4`,children:i.length===0?(0,N.jsx)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-8 text-center text-sm text-[#66584E]`,children:`No hay reservas a domicilio registradas todavía.`}):i.map(e=>(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4`,children:[(0,N.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 text-xs text-[#66584E]`,children:[(0,N.jsx)(`span`,{className:`font-mono-tabular font-bold text-[#64101B]`,children:e.orderCode}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsxs)(`span`,{children:[`Entrega: `,e.deliveryTime]}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsxs)(`span`,{children:[`Estado: `,et[e.status]]}),e.planCardCode&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsxs)(`span`,{className:`font-mono-tabular font-semibold text-[#1D1815]`,children:[`Plan `,e.planCardCode]})]}),e.paymentReference&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsxs)(`span`,{className:`font-mono-tabular text-[#64101B]`,children:[`Ref: `,e.paymentReference]})]})]}),(0,N.jsxs)(`h4`,{className:`font-semibold text-base text-[#1D1815]`,children:[e.customerName,` ·`,` `,(0,N.jsx)(`span`,{className:`font-mono-tabular text-sm font-normal`,children:e.customerPhone})]}),(0,N.jsxs)(`p`,{className:`text-xs text-[#4B3F37]`,children:[e.deliveryAddress,` (`,e.deliveryNeighborhood,`)`,e.notes?` · Nota: ${e.notes}`:``]}),(0,N.jsx)(`div`,{className:`pt-1 space-y-1`,children:e.items.map(e=>(0,N.jsxs)(`div`,{className:`text-xs text-[#66584E]`,children:[(0,N.jsxs)(`strong`,{className:`text-[#1D1815]`,children:[e.quantity,`x `,e.name]}),e.details?` — ${e.details}`:``]},e.id))})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 shrink-0`,children:[(0,N.jsxs)(`div`,{className:`text-right mr-3`,children:[(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Total`}),(0,N.jsx)(`div`,{className:`font-mono-tabular font-bold text-base text-[#64101B]`,children:e.paymentMethod===`plan_tiquetera`?`Sin costo · Plan`:`${j(e.totalCOP)} + envío`})]}),e.paymentMethod!==`plan_tiquetera`&&(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5 bg-[#FAF7F2] border border-[#E2D5C5] rounded-lg px-2.5 py-1.5`,children:[(0,N.jsx)(`input`,{type:`number`,min:`0`,step:`500`,value:ln[e.id]??``,onChange:t=>un(n=>({...n,[e.id]:t.target.value})),placeholder:`Envío $`,"aria-label":`Valor domicilio para ${e.orderCode}`,className:`w-24 px-2 py-1 rounded border border-[#D8C9B8] bg-white text-xs font-mono-tabular`}),(0,N.jsxs)(`a`,{href:`https://wa.me/${ze(e.customerPhone).startsWith(`57`)?ze(e.customerPhone):`57${ze(e.customerPhone)}`}?text=${encodeURIComponent((()=>{let t=Number(ln[e.id]||0),n=e.totalCOP+t;return t>0?`Hola ${e.customerName}, recibimos tu pedido ${e.orderCode} en Catatumbo. Plato: ${j(e.totalCOP)} + Domicilio: ${j(t)} = Total a pagar: ${j(n)}. ¿Nos confirmas para despacharlo?`:`Hola ${e.customerName}, recibimos tu pedido ${e.orderCode} en Catatumbo (${j(e.totalCOP)} + domicilio según dirección: ${e.deliveryAddress}). En un momento te confirmamos el valor del envío.`})())}`,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs font-semibold whitespace-nowrap`,children:[(0,N.jsx)(ve,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:`Responder WhatsApp`})]})]}),e.paymentMethod===`plan_tiquetera`&&e.planCardCode&&!e.planDeducted&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>void ue(e),className:`px-3 py-2 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-xs font-semibold whitespace-nowrap`,children:[`Descontar de `,e.planCardCode]}),e.planDeducted&&(0,N.jsx)(`span`,{className:`text-xs font-semibold text-[#2D6A4F] px-2`,children:`Plan descontado`}),(0,N.jsxs)(`select`,{"aria-label":`Estado pedido ${e.orderCode}`,value:e.status,onChange:t=>void le(e.id,t.target.value),className:`px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-medium`,children:[(0,N.jsx)(`option`,{value:`pendiente`,children:`Pendiente`}),(0,N.jsx)(`option`,{value:`preparando`,children:`En preparación`}),(0,N.jsx)(`option`,{value:`en_camino`,children:`En camino`}),(0,N.jsx)(`option`,{value:`entregado`,children:`Entregado`}),(0,N.jsx)(`option`,{value:`cancelado`,children:`Cancelado`})]})]})]},e.id))}),Pe===`gastos`&&(0,N.jsxs)(`div`,{className:`grid lg:grid-cols-12 gap-8 items-start`,children:[(0,N.jsxs)(`form`,{onSubmit:An,className:`lg:col-span-4 bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(me,{className:`w-5 h-5 text-[#64101B]`}),(0,N.jsx)(`h3`,{className:`font-display text-xl font-bold text-[#1D1815]`,children:`Registrar Gasto o Factura`})]}),(0,N.jsx)(`p`,{className:`text-xs text-[#66584E]`,children:`Anota tus gastos diarios, reposición de inventario, salarios y facturas a pagar con fecha límite del mes.`}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Categoría`}),(0,N.jsx)(`div`,{className:`grid grid-cols-2 gap-1.5`,children:Object.keys(nt).map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>{xt(e),jt(e===`factura`?`pendiente`:`pagado`)},className:`px-2.5 py-2 rounded-lg border text-xs font-semibold text-left transition-colors ${bt===e?`bg-[#181513] text-white border-[#181513]`:`bg-[#FAF7F2] text-[#4B3F37] border-[#D8C9B8] hover:bg-[#EFE6DA]`}`,children:nt[e]},e))})]}),(0,N.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Fecha`}),(0,N.jsx)(`input`,{required:!0,type:`date`,value:St,onChange:e=>Ct(e.target.value),className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Monto (COP)`}),(0,N.jsx)(`input`,{required:!0,type:`number`,min:`100`,step:`100`,value:Et,onChange:e=>Dt(e.target.value),placeholder:`Ej. 85000`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm font-mono-tabular`})]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Descripción`}),(0,N.jsx)(`input`,{required:!0,type:`text`,value:wt,onChange:e=>Tt(e.target.value),placeholder:bt===`factura`?`Ej. Factura de energía / Arriendo`:bt===`inventario`?`Ej. Compra proteína, verduras y envases`:bt===`salario`?`Ej. Turno cocina / Domiciliario`:`Ej. Hielo, gas, bolsas`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),(0,N.jsxs)(`div`,{className:`grid grid-cols-2 gap-3`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:bt===`factura`?`Fecha límite del mes`:`Fecha límite (opcional)`}),(0,N.jsx)(`input`,{required:bt===`factura`,type:`date`,value:Ot,onChange:e=>kt(e.target.value),className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Estado`}),(0,N.jsxs)(`select`,{value:At,onChange:e=>jt(e.target.value),className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-semibold`,children:[(0,N.jsx)(`option`,{value:`pagado`,children:`Pagado`}),(0,N.jsx)(`option`,{value:`pendiente`,children:`Pendiente por pagar`})]})]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Notas (opcional)`}),(0,N.jsx)(`input`,{type:`text`,value:Mt,onChange:e=>Nt(e.target.value),placeholder:`Proveedor, referencia, observaciones...`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),(0,N.jsx)(`button`,{type:`submit`,disabled:_t===`create-expense`,className:`w-full py-2.5 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-sm font-semibold transition-colors disabled:opacity-60`,children:_t===`create-expense`?`Guardando...`:`Guardar Movimiento`})]}),(0,N.jsxs)(`div`,{className:`lg:col-span-8 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`grid sm:grid-cols-3 gap-3`,children:[(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-4`,children:[(0,N.jsxs)(`div`,{className:`text-xs text-[#66584E]`,children:[`Total (`,It===`todos`?`Histórico`:It,`)`]}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold text-[#1D1815] mt-1`,children:j(Dn)})]}),(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-4`,children:[(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Inventario y Salarios`}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold text-[#EB6B1D] mt-1`,children:j(On)})]}),(0,N.jsxs)(`div`,{className:`bg-white border border-[#E6B8BE] rounded-xl p-4`,children:[(0,N.jsxs)(`div`,{className:`text-xs text-[#64101B] font-semibold`,children:[`Facturas por pagar (`,wn.length,`)`]}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold text-[#64101B] mt-1`,children:j(Tn)})]})]}),(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3`,children:[(0,N.jsx)(`div`,{className:`flex flex-wrap items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg`,children:[{id:`todas`,label:`Todas`},{id:`gasto_diario`,label:`Diarios`},{id:`inventario`,label:`Inventario`},{id:`salario`,label:`Salarios`},{id:`factura`,label:`Facturas`}].map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>Ft(e.id),className:`px-3 py-1 rounded-md text-xs font-medium ${Pt===e.id?`bg-white text-[#1D1815]`:`text-[#66584E]`}`,children:e.label},e.id))}),(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(`input`,{type:`month`,value:It===`todos`?yt:It,onChange:e=>Lt(e.target.value||yt),"aria-label":`Filtrar por mes`,className:`px-2.5 py-1.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>Lt(e=>e===`todos`?yt:`todos`),className:`px-2.5 py-1.5 rounded-lg border text-xs font-medium ${It===`todos`?`bg-[#181513] text-white border-[#181513]`:`bg-[#FAF7F2] text-[#4B3F37] border-[#D8C9B8]`}`,children:`Ver todos`})]})]}),(0,N.jsx)(`div`,{className:`overflow-x-auto`,children:(0,N.jsxs)(`table`,{className:`w-full text-sm`,children:[(0,N.jsx)(`thead`,{children:(0,N.jsxs)(`tr`,{className:`text-left text-xs text-[#66584E] border-b border-[#E2D5C5]`,children:[(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold`,children:`Fecha`}),(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold`,children:`Categoría`}),(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold`,children:`Detalle / Fecha límite`}),(0,N.jsx)(`th`,{className:`py-2.5 pr-3 font-semibold text-right`,children:`Monto`}),(0,N.jsx)(`th`,{className:`py-2.5 text-right font-semibold`,children:`Estado`})]})}),(0,N.jsx)(`tbody`,{children:kn.length===0?(0,N.jsx)(`tr`,{children:(0,N.jsx)(`td`,{colSpan:5,className:`py-8 text-center text-xs text-[#66584E]`,children:`No hay gastos ni facturas registradas para este filtro.`})}):kn.map(e=>{let t=e.status===`pendiente`&&!!e.dueDate&&e.dueDate<bn;return(0,N.jsxs)(`tr`,{className:`border-b border-[#FAF7F2] hover:bg-[#FAF7F2]/70`,children:[(0,N.jsx)(`td`,{className:`py-3 pr-3 font-mono-tabular text-xs text-[#66584E] whitespace-nowrap`,children:e.dateISO}),(0,N.jsx)(`td`,{className:`py-3 pr-3 whitespace-nowrap`,children:(0,N.jsx)(`span`,{className:`inline-block px-2 py-0.5 rounded text-[11px] font-semibold ${e.category===`factura`?`bg-[#FCEEEF] text-[#64101B]`:e.category===`inventario`?`bg-[#FFF3EA] text-[#9A3E08]`:e.category===`salario`?`bg-[#EFECE8] text-[#181513]`:`bg-[#F2EAE0] text-[#4B3F37]`}`,children:nt[e.category]})}),(0,N.jsxs)(`td`,{className:`py-3 pr-3`,children:[(0,N.jsx)(`div`,{className:`font-medium text-[#1D1815]`,children:e.description}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2 text-xs text-[#66584E]`,children:[e.dueDate&&(0,N.jsxs)(`span`,{className:`inline-flex items-center gap-1 font-mono-tabular ${t?`text-[#64101B] font-semibold`:`text-[#5A2E1B]`}`,children:[(0,N.jsx)(y,{className:`w-3 h-3`}),`Límite: `,e.dueDate,t?` (Vencida)`:``]}),e.notes&&(0,N.jsxs)(`span`,{children:[`· `,e.notes]})]})]}),(0,N.jsx)(`td`,{className:`py-3 pr-3 text-right font-mono-tabular font-bold text-[#1D1815] whitespace-nowrap`,children:j(e.amountCOP)}),(0,N.jsx)(`td`,{className:`py-3 text-right whitespace-nowrap`,children:(0,N.jsxs)(`div`,{className:`inline-flex items-center gap-1.5`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>void ge(e.id),className:`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${e.status===`pagado`?`bg-[#EEF6F0] text-[#2D6A4F] border-[#B7DBC2]`:`bg-[#FFF3EA] text-[#9A3E08] border-[#F3C8A8]`}`,children:e.status===`pagado`?`Pagado`:`Pendiente`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>void ye(e.id),"aria-label":`Eliminar ${e.description}`,className:`p-1.5 rounded-md text-[#8C7B6E] hover:text-[#64101B] hover:bg-[#FCEEEF]`,children:(0,N.jsx)(Ce,{className:`w-3.5 h-3.5`})})]})})]},e.id)})})]})})]})]})]}),Pe===`pagos`&&(0,N.jsxs)(`div`,{className:`grid lg:grid-cols-12 gap-8 items-start`,children:[(0,N.jsxs)(`form`,{onSubmit:jn,className:`lg:col-span-7 bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-5`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(S,{className:`w-5 h-5 text-[#64101B]`}),(0,N.jsx)(`h3`,{className:`font-display text-xl font-bold text-[#1D1815]`,children:`Métodos de Pago de Catatumbo`})]}),(0,N.jsxs)(`p`,{className:`text-xs text-[#66584E] leading-relaxed`,children:[`Marca en el menú admin cuál método de pago de tu celular quieres mostrar al cliente cuando pida domicilio sin plan. Los pedidos con `,(0,N.jsx)(`strong`,{children:`Plan Tiquetera`}),` `,`siguen siendo sin costo.`]}),(0,N.jsxs)(`div`,{className:`rounded-xl border p-4 space-y-3 transition-colors ${Vt?`border-[#181513] bg-[#FAF7F2]`:`border-[#E2D5C5] bg-white opacity-75`}`,children:[(0,N.jsxs)(`label`,{className:`flex items-center justify-between gap-3 cursor-pointer`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{className:`font-semibold text-sm text-[#1D1815]`,children:[`Llave BBVA (`,(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:`@bbva`}),`)`]}),(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Mostrar la llave BBVA al cliente en Pedir Domicilio`})]}),(0,N.jsx)(`input`,{type:`checkbox`,checked:Vt,onChange:e=>Ht(e.target.checked),className:`w-4 h-4 accent-[#EB6B1D]`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Llave BBVA`}),(0,N.jsx)(`input`,{type:`text`,value:Rt,onChange:e=>zt(e.target.value),placeholder:`@bbva3147643790`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-sm font-mono-tabular`})]})]}),(0,N.jsxs)(`div`,{className:`rounded-xl border p-4 space-y-3 transition-colors ${Ut?`border-[#64101B] bg-[#FCEEEF]/40`:`border-[#E2D5C5] bg-white opacity-75`}`,children:[(0,N.jsxs)(`label`,{className:`flex items-center justify-between gap-3 cursor-pointer`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`font-semibold text-sm text-[#1D1815]`,children:`Nequi (Número celular)`}),(0,N.jsx)(`div`,{className:`text-xs text-[#66584E]`,children:`Mostrar el número Nequi de tu celular al cliente en Pedir Domicilio`})]}),(0,N.jsx)(`input`,{type:`checkbox`,checked:Ut,onChange:e=>Wt(e.target.checked),className:`w-4 h-4 accent-[#EB6B1D]`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Número Nequi`}),(0,N.jsx)(`input`,{type:`text`,value:F,onChange:e=>Bt(e.target.value),placeholder:`314 764 3790`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-white text-sm font-mono-tabular`})]})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3 pt-1`,children:[(0,N.jsx)(`button`,{type:`submit`,disabled:_t===`save-payments`,className:`px-5 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors disabled:opacity-60`,children:_t===`save-payments`?`Guardando...`:`Guardar y Mostrar al Cliente`}),Gt&&(0,N.jsx)(`span`,{className:`text-xs font-semibold text-[#2D6A4F]`,children:Gt})]})]}),(0,N.jsxs)(`div`,{className:`lg:col-span-5 bg-[#181513] text-white rounded-xl p-6 space-y-4`,children:[(0,N.jsx)(`div`,{className:`text-xs font-semibold uppercase tracking-wider text-[#EB6B1D]`,children:`Vista previa en el celular del cliente`}),(0,N.jsx)(`h4`,{className:`font-display text-xl font-bold`,children:`Así ve el pago un cliente Sin Plan`}),(0,N.jsxs)(`div`,{className:`bg-[#FAF7F2] text-[#181513] rounded-xl p-4 space-y-3 text-xs`,children:[(0,N.jsx)(`div`,{className:`font-bold text-sm text-[#181513]`,children:`Medios de pago habilitados por Catatumbo:`}),!Vt&&!Ut?(0,N.jsx)(`p`,{className:`text-[#66584E]`,children:`No hay medios marcados todavía. Marca Llave BBVA y/o Nequi a la izquierda para que aparezcan aquí.`}):(0,N.jsxs)(`div`,{className:`space-y-2`,children:[Vt&&(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#D8C9B8]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-[11px] uppercase font-bold text-[#64101B] block`,children:`Llave BBVA`}),(0,N.jsx)(`span`,{className:`font-mono-tabular text-sm font-bold`,children:Rt||D.bbvaHandle})]}),(0,N.jsx)(`span`,{className:`px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold`,children:`Copiar`})]}),Ut&&(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#D8C9B8]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-[11px] uppercase font-bold text-[#EB6B1D] block`,children:`Nequi`}),(0,N.jsx)(`span`,{className:`font-mono-tabular text-sm font-bold`,children:F||D.nequiNumber})]}),(0,N.jsx)(`span`,{className:`px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold`,children:`Copiar`})]})]})]})]})]}),Pe===`sheets`&&(0,N.jsxs)(`div`,{className:`grid lg:grid-cols-12 gap-8 items-start`,children:[(0,N.jsxs)(`div`,{className:`lg:col-span-5 space-y-6`,children:[(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-6 space-y-4`,children:[(0,N.jsx)(`h3`,{className:`font-display text-xl font-bold text-[#1D1815]`,children:`Conexión con Google Sheets`}),(0,N.jsxs)(`p`,{className:`text-xs text-[#66584E] leading-relaxed`,children:[`Pega aquí la URL de implementación web de tu Apps Script (termina en`,` `,(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:`/exec`}),`). Mientras esté vacía, el portal funciona en modo local con almacenamiento en el navegador.`]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`URL de Aplicación Web (Apps Script)`}),(0,N.jsx)(`input`,{type:`url`,value:en,onChange:e=>tn(e.target.value),placeholder:`https://script.google.com/macros/s/.../exec`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`PIN de Administrador`}),(0,N.jsx)(`input`,{type:`text`,value:nn,onChange:e=>rn(e.target.value),className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-xs font-mono-tabular`})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap gap-2 pt-1`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:async()=>{await T(en.trim(),nn.trim()||`1990`),on(`Configuración guardada.`)},className:`px-4 py-2 rounded-lg bg-[#181513] text-white text-xs font-semibold`,children:`Guardar configuración`}),(0,N.jsxs)(`button`,{type:`button`,onClick:async()=>{if(!en.trim()){on(`Primero pega la URL /exec de Apps Script.`);return}on(`Probando conexión...`);let e=await Xe(en.trim(),`ping`);if(e.ok){await T(en.trim(),nn.trim()||`1990`);let e=await E();on(e.message)}else on(`Error: ${e.error}`)},className:`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#EB6B1D] text-white text-xs font-semibold`,children:[(0,N.jsx)(he,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:`Probar y sincronizar`})]})]}),an&&(0,N.jsx)(`p`,{className:`text-xs font-medium text-[#64101B]`,children:an}),g&&(0,N.jsxs)(`p`,{className:`text-[11px] text-[#66584E] font-mono-tabular`,children:[`Última sincronización: `,new Date(g).toLocaleString(`es-CO`)]})]}),(0,N.jsxs)(`div`,{className:`bg-[#64101B] text-white rounded-xl p-6 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(xe,{className:`w-5 h-5 text-[#EB6B1D]`}),(0,N.jsx)(`h3`,{className:`font-display text-xl font-bold`,children:`HTML único para GitHub Pages y catatumbo.app`})]}),(0,N.jsxs)(`p`,{className:`text-xs text-rose-100 leading-relaxed`,children:[`Descarga `,(0,N.jsx)(`strong`,{children:`1 solo archivo`}),` `,(0,N.jsx)(`span`,{className:`font-mono-tabular font-semibold`,children:`index.html`}),` autocontenido (con tu URL de Apps Script y tus imágenes HD de menú ya incrustadas). Súbelo directo a tu repositorio de GitHub (GitHub Pages, 0 carpetas) o Vercel bajo`,` `,(0,N.jsx)(`strong`,{children:`catatumbo.app`}),`.`]}),(0,N.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:Pn,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors`,children:[(0,N.jsx)(re,{className:`w-4 h-4`}),(0,N.jsx)(`span`,{children:`Descargar 1 solo index.html para GitHub / Vercel`})]}),(0,N.jsxs)(`a`,{href:`./deploy/catatumbo-github-pages.zip`,download:`catatumbo-github-pages.zip`,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#181513] hover:bg-black text-white text-sm font-semibold border border-white/20 transition-colors`,children:[(0,N.jsx)(re,{className:`w-4 h-4 text-[#EB6B1D]`}),(0,N.jsx)(`span`,{children:`Descargar proyecto completo (.zip con carpetas para GitHub Pages)`})]})]}),(0,N.jsxs)(`ol`,{className:`text-xs text-rose-100 space-y-1.5 pt-2 border-t border-white/15 list-decimal pl-4`,children:[(0,N.jsx)(`li`,{children:`Crea una hoja de cálculo en Google Sheets y abre Extensiones → Apps Script.`}),(0,N.jsxs)(`li`,{children:[`Pega el archivo `,(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:`codigo.gs`}),` y ejecuta `,(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:`initDatabase`}),` una vez.`]}),(0,N.jsx)(`li`,{children:`Implementar → Nueva implementación → Aplicación web (acceso: Cualquier persona).`}),(0,N.jsxs)(`li`,{children:[`Pega la URL `,(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:`/exec`}),` arriba y descarga tu `,(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:`index.html`}),` único o el `,(0,N.jsx)(`strong`,{children:`.zip con todas las carpetas`}),` para GitHub Pages.`]})]})]})]}),(0,N.jsxs)(`div`,{className:`lg:col-span-7 bg-[#181513] text-white rounded-xl p-5 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(x,{className:`w-4 h-4 text-[#EB6B1D]`}),(0,N.jsx)(`h3`,{className:`font-mono-tabular text-sm font-semibold`,children:`codigo.gs (Google Apps Script)`})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:()=>{navigator.clipboard.writeText(`/**
 * ============================================================================
 * CATATUMBO — BACKEND GOOGLE APPS SCRIPT (codigo.gs)
 * ============================================================================
 * Dirección: Cra. 9a #61-27, Bogotá | Teléfono: 314 764 3790
 * Dominio destino: catatumbo.app (GitHub Pages / Vercel)
 *
 * INSTRUCCIONES DE INSTALACIÓN:
 * 1. Crea una Hoja de Cálculo vacía en Google Sheets (ej. "Catatumbo_Portal_DB").
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Borra el contenido actual y pega todo este código en codigo.gs.
 * 4. Guarda y ejecuta la función "initDatabase" una vez para crear las pestañas.
 * 5. Haz clic en "Implementar" -> "Nueva implementación" -> "Aplicación web".
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 6. Copia la URL terminada en /exec y pégala en el Panel Admin del portal.
 */

var SHEET_NAMES = {
  CLIENTS: 'Clientes_Planes',
  MOVEMENTS: 'Movimientos_Tiquetera',
  DAILY_MENU: 'Menu_Diario',
  ORDERS: 'Pedidos_Domicilio',
  EXPENSES: 'Gastos_Facturas',
  CONFIG: 'Configuracion',
};

function getSpreadsheet_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function ensureSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function initDatabase() {
  var ss = getSpreadsheet_();

  ensureSheet_(ss, SHEET_NAMES.CLIENTS, [
    'ID',
    'CodigoTarjeta',
    'Nombre',
    'Telefono',
    'TotalAlmuerzos',
    'SaldoDisponible',
    'ProteinaExtraDisponible',
    'Estado',
    'FechaCreacion',
    'UltimaActualizacion',
    'Notas',
    'Direccion',
  ]);

  ensureSheet_(ss, SHEET_NAMES.MOVEMENTS, [
    'ID',
    'FechaHora',
    'CodigoTarjeta',
    'NombreCliente',
    'Tipo',
    'Delta',
    'SaldoPosterior',
    'Nota',
    'PedidoID',
  ]);

  ensureSheet_(ss, SHEET_NAMES.DAILY_MENU, [
    'FechaISO',
    'PublicadoEn',
    'HoraPreparacion',
    'SopaCremaJSON',
    'BasesJSON',
    'ProteinasJSON',
    'AcompanamientosJSON',
    'EnsaladasJSON',
    'JugosJSON',
    'Notas',
    'PresetsJSON',
  ]);

  ensureSheet_(ss, SHEET_NAMES.ORDERS, [
    'ID',
    'CodigoPedido',
    'FechaHora',
    'HoraEntrega',
    'Nombre',
    'Telefono',
    'Direccion',
    'Barrio',
    'DetalleJSON',
    'TotalCOP',
    'MetodoPago',
    'CodigoPlan',
    'PlanDescontado',
    'Estado',
    'Notas',
  ]);

  ensureSheet_(ss, SHEET_NAMES.EXPENSES, [
    'ID',
    'FechaISO',
    'Categoria',
    'Descripcion',
    'MontoCOP',
    'FechaLimite',
    'Estado',
    'Notas',
    'FechaRegistro',
  ]);

  var cfgSheet = ensureSheet_(ss, SHEET_NAMES.CONFIG, ['Clave', 'Valor']);
  if (cfgSheet.getLastRow() <= 1) {
    cfgSheet.appendRow(['adminPin', '1990']);
    cfgSheet.appendRow(['localAbierto', 'true']);
    cfgSheet.appendRow(['bbvaKey', '@bbva3147643790']);
    cfgSheet.appendRow(['nequiNumber', '314 764 3790']);
    cfgSheet.appendRow(['mostrarBbva', 'true']);
    cfgSheet.appendRow(['mostrarNequi', 'true']);
    cfgSheet.appendRow(['restaurante', 'Catatumbo']);
    cfgSheet.appendRow(['direccion', 'Cra. 9a #61-27, Bogotá']);
    cfgSheet.appendRow(['telefono', '314 764 3790']);
  }

  return { ok: true, message: 'Base de datos Catatumbo inicializada.' };
}

function doGet(e) {
  try {
    initDatabase();
    var action = (e && e.parameter && e.parameter.action) || 'bootstrap';

    if (action === 'ping') {
      return jsonResponse_({
        ok: true,
        service: 'Catatumbo Google Sheets Backend',
        timestamp: new Date().toISOString(),
      });
    }

    if (action === 'lookupPlan') {
      var q = String((e.parameter && e.parameter.query) || '').trim();
      var clients = readClients_();
      var matches = filterClients_(clients, q);
      var txs = readTransactions_();
      return jsonResponse_({
        ok: true,
        clients: matches,
        transactions: txs.filter(function (t) {
          return matches.some(function (m) {
            return m.cardCode === t.cardCode;
          });
        }),
      });
    }

    return jsonResponse_(buildBootstrapPayload_());
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    initDatabase();

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var action = body.action || '';
    var payload = body.payload || {};

    if (action === 'registerClient') {
      return jsonResponse_(handleRegisterClient_(payload));
    }
    if (action === 'redeemLunch') {
      return jsonResponse_(handleRedeemLunch_(payload));
    }
    if (action === 'renewPlan') {
      return jsonResponse_(handleRenewPlan_(payload));
    }
    if (action === 'toggleBonusProtein') {
      return jsonResponse_(handleToggleBonusProtein_(payload));
    }
    if (action === 'saveDailyMenu') {
      return jsonResponse_(handleSaveDailyMenu_(payload));
    }
    if (action === 'createOrder') {
      return jsonResponse_(handleCreateOrder_(payload));
    }
    if (action === 'updateOrderStatus') {
      return jsonResponse_(handleUpdateOrderStatus_(payload));
    }
    if (action === 'deductOrderFromPlan') {
      return jsonResponse_(handleDeductOrderFromPlan_(payload));
    }
    if (action === 'saveExpense') {
      return jsonResponse_(handleSaveExpense_(payload));
    }
    if (action === 'toggleExpenseStatus') {
      return jsonResponse_(handleToggleExpenseStatus_(payload));
    }
    if (action === 'deleteExpense') {
      return jsonResponse_(handleDeleteExpense_(payload));
    }
    if (action === 'updateConfig') {
      return jsonResponse_(handleUpdateConfig_(payload));
    }

    return jsonResponse_({ ok: false, error: 'Acción no reconocida: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

function buildBootstrapPayload_() {
  var clients = readClients_();
  var transactions = readTransactions_();
  var menuData = readLatestMenu_();
  var orders = readOrders_();
  var expenses = readExpenses_();
  var settings = readConfig_();

  return {
    ok: true,
    clients: clients,
    transactions: transactions.slice(0, 120),
    dailyMenu: menuData.dailyMenu,
    presets: menuData.presets,
    orders: orders.slice(0, 120),
    expenses: expenses.slice(0, 200),
    settings: settings,
  };
}

function readClients_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[1]) continue;
    list.push({
      id: String(r[0]),
      cardCode: String(r[1]).toUpperCase(),
      name: String(r[2]),
      phone: String(r[3]),
      totalLunches: Number(r[4]) || 10,
      remainingLunches: Number(r[5]) || 0,
      bonusProteinAvailable: r[6] === true || String(r[6]).toUpperCase() === 'TRUE' || String(r[6]) === 'SI',
      status: String(r[7] || 'activo'),
      createdAt: String(r[8]),
      updatedAt: String(r[9]),
      notes: String(r[10] || ''),
      address: String(r[11] || ''),
    });
  }
  return list;
}

function readTransactions_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      timestamp: String(r[1]),
      cardCode: String(r[2]),
      clientName: String(r[3]),
      type: String(r[4]),
      delta: Number(r[5]) || 0,
      balanceAfter: Number(r[6]) || 0,
      note: String(r[7] || ''),
      orderId: String(r[8] || ''),
    });
  }
  return list;
}

function readLatestMenu_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return { dailyMenu: null, presets: null };
  }
  var r = sheet.getRange(lastRow, 1, 1, 11).getValues()[0];
  return {
    dailyMenu: {
      dateISO: String(r[0]),
      publishedAt: String(r[1]),
      preparedTime: String(r[2] || '09:00'),
      soupOrCream: safeParseJSON_(r[3], []),
      bases: safeParseJSON_(r[4], []),
      proteins: safeParseJSON_(r[5], []),
      sides: safeParseJSON_(r[6], []),
      salads: safeParseJSON_(r[7], []),
      juices: safeParseJSON_(r[8], []),
      notes: String(r[9] || ''),
    },
    presets: safeParseJSON_(r[10], null),
  };
}

function readOrders_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      orderCode: String(r[1]),
      createdAt: String(r[2]),
      deliveryTime: String(r[3]),
      customerName: String(r[4]),
      customerPhone: String(r[5]),
      deliveryAddress: String(r[6]),
      deliveryNeighborhood: String(r[7]),
      items: safeParseJSON_(r[8], []),
      totalCOP: Number(r[9]) || 0,
      paymentMethod: String(r[10] || 'efectivo'),
      planCardCode: String(r[11] || ''),
      planDeducted: r[12] === true || String(r[12]).toUpperCase() === 'TRUE' || String(r[12]) === 'SI',
      status: String(r[13] || 'pendiente'),
      notes: String(r[14] || ''),
    });
  }
  return list;
}

function readExpenses_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  if (!sheet) return [];
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      dateISO: String(r[1]),
      category: String(r[2] || 'gasto_diario'),
      description: String(r[3] || ''),
      amountCOP: Number(r[4]) || 0,
      dueDate: String(r[5] || '') || undefined,
      status: String(r[6] || 'pagado'),
      notes: String(r[7] || '') || undefined,
      createdAt: String(r[8] || ''),
    });
  }
  return list;
}

function readConfig_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  var cfg = {};
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0]) {
      cfg[String(rows[i][0])] = String(rows[i][1] || '');
    }
  }
  cfg.storeOpen = cfg.localAbierto !== 'false';
  cfg.bbvaKey = cfg.bbvaKey || '@bbva3147643790';
  cfg.nequiNumber = cfg.nequiNumber || '314 764 3790';
  cfg.showBbvaToClient = cfg.mostrarBbva !== 'false';
  cfg.showNequiToClient = cfg.mostrarNequi !== 'false';
  cfg.hideDefaultMenuCards = cfg.visualMenuHideDefaults === 'true';
  var chunkCount = Number(cfg.visualMenuChunks || 0);
  if (chunkCount > 0) {
    var joined = '';
    for (var c = 0; c < chunkCount; c++) {
      joined += cfg['visualMenu_' + c] || '';
    }
    var parsedSlots = safeParseJSON_(joined, null);
    if (parsedSlots) cfg.visualMenuSlots = parsedSlots;
  }
  return cfg;
}

function generateRandomCardCode_(existingRows) {
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var used = {};
  for (var r = 1; r < existingRows.length; r++) {
    if (existingRows[r][1]) {
      used[String(existingRows[r][1]).toUpperCase()] = true;
    }
  }
  for (var attempt = 0; attempt < 80; attempt++) {
    var digits = ('0000' + Math.floor(Math.random() * 10000)).slice(-4);
    var suffix = '';
    for (var k = 0; k < 3; k++) {
      suffix += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    var code = 'CAT-' + digits + '-' + suffix;
    if (!used[code]) return code;
  }
  return 'CAT-' + String(Date.now()).slice(-4) + '-CAT';
}

function handleRegisterClient_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var now = new Date().toISOString();
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  if (!cardCode) {
    cardCode = generateRandomCardCode_(rows);
  }
  var total = Number(payload.totalLunches) || 10;
  var remaining = payload.remainingLunches !== undefined ? Number(payload.remainingLunches) : total;
  var id = payload.id || 'cli-' + Date.now();
  var bonus = payload.bonusProteinAvailable !== false;

  sheet.appendRow([
    id,
    cardCode,
    String(payload.name || '').trim(),
    String(payload.phone || '').trim(),
    total,
    remaining,
    bonus,
    remaining > 0 ? 'activo' : 'agotado',
    now,
    now,
    String(payload.notes || ''),
    String(payload.address || '').trim(),
  ]);

  appendMovement_(cardCode, String(payload.name || ''), 'compra_plan', remaining, remaining, 'Activación Plan 10 Almuerzos ($179.900)', '');
  return buildBootstrapPayload_();
}

function handleRedeemLunch_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);
  var movementNote = useBonus ? 'Bowl más proteína extra' : String(payload.note || 'Bowl tradicional');
  var orderId = String(payload.orderId || '');

  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var currentSaldo = Number(rows[i][5]) || 0;
      if (currentSaldo < count) {
        return { ok: false, error: 'Saldo insuficiente en la tiquetera ' + cardCode };
      }
      var nextSaldo = currentSaldo - count;
      var now = new Date().toISOString();
      sheet.getRange(i + 1, 6).setValue(nextSaldo);
      if (useBonus) {
        sheet.getRange(i + 1, 7).setValue(false);
      }
      sheet.getRange(i + 1, 8).setValue(nextSaldo > 0 ? 'activo' : 'agotado');
      sheet.getRange(i + 1, 10).setValue(now);

      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'consumo',
        -count,
        nextSaldo,
        movementNote,
        orderId
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'No se encontró la tarjeta ' + cardCode };
}

function handleRenewPlan_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var addCount = Number(payload.addCount) || 10;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var newCardCode = String(payload.newCardCode || '').toUpperCase().trim();
      if (!newCardCode) {
        newCardCode = generateRandomCardCode_(rows);
      }
      var prevSaldo = Math.max(0, Number(rows[i][5]) || 0);
      var nextSaldo = prevSaldo + addCount;
      var now = new Date().toISOString();
      var holderName = String(rows[i][2] || '');
      var holderPhone = String(rows[i][3] || '');
      var holderNotes = String(rows[i][10] || '');
      var holderAddr = String(rows[i][11] || '');

      sheet.getRange(i + 1, 6).setValue(0);
      sheet.getRange(i + 1, 8).setValue('agotado');
      sheet.getRange(i + 1, 10).setValue(now);
      sheet.getRange(i + 1, 11).setValue('Renovada a nueva tarjeta ' + newCardCode);

      sheet.appendRow([
        'cli-' + Date.now(),
        newCardCode,
        holderName,
        holderPhone,
        nextSaldo,
        nextSaldo,
        true,
        'activo',
        now,
        now,
        holderNotes,
        holderAddr,
      ]);

      appendMovement_(newCardCode, holderName, 'renovacion', nextSaldo, nextSaldo, 'Renovación Plan +' + addCount + ' almuerzos ($179.900)', '');
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada: ' + cardCode };
}

function handleToggleBonusProtein_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var current = rows[i][6] === true || String(rows[i][6]).toUpperCase() === 'TRUE';
      var nextVal = !current;
      sheet.getRange(i + 1, 7).setValue(nextVal);
      sheet.getRange(i + 1, 10).setValue(new Date().toISOString());
      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'proteina_extra',
        0,
        Number(rows[i][5]) || 0,
        nextVal ? 'Proteína extra habilitada' : 'Bowl más proteína extra',
        ''
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada' };
}

function handleSaveDailyMenu_(payload) {
  var menu = payload.dailyMenu || {};
  var presets = payload.presets || null;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);

  sheet.appendRow([
    String(menu.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(menu.publishedAt || Utilities.formatDate(new Date(), 'America/Bogota', 'hh:mm a')),
    String(menu.preparedTime || '09:00'),
    JSON.stringify(menu.soupOrCream || []),
    JSON.stringify(menu.bases || []),
    JSON.stringify(menu.proteins || []),
    JSON.stringify(menu.sides || []),
    JSON.stringify(menu.salads || []),
    JSON.stringify(menu.juices || []),
    String(menu.notes || ''),
    presets ? JSON.stringify(presets) : '',
  ]);
  return buildBootstrapPayload_();
}

function handleCreateOrder_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var id = payload.id || 'ord-' + Date.now();
  var orderCode = payload.orderCode || 'PED-' + Math.floor(1000 + Math.random() * 8999);
  var now = payload.createdAt || new Date().toISOString();

  sheet.appendRow([
    id,
    orderCode,
    now,
    String(payload.deliveryTime || '12:30 p.m.'),
    String(payload.customerName || ''),
    String(payload.customerPhone || ''),
    String(payload.deliveryAddress || ''),
    String(payload.deliveryNeighborhood || ''),
    JSON.stringify(payload.items || []),
    Number(payload.totalCOP) || 0,
    String(payload.paymentMethod || 'efectivo'),
    String(payload.planCardCode || ''),
    Boolean(payload.planDeducted),
    String(payload.status || 'pendiente'),
    String(payload.notes || ''),
  ]);

  return buildBootstrapPayload_();
}

function handleUpdateOrderStatus_(payload) {
  var orderId = String(payload.orderId || '');
  var status = String(payload.status || 'pendiente');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      sheet.getRange(i + 1, 14).setValue(status);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Pedido no encontrado' };
}

function handleDeductOrderFromPlan_(payload) {
  var orderId = String(payload.orderId || '');
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);

  var redeemRes = handleRedeemLunch_({
    cardCode: cardCode,
    count: count,
    useBonusProtein: useBonus,
    note: useBonus ? 'Bowl más proteína extra' : 'Bowl tradicional',
    orderId: orderId,
  });
  if (!redeemRes.ok) return redeemRes;

  var orderSheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = orderSheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      orderSheet.getRange(i + 1, 13).setValue(true);
      break;
    }
  }
  return buildBootstrapPayload_();
}

function upsertConfigKey_(sheet, rows, key, val) {
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === key) {
      sheet.getRange(i + 1, 2).setValue(String(val));
      return;
    }
  }
  sheet.appendRow([key, String(val)]);
}

function handleSaveExpense_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var id = payload.id || 'exp-' + Date.now();
  var now = payload.createdAt || new Date().toISOString();
  sheet.appendRow([
    id,
    String(payload.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(payload.category || 'gasto_diario'),
    String(payload.description || ''),
    Number(payload.amountCOP) || 0,
    String(payload.dueDate || ''),
    String(payload.status || 'pagado'),
    String(payload.notes || ''),
    now,
  ]);
  return buildBootstrapPayload_();
}

function handleToggleExpenseStatus_(payload) {
  var expenseId = String(payload.expenseId || '');
  var status = String(payload.status || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      var next = status || (String(rows[i][6]) === 'pagado' ? 'pendiente' : 'pagado');
      sheet.getRange(i + 1, 7).setValue(next);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleDeleteExpense_(payload) {
  var expenseId = String(payload.expenseId || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      sheet.deleteRow(i + 1);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleUpdateConfig_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  if (payload.adminPin) {
    upsertConfigKey_(sheet, rows, 'adminPin', String(payload.adminPin));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.storeOpen !== undefined) {
    upsertConfigKey_(sheet, rows, 'localAbierto', payload.storeOpen ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.bbvaKey !== undefined) {
    upsertConfigKey_(sheet, rows, 'bbvaKey', String(payload.bbvaKey));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.nequiNumber !== undefined) {
    upsertConfigKey_(sheet, rows, 'nequiNumber', String(payload.nequiNumber));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showBbvaToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarBbva', payload.showBbvaToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showNequiToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarNequi', payload.showNequiToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.hideDefaultMenuCards !== undefined) {
    upsertConfigKey_(
      sheet,
      rows,
      'visualMenuHideDefaults',
      payload.hideDefaultMenuCards ? 'true' : 'false',
    );
    rows = sheet.getDataRange().getValues();
  }
  if (payload.visualMenuSlots !== undefined) {
    var jsonStr = JSON.stringify(payload.visualMenuSlots || []);
    var chunkSize = 45000;
    var totalChunks = Math.max(1, Math.ceil(jsonStr.length / chunkSize));
    if (totalChunks <= 40) {
      upsertConfigKey_(sheet, rows, 'visualMenuChunks', String(totalChunks));
      rows = sheet.getDataRange().getValues();
      for (var c = 0; c < totalChunks; c++) {
        upsertConfigKey_(
          sheet,
          rows,
          'visualMenu_' + c,
          jsonStr.slice(c * chunkSize, (c + 1) * chunkSize),
        );
        rows = sheet.getDataRange().getValues();
      }
    }
  }
  return buildBootstrapPayload_();
}

function appendMovement_(cardCode, clientName, type, delta, balanceAfter, note, orderId) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  sheet.appendRow([
    'tx-' + Date.now() + '-' + Math.floor(Math.random() * 999),
    new Date().toISOString(),
    cardCode,
    clientName,
    type,
    delta,
    balanceAfter,
    note,
    orderId || '',
  ]);
}

function filterClients_(clients, rawQuery) {
  var q = String(rawQuery || '').toLowerCase().trim();
  var digits = q.replace(/\\D/g, '');
  if (!q) return [];
  return clients.filter(function (c) {
    var byCode = c.cardCode.toLowerCase().indexOf(q) !== -1;
    var byName = c.name.toLowerCase().indexOf(q) !== -1;
    var byPhone = digits.length >= 3 && c.phone.replace(/\\D/g, '').indexOf(digits) !== -1;
    return byCode || byName || byPhone;
  });
}

function safeParseJSON_(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(String(str));
  } catch (e) {
    return fallback;
  }
}`),cn(!0),setTimeout(()=>cn(!1),2400)},className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium`,children:[(0,N.jsx)(ne,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:sn?`Copiado`:`Copiar codigo.gs`})]}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>{let e=new Blob([`/**
 * ============================================================================
 * CATATUMBO — BACKEND GOOGLE APPS SCRIPT (codigo.gs)
 * ============================================================================
 * Dirección: Cra. 9a #61-27, Bogotá | Teléfono: 314 764 3790
 * Dominio destino: catatumbo.app (GitHub Pages / Vercel)
 *
 * INSTRUCCIONES DE INSTALACIÓN:
 * 1. Crea una Hoja de Cálculo vacía en Google Sheets (ej. "Catatumbo_Portal_DB").
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Borra el contenido actual y pega todo este código en codigo.gs.
 * 4. Guarda y ejecuta la función "initDatabase" una vez para crear las pestañas.
 * 5. Haz clic en "Implementar" -> "Nueva implementación" -> "Aplicación web".
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 6. Copia la URL terminada en /exec y pégala en el Panel Admin del portal.
 */

var SHEET_NAMES = {
  CLIENTS: 'Clientes_Planes',
  MOVEMENTS: 'Movimientos_Tiquetera',
  DAILY_MENU: 'Menu_Diario',
  ORDERS: 'Pedidos_Domicilio',
  EXPENSES: 'Gastos_Facturas',
  CONFIG: 'Configuracion',
};

function getSpreadsheet_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function ensureSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function initDatabase() {
  var ss = getSpreadsheet_();

  ensureSheet_(ss, SHEET_NAMES.CLIENTS, [
    'ID',
    'CodigoTarjeta',
    'Nombre',
    'Telefono',
    'TotalAlmuerzos',
    'SaldoDisponible',
    'ProteinaExtraDisponible',
    'Estado',
    'FechaCreacion',
    'UltimaActualizacion',
    'Notas',
    'Direccion',
  ]);

  ensureSheet_(ss, SHEET_NAMES.MOVEMENTS, [
    'ID',
    'FechaHora',
    'CodigoTarjeta',
    'NombreCliente',
    'Tipo',
    'Delta',
    'SaldoPosterior',
    'Nota',
    'PedidoID',
  ]);

  ensureSheet_(ss, SHEET_NAMES.DAILY_MENU, [
    'FechaISO',
    'PublicadoEn',
    'HoraPreparacion',
    'SopaCremaJSON',
    'BasesJSON',
    'ProteinasJSON',
    'AcompanamientosJSON',
    'EnsaladasJSON',
    'JugosJSON',
    'Notas',
    'PresetsJSON',
  ]);

  ensureSheet_(ss, SHEET_NAMES.ORDERS, [
    'ID',
    'CodigoPedido',
    'FechaHora',
    'HoraEntrega',
    'Nombre',
    'Telefono',
    'Direccion',
    'Barrio',
    'DetalleJSON',
    'TotalCOP',
    'MetodoPago',
    'CodigoPlan',
    'PlanDescontado',
    'Estado',
    'Notas',
  ]);

  ensureSheet_(ss, SHEET_NAMES.EXPENSES, [
    'ID',
    'FechaISO',
    'Categoria',
    'Descripcion',
    'MontoCOP',
    'FechaLimite',
    'Estado',
    'Notas',
    'FechaRegistro',
  ]);

  var cfgSheet = ensureSheet_(ss, SHEET_NAMES.CONFIG, ['Clave', 'Valor']);
  if (cfgSheet.getLastRow() <= 1) {
    cfgSheet.appendRow(['adminPin', '1990']);
    cfgSheet.appendRow(['localAbierto', 'true']);
    cfgSheet.appendRow(['bbvaKey', '@bbva3147643790']);
    cfgSheet.appendRow(['nequiNumber', '314 764 3790']);
    cfgSheet.appendRow(['mostrarBbva', 'true']);
    cfgSheet.appendRow(['mostrarNequi', 'true']);
    cfgSheet.appendRow(['restaurante', 'Catatumbo']);
    cfgSheet.appendRow(['direccion', 'Cra. 9a #61-27, Bogotá']);
    cfgSheet.appendRow(['telefono', '314 764 3790']);
  }

  return { ok: true, message: 'Base de datos Catatumbo inicializada.' };
}

function doGet(e) {
  try {
    initDatabase();
    var action = (e && e.parameter && e.parameter.action) || 'bootstrap';

    if (action === 'ping') {
      return jsonResponse_({
        ok: true,
        service: 'Catatumbo Google Sheets Backend',
        timestamp: new Date().toISOString(),
      });
    }

    if (action === 'lookupPlan') {
      var q = String((e.parameter && e.parameter.query) || '').trim();
      var clients = readClients_();
      var matches = filterClients_(clients, q);
      var txs = readTransactions_();
      return jsonResponse_({
        ok: true,
        clients: matches,
        transactions: txs.filter(function (t) {
          return matches.some(function (m) {
            return m.cardCode === t.cardCode;
          });
        }),
      });
    }

    return jsonResponse_(buildBootstrapPayload_());
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    initDatabase();

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var action = body.action || '';
    var payload = body.payload || {};

    if (action === 'registerClient') {
      return jsonResponse_(handleRegisterClient_(payload));
    }
    if (action === 'redeemLunch') {
      return jsonResponse_(handleRedeemLunch_(payload));
    }
    if (action === 'renewPlan') {
      return jsonResponse_(handleRenewPlan_(payload));
    }
    if (action === 'toggleBonusProtein') {
      return jsonResponse_(handleToggleBonusProtein_(payload));
    }
    if (action === 'saveDailyMenu') {
      return jsonResponse_(handleSaveDailyMenu_(payload));
    }
    if (action === 'createOrder') {
      return jsonResponse_(handleCreateOrder_(payload));
    }
    if (action === 'updateOrderStatus') {
      return jsonResponse_(handleUpdateOrderStatus_(payload));
    }
    if (action === 'deductOrderFromPlan') {
      return jsonResponse_(handleDeductOrderFromPlan_(payload));
    }
    if (action === 'saveExpense') {
      return jsonResponse_(handleSaveExpense_(payload));
    }
    if (action === 'toggleExpenseStatus') {
      return jsonResponse_(handleToggleExpenseStatus_(payload));
    }
    if (action === 'deleteExpense') {
      return jsonResponse_(handleDeleteExpense_(payload));
    }
    if (action === 'updateConfig') {
      return jsonResponse_(handleUpdateConfig_(payload));
    }

    return jsonResponse_({ ok: false, error: 'Acción no reconocida: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

function buildBootstrapPayload_() {
  var clients = readClients_();
  var transactions = readTransactions_();
  var menuData = readLatestMenu_();
  var orders = readOrders_();
  var expenses = readExpenses_();
  var settings = readConfig_();

  return {
    ok: true,
    clients: clients,
    transactions: transactions.slice(0, 120),
    dailyMenu: menuData.dailyMenu,
    presets: menuData.presets,
    orders: orders.slice(0, 120),
    expenses: expenses.slice(0, 200),
    settings: settings,
  };
}

function readClients_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[1]) continue;
    list.push({
      id: String(r[0]),
      cardCode: String(r[1]).toUpperCase(),
      name: String(r[2]),
      phone: String(r[3]),
      totalLunches: Number(r[4]) || 10,
      remainingLunches: Number(r[5]) || 0,
      bonusProteinAvailable: r[6] === true || String(r[6]).toUpperCase() === 'TRUE' || String(r[6]) === 'SI',
      status: String(r[7] || 'activo'),
      createdAt: String(r[8]),
      updatedAt: String(r[9]),
      notes: String(r[10] || ''),
      address: String(r[11] || ''),
    });
  }
  return list;
}

function readTransactions_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      timestamp: String(r[1]),
      cardCode: String(r[2]),
      clientName: String(r[3]),
      type: String(r[4]),
      delta: Number(r[5]) || 0,
      balanceAfter: Number(r[6]) || 0,
      note: String(r[7] || ''),
      orderId: String(r[8] || ''),
    });
  }
  return list;
}

function readLatestMenu_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return { dailyMenu: null, presets: null };
  }
  var r = sheet.getRange(lastRow, 1, 1, 11).getValues()[0];
  return {
    dailyMenu: {
      dateISO: String(r[0]),
      publishedAt: String(r[1]),
      preparedTime: String(r[2] || '09:00'),
      soupOrCream: safeParseJSON_(r[3], []),
      bases: safeParseJSON_(r[4], []),
      proteins: safeParseJSON_(r[5], []),
      sides: safeParseJSON_(r[6], []),
      salads: safeParseJSON_(r[7], []),
      juices: safeParseJSON_(r[8], []),
      notes: String(r[9] || ''),
    },
    presets: safeParseJSON_(r[10], null),
  };
}

function readOrders_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      orderCode: String(r[1]),
      createdAt: String(r[2]),
      deliveryTime: String(r[3]),
      customerName: String(r[4]),
      customerPhone: String(r[5]),
      deliveryAddress: String(r[6]),
      deliveryNeighborhood: String(r[7]),
      items: safeParseJSON_(r[8], []),
      totalCOP: Number(r[9]) || 0,
      paymentMethod: String(r[10] || 'efectivo'),
      planCardCode: String(r[11] || ''),
      planDeducted: r[12] === true || String(r[12]).toUpperCase() === 'TRUE' || String(r[12]) === 'SI',
      status: String(r[13] || 'pendiente'),
      notes: String(r[14] || ''),
    });
  }
  return list;
}

function readExpenses_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  if (!sheet) return [];
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      dateISO: String(r[1]),
      category: String(r[2] || 'gasto_diario'),
      description: String(r[3] || ''),
      amountCOP: Number(r[4]) || 0,
      dueDate: String(r[5] || '') || undefined,
      status: String(r[6] || 'pagado'),
      notes: String(r[7] || '') || undefined,
      createdAt: String(r[8] || ''),
    });
  }
  return list;
}

function readConfig_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  var cfg = {};
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0]) {
      cfg[String(rows[i][0])] = String(rows[i][1] || '');
    }
  }
  cfg.storeOpen = cfg.localAbierto !== 'false';
  cfg.bbvaKey = cfg.bbvaKey || '@bbva3147643790';
  cfg.nequiNumber = cfg.nequiNumber || '314 764 3790';
  cfg.showBbvaToClient = cfg.mostrarBbva !== 'false';
  cfg.showNequiToClient = cfg.mostrarNequi !== 'false';
  cfg.hideDefaultMenuCards = cfg.visualMenuHideDefaults === 'true';
  var chunkCount = Number(cfg.visualMenuChunks || 0);
  if (chunkCount > 0) {
    var joined = '';
    for (var c = 0; c < chunkCount; c++) {
      joined += cfg['visualMenu_' + c] || '';
    }
    var parsedSlots = safeParseJSON_(joined, null);
    if (parsedSlots) cfg.visualMenuSlots = parsedSlots;
  }
  return cfg;
}

function generateRandomCardCode_(existingRows) {
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var used = {};
  for (var r = 1; r < existingRows.length; r++) {
    if (existingRows[r][1]) {
      used[String(existingRows[r][1]).toUpperCase()] = true;
    }
  }
  for (var attempt = 0; attempt < 80; attempt++) {
    var digits = ('0000' + Math.floor(Math.random() * 10000)).slice(-4);
    var suffix = '';
    for (var k = 0; k < 3; k++) {
      suffix += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    var code = 'CAT-' + digits + '-' + suffix;
    if (!used[code]) return code;
  }
  return 'CAT-' + String(Date.now()).slice(-4) + '-CAT';
}

function handleRegisterClient_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var now = new Date().toISOString();
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  if (!cardCode) {
    cardCode = generateRandomCardCode_(rows);
  }
  var total = Number(payload.totalLunches) || 10;
  var remaining = payload.remainingLunches !== undefined ? Number(payload.remainingLunches) : total;
  var id = payload.id || 'cli-' + Date.now();
  var bonus = payload.bonusProteinAvailable !== false;

  sheet.appendRow([
    id,
    cardCode,
    String(payload.name || '').trim(),
    String(payload.phone || '').trim(),
    total,
    remaining,
    bonus,
    remaining > 0 ? 'activo' : 'agotado',
    now,
    now,
    String(payload.notes || ''),
    String(payload.address || '').trim(),
  ]);

  appendMovement_(cardCode, String(payload.name || ''), 'compra_plan', remaining, remaining, 'Activación Plan 10 Almuerzos ($179.900)', '');
  return buildBootstrapPayload_();
}

function handleRedeemLunch_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);
  var movementNote = useBonus ? 'Bowl más proteína extra' : String(payload.note || 'Bowl tradicional');
  var orderId = String(payload.orderId || '');

  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var currentSaldo = Number(rows[i][5]) || 0;
      if (currentSaldo < count) {
        return { ok: false, error: 'Saldo insuficiente en la tiquetera ' + cardCode };
      }
      var nextSaldo = currentSaldo - count;
      var now = new Date().toISOString();
      sheet.getRange(i + 1, 6).setValue(nextSaldo);
      if (useBonus) {
        sheet.getRange(i + 1, 7).setValue(false);
      }
      sheet.getRange(i + 1, 8).setValue(nextSaldo > 0 ? 'activo' : 'agotado');
      sheet.getRange(i + 1, 10).setValue(now);

      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'consumo',
        -count,
        nextSaldo,
        movementNote,
        orderId
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'No se encontró la tarjeta ' + cardCode };
}

function handleRenewPlan_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var addCount = Number(payload.addCount) || 10;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var newCardCode = String(payload.newCardCode || '').toUpperCase().trim();
      if (!newCardCode) {
        newCardCode = generateRandomCardCode_(rows);
      }
      var prevSaldo = Math.max(0, Number(rows[i][5]) || 0);
      var nextSaldo = prevSaldo + addCount;
      var now = new Date().toISOString();
      var holderName = String(rows[i][2] || '');
      var holderPhone = String(rows[i][3] || '');
      var holderNotes = String(rows[i][10] || '');
      var holderAddr = String(rows[i][11] || '');

      sheet.getRange(i + 1, 6).setValue(0);
      sheet.getRange(i + 1, 8).setValue('agotado');
      sheet.getRange(i + 1, 10).setValue(now);
      sheet.getRange(i + 1, 11).setValue('Renovada a nueva tarjeta ' + newCardCode);

      sheet.appendRow([
        'cli-' + Date.now(),
        newCardCode,
        holderName,
        holderPhone,
        nextSaldo,
        nextSaldo,
        true,
        'activo',
        now,
        now,
        holderNotes,
        holderAddr,
      ]);

      appendMovement_(newCardCode, holderName, 'renovacion', nextSaldo, nextSaldo, 'Renovación Plan +' + addCount + ' almuerzos ($179.900)', '');
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada: ' + cardCode };
}

function handleToggleBonusProtein_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var current = rows[i][6] === true || String(rows[i][6]).toUpperCase() === 'TRUE';
      var nextVal = !current;
      sheet.getRange(i + 1, 7).setValue(nextVal);
      sheet.getRange(i + 1, 10).setValue(new Date().toISOString());
      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'proteina_extra',
        0,
        Number(rows[i][5]) || 0,
        nextVal ? 'Proteína extra habilitada' : 'Bowl más proteína extra',
        ''
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada' };
}

function handleSaveDailyMenu_(payload) {
  var menu = payload.dailyMenu || {};
  var presets = payload.presets || null;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);

  sheet.appendRow([
    String(menu.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(menu.publishedAt || Utilities.formatDate(new Date(), 'America/Bogota', 'hh:mm a')),
    String(menu.preparedTime || '09:00'),
    JSON.stringify(menu.soupOrCream || []),
    JSON.stringify(menu.bases || []),
    JSON.stringify(menu.proteins || []),
    JSON.stringify(menu.sides || []),
    JSON.stringify(menu.salads || []),
    JSON.stringify(menu.juices || []),
    String(menu.notes || ''),
    presets ? JSON.stringify(presets) : '',
  ]);
  return buildBootstrapPayload_();
}

function handleCreateOrder_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var id = payload.id || 'ord-' + Date.now();
  var orderCode = payload.orderCode || 'PED-' + Math.floor(1000 + Math.random() * 8999);
  var now = payload.createdAt || new Date().toISOString();

  sheet.appendRow([
    id,
    orderCode,
    now,
    String(payload.deliveryTime || '12:30 p.m.'),
    String(payload.customerName || ''),
    String(payload.customerPhone || ''),
    String(payload.deliveryAddress || ''),
    String(payload.deliveryNeighborhood || ''),
    JSON.stringify(payload.items || []),
    Number(payload.totalCOP) || 0,
    String(payload.paymentMethod || 'efectivo'),
    String(payload.planCardCode || ''),
    Boolean(payload.planDeducted),
    String(payload.status || 'pendiente'),
    String(payload.notes || ''),
  ]);

  return buildBootstrapPayload_();
}

function handleUpdateOrderStatus_(payload) {
  var orderId = String(payload.orderId || '');
  var status = String(payload.status || 'pendiente');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      sheet.getRange(i + 1, 14).setValue(status);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Pedido no encontrado' };
}

function handleDeductOrderFromPlan_(payload) {
  var orderId = String(payload.orderId || '');
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);

  var redeemRes = handleRedeemLunch_({
    cardCode: cardCode,
    count: count,
    useBonusProtein: useBonus,
    note: useBonus ? 'Bowl más proteína extra' : 'Bowl tradicional',
    orderId: orderId,
  });
  if (!redeemRes.ok) return redeemRes;

  var orderSheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = orderSheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      orderSheet.getRange(i + 1, 13).setValue(true);
      break;
    }
  }
  return buildBootstrapPayload_();
}

function upsertConfigKey_(sheet, rows, key, val) {
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === key) {
      sheet.getRange(i + 1, 2).setValue(String(val));
      return;
    }
  }
  sheet.appendRow([key, String(val)]);
}

function handleSaveExpense_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var id = payload.id || 'exp-' + Date.now();
  var now = payload.createdAt || new Date().toISOString();
  sheet.appendRow([
    id,
    String(payload.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(payload.category || 'gasto_diario'),
    String(payload.description || ''),
    Number(payload.amountCOP) || 0,
    String(payload.dueDate || ''),
    String(payload.status || 'pagado'),
    String(payload.notes || ''),
    now,
  ]);
  return buildBootstrapPayload_();
}

function handleToggleExpenseStatus_(payload) {
  var expenseId = String(payload.expenseId || '');
  var status = String(payload.status || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      var next = status || (String(rows[i][6]) === 'pagado' ? 'pendiente' : 'pagado');
      sheet.getRange(i + 1, 7).setValue(next);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleDeleteExpense_(payload) {
  var expenseId = String(payload.expenseId || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      sheet.deleteRow(i + 1);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleUpdateConfig_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  if (payload.adminPin) {
    upsertConfigKey_(sheet, rows, 'adminPin', String(payload.adminPin));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.storeOpen !== undefined) {
    upsertConfigKey_(sheet, rows, 'localAbierto', payload.storeOpen ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.bbvaKey !== undefined) {
    upsertConfigKey_(sheet, rows, 'bbvaKey', String(payload.bbvaKey));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.nequiNumber !== undefined) {
    upsertConfigKey_(sheet, rows, 'nequiNumber', String(payload.nequiNumber));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showBbvaToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarBbva', payload.showBbvaToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showNequiToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarNequi', payload.showNequiToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.hideDefaultMenuCards !== undefined) {
    upsertConfigKey_(
      sheet,
      rows,
      'visualMenuHideDefaults',
      payload.hideDefaultMenuCards ? 'true' : 'false',
    );
    rows = sheet.getDataRange().getValues();
  }
  if (payload.visualMenuSlots !== undefined) {
    var jsonStr = JSON.stringify(payload.visualMenuSlots || []);
    var chunkSize = 45000;
    var totalChunks = Math.max(1, Math.ceil(jsonStr.length / chunkSize));
    if (totalChunks <= 40) {
      upsertConfigKey_(sheet, rows, 'visualMenuChunks', String(totalChunks));
      rows = sheet.getDataRange().getValues();
      for (var c = 0; c < totalChunks; c++) {
        upsertConfigKey_(
          sheet,
          rows,
          'visualMenu_' + c,
          jsonStr.slice(c * chunkSize, (c + 1) * chunkSize),
        );
        rows = sheet.getDataRange().getValues();
      }
    }
  }
  return buildBootstrapPayload_();
}

function appendMovement_(cardCode, clientName, type, delta, balanceAfter, note, orderId) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  sheet.appendRow([
    'tx-' + Date.now() + '-' + Math.floor(Math.random() * 999),
    new Date().toISOString(),
    cardCode,
    clientName,
    type,
    delta,
    balanceAfter,
    note,
    orderId || '',
  ]);
}

function filterClients_(clients, rawQuery) {
  var q = String(rawQuery || '').toLowerCase().trim();
  var digits = q.replace(/\\D/g, '');
  if (!q) return [];
  return clients.filter(function (c) {
    var byCode = c.cardCode.toLowerCase().indexOf(q) !== -1;
    var byName = c.name.toLowerCase().indexOf(q) !== -1;
    var byPhone = digits.length >= 3 && c.phone.replace(/\\D/g, '').indexOf(digits) !== -1;
    return byCode || byName || byPhone;
  });
}

function safeParseJSON_(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(String(str));
  } catch (e) {
    return fallback;
  }
}`],{type:`text/plain;charset=utf-8`}),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=`codigo.gs`,n.click(),URL.revokeObjectURL(t)},className:`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-xs font-semibold`,children:[(0,N.jsx)(re,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:`Descargar`})]})]})]}),(0,N.jsx)(`pre`,{className:`text-[11px] leading-relaxed font-mono-tabular text-stone-200 overflow-x-auto max-h-[540px] bg-black/30 rounded-lg p-4`,children:`/**
 * ============================================================================
 * CATATUMBO — BACKEND GOOGLE APPS SCRIPT (codigo.gs)
 * ============================================================================
 * Dirección: Cra. 9a #61-27, Bogotá | Teléfono: 314 764 3790
 * Dominio destino: catatumbo.app (GitHub Pages / Vercel)
 *
 * INSTRUCCIONES DE INSTALACIÓN:
 * 1. Crea una Hoja de Cálculo vacía en Google Sheets (ej. "Catatumbo_Portal_DB").
 * 2. Ve a Extensiones -> Apps Script.
 * 3. Borra el contenido actual y pega todo este código en codigo.gs.
 * 4. Guarda y ejecuta la función "initDatabase" una vez para crear las pestañas.
 * 5. Haz clic en "Implementar" -> "Nueva implementación" -> "Aplicación web".
 *    - Ejecutar como: "Yo"
 *    - Quién tiene acceso: "Cualquier persona"
 * 6. Copia la URL terminada en /exec y pégala en el Panel Admin del portal.
 */

var SHEET_NAMES = {
  CLIENTS: 'Clientes_Planes',
  MOVEMENTS: 'Movimientos_Tiquetera',
  DAILY_MENU: 'Menu_Diario',
  ORDERS: 'Pedidos_Domicilio',
  EXPENSES: 'Gastos_Facturas',
  CONFIG: 'Configuracion',
};

function getSpreadsheet_() {
  return SpreadsheetApp.getActiveSpreadsheet();
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function ensureSheet_(ss, name, headers) {
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  } else if (sheet.getLastRow() === 0) {
    sheet.appendRow(headers);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function initDatabase() {
  var ss = getSpreadsheet_();

  ensureSheet_(ss, SHEET_NAMES.CLIENTS, [
    'ID',
    'CodigoTarjeta',
    'Nombre',
    'Telefono',
    'TotalAlmuerzos',
    'SaldoDisponible',
    'ProteinaExtraDisponible',
    'Estado',
    'FechaCreacion',
    'UltimaActualizacion',
    'Notas',
    'Direccion',
  ]);

  ensureSheet_(ss, SHEET_NAMES.MOVEMENTS, [
    'ID',
    'FechaHora',
    'CodigoTarjeta',
    'NombreCliente',
    'Tipo',
    'Delta',
    'SaldoPosterior',
    'Nota',
    'PedidoID',
  ]);

  ensureSheet_(ss, SHEET_NAMES.DAILY_MENU, [
    'FechaISO',
    'PublicadoEn',
    'HoraPreparacion',
    'SopaCremaJSON',
    'BasesJSON',
    'ProteinasJSON',
    'AcompanamientosJSON',
    'EnsaladasJSON',
    'JugosJSON',
    'Notas',
    'PresetsJSON',
  ]);

  ensureSheet_(ss, SHEET_NAMES.ORDERS, [
    'ID',
    'CodigoPedido',
    'FechaHora',
    'HoraEntrega',
    'Nombre',
    'Telefono',
    'Direccion',
    'Barrio',
    'DetalleJSON',
    'TotalCOP',
    'MetodoPago',
    'CodigoPlan',
    'PlanDescontado',
    'Estado',
    'Notas',
  ]);

  ensureSheet_(ss, SHEET_NAMES.EXPENSES, [
    'ID',
    'FechaISO',
    'Categoria',
    'Descripcion',
    'MontoCOP',
    'FechaLimite',
    'Estado',
    'Notas',
    'FechaRegistro',
  ]);

  var cfgSheet = ensureSheet_(ss, SHEET_NAMES.CONFIG, ['Clave', 'Valor']);
  if (cfgSheet.getLastRow() <= 1) {
    cfgSheet.appendRow(['adminPin', '1990']);
    cfgSheet.appendRow(['localAbierto', 'true']);
    cfgSheet.appendRow(['bbvaKey', '@bbva3147643790']);
    cfgSheet.appendRow(['nequiNumber', '314 764 3790']);
    cfgSheet.appendRow(['mostrarBbva', 'true']);
    cfgSheet.appendRow(['mostrarNequi', 'true']);
    cfgSheet.appendRow(['restaurante', 'Catatumbo']);
    cfgSheet.appendRow(['direccion', 'Cra. 9a #61-27, Bogotá']);
    cfgSheet.appendRow(['telefono', '314 764 3790']);
  }

  return { ok: true, message: 'Base de datos Catatumbo inicializada.' };
}

function doGet(e) {
  try {
    initDatabase();
    var action = (e && e.parameter && e.parameter.action) || 'bootstrap';

    if (action === 'ping') {
      return jsonResponse_({
        ok: true,
        service: 'Catatumbo Google Sheets Backend',
        timestamp: new Date().toISOString(),
      });
    }

    if (action === 'lookupPlan') {
      var q = String((e.parameter && e.parameter.query) || '').trim();
      var clients = readClients_();
      var matches = filterClients_(clients, q);
      var txs = readTransactions_();
      return jsonResponse_({
        ok: true,
        clients: matches,
        transactions: txs.filter(function (t) {
          return matches.some(function (m) {
            return m.cardCode === t.cardCode;
          });
        }),
      });
    }

    return jsonResponse_(buildBootstrapPayload_());
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  }
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(12000);
    initDatabase();

    var raw = e && e.postData && e.postData.contents ? e.postData.contents : '{}';
    var body = JSON.parse(raw);
    var action = body.action || '';
    var payload = body.payload || {};

    if (action === 'registerClient') {
      return jsonResponse_(handleRegisterClient_(payload));
    }
    if (action === 'redeemLunch') {
      return jsonResponse_(handleRedeemLunch_(payload));
    }
    if (action === 'renewPlan') {
      return jsonResponse_(handleRenewPlan_(payload));
    }
    if (action === 'toggleBonusProtein') {
      return jsonResponse_(handleToggleBonusProtein_(payload));
    }
    if (action === 'saveDailyMenu') {
      return jsonResponse_(handleSaveDailyMenu_(payload));
    }
    if (action === 'createOrder') {
      return jsonResponse_(handleCreateOrder_(payload));
    }
    if (action === 'updateOrderStatus') {
      return jsonResponse_(handleUpdateOrderStatus_(payload));
    }
    if (action === 'deductOrderFromPlan') {
      return jsonResponse_(handleDeductOrderFromPlan_(payload));
    }
    if (action === 'saveExpense') {
      return jsonResponse_(handleSaveExpense_(payload));
    }
    if (action === 'toggleExpenseStatus') {
      return jsonResponse_(handleToggleExpenseStatus_(payload));
    }
    if (action === 'deleteExpense') {
      return jsonResponse_(handleDeleteExpense_(payload));
    }
    if (action === 'updateConfig') {
      return jsonResponse_(handleUpdateConfig_(payload));
    }

    return jsonResponse_({ ok: false, error: 'Acción no reconocida: ' + action });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message || String(err) });
  } finally {
    try {
      lock.releaseLock();
    } catch (ignore) {}
  }
}

function buildBootstrapPayload_() {
  var clients = readClients_();
  var transactions = readTransactions_();
  var menuData = readLatestMenu_();
  var orders = readOrders_();
  var expenses = readExpenses_();
  var settings = readConfig_();

  return {
    ok: true,
    clients: clients,
    transactions: transactions.slice(0, 120),
    dailyMenu: menuData.dailyMenu,
    presets: menuData.presets,
    orders: orders.slice(0, 120),
    expenses: expenses.slice(0, 200),
    settings: settings,
  };
}

function readClients_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = 1; i < rows.length; i++) {
    var r = rows[i];
    if (!r[1]) continue;
    list.push({
      id: String(r[0]),
      cardCode: String(r[1]).toUpperCase(),
      name: String(r[2]),
      phone: String(r[3]),
      totalLunches: Number(r[4]) || 10,
      remainingLunches: Number(r[5]) || 0,
      bonusProteinAvailable: r[6] === true || String(r[6]).toUpperCase() === 'TRUE' || String(r[6]) === 'SI',
      status: String(r[7] || 'activo'),
      createdAt: String(r[8]),
      updatedAt: String(r[9]),
      notes: String(r[10] || ''),
      address: String(r[11] || ''),
    });
  }
  return list;
}

function readTransactions_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      timestamp: String(r[1]),
      cardCode: String(r[2]),
      clientName: String(r[3]),
      type: String(r[4]),
      delta: Number(r[5]) || 0,
      balanceAfter: Number(r[6]) || 0,
      note: String(r[7] || ''),
      orderId: String(r[8] || ''),
    });
  }
  return list;
}

function readLatestMenu_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) {
    return { dailyMenu: null, presets: null };
  }
  var r = sheet.getRange(lastRow, 1, 1, 11).getValues()[0];
  return {
    dailyMenu: {
      dateISO: String(r[0]),
      publishedAt: String(r[1]),
      preparedTime: String(r[2] || '09:00'),
      soupOrCream: safeParseJSON_(r[3], []),
      bases: safeParseJSON_(r[4], []),
      proteins: safeParseJSON_(r[5], []),
      sides: safeParseJSON_(r[6], []),
      salads: safeParseJSON_(r[7], []),
      juices: safeParseJSON_(r[8], []),
      notes: String(r[9] || ''),
    },
    presets: safeParseJSON_(r[10], null),
  };
}

function readOrders_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      orderCode: String(r[1]),
      createdAt: String(r[2]),
      deliveryTime: String(r[3]),
      customerName: String(r[4]),
      customerPhone: String(r[5]),
      deliveryAddress: String(r[6]),
      deliveryNeighborhood: String(r[7]),
      items: safeParseJSON_(r[8], []),
      totalCOP: Number(r[9]) || 0,
      paymentMethod: String(r[10] || 'efectivo'),
      planCardCode: String(r[11] || ''),
      planDeducted: r[12] === true || String(r[12]).toUpperCase() === 'TRUE' || String(r[12]) === 'SI',
      status: String(r[13] || 'pendiente'),
      notes: String(r[14] || ''),
    });
  }
  return list;
}

function readExpenses_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  if (!sheet) return [];
  var rows = sheet.getDataRange().getValues();
  var list = [];
  for (var i = rows.length - 1; i >= 1; i--) {
    var r = rows[i];
    if (!r[0]) continue;
    list.push({
      id: String(r[0]),
      dateISO: String(r[1]),
      category: String(r[2] || 'gasto_diario'),
      description: String(r[3] || ''),
      amountCOP: Number(r[4]) || 0,
      dueDate: String(r[5] || '') || undefined,
      status: String(r[6] || 'pagado'),
      notes: String(r[7] || '') || undefined,
      createdAt: String(r[8] || ''),
    });
  }
  return list;
}

function readConfig_() {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  var cfg = {};
  for (var i = 1; i < rows.length; i++) {
    if (rows[i][0]) {
      cfg[String(rows[i][0])] = String(rows[i][1] || '');
    }
  }
  cfg.storeOpen = cfg.localAbierto !== 'false';
  cfg.bbvaKey = cfg.bbvaKey || '@bbva3147643790';
  cfg.nequiNumber = cfg.nequiNumber || '314 764 3790';
  cfg.showBbvaToClient = cfg.mostrarBbva !== 'false';
  cfg.showNequiToClient = cfg.mostrarNequi !== 'false';
  cfg.hideDefaultMenuCards = cfg.visualMenuHideDefaults === 'true';
  var chunkCount = Number(cfg.visualMenuChunks || 0);
  if (chunkCount > 0) {
    var joined = '';
    for (var c = 0; c < chunkCount; c++) {
      joined += cfg['visualMenu_' + c] || '';
    }
    var parsedSlots = safeParseJSON_(joined, null);
    if (parsedSlots) cfg.visualMenuSlots = parsedSlots;
  }
  return cfg;
}

function generateRandomCardCode_(existingRows) {
  var letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var used = {};
  for (var r = 1; r < existingRows.length; r++) {
    if (existingRows[r][1]) {
      used[String(existingRows[r][1]).toUpperCase()] = true;
    }
  }
  for (var attempt = 0; attempt < 80; attempt++) {
    var digits = ('0000' + Math.floor(Math.random() * 10000)).slice(-4);
    var suffix = '';
    for (var k = 0; k < 3; k++) {
      suffix += letters.charAt(Math.floor(Math.random() * letters.length));
    }
    var code = 'CAT-' + digits + '-' + suffix;
    if (!used[code]) return code;
  }
  return 'CAT-' + String(Date.now()).slice(-4) + '-CAT';
}

function handleRegisterClient_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  var now = new Date().toISOString();
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  if (!cardCode) {
    cardCode = generateRandomCardCode_(rows);
  }
  var total = Number(payload.totalLunches) || 10;
  var remaining = payload.remainingLunches !== undefined ? Number(payload.remainingLunches) : total;
  var id = payload.id || 'cli-' + Date.now();
  var bonus = payload.bonusProteinAvailable !== false;

  sheet.appendRow([
    id,
    cardCode,
    String(payload.name || '').trim(),
    String(payload.phone || '').trim(),
    total,
    remaining,
    bonus,
    remaining > 0 ? 'activo' : 'agotado',
    now,
    now,
    String(payload.notes || ''),
    String(payload.address || '').trim(),
  ]);

  appendMovement_(cardCode, String(payload.name || ''), 'compra_plan', remaining, remaining, 'Activación Plan 10 Almuerzos ($179.900)', '');
  return buildBootstrapPayload_();
}

function handleRedeemLunch_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);
  var movementNote = useBonus ? 'Bowl más proteína extra' : String(payload.note || 'Bowl tradicional');
  var orderId = String(payload.orderId || '');

  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var currentSaldo = Number(rows[i][5]) || 0;
      if (currentSaldo < count) {
        return { ok: false, error: 'Saldo insuficiente en la tiquetera ' + cardCode };
      }
      var nextSaldo = currentSaldo - count;
      var now = new Date().toISOString();
      sheet.getRange(i + 1, 6).setValue(nextSaldo);
      if (useBonus) {
        sheet.getRange(i + 1, 7).setValue(false);
      }
      sheet.getRange(i + 1, 8).setValue(nextSaldo > 0 ? 'activo' : 'agotado');
      sheet.getRange(i + 1, 10).setValue(now);

      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'consumo',
        -count,
        nextSaldo,
        movementNote,
        orderId
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'No se encontró la tarjeta ' + cardCode };
}

function handleRenewPlan_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var addCount = Number(payload.addCount) || 10;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();

  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var newCardCode = String(payload.newCardCode || '').toUpperCase().trim();
      if (!newCardCode) {
        newCardCode = generateRandomCardCode_(rows);
      }
      var prevSaldo = Math.max(0, Number(rows[i][5]) || 0);
      var nextSaldo = prevSaldo + addCount;
      var now = new Date().toISOString();
      var holderName = String(rows[i][2] || '');
      var holderPhone = String(rows[i][3] || '');
      var holderNotes = String(rows[i][10] || '');
      var holderAddr = String(rows[i][11] || '');

      sheet.getRange(i + 1, 6).setValue(0);
      sheet.getRange(i + 1, 8).setValue('agotado');
      sheet.getRange(i + 1, 10).setValue(now);
      sheet.getRange(i + 1, 11).setValue('Renovada a nueva tarjeta ' + newCardCode);

      sheet.appendRow([
        'cli-' + Date.now(),
        newCardCode,
        holderName,
        holderPhone,
        nextSaldo,
        nextSaldo,
        true,
        'activo',
        now,
        now,
        holderNotes,
        holderAddr,
      ]);

      appendMovement_(newCardCode, holderName, 'renovacion', nextSaldo, nextSaldo, 'Renovación Plan +' + addCount + ' almuerzos ($179.900)', '');
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada: ' + cardCode };
}

function handleToggleBonusProtein_(payload) {
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CLIENTS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][1]).toUpperCase() === cardCode) {
      var current = rows[i][6] === true || String(rows[i][6]).toUpperCase() === 'TRUE';
      var nextVal = !current;
      sheet.getRange(i + 1, 7).setValue(nextVal);
      sheet.getRange(i + 1, 10).setValue(new Date().toISOString());
      appendMovement_(
        cardCode,
        String(rows[i][2]),
        'proteina_extra',
        0,
        Number(rows[i][5]) || 0,
        nextVal ? 'Proteína extra habilitada' : 'Bowl más proteína extra',
        ''
      );
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Tarjeta no encontrada' };
}

function handleSaveDailyMenu_(payload) {
  var menu = payload.dailyMenu || {};
  var presets = payload.presets || null;
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.DAILY_MENU);

  sheet.appendRow([
    String(menu.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(menu.publishedAt || Utilities.formatDate(new Date(), 'America/Bogota', 'hh:mm a')),
    String(menu.preparedTime || '09:00'),
    JSON.stringify(menu.soupOrCream || []),
    JSON.stringify(menu.bases || []),
    JSON.stringify(menu.proteins || []),
    JSON.stringify(menu.sides || []),
    JSON.stringify(menu.salads || []),
    JSON.stringify(menu.juices || []),
    String(menu.notes || ''),
    presets ? JSON.stringify(presets) : '',
  ]);
  return buildBootstrapPayload_();
}

function handleCreateOrder_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var id = payload.id || 'ord-' + Date.now();
  var orderCode = payload.orderCode || 'PED-' + Math.floor(1000 + Math.random() * 8999);
  var now = payload.createdAt || new Date().toISOString();

  sheet.appendRow([
    id,
    orderCode,
    now,
    String(payload.deliveryTime || '12:30 p.m.'),
    String(payload.customerName || ''),
    String(payload.customerPhone || ''),
    String(payload.deliveryAddress || ''),
    String(payload.deliveryNeighborhood || ''),
    JSON.stringify(payload.items || []),
    Number(payload.totalCOP) || 0,
    String(payload.paymentMethod || 'efectivo'),
    String(payload.planCardCode || ''),
    Boolean(payload.planDeducted),
    String(payload.status || 'pendiente'),
    String(payload.notes || ''),
  ]);

  return buildBootstrapPayload_();
}

function handleUpdateOrderStatus_(payload) {
  var orderId = String(payload.orderId || '');
  var status = String(payload.status || 'pendiente');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      sheet.getRange(i + 1, 14).setValue(status);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Pedido no encontrado' };
}

function handleDeductOrderFromPlan_(payload) {
  var orderId = String(payload.orderId || '');
  var cardCode = String(payload.cardCode || '').toUpperCase().trim();
  var count = Number(payload.count) || 1;
  var useBonus = Boolean(payload.useBonusProtein);

  var redeemRes = handleRedeemLunch_({
    cardCode: cardCode,
    count: count,
    useBonusProtein: useBonus,
    note: useBonus ? 'Bowl más proteína extra' : 'Bowl tradicional',
    orderId: orderId,
  });
  if (!redeemRes.ok) return redeemRes;

  var orderSheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.ORDERS);
  var rows = orderSheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === orderId || String(rows[i][1]) === orderId) {
      orderSheet.getRange(i + 1, 13).setValue(true);
      break;
    }
  }
  return buildBootstrapPayload_();
}

function upsertConfigKey_(sheet, rows, key, val) {
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === key) {
      sheet.getRange(i + 1, 2).setValue(String(val));
      return;
    }
  }
  sheet.appendRow([key, String(val)]);
}

function handleSaveExpense_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var id = payload.id || 'exp-' + Date.now();
  var now = payload.createdAt || new Date().toISOString();
  sheet.appendRow([
    id,
    String(payload.dateISO || Utilities.formatDate(new Date(), 'America/Bogota', 'yyyy-MM-dd')),
    String(payload.category || 'gasto_diario'),
    String(payload.description || ''),
    Number(payload.amountCOP) || 0,
    String(payload.dueDate || ''),
    String(payload.status || 'pagado'),
    String(payload.notes || ''),
    now,
  ]);
  return buildBootstrapPayload_();
}

function handleToggleExpenseStatus_(payload) {
  var expenseId = String(payload.expenseId || '');
  var status = String(payload.status || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      var next = status || (String(rows[i][6]) === 'pagado' ? 'pendiente' : 'pagado');
      sheet.getRange(i + 1, 7).setValue(next);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleDeleteExpense_(payload) {
  var expenseId = String(payload.expenseId || '');
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.EXPENSES);
  var rows = sheet.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (String(rows[i][0]) === expenseId) {
      sheet.deleteRow(i + 1);
      return buildBootstrapPayload_();
    }
  }
  return { ok: false, error: 'Registro no encontrado' };
}

function handleUpdateConfig_(payload) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.CONFIG);
  var rows = sheet.getDataRange().getValues();
  if (payload.adminPin) {
    upsertConfigKey_(sheet, rows, 'adminPin', String(payload.adminPin));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.storeOpen !== undefined) {
    upsertConfigKey_(sheet, rows, 'localAbierto', payload.storeOpen ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.bbvaKey !== undefined) {
    upsertConfigKey_(sheet, rows, 'bbvaKey', String(payload.bbvaKey));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.nequiNumber !== undefined) {
    upsertConfigKey_(sheet, rows, 'nequiNumber', String(payload.nequiNumber));
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showBbvaToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarBbva', payload.showBbvaToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.showNequiToClient !== undefined) {
    upsertConfigKey_(sheet, rows, 'mostrarNequi', payload.showNequiToClient ? 'true' : 'false');
    rows = sheet.getDataRange().getValues();
  }
  if (payload.hideDefaultMenuCards !== undefined) {
    upsertConfigKey_(
      sheet,
      rows,
      'visualMenuHideDefaults',
      payload.hideDefaultMenuCards ? 'true' : 'false',
    );
    rows = sheet.getDataRange().getValues();
  }
  if (payload.visualMenuSlots !== undefined) {
    var jsonStr = JSON.stringify(payload.visualMenuSlots || []);
    var chunkSize = 45000;
    var totalChunks = Math.max(1, Math.ceil(jsonStr.length / chunkSize));
    if (totalChunks <= 40) {
      upsertConfigKey_(sheet, rows, 'visualMenuChunks', String(totalChunks));
      rows = sheet.getDataRange().getValues();
      for (var c = 0; c < totalChunks; c++) {
        upsertConfigKey_(
          sheet,
          rows,
          'visualMenu_' + c,
          jsonStr.slice(c * chunkSize, (c + 1) * chunkSize),
        );
        rows = sheet.getDataRange().getValues();
      }
    }
  }
  return buildBootstrapPayload_();
}

function appendMovement_(cardCode, clientName, type, delta, balanceAfter, note, orderId) {
  var sheet = getSpreadsheet_().getSheetByName(SHEET_NAMES.MOVEMENTS);
  sheet.appendRow([
    'tx-' + Date.now() + '-' + Math.floor(Math.random() * 999),
    new Date().toISOString(),
    cardCode,
    clientName,
    type,
    delta,
    balanceAfter,
    note,
    orderId || '',
  ]);
}

function filterClients_(clients, rawQuery) {
  var q = String(rawQuery || '').toLowerCase().trim();
  var digits = q.replace(/\\D/g, '');
  if (!q) return [];
  return clients.filter(function (c) {
    var byCode = c.cardCode.toLowerCase().indexOf(q) !== -1;
    var byName = c.name.toLowerCase().indexOf(q) !== -1;
    var byPhone = digits.length >= 3 && c.phone.replace(/\\D/g, '').indexOf(digits) !== -1;
    return byCode || byName || byPhone;
  });
}

function safeParseJSON_(str, fallback) {
  if (!str) return fallback;
  try {
    return JSON.parse(String(str));
  } catch (e) {
    return fallback;
  }
}`}),(0,N.jsxs)(`div`,{className:`flex items-center justify-between text-xs text-stone-400 pt-1`,children:[(0,N.jsx)(`span`,{children:`Crea automáticamente 6 pestañas en Google Sheets.`}),(0,N.jsxs)(`a`,{href:`./deploy/codigo.gs`,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-1 text-[#EB6B1D] hover:underline`,children:[(0,N.jsx)(`span`,{children:`Abrir archivo directo`}),(0,N.jsx)(C,{className:`w-3 h-3`})]})]})]})]})]})}function ot({className:e=`h-7 w-auto`,boltColor:t=`#EB6B1D`}){return(0,N.jsxs)(`svg`,{viewBox:`0 0 250 42`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,className:e,role:`img`,"aria-label":`CATATUMBO`,children:[(0,N.jsx)(`path`,{d:`M27.5 13.8C25.3 11.7 22.6 10.6 19.6 10.6C13.7 10.6 9.5 14.9 9.5 21C9.5 27.1 13.7 31.4 19.6 31.4C22.7 31.4 25.4 30.2 27.6 28L31.4 31.7C28.3 34.8 24.3 36.4 19.4 36.4C10.5 36.4 4 29.8 4 21C4 12.2 10.5 5.6 19.4 5.6C24.2 5.6 28.2 7.2 31.2 10.2L27.5 13.8Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M44.5 6H50.5L62.2 35.8H56.2L53.7 29.2H41.3L38.8 35.8H32.8L44.5 6ZM43.1 24.2H51.9L47.5 12.6L43.1 24.2Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M59.5 8.5L83.2 5.2L82.2 10.8L73.5 11.8L70.2 19.4L76.4 18.8L68.4 31.2L73.2 30.6L61.2 41.4L65.4 27.2L60.2 27.8L66.2 12.8L59 13.6L59.5 8.5Z`,fill:t}),(0,N.jsx)(`path`,{d:`M87.2 6H93.2L104.9 35.8H98.9L96.4 29.2H84L81.5 35.8H75.5L87.2 6ZM85.8 24.2H94.6L90.2 12.6L85.8 24.2Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M104.5 6H128.5V11.2H119.3V35.8H113.7V11.2H104.5V6Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M132.5 6H138.1V23.8C138.1 28.5 140.8 31.4 145.1 31.4C149.4 31.4 152.1 28.5 152.1 23.8V6H157.7V24C157.7 31.7 152.6 36.4 145.1 36.4C137.6 36.4 132.5 31.7 132.5 24V6Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M164.2 6H170.3L179.5 22.8L188.7 6H194.8V35.8H189.3V15.4L180.9 30.5H178.1L169.7 15.4V35.8H164.2V6Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M201.8 6H213.6C219.4 6 223.1 9.1 223.1 13.7C223.1 16.8 221.3 19.2 218.4 20.2C222 21.1 224.2 23.9 224.2 27.6C224.2 32.7 220.2 35.8 213.9 35.8H201.8V6ZM207.4 18.4H212.9C215.9 18.4 217.6 16.9 217.6 14.5C217.6 12.1 215.9 10.8 212.9 10.8H207.4V18.4ZM207.4 31H213.5C216.9 31 218.7 29.5 218.7 26.8C218.7 24.1 216.8 22.7 213.5 22.7H207.4V31Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M236.8 5.6C244.6 5.6 250 11.9 250 21C250 30.1 244.6 36.4 236.8 36.4C229 36.4 223.6 30.1 223.6 21C223.6 11.9 229 5.6 236.8 5.6ZM236.8 10.6C232.1 10.6 229.1 14.9 229.1 21C229.1 27.1 232.1 31.4 236.8 31.4C241.5 31.4 244.5 27.1 244.5 21C244.5 14.9 241.5 10.6 236.8 10.6Z`,fill:`currentColor`})]})}function st({className:e=`w-64 sm:w-72 h-auto`}){return(0,N.jsxs)(`svg`,{viewBox:`0 0 320 185`,fill:`none`,xmlns:`http://www.w3.org/2000/svg`,className:e,role:`img`,"aria-label":`Emblema oficial CATATUMBO`,children:[(0,N.jsx)(`path`,{d:`M92 67C108 32 141 18 176 23C191 25 204 31 212 38`,stroke:`currentColor`,strokeWidth:`2.1`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M99 69C116 39 148 26 180 31C194 33 204 38 210 43`,stroke:`currentColor`,strokeWidth:`1.6`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M107 72C125 46 155 34 185 38`,stroke:`currentColor`,strokeWidth:`1.4`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M97 59C86 58 78 63 75 72C82 74 88 73 93 70`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,N.jsx)(`path`,{d:`M89 72C77 73 70 79 69 87C77 88 84 86 90 83`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,N.jsx)(`path`,{d:`M84 86C74 89 69 94 70 101C77 101 84 99 89 96`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`}),(0,N.jsx)(`path`,{d:`M204 29C209 24 217 25 220 31C221 35 218 39 213 40`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M89 98C93 58 126 36 164 36C205 36 235 64 236 102`,stroke:`currentColor`,strokeWidth:`4.2`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M116 86C125 77 132 69 138 60`,stroke:`currentColor`,strokeWidth:`2.8`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M138 92C151 79 162 66 171 53`,stroke:`currentColor`,strokeWidth:`2.8`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M167 93C179 81 190 69 198 58`,stroke:`currentColor`,strokeWidth:`2.8`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M192 92C201 84 208 76 213 69`,stroke:`currentColor`,strokeWidth:`2.6`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M113 66C116 62 119 59 122 57`,stroke:`currentColor`,strokeWidth:`2.4`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M142 68C145 64 148 61 151 58`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`}),(0,N.jsx)(`circle`,{cx:`111`,cy:`77`,r:`2.2`,fill:`currentColor`}),(0,N.jsx)(`circle`,{cx:`131`,cy:`83`,r:`2`,fill:`currentColor`}),(0,N.jsx)(`circle`,{cx:`159`,cy:`84`,r:`2.2`,fill:`currentColor`}),(0,N.jsx)(`circle`,{cx:`183`,cy:`65`,r:`1.9`,fill:`currentColor`}),(0,N.jsx)(`circle`,{cx:`206`,cy:`91`,r:`2.3`,fill:`currentColor`}),(0,N.jsx)(`circle`,{cx:`177`,cy:`91`,r:`1.8`,fill:`currentColor`}),(0,N.jsxs)(`g`,{transform:`translate(34, 102)`,children:[(0,N.jsx)(`path`,{d:`M27.5 13.8C25.3 11.7 22.6 10.6 19.6 10.6C13.7 10.6 9.5 14.9 9.5 21C9.5 27.1 13.7 31.4 19.6 31.4C22.7 31.4 25.4 30.2 27.6 28L31.4 31.7C28.3 34.8 24.3 36.4 19.4 36.4C10.5 36.4 4 29.8 4 21C4 12.2 10.5 5.6 19.4 5.6C24.2 5.6 28.2 7.2 31.2 10.2L27.5 13.8Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M44.5 6H50.5L62.2 35.8H56.2L53.7 29.2H41.3L38.8 35.8H32.8L44.5 6ZM43.1 24.2H51.9L47.5 12.6L43.1 24.2Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M59.5 8.5L83.2 5.2L82.2 10.8L73.5 11.8L70.2 19.4L76.4 18.8L68.4 31.2L73.2 30.6L61.2 41.4L65.4 27.2L60.2 27.8L66.2 12.8L59 13.6L59.5 8.5Z`,fill:`#EB6B1D`}),(0,N.jsx)(`path`,{d:`M87.2 6H93.2L104.9 35.8H98.9L96.4 29.2H84L81.5 35.8H75.5L87.2 6ZM85.8 24.2H94.6L90.2 12.6L85.8 24.2Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M104.5 6H128.5V11.2H119.3V35.8H113.7V11.2H104.5V6Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M132.5 6H138.1V23.8C138.1 28.5 140.8 31.4 145.1 31.4C149.4 31.4 152.1 28.5 152.1 23.8V6H157.7V24C157.7 31.7 152.6 36.4 145.1 36.4C137.6 36.4 132.5 31.7 132.5 24V6Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M164.2 6H170.3L179.5 22.8L188.7 6H194.8V35.8H189.3V15.4L180.9 30.5H178.1L169.7 15.4V35.8H164.2V6Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M201.8 6H213.6C219.4 6 223.1 9.1 223.1 13.7C223.1 16.8 221.3 19.2 218.4 20.2C222 21.1 224.2 23.9 224.2 27.6C224.2 32.7 220.2 35.8 213.9 35.8H201.8V6ZM207.4 18.4H212.9C215.9 18.4 217.6 16.9 217.6 14.5C217.6 12.1 215.9 10.8 212.9 10.8H207.4V18.4ZM207.4 31H213.5C216.9 31 218.7 29.5 218.7 26.8C218.7 24.1 216.8 22.7 213.5 22.7H207.4V31Z`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M236.8 5.6C244.6 5.6 250 11.9 250 21C250 30.1 244.6 36.4 236.8 36.4C229 36.4 223.6 30.1 223.6 21C223.6 11.9 229 5.6 236.8 5.6ZM236.8 10.6C232.1 10.6 229.1 14.9 229.1 21C229.1 27.1 232.1 31.4 236.8 31.4C241.5 31.4 244.5 27.1 244.5 21C244.5 14.9 241.5 10.6 236.8 10.6Z`,fill:`currentColor`})]}),(0,N.jsx)(`path`,{d:`M111 153C126 166 144 173 163 173C183 173 201 166 216 153`,stroke:`currentColor`,strokeWidth:`4.2`,strokeLinecap:`round`})]})}function ct({dailyMenu:e,storeOpen:t,onOrderDelivery:n,onGoToPlanLookup:r,onGoToRegularMenu:i}){let a=Je(),o=[{label:`🍚 Base (escoge 1)`,items:e.bases},{label:`🍗 Proteína`,items:e.proteins},{label:`🥘 Acompañamientos`,items:e.sides},{label:`🥗 Arma tu ensalada con toppings`,items:e.salads},{label:`🥣 Sopa o Crema del día`,items:e.soupOrCream},{label:`🥤 Jugo del día`,items:e.juices}];return(0,N.jsx)(`section`,{className:`bg-[#181513] text-white border-b border-white/10`,children:(0,N.jsxs)(`div`,{className:`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-stone-300 mb-6`,children:[(0,N.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 font-semibold ${t?`text-[#EB6B1D]`:`text-rose-300`}`,children:[(0,N.jsx)(te,{className:`w-3.5 h-3.5`}),t?`Local abierto`:`Local cerrado`]}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsx)(`span`,{children:a.dayLabel}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsxs)(`a`,{href:D.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`inline-flex items-center gap-1 hover:text-[#EB6B1D] underline underline-offset-2 transition-colors`,children:[(0,N.jsx)(le,{className:`w-3.5 h-3.5 text-[#EB6B1D]`}),(0,N.jsx)(`span`,{children:D.address})]}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsxs)(`span`,{className:`font-mono-tabular`,children:[`Tel. `,D.phoneDisplay]})]}),(0,N.jsxs)(`div`,{className:`grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch`,children:[(0,N.jsxs)(`div`,{className:`lg:col-span-7 flex flex-col justify-between gap-6`,children:[(0,N.jsxs)(`div`,{className:`space-y-4`,children:[(0,N.jsx)(`div`,{className:`pt-1`,children:(0,N.jsx)(st,{className:`w-60 sm:w-72 h-auto text-white`})}),(0,N.jsxs)(`p`,{className:`text-stone-300 text-sm sm:text-base max-w-2xl leading-relaxed`,children:[`Arma tu`,` `,(0,N.jsxs)(`strong`,{className:`text-white`,children:[`Bowl Tradicional por `,j(D.bowlStandardPrice)]}),` `,`con las combinaciones frescas del día, o utiliza tu Plan de 10 Almuerzos con`,` `,(0,N.jsx)(`strong`,{className:`text-white`,children:`3 acompañamientos y domicilio gratis`}),`.`]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-4 text-xs font-medium pt-1`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:i,className:`text-[#EB6B1D] hover:underline inline-flex items-center gap-1`,children:[(0,N.jsx)(`span`,{children:`Ver carta completa en Menú`}),(0,N.jsx)(v,{className:`w-3.5 h-3.5`})]}),(0,N.jsx)(`span`,{className:`text-stone-500`,"aria-hidden":`true`,children:`·`}),(0,N.jsx)(`button`,{type:`button`,onClick:r,className:`text-stone-300 hover:text-white hover:underline`,children:`Consultar saldo de mi Plan`})]})]}),(0,N.jsxs)(`div`,{className:`bg-[#231E1B] border border-white/10 rounded-xl p-5 sm:p-6 space-y-5`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-white/10`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(T,{className:`w-4 h-4 text-[#EB6B1D]`}),(0,N.jsxs)(`h1`,{className:`font-display text-xl sm:text-2xl font-bold text-white`,children:[`Combinación de Almuerzo · `,e.dateISO]})]}),(0,N.jsx)(`span`,{className:`text-xs text-stone-300 font-mono-tabular`,children:e.publishedAt?`Publicado ${e.publishedAt}`:`Menú del día`})]}),(0,N.jsx)(`div`,{className:`grid sm:grid-cols-2 gap-x-6 gap-y-4`,children:o.map(e=>(0,N.jsxs)(`div`,{className:`space-y-1`,children:[(0,N.jsx)(`div`,{className:`text-xs font-semibold text-[#EB6B1D] uppercase tracking-wider`,children:e.label}),(0,N.jsx)(`p`,{className:`text-sm text-stone-200 leading-relaxed`,children:e.items.length>0?e.items.join(` · `):`No disponible hoy`})]},e.label))}),e.notes&&(0,N.jsx)(`p`,{className:`pt-3 border-t border-white/10 text-xs text-stone-300`,children:e.notes}),(0,N.jsxs)(`div`,{className:`pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3`,children:[(0,N.jsxs)(`div`,{className:`text-xs text-stone-300`,children:[`Bowl Tradicional`,` `,(0,N.jsx)(`strong`,{className:`text-white font-mono-tabular`,children:j(19900)}),` · Con Plan `,(0,N.jsx)(`strong`,{className:`text-white`,children:`3 acompañamientos`})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>n(!0),className:`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#64101B] hover:bg-[#7d1523] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap`,children:(0,N.jsx)(`span`,{children:`Pedir con mi Plan`})}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>n(!1),className:`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap`,children:[(0,N.jsx)(ye,{className:`w-4 h-4`}),(0,N.jsx)(`span`,{children:`Pedir Domicilio`})]})]})]})]})]}),(0,N.jsxs)(`div`,{className:`lg:col-span-5 flex flex-col bg-[#231E1B] border border-white/10 rounded-xl overflow-hidden`,children:[(0,N.jsx)(`div`,{className:`relative flex-1 min-h-[260px] bg-[#F4EFE6]`,children:(0,N.jsx)(`img`,{src:`./assets/aistudio/image_c18441e2.png`,alt:`Plan de 10 Almuerzos Catatumbo por $179.900 con domicilio gratis y 3 acompañamientos`,referrerPolicy:`no-referrer`,className:`w-full h-full object-cover object-top`})}),(0,N.jsxs)(`div`,{className:`p-5 bg-[#64101B] text-white space-y-3`,children:[(0,N.jsxs)(`div`,{className:`flex items-baseline justify-between gap-2`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs text-rose-200 font-medium`,children:`Tiquetera Catatumbo`}),(0,N.jsx)(`h2`,{className:`font-display text-xl font-bold`,children:`Plan de 10 Almuerzos`})]}),(0,N.jsxs)(`div`,{className:`text-right`,children:[(0,N.jsx)(`div`,{className:`font-mono-tabular text-xl font-bold`,children:j(D.planPrice)}),(0,N.jsxs)(`div`,{className:`text-xs text-rose-200 font-mono-tabular`,children:[j(D.planPricePerLunch),` / almuerzo`]})]})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 text-xs text-rose-100 pt-2 border-t border-white/15`,children:[(0,N.jsxs)(`a`,{href:D.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`inline-flex items-center gap-1.5 hover:text-white underline underline-offset-2`,children:[(0,N.jsx)(le,{className:`w-3.5 h-3.5`}),D.address]}),(0,N.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 font-mono-tabular`,children:[(0,N.jsx)(fe,{className:`w-3.5 h-3.5`}),D.phoneDisplay]})]})]})]})]})]})})}function lt({activeSection:e,onNavigate:t,cartCount:n,queueCount:r,onOpenCart:i}){let a=[{id:`menu-hoy`,label:`Menú de Hoy`},{id:`menu`,label:`Menú`},{id:`plan`,label:`Consultar tu Plan`},{id:`cola`,label:r>0?`Pedidos en Cola (${r})`:`Pedidos en Cola`}];return(0,N.jsxs)(`header`,{className:`sticky top-0 z-40 bg-[#181513] text-white border-b border-white/10`,children:[(0,N.jsxs)(`div`,{className:`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>t(e===`admin`?`menu-hoy`:`admin`),title:`Abrir panel administrativo`,className:`flex items-center text-left whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB6B1D] rounded group`,children:(0,N.jsx)(ot,{className:`h-6 sm:h-7 w-auto text-white group-hover:text-stone-200 transition-colors`})}),(0,N.jsx)(`nav`,{className:`hidden md:flex items-center gap-8 text-sm font-medium`,children:a.map(n=>{let r=e===n.id;return(0,N.jsx)(`button`,{type:`button`,onClick:()=>t(n.id),className:`whitespace-nowrap shrink-0 py-1 transition-colors border-b-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB6B1D] ${r?`text-[#EB6B1D] border-[#EB6B1D]`:`text-stone-300 border-transparent hover:text-white hover:border-white/30`}`,children:n.label},n.id)})}),(0,N.jsx)(`div`,{className:`flex items-center shrink-0`,children:(0,N.jsxs)(`button`,{type:`button`,onClick:i,className:`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`,children:[(0,N.jsx)(ye,{className:`w-4 h-4`}),(0,N.jsx)(`span`,{children:`Pedir Domicilio`}),n>0&&(0,N.jsx)(`span`,{className:`font-mono-tabular bg-[#181513]/80 text-white px-1.5 py-0.5 rounded text-xs`,children:n})]})})]}),(0,N.jsx)(`nav`,{"aria-label":`Navegación móvil`,className:`md:hidden border-t border-white/10 px-3 py-2 flex items-center justify-around gap-2 overflow-x-auto bg-[#1D1916]`,children:a.map(n=>{let r=e===n.id;return(0,N.jsx)(`button`,{type:`button`,onClick:()=>t(n.id),className:`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${r?`bg-[#EB6B1D] text-white`:`text-stone-300 hover:text-white`}`,children:n.label},n.id)})})]})}var ut=[`11:30 a.m.`,`12:00 p.m.`,`12:30 p.m.`,`1:00 p.m.`,`1:30 p.m.`,`2:00 p.m.`,`2:30 p.m.`,`3:00 p.m.`,`Lo antes posible`];function dt(e){return{base:e.bases[0]??``,protein:e.proteins[0]??``,manualExtraProtein:!1,extraProteinName:e.proteins[1]??e.proteins[0]??``,sides:e.sides.slice(0,2),saladToppings:e.salads.slice(0,2),includeSoup:!0,includeJuice:!0,useBonusProtein:!1}}function ft({open:e,initialWithPlan:t,onClose:n,dailyMenu:r,items:i,onUpdateQty:a,onRemoveItem:o,onClearCart:s,activePlan:c,clients:l,orders:u,appsScriptUrl:d,bbvaKey:f,nequiNumber:p,showBbvaToClient:m,showNequiToClient:g,onSubmitOrder:_,onViewOrderQueue:v}){let[y,te]=(0,h.useState)(t||!!c),[x,S]=(0,h.useState)(()=>[dt(r)]),[re,C]=(0,h.useState)(c?.cardCode??``),[w,ie]=(0,h.useState)(c),[ae,oe]=(0,h.useState)(``),[se,ce]=(0,h.useState)(!1),[le,fe]=(0,h.useState)(c?.name??``),[me,he]=(0,h.useState)(c?.phone??``),[ge,ve]=(0,h.useState)(c?.address??``),[ye,be]=(0,h.useState)(!1),[Se,we]=(0,h.useState)(`12:30 p.m.`),[Te,T]=(0,h.useState)(``),[Ee,De]=(0,h.useState)(!1),[O,k]=(0,h.useState)(null),[A,Oe]=(0,h.useState)(null);if((0,h.useEffect)(()=>{e&&(S(e=>e.map(e=>{let t=e.sides.filter(e=>r.sides.includes(e)),n=e.saladToppings.filter(e=>r.salads.includes(e));return{...e,base:e.base&&r.bases.includes(e.base)?e.base:r.bases[0]??``,protein:e.protein&&r.proteins.includes(e.protein)?e.protein:r.proteins[0]??``,extraProteinName:e.extraProteinName&&r.proteins.includes(e.extraProteinName)?e.extraProteinName:r.proteins[1]??r.proteins[0]??``,sides:t.length>0?t:r.sides.slice(0,2),saladToppings:n.length>0?n:r.salads.slice(0,2)}})),c?(te(!0),ie(c),C(c.cardCode),fe(c.name),he(c.phone),c.address&&ve(c.address)):te(t))},[e,t,c,r]),!e)return null;let ke=(()=>{let e=new Set,t=[];return l.forEach(n=>{let r=(n.address||``).trim();r&&!e.has(Re(r))&&(e.add(Re(r)),t.push({address:r,label:n.name,source:`Cliente registrado`}))}),u.forEach(n=>{let r=(n.deliveryAddress||``).trim();r&&!e.has(Re(r))&&(e.add(Re(r)),t.push({address:r,label:n.customerName,source:`Domicilio previo`}))}),t})(),Ae=Re(ge),je=ke.filter(e=>!Ae||Re(e.address).includes(Ae)||Re(e.label).includes(Ae)),Me=y?3:2,Ne=x.some(e=>e.useBonusProtein),Pe=e=>{let t=Math.max(1,Math.min(30,Math.floor(e)||1));S(e=>{if(t===e.length)return e;if(t<e.length)return e.slice(0,t);let n=[];for(let i=e.length;i<t;i++)n.push(dt(r));return[...e,...n]})},Fe=(e,t)=>{S(n=>n.map((n,r)=>r===e?t(n):n))},Ie=e=>{e<=0||S(t=>{let n=t[e-1];if(!n)return t;let r={...n,sides:[...n.sides],saladToppings:[...n.saladToppings],useBonusProtein:!1};return t.map((t,n)=>n===e?r:t)})},Le=(e,t)=>{Fe(e,e=>{if(e.sides.includes(t))return{...e,sides:e.sides.filter(e=>e!==t)};let n=e.sides.length>=Me?[...e.sides.slice(1),t]:[...e.sides,t];return{...e,sides:n}})},ze=(e,t)=>{Fe(e,e=>({...e,saladToppings:e.saladToppings.includes(t)?e.saladToppings.filter(e=>e!==t):[...e.saladToppings,t]}))},Ve=(e,t)=>{S(n=>n.map((n,r)=>r===e?{...n,useBonusProtein:t,manualExtraProtein:!t&&n.manualExtraProtein}:t?{...n,useBonusProtein:!1}:n))},He=e=>y?e.manualExtraProtein?D.extraProteinPrice:0:e.manualExtraProtein?D.bowlStandardPrice+D.extraProteinPrice:D.bowlStandardPrice,Ue=async e=>{let t=(e??re).trim();if(!t){ie(null),oe(`Ingresa tu código único (ej. CAT-1235-TRE) o número.`);return}ce(!0),oe(``);let n=Be(l,t)[0]??null;if(!n&&d.trim()){let e=await Xe(d,`lookupPlan`,{query:t});if(e.ok&&e.data&&typeof e.data==`object`){let t=e.data;t.ok&&Array.isArray(t.clients)&&t.clients[0]&&(n=t.clients[0])}}ce(!1),n?(ie(n),C(n.cardCode),le.trim()||fe(n.name),me.trim()||he(n.phone),!ge.trim()&&n.address&&ve(n.address),n.remainingLunches<=0&&oe(`Este plan tiene 0 almuerzos disponibles. Puedes pedir Sin Plan.`)):(ie(null),oe(`No encontramos un plan con ese código o número.`))},We=(e,t)=>{let n=r.soupOrCream[0]||`Crema del día`,i=r.juices[0]||`Jugo del día`,a=e.base||r.bases[0]||`Arroz blanco 🍚`,o=e.protein||r.proteins[0]||`Proteína del día`,s=y&&e.useBonusProtein||e.manualExtraProtein,c=e.extraProteinName||r.proteins[1]||o,l=s?[o,c]:[o],u=e.sides.length>0?e.sides:r.sides.slice(0,Me),d=e.saladToppings.length>0?e.saladToppings:r.salads.slice(0,2),f=He(e),p=e.includeSoup?`🥣 ${n}`:`Sin sopa`,m=e.includeJuice?`🥤 ${i}`:`Sin jugo`,h=y&&e.useBonusProtein?` + Proteína extra gratis (Plan)`:e.manualExtraProtein?` + Proteína extra (${c})`:``;return{id:`bowl-${Date.now()}-${t}`,name:y?`Almuerzo #${t+1} · Plan (3 acomp.)${h}`:`Almuerzo #${t+1} · ${e.manualExtraProtein?`Bowl con proteína extra`:`Bowl Tradicional`}`,quantity:1,unitPrice:f,isCoveredByPlan:y,details:`Base: ${a} · Proteína: ${l.join(` + `)} · Acompañamientos (${u.length}): ${u.join(`, `)} · Ensalada: ${d.join(`, `)} · ${p} · ${m}`,bowlSelection:{variant:!y&&e.manualExtraProtein?`premium`:`tradicional`,usingPlan:y,base:a,proteins:l,sides:u,saladToppings:d,soupOrCream:e.includeSoup?n:`Sin sopa`,juice:e.includeJuice?i:`Sin jugo`,useBonusProtein:y&&e.useBonusProtein,manualExtraProtein:e.manualExtraProtein,extraProteinName:s?c:void 0}}},Ge=i.reduce((e,t)=>e+t.unitPrice*t.quantity,0)+x.reduce((e,t)=>e+He(t),0),Ke=y&&w!==null&&x.length>w.remainingLunches,Je=async e=>{if(e.preventDefault(),y&&(!w||w.remainingLunches<=0)){await Ue();return}if(Ke){oe(`Tu plan tiene ${w?.remainingLunches??0} almuerzos disponibles y estás pidiendo ${x.length}.`);return}let t=[...x.map((e,t)=>We(e,t)),...i];if(t.length===0)return;De(!0);let n=y?`plan_tiquetera`:`solicitud_domicilio`,r={id:`ord-${Date.now()}`,orderCode:qe(),createdAt:new Date().toISOString(),deliveryTime:Se,customerName:le.trim(),customerPhone:me.trim(),deliveryAddress:ge.trim(),deliveryNeighborhood:`Chapinero / Bogotá`,items:t,totalCOP:Ge,paymentMethod:n,planCardCode:y?w?.cardCode||re.trim().toUpperCase():void 0,planDeducted:!!(y&&w&&w.remainingLunches>=x.length),notes:Te.trim(),status:`pendiente`};await _(r,y?w:null),De(!1),k(r),s()},Ye=e=>{let t=e.paymentMethod===`plan_tiquetera`?`Plan Tiquetera (${e.planCardCode||`Por verificar`}) — Domicilio GRATIS`:`Solicitud de domicilio (Catatumbo calcula valor de envío y responde total por WhatsApp)`,n=[`Hola Catatumbo, confirmo mi solicitud de domicilio *${e.orderCode}*:`,`• Nombre: ${e.customerName}`,`• WhatsApp: ${e.customerPhone}`,`• Dirección: ${e.deliveryAddress}`,`• Hora entrega: ${e.deliveryTime}`,`• Cantidad: ${e.items.length} pedido(s)`,`• Modalidad: ${t}`,``,`*Detalle del pedido:*`,...e.items.map(e=>`- ${e.quantity}x ${e.name}${e.requiresApproval?` [REQUIERE APROBACIÓN]`:``}${e.details?` (${e.details})`:``}`),``,e.paymentMethod===`plan_tiquetera`?e.totalCOP>0?`Almuerzos cubiertos por Plan · Adicional proteína extra manual: ${j(e.totalCOP)}`:`Total: Sin costo (cubierto por Plan)`:`Subtotal platos: ${j(e.totalCOP)} + domicilio variable (quedo atento al total por WhatsApp)`];return`https://wa.me/${D.phoneRaw}?text=${encodeURIComponent(n.join(`
`))}`},M=(e,t)=>{navigator.clipboard.writeText(t),Oe(e),setTimeout(()=>Oe(null),2e3)},Ze=m||g;return(0,N.jsx)(`div`,{className:`fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-[1px]`,role:`dialog`,"aria-modal":`true`,"aria-label":`Pedir Domicilio Catatumbo`,children:(0,N.jsxs)(`div`,{className:`w-full max-w-xl bg-[#FAF7F2] h-full overflow-y-auto border-l border-[#E2D5C5] flex flex-col`,children:[(0,N.jsxs)(`div`,{className:`px-6 py-4 bg-[#181513] text-white flex items-center justify-between border-b border-white/10 sticky top-0 z-10`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h2`,{className:`font-display text-xl font-bold`,children:`Pedir Domicilio`}),(0,N.jsxs)(`p`,{className:`text-xs text-stone-300`,children:[(0,N.jsx)(`a`,{href:D.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`underline underline-offset-2 hover:text-[#EB6B1D]`,children:D.address}),` `,`· Tel. `,D.phoneDisplay]})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>{k(null),n()},"aria-label":`Cerrar`,className:`p-2 rounded-lg text-stone-300 hover:text-white hover:bg-white/10`,children:(0,N.jsx)(E,{className:`w-5 h-5`})})]}),(0,N.jsx)(`div`,{className:`p-5 sm:p-6 flex-1 space-y-5`,children:O?(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-2xl p-6 space-y-5`,children:[(0,N.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,N.jsx)(ee,{className:`w-7 h-7 text-[#EB6B1D] shrink-0 mt-0.5`}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs font-semibold text-[#64101B] uppercase tracking-wider`,children:`Domicilio registrado`}),(0,N.jsxs)(`h3`,{className:`font-display text-2xl font-bold text-[#181513]`,children:[`Pedido `,O.orderCode]}),(0,N.jsxs)(`p`,{className:`text-sm text-[#5A4D44] mt-1`,children:[`Entrega programada para las `,(0,N.jsx)(`strong`,{children:O.deliveryTime}),` en`,` `,(0,N.jsx)(`strong`,{children:O.deliveryAddress}),`.`]}),O.planDeducted&&O.planCardCode&&(0,N.jsxs)(`p`,{className:`text-xs font-semibold text-[#64101B] mt-1`,children:[`Cruce realizado con tu tarjeta `,O.planCardCode,`:`,` `,O.items.filter(e=>e.isCoveredByPlan).length,` almuerzo(s) descontado(s) automáticamente.`]})]})]}),(0,N.jsxs)(`div`,{className:`p-4 rounded-xl bg-[#FAF7F2] border border-[#EFE6DA] text-xs space-y-2`,children:[O.items.map(e=>(0,N.jsxs)(`div`,{className:`space-y-0.5`,children:[(0,N.jsxs)(`div`,{className:`flex justify-between gap-2 font-semibold text-[#181513]`,children:[(0,N.jsxs)(`span`,{children:[e.quantity,`x `,e.name]}),(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:e.isCoveredByPlan&&e.unitPrice===0?`Plan`:e.isCoveredByPlan&&e.unitPrice>0?`Plan + ${j(e.unitPrice)}`:j(e.unitPrice*e.quantity)})]}),e.details&&(0,N.jsx)(`p`,{className:`text-[#66584E]`,children:e.details})]},e.id)),(0,N.jsxs)(`div`,{className:`pt-2 border-t border-[#E2D5C5] flex justify-between font-bold text-sm text-[#181513]`,children:[(0,N.jsx)(`span`,{children:`Total`}),(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:O.paymentMethod===`plan_tiquetera`?O.totalCOP>0?`Plan + ${j(O.totalCOP)}`:`Sin costo (Plan)`:`${j(O.totalCOP)} + envío`})]}),O.paymentMethod!==`plan_tiquetera`&&(0,N.jsx)(`p`,{className:`text-[11px] text-[#64101B]`,children:`El administrador calculará el valor del domicilio y te responderá por WhatsApp con el monto total.`})]}),O.paymentMethod!==`plan_tiquetera`&&Ze&&(0,N.jsxs)(`div`,{className:`p-4 rounded-xl bg-[#FAF7F2] border border-[#D8C9B8] space-y-2.5 text-xs`,children:[(0,N.jsx)(`div`,{className:`font-bold text-[#181513]`,children:`Métodos de pago de Catatumbo:`}),m&&(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-[11px] uppercase font-bold text-[#64101B] block`,children:`Llave BBVA`}),(0,N.jsx)(`span`,{className:`font-mono-tabular text-sm font-bold text-[#181513]`,children:f})]}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>M(`bbva`,f),className:`inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold`,children:[(0,N.jsx)(ne,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:A===`bbva`?`Copiado`:`Copiar`})]})]}),g&&(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-[11px] uppercase font-bold text-[#EB6B1D] block`,children:`Nequi`}),(0,N.jsx)(`span`,{className:`font-mono-tabular text-sm font-bold text-[#181513]`,children:p})]}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>M(`nequi`,p),className:`inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold`,children:[(0,N.jsx)(ne,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:A===`nequi`?`Copiado`:`Copiar`})]})]})]}),(0,N.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,N.jsxs)(`a`,{href:Ye(O),target:`_blank`,rel:`noreferrer`,className:`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors`,children:[(0,N.jsx)(ue,{className:`w-4 h-4`}),(0,N.jsxs)(`span`,{children:[`Enviar pedido por WhatsApp (`,D.phoneDisplay,`)`]})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>{k(null),n(),v()},className:`w-full px-4 py-2.5 rounded-lg bg-[#181513] hover:bg-[#2E2925] text-white text-sm font-semibold transition-colors`,children:`Ver mi pedido en Pedidos en Cola`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>{k(null),n()},className:`w-full px-4 py-2.5 rounded-lg border border-[#D8C9B8] text-sm font-medium text-[#181513] hover:bg-[#F2EAE0]`,children:`Volver al portal`})]})]}):(0,N.jsxs)(`form`,{onSubmit:Je,className:`space-y-5`,children:[(0,N.jsxs)(`div`,{className:`grid grid-cols-2 gap-1.5 p-1 bg-[#F2EAE0] rounded-xl`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>te(!0),className:`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors ${y?`bg-[#64101B] text-white`:`text-[#181513] hover:bg-white/70`}`,children:`Con Plan (Sin costo)`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>te(!1),className:`py-2.5 px-3 rounded-lg text-xs font-semibold transition-colors ${y?`text-[#181513] hover:bg-white/70`:`bg-[#181513] text-white`}`,children:`Sin Plan ($19.900 + envío)`})]}),y&&(0,N.jsxs)(`div`,{className:`bg-white border border-[#E6B8BE] rounded-xl p-4 space-y-3`,children:[(0,N.jsx)(`label`,{className:`block text-xs font-bold text-[#64101B]`,children:`Código único del plan (cruza tu domicilio con tu tiquetera)`}),(0,N.jsxs)(`div`,{className:`flex gap-2`,children:[(0,N.jsx)(`input`,{required:y,type:`text`,value:re,onChange:e=>{C(e.target.value),ie(null)},placeholder:`Ej. CAT-1235-TRE o celular`,className:`flex-1 px-3 py-2 rounded-lg border border-[#D99DA6] bg-[#FAF7F2] text-sm font-mono-tabular`}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>void Ue(),disabled:se,className:`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-xs font-semibold whitespace-nowrap`,children:[(0,N.jsx)(_e,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:se?`Validando...`:`Validar Plan`})]})]}),w&&(0,N.jsxs)(`div`,{className:`p-3 rounded-lg bg-[#64101B] text-white text-xs space-y-1.5`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,N.jsx)(`span`,{className:`font-semibold`,children:w.name}),(0,N.jsx)(`span`,{className:`font-mono-tabular font-bold bg-white/15 px-2 py-0.5 rounded`,children:w.cardCode})]}),(0,N.jsxs)(`div`,{className:`flex items-center justify-between text-rose-100`,children:[(0,N.jsxs)(`span`,{children:[`Saldo actual: `,w.remainingLunches,` /`,` `,w.totalLunches]}),w.remainingLunches>=x.length?(0,N.jsxs)(`span`,{className:`font-semibold text-white`,children:[`Quedará en: `,w.remainingLunches-x.length,` /`,` `,w.totalLunches]}):(0,N.jsxs)(`span`,{className:`font-semibold text-[#FDE68A]`,children:[`Saldo insuficiente para `,x.length,` almuerzos`]})]})]}),ae&&(0,N.jsx)(`p`,{className:`text-xs font-medium text-[#64101B]`,children:ae})]}),(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-4`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#F2EAE0]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h3`,{className:`text-sm font-bold text-[#181513]`,children:`Armar Combinación de Almuerzo de Hoy`}),(0,N.jsx)(`p`,{className:`text-[11px] text-[#66584E]`,children:`Elige cuántos almuerzos deseas pedir y arma cada desglose.`})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(`span`,{className:`text-xs font-semibold text-[#5A2E1B]`,children:`Cantidad:`}),(0,N.jsxs)(`div`,{className:`inline-flex items-center border border-[#D8C9B8] rounded-lg bg-[#FAF7F2]`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>Pe(x.length-1),disabled:x.length<=1,"aria-label":`Disminuir cantidad`,className:`p-1.5 hover:bg-[#EFE6DA] disabled:opacity-40`,children:(0,N.jsx)(de,{className:`w-3.5 h-3.5`})}),(0,N.jsx)(`input`,{type:`number`,min:1,max:30,value:x.length,onChange:e=>Pe(Number(e.target.value)),"aria-label":`Cantidad de almuerzos`,className:`w-11 text-center bg-transparent text-xs font-mono-tabular font-bold text-[#181513] focus:outline-none`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>Pe(x.length+1),"aria-label":`Aumentar cantidad`,className:`p-1.5 hover:bg-[#EFE6DA]`,children:(0,N.jsx)(pe,{className:`w-3.5 h-3.5`})})]})]})]}),(0,N.jsx)(`div`,{className:`space-y-4`,children:x.map((e,t)=>{let n=He(e),i=y&&!!w?.bonusProteinAvailable&&(!Ne||e.useBonusProtein);return(0,N.jsxs)(`div`,{className:`rounded-xl border border-[#E2D5C5] bg-[#FAF7F2]/60 p-3.5 space-y-3.5`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#EFE6DA]`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsxs)(`span`,{className:`px-2 py-0.5 rounded bg-[#181513] text-white text-xs font-mono-tabular font-bold`,children:[`Pedido #`,t+1]}),t>0&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Ie(t),className:`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF3EA] hover:bg-[#F3C8A8]/50 border border-[#F3C8A8] text-[#9A3E08] text-[11px] font-semibold transition-colors`,children:[(0,N.jsx)(ne,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:`Repetir pedido anterior`})]})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,N.jsx)(`span`,{className:`font-mono-tabular text-xs font-bold text-[#64101B]`,children:y?n>0?`Plan + ${j(n)}`:`1 almuerzo del plan`:j(n)}),x.length>1&&(0,N.jsx)(`button`,{type:`button`,onClick:()=>S(e=>e.filter((e,n)=>n!==t)),"aria-label":`Quitar pedido #${t+1}`,className:`p-1 text-[#8C7B6E] hover:text-[#64101B]`,children:(0,N.jsx)(Ce,{className:`w-3.5 h-3.5`})})]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-[11px] font-bold uppercase text-[#181513] mb-1.5`,children:`Base (1)`}),(0,N.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:r.bases.map(n=>{let r=e.base===n;return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Fe(t,e=>({...e,base:n})),className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${r?`bg-[#181513] text-white border-[#181513]`:`bg-white text-[#181513] border-[#D8C9B8]`}`,children:[r&&(0,N.jsx)(b,{className:`w-3 h-3 text-[#EB6B1D]`}),(0,N.jsx)(`span`,{children:n})]},n)})})]}),(0,N.jsxs)(`div`,{className:`space-y-2`,children:[(0,N.jsx)(`div`,{className:`text-[11px] font-bold uppercase text-[#64101B]`,children:`Proteína principal (1)`}),(0,N.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:r.proteins.map(n=>{let r=e.protein===n;return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Fe(t,e=>({...e,protein:n})),className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${r?`bg-[#64101B] text-white border-[#64101B]`:`bg-white text-[#181513] border-[#E6B8BE]`}`,children:[r&&(0,N.jsx)(b,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:n})]},n)})}),(0,N.jsxs)(`div`,{className:`pt-1 space-y-2`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Fe(t,e=>({...e,manualExtraProtein:!e.manualExtraProtein,useBonusProtein:e.manualExtraProtein?e.useBonusProtein:!1})),className:`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${e.manualExtraProtein?`bg-[#64101B] text-white border-[#64101B]`:`bg-white text-[#64101B] border-[#E6B8BE] hover:bg-[#FCEEEF]`}`,children:[e.manualExtraProtein?(0,N.jsx)(b,{className:`w-3.5 h-3.5`}):(0,N.jsx)(pe,{className:`w-3.5 h-3.5`}),(0,N.jsxs)(`span`,{children:[`Añadir proteína extra manual (+`,j(D.extraProteinPrice),`)`]})]}),i&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Ve(t,!e.useBonusProtein),className:`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${e.useBonusProtein?`bg-[#EB6B1D] text-white border-[#EB6B1D]`:`bg-white text-[#9A3E08] border-[#F3C8A8] hover:bg-[#FFF3EA]`}`,children:[(0,N.jsx)(xe,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{children:`Usar proteína extra GRATIS del plan ($0)`})]})]}),(e.manualExtraProtein||e.useBonusProtein)&&(0,N.jsxs)(`div`,{className:`p-2.5 rounded-lg bg-white border border-[#E6B8BE] space-y-1.5`,children:[(0,N.jsx)(`div`,{className:`text-[11px] font-bold text-[#64101B]`,children:`Elige tu proteína extra:`}),(0,N.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:r.proteins.map(n=>{let r=e.extraProteinName===n;return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Fe(t,e=>({...e,extraProteinName:n})),className:`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium ${r?`bg-[#64101B] text-white border-[#64101B]`:`bg-[#FAF7F2] text-[#181513] border-[#E6B8BE]`}`,children:[r&&(0,N.jsx)(b,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:n})]},`extra-${n}`)})})]})]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{className:`text-[11px] font-bold uppercase text-[#EB6B1D] mb-1.5`,children:[`Acompañamientos (`,e.sides.length,`/`,Me,`)`]}),(0,N.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:r.sides.map(n=>{let r=e.sides.includes(n);return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Le(t,n),className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${r?`bg-[#EB6B1D] text-white border-[#EB6B1D]`:`bg-white text-[#181513] border-[#F3C8A8]`}`,children:[r&&(0,N.jsx)(b,{className:`w-3 h-3`}),(0,N.jsx)(`span`,{children:n})]},n)})})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsxs)(`div`,{className:`text-[11px] font-bold uppercase text-[#181513] mb-1.5`,children:[`Toppings de ensalada (`,e.saladToppings.length,` elegidos)`]}),(0,N.jsx)(`div`,{className:`flex flex-wrap gap-1.5`,children:r.salads.map(n=>{let r=e.saladToppings.includes(n);return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>ze(t,n),className:`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${r?`bg-[#181513] text-white border-[#181513]`:`bg-white text-[#181513] border-[#D8C9B8]`}`,children:[r&&(0,N.jsx)(b,{className:`w-3 h-3 text-[#EB6B1D]`}),(0,N.jsx)(`span`,{children:n})]},n)})})]}),(0,N.jsxs)(`div`,{className:`pt-2 border-t border-[#EFE6DA] space-y-2`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,N.jsx)(`span`,{className:`text-[11px] font-bold uppercase text-[#181513]`,children:`Sopa y Jugo del día (opcionales)`}),(e.includeSoup||e.includeJuice)&&(0,N.jsx)(`button`,{type:`button`,onClick:()=>Fe(t,e=>({...e,includeSoup:!1,includeJuice:!1})),className:`text-[11px] font-semibold text-[#64101B] underline`,children:`Solo el almuerzo`})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap gap-1.5`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Fe(t,e=>({...e,includeSoup:!e.includeSoup})),className:`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${e.includeSoup?`bg-[#EB6B1D] text-white border-[#EB6B1D]`:`bg-white text-[#66584E] border-[#D8C9B8]`}`,children:[e.includeSoup&&(0,N.jsx)(b,{className:`w-3 h-3`}),(0,N.jsxs)(`span`,{children:[`🥣`,` `,e.includeSoup?r.soupOrCream[0]||`Crema del día`:`Sin sopa`]})]}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>Fe(t,e=>({...e,includeJuice:!e.includeJuice})),className:`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium ${e.includeJuice?`bg-[#64101B] text-white border-[#64101B]`:`bg-white text-[#66584E] border-[#D8C9B8]`}`,children:[e.includeJuice&&(0,N.jsx)(b,{className:`w-3 h-3`}),(0,N.jsxs)(`span`,{children:[`🥤`,` `,e.includeJuice?r.juices[0]||`Jugo del día`:`Sin jugo`]})]})]})]})]},`bowl-draft-${t}`)})})]}),i.length>0&&(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-2.5`,children:[(0,N.jsx)(`div`,{className:`text-xs font-bold uppercase text-[#5A2E1B]`,children:`Adicionales en tu pedido`}),i.map(e=>(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-xs py-1.5 border-b border-[#F2EAE0] last:border-0`,children:[(0,N.jsxs)(`div`,{className:`flex-1`,children:[(0,N.jsx)(`div`,{className:`font-semibold text-[#181513]`,children:e.name}),e.details&&(0,N.jsx)(`div`,{className:`text-[#66584E]`,children:e.details})]}),(0,N.jsxs)(`div`,{className:`inline-flex items-center border border-[#D8C9B8] rounded-md`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(e.id,-1),className:`p-1 hover:bg-[#F2EAE0]`,"aria-label":`Restar`,children:(0,N.jsx)(de,{className:`w-3 h-3`})}),(0,N.jsx)(`span`,{className:`px-2 font-mono-tabular font-semibold`,children:e.quantity}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(e.id,1),className:`p-1 hover:bg-[#F2EAE0]`,"aria-label":`Sumar`,children:(0,N.jsx)(pe,{className:`w-3 h-3`})})]}),(0,N.jsx)(`span`,{className:`font-mono-tabular font-bold text-[#64101B]`,children:j(e.unitPrice*e.quantity)}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>o(e.id),className:`p-1 text-[#8C7B6E] hover:text-[#64101B]`,"aria-label":`Eliminar`,children:(0,N.jsx)(Ce,{className:`w-3.5 h-3.5`})})]},e.id))]}),(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-4 space-y-3.5`,children:[(0,N.jsx)(`h3`,{className:`font-display text-lg font-bold text-[#181513]`,children:`Datos de entrega y pago`}),(0,N.jsxs)(`div`,{className:`grid sm:grid-cols-2 gap-3`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Nombre completo`}),(0,N.jsx)(`input`,{required:!0,type:`text`,value:le,onChange:e=>fe(e.target.value),placeholder:`Tu nombre`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`WhatsApp`}),(0,N.jsx)(`input`,{required:!0,type:`tel`,value:me,onChange:e=>he(e.target.value),placeholder:`314 000 0000`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]})]}),(0,N.jsxs)(`div`,{className:`grid sm:grid-cols-3 gap-3`,children:[(0,N.jsxs)(`div`,{className:`sm:col-span-2 relative`,children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Dirección de entrega`}),(0,N.jsxs)(`div`,{className:`relative flex items-center`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>be(e=>!e),title:`Ver direcciones registradas`,"aria-label":`Buscar direcciones registradas`,className:`absolute left-2.5 p-1 text-[#64101B] hover:text-[#EB6B1D]`,children:(0,N.jsx)(_e,{className:`w-4 h-4`})}),(0,N.jsx)(`input`,{required:!0,type:`text`,value:ge,onFocus:()=>be(!0),onChange:e=>{ve(e.target.value),be(!0)},placeholder:`Busca con la lupa o escribe tu dirección`,className:`w-full pl-9 pr-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]}),ye&&je.length>0&&(0,N.jsxs)(`div`,{className:`mt-1.5 bg-white border border-[#D8C9B8] rounded-lg shadow-lg max-h-44 overflow-y-auto divide-y divide-[#F2EAE0] z-20`,children:[(0,N.jsxs)(`div`,{className:`px-3 py-1.5 bg-[#FAF7F2] flex items-center justify-between text-[11px] font-semibold text-[#5A2E1B]`,children:[(0,N.jsxs)(`span`,{children:[`Direcciones sugeridas (`,je.length,`)`]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>be(!1),className:`text-[#66584E] hover:text-[#181513]`,children:`Cerrar`})]}),je.slice(0,6).map(e=>(0,N.jsxs)(`button`,{type:`button`,onClick:()=>{ve(e.address),be(!1)},className:`w-full text-left px-3 py-2 hover:bg-[#FFF3EA] transition-colors flex items-center justify-between gap-2 text-xs`,children:[(0,N.jsx)(`span`,{className:`font-medium text-[#181513]`,children:e.address}),(0,N.jsx)(`span`,{className:`text-[11px] text-[#66584E] shrink-0`,children:e.label})]},e.address))]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Hora entrega`}),(0,N.jsx)(`select`,{value:Se,onChange:e=>we(e.target.value),className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`,children:ut.map(e=>(0,N.jsx)(`option`,{value:e,children:e},e))})]})]}),y?(0,N.jsxs)(`div`,{className:`p-3 rounded-lg bg-[#FCEEEF] border border-[#E6B8BE] text-xs text-[#64101B]`,children:[(0,N.jsx)(`strong`,{children:`Sin costo ni método de pago requerido:`}),` tu almuerzo y el domicilio quedan cubiertos con tu Plan Tiquetera.`]}):(0,N.jsxs)(`div`,{className:`space-y-2.5`,children:[(0,N.jsxs)(`div`,{className:`p-3 rounded-lg bg-[#FFF3EA] border border-[#F3C8A8] text-xs text-[#7C3409]`,children:[(0,N.jsx)(`strong`,{children:`Solicitud de domicilio ($19.900 + envío variable):`}),` al enviar tu pedido, el equipo de Catatumbo calcula el valor del domicilio según tu dirección y te responde por WhatsApp con el monto total.`]}),Ze&&(0,N.jsxs)(`div`,{className:`p-3 rounded-lg bg-[#FAF7F2] border border-[#D8C9B8] space-y-2 text-xs`,children:[(0,N.jsx)(`div`,{className:`font-bold text-[#181513]`,children:`Métodos de pago habilitados por Catatumbo:`}),(0,N.jsxs)(`div`,{className:`grid sm:grid-cols-2 gap-2`,children:[m&&(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-[10px] uppercase font-bold text-[#64101B] block`,children:`Llave BBVA`}),(0,N.jsx)(`span`,{className:`font-mono-tabular font-bold text-[#181513]`,children:f})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>M(`bbva`,f),className:`px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold`,children:A===`bbva`?`Copiado`:`Copiar`})]}),g&&(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#E2D5C5]`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-[10px] uppercase font-bold text-[#EB6B1D] block`,children:`Nequi`}),(0,N.jsx)(`span`,{className:`font-mono-tabular font-bold text-[#181513]`,children:p})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>M(`nequi`,p),className:`px-2 py-1 rounded bg-[#181513] text-white text-[11px] font-semibold`,children:A===`nequi`?`Copiado`:`Copiar`})]})]})]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`label`,{className:`block text-xs font-semibold text-[#5A2E1B] mb-1`,children:`Observaciones (opcional)`}),(0,N.jsx)(`input`,{type:`text`,value:Te,onChange:e=>T(e.target.value),placeholder:`Portería, sin cebolla, etc.`,className:`w-full px-3 py-2 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm`})]})]}),(0,N.jsxs)(`div`,{className:`flex items-center justify-between px-1`,children:[(0,N.jsx)(`span`,{className:`text-sm font-semibold text-[#181513]`,children:y?`Resumen (${x.length} almuerzo/s)`:`Total estimado`}),(0,N.jsx)(`span`,{className:`font-mono-tabular text-lg sm:text-xl font-bold text-[#64101B]`,children:y?Ge>0?`Plan + ${j(Ge)}`:`Sin costo (Plan)`:`${j(Ge)} + envío`})]}),(0,N.jsx)(`button`,{type:`submit`,disabled:Ee||Ke,className:`w-full py-3.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-sm font-semibold transition-colors disabled:opacity-50`,children:Ee?`Confirmando...`:y?`Confirmar (${x.length}) y Cruzar con mi Plan`:`Enviar Solicitud (${x.length})`})]})})]})})}var pt={pendiente:`bg-[#FFF3EA] text-[#9A3E08] border-[#F3C8A8]`,preparando:`bg-[#FCEEEF] text-[#64101B] border-[#E6B8BE]`,en_camino:`bg-[#181513] text-white border-[#181513]`,entregado:`bg-[#EEF6F0] text-[#2D6A4F] border-[#B7DBC2]`,cancelado:`bg-[#F2EAE0] text-[#66584E] border-[#D8C9B8]`};function mt({orders:e,appsScriptUrl:t,onRefresh:n,onOpenDelivery:r}){let[i,a]=(0,h.useState)(``),[o,s]=(0,h.useState)(`activos`),[c,l]=(0,h.useState)(!1),u=Re(i),d=A(),f=e.filter(e=>Ke(e.createdAt)),p=f.map((e,t)=>({order:e,orderNumber:f.length-t})).filter(({order:e,orderNumber:t})=>{if(o===`activos`&&(e.status===`entregado`||e.status===`cancelado`))return!1;if(!u)return!0;let n=Re(e.orderCode).includes(u),r=`#${t}`.includes(u)||String(t)===u,i=e.planCardCode?Re(e.planCardCode).includes(u):!1;return n||r||i}),m=async()=>{l(!0),await n(),l(!1)};return(0,N.jsxs)(`section`,{className:`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6`,children:[(0,N.jsxs)(`div`,{className:`flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E2D5C5]`,children:[(0,N.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,N.jsxs)(`div`,{className:`text-xs font-semibold text-[#64101B] uppercase tracking-wider`,children:[`Cola de Domicilios de Hoy · `,d]}),(0,N.jsx)(`h1`,{className:`font-display text-3xl font-bold text-[#1D1815]`,children:`Pedidos en Cola`}),(0,N.jsxs)(`p`,{className:`text-sm text-[#66584E] max-w-2xl`,children:[`Solo se muestran los pedidos del día de hoy ordenados por turno y código de plan`,` `,(0,N.jsx)(`span`,{className:`font-mono-tabular font-semibold text-[#181513]`,children:`CAT-XXXX-YYY`}),` `,`sin exponer nombres.`]})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5`,children:[t.trim()&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>void m(),disabled:c,className:`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#D8C9B8] bg-white hover:bg-[#F2EAE0] text-xs font-semibold text-[#181513] disabled:opacity-60`,children:[(0,N.jsx)(he,{className:`w-3.5 h-3.5 ${c?`animate-spin`:``}`}),(0,N.jsx)(`span`,{children:c?`Actualizando...`:`Actualizar lista`})]}),(0,N.jsxs)(`button`,{type:`button`,onClick:r,className:`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap`,children:[(0,N.jsx)(ye,{className:`w-4 h-4`}),(0,N.jsx)(`span`,{children:`Pedir Domicilio`})]})]})]}),(0,N.jsxs)(`div`,{className:`flex flex-col sm:flex-row sm:items-center justify-between gap-3`,children:[(0,N.jsxs)(`div`,{className:`relative flex-1 max-w-md`,children:[(0,N.jsx)(_e,{className:`w-4 h-4 text-[#8C7B6E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none`}),(0,N.jsx)(`input`,{type:`text`,value:i,onChange:e=>a(e.target.value),placeholder:`Busca por orden (ej. #1, PED-2401) o plan CAT-1235-TRE`,className:`w-full pl-10 pr-3 py-2.5 rounded-lg border border-[#D8C9B8] bg-white text-sm text-[#1D1815] placeholder:text-[#9A8B7E] focus:outline-none focus:border-[#64101B]`})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1 p-1 bg-[#F2EAE0] rounded-lg w-fit`,children:[(0,N.jsxs)(`button`,{type:`button`,onClick:()=>s(`activos`),className:`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${o===`activos`?`bg-[#181513] text-white`:`text-[#66584E] hover:text-[#181513]`}`,children:[`En cola (`,f.filter(e=>e.status!==`entregado`&&e.status!==`cancelado`).length,`)`]}),(0,N.jsxs)(`button`,{type:`button`,onClick:()=>s(`todos`),className:`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${o===`todos`?`bg-[#181513] text-white`:`text-[#66584E] hover:text-[#181513]`}`,children:[`Hoy (`,f.length,`)`]})]})]}),p.length===0?(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-2xl p-10 text-center space-y-3`,children:[(0,N.jsx)(te,{className:`w-8 h-8 text-[#EB6B1D] mx-auto`}),(0,N.jsx)(`h2`,{className:`font-display text-xl font-bold text-[#1D1815]`,children:i.trim()?`No encontramos órdenes de hoy para "${i}"`:`No hay pedidos en cola hoy`}),(0,N.jsx)(`p`,{className:`text-sm text-[#66584E] max-w-md mx-auto`,children:`Cuando realices un pedido hoy, aparecerá aquí con su número de orden y estado de preparación.`})]}):(0,N.jsx)(`div`,{className:`grid gap-4`,children:p.map(({order:e,orderNumber:t})=>(0,N.jsxs)(`article`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4`,children:[(0,N.jsxs)(`div`,{className:`space-y-2 flex-1`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2.5 text-xs`,children:[(0,N.jsxs)(`span`,{className:`font-mono-tabular font-bold text-white bg-[#181513] px-2.5 py-0.5 rounded-md`,children:[`Orden #`,t]}),(0,N.jsx)(`span`,{className:`font-mono-tabular font-bold text-[#64101B]`,children:e.orderCode}),(0,N.jsx)(`span`,{className:`px-2.5 py-0.5 rounded-md border text-[11px] font-semibold ${pt[e.status]}`,children:et[e.status]}),(0,N.jsxs)(`span`,{className:`text-[#66584E] font-mono-tabular`,children:[`Entrega: `,e.deliveryTime]}),e.planCardCode&&(0,N.jsxs)(`span`,{className:`font-mono-tabular font-semibold text-[#64101B] bg-[#FCEEEF] border border-[#E6B8BE] px-2 py-0.5 rounded-md`,children:[`Plan `,e.planCardCode]})]}),(0,N.jsxs)(`div`,{className:`space-y-1 pt-0.5`,children:[e.items.map(e=>(0,N.jsxs)(`div`,{className:`text-xs sm:text-sm text-[#4B3F37]`,children:[(0,N.jsxs)(`strong`,{className:`text-[#1D1815]`,children:[e.quantity,`x `,e.name]}),e.details?` — ${e.details}`:``]},e.id)),e.notes&&(0,N.jsxs)(`p`,{className:`text-xs text-[#66584E]`,children:[`Nota de cocina: `,e.notes]})]})]}),(0,N.jsxs)(`div`,{className:`flex sm:flex-col items-end justify-between gap-2 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#F2EAE0]`,children:[(0,N.jsxs)(`div`,{className:`text-right`,children:[(0,N.jsx)(`div`,{className:`text-[11px] text-[#66584E] uppercase`,children:`Modalidad`}),(0,N.jsx)(`div`,{className:`font-mono-tabular font-bold text-base text-[#64101B]`,children:e.paymentMethod===`plan_tiquetera`?`Sin costo · Plan`:`${j(e.totalCOP)} + envío`})]}),(0,N.jsx)(`div`,{className:`text-[11px] font-mono-tabular text-[#8C7B6E]`,children:new Date(e.createdAt).toLocaleTimeString(`es-CO`,{hour:`2-digit`,minute:`2-digit`})})]})]},e.id))}),(0,N.jsxs)(`div`,{className:`text-xs text-[#66584E] pt-2`,children:[`¿Dudas sobre tu domicilio? Escríbenos al`,` `,(0,N.jsx)(`span`,{className:`font-mono-tabular font-semibold text-[#181513]`,children:D.phoneDisplay}),` `,`o visítanos en`,` `,(0,N.jsx)(`a`,{href:D.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`text-[#64101B] font-semibold underline underline-offset-2`,children:D.address}),`.`]})]})}function ht({clients:e,transactions:t,appsScriptUrl:n,onUsePlanForOrder:r}){let[i,a]=(0,h.useState)(``),[o,s]=(0,h.useState)(!1),[c,l]=(0,h.useState)(!1),[u,d]=(0,h.useState)([]),[f,p]=(0,h.useState)(null),[m,g]=(0,h.useState)(``),_=async(t,r)=>{t&&t.preventDefault();let a=(r??i).trim();if(a){if(s(!0),g(``),p(null),n.trim()){l(!0);let e=await Xe(n,`lookupPlan`,{query:a});if(l(!1),e.ok&&e.data&&typeof e.data==`object`){let t=e.data;if(t.ok&&Array.isArray(t.clients)){d(t.clients),p(t.transactions??[]);return}}g(`No se pudo consultar en línea; mostrando resultados locales.`)}d(Be(e,a))}},y=f??t;return(0,N.jsx)(`section`,{className:`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8`,children:(0,N.jsxs)(`div`,{className:`grid lg:grid-cols-12 gap-8 items-start`,children:[(0,N.jsxs)(`div`,{className:`lg:col-span-5 space-y-6`,children:[(0,N.jsxs)(`div`,{className:`space-y-2`,children:[(0,N.jsx)(`div`,{className:`text-xs font-semibold text-[#64101B] uppercase tracking-wider`,children:`Tiquetera Digital · Plan de 10 Almuerzos`}),(0,N.jsx)(`h2`,{className:`font-display text-3xl font-bold text-[#1D1815] [text-wrap:balance]`,children:`Consulta tu saldo y movimientos`}),(0,N.jsx)(`p`,{className:`text-sm text-[#66584E] leading-relaxed`,children:`Ingresa tu nombre, número de celular o el código único de tu tarjeta de plan para ver tus almuerzos disponibles y reservar tu próximo domicilio.`})]}),(0,N.jsxs)(`form`,{onSubmit:e=>_(e),className:`bg-white border border-[#E2D5C5] rounded-xl p-5 space-y-4`,children:[(0,N.jsx)(`label`,{htmlFor:`plan-lookup-input`,className:`block text-xs font-semibold text-[#5A2E1B]`,children:`Buscar por nombre, teléfono o código único`}),(0,N.jsxs)(`div`,{className:`flex gap-2`,children:[(0,N.jsxs)(`div`,{className:`relative flex-1`,children:[(0,N.jsx)(_e,{className:`w-4 h-4 text-[#8C7B6E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none`}),(0,N.jsx)(`input`,{id:`plan-lookup-input`,type:`text`,value:i,onChange:e=>a(e.target.value),placeholder:`Ej. CAT-1235-TRE, Camila o 3104829130`,className:`w-full pl-10 pr-3 py-2.5 rounded-lg border border-[#D8C9B8] bg-[#FAF7F2] text-sm text-[#1D1815] placeholder:text-[#9A8B7E] focus:outline-none focus:border-[#64101B]`})]}),(0,N.jsx)(`button`,{type:`submit`,disabled:c,className:`px-4 py-2.5 rounded-lg bg-[#64101B] hover:bg-[#4e0b14] text-white text-sm font-semibold transition-colors whitespace-nowrap disabled:opacity-60`,children:c?`Buscando...`:`Consultar`})]}),e.length>0&&!n&&(0,N.jsxs)(`div`,{className:`pt-2 border-t border-[#F2EAE0] flex flex-wrap items-center gap-2 text-xs text-[#66584E]`,children:[(0,N.jsx)(`span`,{children:`Tarjetas de prueba:`}),e.slice(0,3).map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>{a(e.cardCode),_(void 0,e.cardCode)},className:`font-mono-tabular underline hover:text-[#64101B]`,children:e.cardCode},e.id))]})]}),(0,N.jsxs)(`div`,{className:`bg-[#F2EAE0] border border-[#E2D5C5] rounded-xl p-5 space-y-3`,children:[(0,N.jsxs)(`div`,{className:`flex items-baseline justify-between`,children:[(0,N.jsx)(`h3`,{className:`font-display text-lg font-bold text-[#64101B]`,children:`¿Aún no tienes tu Plan?`}),(0,N.jsx)(`span`,{className:`font-mono-tabular font-bold text-[#1D1815]`,children:j(D.planPrice)})]}),(0,N.jsxs)(`ul`,{className:`text-xs text-[#4B3F37] space-y-1.5`,children:[(0,N.jsxs)(`li`,{children:[`• 10 almuerzos a tu elección (`,j(D.planPricePerLunch),` por almuerzo)`]}),(0,N.jsx)(`li`,{children:`• Domicilio GRATIS en cada pedido en nuestra zona`}),(0,N.jsx)(`li`,{children:`• 1 proteína adicional SIN costo (válido en un almuerzo)`}),(0,N.jsx)(`li`,{children:`• 3 acompañamientos en lugar de 2 en cada almuerzo`})]}),(0,N.jsxs)(`a`,{href:`https://wa.me/${D.phoneRaw}?text=Hola%20Catatumbo%2C%20quiero%20adquirir%20mi%20Plan%20de%2010%20Almuerzos%20(%24179.900).`,target:`_blank`,rel:`noreferrer`,className:`inline-flex items-center gap-2 text-xs font-semibold text-[#64101B] hover:underline pt-1`,children:[(0,N.jsxs)(`span`,{children:[`Solicitar mi tiquetera por WhatsApp (`,D.phoneDisplay,`)`]}),(0,N.jsx)(v,{className:`w-3.5 h-3.5`})]})]})]}),(0,N.jsxs)(`div`,{className:`lg:col-span-7 space-y-6`,children:[m&&(0,N.jsx)(`div`,{className:`p-3 rounded-lg bg-[#FEF7E6] border border-[#EED29B] text-xs text-[#7C4706]`,children:m}),!o&&(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-2xl p-8 text-center space-y-3`,children:[(0,N.jsx)(Se,{className:`w-10 h-10 text-[#64101B] mx-auto`}),(0,N.jsx)(`h3`,{className:`font-display text-xl font-bold text-[#1D1815]`,children:`Tu Tiquetera Catatumbo en tiempo real`}),(0,N.jsxs)(`p`,{className:`text-sm text-[#66584E] max-w-md mx-auto`,children:[`Escribe tu código único (por ejemplo `,(0,N.jsx)(`span`,{className:`font-mono-tabular`,children:`CAT-1235-TRE`}),`), tu teléfono o tu nombre para visualizar tus sellos restantes.`]})]}),o&&!c&&u.length===0&&(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-2xl p-8 text-center space-y-2`,children:[(0,N.jsxs)(`h3`,{className:`font-display text-xl font-bold text-[#1D1815]`,children:[`No encontramos un plan con "`,i,`"`]}),(0,N.jsxs)(`p`,{className:`text-sm text-[#66584E]`,children:[`Verifica tu código único de tarjeta o número celular, o escríbenos al`,` `,(0,N.jsx)(`span`,{className:`font-mono-tabular font-semibold`,children:D.phoneDisplay}),`.`]})]}),u.map(e=>{let t=Math.max(0,e.totalLunches-e.remainingLunches),n=y.filter(t=>t.cardCode.toUpperCase()===e.cardCode.toUpperCase());return(0,N.jsxs)(`div`,{className:`space-y-4`,children:[(0,N.jsxs)(`div`,{className:`bg-[#64101B] text-white rounded-2xl p-6 sm:p-7 space-y-6`,children:[(0,N.jsxs)(`div`,{className:`flex flex-wrap items-start justify-between gap-4`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`div`,{className:`text-xs text-rose-200 font-medium uppercase tracking-wider`,children:`Tarjeta Oficial · Plan de Almuerzos`}),(0,N.jsx)(`h3`,{className:`font-display text-2xl font-bold mt-1`,children:e.name}),(0,N.jsxs)(`div`,{className:`text-xs text-rose-100 mt-0.5 font-mono-tabular`,children:[`Tel. `,e.phone,` · Estado:`,` `,(0,N.jsx)(`span`,{className:`capitalize font-semibold`,children:e.status})]})]}),(0,N.jsxs)(`div`,{className:`bg-white/15 border border-white/20 rounded-xl px-4 py-2 text-right`,children:[(0,N.jsx)(`div`,{className:`text-[11px] text-rose-200 uppercase`,children:`Código único`}),(0,N.jsx)(`div`,{className:`font-mono-tabular text-lg font-bold tracking-wide`,children:e.cardCode})]})]}),(0,N.jsxs)(`div`,{className:`space-y-3`,children:[(0,N.jsxs)(`div`,{className:`flex items-baseline justify-between`,children:[(0,N.jsx)(`span`,{className:`text-sm text-rose-100`,children:`Saldo disponible`}),(0,N.jsxs)(`span`,{className:`font-mono-tabular text-2xl font-bold`,children:[e.remainingLunches,` / `,e.totalLunches,` almuerzos`]})]}),(0,N.jsx)(`div`,{className:`grid grid-cols-5 sm:grid-cols-10 gap-2`,"aria-label":`Tiquetera de 10 almuerzos`,children:Array.from({length:e.totalLunches}).map((e,n)=>{let r=n<t;return(0,N.jsx)(`div`,{className:`rounded-lg py-2 px-1 text-center border text-xs font-mono-tabular flex flex-col items-center justify-center gap-0.5 ${r?`bg-black/25 border-white/15 text-rose-200/70`:`bg-white text-[#64101B] border-white font-bold`}`,children:r?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(b,{className:`w-3.5 h-3.5`}),(0,N.jsx)(`span`,{className:`text-[10px]`,children:`Usado`})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`span`,{children:[`#`,n+1]}),(0,N.jsx)(`span`,{className:`text-[10px]`,children:`Libre`})]})},n)})})]}),(0,N.jsxs)(`div`,{className:`pt-4 border-t border-white/15 flex flex-wrap items-center justify-between gap-4`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2 text-xs text-rose-100`,children:[(0,N.jsx)(ie,{className:`w-4 h-4 text-[#EB6B1D] shrink-0`}),(0,N.jsxs)(`span`,{children:[`Proteína extra sin costo:`,` `,(0,N.jsx)(`strong`,{className:`text-white`,children:e.bonusProteinAvailable?`Disponible`:`Ya redimida`})]})]}),e.remainingLunches>0&&(0,N.jsxs)(`button`,{type:`button`,onClick:()=>r(e),className:`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#EB6B1D] hover:bg-[#d65c12] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap`,children:[(0,N.jsx)(S,{className:`w-4 h-4`}),(0,N.jsx)(`span`,{children:`Reservar almuerzo con mi plan`})]})]})]}),(0,N.jsxs)(`div`,{className:`bg-white border border-[#E2D5C5] rounded-xl p-5`,children:[(0,N.jsxs)(`h4`,{className:`text-sm font-bold text-[#1D1815] mb-3`,children:[`Historial de movimientos (`,n.length,`)`]}),n.length===0?(0,N.jsx)(`p`,{className:`text-xs text-[#66584E]`,children:`Aún no hay consumos registrados en esta tarjeta.`}):(0,N.jsx)(`div`,{className:`overflow-x-auto`,children:(0,N.jsxs)(`table`,{className:`w-full text-xs`,children:[(0,N.jsx)(`thead`,{children:(0,N.jsxs)(`tr`,{className:`text-left text-[#66584E] border-b border-[#EFE6DA]`,children:[(0,N.jsx)(`th`,{className:`py-2 pr-3 font-semibold`,children:`Fecha`}),(0,N.jsx)(`th`,{className:`py-2 pr-3 font-semibold`,children:`Detalle`}),(0,N.jsx)(`th`,{className:`py-2 pr-3 font-semibold text-right`,children:`Movimiento`}),(0,N.jsx)(`th`,{className:`py-2 font-semibold text-right`,children:`Saldo`})]})}),(0,N.jsx)(`tbody`,{children:n.map(e=>(0,N.jsxs)(`tr`,{className:`border-b border-[#FAF7F2] last:border-0`,children:[(0,N.jsx)(`td`,{className:`py-2.5 pr-3 font-mono-tabular text-[#66584E] whitespace-nowrap`,children:new Date(e.timestamp).toLocaleDateString(`es-CO`,{month:`short`,day:`numeric`})}),(0,N.jsx)(`td`,{className:`py-2.5 pr-3 text-[#1D1815]`,children:e.note}),(0,N.jsx)(`td`,{className:`py-2.5 pr-3 text-right font-mono-tabular font-semibold ${e.delta<0?`text-[#64101B]`:`text-[#2D6A4F]`}`,children:e.delta>0?`+${e.delta}`:e.delta}),(0,N.jsx)(`td`,{className:`py-2.5 text-right font-mono-tabular font-bold text-[#1D1815]`,children:e.balanceAfter})]},e.id))})]})})]})]},e.id)})]})]})})}function P({name:e,price:t,description:n,darkText:r=!1,accentPrice:i=`#64101B`}){return(0,N.jsxs)(`div`,{className:`space-y-0.5`,children:[(0,N.jsxs)(`div`,{className:`flex items-baseline gap-2`,children:[(0,N.jsx)(`span`,{className:`font-bold text-base sm:text-lg shrink-0 ${r?`text-[#231812]`:`text-[#2B1B14]`}`,children:e}),(0,N.jsx)(`span`,{"aria-hidden":`true`,className:`flex-1 border-b-2 border-dotted border-current opacity-35 translate-y-[-3px]`}),(0,N.jsx)(`span`,{style:{color:i},className:`font-mono-tabular font-extrabold text-lg sm:text-xl shrink-0`,children:t})]}),n&&(0,N.jsx)(`p`,{className:`text-xs sm:text-sm leading-snug ${r?`text-[#2D180C]/90`:`text-[#5A4D44]`}`,children:n})]})}function gt({slot:e}){return(0,N.jsx)(`div`,{className:`rounded-2xl overflow-hidden border border-[#E2D5C5] bg-white`,children:(0,N.jsx)(`img`,{src:e.imageUrl,alt:e.title||`Menú Catatumbo HD`,className:`w-full h-auto block object-contain`})})}function _t({visualMenuSlots:e=De,hideDefaultMenuCards:t=!1}){let n=new Map(e.map(e=>[e.id,e])),r=e=>n.get(e),i=new Set([`slot-portada`,`slot-desayunos`,`slot-favoritos`,`slot-bowls`,`slot-extras`,`slot-cierre`]),a=e.filter(e=>!i.has(e.id)&&e.enabled!==!1&&!!e.imageUrl.trim()),o=r(`slot-portada`),s=r(`slot-desayunos`),c=r(`slot-favoritos`),l=r(`slot-bowls`),u=r(`slot-extras`),d=r(`slot-cierre`),f=e.some(e=>e.enabled!==!1&&!!e.imageUrl.trim()),p=()=>o?.enabled===!1?null:o?.imageUrl.trim()?(0,N.jsx)(gt,{slot:o}):t?null:(0,N.jsxs)(`div`,{className:`rounded-2xl overflow-hidden bg-[#181513] text-white border border-black/20`,children:[(0,N.jsxs)(`div`,{className:`px-6 sm:px-10 pt-10 pb-8 text-center space-y-4`,children:[(0,N.jsx)(st,{className:`w-48 sm:w-56 h-auto text-white mx-auto`}),(0,N.jsx)(`h1`,{className:`font-sans text-5xl sm:text-6xl font-black tracking-tight text-[#EB6B1D] leading-none`,children:`MENÚ`}),(0,N.jsx)(`div`,{className:`inline-block bg-[#D4B093] text-[#181513] px-6 py-1.5 rounded-sm font-medium italic text-sm sm:text-base`,children:D.tagline}),(0,N.jsxs)(`p`,{className:`text-xs text-stone-300 max-w-md mx-auto pt-1`,children:[`Carta visual oficial de Catatumbo · Abiertos desde las `,D.openHourText]})]}),(0,N.jsxs)(`div`,{className:`bg-[#D4B093] text-[#181513] px-6 py-3 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-semibold`,children:[(0,N.jsxs)(`span`,{className:`inline-flex items-center gap-1.5`,children:[(0,N.jsx)(se,{className:`w-4 h-4 text-[#64101B]`}),(0,N.jsx)(`span`,{children:D.instagram})]}),(0,N.jsx)(`span`,{className:`text-[#64101B]/40 hidden sm:inline`,children:`|`}),(0,N.jsxs)(`span`,{className:`inline-flex items-center gap-1.5 font-mono-tabular`,children:[(0,N.jsx)(fe,{className:`w-4 h-4 text-[#64101B]`}),(0,N.jsx)(`span`,{children:D.secondaryPhone})]}),(0,N.jsx)(`span`,{className:`text-[#64101B]/40 hidden sm:inline`,children:`|`}),(0,N.jsxs)(`a`,{href:D.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`inline-flex items-center gap-1.5 hover:text-[#64101B] underline underline-offset-2`,children:[(0,N.jsx)(le,{className:`w-4 h-4 text-[#64101B]`}),(0,N.jsx)(`span`,{children:D.address})]})]})]}),m=()=>(0,N.jsxs)(`article`,{className:`rounded-2xl bg-[#EB6B1D] p-6 sm:p-8 flex flex-col justify-between space-y-6`,children:[(0,N.jsxs)(`div`,{className:`space-y-6`,children:[(0,N.jsxs)(`div`,{className:`text-center space-y-1`,children:[(0,N.jsx)(`h2`,{className:`font-display text-3xl sm:text-4xl font-bold text-white italic leading-tight`,children:`Desayunos que enamoran`}),(0,N.jsx)(`p`,{className:`text-xs font-semibold text-[#3C1B09]`,children:`Preparados al momento · 8:00 a.m. – 11:00 a.m.`})]}),(0,N.jsxs)(`div`,{className:`space-y-4`,children:[(0,N.jsx)(P,{name:`Arepa rellena (1 sabor)`,price:`$ 9.900`,description:`Clásica, doradita y rellena con tu sabor favorito.`,darkText:!0,accentPrice:`#3D1908`}),(0,N.jsx)(P,{name:`Arepa mixta (2 sabores)`,price:`$ 14.900`,description:`Perfecta para los indecisos. ¡Dos sabores en una sola mordida!`,darkText:!0,accentPrice:`#3D1908`}),(0,N.jsx)(P,{name:`Huevos al gusto con arepitas`,price:`$ 10.900`,description:`Tradicional y fresco.`,darkText:!0,accentPrice:`#3D1908`}),(0,N.jsx)(P,{name:`Arepa de choclo`,price:`$ 9.900`,description:`Dorada, crujiente, con mucho queso derretido y suero costeño cremoso.`,darkText:!0,accentPrice:`#3D1908`})]})]}),(0,N.jsx)(`div`,{className:`pt-3 border-t border-black/15 text-xs font-medium text-[#2D180C]`,children:`Luego de las 11:00 a.m. no ofrecemos desayunos con huevos; las arepas de sabores quedan bajo aprobación.`})]}),h=()=>(0,N.jsxs)(`article`,{className:`rounded-2xl bg-white border border-[#E2D5C5] p-6 sm:p-8 flex flex-col justify-between space-y-6`,children:[(0,N.jsxs)(`div`,{className:`space-y-6`,children:[(0,N.jsxs)(`div`,{className:`text-center space-y-1`,children:[(0,N.jsx)(`h2`,{className:`font-display text-3xl sm:text-4xl font-bold text-[#EB6B1D] italic leading-tight`,children:`Nuestros Favoritos`}),(0,N.jsx)(`p`,{className:`text-xs font-semibold text-[#64101B]`,children:`Desayunos especiales de la casa (8:00 a.m. – 11:00 a.m.)`})]}),(0,N.jsxs)(`div`,{className:`space-y-5`,children:[(0,N.jsx)(P,{name:`Huevos napolitanos`,price:`$ 12.900`,description:`Huevos suaves en salsa napolitana, con perejil fresco y un toque de oliva. Acompañados de pan crujiente.`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Huevos poché libaneses`,price:`$ 14.900`,description:`Huevos poché sobre pan pita con especias, tocineta, pimentón y perejil fresco. Cubiertos con nuestra salsa cremosa especial… ¡una delicia única!`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Desayuno típico`,price:`$ 16.900`,description:`Dos arepitas, huevo frito, fríjoles, queso rallado, aguacate y proteína a elección. ¡Un clásico para comenzar el día con energía!`,accentPrice:`#64101B`})]})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-3 pt-3 border-t border-[#F2EAE0]`,children:[(0,N.jsx)(`div`,{className:`w-12 h-12 rounded-xl bg-[#181513] text-[#EB6B1D] flex items-center justify-center shrink-0`,children:(0,N.jsx)(T,{className:`w-5 h-5`})}),(0,N.jsxs)(`div`,{className:`text-xs text-[#5A4D44]`,children:[(0,N.jsx)(`strong`,{className:`text-[#181513] block`,children:D.subtagline}),(0,N.jsxs)(`span`,{children:[`Arepas, bowls y café recién hechos en `,D.address,`.`]})]})]})]});return(0,N.jsxs)(`section`,{className:`max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-6`,children:[t&&!f&&(0,N.jsxs)(`div`,{className:`rounded-2xl border border-dashed border-[#D8C9B8] bg-white p-10 text-center space-y-2`,children:[(0,N.jsx)(`h2`,{className:`font-display text-2xl font-bold text-[#1D1815]`,children:`Espacios listos para tus imágenes HD`}),(0,N.jsx)(`p`,{className:`text-sm text-[#66584E]`,children:`Ingresa al panel Admin → Menú Visual (HD) para subir tus páginas del menú en alta calidad.`})]}),p(),(()=>{let e=s?.enabled!==!1&&!!s?.imageUrl.trim(),n=c?.enabled!==!1&&!!c?.imageUrl.trim(),r=s?.enabled!==!1&&!e&&!t,i=c?.enabled!==!1&&!n&&!t;return r&&i?(0,N.jsxs)(`div`,{className:`grid md:grid-cols-2 gap-6 items-stretch`,children:[m(),h()]}):(0,N.jsxs)(`div`,{className:`space-y-6`,children:[e&&s&&(0,N.jsx)(gt,{slot:s}),r&&m(),n&&c&&(0,N.jsx)(gt,{slot:c}),i&&h()]})})(),l?.enabled===!1?null:l?.imageUrl.trim()?(0,N.jsx)(gt,{slot:l}):t?null:(0,N.jsxs)(`article`,{className:`rounded-2xl overflow-hidden bg-gradient-to-b from-[#231B16] via-[#5F3418] to-[#C86419] text-white p-6 sm:p-10 space-y-8`,children:[(0,N.jsxs)(`div`,{className:`grid md:grid-cols-2 gap-8 items-center`,children:[(0,N.jsxs)(`div`,{className:`text-center md:text-left space-y-3`,children:[(0,N.jsx)(`div`,{className:`font-display text-3xl sm:text-4xl font-bold italic`,children:`Bowl Tradicional`}),(0,N.jsx)(`div`,{className:`inline-block bg-[#EB6B1D] text-white font-mono-tabular font-extrabold text-2xl sm:text-3xl px-5 py-1.5 rounded-xl`,children:`$ 19.900`}),(0,N.jsxs)(`div`,{className:`text-sm text-stone-100 leading-relaxed pt-1`,children:[(0,N.jsx)(`strong`,{className:`block text-white`,children:`Arma tu bowl a tu gusto:`}),`elige 1 base, 1 proteína, 2 acompañamientos y ensalada.`,` `,(0,N.jsx)(`em`,{className:`text-[#FAD4B8]`,children:`Incluye sopa o crema del día y jugo natural.`})]})]}),(0,N.jsxs)(`div`,{className:`bg-black/25 border border-white/15 rounded-2xl p-5 flex items-center justify-around gap-2 text-center`,children:[(0,N.jsxs)(`div`,{className:`space-y-1`,children:[(0,N.jsx)(T,{className:`w-7 h-7 mx-auto text-[#EB6B1D]`}),(0,N.jsx)(`div`,{className:`text-[11px] font-semibold`,children:`1 Base`})]}),(0,N.jsx)(`span`,{className:`text-xl font-bold text-[#EB6B1D]`,children:`+`}),(0,N.jsxs)(`div`,{className:`space-y-1`,children:[(0,N.jsx)(w,{className:`w-7 h-7 mx-auto text-[#EB6B1D]`}),(0,N.jsx)(`div`,{className:`text-[11px] font-semibold`,children:`1 Proteína`})]}),(0,N.jsx)(`span`,{className:`text-xl font-bold text-[#EB6B1D]`,children:`+`}),(0,N.jsxs)(`div`,{className:`space-y-1`,children:[(0,N.jsx)(ge,{className:`w-7 h-7 mx-auto text-[#EB6B1D]`}),(0,N.jsx)(`div`,{className:`text-[11px] font-semibold`,children:`2 Acomp. + Ensalada`})]}),(0,N.jsx)(`span`,{className:`text-xl font-bold text-[#EB6B1D]`,children:`=`}),(0,N.jsxs)(`div`,{className:`space-y-1`,children:[(0,N.jsx)(be,{className:`w-7 h-7 mx-auto text-white`}),(0,N.jsx)(`div`,{className:`text-[11px] font-semibold`,children:`Bowl + Sopa + Jugo`})]})]})]}),(0,N.jsxs)(`div`,{className:`pt-6 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4`,children:[(0,N.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,N.jsx)(`div`,{className:`font-display text-3xl sm:text-4xl font-bold italic text-[#181513]`,children:`Bowl Premium`}),(0,N.jsxs)(`p`,{className:`text-sm sm:text-base text-white/95`,children:[`La versión más completa, con `,(0,N.jsx)(`strong`,{className:`underline`,children:`dos proteínas`}),` en lugar de una.`]})]}),(0,N.jsx)(`div`,{className:`inline-block bg-[#64101B] text-white font-mono-tabular font-extrabold text-2xl sm:text-3xl px-6 py-2 rounded-xl w-fit shrink-0`,children:`$ 25.900`})]})]}),u?.enabled===!1?null:u?.imageUrl.trim()?(0,N.jsx)(gt,{slot:u}):t?null:(0,N.jsx)(`article`,{className:`rounded-2xl bg-gradient-to-br from-[#F5ECE2] to-[#DEC2A8] border border-[#DFC7B0] p-6 sm:p-10`,children:(0,N.jsxs)(`div`,{className:`grid md:grid-cols-2 gap-10`,children:[(0,N.jsxs)(`div`,{className:`space-y-5`,children:[(0,N.jsx)(`h2`,{className:`font-display text-3xl sm:text-4xl font-bold text-[#EB6B1D]`,children:`Extras`}),(0,N.jsxs)(`div`,{className:`space-y-3.5`,children:[(0,N.jsx)(P,{name:`Sopa o Crema`,price:`$ 6.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Ensalada al gusto`,price:`$ 5.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Acompañamientos`,price:`$ 3.000`,accentPrice:`#64101B`})]})]}),(0,N.jsxs)(`div`,{className:`space-y-5`,children:[(0,N.jsx)(`h2`,{className:`font-display text-3xl sm:text-4xl font-bold text-[#EB6B1D]`,children:`Bebidas`}),(0,N.jsxs)(`div`,{className:`space-y-3`,children:[(0,N.jsx)(P,{name:`Batido natural`,price:`$ 6.900`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Milo caliente o frío`,price:`$ 6.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Capuccino o americano`,price:`$ 5.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Coca-Cola`,price:`$ 3.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Ginger`,price:`$ 4.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Agua (sin o con gas)`,price:`$ 3.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Agua saborizada`,price:`$ 3.000`,accentPrice:`#64101B`}),(0,N.jsx)(P,{name:`Jugo del día`,price:`$ 3.000`,accentPrice:`#64101B`})]})]})]})}),d?.enabled===!1?null:d?.imageUrl.trim()?(0,N.jsx)(gt,{slot:d}):t?null:(0,N.jsxs)(`div`,{className:`rounded-2xl bg-[#181513] text-white px-6 py-8 text-center space-y-3`,children:[(0,N.jsx)(st,{className:`w-40 h-auto text-white mx-auto`}),(0,N.jsx)(`p`,{className:`font-display text-lg sm:text-xl font-semibold text-white`,children:`El balance perfecto, en las combinaciones de sabores.`}),(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-xs text-stone-300 font-mono-tabular`,children:[(0,N.jsxs)(`span`,{children:[`@`,D.instagram]}),(0,N.jsx)(`span`,{children:D.secondaryPhone}),(0,N.jsxs)(`span`,{children:[`Domicilios: `,D.phoneDisplay]}),(0,N.jsx)(`span`,{children:D.address})]})]}),a.map(e=>(0,N.jsx)(gt,{slot:e},e.id))]})}function vt(){let[e,t]=(0,h.useState)(()=>Ie()),[n,r]=(0,h.useState)(`menu-hoy`),[i,a]=(0,h.useState)([]),[o,s]=(0,h.useState)(!1),[c,l]=(0,h.useState)(!1),[u,d]=(0,h.useState)(null),[f,p]=(0,h.useState)(``);(0,h.useEffect)(()=>{Le(e)},[e]),(0,h.useEffect)(()=>{if(!e.settings.appsScriptUrl.trim())return;let n=!1;return(async()=>{let r=await Xe(e.settings.appsScriptUrl,`bootstrap`);if(!n&&r.ok&&r.data&&typeof r.data==`object`){let e=r.data;e.ok&&t(t=>Qe(t,e))}})(),()=>{n=!0}},[e.settings.appsScriptUrl]);let m=e=>{p(e),setTimeout(()=>p(``),3200)},g=e=>{r(e),window.scrollTo({top:0,behavior:`smooth`})},_=(e=!1)=>{l(e),s(!0)},v=(e,t)=>{a(n=>n.map(n=>n.id===e?{...n,quantity:n.quantity+t}:n).filter(e=>e.quantity>0))},y=e=>{a(t=>t.filter(t=>t.id!==e))},b=async(n,r)=>{let i=n.items.some(e=>e.bowlSelection?.useBonusProtein),a=Math.max(1,n.items.filter(e=>e.isCoveredByPlan).reduce((e,t)=>e+t.quantity,0)),o=n.paymentMethod===`plan_tiquetera`&&r!==null&&r.remainingLunches>=a;if(t(e=>{let t=e.clients,s=e.transactions;if(o&&r){let o=null;t=e.clients.map(e=>{if(e.cardCode.toUpperCase()!==r.cardCode.toUpperCase())return e;let t=Math.max(0,e.remainingLunches-a);return o={...e,remainingLunches:t,bonusProteinAvailable:!i&&e.bonusProteinAvailable,status:t>0?`activo`:`agotado`,updatedAt:new Date().toISOString()},o}),o&&(s=[Ze(o,`consumo`,-a,o.remainingLunches,`${a}x almuerzo(s)${i?` + proteína extra gratis`:``}`,n.id),...e.transactions])}return{...e,orders:[n,...e.orders],clients:t,transactions:s}}),e.settings.appsScriptUrl.trim()){let s=await M(e.settings.appsScriptUrl,`createOrder`,n);if(s.ok&&s.data&&typeof s.data==`object`&&t(e=>Qe(e,s.data)),o&&r){let o=await M(e.settings.appsScriptUrl,`deductOrderFromPlan`,{orderId:n.id,cardCode:r.cardCode,count:a,useBonusProtein:i});o.ok&&o.data&&typeof o.data==`object`&&t(e=>Qe(e,o.data))}}m(o&&r?`Pedido ${n.orderCode} cruzado con plan ${r.cardCode} (-${a}).`:`Pedido ${n.orderCode} registrado.`)},ee=async n=>{let r=new Date().toISOString(),i={id:`cli-${Date.now()}`,cardCode:n.cardCode.toUpperCase(),name:n.name,phone:n.phone,totalLunches:D.planLunchesCount,remainingLunches:D.planLunchesCount,bonusProteinAvailable:!0,status:`activo`,createdAt:r,updatedAt:r,address:n.address,notes:n.notes},a=Ze(i,`compra_plan`,10,10,`Activación Plan 10 Almuerzos ($179.900)`);if(t(e=>({...e,clients:[i,...e.clients],transactions:[a,...e.transactions]})),e.settings.appsScriptUrl.trim()){let n=await M(e.settings.appsScriptUrl,`registerClient`,i);n.ok&&n.data&&typeof n.data==`object`&&t(e=>Qe(e,n.data))}m(`Cliente ${i.name} registrado (${i.cardCode}).`)},te=async(n,r=!1,i)=>{let a=i||(r?`Bowl más proteína extra`:`Bowl tradicional`),o=null;if(t(e=>{let t=e.clients.map(e=>{if(e.cardCode.toUpperCase()!==n.toUpperCase()||e.remainingLunches<=0)return e;let t=e.remainingLunches-1;return o={...e,remainingLunches:t,bonusProteinAvailable:!r&&e.bonusProteinAvailable,status:t>0?`activo`:`agotado`,updatedAt:new Date().toISOString()},o});if(!o)return e;let i=Ze(o,`consumo`,-1,o.remainingLunches,a);return{...e,clients:t,transactions:[i,...e.transactions]}}),e.settings.appsScriptUrl.trim()){let i=await M(e.settings.appsScriptUrl,`redeemLunch`,{cardCode:n,count:1,useBonusProtein:r,note:a});i.ok&&i.data&&typeof i.data==`object`&&t(e=>Qe(e,i.data))}m(`Descontado 1 almuerzo de ${n}.`)},x=async n=>{let r=We(e.clients),i=null;if(t(e=>{let t=e.clients.find(e=>e.cardCode.toUpperCase()===n.toUpperCase());if(!t)return e;let a=new Date().toISOString(),o=Math.max(0,t.remainingLunches)+D.planLunchesCount;i={id:`cli-${Date.now()}`,cardCode:r,name:t.name,phone:t.phone,address:t.address,totalLunches:o,remainingLunches:o,bonusProteinAvailable:!0,status:`activo`,createdAt:a,updatedAt:a,notes:t.notes};let s=e.clients.map(e=>e.cardCode.toUpperCase()===n.toUpperCase()?{...e,remainingLunches:0,status:`agotado`,updatedAt:a,notes:`Renovada a nueva tarjeta ${r}`}:e),c=Ze(i,`renovacion`,o,o,`Renovación Plan +10 almuerzos ($179.900)`);return{...e,clients:[i,...s],transactions:[c,...e.transactions]}}),e.settings.appsScriptUrl.trim()){let i=await M(e.settings.appsScriptUrl,`renewPlan`,{cardCode:n,newCardCode:r,addCount:D.planLunchesCount});i.ok&&i.data&&typeof i.data==`object`&&t(e=>Qe(e,i.data))}m(`Nueva tarjeta ${r} asignada al titular (+10 almuerzos).`)},ne=async n=>{let r=null;if(t(e=>{let t=e.clients.map(e=>e.cardCode.toUpperCase()===n.toUpperCase()?(r={...e,bonusProteinAvailable:!e.bonusProteinAvailable,updatedAt:new Date().toISOString()},r):e);if(!r)return e;let i=Ze(r,`proteina_extra`,0,r.remainingLunches,r.bonusProteinAvailable?`Proteína adicional sin costo habilitada`:`Proteína adicional sin costo redimida`);return{...e,clients:t,transactions:[i,...e.transactions]}}),e.settings.appsScriptUrl.trim()){let r=await M(e.settings.appsScriptUrl,`toggleBonusProtein`,{cardCode:n});r.ok&&r.data&&typeof r.data==`object`&&t(e=>Qe(e,r.data))}},S=async(n,r)=>{if(t(e=>({...e,dailyMenu:n,presets:r})),e.settings.appsScriptUrl.trim()){let i=await M(e.settings.appsScriptUrl,`saveDailyMenu`,{dailyMenu:n,presets:r});i.ok&&i.data&&typeof i.data==`object`&&t(e=>Qe(e,i.data))}m(`Menú diario publicado.`)},re=async(n,r)=>{if(t(e=>({...e,orders:e.orders.map(e=>e.id===n?{...e,status:r}:e)})),e.settings.appsScriptUrl.trim()){let i=await M(e.settings.appsScriptUrl,`updateOrderStatus`,{orderId:n,status:r});i.ok&&i.data&&typeof i.data==`object`&&t(e=>Qe(e,i.data))}},C=async n=>{if(!n.planCardCode||n.planDeducted)return;let r=n.items.some(e=>e.bowlSelection?.useBonusProtein),i=Math.max(1,n.items.filter(e=>e.isCoveredByPlan).reduce((e,t)=>e+t.quantity,0)),a=null;if(t(e=>{let t=e.clients.map(e=>{if(e.cardCode.toUpperCase()!==n.planCardCode.toUpperCase()||e.remainingLunches<i)return e;let t=e.remainingLunches-i;return a={...e,remainingLunches:t,bonusProteinAvailable:!r&&e.bonusProteinAvailable,status:t>0?`activo`:`agotado`,updatedAt:new Date().toISOString()},a});if(!a)return e;let o=Ze(a,`consumo`,-i,a.remainingLunches,`${i}x almuerzo(s)${r?` + proteína extra gratis`:``}`,n.id);return{...e,clients:t,transactions:[o,...e.transactions],orders:e.orders.map(e=>e.id===n.id?{...e,planDeducted:!0}:e)}}),e.settings.appsScriptUrl.trim()){let a=await M(e.settings.appsScriptUrl,`deductOrderFromPlan`,{orderId:n.id,cardCode:n.planCardCode,count:i,useBonusProtein:r});a.ok&&a.data&&typeof a.data==`object`&&t(e=>Qe(e,a.data))}m(`Descontado(s) ${i} almuerzo(s) de ${n.planCardCode}.`)},w=async n=>{let r={...n,id:`exp-${Date.now()}`,createdAt:new Date().toISOString()};if(t(e=>({...e,expenses:[r,...e.expenses]})),e.settings.appsScriptUrl.trim()){let n=await M(e.settings.appsScriptUrl,`saveExpense`,r);n.ok&&n.data&&typeof n.data==`object`&&t(e=>Qe(e,n.data))}m(`Movimiento registrado en Gastos y Facturas.`)},ie=async n=>{let r=`pagado`;if(t(e=>({...e,expenses:e.expenses.map(e=>e.id===n?(r=e.status===`pagado`?`pendiente`:`pagado`,{...e,status:r}):e)})),e.settings.appsScriptUrl.trim()){let i=await M(e.settings.appsScriptUrl,`toggleExpenseStatus`,{expenseId:n,status:r});i.ok&&i.data&&typeof i.data==`object`&&t(e=>Qe(e,i.data))}},ae=async n=>{if(t(e=>({...e,expenses:e.expenses.filter(e=>e.id!==n)})),e.settings.appsScriptUrl.trim()){let r=await M(e.settings.appsScriptUrl,`deleteExpense`,{expenseId:n});r.ok&&r.data&&typeof r.data==`object`&&t(e=>Qe(e,r.data))}m(`Registro eliminado.`)},oe=async n=>{t(e=>({...e,settings:{...e.settings,...n}})),e.settings.appsScriptUrl.trim()&&await M(e.settings.appsScriptUrl,`updateConfig`,n),m(`Métodos de pago actualizados para el cliente.`)},se=async(n,r)=>{t(e=>({...e,settings:{...e.settings,visualMenuSlots:n,hideDefaultMenuCards:r}})),e.settings.appsScriptUrl.trim()&&await M(e.settings.appsScriptUrl,`updateConfig`,{visualMenuSlots:n,hideDefaultMenuCards:r}),m(`Menú Visual HD actualizado.`)},ce=async n=>{t(e=>({...e,settings:{...e.settings,storeOpen:n}})),e.settings.appsScriptUrl.trim()&&await M(e.settings.appsScriptUrl,`updateConfig`,{storeOpen:n}),m(n?`Estado actualizado: Local abierto.`:`Estado actualizado: Local cerrado.`)},le=async(n,r)=>{t(e=>({...e,settings:{...e.settings,appsScriptUrl:n,adminPin:r}})),n.trim()&&await M(n,`updateConfig`,{adminPin:r,storeOpen:e.settings.storeOpen,bbvaKey:e.settings.bbvaKey,nequiNumber:e.settings.nequiNumber,showBbvaToClient:e.settings.showBbvaToClient,showNequiToClient:e.settings.showNequiToClient})},ue=async()=>{let n=e.settings.appsScriptUrl.trim();if(!n)return{ok:!1,message:`No hay URL de Apps Script configurada.`};let r=await Xe(n,`bootstrap`);return r.ok&&r.data&&typeof r.data==`object`?(t(e=>Qe(e,r.data)),{ok:!0,message:`Sincronización exitosa con Google Sheets.`}):{ok:!1,message:r.error||`No se pudo sincronizar con Google Sheets.`}},de=e.orders.filter(e=>Ke(e.createdAt)&&e.status!==`entregado`&&e.status!==`cancelado`).length;return(0,N.jsxs)(`div`,{className:`min-h-screen flex flex-col bg-[#FAF7F2] text-[#1D1815]`,children:[(0,N.jsx)(lt,{activeSection:n,onNavigate:g,cartCount:i.reduce((e,t)=>e+t.quantity,0),queueCount:de,onOpenCart:()=>_(!1)}),f&&(0,N.jsx)(`div`,{className:`fixed bottom-5 right-5 z-50 bg-[#181513] text-white px-4 py-3 rounded-xl border border-white/15 shadow-lg text-xs sm:text-sm font-medium`,children:f}),(0,N.jsxs)(`main`,{className:`flex-1`,children:[n===`menu-hoy`&&(0,N.jsx)(ct,{dailyMenu:e.dailyMenu,storeOpen:e.settings.storeOpen,onOrderDelivery:e=>_(!!e),onGoToPlanLookup:()=>g(`plan`),onGoToRegularMenu:()=>g(`menu`)}),n===`menu`&&(0,N.jsx)(_t,{visualMenuSlots:e.settings.visualMenuSlots,hideDefaultMenuCards:e.settings.hideDefaultMenuCards}),n===`plan`&&(0,N.jsx)(ht,{clients:e.clients,transactions:e.transactions,appsScriptUrl:e.settings.appsScriptUrl,onUsePlanForOrder:e=>{d(e),_(!0)}}),n===`cola`&&(0,N.jsx)(mt,{orders:e.orders,appsScriptUrl:e.settings.appsScriptUrl,onRefresh:ue,onOpenDelivery:()=>_(!1)}),n===`admin`&&(0,N.jsx)(at,{clients:e.clients,transactions:e.transactions,dailyMenu:e.dailyMenu,presets:e.presets,orders:e.orders,expenses:e.expenses,appsScriptUrl:e.settings.appsScriptUrl,adminPin:e.settings.adminPin,storeOpen:e.settings.storeOpen,bbvaKey:e.settings.bbvaKey,nequiNumber:e.settings.nequiNumber,showBbvaToClient:e.settings.showBbvaToClient,showNequiToClient:e.settings.showNequiToClient,visualMenuSlots:e.settings.visualMenuSlots,hideDefaultMenuCards:e.settings.hideDefaultMenuCards,lastSyncAt:e.settings.lastSyncAt,onRegisterClient:ee,onRedeemLunch:te,onRenewPlan:x,onToggleBonusProtein:ne,onPublishDailyMenu:S,onSaveVisualMenu:se,onUpdateOrderStatus:re,onDeductOrderFromPlan:C,onAddExpense:w,onToggleExpenseStatus:ie,onDeleteExpense:ae,onSavePaymentSettings:oe,onToggleStoreOpen:ce,onSaveSettings:le,onSyncFromSheets:ue,onBackToPortal:()=>g(`menu-hoy`)})]}),(0,N.jsx)(ft,{open:o,initialWithPlan:c,onClose:()=>s(!1),dailyMenu:e.dailyMenu,items:i,onUpdateQty:v,onRemoveItem:y,onClearCart:()=>a([]),activePlan:u,clients:e.clients,orders:e.orders,appsScriptUrl:e.settings.appsScriptUrl,bbvaKey:e.settings.bbvaKey,nequiNumber:e.settings.nequiNumber,showBbvaToClient:e.settings.showBbvaToClient,showNequiToClient:e.settings.showNequiToClient,onSubmitOrder:b,onViewOrderQueue:()=>g(`cola`)}),(0,N.jsx)(`footer`,{className:`bg-[#181513] text-stone-300 border-t border-white/10`,children:(0,N.jsxs)(`div`,{className:`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row md:items-center justify-between gap-6`,children:[(0,N.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,N.jsx)(ot,{className:`h-6 w-auto text-white`}),(0,N.jsxs)(`p`,{className:`text-xs text-stone-400`,children:[D.tagline,` · `,D.subtagline]})]}),(0,N.jsxs)(`div`,{className:`flex flex-wrap gap-x-8 gap-y-2 text-xs`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-stone-400 block`,children:`Dirección (Google Maps)`}),(0,N.jsx)(`a`,{href:D.mapsUrl,target:`_blank`,rel:`noopener noreferrer`,className:`text-white font-medium hover:text-[#EB6B1D] underline underline-offset-2`,children:D.address})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-stone-400 block`,children:`Domicilios y Planes`}),(0,N.jsx)(`span`,{className:`text-white font-mono-tabular font-medium`,children:D.phoneDisplay})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-stone-400 block`,children:`Estado`}),(0,N.jsx)(`span`,{className:`text-white font-medium`,children:e.settings.storeOpen?`Local abierto`:`Local cerrado`})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-stone-400 block`,children:`Instagram`}),(0,N.jsxs)(`span`,{className:`text-white font-medium`,children:[`@`,D.instagram]})]})]})]})})]})}(0,Ee.createRoot)(document.getElementById(`root`)).render((0,N.jsx)(vt,{}));