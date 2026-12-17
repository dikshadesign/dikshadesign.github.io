(()=>{var q_=Object.create;var ng=Object.defineProperty;var $_=Object.getOwnPropertyDescriptor;var Z_=Object.getOwnPropertyNames;var j_=Object.getPrototypeOf,J_=Object.prototype.hasOwnProperty;var Js=(t,e)=>()=>{try{return e||t((e={exports:{}}).exports,e),e.exports}catch(n){throw e=0,n}};var Q_=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Z_(e))!J_.call(t,r)&&r!==n&&ng(t,r,{get:()=>e[r],enumerable:!(i=$_(e,r))||i.enumerable});return t};var jh=(t,e,n)=>(n=t!=null?q_(j_(t)):{},Q_(e||!t||!t.__esModule?ng(n,"default",{value:t,enumerable:!0}):n,t));var pg=Js(Gt=>{"use strict";var $a=Symbol.for("react.element"),K_=Symbol.for("react.portal"),e1=Symbol.for("react.fragment"),t1=Symbol.for("react.strict_mode"),n1=Symbol.for("react.profiler"),i1=Symbol.for("react.provider"),r1=Symbol.for("react.context"),s1=Symbol.for("react.forward_ref"),o1=Symbol.for("react.suspense"),a1=Symbol.for("react.memo"),l1=Symbol.for("react.lazy"),ig=Symbol.iterator;function c1(t){return t===null||typeof t!="object"?null:(t=ig&&t[ig]||t["@@iterator"],typeof t=="function"?t:null)}var og={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ag=Object.assign,lg={};function Oo(t,e,n){this.props=t,this.context=e,this.refs=lg,this.updater=n||og}Oo.prototype.isReactComponent={};Oo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Oo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function cg(){}cg.prototype=Oo.prototype;function Qh(t,e,n){this.props=t,this.context=e,this.refs=lg,this.updater=n||og}var Kh=Qh.prototype=new cg;Kh.constructor=Qh;ag(Kh,Oo.prototype);Kh.isPureReactComponent=!0;var rg=Array.isArray,ug=Object.prototype.hasOwnProperty,ed={current:null},hg={key:!0,ref:!0,__self:!0,__source:!0};function dg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)ug.call(e,i)&&!hg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:$a,type:t,key:s,ref:o,props:r,_owner:ed.current}}function u1(t,e){return{$$typeof:$a,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function td(t){return typeof t=="object"&&t!==null&&t.$$typeof===$a}function h1(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var sg=/\/+/g;function Jh(t,e){return typeof t=="object"&&t!==null&&t.key!=null?h1(""+t.key):e.toString(36)}function pc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case $a:case K_:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+Jh(o,0):i,rg(r)?(n="",t!=null&&(n=t.replace(sg,"$&/")+"/"),pc(r,e,n,"",function(c){return c})):r!=null&&(td(r)&&(r=u1(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(sg,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",rg(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+Jh(s,a);o+=pc(s,e,n,l,r)}else if(l=c1(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+Jh(s,a++),o+=pc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function fc(t,e,n){if(t==null)return t;var i=[],r=0;return pc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function d1(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var wi={current:null},mc={transition:null},f1={ReactCurrentDispatcher:wi,ReactCurrentBatchConfig:mc,ReactCurrentOwner:ed};function fg(){throw Error("act(...) is not supported in production builds of React.")}Gt.Children={map:fc,forEach:function(t,e,n){fc(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return fc(t,function(){e++}),e},toArray:function(t){return fc(t,function(e){return e})||[]},only:function(t){if(!td(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Gt.Component=Oo;Gt.Fragment=e1;Gt.Profiler=n1;Gt.PureComponent=Qh;Gt.StrictMode=t1;Gt.Suspense=o1;Gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=f1;Gt.act=fg;Gt.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=ag({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=ed.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)ug.call(e,l)&&!hg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];i.children=a}return{$$typeof:$a,type:t.type,key:r,ref:s,props:i,_owner:o}};Gt.createContext=function(t){return t={$$typeof:r1,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:i1,_context:t},t.Consumer=t};Gt.createElement=dg;Gt.createFactory=function(t){var e=dg.bind(null,t);return e.type=t,e};Gt.createRef=function(){return{current:null}};Gt.forwardRef=function(t){return{$$typeof:s1,render:t}};Gt.isValidElement=td;Gt.lazy=function(t){return{$$typeof:l1,_payload:{_status:-1,_result:t},_init:d1}};Gt.memo=function(t,e){return{$$typeof:a1,type:t,compare:e===void 0?null:e}};Gt.startTransition=function(t){var e=mc.transition;mc.transition={};try{t()}finally{mc.transition=e}};Gt.unstable_act=fg;Gt.useCallback=function(t,e){return wi.current.useCallback(t,e)};Gt.useContext=function(t){return wi.current.useContext(t)};Gt.useDebugValue=function(){};Gt.useDeferredValue=function(t){return wi.current.useDeferredValue(t)};Gt.useEffect=function(t,e){return wi.current.useEffect(t,e)};Gt.useId=function(){return wi.current.useId()};Gt.useImperativeHandle=function(t,e,n){return wi.current.useImperativeHandle(t,e,n)};Gt.useInsertionEffect=function(t,e){return wi.current.useInsertionEffect(t,e)};Gt.useLayoutEffect=function(t,e){return wi.current.useLayoutEffect(t,e)};Gt.useMemo=function(t,e){return wi.current.useMemo(t,e)};Gt.useReducer=function(t,e,n){return wi.current.useReducer(t,e,n)};Gt.useRef=function(t){return wi.current.useRef(t)};Gt.useState=function(t){return wi.current.useState(t)};Gt.useSyncExternalStore=function(t,e,n){return wi.current.useSyncExternalStore(t,e,n)};Gt.useTransition=function(){return wi.current.useTransition()};Gt.version="18.3.1"});var gc=Js((V2,mg)=>{"use strict";mg.exports=pg()});var bg=Js(gn=>{"use strict";function sd(t,e){var n=t.length;t.push(e);e:for(;0<n;){var i=n-1>>>1,r=t[i];if(0<xc(r,e))t[i]=e,t[n]=r,n=i;else break e}}function pr(t){return t.length===0?null:t[0]}function vc(t){if(t.length===0)return null;var e=t[0],n=t.pop();if(n!==e){t[0]=n;e:for(var i=0,r=t.length,s=r>>>1;i<s;){var o=2*(i+1)-1,a=t[o],l=o+1,c=t[l];if(0>xc(a,n))l<r&&0>xc(c,a)?(t[i]=c,t[l]=n,i=l):(t[i]=a,t[o]=n,i=o);else if(l<r&&0>xc(c,n))t[i]=c,t[l]=n,i=l;else break e}}return e}function xc(t,e){var n=t.sortIndex-e.sortIndex;return n!==0?n:t.id-e.id}typeof performance=="object"&&typeof performance.now=="function"?(gg=performance,gn.unstable_now=function(){return gg.now()}):(nd=Date,xg=nd.now(),gn.unstable_now=function(){return nd.now()-xg});var gg,nd,xg,Ir=[],ds=[],p1=1,ir=null,mi=3,_c=!1,Qs=!1,ja=!1,_g=typeof setTimeout=="function"?setTimeout:null,Mg=typeof clearTimeout=="function"?clearTimeout:null,yg=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function od(t){for(var e=pr(ds);e!==null;){if(e.callback===null)vc(ds);else if(e.startTime<=t)vc(ds),e.sortIndex=e.expirationTime,sd(Ir,e);else break;e=pr(ds)}}function ad(t){if(ja=!1,od(t),!Qs)if(pr(Ir)!==null)Qs=!0,cd(ld);else{var e=pr(ds);e!==null&&ud(ad,e.startTime-t)}}function ld(t,e){Qs=!1,ja&&(ja=!1,Mg(Ja),Ja=-1),_c=!0;var n=mi;try{for(od(e),ir=pr(Ir);ir!==null&&(!(ir.expirationTime>e)||t&&!wg());){var i=ir.callback;if(typeof i=="function"){ir.callback=null,mi=ir.priorityLevel;var r=i(ir.expirationTime<=e);e=gn.unstable_now(),typeof r=="function"?ir.callback=r:ir===pr(Ir)&&vc(Ir),od(e)}else vc(Ir);ir=pr(Ir)}if(ir!==null)var s=!0;else{var o=pr(ds);o!==null&&ud(ad,o.startTime-e),s=!1}return s}finally{ir=null,mi=n,_c=!1}}var Mc=!1,yc=null,Ja=-1,Sg=5,Eg=-1;function wg(){return!(gn.unstable_now()-Eg<Sg)}function id(){if(yc!==null){var t=gn.unstable_now();Eg=t;var e=!0;try{e=yc(!0,t)}finally{e?Za():(Mc=!1,yc=null)}}else Mc=!1}var Za;typeof yg=="function"?Za=function(){yg(id)}:typeof MessageChannel<"u"?(rd=new MessageChannel,vg=rd.port2,rd.port1.onmessage=id,Za=function(){vg.postMessage(null)}):Za=function(){_g(id,0)};var rd,vg;function cd(t){yc=t,Mc||(Mc=!0,Za())}function ud(t,e){Ja=_g(function(){t(gn.unstable_now())},e)}gn.unstable_IdlePriority=5;gn.unstable_ImmediatePriority=1;gn.unstable_LowPriority=4;gn.unstable_NormalPriority=3;gn.unstable_Profiling=null;gn.unstable_UserBlockingPriority=2;gn.unstable_cancelCallback=function(t){t.callback=null};gn.unstable_continueExecution=function(){Qs||_c||(Qs=!0,cd(ld))};gn.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Sg=0<t?Math.floor(1e3/t):5};gn.unstable_getCurrentPriorityLevel=function(){return mi};gn.unstable_getFirstCallbackNode=function(){return pr(Ir)};gn.unstable_next=function(t){switch(mi){case 1:case 2:case 3:var e=3;break;default:e=mi}var n=mi;mi=e;try{return t()}finally{mi=n}};gn.unstable_pauseExecution=function(){};gn.unstable_requestPaint=function(){};gn.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var n=mi;mi=t;try{return e()}finally{mi=n}};gn.unstable_scheduleCallback=function(t,e,n){var i=gn.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,t){case 1:var r=-1;break;case 2:r=250;break;case 5:r=1073741823;break;case 4:r=1e4;break;default:r=5e3}return r=n+r,t={id:p1++,callback:e,priorityLevel:t,startTime:n,expirationTime:r,sortIndex:-1},n>i?(t.sortIndex=n,sd(ds,t),pr(Ir)===null&&t===pr(ds)&&(ja?(Mg(Ja),Ja=-1):ja=!0,ud(ad,n-i))):(t.sortIndex=r,sd(Ir,t),Qs||_c||(Qs=!0,cd(ld))),t};gn.unstable_shouldYield=wg;gn.unstable_wrapCallback=function(t){var e=mi;return function(){var n=mi;mi=e;try{return t.apply(this,arguments)}finally{mi=n}}}});var Ag=Js((W2,Tg)=>{"use strict";Tg.exports=bg()});var Ly=Js(Qi=>{"use strict";var m1=gc(),ji=Ag();function pe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var N0=new Set,vl={};function ho(t,e){ia(t,e),ia(t+"Capture",e)}function ia(t,e){for(vl[t]=e,t=0;t<e.length;t++)N0.add(e[t])}var Xr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Dd=Object.prototype.hasOwnProperty,g1=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Cg={},Rg={};function x1(t){return Dd.call(Rg,t)?!0:Dd.call(Cg,t)?!1:g1.test(t)?Rg[t]=!0:(Cg[t]=!0,!1)}function y1(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function v1(t,e,n,i){if(e===null||typeof e>"u"||y1(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Ai(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var ui={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){ui[t]=new Ai(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];ui[e]=new Ai(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){ui[t]=new Ai(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){ui[t]=new Ai(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){ui[t]=new Ai(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){ui[t]=new Ai(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){ui[t]=new Ai(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){ui[t]=new Ai(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){ui[t]=new Ai(t,5,!1,t.toLowerCase(),null,!1,!1)});var Tf=/[\-:]([a-z])/g;function Af(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Tf,Af);ui[e]=new Ai(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Tf,Af);ui[e]=new Ai(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Tf,Af);ui[e]=new Ai(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){ui[t]=new Ai(t,1,!1,t.toLowerCase(),null,!1,!1)});ui.xlinkHref=new Ai("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){ui[t]=new Ai(t,1,!1,t.toLowerCase(),null,!0,!0)});function Cf(t,e,n,i){var r=ui.hasOwnProperty(e)?ui[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(v1(e,n,r,i)&&(n=null),i||r===null?x1(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Zr=m1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Sc=Symbol.for("react.element"),zo=Symbol.for("react.portal"),Bo=Symbol.for("react.fragment"),Rf=Symbol.for("react.strict_mode"),Nd=Symbol.for("react.profiler"),U0=Symbol.for("react.provider"),O0=Symbol.for("react.context"),Pf=Symbol.for("react.forward_ref"),Ud=Symbol.for("react.suspense"),Od=Symbol.for("react.suspense_list"),Lf=Symbol.for("react.memo"),ps=Symbol.for("react.lazy"),F0=Symbol.for("react.offscreen"),Pg=Symbol.iterator;function Qa(t){return t===null||typeof t!="object"?null:(t=Pg&&t[Pg]||t["@@iterator"],typeof t=="function"?t:null)}var Dn=Object.assign,hd;function ol(t){if(hd===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);hd=e&&e[1]||""}return`
`+hd+t}var dd=!1;function fd(t,e){if(!t||dd)return"";dd=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{dd=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ol(t):""}function _1(t){switch(t.tag){case 5:return ol(t.type);case 16:return ol("Lazy");case 13:return ol("Suspense");case 19:return ol("SuspenseList");case 0:case 2:case 15:return t=fd(t.type,!1),t;case 11:return t=fd(t.type.render,!1),t;case 1:return t=fd(t.type,!0),t;default:return""}}function Fd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bo:return"Fragment";case zo:return"Portal";case Nd:return"Profiler";case Rf:return"StrictMode";case Ud:return"Suspense";case Od:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case O0:return(t.displayName||"Context")+".Consumer";case U0:return(t._context.displayName||"Context")+".Provider";case Pf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Lf:return e=t.displayName||null,e!==null?e:Fd(t.type)||"Memo";case ps:e=t._payload,t=t._init;try{return Fd(t(e))}catch{}}return null}function M1(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Fd(e);case 8:return e===Rf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Cs(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function k0(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function S1(t){var e=k0(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Ec(t){t._valueTracker||(t._valueTracker=S1(t))}function z0(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=k0(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Jc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function kd(t,e){var n=e.checked;return Dn({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Lg(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Cs(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function B0(t,e){e=e.checked,e!=null&&Cf(t,"checked",e,!1)}function zd(t,e){B0(t,e);var n=Cs(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Bd(t,e.type,n):e.hasOwnProperty("defaultValue")&&Bd(t,e.type,Cs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Ig(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Bd(t,e,n){(e!=="number"||Jc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var al=Array.isArray;function Jo(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Cs(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Hd(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(pe(91));return Dn({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Dg(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(pe(92));if(al(n)){if(1<n.length)throw Error(pe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Cs(n)}}function H0(t,e){var n=Cs(e.value),i=Cs(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Ng(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function V0(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Vd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?V0(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var wc,G0=(function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t})(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(wc=wc||document.createElement("div"),wc.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=wc.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function _l(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ul={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},E1=["Webkit","ms","Moz","O"];Object.keys(ul).forEach(function(t){E1.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ul[e]=ul[t]})});function W0(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ul.hasOwnProperty(t)&&ul[t]?(""+e).trim():e+"px"}function X0(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=W0(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var w1=Dn({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Gd(t,e){if(e){if(w1[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(pe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(pe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(pe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(pe(62))}}function Wd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Xd=null;function If(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Yd=null,Qo=null,Ko=null;function Ug(t){if(t=kl(t)){if(typeof Yd!="function")throw Error(pe(280));var e=t.stateNode;e&&(e=bu(e),Yd(t.stateNode,t.type,e))}}function Y0(t){Qo?Ko?Ko.push(t):Ko=[t]:Qo=t}function q0(){if(Qo){var t=Qo,e=Ko;if(Ko=Qo=null,Ug(t),e)for(t=0;t<e.length;t++)Ug(e[t])}}function $0(t,e){return t(e)}function Z0(){}var pd=!1;function j0(t,e,n){if(pd)return t(e,n);pd=!0;try{return $0(t,e,n)}finally{pd=!1,(Qo!==null||Ko!==null)&&(Z0(),q0())}}function Ml(t,e){var n=t.stateNode;if(n===null)return null;var i=bu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(pe(231,e,typeof n));return n}var qd=!1;if(Xr)try{Fo={},Object.defineProperty(Fo,"passive",{get:function(){qd=!0}}),window.addEventListener("test",Fo,Fo),window.removeEventListener("test",Fo,Fo)}catch{qd=!1}var Fo;function b1(t,e,n,i,r,s,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var hl=!1,Qc=null,Kc=!1,$d=null,T1={onError:function(t){hl=!0,Qc=t}};function A1(t,e,n,i,r,s,o,a,l){hl=!1,Qc=null,b1.apply(T1,arguments)}function C1(t,e,n,i,r,s,o,a,l){if(A1.apply(this,arguments),hl){if(hl){var c=Qc;hl=!1,Qc=null}else throw Error(pe(198));Kc||(Kc=!0,$d=c)}}function fo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function J0(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Og(t){if(fo(t)!==t)throw Error(pe(188))}function R1(t){var e=t.alternate;if(!e){if(e=fo(t),e===null)throw Error(pe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Og(r),t;if(s===i)return Og(r),e;s=s.sibling}throw Error(pe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(pe(189))}}if(n.alternate!==i)throw Error(pe(190))}if(n.tag!==3)throw Error(pe(188));return n.stateNode.current===n?t:e}function Q0(t){return t=R1(t),t!==null?K0(t):null}function K0(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=K0(t);if(e!==null)return e;t=t.sibling}return null}var ex=ji.unstable_scheduleCallback,Fg=ji.unstable_cancelCallback,P1=ji.unstable_shouldYield,L1=ji.unstable_requestPaint,kn=ji.unstable_now,I1=ji.unstable_getCurrentPriorityLevel,Df=ji.unstable_ImmediatePriority,tx=ji.unstable_UserBlockingPriority,eu=ji.unstable_NormalPriority,D1=ji.unstable_LowPriority,nx=ji.unstable_IdlePriority,Mu=null,Or=null;function N1(t){if(Or&&typeof Or.onCommitFiberRoot=="function")try{Or.onCommitFiberRoot(Mu,t,void 0,(t.current.flags&128)===128)}catch{}}var vr=Math.clz32?Math.clz32:F1,U1=Math.log,O1=Math.LN2;function F1(t){return t>>>=0,t===0?32:31-(U1(t)/O1|0)|0}var bc=64,Tc=4194304;function ll(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function tu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=ll(a):(s&=o,s!==0&&(i=ll(s)))}else o=n&~r,o!==0?i=ll(o):s!==0&&(i=ll(s));if(i===0)return 0;if(e!==0&&e!==i&&(e&r)===0&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if((i&4)!==0&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-vr(e),r=1<<n,i|=t[n],e&=~r;return i}function k1(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function z1(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-vr(s),a=1<<o,l=r[o];l===-1?((a&n)===0||(a&i)!==0)&&(r[o]=k1(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Zd(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function ix(){var t=bc;return bc<<=1,(bc&4194240)===0&&(bc=64),t}function md(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ol(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-vr(e),t[e]=n}function B1(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-vr(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Nf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-vr(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var rn=0;function rx(t){return t&=-t,1<t?4<t?(t&268435455)!==0?16:536870912:4:1}var sx,Uf,ox,ax,lx,jd=!1,Ac=[],_s=null,Ms=null,Ss=null,Sl=new Map,El=new Map,gs=[],H1="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function kg(t,e){switch(t){case"focusin":case"focusout":_s=null;break;case"dragenter":case"dragleave":Ms=null;break;case"mouseover":case"mouseout":Ss=null;break;case"pointerover":case"pointerout":Sl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":El.delete(e.pointerId)}}function Ka(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=kl(e),e!==null&&Uf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function V1(t,e,n,i,r){switch(e){case"focusin":return _s=Ka(_s,t,e,n,i,r),!0;case"dragenter":return Ms=Ka(Ms,t,e,n,i,r),!0;case"mouseover":return Ss=Ka(Ss,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Sl.set(s,Ka(Sl.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,El.set(s,Ka(El.get(s)||null,t,e,n,i,r)),!0}return!1}function cx(t){var e=to(t.target);if(e!==null){var n=fo(e);if(n!==null){if(e=n.tag,e===13){if(e=J0(n),e!==null){t.blockedOn=e,lx(t.priority,function(){ox(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Hc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Jd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Xd=i,n.target.dispatchEvent(i),Xd=null}else return e=kl(n),e!==null&&Uf(e),t.blockedOn=n,!1;e.shift()}return!0}function zg(t,e,n){Hc(t)&&n.delete(e)}function G1(){jd=!1,_s!==null&&Hc(_s)&&(_s=null),Ms!==null&&Hc(Ms)&&(Ms=null),Ss!==null&&Hc(Ss)&&(Ss=null),Sl.forEach(zg),El.forEach(zg)}function el(t,e){t.blockedOn===e&&(t.blockedOn=null,jd||(jd=!0,ji.unstable_scheduleCallback(ji.unstable_NormalPriority,G1)))}function wl(t){function e(r){return el(r,t)}if(0<Ac.length){el(Ac[0],t);for(var n=1;n<Ac.length;n++){var i=Ac[n];i.blockedOn===t&&(i.blockedOn=null)}}for(_s!==null&&el(_s,t),Ms!==null&&el(Ms,t),Ss!==null&&el(Ss,t),Sl.forEach(e),El.forEach(e),n=0;n<gs.length;n++)i=gs[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<gs.length&&(n=gs[0],n.blockedOn===null);)cx(n),n.blockedOn===null&&gs.shift()}var ea=Zr.ReactCurrentBatchConfig,nu=!0;function W1(t,e,n,i){var r=rn,s=ea.transition;ea.transition=null;try{rn=1,Of(t,e,n,i)}finally{rn=r,ea.transition=s}}function X1(t,e,n,i){var r=rn,s=ea.transition;ea.transition=null;try{rn=4,Of(t,e,n,i)}finally{rn=r,ea.transition=s}}function Of(t,e,n,i){if(nu){var r=Jd(t,e,n,i);if(r===null)Sd(t,e,i,iu,n),kg(t,i);else if(V1(r,t,e,n,i))i.stopPropagation();else if(kg(t,i),e&4&&-1<H1.indexOf(t)){for(;r!==null;){var s=kl(r);if(s!==null&&sx(s),s=Jd(t,e,n,i),s===null&&Sd(t,e,i,iu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Sd(t,e,i,null,n)}}var iu=null;function Jd(t,e,n,i){if(iu=null,t=If(i),t=to(t),t!==null)if(e=fo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=J0(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return iu=t,null}function ux(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(I1()){case Df:return 1;case tx:return 4;case eu:case D1:return 16;case nx:return 536870912;default:return 16}default:return 16}}var ys=null,Ff=null,Vc=null;function hx(){if(Vc)return Vc;var t,e=Ff,n=e.length,i,r="value"in ys?ys.value:ys.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Vc=r.slice(t,1<i?1-i:void 0)}function Gc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Cc(){return!0}function Bg(){return!1}function Ji(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Cc:Bg,this.isPropagationStopped=Bg,this}return Dn(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Cc)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Cc)},persist:function(){},isPersistent:Cc}),e}var ua={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},kf=Ji(ua),Fl=Dn({},ua,{view:0,detail:0}),Y1=Ji(Fl),gd,xd,tl,Su=Dn({},Fl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:zf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==tl&&(tl&&t.type==="mousemove"?(gd=t.screenX-tl.screenX,xd=t.screenY-tl.screenY):xd=gd=0,tl=t),gd)},movementY:function(t){return"movementY"in t?t.movementY:xd}}),Hg=Ji(Su),q1=Dn({},Su,{dataTransfer:0}),$1=Ji(q1),Z1=Dn({},Fl,{relatedTarget:0}),yd=Ji(Z1),j1=Dn({},ua,{animationName:0,elapsedTime:0,pseudoElement:0}),J1=Ji(j1),Q1=Dn({},ua,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),K1=Ji(Q1),eM=Dn({},ua,{data:0}),Vg=Ji(eM),tM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},iM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=iM[t])?!!e[t]:!1}function zf(){return rM}var sM=Dn({},Fl,{key:function(t){if(t.key){var e=tM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Gc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?nM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:zf,charCode:function(t){return t.type==="keypress"?Gc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Gc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),oM=Ji(sM),aM=Dn({},Su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Gg=Ji(aM),lM=Dn({},Fl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:zf}),cM=Ji(lM),uM=Dn({},ua,{propertyName:0,elapsedTime:0,pseudoElement:0}),hM=Ji(uM),dM=Dn({},Su,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),fM=Ji(dM),pM=[9,13,27,32],Bf=Xr&&"CompositionEvent"in window,dl=null;Xr&&"documentMode"in document&&(dl=document.documentMode);var mM=Xr&&"TextEvent"in window&&!dl,dx=Xr&&(!Bf||dl&&8<dl&&11>=dl),Wg=" ",Xg=!1;function fx(t,e){switch(t){case"keyup":return pM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function px(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ho=!1;function gM(t,e){switch(t){case"compositionend":return px(e);case"keypress":return e.which!==32?null:(Xg=!0,Wg);case"textInput":return t=e.data,t===Wg&&Xg?null:t;default:return null}}function xM(t,e){if(Ho)return t==="compositionend"||!Bf&&fx(t,e)?(t=hx(),Vc=Ff=ys=null,Ho=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return dx&&e.locale!=="ko"?null:e.data;default:return null}}var yM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Yg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!yM[t.type]:e==="textarea"}function mx(t,e,n,i){Y0(i),e=ru(e,"onChange"),0<e.length&&(n=new kf("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var fl=null,bl=null;function vM(t){Tx(t,0)}function Eu(t){var e=Wo(t);if(z0(e))return t}function _M(t,e){if(t==="change")return e}var gx=!1;Xr&&(Xr?(Pc="oninput"in document,Pc||(vd=document.createElement("div"),vd.setAttribute("oninput","return;"),Pc=typeof vd.oninput=="function"),Rc=Pc):Rc=!1,gx=Rc&&(!document.documentMode||9<document.documentMode));var Rc,Pc,vd;function qg(){fl&&(fl.detachEvent("onpropertychange",xx),bl=fl=null)}function xx(t){if(t.propertyName==="value"&&Eu(bl)){var e=[];mx(e,bl,t,If(t)),j0(vM,e)}}function MM(t,e,n){t==="focusin"?(qg(),fl=e,bl=n,fl.attachEvent("onpropertychange",xx)):t==="focusout"&&qg()}function SM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Eu(bl)}function EM(t,e){if(t==="click")return Eu(e)}function wM(t,e){if(t==="input"||t==="change")return Eu(e)}function bM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mr=typeof Object.is=="function"?Object.is:bM;function Tl(t,e){if(Mr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Dd.call(e,r)||!Mr(t[r],e[r]))return!1}return!0}function $g(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Zg(t,e){var n=$g(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$g(n)}}function yx(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?yx(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function vx(){for(var t=window,e=Jc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Jc(t.document)}return e}function Hf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function TM(t){var e=vx(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&yx(n.ownerDocument.documentElement,n)){if(i!==null&&Hf(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Zg(n,s);var o=Zg(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var AM=Xr&&"documentMode"in document&&11>=document.documentMode,Vo=null,Qd=null,pl=null,Kd=!1;function jg(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kd||Vo==null||Vo!==Jc(i)||(i=Vo,"selectionStart"in i&&Hf(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),pl&&Tl(pl,i)||(pl=i,i=ru(Qd,"onSelect"),0<i.length&&(e=new kf("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Vo)))}function Lc(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Go={animationend:Lc("Animation","AnimationEnd"),animationiteration:Lc("Animation","AnimationIteration"),animationstart:Lc("Animation","AnimationStart"),transitionend:Lc("Transition","TransitionEnd")},_d={},_x={};Xr&&(_x=document.createElement("div").style,"AnimationEvent"in window||(delete Go.animationend.animation,delete Go.animationiteration.animation,delete Go.animationstart.animation),"TransitionEvent"in window||delete Go.transitionend.transition);function wu(t){if(_d[t])return _d[t];if(!Go[t])return t;var e=Go[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in _x)return _d[t]=e[n];return t}var Mx=wu("animationend"),Sx=wu("animationiteration"),Ex=wu("animationstart"),wx=wu("transitionend"),bx=new Map,Jg="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ps(t,e){bx.set(t,e),ho(e,[t])}for(Ic=0;Ic<Jg.length;Ic++)Dc=Jg[Ic],Qg=Dc.toLowerCase(),Kg=Dc[0].toUpperCase()+Dc.slice(1),Ps(Qg,"on"+Kg);var Dc,Qg,Kg,Ic;Ps(Mx,"onAnimationEnd");Ps(Sx,"onAnimationIteration");Ps(Ex,"onAnimationStart");Ps("dblclick","onDoubleClick");Ps("focusin","onFocus");Ps("focusout","onBlur");Ps(wx,"onTransitionEnd");ia("onMouseEnter",["mouseout","mouseover"]);ia("onMouseLeave",["mouseout","mouseover"]);ia("onPointerEnter",["pointerout","pointerover"]);ia("onPointerLeave",["pointerout","pointerover"]);ho("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ho("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ho("onBeforeInput",["compositionend","keypress","textInput","paste"]);ho("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ho("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ho("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),CM=new Set("cancel close invalid load scroll toggle".split(" ").concat(cl));function e0(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,C1(i,e,void 0,t),t.currentTarget=null}function Tx(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;e0(r,a,c),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;e0(r,a,c),s=l}}}if(Kc)throw t=$d,Kc=!1,$d=null,t}function Mn(t,e){var n=e[sf];n===void 0&&(n=e[sf]=new Set);var i=t+"__bubble";n.has(i)||(Ax(e,t,2,!1),n.add(i))}function Md(t,e,n){var i=0;e&&(i|=4),Ax(n,t,i,e)}var Nc="_reactListening"+Math.random().toString(36).slice(2);function Al(t){if(!t[Nc]){t[Nc]=!0,N0.forEach(function(n){n!=="selectionchange"&&(CM.has(n)||Md(n,!1,t),Md(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Nc]||(e[Nc]=!0,Md("selectionchange",!1,e))}}function Ax(t,e,n,i){switch(ux(e)){case 1:var r=W1;break;case 4:r=X1;break;default:r=Of}n=r.bind(null,e,n,t),r=void 0,!qd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Sd(t,e,n,i,r){var s=i;if((e&1)===0&&(e&2)===0&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=to(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}j0(function(){var c=s,h=If(n),f=[];e:{var d=bx.get(t);if(d!==void 0){var p=kf,v=t;switch(t){case"keypress":if(Gc(n)===0)break e;case"keydown":case"keyup":p=oM;break;case"focusin":v="focus",p=yd;break;case"focusout":v="blur",p=yd;break;case"beforeblur":case"afterblur":p=yd;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Hg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=$1;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=cM;break;case Mx:case Sx:case Ex:p=J1;break;case wx:p=hM;break;case"scroll":p=Y1;break;case"wheel":p=fM;break;case"copy":case"cut":case"paste":p=K1;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Gg}var y=(e&4)!==0,g=!y&&t==="scroll",u=y?d!==null?d+"Capture":null:d;y=[];for(var x=c,m;x!==null;){m=x;var M=m.stateNode;if(m.tag===5&&M!==null&&(m=M,u!==null&&(M=Ml(x,u),M!=null&&y.push(Cl(x,M,m)))),g)break;x=x.return}0<y.length&&(d=new p(d,v,null,n,h),f.push({event:d,listeners:y}))}}if((e&7)===0){e:{if(d=t==="mouseover"||t==="pointerover",p=t==="mouseout"||t==="pointerout",d&&n!==Xd&&(v=n.relatedTarget||n.fromElement)&&(to(v)||v[Yr]))break e;if((p||d)&&(d=h.window===h?h:(d=h.ownerDocument)?d.defaultView||d.parentWindow:window,p?(v=n.relatedTarget||n.toElement,p=c,v=v?to(v):null,v!==null&&(g=fo(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(p=null,v=c),p!==v)){if(y=Hg,M="onMouseLeave",u="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(y=Gg,M="onPointerLeave",u="onPointerEnter",x="pointer"),g=p==null?d:Wo(p),m=v==null?d:Wo(v),d=new y(M,x+"leave",p,n,h),d.target=g,d.relatedTarget=m,M=null,to(h)===c&&(y=new y(u,x+"enter",v,n,h),y.target=m,y.relatedTarget=g,M=y),g=M,p&&v)t:{for(y=p,u=v,x=0,m=y;m;m=ko(m))x++;for(m=0,M=u;M;M=ko(M))m++;for(;0<x-m;)y=ko(y),x--;for(;0<m-x;)u=ko(u),m--;for(;x--;){if(y===u||u!==null&&y===u.alternate)break t;y=ko(y),u=ko(u)}y=null}else y=null;p!==null&&t0(f,d,p,y,!1),v!==null&&g!==null&&t0(f,g,v,y,!0)}}e:{if(d=c?Wo(c):window,p=d.nodeName&&d.nodeName.toLowerCase(),p==="select"||p==="input"&&d.type==="file")var R=_M;else if(Yg(d))if(gx)R=wM;else{R=SM;var C=MM}else(p=d.nodeName)&&p.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(R=EM);if(R&&(R=R(t,c))){mx(f,R,n,h);break e}C&&C(t,d,c),t==="focusout"&&(C=d._wrapperState)&&C.controlled&&d.type==="number"&&Bd(d,"number",d.value)}switch(C=c?Wo(c):window,t){case"focusin":(Yg(C)||C.contentEditable==="true")&&(Vo=C,Qd=c,pl=null);break;case"focusout":pl=Qd=Vo=null;break;case"mousedown":Kd=!0;break;case"contextmenu":case"mouseup":case"dragend":Kd=!1,jg(f,n,h);break;case"selectionchange":if(AM)break;case"keydown":case"keyup":jg(f,n,h)}var P;if(Bf)e:{switch(t){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Ho?fx(t,n)&&(O="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&(dx&&n.locale!=="ko"&&(Ho||O!=="onCompositionStart"?O==="onCompositionEnd"&&Ho&&(P=hx()):(ys=h,Ff="value"in ys?ys.value:ys.textContent,Ho=!0)),C=ru(c,O),0<C.length&&(O=new Vg(O,t,null,n,h),f.push({event:O,listeners:C}),P?O.data=P:(P=px(n),P!==null&&(O.data=P)))),(P=mM?gM(t,n):xM(t,n))&&(c=ru(c,"onBeforeInput"),0<c.length&&(h=new Vg("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:c}),h.data=P))}Tx(f,e)})}function Cl(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ru(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Ml(t,n),s!=null&&i.unshift(Cl(t,s,r)),s=Ml(t,e),s!=null&&i.push(Cl(t,s,r))),t=t.return}return i}function ko(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function t0(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&c!==null&&(a=c,r?(l=Ml(n,s),l!=null&&o.unshift(Cl(n,l,a))):r||(l=Ml(n,s),l!=null&&o.push(Cl(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var RM=/\r\n?/g,PM=/\u0000|\uFFFD/g;function n0(t){return(typeof t=="string"?t:""+t).replace(RM,`
`).replace(PM,"")}function Uc(t,e,n){if(e=n0(e),n0(t)!==e&&n)throw Error(pe(425))}function su(){}var ef=null,tf=null;function nf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var rf=typeof setTimeout=="function"?setTimeout:void 0,LM=typeof clearTimeout=="function"?clearTimeout:void 0,i0=typeof Promise=="function"?Promise:void 0,IM=typeof queueMicrotask=="function"?queueMicrotask:typeof i0<"u"?function(t){return i0.resolve(null).then(t).catch(DM)}:rf;function DM(t){setTimeout(function(){throw t})}function Ed(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),wl(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);wl(e)}function Es(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function r0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ha=Math.random().toString(36).slice(2),Ur="__reactFiber$"+ha,Rl="__reactProps$"+ha,Yr="__reactContainer$"+ha,sf="__reactEvents$"+ha,NM="__reactListeners$"+ha,UM="__reactHandles$"+ha;function to(t){var e=t[Ur];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Yr]||n[Ur]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=r0(t);t!==null;){if(n=t[Ur])return n;t=r0(t)}return e}t=n,n=t.parentNode}return null}function kl(t){return t=t[Ur]||t[Yr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Wo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(pe(33))}function bu(t){return t[Rl]||null}var of=[],Xo=-1;function Ls(t){return{current:t}}function Sn(t){0>Xo||(t.current=of[Xo],of[Xo]=null,Xo--)}function xn(t,e){Xo++,of[Xo]=t.current,t.current=e}var Rs={},vi=Ls(Rs),ki=Ls(!1),oo=Rs;function ra(t,e){var n=t.type.contextTypes;if(!n)return Rs;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function zi(t){return t=t.childContextTypes,t!=null}function ou(){Sn(ki),Sn(vi)}function s0(t,e,n){if(vi.current!==Rs)throw Error(pe(168));xn(vi,e),xn(ki,n)}function Cx(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(pe(108,M1(t)||"Unknown",r));return Dn({},n,i)}function au(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Rs,oo=vi.current,xn(vi,t),xn(ki,ki.current),!0}function o0(t,e,n){var i=t.stateNode;if(!i)throw Error(pe(169));n?(t=Cx(t,e,oo),i.__reactInternalMemoizedMergedChildContext=t,Sn(ki),Sn(vi),xn(vi,t)):Sn(ki),xn(ki,n)}var Hr=null,Tu=!1,wd=!1;function Rx(t){Hr===null?Hr=[t]:Hr.push(t)}function OM(t){Tu=!0,Rx(t)}function Is(){if(!wd&&Hr!==null){wd=!0;var t=0,e=rn;try{var n=Hr;for(rn=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Hr=null,Tu=!1}catch(r){throw Hr!==null&&(Hr=Hr.slice(t+1)),ex(Df,Is),r}finally{rn=e,wd=!1}}return null}var Yo=[],qo=0,lu=null,cu=0,rr=[],sr=0,ao=null,Vr=1,Gr="";function Ks(t,e){Yo[qo++]=cu,Yo[qo++]=lu,lu=t,cu=e}function Px(t,e,n){rr[sr++]=Vr,rr[sr++]=Gr,rr[sr++]=ao,ao=t;var i=Vr;t=Gr;var r=32-vr(i)-1;i&=~(1<<r),n+=1;var s=32-vr(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,Vr=1<<32-vr(e)+r|n<<r|i,Gr=s+t}else Vr=1<<s|n<<r|i,Gr=t}function Vf(t){t.return!==null&&(Ks(t,1),Px(t,1,0))}function Gf(t){for(;t===lu;)lu=Yo[--qo],Yo[qo]=null,cu=Yo[--qo],Yo[qo]=null;for(;t===ao;)ao=rr[--sr],rr[sr]=null,Gr=rr[--sr],rr[sr]=null,Vr=rr[--sr],rr[sr]=null}var Zi=null,$i=null,wn=!1,yr=null;function Lx(t,e){var n=or(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function a0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Zi=t,$i=Es(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Zi=t,$i=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ao!==null?{id:Vr,overflow:Gr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=or(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Zi=t,$i=null,!0):!1;default:return!1}}function af(t){return(t.mode&1)!==0&&(t.flags&128)===0}function lf(t){if(wn){var e=$i;if(e){var n=e;if(!a0(t,e)){if(af(t))throw Error(pe(418));e=Es(n.nextSibling);var i=Zi;e&&a0(t,e)?Lx(i,n):(t.flags=t.flags&-4097|2,wn=!1,Zi=t)}}else{if(af(t))throw Error(pe(418));t.flags=t.flags&-4097|2,wn=!1,Zi=t}}}function l0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Zi=t}function Oc(t){if(t!==Zi)return!1;if(!wn)return l0(t),wn=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!nf(t.type,t.memoizedProps)),e&&(e=$i)){if(af(t))throw Ix(),Error(pe(418));for(;e;)Lx(t,e),e=Es(e.nextSibling)}if(l0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(pe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){$i=Es(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}$i=null}}else $i=Zi?Es(t.stateNode.nextSibling):null;return!0}function Ix(){for(var t=$i;t;)t=Es(t.nextSibling)}function sa(){$i=Zi=null,wn=!1}function Wf(t){yr===null?yr=[t]:yr.push(t)}var FM=Zr.ReactCurrentBatchConfig;function nl(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(pe(309));var i=n.stateNode}if(!i)throw Error(pe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(pe(284));if(!n._owner)throw Error(pe(290,t))}return t}function Fc(t,e){throw t=Object.prototype.toString.call(e),Error(pe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function c0(t){var e=t._init;return e(t._payload)}function Dx(t){function e(u,x){if(t){var m=u.deletions;m===null?(u.deletions=[x],u.flags|=16):m.push(x)}}function n(u,x){if(!t)return null;for(;x!==null;)e(u,x),x=x.sibling;return null}function i(u,x){for(u=new Map;x!==null;)x.key!==null?u.set(x.key,x):u.set(x.index,x),x=x.sibling;return u}function r(u,x){return u=As(u,x),u.index=0,u.sibling=null,u}function s(u,x,m){return u.index=m,t?(m=u.alternate,m!==null?(m=m.index,m<x?(u.flags|=2,x):m):(u.flags|=2,x)):(u.flags|=1048576,x)}function o(u){return t&&u.alternate===null&&(u.flags|=2),u}function a(u,x,m,M){return x===null||x.tag!==6?(x=Ld(m,u.mode,M),x.return=u,x):(x=r(x,m),x.return=u,x)}function l(u,x,m,M){var R=m.type;return R===Bo?h(u,x,m.props.children,M,m.key):x!==null&&(x.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ps&&c0(R)===x.type)?(M=r(x,m.props),M.ref=nl(u,x,m),M.return=u,M):(M=jc(m.type,m.key,m.props,null,u.mode,M),M.ref=nl(u,x,m),M.return=u,M)}function c(u,x,m,M){return x===null||x.tag!==4||x.stateNode.containerInfo!==m.containerInfo||x.stateNode.implementation!==m.implementation?(x=Id(m,u.mode,M),x.return=u,x):(x=r(x,m.children||[]),x.return=u,x)}function h(u,x,m,M,R){return x===null||x.tag!==7?(x=so(m,u.mode,M,R),x.return=u,x):(x=r(x,m),x.return=u,x)}function f(u,x,m){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Ld(""+x,u.mode,m),x.return=u,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Sc:return m=jc(x.type,x.key,x.props,null,u.mode,m),m.ref=nl(u,null,x),m.return=u,m;case zo:return x=Id(x,u.mode,m),x.return=u,x;case ps:var M=x._init;return f(u,M(x._payload),m)}if(al(x)||Qa(x))return x=so(x,u.mode,m,null),x.return=u,x;Fc(u,x)}return null}function d(u,x,m,M){var R=x!==null?x.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return R!==null?null:a(u,x,""+m,M);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Sc:return m.key===R?l(u,x,m,M):null;case zo:return m.key===R?c(u,x,m,M):null;case ps:return R=m._init,d(u,x,R(m._payload),M)}if(al(m)||Qa(m))return R!==null?null:h(u,x,m,M,null);Fc(u,m)}return null}function p(u,x,m,M,R){if(typeof M=="string"&&M!==""||typeof M=="number")return u=u.get(m)||null,a(x,u,""+M,R);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Sc:return u=u.get(M.key===null?m:M.key)||null,l(x,u,M,R);case zo:return u=u.get(M.key===null?m:M.key)||null,c(x,u,M,R);case ps:var C=M._init;return p(u,x,m,C(M._payload),R)}if(al(M)||Qa(M))return u=u.get(m)||null,h(x,u,M,R,null);Fc(x,M)}return null}function v(u,x,m,M){for(var R=null,C=null,P=x,O=x=0,E=null;P!==null&&O<m.length;O++){P.index>O?(E=P,P=null):E=P.sibling;var T=d(u,P,m[O],M);if(T===null){P===null&&(P=E);break}t&&P&&T.alternate===null&&e(u,P),x=s(T,x,O),C===null?R=T:C.sibling=T,C=T,P=E}if(O===m.length)return n(u,P),wn&&Ks(u,O),R;if(P===null){for(;O<m.length;O++)P=f(u,m[O],M),P!==null&&(x=s(P,x,O),C===null?R=P:C.sibling=P,C=P);return wn&&Ks(u,O),R}for(P=i(u,P);O<m.length;O++)E=p(P,u,O,m[O],M),E!==null&&(t&&E.alternate!==null&&P.delete(E.key===null?O:E.key),x=s(E,x,O),C===null?R=E:C.sibling=E,C=E);return t&&P.forEach(function(H){return e(u,H)}),wn&&Ks(u,O),R}function y(u,x,m,M){var R=Qa(m);if(typeof R!="function")throw Error(pe(150));if(m=R.call(m),m==null)throw Error(pe(151));for(var C=R=null,P=x,O=x=0,E=null,T=m.next();P!==null&&!T.done;O++,T=m.next()){P.index>O?(E=P,P=null):E=P.sibling;var H=d(u,P,T.value,M);if(H===null){P===null&&(P=E);break}t&&P&&H.alternate===null&&e(u,P),x=s(H,x,O),C===null?R=H:C.sibling=H,C=H,P=E}if(T.done)return n(u,P),wn&&Ks(u,O),R;if(P===null){for(;!T.done;O++,T=m.next())T=f(u,T.value,M),T!==null&&(x=s(T,x,O),C===null?R=T:C.sibling=T,C=T);return wn&&Ks(u,O),R}for(P=i(u,P);!T.done;O++,T=m.next())T=p(P,u,O,T.value,M),T!==null&&(t&&T.alternate!==null&&P.delete(T.key===null?O:T.key),x=s(T,x,O),C===null?R=T:C.sibling=T,C=T);return t&&P.forEach(function(J){return e(u,J)}),wn&&Ks(u,O),R}function g(u,x,m,M){if(typeof m=="object"&&m!==null&&m.type===Bo&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Sc:e:{for(var R=m.key,C=x;C!==null;){if(C.key===R){if(R=m.type,R===Bo){if(C.tag===7){n(u,C.sibling),x=r(C,m.props.children),x.return=u,u=x;break e}}else if(C.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===ps&&c0(R)===C.type){n(u,C.sibling),x=r(C,m.props),x.ref=nl(u,C,m),x.return=u,u=x;break e}n(u,C);break}else e(u,C);C=C.sibling}m.type===Bo?(x=so(m.props.children,u.mode,M,m.key),x.return=u,u=x):(M=jc(m.type,m.key,m.props,null,u.mode,M),M.ref=nl(u,x,m),M.return=u,u=M)}return o(u);case zo:e:{for(C=m.key;x!==null;){if(x.key===C)if(x.tag===4&&x.stateNode.containerInfo===m.containerInfo&&x.stateNode.implementation===m.implementation){n(u,x.sibling),x=r(x,m.children||[]),x.return=u,u=x;break e}else{n(u,x);break}else e(u,x);x=x.sibling}x=Id(m,u.mode,M),x.return=u,u=x}return o(u);case ps:return C=m._init,g(u,x,C(m._payload),M)}if(al(m))return v(u,x,m,M);if(Qa(m))return y(u,x,m,M);Fc(u,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,x!==null&&x.tag===6?(n(u,x.sibling),x=r(x,m),x.return=u,u=x):(n(u,x),x=Ld(m,u.mode,M),x.return=u,u=x),o(u)):n(u,x)}return g}var oa=Dx(!0),Nx=Dx(!1),uu=Ls(null),hu=null,$o=null,Xf=null;function Yf(){Xf=$o=hu=null}function qf(t){var e=uu.current;Sn(uu),t._currentValue=e}function cf(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ta(t,e){hu=t,Xf=$o=null,t=t.dependencies,t!==null&&t.firstContext!==null&&((t.lanes&e)!==0&&(Fi=!0),t.firstContext=null)}function lr(t){var e=t._currentValue;if(Xf!==t)if(t={context:t,memoizedValue:e,next:null},$o===null){if(hu===null)throw Error(pe(308));$o=t,hu.dependencies={lanes:0,firstContext:t}}else $o=$o.next=t;return e}var no=null;function $f(t){no===null?no=[t]:no.push(t)}function Ux(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,$f(e)):(n.next=r.next,r.next=n),e.interleaved=n,qr(t,i)}function qr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var ms=!1;function Zf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Ox(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Wr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ws(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,(Qt&2)!==0){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,qr(t,n)}return r=i.interleaved,r===null?(e.next=e,$f(i)):(e.next=r.next,r.next=e),i.interleaved=e,qr(t,n)}function Wc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Nf(t,n)}}function u0(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function du(t,e,n,i){var r=t.updateQueue;ms=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?s=c:o.next=c,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(s!==null){var f=r.baseState;o=0,h=c=l=null,a=s;do{var d=a.lane,p=a.eventTime;if((i&d)===d){h!==null&&(h=h.next={eventTime:p,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,y=a;switch(d=e,p=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){f=v.call(p,f,d);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,d=typeof v=="function"?v.call(p,f,d):v,d==null)break e;f=Dn({},f,d);break e;case 2:ms=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else p={eventTime:p,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=p,l=f):h=h.next=p,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(h===null&&(l=f),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);co|=o,t.lanes=o,t.memoizedState=f}}function h0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(pe(191,r));r.call(i)}}}var zl={},Fr=Ls(zl),Pl=Ls(zl),Ll=Ls(zl);function io(t){if(t===zl)throw Error(pe(174));return t}function jf(t,e){switch(xn(Ll,e),xn(Pl,t),xn(Fr,zl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Vd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Vd(e,t)}Sn(Fr),xn(Fr,e)}function aa(){Sn(Fr),Sn(Pl),Sn(Ll)}function Fx(t){io(Ll.current);var e=io(Fr.current),n=Vd(e,t.type);e!==n&&(xn(Pl,t),xn(Fr,n))}function Jf(t){Pl.current===t&&(Sn(Fr),Sn(Pl))}var Ln=Ls(0);function fu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var bd=[];function Qf(){for(var t=0;t<bd.length;t++)bd[t]._workInProgressVersionPrimary=null;bd.length=0}var Xc=Zr.ReactCurrentDispatcher,Td=Zr.ReactCurrentBatchConfig,lo=0,In=null,$n=null,ni=null,pu=!1,ml=!1,Il=0,kM=0;function gi(){throw Error(pe(321))}function Kf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Mr(t[n],e[n]))return!1;return!0}function ep(t,e,n,i,r,s){if(lo=s,In=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Xc.current=t===null||t.memoizedState===null?VM:GM,t=n(i,r),ml){s=0;do{if(ml=!1,Il=0,25<=s)throw Error(pe(301));s+=1,ni=$n=null,e.updateQueue=null,Xc.current=WM,t=n(i,r)}while(ml)}if(Xc.current=mu,e=$n!==null&&$n.next!==null,lo=0,ni=$n=In=null,pu=!1,e)throw Error(pe(300));return t}function tp(){var t=Il!==0;return Il=0,t}function Nr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ni===null?In.memoizedState=ni=t:ni=ni.next=t,ni}function cr(){if($n===null){var t=In.alternate;t=t!==null?t.memoizedState:null}else t=$n.next;var e=ni===null?In.memoizedState:ni.next;if(e!==null)ni=e,$n=t;else{if(t===null)throw Error(pe(310));$n=t,t={memoizedState:$n.memoizedState,baseState:$n.baseState,baseQueue:$n.baseQueue,queue:$n.queue,next:null},ni===null?In.memoizedState=ni=t:ni=ni.next=t}return ni}function Dl(t,e){return typeof e=="function"?e(t):e}function Ad(t){var e=cr(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=$n,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,c=s;do{var h=c.lane;if((lo&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var f={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=f,o=i):l=l.next=f,In.lanes|=h,co|=h}c=c.next}while(c!==null&&c!==s);l===null?o=i:l.next=a,Mr(i,e.memoizedState)||(Fi=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,In.lanes|=s,co|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Cd(t){var e=cr(),n=e.queue;if(n===null)throw Error(pe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Mr(s,e.memoizedState)||(Fi=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function kx(){}function zx(t,e){var n=In,i=cr(),r=e(),s=!Mr(i.memoizedState,r);if(s&&(i.memoizedState=r,Fi=!0),i=i.queue,np(Vx.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||ni!==null&&ni.memoizedState.tag&1){if(n.flags|=2048,Nl(9,Hx.bind(null,n,i,r,e),void 0,null),ii===null)throw Error(pe(349));(lo&30)!==0||Bx(n,e,r)}return r}function Bx(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=In.updateQueue,e===null?(e={lastEffect:null,stores:null},In.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Hx(t,e,n,i){e.value=n,e.getSnapshot=i,Gx(e)&&Wx(t)}function Vx(t,e,n){return n(function(){Gx(e)&&Wx(t)})}function Gx(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Mr(t,n)}catch{return!0}}function Wx(t){var e=qr(t,1);e!==null&&_r(e,t,1,-1)}function d0(t){var e=Nr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Dl,lastRenderedState:t},e.queue=t,t=t.dispatch=HM.bind(null,In,t),[e.memoizedState,t]}function Nl(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=In.updateQueue,e===null?(e={lastEffect:null,stores:null},In.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Xx(){return cr().memoizedState}function Yc(t,e,n,i){var r=Nr();In.flags|=t,r.memoizedState=Nl(1|e,n,void 0,i===void 0?null:i)}function Au(t,e,n,i){var r=cr();i=i===void 0?null:i;var s=void 0;if($n!==null){var o=$n.memoizedState;if(s=o.destroy,i!==null&&Kf(i,o.deps)){r.memoizedState=Nl(e,n,s,i);return}}In.flags|=t,r.memoizedState=Nl(1|e,n,s,i)}function f0(t,e){return Yc(8390656,8,t,e)}function np(t,e){return Au(2048,8,t,e)}function Yx(t,e){return Au(4,2,t,e)}function qx(t,e){return Au(4,4,t,e)}function $x(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Zx(t,e,n){return n=n!=null?n.concat([t]):null,Au(4,4,$x.bind(null,e,t),n)}function ip(){}function jx(t,e){var n=cr();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Kf(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Jx(t,e){var n=cr();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Kf(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Qx(t,e,n){return(lo&21)===0?(t.baseState&&(t.baseState=!1,Fi=!0),t.memoizedState=n):(Mr(n,e)||(n=ix(),In.lanes|=n,co|=n,t.baseState=!0),e)}function zM(t,e){var n=rn;rn=n!==0&&4>n?n:4,t(!0);var i=Td.transition;Td.transition={};try{t(!1),e()}finally{rn=n,Td.transition=i}}function Kx(){return cr().memoizedState}function BM(t,e,n){var i=Ts(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},ey(t))ty(e,n);else if(n=Ux(t,e,n,i),n!==null){var r=Ti();_r(n,t,i,r),ny(n,e,i)}}function HM(t,e,n){var i=Ts(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(ey(t))ty(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Mr(a,o)){var l=e.interleaved;l===null?(r.next=r,$f(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}n=Ux(t,e,r,i),n!==null&&(r=Ti(),_r(n,t,i,r),ny(n,e,i))}}function ey(t){var e=t.alternate;return t===In||e!==null&&e===In}function ty(t,e){ml=pu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function ny(t,e,n){if((n&4194240)!==0){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Nf(t,n)}}var mu={readContext:lr,useCallback:gi,useContext:gi,useEffect:gi,useImperativeHandle:gi,useInsertionEffect:gi,useLayoutEffect:gi,useMemo:gi,useReducer:gi,useRef:gi,useState:gi,useDebugValue:gi,useDeferredValue:gi,useTransition:gi,useMutableSource:gi,useSyncExternalStore:gi,useId:gi,unstable_isNewReconciler:!1},VM={readContext:lr,useCallback:function(t,e){return Nr().memoizedState=[t,e===void 0?null:e],t},useContext:lr,useEffect:f0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Yc(4194308,4,$x.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Yc(4194308,4,t,e)},useInsertionEffect:function(t,e){return Yc(4,2,t,e)},useMemo:function(t,e){var n=Nr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Nr();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=BM.bind(null,In,t),[i.memoizedState,t]},useRef:function(t){var e=Nr();return t={current:t},e.memoizedState=t},useState:d0,useDebugValue:ip,useDeferredValue:function(t){return Nr().memoizedState=t},useTransition:function(){var t=d0(!1),e=t[0];return t=zM.bind(null,t[1]),Nr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=In,r=Nr();if(wn){if(n===void 0)throw Error(pe(407));n=n()}else{if(n=e(),ii===null)throw Error(pe(349));(lo&30)!==0||Bx(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,f0(Vx.bind(null,i,s,t),[t]),i.flags|=2048,Nl(9,Hx.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Nr(),e=ii.identifierPrefix;if(wn){var n=Gr,i=Vr;n=(i&~(1<<32-vr(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Il++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=kM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},GM={readContext:lr,useCallback:jx,useContext:lr,useEffect:np,useImperativeHandle:Zx,useInsertionEffect:Yx,useLayoutEffect:qx,useMemo:Jx,useReducer:Ad,useRef:Xx,useState:function(){return Ad(Dl)},useDebugValue:ip,useDeferredValue:function(t){var e=cr();return Qx(e,$n.memoizedState,t)},useTransition:function(){var t=Ad(Dl)[0],e=cr().memoizedState;return[t,e]},useMutableSource:kx,useSyncExternalStore:zx,useId:Kx,unstable_isNewReconciler:!1},WM={readContext:lr,useCallback:jx,useContext:lr,useEffect:np,useImperativeHandle:Zx,useInsertionEffect:Yx,useLayoutEffect:qx,useMemo:Jx,useReducer:Cd,useRef:Xx,useState:function(){return Cd(Dl)},useDebugValue:ip,useDeferredValue:function(t){var e=cr();return $n===null?e.memoizedState=t:Qx(e,$n.memoizedState,t)},useTransition:function(){var t=Cd(Dl)[0],e=cr().memoizedState;return[t,e]},useMutableSource:kx,useSyncExternalStore:zx,useId:Kx,unstable_isNewReconciler:!1};function gr(t,e){if(t&&t.defaultProps){e=Dn({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function uf(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Dn({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Cu={isMounted:function(t){return(t=t._reactInternals)?fo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Ti(),r=Ts(t),s=Wr(i,r);s.payload=e,n!=null&&(s.callback=n),e=ws(t,s,r),e!==null&&(_r(e,t,r,i),Wc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Ti(),r=Ts(t),s=Wr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=ws(t,s,r),e!==null&&(_r(e,t,r,i),Wc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Ti(),i=Ts(t),r=Wr(n,i);r.tag=2,e!=null&&(r.callback=e),e=ws(t,r,i),e!==null&&(_r(e,t,i,n),Wc(e,t,i))}};function p0(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Tl(n,i)||!Tl(r,s):!0}function iy(t,e,n){var i=!1,r=Rs,s=e.contextType;return typeof s=="object"&&s!==null?s=lr(s):(r=zi(e)?oo:vi.current,i=e.contextTypes,s=(i=i!=null)?ra(t,r):Rs),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Cu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function m0(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Cu.enqueueReplaceState(e,e.state,null)}function hf(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Zf(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=lr(s):(s=zi(e)?oo:vi.current,r.context=ra(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(uf(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Cu.enqueueReplaceState(r,r.state,null),du(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function la(t,e){try{var n="",i=e;do n+=_1(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Rd(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function df(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var XM=typeof WeakMap=="function"?WeakMap:Map;function ry(t,e,n){n=Wr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){xu||(xu=!0,Sf=i),df(t,e)},n}function sy(t,e,n){n=Wr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){df(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){df(t,e),typeof i!="function"&&(bs===null?bs=new Set([this]):bs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function g0(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new XM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=sS.bind(null,t,e,n),e.then(t,t))}function x0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function y0(t,e,n,i,r){return(t.mode&1)===0?(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Wr(-1,1),e.tag=2,ws(n,e,1))),n.lanes|=1),t):(t.flags|=65536,t.lanes=r,t)}var YM=Zr.ReactCurrentOwner,Fi=!1;function bi(t,e,n,i){e.child=t===null?Nx(e,null,n,i):oa(e,t.child,n,i)}function v0(t,e,n,i,r){n=n.render;var s=e.ref;return ta(e,r),i=ep(t,e,n,i,s,r),n=tp(),t!==null&&!Fi?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,$r(t,e,r)):(wn&&n&&Vf(e),e.flags|=1,bi(t,e,i,r),e.child)}function _0(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!hp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,oy(t,e,s,i,r)):(t=jc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,(t.lanes&r)===0){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Tl,n(o,i)&&t.ref===e.ref)return $r(t,e,r)}return e.flags|=1,t=As(s,i),t.ref=e.ref,t.return=e,e.child=t}function oy(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Tl(s,i)&&t.ref===e.ref)if(Fi=!1,e.pendingProps=i=s,(t.lanes&r)!==0)(t.flags&131072)!==0&&(Fi=!0);else return e.lanes=t.lanes,$r(t,e,r)}return ff(t,e,n,i,r)}function ay(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if((e.mode&1)===0)e.memoizedState={baseLanes:0,cachePool:null,transitions:null},xn(jo,qi),qi|=n;else{if((n&1073741824)===0)return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,xn(jo,qi),qi|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,xn(jo,qi),qi|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,xn(jo,qi),qi|=i;return bi(t,e,r,n),e.child}function ly(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function ff(t,e,n,i,r){var s=zi(n)?oo:vi.current;return s=ra(e,s),ta(e,r),n=ep(t,e,n,i,s,r),i=tp(),t!==null&&!Fi?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,$r(t,e,r)):(wn&&i&&Vf(e),e.flags|=1,bi(t,e,n,r),e.child)}function M0(t,e,n,i,r){if(zi(n)){var s=!0;au(e)}else s=!1;if(ta(e,r),e.stateNode===null)qc(t,e),iy(e,n,i),hf(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=lr(c):(c=zi(n)?oo:vi.current,c=ra(e,c));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==c)&&m0(e,o,i,c),ms=!1;var d=e.memoizedState;o.state=d,du(e,i,o,r),l=e.memoizedState,a!==i||d!==l||ki.current||ms?(typeof h=="function"&&(uf(e,n,h,i),l=e.memoizedState),(a=ms||p0(e,n,a,i,d,l,c))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=c,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,Ox(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:gr(e.type,a),o.props=c,f=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=lr(l):(l=zi(n)?oo:vi.current,l=ra(e,l));var p=n.getDerivedStateFromProps;(h=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||d!==l)&&m0(e,o,i,l),ms=!1,d=e.memoizedState,o.state=d,du(e,i,o,r);var v=e.memoizedState;a!==f||d!==v||ki.current||ms?(typeof p=="function"&&(uf(e,n,p,i),v=e.memoizedState),(c=ms||p0(e,n,c,i,d,v,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),o.props=i,o.state=v,o.context=l,i=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return pf(t,e,n,i,s,r)}function pf(t,e,n,i,r,s){ly(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&o0(e,n,!1),$r(t,e,s);i=e.stateNode,YM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=oa(e,t.child,null,s),e.child=oa(e,null,a,s)):bi(t,e,a,s),e.memoizedState=i.state,r&&o0(e,n,!0),e.child}function cy(t){var e=t.stateNode;e.pendingContext?s0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&s0(t,e.context,!1),jf(t,e.containerInfo)}function S0(t,e,n,i,r){return sa(),Wf(r),e.flags|=256,bi(t,e,n,i),e.child}var mf={dehydrated:null,treeContext:null,retryLane:0};function gf(t){return{baseLanes:t,cachePool:null,transitions:null}}function uy(t,e,n){var i=e.pendingProps,r=Ln.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),xn(Ln,r&1),t===null)return lf(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?((e.mode&1)===0?e.lanes=1:t.data==="$!"?e.lanes=8:e.lanes=1073741824,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},(i&1)===0&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Lu(o,i,0,null),t=so(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=gf(n),e.memoizedState=mf,t):rp(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return qM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return(o&1)===0&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=As(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=As(a,s):(s=so(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?gf(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=mf,i}return s=t.child,t=s.sibling,i=As(s,{mode:"visible",children:i.children}),(e.mode&1)===0&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function rp(t,e){return e=Lu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function kc(t,e,n,i){return i!==null&&Wf(i),oa(e,t.child,null,n),t=rp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function qM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Rd(Error(pe(422))),kc(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Lu({mode:"visible",children:i.children},r,0,null),s=so(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,(e.mode&1)!==0&&oa(e,t.child,null,o),e.child.memoizedState=gf(o),e.memoizedState=mf,s);if((e.mode&1)===0)return kc(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(pe(419)),i=Rd(s,i,void 0),kc(t,e,o,i)}if(a=(o&t.childLanes)!==0,Fi||a){if(i=ii,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(i.suspendedLanes|o))!==0?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,qr(t,r),_r(i,t,r,-1))}return up(),i=Rd(Error(pe(421))),kc(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=oS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,$i=Es(r.nextSibling),Zi=e,wn=!0,yr=null,t!==null&&(rr[sr++]=Vr,rr[sr++]=Gr,rr[sr++]=ao,Vr=t.id,Gr=t.overflow,ao=e),e=rp(e,i.children),e.flags|=4096,e)}function E0(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),cf(t.return,e,n)}function Pd(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function hy(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(bi(t,e,i.children,n),i=Ln.current,(i&2)!==0)i=i&1|2,e.flags|=128;else{if(t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&E0(t,n,e);else if(t.tag===19)E0(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(xn(Ln,i),(e.mode&1)===0)e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&fu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Pd(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&fu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Pd(e,!0,n,null,s);break;case"together":Pd(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function qc(t,e){(e.mode&1)===0&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function $r(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),co|=e.lanes,(n&e.childLanes)===0)return null;if(t!==null&&e.child!==t.child)throw Error(pe(153));if(e.child!==null){for(t=e.child,n=As(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=As(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function $M(t,e,n){switch(e.tag){case 3:cy(e),sa();break;case 5:Fx(e);break;case 1:zi(e.type)&&au(e);break;case 4:jf(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;xn(uu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(xn(Ln,Ln.current&1),e.flags|=128,null):(n&e.child.childLanes)!==0?uy(t,e,n):(xn(Ln,Ln.current&1),t=$r(t,e,n),t!==null?t.sibling:null);xn(Ln,Ln.current&1);break;case 19:if(i=(n&e.childLanes)!==0,(t.flags&128)!==0){if(i)return hy(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),xn(Ln,Ln.current),i)break;return null;case 22:case 23:return e.lanes=0,ay(t,e,n)}return $r(t,e,n)}var dy,xf,fy,py;dy=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};xf=function(){};fy=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,io(Fr.current);var s=null;switch(n){case"input":r=kd(t,r),i=kd(t,i),s=[];break;case"select":r=Dn({},r,{value:void 0}),i=Dn({},i,{value:void 0}),s=[];break;case"textarea":r=Hd(t,r),i=Hd(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=su)}Gd(n,i);var o;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var a=r[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(vl.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(a=r?.[c],i.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(vl.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Mn("scroll",t),s||a===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};py=function(t,e,n,i){n!==i&&(e.flags|=4)};function il(t,e){if(!wn)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function xi(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function ZM(t,e,n){var i=e.pendingProps;switch(Gf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xi(e),null;case 1:return zi(e.type)&&ou(),xi(e),null;case 3:return i=e.stateNode,aa(),Sn(ki),Sn(vi),Qf(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Oc(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,yr!==null&&(bf(yr),yr=null))),xf(t,e),xi(e),null;case 5:Jf(e);var r=io(Ll.current);if(n=e.type,t!==null&&e.stateNode!=null)fy(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(pe(166));return xi(e),null}if(t=io(Fr.current),Oc(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ur]=e,i[Rl]=s,t=(e.mode&1)!==0,n){case"dialog":Mn("cancel",i),Mn("close",i);break;case"iframe":case"object":case"embed":Mn("load",i);break;case"video":case"audio":for(r=0;r<cl.length;r++)Mn(cl[r],i);break;case"source":Mn("error",i);break;case"img":case"image":case"link":Mn("error",i),Mn("load",i);break;case"details":Mn("toggle",i);break;case"input":Lg(i,s),Mn("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Mn("invalid",i);break;case"textarea":Dg(i,s),Mn("invalid",i)}Gd(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&Uc(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&Uc(i.textContent,a,t),r=["children",""+a]):vl.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Mn("scroll",i)}switch(n){case"input":Ec(i),Ig(i,s,!0);break;case"textarea":Ec(i),Ng(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=su)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=V0(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[Ur]=e,t[Rl]=i,dy(t,e,!1,!1),e.stateNode=t;e:{switch(o=Wd(n,i),n){case"dialog":Mn("cancel",t),Mn("close",t),r=i;break;case"iframe":case"object":case"embed":Mn("load",t),r=i;break;case"video":case"audio":for(r=0;r<cl.length;r++)Mn(cl[r],t);r=i;break;case"source":Mn("error",t),r=i;break;case"img":case"image":case"link":Mn("error",t),Mn("load",t),r=i;break;case"details":Mn("toggle",t),r=i;break;case"input":Lg(t,i),r=kd(t,i),Mn("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Dn({},i,{value:void 0}),Mn("invalid",t);break;case"textarea":Dg(t,i),r=Hd(t,i),Mn("invalid",t);break;default:r=i}Gd(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?X0(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&G0(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&_l(t,l):typeof l=="number"&&_l(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(vl.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Mn("scroll",t):l!=null&&Cf(t,s,l,o))}switch(n){case"input":Ec(t),Ig(t,i,!1);break;case"textarea":Ec(t),Ng(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Cs(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Jo(t,!!i.multiple,s,!1):i.defaultValue!=null&&Jo(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=su)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return xi(e),null;case 6:if(t&&e.stateNode!=null)py(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(pe(166));if(n=io(Ll.current),io(Fr.current),Oc(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ur]=e,(s=i.nodeValue!==n)&&(t=Zi,t!==null))switch(t.tag){case 3:Uc(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Uc(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ur]=e,e.stateNode=i}return xi(e),null;case 13:if(Sn(Ln),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(wn&&$i!==null&&(e.mode&1)!==0&&(e.flags&128)===0)Ix(),sa(),e.flags|=98560,s=!1;else if(s=Oc(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(pe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(pe(317));s[Ur]=e}else sa(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;xi(e),s=!1}else yr!==null&&(bf(yr),yr=null),s=!0;if(!s)return e.flags&65536?e:null}return(e.flags&128)!==0?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,(e.mode&1)!==0&&(t===null||(Ln.current&1)!==0?Zn===0&&(Zn=3):up())),e.updateQueue!==null&&(e.flags|=4),xi(e),null);case 4:return aa(),xf(t,e),t===null&&Al(e.stateNode.containerInfo),xi(e),null;case 10:return qf(e.type._context),xi(e),null;case 17:return zi(e.type)&&ou(),xi(e),null;case 19:if(Sn(Ln),s=e.memoizedState,s===null)return xi(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)il(s,!1);else{if(Zn!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=fu(t),o!==null){for(e.flags|=128,il(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return xn(Ln,Ln.current&1|2),e.child}t=t.sibling}s.tail!==null&&kn()>ca&&(e.flags|=128,i=!0,il(s,!1),e.lanes=4194304)}else{if(!i)if(t=fu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),il(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!wn)return xi(e),null}else 2*kn()-s.renderingStartTime>ca&&n!==1073741824&&(e.flags|=128,i=!0,il(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=kn(),e.sibling=null,n=Ln.current,xn(Ln,i?n&1|2:n&1),e):(xi(e),null);case 22:case 23:return cp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&(e.mode&1)!==0?(qi&1073741824)!==0&&(xi(e),e.subtreeFlags&6&&(e.flags|=8192)):xi(e),null;case 24:return null;case 25:return null}throw Error(pe(156,e.tag))}function jM(t,e){switch(Gf(e),e.tag){case 1:return zi(e.type)&&ou(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return aa(),Sn(ki),Sn(vi),Qf(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 5:return Jf(e),null;case 13:if(Sn(Ln),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(pe(340));sa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Sn(Ln),null;case 4:return aa(),null;case 10:return qf(e.type._context),null;case 22:case 23:return cp(),null;case 24:return null;default:return null}}var zc=!1,yi=!1,JM=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function Zo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Fn(t,e,i)}else n.current=null}function yf(t,e,n){try{n()}catch(i){Fn(t,e,i)}}var w0=!1;function QM(t,e){if(ef=nu,t=vx(),Hf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,h=0,f=t,d=null;t:for(;;){for(var p;f!==n||r!==0&&f.nodeType!==3||(a=o+r),f!==s||i!==0&&f.nodeType!==3||(l=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(p=f.firstChild)!==null;)d=f,f=p;for(;;){if(f===t)break t;if(d===n&&++c===r&&(a=o),d===s&&++h===i&&(l=o),(p=f.nextSibling)!==null)break;f=d,d=f.parentNode}f=p}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(tf={focusedElem:t,selectionRange:n},nu=!1,Ye=e;Ye!==null;)if(e=Ye,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ye=t;else for(;Ye!==null;){e=Ye;try{var v=e.alternate;if((e.flags&1024)!==0)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,g=v.memoizedState,u=e.stateNode,x=u.getSnapshotBeforeUpdate(e.elementType===e.type?y:gr(e.type,y),g);u.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var m=e.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(pe(163))}}catch(M){Fn(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Ye=t;break}Ye=e.return}return v=w0,w0=!1,v}function gl(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&yf(e,n,s)}r=r.next}while(r!==i)}}function Ru(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function vf(t){var e=t.ref;if(e!==null){var n=t.stateNode;t.tag,t=n,typeof e=="function"?e(t):e.current=t}}function my(t){var e=t.alternate;e!==null&&(t.alternate=null,my(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ur],delete e[Rl],delete e[sf],delete e[NM],delete e[UM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function gy(t){return t.tag===5||t.tag===3||t.tag===4}function b0(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||gy(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function _f(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=su));else if(i!==4&&(t=t.child,t!==null))for(_f(t,e,n),t=t.sibling;t!==null;)_f(t,e,n),t=t.sibling}function Mf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Mf(t,e,n),t=t.sibling;t!==null;)Mf(t,e,n),t=t.sibling}var li=null,xr=!1;function fs(t,e,n){for(n=n.child;n!==null;)xy(t,e,n),n=n.sibling}function xy(t,e,n){if(Or&&typeof Or.onCommitFiberUnmount=="function")try{Or.onCommitFiberUnmount(Mu,n)}catch{}switch(n.tag){case 5:yi||Zo(n,e);case 6:var i=li,r=xr;li=null,fs(t,e,n),li=i,xr=r,li!==null&&(xr?(t=li,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):li.removeChild(n.stateNode));break;case 18:li!==null&&(xr?(t=li,n=n.stateNode,t.nodeType===8?Ed(t.parentNode,n):t.nodeType===1&&Ed(t,n),wl(t)):Ed(li,n.stateNode));break;case 4:i=li,r=xr,li=n.stateNode.containerInfo,xr=!0,fs(t,e,n),li=i,xr=r;break;case 0:case 11:case 14:case 15:if(!yi&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&((s&2)!==0||(s&4)!==0)&&yf(n,e,o),r=r.next}while(r!==i)}fs(t,e,n);break;case 1:if(!yi&&(Zo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Fn(n,e,a)}fs(t,e,n);break;case 21:fs(t,e,n);break;case 22:n.mode&1?(yi=(i=yi)||n.memoizedState!==null,fs(t,e,n),yi=i):fs(t,e,n);break;default:fs(t,e,n)}}function T0(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new JM),e.forEach(function(i){var r=aS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function mr(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:li=a.stateNode,xr=!1;break e;case 3:li=a.stateNode.containerInfo,xr=!0;break e;case 4:li=a.stateNode.containerInfo,xr=!0;break e}a=a.return}if(li===null)throw Error(pe(160));xy(s,o,r),li=null,xr=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Fn(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)yy(e,t),e=e.sibling}function yy(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(mr(e,t),Dr(t),i&4){try{gl(3,t,t.return),Ru(3,t)}catch(y){Fn(t,t.return,y)}try{gl(5,t,t.return)}catch(y){Fn(t,t.return,y)}}break;case 1:mr(e,t),Dr(t),i&512&&n!==null&&Zo(n,n.return);break;case 5:if(mr(e,t),Dr(t),i&512&&n!==null&&Zo(n,n.return),t.flags&32){var r=t.stateNode;try{_l(r,"")}catch(y){Fn(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&B0(r,s),Wd(a,o);var c=Wd(a,s);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?X0(r,f):h==="dangerouslySetInnerHTML"?G0(r,f):h==="children"?_l(r,f):Cf(r,h,f,c)}switch(a){case"input":zd(r,s);break;case"textarea":H0(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var p=s.value;p!=null?Jo(r,!!s.multiple,p,!1):d!==!!s.multiple&&(s.defaultValue!=null?Jo(r,!!s.multiple,s.defaultValue,!0):Jo(r,!!s.multiple,s.multiple?[]:"",!1))}r[Rl]=s}catch(y){Fn(t,t.return,y)}}break;case 6:if(mr(e,t),Dr(t),i&4){if(t.stateNode===null)throw Error(pe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Fn(t,t.return,y)}}break;case 3:if(mr(e,t),Dr(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{wl(e.containerInfo)}catch(y){Fn(t,t.return,y)}break;case 4:mr(e,t),Dr(t);break;case 13:mr(e,t),Dr(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(ap=kn())),i&4&&T0(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(yi=(c=yi)||h,mr(e,t),yi=c):mr(e,t),Dr(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&(t.mode&1)!==0)for(Ye=t,h=t.child;h!==null;){for(f=Ye=h;Ye!==null;){switch(d=Ye,p=d.child,d.tag){case 0:case 11:case 14:case 15:gl(4,d,d.return);break;case 1:Zo(d,d.return);var v=d.stateNode;if(typeof v.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){Fn(i,n,y)}}break;case 5:Zo(d,d.return);break;case 22:if(d.memoizedState!==null){C0(f);continue}}p!==null?(p.return=d,Ye=p):C0(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{r=f.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=W0("display",o))}catch(y){Fn(t,t.return,y)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=c?"":f.memoizedProps}catch(y){Fn(t,t.return,y)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:mr(e,t),Dr(t),i&4&&T0(t);break;case 21:break;default:mr(e,t),Dr(t)}}function Dr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(gy(n)){var i=n;break e}n=n.return}throw Error(pe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(_l(r,""),i.flags&=-33);var s=b0(t);Mf(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=b0(t);_f(t,a,o);break;default:throw Error(pe(161))}}catch(l){Fn(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function KM(t,e,n){Ye=t,vy(t,e,n)}function vy(t,e,n){for(var i=(t.mode&1)!==0;Ye!==null;){var r=Ye,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||zc;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||yi;a=zc;var c=yi;if(zc=o,(yi=l)&&!c)for(Ye=r;Ye!==null;)o=Ye,l=o.child,o.tag===22&&o.memoizedState!==null?R0(r):l!==null?(l.return=o,Ye=l):R0(r);for(;s!==null;)Ye=s,vy(s,e,n),s=s.sibling;Ye=r,zc=a,yi=c}A0(t,e,n)}else(r.subtreeFlags&8772)!==0&&s!==null?(s.return=r,Ye=s):A0(t,e,n)}}function A0(t){for(;Ye!==null;){var e=Ye;if((e.flags&8772)!==0){var n=e.alternate;try{if((e.flags&8772)!==0)switch(e.tag){case 0:case 11:case 15:yi||Ru(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!yi)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:gr(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&h0(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}h0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&wl(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(pe(163))}yi||e.flags&512&&vf(e)}catch(d){Fn(e,e.return,d)}}if(e===t){Ye=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ye=n;break}Ye=e.return}}function C0(t){for(;Ye!==null;){var e=Ye;if(e===t){Ye=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ye=n;break}Ye=e.return}}function R0(t){for(;Ye!==null;){var e=Ye;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ru(4,e)}catch(l){Fn(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Fn(e,r,l)}}var s=e.return;try{vf(e)}catch(l){Fn(e,s,l)}break;case 5:var o=e.return;try{vf(e)}catch(l){Fn(e,o,l)}}}catch(l){Fn(e,e.return,l)}if(e===t){Ye=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ye=a;break}Ye=e.return}}var eS=Math.ceil,gu=Zr.ReactCurrentDispatcher,sp=Zr.ReactCurrentOwner,ar=Zr.ReactCurrentBatchConfig,Qt=0,ii=null,Gn=null,ci=0,qi=0,jo=Ls(0),Zn=0,Ul=null,co=0,Pu=0,op=0,xl=null,Oi=null,ap=0,ca=1/0,Br=null,xu=!1,Sf=null,bs=null,Bc=!1,vs=null,yu=0,yl=0,Ef=null,$c=-1,Zc=0;function Ti(){return(Qt&6)!==0?kn():$c!==-1?$c:$c=kn()}function Ts(t){return(t.mode&1)===0?1:(Qt&2)!==0&&ci!==0?ci&-ci:FM.transition!==null?(Zc===0&&(Zc=ix()),Zc):(t=rn,t!==0||(t=window.event,t=t===void 0?16:ux(t.type)),t)}function _r(t,e,n,i){if(50<yl)throw yl=0,Ef=null,Error(pe(185));Ol(t,n,i),((Qt&2)===0||t!==ii)&&(t===ii&&((Qt&2)===0&&(Pu|=n),Zn===4&&xs(t,ci)),Bi(t,i),n===1&&Qt===0&&(e.mode&1)===0&&(ca=kn()+500,Tu&&Is()))}function Bi(t,e){var n=t.callbackNode;z1(t,e);var i=tu(t,t===ii?ci:0);if(i===0)n!==null&&Fg(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Fg(n),e===1)t.tag===0?OM(P0.bind(null,t)):Rx(P0.bind(null,t)),IM(function(){(Qt&6)===0&&Is()}),n=null;else{switch(rx(i)){case 1:n=Df;break;case 4:n=tx;break;case 16:n=eu;break;case 536870912:n=nx;break;default:n=eu}n=Ay(n,_y.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function _y(t,e){if($c=-1,Zc=0,(Qt&6)!==0)throw Error(pe(327));var n=t.callbackNode;if(na()&&t.callbackNode!==n)return null;var i=tu(t,t===ii?ci:0);if(i===0)return null;if((i&30)!==0||(i&t.expiredLanes)!==0||e)e=vu(t,i);else{e=i;var r=Qt;Qt|=2;var s=Sy();(ii!==t||ci!==e)&&(Br=null,ca=kn()+500,ro(t,e));do try{iS();break}catch(a){My(t,a)}while(!0);Yf(),gu.current=s,Qt=r,Gn!==null?e=0:(ii=null,ci=0,e=Zn)}if(e!==0){if(e===2&&(r=Zd(t),r!==0&&(i=r,e=wf(t,r))),e===1)throw n=Ul,ro(t,0),xs(t,i),Bi(t,kn()),n;if(e===6)xs(t,i);else{if(r=t.current.alternate,(i&30)===0&&!tS(r)&&(e=vu(t,i),e===2&&(s=Zd(t),s!==0&&(i=s,e=wf(t,s))),e===1))throw n=Ul,ro(t,0),xs(t,i),Bi(t,kn()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(pe(345));case 2:eo(t,Oi,Br);break;case 3:if(xs(t,i),(i&130023424)===i&&(e=ap+500-kn(),10<e)){if(tu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Ti(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=rf(eo.bind(null,t,Oi,Br),e);break}eo(t,Oi,Br);break;case 4:if(xs(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-vr(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=kn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*eS(i/1960))-i,10<i){t.timeoutHandle=rf(eo.bind(null,t,Oi,Br),i);break}eo(t,Oi,Br);break;case 5:eo(t,Oi,Br);break;default:throw Error(pe(329))}}}return Bi(t,kn()),t.callbackNode===n?_y.bind(null,t):null}function wf(t,e){var n=xl;return t.current.memoizedState.isDehydrated&&(ro(t,e).flags|=256),t=vu(t,e),t!==2&&(e=Oi,Oi=n,e!==null&&bf(e)),t}function bf(t){Oi===null?Oi=t:Oi.push.apply(Oi,t)}function tS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Mr(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function xs(t,e){for(e&=~op,e&=~Pu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-vr(e),i=1<<n;t[n]=-1,e&=~i}}function P0(t){if((Qt&6)!==0)throw Error(pe(327));na();var e=tu(t,0);if((e&1)===0)return Bi(t,kn()),null;var n=vu(t,e);if(t.tag!==0&&n===2){var i=Zd(t);i!==0&&(e=i,n=wf(t,i))}if(n===1)throw n=Ul,ro(t,0),xs(t,e),Bi(t,kn()),n;if(n===6)throw Error(pe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,eo(t,Oi,Br),Bi(t,kn()),null}function lp(t,e){var n=Qt;Qt|=1;try{return t(e)}finally{Qt=n,Qt===0&&(ca=kn()+500,Tu&&Is())}}function uo(t){vs!==null&&vs.tag===0&&(Qt&6)===0&&na();var e=Qt;Qt|=1;var n=ar.transition,i=rn;try{if(ar.transition=null,rn=1,t)return t()}finally{rn=i,ar.transition=n,Qt=e,(Qt&6)===0&&Is()}}function cp(){qi=jo.current,Sn(jo)}function ro(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,LM(n)),Gn!==null)for(n=Gn.return;n!==null;){var i=n;switch(Gf(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ou();break;case 3:aa(),Sn(ki),Sn(vi),Qf();break;case 5:Jf(i);break;case 4:aa();break;case 13:Sn(Ln);break;case 19:Sn(Ln);break;case 10:qf(i.type._context);break;case 22:case 23:cp()}n=n.return}if(ii=t,Gn=t=As(t.current,null),ci=qi=e,Zn=0,Ul=null,op=Pu=co=0,Oi=xl=null,no!==null){for(e=0;e<no.length;e++)if(n=no[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}no=null}return t}function My(t,e){do{var n=Gn;try{if(Yf(),Xc.current=mu,pu){for(var i=In.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}pu=!1}if(lo=0,ni=$n=In=null,ml=!1,Il=0,sp.current=null,n===null||n.return===null){Zn=1,Ul=e,Gn=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=ci,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,f=h.tag;if((h.mode&1)===0&&(f===0||f===11||f===15)){var d=h.alternate;d?(h.updateQueue=d.updateQueue,h.memoizedState=d.memoizedState,h.lanes=d.lanes):(h.updateQueue=null,h.memoizedState=null)}var p=x0(o);if(p!==null){p.flags&=-257,y0(p,o,a,s,e),p.mode&1&&g0(s,c,e),e=p,l=c;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if((e&1)===0){g0(s,c,e),up();break e}l=Error(pe(426))}}else if(wn&&a.mode&1){var g=x0(o);if(g!==null){(g.flags&65536)===0&&(g.flags|=256),y0(g,o,a,s,e),Wf(la(l,a));break e}}s=l=la(l,a),Zn!==4&&(Zn=2),xl===null?xl=[s]:xl.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var u=ry(s,l,e);u0(s,u);break e;case 1:a=l;var x=s.type,m=s.stateNode;if((s.flags&128)===0&&(typeof x.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(bs===null||!bs.has(m)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=sy(s,a,e);u0(s,M);break e}}s=s.return}while(s!==null)}wy(n)}catch(R){e=R,Gn===n&&n!==null&&(Gn=n=n.return);continue}break}while(!0)}function Sy(){var t=gu.current;return gu.current=mu,t===null?mu:t}function up(){(Zn===0||Zn===3||Zn===2)&&(Zn=4),ii===null||(co&268435455)===0&&(Pu&268435455)===0||xs(ii,ci)}function vu(t,e){var n=Qt;Qt|=2;var i=Sy();(ii!==t||ci!==e)&&(Br=null,ro(t,e));do try{nS();break}catch(r){My(t,r)}while(!0);if(Yf(),Qt=n,gu.current=i,Gn!==null)throw Error(pe(261));return ii=null,ci=0,Zn}function nS(){for(;Gn!==null;)Ey(Gn)}function iS(){for(;Gn!==null&&!P1();)Ey(Gn)}function Ey(t){var e=Ty(t.alternate,t,qi);t.memoizedProps=t.pendingProps,e===null?wy(t):Gn=e,sp.current=null}function wy(t){var e=t;do{var n=e.alternate;if(t=e.return,(e.flags&32768)===0){if(n=ZM(n,e,qi),n!==null){Gn=n;return}}else{if(n=jM(n,e),n!==null){n.flags&=32767,Gn=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zn=6,Gn=null;return}}if(e=e.sibling,e!==null){Gn=e;return}Gn=e=t}while(e!==null);Zn===0&&(Zn=5)}function eo(t,e,n){var i=rn,r=ar.transition;try{ar.transition=null,rn=1,rS(t,e,n,i)}finally{ar.transition=r,rn=i}return null}function rS(t,e,n,i){do na();while(vs!==null);if((Qt&6)!==0)throw Error(pe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(pe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(B1(t,s),t===ii&&(Gn=ii=null,ci=0),(n.subtreeFlags&2064)===0&&(n.flags&2064)===0||Bc||(Bc=!0,Ay(eu,function(){return na(),null})),s=(n.flags&15990)!==0,(n.subtreeFlags&15990)!==0||s){s=ar.transition,ar.transition=null;var o=rn;rn=1;var a=Qt;Qt|=4,sp.current=null,QM(t,n),yy(n,t),TM(tf),nu=!!ef,tf=ef=null,t.current=n,KM(n,t,r),L1(),Qt=a,rn=o,ar.transition=s}else t.current=n;if(Bc&&(Bc=!1,vs=t,yu=r),s=t.pendingLanes,s===0&&(bs=null),N1(n.stateNode,i),Bi(t,kn()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(xu)throw xu=!1,t=Sf,Sf=null,t;return(yu&1)!==0&&t.tag!==0&&na(),s=t.pendingLanes,(s&1)!==0?t===Ef?yl++:(yl=0,Ef=t):yl=0,Is(),null}function na(){if(vs!==null){var t=rx(yu),e=ar.transition,n=rn;try{if(ar.transition=null,rn=16>t?16:t,vs===null)var i=!1;else{if(t=vs,vs=null,yu=0,(Qt&6)!==0)throw Error(pe(331));var r=Qt;for(Qt|=4,Ye=t.current;Ye!==null;){var s=Ye,o=s.child;if((Ye.flags&16)!==0){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(Ye=c;Ye!==null;){var h=Ye;switch(h.tag){case 0:case 11:case 15:gl(8,h,s)}var f=h.child;if(f!==null)f.return=h,Ye=f;else for(;Ye!==null;){h=Ye;var d=h.sibling,p=h.return;if(my(h),h===c){Ye=null;break}if(d!==null){d.return=p,Ye=d;break}Ye=p}}}var v=s.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}Ye=s}}if((s.subtreeFlags&2064)!==0&&o!==null)o.return=s,Ye=o;else e:for(;Ye!==null;){if(s=Ye,(s.flags&2048)!==0)switch(s.tag){case 0:case 11:case 15:gl(9,s,s.return)}var u=s.sibling;if(u!==null){u.return=s.return,Ye=u;break e}Ye=s.return}}var x=t.current;for(Ye=x;Ye!==null;){o=Ye;var m=o.child;if((o.subtreeFlags&2064)!==0&&m!==null)m.return=o,Ye=m;else e:for(o=x;Ye!==null;){if(a=Ye,(a.flags&2048)!==0)try{switch(a.tag){case 0:case 11:case 15:Ru(9,a)}}catch(R){Fn(a,a.return,R)}if(a===o){Ye=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Ye=M;break e}Ye=a.return}}if(Qt=r,Is(),Or&&typeof Or.onPostCommitFiberRoot=="function")try{Or.onPostCommitFiberRoot(Mu,t)}catch{}i=!0}return i}finally{rn=n,ar.transition=e}}return!1}function L0(t,e,n){e=la(n,e),e=ry(t,e,1),t=ws(t,e,1),e=Ti(),t!==null&&(Ol(t,1,e),Bi(t,e))}function Fn(t,e,n){if(t.tag===3)L0(t,t,n);else for(;e!==null;){if(e.tag===3){L0(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(bs===null||!bs.has(i))){t=la(n,t),t=sy(e,t,1),e=ws(e,t,1),t=Ti(),e!==null&&(Ol(e,1,t),Bi(e,t));break}}e=e.return}}function sS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Ti(),t.pingedLanes|=t.suspendedLanes&n,ii===t&&(ci&n)===n&&(Zn===4||Zn===3&&(ci&130023424)===ci&&500>kn()-ap?ro(t,0):op|=n),Bi(t,e)}function by(t,e){e===0&&((t.mode&1)===0?e=1:(e=Tc,Tc<<=1,(Tc&130023424)===0&&(Tc=4194304)));var n=Ti();t=qr(t,e),t!==null&&(Ol(t,e,n),Bi(t,n))}function oS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),by(t,n)}function aS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(pe(314))}i!==null&&i.delete(e),by(t,n)}var Ty;Ty=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||ki.current)Fi=!0;else{if((t.lanes&n)===0&&(e.flags&128)===0)return Fi=!1,$M(t,e,n);Fi=(t.flags&131072)!==0}else Fi=!1,wn&&(e.flags&1048576)!==0&&Px(e,cu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;qc(t,e),t=e.pendingProps;var r=ra(e,vi.current);ta(e,n),r=ep(null,e,i,t,r,n);var s=tp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,zi(i)?(s=!0,au(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Zf(e),r.updater=Cu,e.stateNode=r,r._reactInternals=e,hf(e,i,t,n),e=pf(null,e,i,!0,s,n)):(e.tag=0,wn&&s&&Vf(e),bi(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(qc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=cS(i),t=gr(i,t),r){case 0:e=ff(null,e,i,t,n);break e;case 1:e=M0(null,e,i,t,n);break e;case 11:e=v0(null,e,i,t,n);break e;case 14:e=_0(null,e,i,gr(i.type,t),n);break e}throw Error(pe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gr(i,r),ff(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gr(i,r),M0(t,e,i,r,n);case 3:e:{if(cy(e),t===null)throw Error(pe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Ox(t,e),du(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=la(Error(pe(423)),e),e=S0(t,e,i,n,r);break e}else if(i!==r){r=la(Error(pe(424)),e),e=S0(t,e,i,n,r);break e}else for($i=Es(e.stateNode.containerInfo.firstChild),Zi=e,wn=!0,yr=null,n=Nx(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(sa(),i===r){e=$r(t,e,n);break e}bi(t,e,i,n)}e=e.child}return e;case 5:return Fx(e),t===null&&lf(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,nf(i,r)?o=null:s!==null&&nf(i,s)&&(e.flags|=32),ly(t,e),bi(t,e,o,n),e.child;case 6:return t===null&&lf(e),null;case 13:return uy(t,e,n);case 4:return jf(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=oa(e,null,i,n):bi(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gr(i,r),v0(t,e,i,r,n);case 7:return bi(t,e,e.pendingProps,n),e.child;case 8:return bi(t,e,e.pendingProps.children,n),e.child;case 12:return bi(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,xn(uu,i._currentValue),i._currentValue=o,s!==null)if(Mr(s.value,o)){if(s.children===r.children&&!ki.current){e=$r(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Wr(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),cf(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(pe(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),cf(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}bi(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ta(e,n),r=lr(r),i=i(r),e.flags|=1,bi(t,e,i,n),e.child;case 14:return i=e.type,r=gr(i,e.pendingProps),r=gr(i.type,r),_0(t,e,i,r,n);case 15:return oy(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gr(i,r),qc(t,e),e.tag=1,zi(i)?(t=!0,au(e)):t=!1,ta(e,n),iy(e,i,r),hf(e,i,r,n),pf(null,e,i,!0,t,n);case 19:return hy(t,e,n);case 22:return ay(t,e,n)}throw Error(pe(156,e.tag))};function Ay(t,e){return ex(t,e)}function lS(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function or(t,e,n,i){return new lS(t,e,n,i)}function hp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function cS(t){if(typeof t=="function")return hp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Pf)return 11;if(t===Lf)return 14}return 2}function As(t,e){var n=t.alternate;return n===null?(n=or(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function jc(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")hp(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Bo:return so(n.children,r,s,e);case Rf:o=8,r|=8;break;case Nd:return t=or(12,n,e,r|2),t.elementType=Nd,t.lanes=s,t;case Ud:return t=or(13,n,e,r),t.elementType=Ud,t.lanes=s,t;case Od:return t=or(19,n,e,r),t.elementType=Od,t.lanes=s,t;case F0:return Lu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case U0:o=10;break e;case O0:o=9;break e;case Pf:o=11;break e;case Lf:o=14;break e;case ps:o=16,i=null;break e}throw Error(pe(130,t==null?t:typeof t,""))}return e=or(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function so(t,e,n,i){return t=or(7,t,i,e),t.lanes=n,t}function Lu(t,e,n,i){return t=or(22,t,i,e),t.elementType=F0,t.lanes=n,t.stateNode={isHidden:!1},t}function Ld(t,e,n){return t=or(6,t,null,e),t.lanes=n,t}function Id(t,e,n){return e=or(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function uS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=md(0),this.expirationTimes=md(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=md(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function dp(t,e,n,i,r,s,o,a,l){return t=new uS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=or(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zf(s),t}function hS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zo,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Cy(t){if(!t)return Rs;t=t._reactInternals;e:{if(fo(t)!==t||t.tag!==1)throw Error(pe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(zi(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(pe(171))}if(t.tag===1){var n=t.type;if(zi(n))return Cx(t,n,e)}return e}function Ry(t,e,n,i,r,s,o,a,l){return t=dp(n,i,!0,t,r,s,o,a,l),t.context=Cy(null),n=t.current,i=Ti(),r=Ts(n),s=Wr(i,r),s.callback=e??null,ws(n,s,r),t.current.lanes=r,Ol(t,r,i),Bi(t,i),t}function Iu(t,e,n,i){var r=e.current,s=Ti(),o=Ts(r);return n=Cy(n),e.context===null?e.context=n:e.pendingContext=n,e=Wr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=ws(r,e,o),t!==null&&(_r(t,r,o,s),Wc(t,r,o)),o}function _u(t){return t=t.current,t.child?(t.child.tag===5,t.child.stateNode):null}function I0(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function fp(t,e){I0(t,e),(t=t.alternate)&&I0(t,e)}function dS(){return null}var Py=typeof reportError=="function"?reportError:function(t){console.error(t)};function pp(t){this._internalRoot=t}Du.prototype.render=pp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(pe(409));Iu(t,e,null,null)};Du.prototype.unmount=pp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;uo(function(){Iu(null,t,null,null)}),e[Yr]=null}};function Du(t){this._internalRoot=t}Du.prototype.unstable_scheduleHydration=function(t){if(t){var e=ax();t={blockedOn:null,target:t,priority:e};for(var n=0;n<gs.length&&e!==0&&e<gs[n].priority;n++);gs.splice(n,0,t),n===0&&cx(t)}};function mp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Nu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function D0(){}function fS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=_u(o);s.call(c)}}var o=Ry(e,i,t,0,null,!1,!1,"",D0);return t._reactRootContainer=o,t[Yr]=o.current,Al(t.nodeType===8?t.parentNode:t),uo(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var c=_u(l);a.call(c)}}var l=dp(t,0,!1,null,null,!1,!1,"",D0);return t._reactRootContainer=l,t[Yr]=l.current,Al(t.nodeType===8?t.parentNode:t),uo(function(){Iu(e,l,n,i)}),l}function Uu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=_u(o);a.call(l)}}Iu(e,o,t,r)}else o=fS(n,e,t,r,i);return _u(o)}sx=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ll(e.pendingLanes);n!==0&&(Nf(e,n|1),Bi(e,kn()),(Qt&6)===0&&(ca=kn()+500,Is()))}break;case 13:uo(function(){var i=qr(t,1);if(i!==null){var r=Ti();_r(i,t,1,r)}}),fp(t,1)}};Uf=function(t){if(t.tag===13){var e=qr(t,134217728);if(e!==null){var n=Ti();_r(e,t,134217728,n)}fp(t,134217728)}};ox=function(t){if(t.tag===13){var e=Ts(t),n=qr(t,e);if(n!==null){var i=Ti();_r(n,t,e,i)}fp(t,e)}};ax=function(){return rn};lx=function(t,e){var n=rn;try{return rn=t,e()}finally{rn=n}};Yd=function(t,e,n){switch(e){case"input":if(zd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=bu(i);if(!r)throw Error(pe(90));z0(i),zd(i,r)}}}break;case"textarea":H0(t,n);break;case"select":e=n.value,e!=null&&Jo(t,!!n.multiple,e,!1)}};$0=lp;Z0=uo;var pS={usingClientEntryPoint:!1,Events:[kl,Wo,bu,Y0,q0,lp]},rl={findFiberByHostInstance:to,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},mS={bundleType:rl.bundleType,version:rl.version,rendererPackageName:rl.rendererPackageName,rendererConfig:rl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Zr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Q0(t),t===null?null:t.stateNode},findFiberByHostInstance:rl.findFiberByHostInstance||dS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(sl=__REACT_DEVTOOLS_GLOBAL_HOOK__,!sl.isDisabled&&sl.supportsFiber))try{Mu=sl.inject(mS),Or=sl}catch{}var sl;Qi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=pS;Qi.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!mp(e))throw Error(pe(200));return hS(t,e,null,n)};Qi.createRoot=function(t,e){if(!mp(t))throw Error(pe(299));var n=!1,i="",r=Py;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=dp(t,1,!1,null,null,n,!1,i,r),t[Yr]=e.current,Al(t.nodeType===8?t.parentNode:t),new pp(e)};Qi.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(pe(188)):(t=Object.keys(t).join(","),Error(pe(268,t)));return t=Q0(e),t=t===null?null:t.stateNode,t};Qi.flushSync=function(t){return uo(t)};Qi.hydrate=function(t,e,n){if(!Nu(e))throw Error(pe(200));return Uu(null,t,e,!0,n)};Qi.hydrateRoot=function(t,e,n){if(!mp(t))throw Error(pe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=Py;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Ry(e,null,t,1,n??null,r,!1,s,o),t[Yr]=e.current,Al(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Du(e)};Qi.render=function(t,e,n){if(!Nu(e))throw Error(pe(200));return Uu(null,t,e,!1,n)};Qi.unmountComponentAtNode=function(t){if(!Nu(t))throw Error(pe(40));return t._reactRootContainer?(uo(function(){Uu(null,null,t,!1,function(){t._reactRootContainer=null,t[Yr]=null})}),!0):!1};Qi.unstable_batchedUpdates=lp;Qi.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Nu(n))throw Error(pe(200));if(t==null||t._reactInternals===void 0)throw Error(pe(38));return Uu(t,e,n,!1,i)};Qi.version="18.3.1-next-f1338f8080-20240426"});var Ny=Js((Y2,Dy)=>{"use strict";function Iy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Iy)}catch(t){console.error(t)}}Iy(),Dy.exports=Ly()});var Oy=Js(gp=>{"use strict";var Uy=Ny();gp.createRoot=Uy.createRoot,gp.hydrateRoot=Uy.hydrateRoot;var q2});var X_=jh(gc()),Y_=jh(Oy());var D=jh(gc());var gS=0,Fy=1,xS=2;var g_=1,yS=2,ts=3,Gs=0,Vi=1,jn=2;var Bs=0,Pa=1,ky=2,zy=3,By=4,vS=5,vo=100,_S=101,MS=102,Hy=103,Vy=104,SS=200,ES=201,wS=202,bS=203,Kp=204,em=205,TS=206,AS=207,CS=208,RS=209,PS=210,LS=211,IS=212,DS=213,NS=214,US=0,OS=1,FS=2,fh=3,kS=4,zS=5,BS=6,HS=7,Xm=0,VS=1,GS=2,Hs=0,WS=1,XS=2,YS=3,qS=4,$S=5,ZS=6;var x_=300,Da=301,Na=302,tm=303,nm=304,Vh=306,im=1e3,br=1001,rm=1002,Ri=1003,Gy=1004;var xp=1005;var hr=1006,jS=1007;var Zl=1008;var Vs=1009,JS=1010,QS=1011,Ym=1012,y_=1013,ks=1014,zs=1015,jl=1016,v_=1017,__=1018,So=1020,KS=1021,Tr=1023,eE=1024,tE=1025,Eo=1026,Ua=1027,nE=1028,M_=1029,iE=1030,S_=1031,E_=1033,yp=33776,vp=33777,_p=33778,Mp=33779,Wy=35840,Xy=35841,Yy=35842,qy=35843,w_=36196,$y=37492,Zy=37496,jy=37808,Jy=37809,Qy=37810,Ky=37811,ev=37812,tv=37813,nv=37814,iv=37815,rv=37816,sv=37817,ov=37818,av=37819,lv=37820,cv=37821,Sp=36492,uv=36494,hv=36495,rE=36283,dv=36284,fv=36285,pv=36286;var ph=2300,mh=2301,Ep=2302,mv=2400,gv=2401,xv=2402;var b_=3e3,wo=3001,sE=3200,oE=3201,T_=0,aE=1,dr="",hi="srgb",rs="srgb-linear",qm="display-p3",Gh="display-p3-linear",gh="linear",En="srgb",xh="rec709",yh="p3";var da=7680;var yv=519,lE=512,cE=513,uE=514,A_=515,hE=516,dE=517,fE=518,pE=519,vv=35044;var _v="300 es",sm=1035,ns=2e3,vh=2001,Ws=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},_i=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dh=Math.PI/180,om=180/Math.PI;function oc(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_i[t&255]+_i[t>>8&255]+_i[t>>16&255]+_i[t>>24&255]+"-"+_i[e&255]+_i[e>>8&255]+"-"+_i[e>>16&15|64]+_i[e>>24&255]+"-"+_i[n&63|128]+_i[n>>8&255]+"-"+_i[n>>16&255]+_i[n>>24&255]+_i[i&255]+_i[i>>8&255]+_i[i>>16&255]+_i[i>>24&255]).toLowerCase()}function Si(t,e,n){return Math.max(e,Math.min(n,t))}function mE(t,e){return(t%e+e)%e}function wp(t,e,n){return(1-n)*t+n*e}function Mv(t){return(t&t-1)===0&&t!==0}function am(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Bl(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Hi(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var lt=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Si(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class t{constructor(e,n,i,r,s,o,a,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c)}set(e,n,i,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],v=i[8],y=r[0],g=r[3],u=r[6],x=r[1],m=r[4],M=r[7],R=r[2],C=r[5],P=r[8];return s[0]=o*y+a*x+l*R,s[3]=o*g+a*m+l*C,s[6]=o*u+a*M+l*P,s[1]=c*y+h*x+f*R,s[4]=c*g+h*m+f*C,s[7]=c*u+h*M+f*P,s[2]=d*y+p*x+v*R,s[5]=d*g+p*m+v*C,s[8]=d*u+p*M+v*P,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*s,p=c*s-o*l,v=n*f+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=f*y,e[1]=(r*c-h*i)*y,e[2]=(a*i-r*o)*y,e[3]=d*y,e[4]=(h*n-r*l)*y,e[5]=(r*s-a*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(o*n-i*s)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(bp.makeScale(e,n)),this}rotate(e){return this.premultiply(bp.makeRotation(-e)),this}translate(e,n){return this.premultiply(bp.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bp=new Bt;function C_(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function _h(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function gE(){let t=_h("canvas");return t.style.display="block",t}var Sv={};function Xl(t){t in Sv||(Sv[t]=!0,console.warn(t))}var Ev=new Bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),wv=new Bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ou={[rs]:{transfer:gh,primaries:xh,toReference:t=>t,fromReference:t=>t},[hi]:{transfer:En,primaries:xh,toReference:t=>t.convertSRGBToLinear(),fromReference:t=>t.convertLinearToSRGB()},[Gh]:{transfer:gh,primaries:yh,toReference:t=>t.applyMatrix3(wv),fromReference:t=>t.applyMatrix3(Ev)},[qm]:{transfer:En,primaries:yh,toReference:t=>t.convertSRGBToLinear().applyMatrix3(wv),fromReference:t=>t.applyMatrix3(Ev).convertLinearToSRGB()}},xE=new Set([rs,Gh]),an={enabled:!0,_workingColorSpace:rs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(t){if(!xE.has(t))throw new Error(`Unsupported working color space, "${t}".`);this._workingColorSpace=t},convert:function(t,e,n){if(this.enabled===!1||e===n||!e||!n)return t;let i=Ou[e].toReference,r=Ou[n].fromReference;return r(i(t))},fromWorkingColorSpace:function(t,e){return this.convert(t,this._workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this._workingColorSpace)},getPrimaries:function(t){return Ou[t].primaries},getTransfer:function(t){return t===dr?gh:Ou[t].transfer}};function La(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Tp(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var fa,Mh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fa===void 0&&(fa=_h("canvas")),fa.width=e.width,fa.height=e.height;let i=fa.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=fa}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=_h("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=La(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(La(n[i]/255)*255):n[i]=La(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},yE=0,Sh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=oc(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ap(r[o].image)):s.push(Ap(r[o]))}else s=Ap(r);i.url=s}return n||(e.images[this.uuid]=i),i}};function Ap(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Mh.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vE=0,Ar=class t extends Ws{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=br,r=br,s=hr,o=Zl,a=Tr,l=Vs,c=t.DEFAULT_ANISOTROPY,h=dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vE++}),this.uuid=oc(),this.name="",this.source=new Sh(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Xl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===wo?hi:dr),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==x_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case im:e.x=e.x-Math.floor(e.x);break;case br:e.x=e.x<0?0:1;break;case rm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case im:e.y=e.y-Math.floor(e.y);break;case br:e.y=e.y<0?0:1;break;case rm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Xl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===hi?wo:b_}set encoding(e){Xl("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===wo?hi:dr}};Ar.DEFAULT_IMAGE=null;Ar.DEFAULT_MAPPING=x_;Ar.DEFAULT_ANISOTROPY=1;var si=class t{constructor(e=0,n=0,i=0,r=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],v=l[9],y=l[2],g=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let m=(c+1)/2,M=(p+1)/2,R=(u+1)/2,C=(h+d)/4,P=(f+y)/4,O=(v+g)/4;return m>M&&m>R?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=C/i,s=P/i):M>R?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=C/r,s=O/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=P/s,r=O/s),this.set(i,r,s,n),this}let x=Math.sqrt((g-v)*(g-v)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(f-y)/x,this.z=(d-h)/x,this.w=Math.acos((c+p+u-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lm=class extends Ws{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new si(0,0,e,n),this.scissorTest=!1,this.viewport=new si(0,0,e,n);let r={width:e,height:n,depth:1};i.encoding!==void 0&&(Xl("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),i.colorSpace=i.encoding===wo?hi:dr),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hr,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},i),this.texture=new Ar(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=i.generateMipmaps,this.texture.internalFormat=i.internalFormat,this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}setSize(e,n,i=1){(this.width!==e||this.height!==n||this.depth!==i)&&(this.width=e,this.height=n,this.depth=i,this.texture.image.width=e,this.texture.image.height=n,this.texture.image.depth=i,this.dispose()),this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Sh(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ss=class extends lm{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Eh=class extends Ar{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cm=class extends Ar{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=br,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3],d=s[o+0],p=s[o+1],v=s[o+2],y=s[o+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=v,e[n+3]=y;return}if(f!==y||l!==d||c!==p||h!==v){let g=1-a,u=l*d+c*p+h*v+f*y,x=u>=0?1:-1,m=1-u*u;if(m>Number.EPSILON){let R=Math.sqrt(m),C=Math.atan2(R,u*x);g=Math.sin(g*C)/R,a=Math.sin(a*C)/R}let M=a*x;if(l=l*g+d*M,c=c*g+p*M,h=h*g+v*M,f=f*g+y*M,g===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=R,c*=R,h*=R,f*=R}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[n]=a*v+h*f+l*p-c*d,e[n+1]=l*v+h*d+c*f-a*p,e[n+2]=c*v+h*p+a*d-l*f,e[n+3]=h*v-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),p=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"YXZ":this._x=d*h*f+c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"ZXY":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f-d*p*v;break;case"ZYX":this._x=d*h*f-c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f+d*p*v;break;case"YZX":this._x=d*h*f+c*p*v,this._y=c*p*f+d*h*v,this._z=c*h*v-d*p*f,this._w=c*h*f-d*p*v;break;case"XZY":this._x=d*h*f-c*p*v,this._y=c*p*f-d*h*v,this._z=c*h*v+d*p*f,this._w=c*h*f+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Si(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-n;return this._w=p*o+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*s+n*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=Math.random(),n=Math.sqrt(1-e),i=Math.sqrt(e),r=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(n*Math.cos(r),i*Math.sin(s),i*Math.cos(s),n*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(bv.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(bv.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cp.copy(this).projectOnVector(e),this.sub(Cp)}reflect(e){return this.sub(Cp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Si(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,n=Math.random()*Math.PI*2,i=Math.sqrt(1-e**2);return this.x=i*Math.cos(n),this.y=i*Math.sin(n),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cp=new w,bv=new Gi,bo=class{constructor(e=new w(1/0,1/0,1/0),n=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Sr.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Sr.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Sr.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sr):Sr.fromBufferAttribute(s,o),Sr.applyMatrix4(e.matrixWorld),this.expandByPoint(Sr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fu.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fu.copy(i.boundingBox)),Fu.applyMatrix4(e.matrixWorld),this.union(Fu)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Sr),Sr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Hl),ku.subVectors(this.max,Hl),pa.subVectors(e.a,Hl),ma.subVectors(e.b,Hl),ga.subVectors(e.c,Hl),Ds.subVectors(ma,pa),Ns.subVectors(ga,ma),po.subVectors(pa,ga);let n=[0,-Ds.z,Ds.y,0,-Ns.z,Ns.y,0,-po.z,po.y,Ds.z,0,-Ds.x,Ns.z,0,-Ns.x,po.z,0,-po.x,-Ds.y,Ds.x,0,-Ns.y,Ns.x,0,-po.y,po.x,0];return!Rp(n,pa,ma,ga,ku)||(n=[1,0,0,0,1,0,0,0,1],!Rp(n,pa,ma,ga,ku))?!1:(zu.crossVectors(Ds,Ns),n=[zu.x,zu.y,zu.z],Rp(n,pa,ma,ga,ku))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(jr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),jr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),jr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),jr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),jr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),jr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),jr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),jr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(jr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},jr=[new w,new w,new w,new w,new w,new w,new w,new w],Sr=new w,Fu=new bo,pa=new w,ma=new w,ga=new w,Ds=new w,Ns=new w,po=new w,Hl=new w,ku=new w,zu=new w,mo=new w;function Rp(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){mo.fromArray(t,s);let a=r.x*Math.abs(mo.x)+r.y*Math.abs(mo.y)+r.z*Math.abs(mo.z),l=e.dot(mo),c=n.dot(mo),h=i.dot(mo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _E=new bo,Vl=new w,Pp=new w,To=class{constructor(e=new w,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):_E.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vl.subVectors(e,this.center);let n=Vl.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Vl,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vl.copy(e.center).add(Pp)),this.expandByPoint(Vl.copy(e.center).sub(Pp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jr=new w,Lp=new w,Bu=new w,Us=new w,Ip=new w,Hu=new w,Dp=new w,Oa=class{constructor(e=new w,n=new w(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Jr)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=Jr.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Jr.copy(this.origin).addScaledVector(this.direction,n),Jr.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Lp.copy(e).add(n).multiplyScalar(.5),Bu.copy(n).sub(e).normalize(),Us.copy(this.origin).sub(Lp);let s=e.distanceTo(n)*.5,o=-this.direction.dot(Bu),a=Us.dot(this.direction),l=-Us.dot(Bu),c=Us.lengthSq(),h=Math.abs(1-o*o),f,d,p,v;if(h>0)if(f=o*l-a,d=o*a-l,v=s*h,f>=0)if(d>=-v)if(d<=v){let y=1/h;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Lp).addScaledVector(Bu,d),p}intersectSphere(e,n){Jr.subVectors(e.center,this.origin);let i=Jr.dot(this.direction),r=Jr.dot(Jr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Jr)!==null}intersectTriangle(e,n,i,r,s){Ip.subVectors(n,e),Hu.subVectors(i,e),Dp.crossVectors(Ip,Hu);let o=this.direction.dot(Dp),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Us.subVectors(this.origin,e);let l=a*this.direction.dot(Hu.crossVectors(Us,Hu));if(l<0)return null;let c=a*this.direction.dot(Ip.cross(Us));if(c<0||l+c>o)return null;let h=-a*Us.dot(Dp);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Un=class t{constructor(e,n,i,r,s,o,a,l,c,h,f,d,p,v,y,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,c,h,f,d,p,v,y,g)}set(e,n,i,r,s,o,a,l,c,h,f,d,p,v,y,g){let u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=s,u[5]=o,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=v,u[11]=y,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,r=1/xa.setFromMatrixColumn(e,0).length(),s=1/xa.setFromMatrixColumn(e,1).length(),o=1/xa.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*f,v=a*h,y=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=p+v*c,n[5]=d-y*c,n[9]=-a*l,n[2]=y-d*c,n[6]=v+p*c,n[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*f,v=c*h,y=c*f;n[0]=d+y*a,n[4]=v*a-p,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=p*a-v,n[6]=y+d*a,n[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*f,v=c*h,y=c*f;n[0]=d-y*a,n[4]=-o*f,n[8]=v+p*a,n[1]=p+v*a,n[5]=o*h,n[9]=y-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*f,v=a*h,y=a*f;n[0]=l*h,n[4]=v*c-p,n[8]=d*c+y,n[1]=l*f,n[5]=y*c+d,n[9]=p*c-v,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,v=a*l,y=a*c;n[0]=l*h,n[4]=y-d*f,n[8]=v*f+p,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=p*f+v,n[10]=d-y*f}else if(e.order==="XZY"){let d=o*l,p=o*c,v=a*l,y=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+y,n[5]=o*h,n[9]=p*f-v,n[2]=v*f-p,n[6]=a*h,n[10]=y*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ME,e,SE)}lookAt(e,n,i){let r=this.elements;return Ki.subVectors(e,n),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),Os.crossVectors(i,Ki),Os.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),Os.crossVectors(i,Ki)),Os.normalize(),Vu.crossVectors(Ki,Os),r[0]=Os.x,r[4]=Vu.x,r[8]=Ki.x,r[1]=Os.y,r[5]=Vu.y,r[9]=Ki.y,r[2]=Os.z,r[6]=Vu.z,r[10]=Ki.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],v=i[2],y=i[6],g=i[10],u=i[14],x=i[3],m=i[7],M=i[11],R=i[15],C=r[0],P=r[4],O=r[8],E=r[12],T=r[1],H=r[5],J=r[9],_e=r[13],U=r[2],G=r[6],j=r[10],ne=r[14],Z=r[3],Q=r[7],ue=r[11],xe=r[15];return s[0]=o*C+a*T+l*U+c*Z,s[4]=o*P+a*H+l*G+c*Q,s[8]=o*O+a*J+l*j+c*ue,s[12]=o*E+a*_e+l*ne+c*xe,s[1]=h*C+f*T+d*U+p*Z,s[5]=h*P+f*H+d*G+p*Q,s[9]=h*O+f*J+d*j+p*ue,s[13]=h*E+f*_e+d*ne+p*xe,s[2]=v*C+y*T+g*U+u*Z,s[6]=v*P+y*H+g*G+u*Q,s[10]=v*O+y*J+g*j+u*ue,s[14]=v*E+y*_e+g*ne+u*xe,s[3]=x*C+m*T+M*U+R*Z,s[7]=x*P+m*H+M*G+R*Q,s[11]=x*O+m*J+M*j+R*ue,s[15]=x*E+m*_e+M*ne+R*xe,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],v=e[3],y=e[7],g=e[11],u=e[15];return v*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*p-i*l*p)+y*(+n*l*p-n*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+g*(+n*c*f-n*a*p-s*o*f+i*o*p+s*a*h-i*c*h)+u*(-r*a*h-n*l*f+n*a*d+r*o*f-i*o*d+i*l*h)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],v=e[12],y=e[13],g=e[14],u=e[15],x=f*g*c-y*d*c+y*l*p-a*g*p-f*l*u+a*d*u,m=v*d*c-h*g*c-v*l*p+o*g*p+h*l*u-o*d*u,M=h*y*c-v*f*c+v*a*p-o*y*p-h*a*u+o*f*u,R=v*f*l-h*y*l-v*a*d+o*y*d+h*a*g-o*f*g,C=n*x+i*m+r*M+s*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/C;return e[0]=x*P,e[1]=(y*d*s-f*g*s-y*r*p+i*g*p+f*r*u-i*d*u)*P,e[2]=(a*g*s-y*l*s+y*r*c-i*g*c-a*r*u+i*l*u)*P,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*p-i*l*p)*P,e[4]=m*P,e[5]=(h*g*s-v*d*s+v*r*p-n*g*p-h*r*u+n*d*u)*P,e[6]=(v*l*s-o*g*s-v*r*c+n*g*c+o*r*u-n*l*u)*P,e[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*p+n*l*p)*P,e[8]=M*P,e[9]=(v*f*s-h*y*s-v*i*p+n*y*p+h*i*u-n*f*u)*P,e[10]=(o*y*s-v*a*s+v*i*c-n*y*c-o*i*u+n*a*u)*P,e[11]=(h*a*s-o*f*s-h*i*c+n*f*c+o*i*p-n*a*p)*P,e[12]=R*P,e[13]=(h*y*r-v*f*r+v*i*d-n*y*d-h*i*g+n*f*g)*P,e[14]=(v*a*r-o*y*r-v*i*l+n*y*l+o*i*g-n*a*g)*P,e[15]=(o*f*r-h*a*r+h*i*l-n*f*l-o*i*d+n*a*d)*P,this}scale(e){let n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){let r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,f=a+a,d=s*c,p=s*h,v=s*f,y=o*h,g=o*f,u=a*f,x=l*c,m=l*h,M=l*f,R=i.x,C=i.y,P=i.z;return r[0]=(1-(y+u))*R,r[1]=(p+M)*R,r[2]=(v-m)*R,r[3]=0,r[4]=(p-M)*C,r[5]=(1-(d+u))*C,r[6]=(g+x)*C,r[7]=0,r[8]=(v+m)*P,r[9]=(g-x)*P,r[10]=(1-(d+y))*P,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){let r=this.elements,s=xa.set(r[0],r[1],r[2]).length(),o=xa.set(r[4],r[5],r[6]).length(),a=xa.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Er.copy(this);let c=1/s,h=1/o,f=1/a;return Er.elements[0]*=c,Er.elements[1]*=c,Er.elements[2]*=c,Er.elements[4]*=h,Er.elements[5]*=h,Er.elements[6]*=h,Er.elements[8]*=f,Er.elements[9]*=f,Er.elements[10]*=f,n.setFromRotationMatrix(Er),i.x=s,i.y=o,i.z=a,this}makePerspective(e,n,i,r,s,o,a=ns){let l=this.elements,c=2*s/(n-e),h=2*s/(i-r),f=(n+e)/(n-e),d=(i+r)/(i-r),p,v;if(a===ns)p=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===vh)p=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=ns){let l=this.elements,c=1/(n-e),h=1/(i-r),f=1/(o-s),d=(n+e)*c,p=(i+r)*h,v,y;if(a===ns)v=(o+s)*f,y=-2*f;else if(a===vh)v=s*f,y=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},xa=new w,Er=new Un,ME=new w(0,0,0),SE=new w(1,1,1),Os=new w,Vu=new w,Ki=new w,Tv=new Un,Av=new Gi,wh=class t{constructor(e=0,n=0,i=0,r=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(Si(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Si(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Si(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Si(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Si(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Si(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Tv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tv,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Av.setFromEuler(this),this.setFromQuaternion(Av,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wh.DEFAULT_ORDER="XYZ";var Jl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},EE=0,Cv=new w,ya=new Gi,Qr=new Un,Gu=new w,Gl=new w,wE=new w,bE=new Gi,Rv=new w(1,0,0),Pv=new w(0,1,0),Lv=new w(0,0,1),TE={type:"added"},AE={type:"removed"},Ei=class t extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:EE++}),this.uuid=oc(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new w,n=new wh,i=new Gi,r=new w(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Un},normalMatrix:{value:new Bt}}),this.matrix=new Un,this.matrixWorld=new Un,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return ya.setFromAxisAngle(e,n),this.quaternion.multiply(ya),this}rotateOnWorldAxis(e,n){return ya.setFromAxisAngle(e,n),this.quaternion.premultiply(ya),this}rotateX(e){return this.rotateOnAxis(Rv,e)}rotateY(e){return this.rotateOnAxis(Pv,e)}rotateZ(e){return this.rotateOnAxis(Lv,e)}translateOnAxis(e,n){return Cv.copy(e).applyQuaternion(this.quaternion),this.position.add(Cv.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Rv,e)}translateY(e){return this.translateOnAxis(Pv,e)}translateZ(e){return this.translateOnAxis(Lv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qr.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Gu.copy(e):Gu.set(e,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qr.lookAt(Gl,Gu,this.up):Qr.lookAt(Gu,Gl,this.up),this.quaternion.setFromRotationMatrix(Qr),r&&(Qr.extractRotation(r.matrixWorld),ya.setFromRotationMatrix(Qr),this.quaternion.premultiply(ya.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(TE)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(AE)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qr),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,e,wE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gl,bE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++){let s=n[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),n===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++){let a=r[s];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};Ei.DEFAULT_UP=new w(0,1,0);Ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wr=new w,Kr=new w,Np=new w,es=new w,va=new w,_a=new w,Iv=new w,Up=new w,Op=new w,Fp=new w,Wu=!1,Mo=class t{constructor(e=new w,n=new w,i=new w){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),wr.subVectors(e,n),r.cross(wr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){wr.subVectors(r,n),Kr.subVectors(i,n),Np.subVectors(e,n);let o=wr.dot(wr),a=wr.dot(Kr),l=wr.dot(Np),c=Kr.dot(Kr),h=Kr.dot(Np),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*h)*d,v=(o*h-a*l)*d;return s.set(1-p-v,v,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getUV(e,n,i,r,s,o,a,l){return Wu===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wu=!0),this.getInterpolation(e,n,i,r,s,o,a,l)}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static isFrontFacing(e,n,i,r){return wr.subVectors(i,n),Kr.subVectors(e,n),wr.cross(Kr).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wr.subVectors(this.c,this.b),Kr.subVectors(this.a,this.b),wr.cross(Kr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getUV(e,n,i,r,s){return Wu===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Wu=!0),t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}getInterpolation(e,n,i,r,s){return t.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,r=this.b,s=this.c,o,a;va.subVectors(r,i),_a.subVectors(s,i),Up.subVectors(e,i);let l=va.dot(Up),c=_a.dot(Up);if(l<=0&&c<=0)return n.copy(i);Op.subVectors(e,r);let h=va.dot(Op),f=_a.dot(Op);if(h>=0&&f<=h)return n.copy(r);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(va,o);Fp.subVectors(e,s);let p=va.dot(Fp),v=_a.dot(Fp);if(v>=0&&p<=v)return n.copy(s);let y=p*c-l*v;if(y<=0&&c>=0&&v<=0)return a=c/(c-v),n.copy(i).addScaledVector(_a,a);let g=h*v-p*f;if(g<=0&&f-h>=0&&p-v>=0)return Iv.subVectors(s,r),a=(f-h)/(f-h+(p-v)),n.copy(r).addScaledVector(Iv,a);let u=1/(g+y+d);return o=y*u,a=d*u,n.copy(i).addScaledVector(va,o).addScaledVector(_a,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},R_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},Xu={h:0,s:0,l:0};function kp(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var Dt=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,an.toWorkingColorSpace(this,n),this}setRGB(e,n,i,r=an.workingColorSpace){return this.r=e,this.g=n,this.b=i,an.toWorkingColorSpace(this,r),this}setHSL(e,n,i,r=an.workingColorSpace){if(e=mE(e,1),n=Si(n,0,1),i=Si(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=kp(o,s,e+1/3),this.g=kp(o,s,e),this.b=kp(o,s,e-1/3)}return an.toWorkingColorSpace(this,r),this}setStyle(e,n=hi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=hi){let i=R_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}copyLinearToSRGB(e){return this.r=Tp(e.r),this.g=Tp(e.g),this.b=Tp(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return an.fromWorkingColorSpace(Mi.copy(this),e),Math.round(Si(Mi.r*255,0,255))*65536+Math.round(Si(Mi.g*255,0,255))*256+Math.round(Si(Mi.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=an.workingColorSpace){an.fromWorkingColorSpace(Mi.copy(this),n);let i=Mi.r,r=Mi.g,s=Mi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=an.workingColorSpace){return an.fromWorkingColorSpace(Mi.copy(this),n),e.r=Mi.r,e.g=Mi.g,e.b=Mi.b,e}getStyle(e=hi){an.fromWorkingColorSpace(Mi.copy(this),e);let n=Mi.r,i=Mi.g,r=Mi.b;return e!==hi?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+n,Fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Fs),e.getHSL(Xu);let i=wp(Fs.h,Xu.h,n),r=wp(Fs.s,Xu.s,n),s=wp(Fs.l,Xu.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mi=new Dt;Dt.NAMES=R_;var CE=0,os=class extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CE++}),this.uuid=oc(),this.name="",this.type="Material",this.blending=Pa,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kp,this.blendDst=em,this.blendEquation=vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=fh,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=da,this.stencilZFail=da,this.stencilZPass=da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pa&&(i.blending=this.blending),this.side!==Gs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Kp&&(i.blendSrc=this.blendSrc),this.blendDst!==em&&(i.blendDst=this.blendDst),this.blendEquation!==vo&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fh&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yv&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==da&&(i.stencilFail=this.stencilFail),this.stencilZFail!==da&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==da&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(n){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Pi=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Xm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wn=new w,Yu=new lt,di=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=vv,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=zs,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Yu.fromBufferAttribute(this,n),Yu.applyMatrix3(e),this.setXY(n,Yu.x,Yu.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyMatrix3(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyMatrix4(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.applyNormalMatrix(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Wn.fromBufferAttribute(this,n),Wn.transformDirection(e),this.setXYZ(n,Wn.x,Wn.y,Wn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Bl(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Hi(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Bl(n,this.array)),n}setX(e,n){return this.normalized&&(n=Hi(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Bl(n,this.array)),n}setY(e,n){return this.normalized&&(n=Hi(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Bl(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Hi(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Bl(n,this.array)),n}setW(e,n){return this.normalized&&(n=Hi(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Hi(n,this.array),i=Hi(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=Hi(n,this.array),i=Hi(i,this.array),r=Hi(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=Hi(n,this.array),i=Hi(i,this.array),r=Hi(r,this.array),s=Hi(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==vv&&(e.usage=this.usage),e}};var bh=class extends di{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Th=class extends di{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var $t=class extends di{constructor(e,n,i){super(new Float32Array(e),n,i)}};var RE=0,ur=new Un,zp=new Ei,Ma=new w,er=new bo,Wl=new bo,ri=new w,hn=class t extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:RE++}),this.uuid=oc(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C_(e)?Th:bh)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Bt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ur.makeRotationFromQuaternion(e),this.applyMatrix4(ur),this}rotateX(e){return ur.makeRotationX(e),this.applyMatrix4(ur),this}rotateY(e){return ur.makeRotationY(e),this.applyMatrix4(ur),this}rotateZ(e){return ur.makeRotationZ(e),this.applyMatrix4(ur),this}translate(e,n,i){return ur.makeTranslation(e,n,i),this.applyMatrix4(ur),this}scale(e,n,i){return ur.makeScale(e,n,i),this.applyMatrix4(ur),this}lookAt(e){return zp.lookAt(e),zp.updateMatrix(),this.applyMatrix4(zp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ma).negate(),this.translate(Ma.x,Ma.y,Ma.z),this}setFromPoints(e){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new $t(n,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bo);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){let s=n[i];er.setFromBufferAttribute(s),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,er.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,er.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(er.min),this.boundingBox.expandByPoint(er.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new To);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new w,1/0);return}if(e){let i=this.boundingSphere.center;if(er.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){let a=n[s];Wl.setFromBufferAttribute(a),this.morphTargetsRelative?(ri.addVectors(er.min,Wl.min),er.expandByPoint(ri),ri.addVectors(er.max,Wl.max),er.expandByPoint(ri)):(er.expandByPoint(Wl.min),er.expandByPoint(Wl.max))}er.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ri.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ri));if(n)for(let s=0,o=n.length;s<o;s++){let a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ri.fromBufferAttribute(a,c),l&&(Ma.fromBufferAttribute(e,c),ri.add(Ma)),r=Math.max(r,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.array,r=n.position.array,s=n.normal.array,o=n.uv.array,a=r.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],h=[];for(let T=0;T<a;T++)c[T]=new w,h[T]=new w;let f=new w,d=new w,p=new w,v=new lt,y=new lt,g=new lt,u=new w,x=new w;function m(T,H,J){f.fromArray(r,T*3),d.fromArray(r,H*3),p.fromArray(r,J*3),v.fromArray(o,T*2),y.fromArray(o,H*2),g.fromArray(o,J*2),d.sub(f),p.sub(f),y.sub(v),g.sub(v);let _e=1/(y.x*g.y-g.x*y.y);isFinite(_e)&&(u.copy(d).multiplyScalar(g.y).addScaledVector(p,-y.y).multiplyScalar(_e),x.copy(p).multiplyScalar(y.x).addScaledVector(d,-g.x).multiplyScalar(_e),c[T].add(u),c[H].add(u),c[J].add(u),h[T].add(x),h[H].add(x),h[J].add(x))}let M=this.groups;M.length===0&&(M=[{start:0,count:i.length}]);for(let T=0,H=M.length;T<H;++T){let J=M[T],_e=J.start,U=J.count;for(let G=_e,j=_e+U;G<j;G+=3)m(i[G+0],i[G+1],i[G+2])}let R=new w,C=new w,P=new w,O=new w;function E(T){P.fromArray(s,T*3),O.copy(P);let H=c[T];R.copy(H),R.sub(P.multiplyScalar(P.dot(H))).normalize(),C.crossVectors(O,H);let _e=C.dot(h[T])<0?-1:1;l[T*4]=R.x,l[T*4+1]=R.y,l[T*4+2]=R.z,l[T*4+3]=_e}for(let T=0,H=M.length;T<H;++T){let J=M[T],_e=J.start,U=J.count;for(let G=_e,j=_e+U;G<j;G+=3)E(i[G+0]),E(i[G+1]),E(i[G+2])}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new di(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new w,s=new w,o=new w,a=new w,l=new w,c=new w,h=new w,f=new w;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(n,v),s.fromBufferAttribute(n,y),o.fromBufferAttribute(n,g),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ri.fromBufferAttribute(e,n),ri.normalize(),e.setXYZ(n,ri.x,ri.y,ri.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),p=0,v=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*h;for(let u=0;u<h;u++)d[v++]=c[p++]}return new di(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);n.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(n))}let s=e.morphAttributes;for(let c in s){let h=[],f=s[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dv=new Un,go=new Oa,qu=new To,Nv=new w,Sa=new w,Ea=new w,wa=new w,Bp=new w,$u=new w,Zu=new lt,ju=new lt,Ju=new lt,Uv=new w,Ov=new w,Fv=new w,Qu=new w,Ku=new w,Tn=class extends Ei{constructor(e=new hn,n=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){$u.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],f=s[l];h!==0&&(Bp.fromBufferAttribute(f,e),o?$u.addScaledVector(Bp,h):$u.addScaledVector(Bp.sub(n),h))}n.add($u)}return n}raycast(e,n){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qu.copy(i.boundingSphere),qu.applyMatrix4(s),go.copy(e.ray).recast(e.near),!(qu.containsPoint(go.origin)===!1&&(go.intersectSphere(qu,Nv)===null||go.origin.distanceToSquared(Nv)>(e.far-e.near)**2))&&(Dv.copy(s).invert(),go.copy(e.ray).applyMatrix4(Dv),!(i.boundingBox!==null&&go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,go)))}_computeIntersections(e,n,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){let g=d[v],u=o[g.materialIndex],x=Math.max(g.start,p.start),m=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,R=m;M<R;M+=3){let C=a.getX(M),P=a.getX(M+1),O=a.getX(M+2);r=eh(this,u,e,i,c,h,f,C,P,O),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let v=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=v,u=y;g<u;g+=3){let x=a.getX(g),m=a.getX(g+1),M=a.getX(g+2);r=eh(this,o,e,i,c,h,f,x,m,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,y=d.length;v<y;v++){let g=d[v],u=o[g.materialIndex],x=Math.max(g.start,p.start),m=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let M=x,R=m;M<R;M+=3){let C=M,P=M+1,O=M+2;r=eh(this,u,e,i,c,h,f,C,P,O),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,n.push(r))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=v,u=y;g<u;g+=3){let x=g,m=g+1,M=g+2;r=eh(this,o,e,i,c,h,f,x,m,M),r&&(r.faceIndex=Math.floor(g/3),n.push(r))}}}};function PE(t,e,n,i,r,s,o,a){let l;if(e.side===Vi?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Gs,a),l===null)return null;Ku.copy(a),Ku.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Ku);return c<n.near||c>n.far?null:{distance:c,point:Ku.clone(),object:t}}function eh(t,e,n,i,r,s,o,a,l,c){t.getVertexPosition(a,Sa),t.getVertexPosition(l,Ea),t.getVertexPosition(c,wa);let h=PE(t,e,n,i,Sa,Ea,wa,Qu);if(h){r&&(Zu.fromBufferAttribute(r,a),ju.fromBufferAttribute(r,l),Ju.fromBufferAttribute(r,c),h.uv=Mo.getInterpolation(Qu,Sa,Ea,wa,Zu,ju,Ju,new lt)),s&&(Zu.fromBufferAttribute(s,a),ju.fromBufferAttribute(s,l),Ju.fromBufferAttribute(s,c),h.uv1=Mo.getInterpolation(Qu,Sa,Ea,wa,Zu,ju,Ju,new lt),h.uv2=h.uv1),o&&(Uv.fromBufferAttribute(o,a),Ov.fromBufferAttribute(o,l),Fv.fromBufferAttribute(o,c),h.normal=Mo.getInterpolation(Qu,Sa,Ea,wa,Uv,Ov,Fv,new w),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new w,materialIndex:0};Mo.getNormal(Sa,Ea,wa,f.normal),h.face=f}return h}var Ql=class t extends hn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,p=0;v("z","y","x",-1,-1,i,n,e,o,s,0),v("z","y","x",1,-1,i,n,-e,o,s,1),v("x","z","y",1,1,e,i,n,r,o,2),v("x","z","y",1,-1,e,i,-n,r,o,3),v("x","y","z",1,-1,e,n,i,r,s,4),v("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(f,2));function v(y,g,u,x,m,M,R,C,P,O,E){let T=M/P,H=R/O,J=M/2,_e=R/2,U=C/2,G=P+1,j=O+1,ne=0,Z=0,Q=new w;for(let ue=0;ue<j;ue++){let xe=ue*H-_e;for(let me=0;me<G;me++){let q=me*T-J;Q[y]=q*x,Q[g]=xe*m,Q[u]=U,c.push(Q.x,Q.y,Q.z),Q[y]=0,Q[g]=0,Q[u]=C>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(me/P),f.push(1-ue/O),ne+=1}}for(let ue=0;ue<O;ue++)for(let xe=0;xe<P;xe++){let me=d+xe+G*ue,q=d+xe+G*(ue+1),K=d+(xe+1)+G*(ue+1),ze=d+(xe+1)+G*ue;l.push(me,q,ze),l.push(q,K,ze),Z+=6}a.addGroup(p,Z,E),p+=Z,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Fa(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Ci(t){let e={};for(let n=0;n<t.length;n++){let i=Fa(t[n]);for(let r in i)e[r]=i[r]}return e}function LE(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function P_(t){return t.getRenderTarget()===null?t.outputColorSpace:an.workingColorSpace}var IE={clone:Fa,merge:Ci},DE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,as=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=DE,this.fragmentShader=NE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fa(e.uniforms),this.uniformsGroups=LE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ah=class extends Ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Un,this.projectionMatrix=new Un,this.projectionMatrixInverse=new Un,this.coordinateSystem=ns}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},tr=class extends Ah{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=om*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return om*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(dh*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},ba=-90,Ta=1,um=class extends Ei{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tr(ba,Ta,e,n);r.layers=this.layers,this.add(r);let s=new tr(ba,Ta,e,n);s.layers=this.layers,this.add(s);let o=new tr(ba,Ta,e,n);o.layers=this.layers,this.add(o);let a=new tr(ba,Ta,e,n);a.layers=this.layers,this.add(a);let l=new tr(ba,Ta,e,n);l.layers=this.layers,this.add(l);let c=new tr(ba,Ta,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(let c of n)this.remove(c);if(e===ns)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===vh)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,s),e.setRenderTarget(i,1,r),e.render(n,o),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ch=class extends Ar{constructor(e,n,i,r,s,o,a,l,c,h){e=e!==void 0?e:[],n=n!==void 0?n:Da,super(e,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hm=class extends ss{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];n.encoding!==void 0&&(Xl("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===wo?hi:dr),this.texture=new Ch(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:hr}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ql(5,5,5),s=new as({name:"CubemapFromEquirect",uniforms:Fa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Vi,blending:Bs});s.uniforms.tEquirect.value=n;let o=new Tn(r,s),a=n.minFilter;return n.minFilter===Zl&&(n.minFilter=hr),new um(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n,i,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}},Hp=new w,UE=new w,OE=new Bt,Nn=class{constructor(e=new w(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let r=Hp.subVectors(i,n).cross(UE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(Hp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||OE.getNormalMatrix(e),r=this.coplanarPoint(Hp).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xo=new To,th=new w,Kl=class{constructor(e=new Nn,n=new Nn,i=new Nn,r=new Nn,s=new Nn,o=new Nn){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=ns){let i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],p=r[8],v=r[9],y=r[10],g=r[11],u=r[12],x=r[13],m=r[14],M=r[15];if(i[0].setComponents(l-s,d-c,g-p,M-u).normalize(),i[1].setComponents(l+s,d+c,g+p,M+u).normalize(),i[2].setComponents(l+o,d+h,g+v,M+x).normalize(),i[3].setComponents(l-o,d-h,g-v,M-x).normalize(),i[4].setComponents(l-a,d-f,g-y,M-m).normalize(),n===ns)i[5].setComponents(l+a,d+f,g+y,M+m).normalize();else if(n===vh)i[5].setComponents(a,f,y,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xo)}intersectsSprite(e){return xo.center.set(0,0,0),xo.radius=.7071067811865476,xo.applyMatrix4(e.matrixWorld),this.intersectsSphere(xo)}intersectsSphere(e){let n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let r=n[i];if(th.x=r.normal.x>0?e.max.x:e.min.x,th.y=r.normal.y>0?e.max.y:e.min.y,th.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(th)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function L_(){let t=null,e=!1,n=null,i=null;function r(s,o){n(s,o),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function FE(t,e){let n=e.isWebGL2,i=new WeakMap;function r(c,h){let f=c.array,d=c.usage,p=f.byteLength,v=t.createBuffer();t.bindBuffer(h,v),t.bufferData(h,f,d),c.onUploadCallback();let y;if(f instanceof Float32Array)y=t.FLOAT;else if(f instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(n)y=t.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else y=t.UNSIGNED_SHORT;else if(f instanceof Int16Array)y=t.SHORT;else if(f instanceof Uint32Array)y=t.UNSIGNED_INT;else if(f instanceof Int32Array)y=t.INT;else if(f instanceof Int8Array)y=t.BYTE;else if(f instanceof Uint8Array)y=t.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)y=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:v,type:y,bytesPerElement:f.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,h,f){let d=h.array,p=h._updateRange,v=h.updateRanges;if(t.bindBuffer(f,c),p.count===-1&&v.length===0&&t.bufferSubData(f,0,d),v.length!==0){for(let y=0,g=v.length;y<g;y++){let u=v[y];n?t.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d,u.start,u.count):t.bufferSubData(f,u.start*d.BYTES_PER_ELEMENT,d.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}p.count!==-1&&(n?t.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):t.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(t.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let f=i.get(c);if(f===void 0)i.set(c,r(c,h));else if(f.version<c.version){if(f.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(f.buffer,c,h),f.version=c.version}}return{get:o,remove:a,update:l}}var dm=class t extends hn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};let s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=n/l,p=[],v=[],y=[],g=[];for(let u=0;u<h;u++){let x=u*d-o;for(let m=0;m<c;m++){let M=m*f-s;v.push(M,-x,0),y.push(0,0,1),g.push(m/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<a;x++){let m=x+c*u,M=x+c*(u+1),R=x+1+c*(u+1),C=x+1+c*u;p.push(m,M,C),p.push(M,R,C)}this.setIndex(p),this.setAttribute("position",new $t(v,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},kE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zE=`#ifdef USE_ALPHAHASH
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
#endif`,BE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,HE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VE=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,GE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WE=`#ifdef USE_AOMAP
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
#endif`,XE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YE=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,qE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,$E=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,JE=`#ifdef USE_IRIDESCENCE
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
#endif`,QE=`#ifdef USE_BUMPMAP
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
#endif`,KE=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,ew=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,ow=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,aw=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,lw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cw=`vec3 transformedNormal = objectNormal;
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
#endif`,uw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pw="gl_FragColor = linearToOutputTexel( gl_FragColor );",mw=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,gw=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,xw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yw=`#ifdef USE_ENVMAP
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
#endif`,vw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_w=`#ifdef USE_ENVMAP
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
#endif`,Mw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ew=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ww=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bw=`#ifdef USE_GRADIENTMAP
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
}`,Tw=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Aw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pw=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Lw=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Iw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ow=`PhysicalMaterial material;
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
#endif`,Fw=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,kw=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,zw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vw=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gw=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Ww=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Xw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$w=`#if defined( USE_POINTS_UV )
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
#endif`,Zw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jw=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Qw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Kw=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,eb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,tb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ob=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ub=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,db=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,fb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,_b=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Mb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wb=`#ifdef USE_SKINNING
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
#endif`,bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,Ab=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Pb=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lb=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ib=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ob=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kb=`uniform sampler2D t2D;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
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
}`,Wb=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
	#endif
}`,Xb=`#define DISTANCE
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
}`,Yb=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jb=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Jb=`#include <common>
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
}`,Qb=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Kb=`#define LAMBERT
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
}`,eT=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,tT=`#define MATCAP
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
}`,nT=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,iT=`#define NORMAL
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
}`,rT=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,sT=`#define PHONG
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
}`,oT=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,aT=`#define STANDARD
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
}`,lT=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cT=`#define TOON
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
}`,uT=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,hT=`uniform float size;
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
}`,dT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,pT=`uniform vec3 color;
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
}`,mT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,gT=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ut={alphahash_fragment:kE,alphahash_pars_fragment:zE,alphamap_fragment:BE,alphamap_pars_fragment:HE,alphatest_fragment:VE,alphatest_pars_fragment:GE,aomap_fragment:WE,aomap_pars_fragment:XE,batching_pars_vertex:YE,batching_vertex:qE,begin_vertex:$E,beginnormal_vertex:ZE,bsdfs:jE,iridescence_fragment:JE,bumpmap_pars_fragment:QE,clipping_planes_fragment:KE,clipping_planes_pars_fragment:ew,clipping_planes_pars_vertex:tw,clipping_planes_vertex:nw,color_fragment:iw,color_pars_fragment:rw,color_pars_vertex:sw,color_vertex:ow,common:aw,cube_uv_reflection_fragment:lw,defaultnormal_vertex:cw,displacementmap_pars_vertex:uw,displacementmap_vertex:hw,emissivemap_fragment:dw,emissivemap_pars_fragment:fw,colorspace_fragment:pw,colorspace_pars_fragment:mw,envmap_fragment:gw,envmap_common_pars_fragment:xw,envmap_pars_fragment:yw,envmap_pars_vertex:vw,envmap_physical_pars_fragment:Lw,envmap_vertex:_w,fog_vertex:Mw,fog_pars_vertex:Sw,fog_fragment:Ew,fog_pars_fragment:ww,gradientmap_pars_fragment:bw,lightmap_fragment:Tw,lightmap_pars_fragment:Aw,lights_lambert_fragment:Cw,lights_lambert_pars_fragment:Rw,lights_pars_begin:Pw,lights_toon_fragment:Iw,lights_toon_pars_fragment:Dw,lights_phong_fragment:Nw,lights_phong_pars_fragment:Uw,lights_physical_fragment:Ow,lights_physical_pars_fragment:Fw,lights_fragment_begin:kw,lights_fragment_maps:zw,lights_fragment_end:Bw,logdepthbuf_fragment:Hw,logdepthbuf_pars_fragment:Vw,logdepthbuf_pars_vertex:Gw,logdepthbuf_vertex:Ww,map_fragment:Xw,map_pars_fragment:Yw,map_particle_fragment:qw,map_particle_pars_fragment:$w,metalnessmap_fragment:Zw,metalnessmap_pars_fragment:jw,morphcolor_vertex:Jw,morphnormal_vertex:Qw,morphtarget_pars_vertex:Kw,morphtarget_vertex:eb,normal_fragment_begin:tb,normal_fragment_maps:nb,normal_pars_fragment:ib,normal_pars_vertex:rb,normal_vertex:sb,normalmap_pars_fragment:ob,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:lb,clearcoat_pars_fragment:cb,iridescence_pars_fragment:ub,opaque_fragment:hb,packing:db,premultiplied_alpha_fragment:fb,project_vertex:pb,dithering_fragment:mb,dithering_pars_fragment:gb,roughnessmap_fragment:xb,roughnessmap_pars_fragment:yb,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:_b,shadowmap_vertex:Mb,shadowmask_pars_fragment:Sb,skinbase_vertex:Eb,skinning_pars_vertex:wb,skinning_vertex:bb,skinnormal_vertex:Tb,specularmap_fragment:Ab,specularmap_pars_fragment:Cb,tonemapping_fragment:Rb,tonemapping_pars_fragment:Pb,transmission_fragment:Lb,transmission_pars_fragment:Ib,uv_pars_fragment:Db,uv_pars_vertex:Nb,uv_vertex:Ub,worldpos_vertex:Ob,background_vert:Fb,background_frag:kb,backgroundCube_vert:zb,backgroundCube_frag:Bb,cube_vert:Hb,cube_frag:Vb,depth_vert:Gb,depth_frag:Wb,distanceRGBA_vert:Xb,distanceRGBA_frag:Yb,equirect_vert:qb,equirect_frag:$b,linedashed_vert:Zb,linedashed_frag:jb,meshbasic_vert:Jb,meshbasic_frag:Qb,meshlambert_vert:Kb,meshlambert_frag:eT,meshmatcap_vert:tT,meshmatcap_frag:nT,meshnormal_vert:iT,meshnormal_frag:rT,meshphong_vert:sT,meshphong_frag:oT,meshphysical_vert:aT,meshphysical_frag:lT,meshtoon_vert:cT,meshtoon_frag:uT,points_vert:hT,points_frag:dT,shadow_vert:fT,shadow_frag:pT,sprite_vert:mT,sprite_frag:gT},Re={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},kr={basic:{uniforms:Ci([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ci([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ci([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ci([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ci([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ci([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ci([Re.points,Re.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ci([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ci([Re.common,Re.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ci([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ci([Re.sprite,Re.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distanceRGBA:{uniforms:Ci([Re.common,Re.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distanceRGBA_vert,fragmentShader:Ut.distanceRGBA_frag},shadow:{uniforms:Ci([Re.lights,Re.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};kr.physical={uniforms:Ci([kr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var nh={r:0,b:0,g:0};function xT(t,e,n,i,r,s,o){let a=new Dt(0),l=s===!0?0:1,c,h,f=null,d=0,p=null;function v(g,u){let x=!1,m=u.isScene===!0?u.background:null;m&&m.isTexture&&(m=(u.backgroundBlurriness>0?n:e).get(m)),m===null?y(a,l):m&&m.isColor&&(y(m,1),x=!0);let M=t.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(t.autoClear||x)&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),m&&(m.isCubeTexture||m.mapping===Vh)?(h===void 0&&(h=new Tn(new Ql(1,1,1),new as({name:"BackgroundCubeMaterial",uniforms:Fa(kr.backgroundCube.uniforms),vertexShader:kr.backgroundCube.vertexShader,fragmentShader:kr.backgroundCube.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),h.material.uniforms.envMap.value=m,h.material.uniforms.flipEnvMap.value=m.isCubeTexture&&m.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=an.getTransfer(m.colorSpace)!==En,(f!==m||d!==m.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,f=m,d=m.version,p=t.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new Tn(new dm(2,2),new as({name:"BackgroundMaterial",uniforms:Fa(kr.background.uniforms),vertexShader:kr.background.vertexShader,fragmentShader:kr.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,c.material.toneMapped=an.getTransfer(m.colorSpace)!==En,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(f!==m||d!==m.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=m,d=m.version,p=t.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function y(g,u){g.getRGB(nh,P_(t)),i.buffers.color.setClear(nh.r,nh.g,nh.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(g,u=1){a.set(g),l=u,y(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,y(a,l)},render:v}}function yT(t,e,n,i){let r=t.getParameter(t.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),o=i.isWebGL2||s!==null,a={},l=g(null),c=l,h=!1;function f(U,G,j,ne,Z){let Q=!1;if(o){let ue=y(ne,j,G);c!==ue&&(c=ue,p(c.object)),Q=u(U,ne,j,Z),Q&&x(U,ne,j,Z)}else{let ue=G.wireframe===!0;(c.geometry!==ne.id||c.program!==j.id||c.wireframe!==ue)&&(c.geometry=ne.id,c.program=j.id,c.wireframe=ue,Q=!0)}Z!==null&&n.update(Z,t.ELEMENT_ARRAY_BUFFER),(Q||h)&&(h=!1,O(U,G,j,ne),Z!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,n.get(Z).buffer))}function d(){return i.isWebGL2?t.createVertexArray():s.createVertexArrayOES()}function p(U){return i.isWebGL2?t.bindVertexArray(U):s.bindVertexArrayOES(U)}function v(U){return i.isWebGL2?t.deleteVertexArray(U):s.deleteVertexArrayOES(U)}function y(U,G,j){let ne=j.wireframe===!0,Z=a[U.id];Z===void 0&&(Z={},a[U.id]=Z);let Q=Z[G.id];Q===void 0&&(Q={},Z[G.id]=Q);let ue=Q[ne];return ue===void 0&&(ue=g(d()),Q[ne]=ue),ue}function g(U){let G=[],j=[],ne=[];for(let Z=0;Z<r;Z++)G[Z]=0,j[Z]=0,ne[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:j,attributeDivisors:ne,object:U,attributes:{},index:null}}function u(U,G,j,ne){let Z=c.attributes,Q=G.attributes,ue=0,xe=j.getAttributes();for(let me in xe)if(xe[me].location>=0){let K=Z[me],ze=Q[me];if(ze===void 0&&(me==="instanceMatrix"&&U.instanceMatrix&&(ze=U.instanceMatrix),me==="instanceColor"&&U.instanceColor&&(ze=U.instanceColor)),K===void 0||K.attribute!==ze||ze&&K.data!==ze.data)return!0;ue++}return c.attributesNum!==ue||c.index!==ne}function x(U,G,j,ne){let Z={},Q=G.attributes,ue=0,xe=j.getAttributes();for(let me in xe)if(xe[me].location>=0){let K=Q[me];K===void 0&&(me==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),me==="instanceColor"&&U.instanceColor&&(K=U.instanceColor));let ze={};ze.attribute=K,K&&K.data&&(ze.data=K.data),Z[me]=ze,ue++}c.attributes=Z,c.attributesNum=ue,c.index=ne}function m(){let U=c.newAttributes;for(let G=0,j=U.length;G<j;G++)U[G]=0}function M(U){R(U,0)}function R(U,G){let j=c.newAttributes,ne=c.enabledAttributes,Z=c.attributeDivisors;j[U]=1,ne[U]===0&&(t.enableVertexAttribArray(U),ne[U]=1),Z[U]!==G&&((i.isWebGL2?t:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,G),Z[U]=G)}function C(){let U=c.newAttributes,G=c.enabledAttributes;for(let j=0,ne=G.length;j<ne;j++)G[j]!==U[j]&&(t.disableVertexAttribArray(j),G[j]=0)}function P(U,G,j,ne,Z,Q,ue){ue===!0?t.vertexAttribIPointer(U,G,j,Z,Q):t.vertexAttribPointer(U,G,j,ne,Z,Q)}function O(U,G,j,ne){if(i.isWebGL2===!1&&(U.isInstancedMesh||ne.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;m();let Z=ne.attributes,Q=j.getAttributes(),ue=G.defaultAttributeValues;for(let xe in Q){let me=Q[xe];if(me.location>=0){let q=Z[xe];if(q===void 0&&(xe==="instanceMatrix"&&U.instanceMatrix&&(q=U.instanceMatrix),xe==="instanceColor"&&U.instanceColor&&(q=U.instanceColor)),q!==void 0){let K=q.normalized,ze=q.itemSize,qe=n.get(q);if(qe===void 0)continue;let Je=qe.buffer,wt=qe.type,Rt=qe.bytesPerElement,Qe=i.isWebGL2===!0&&(wt===t.INT||wt===t.UNSIGNED_INT||q.gpuType===y_);if(q.isInterleavedBufferAttribute){let Wt=q.data,z=Wt.stride,Kn=q.offset;if(Wt.isInstancedInterleavedBuffer){for(let tt=0;tt<me.locationSize;tt++)R(me.location+tt,Wt.meshPerAttribute);U.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let tt=0;tt<me.locationSize;tt++)M(me.location+tt);t.bindBuffer(t.ARRAY_BUFFER,Je);for(let tt=0;tt<me.locationSize;tt++)P(me.location+tt,ze/me.locationSize,wt,K,z*Rt,(Kn+ze/me.locationSize*tt)*Rt,Qe)}else{if(q.isInstancedBufferAttribute){for(let Wt=0;Wt<me.locationSize;Wt++)R(me.location+Wt,q.meshPerAttribute);U.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Wt=0;Wt<me.locationSize;Wt++)M(me.location+Wt);t.bindBuffer(t.ARRAY_BUFFER,Je);for(let Wt=0;Wt<me.locationSize;Wt++)P(me.location+Wt,ze/me.locationSize,wt,K,ze*Rt,ze/me.locationSize*Wt*Rt,Qe)}}else if(ue!==void 0){let K=ue[xe];if(K!==void 0)switch(K.length){case 2:t.vertexAttrib2fv(me.location,K);break;case 3:t.vertexAttrib3fv(me.location,K);break;case 4:t.vertexAttrib4fv(me.location,K);break;default:t.vertexAttrib1fv(me.location,K)}}}}C()}function E(){J();for(let U in a){let G=a[U];for(let j in G){let ne=G[j];for(let Z in ne)v(ne[Z].object),delete ne[Z];delete G[j]}delete a[U]}}function T(U){if(a[U.id]===void 0)return;let G=a[U.id];for(let j in G){let ne=G[j];for(let Z in ne)v(ne[Z].object),delete ne[Z];delete G[j]}delete a[U.id]}function H(U){for(let G in a){let j=a[G];if(j[U.id]===void 0)continue;let ne=j[U.id];for(let Z in ne)v(ne[Z].object),delete ne[Z];delete j[U.id]}}function J(){_e(),h=!0,c!==l&&(c=l,p(c.object))}function _e(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:J,resetDefaultState:_e,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfProgram:H,initAttributes:m,enableAttribute:M,disableUnusedAttributes:C}}function vT(t,e,n,i){let r=i.isWebGL2,s;function o(h){s=h}function a(h,f){t.drawArrays(s,h,f),n.update(f,s,1)}function l(h,f,d){if(d===0)return;let p,v;if(r)p=t,v="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),v="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[v](s,h,f,d),n.update(f,s,d)}function c(h,f,d){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<d;v++)this.render(h[v],f[v]);else{p.multiDrawArraysWEBGL(s,h,0,f,0,d);let v=0;for(let y=0;y<d;y++)v+=f[y];n.update(v,s,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function _T(t,e,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let P=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(P){if(P==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&t.constructor.name==="WebGL2RenderingContext",a=n.precision!==void 0?n.precision:"highp",l=s(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),h=n.logarithmicDepthBuffer===!0,f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),d=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),y=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),u=t.getParameter(t.MAX_VARYING_VECTORS),x=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),m=d>0,M=o||e.has("OES_texture_float"),R=m&&M,C=o?t.getParameter(t.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:r,getMaxPrecision:s,precision:a,logarithmicDepthBuffer:h,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:v,maxAttributes:y,maxVertexUniforms:g,maxVaryings:u,maxFragmentUniforms:x,vertexTextures:m,floatFragmentTextures:M,floatVertexTextures:R,maxSamples:C}}function MT(t){let e=this,n=null,i=0,r=!1,s=!1,o=new Nn,a=new Bt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,p){let v=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,u=t.get(f);if(!r||v===null||v.length===0||s&&!g)s?h(null):c();else{let x=s?0:i,m=x*4,M=u.clippingState||null;l.value=M,M=h(v,d,m,p);for(let R=0;R!==m;++R)M[R]=n[R];u.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,v){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let u=p+y*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<u)&&(g=new Float32Array(u));for(let m=0,M=p;m!==y;++m,M+=4)o.copy(f[m]).applyMatrix4(x,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function ST(t){let e=new WeakMap;function n(o,a){return a===tm?o.mapping=Da:a===nm&&(o.mapping=Na),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===tm||a===nm)if(e.has(o)){let l=e.get(o).texture;return n(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hm(l.height/2);return c.fromEquirectangularTexture(t,o),e.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ka=class extends Ah{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Ca=4,kv=[.125,.215,.35,.446,.526,.582],_o=20,Vp=new ka,zv=new Dt,Gp=null,Wp=0,Xp=0,yo=(1+Math.sqrt(5))/2,Aa=1/yo,Bv=[new w(1,1,1),new w(-1,1,1),new w(1,1,-1),new w(-1,1,-1),new w(0,yo,Aa),new w(0,yo,-Aa),new w(Aa,0,yo),new w(-Aa,0,yo),new w(yo,Aa,0),new w(-yo,Aa,0)],Rh=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100){Gp=this._renderer.getRenderTarget(),Wp=this._renderer.getActiveCubeFace(),Xp=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gp,Wp,Xp),e.scissorTest=!1,ih(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Da||e.mapping===Na?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gp=this._renderer.getRenderTarget(),Wp=this._renderer.getActiveCubeFace(),Xp=this._renderer.getActiveMipmapLevel();let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:hr,minFilter:hr,generateMipmaps:!1,type:jl,format:Tr,colorSpace:rs,depthBuffer:!1},r=Hv(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hv(e,n,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ET(s)),this._blurMaterial=wT(s,e,n)}return r}_compileMaterial(e){let n=new Tn(this._lodPlanes[0],e);this._renderer.compile(n,Vp)}_sceneToCubeUV(e,n,i,r){let a=new tr(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(zv),h.toneMapping=Hs,h.autoClear=!1;let p=new Pi({name:"PMREM.Background",side:Vi,depthWrite:!1,depthTest:!1}),v=new Tn(new Ql,p),y=!1,g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,y=!0):(p.color.copy(zv),y=!0);for(let u=0;u<6;u++){let x=u%3;x===0?(a.up.set(0,l[u],0),a.lookAt(c[u],0,0)):x===1?(a.up.set(0,0,l[u]),a.lookAt(0,c[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,c[u]));let m=this._cubeSize;ih(r,x*m,u>2?m:0,m,m),h.setRenderTarget(r),y&&h.render(v,a),h.render(e,a)}v.geometry.dispose(),v.material.dispose(),h.toneMapping=d,h.autoClear=f,e.background=g}_textureToCubeUV(e,n){let i=this._renderer,r=e.mapping===Da||e.mapping===Na;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vv());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Tn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;ih(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Vp)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;for(let r=1;r<this._lodPlanes.length;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Bv[(r-1)%Bv.length];this._blur(e,r-1,r,s,o)}n.autoClear=i}_blur(e,n,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,n,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,n,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Tn(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*_o-1),y=s/v,g=isFinite(s)?1+Math.floor(h*y):_o;g>_o&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_o}`);let u=[],x=0;for(let P=0;P<_o;++P){let O=P/y,E=Math.exp(-O*O/2);u.push(E),P===0?x+=E:P<g&&(x+=2*E)}for(let P=0;P<u.length;P++)u[P]=u[P]/x;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=u,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:m}=this;d.dTheta.value=v,d.mipInt.value=m-i;let M=this._sizeLods[r],R=3*M*(r>m-Ca?r-m+Ca:0),C=4*(this._cubeSize-M);ih(n,R,C,3*M,2*M),l.setRenderTarget(n),l.render(f,Vp)}};function ET(t){let e=[],n=[],i=[],r=t,s=t-Ca+1+kv.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);n.push(a);let l=1/a;o>t-Ca?l=kv[o-t+Ca-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,v=6,y=3,g=2,u=1,x=new Float32Array(y*v*p),m=new Float32Array(g*v*p),M=new Float32Array(u*v*p);for(let C=0;C<p;C++){let P=C%3*2/3-1,O=C>2?0:-1,E=[P,O,0,P+2/3,O,0,P+2/3,O+1,0,P,O,0,P+2/3,O+1,0,P,O+1,0];x.set(E,y*v*C),m.set(d,g*v*C);let T=[C,C,C,C,C,C];M.set(T,u*v*C)}let R=new hn;R.setAttribute("position",new di(x,y)),R.setAttribute("uv",new di(m,g)),R.setAttribute("faceIndex",new di(M,u)),e.push(R),r>Ca&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function Hv(t,e,n){let i=new ss(t,e,n);return i.texture.mapping=Vh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ih(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function wT(t,e,n){let i=new Float32Array(_o),r=new w(0,1,0);return new as({name:"SphericalGaussianBlur",defines:{n:_o,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:$m(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function Vv(){return new as({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:$m(),fragmentShader:`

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
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function Gv(){return new as({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:$m(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bs,depthTest:!1,depthWrite:!1})}function $m(){return`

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
	`}function bT(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===tm||l===nm,h=l===Da||l===Na;if(c||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let f=e.get(a);return n===null&&(n=new Rh(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),e.set(a,f),f.texture}else{if(e.has(a))return e.get(a).texture;{let f=a.image;if(c&&f&&f.height>0||h&&f&&r(f)){n===null&&(n=new Rh(t));let d=c?n.fromEquirectangular(a):n.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",s),d.texture}else return null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function TT(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(i){i.isWebGL2?(n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance")):(n("WEBGL_depth_texture"),n("OES_texture_float"),n("OES_texture_half_float"),n("OES_texture_half_float_linear"),n("OES_standard_derivatives"),n("OES_element_index_uint"),n("OES_vertex_array_object"),n("ANGLE_instanced_arrays")),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture")},get:function(i){let r=n(i);return r===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function AT(t,e,n,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);for(let v in d.morphAttributes){let y=d.morphAttributes[v];for(let g=0,u=y.length;g<u;g++)e.remove(y[g])}d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){let d=f.attributes;for(let v in d)e.update(d[v],t.ARRAY_BUFFER);let p=f.morphAttributes;for(let v in p){let y=p[v];for(let g=0,u=y.length;g<u;g++)e.update(y[g],t.ARRAY_BUFFER)}}function c(f){let d=[],p=f.index,v=f.attributes.position,y=0;if(p!==null){let x=p.array;y=p.version;for(let m=0,M=x.length;m<M;m+=3){let R=x[m+0],C=x[m+1],P=x[m+2];d.push(R,C,C,P,P,R)}}else if(v!==void 0){let x=v.array;y=v.version;for(let m=0,M=x.length/3-1;m<M;m+=3){let R=m+0,C=m+1,P=m+2;d.push(R,C,C,P,P,R)}}else return;let g=new(C_(d)?Th:bh)(d,1);g.version=y;let u=s.get(f);u&&e.remove(u),s.set(f,g)}function h(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function CT(t,e,n,i){let r=i.isWebGL2,s;function o(p){s=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function h(p,v){t.drawElements(s,v,a,p*l),n.update(v,s,1)}function f(p,v,y){if(y===0)return;let g,u;if(r)g=t,u="drawElementsInstanced";else if(g=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[u](s,v,a,p*l,y),n.update(v,s,y)}function d(p,v,y){if(y===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<y;u++)this.render(p[u]/l,v[u]);else{g.multiDrawElementsWEBGL(s,v,0,a,p,0,y);let u=0;for(let x=0;x<y;x++)u+=v[x];n.update(u,s,1)}}this.setMode=o,this.setIndex=c,this.render=h,this.renderInstances=f,this.renderMultiDraw=d}function RT(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function PT(t,e){return t[0]-e[0]}function LT(t,e){return Math.abs(e[1])-Math.abs(t[1])}function IT(t,e,n){let i={},r=new Float32Array(8),s=new WeakMap,o=new si,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,h,f){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=p!==void 0?p.length:0,y=s.get(h);if(y===void 0||y.count!==v){let U=function(){J.dispose(),s.delete(h),h.removeEventListener("dispose",U)};y!==void 0&&y.texture.dispose();let x=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,M=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],C=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],O=0;x===!0&&(O=1),m===!0&&(O=2),M===!0&&(O=3);let E=h.attributes.position.count*O,T=1;E>e.maxTextureSize&&(T=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);let H=new Float32Array(E*T*4*v),J=new Eh(H,E,T,v);J.type=zs,J.needsUpdate=!0;let _e=O*4;for(let G=0;G<v;G++){let j=R[G],ne=C[G],Z=P[G],Q=E*T*4*G;for(let ue=0;ue<j.count;ue++){let xe=ue*_e;x===!0&&(o.fromBufferAttribute(j,ue),H[Q+xe+0]=o.x,H[Q+xe+1]=o.y,H[Q+xe+2]=o.z,H[Q+xe+3]=0),m===!0&&(o.fromBufferAttribute(ne,ue),H[Q+xe+4]=o.x,H[Q+xe+5]=o.y,H[Q+xe+6]=o.z,H[Q+xe+7]=0),M===!0&&(o.fromBufferAttribute(Z,ue),H[Q+xe+8]=o.x,H[Q+xe+9]=o.y,H[Q+xe+10]=o.z,H[Q+xe+11]=Z.itemSize===4?o.w:1)}}y={count:v,texture:J,size:new lt(E,T)},s.set(h,y),h.addEventListener("dispose",U)}let g=0;for(let x=0;x<d.length;x++)g+=d[x];let u=h.morphTargetsRelative?1:1-g;f.getUniforms().setValue(t,"morphTargetBaseInfluence",u),f.getUniforms().setValue(t,"morphTargetInfluences",d),f.getUniforms().setValue(t,"morphTargetsTexture",y.texture,n),f.getUniforms().setValue(t,"morphTargetsTextureSize",y.size)}else{let p=d===void 0?0:d.length,v=i[h.id];if(v===void 0||v.length!==p){v=[];for(let m=0;m<p;m++)v[m]=[m,0];i[h.id]=v}for(let m=0;m<p;m++){let M=v[m];M[0]=m,M[1]=d[m]}v.sort(LT);for(let m=0;m<8;m++)m<p&&v[m][1]?(a[m][0]=v[m][0],a[m][1]=v[m][1]):(a[m][0]=Number.MAX_SAFE_INTEGER,a[m][1]=0);a.sort(PT);let y=h.morphAttributes.position,g=h.morphAttributes.normal,u=0;for(let m=0;m<8;m++){let M=a[m],R=M[0],C=M[1];R!==Number.MAX_SAFE_INTEGER&&C?(y&&h.getAttribute("morphTarget"+m)!==y[R]&&h.setAttribute("morphTarget"+m,y[R]),g&&h.getAttribute("morphNormal"+m)!==g[R]&&h.setAttribute("morphNormal"+m,g[R]),r[m]=C,u+=C):(y&&h.hasAttribute("morphTarget"+m)===!0&&h.deleteAttribute("morphTarget"+m),g&&h.hasAttribute("morphNormal"+m)===!0&&h.deleteAttribute("morphNormal"+m),r[m]=0)}let x=h.morphTargetsRelative?1:1-u;f.getUniforms().setValue(t,"morphTargetBaseInfluence",x),f.getUniforms().setValue(t,"morphTargetInfluences",r)}}return{update:l}}function DT(t,e,n,i){let r=new WeakMap;function s(l){let c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}var Ph=class extends Ar{constructor(e,n,i,r,s,o,a,l,c,h){if(h=h!==void 0?h:Eo,h!==Eo&&h!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Eo&&(i=ks),i===void 0&&h===Ua&&(i=So),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=a!==void 0?a:Ri,this.minFilter=l!==void 0?l:Ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},I_=new Ar,D_=new Ph(1,1);D_.compareFunction=A_;var N_=new Eh,U_=new cm,O_=new Ch,Wv=[],Xv=[],Yv=new Float32Array(16),qv=new Float32Array(9),$v=new Float32Array(4);function Ha(t,e,n){let i=t[0];if(i<=0||i>0)return t;let r=e*n,s=Wv[r];if(s===void 0&&(s=new Float32Array(r),Wv[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Jn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Qn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Wh(t,e){let n=Xv[e];n===void 0&&(n=new Int32Array(e),Xv[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function NT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function UT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jn(n,e))return;t.uniform2fv(this.addr,e),Qn(n,e)}}function OT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Jn(n,e))return;t.uniform3fv(this.addr,e),Qn(n,e)}}function FT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jn(n,e))return;t.uniform4fv(this.addr,e),Qn(n,e)}}function kT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Qn(n,e)}else{if(Jn(n,i))return;$v.set(i),t.uniformMatrix2fv(this.addr,!1,$v),Qn(n,i)}}function zT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Qn(n,e)}else{if(Jn(n,i))return;qv.set(i),t.uniformMatrix3fv(this.addr,!1,qv),Qn(n,i)}}function BT(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(Jn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Qn(n,e)}else{if(Jn(n,i))return;Yv.set(i),t.uniformMatrix4fv(this.addr,!1,Yv),Qn(n,i)}}function HT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function VT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jn(n,e))return;t.uniform2iv(this.addr,e),Qn(n,e)}}function GT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jn(n,e))return;t.uniform3iv(this.addr,e),Qn(n,e)}}function WT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jn(n,e))return;t.uniform4iv(this.addr,e),Qn(n,e)}}function XT(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function YT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Jn(n,e))return;t.uniform2uiv(this.addr,e),Qn(n,e)}}function qT(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Jn(n,e))return;t.uniform3uiv(this.addr,e),Qn(n,e)}}function $T(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Jn(n,e))return;t.uniform4uiv(this.addr,e),Qn(n,e)}}function ZT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s=this.type===t.SAMPLER_2D_SHADOW?D_:I_;n.setTexture2D(e||s,r)}function jT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||U_,r)}function JT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||O_,r)}function QT(t,e,n){let i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||N_,r)}function KT(t){switch(t){case 5126:return NT;case 35664:return UT;case 35665:return OT;case 35666:return FT;case 35674:return kT;case 35675:return zT;case 35676:return BT;case 5124:case 35670:return HT;case 35667:case 35671:return VT;case 35668:case 35672:return GT;case 35669:case 35673:return WT;case 5125:return XT;case 36294:return YT;case 36295:return qT;case 36296:return $T;case 35678:case 36198:case 36298:case 36306:case 35682:return ZT;case 35679:case 36299:case 36307:return jT;case 35680:case 36300:case 36308:case 36293:return JT;case 36289:case 36303:case 36311:case 36292:return QT}}function eA(t,e){t.uniform1fv(this.addr,e)}function tA(t,e){let n=Ha(e,this.size,2);t.uniform2fv(this.addr,n)}function nA(t,e){let n=Ha(e,this.size,3);t.uniform3fv(this.addr,n)}function iA(t,e){let n=Ha(e,this.size,4);t.uniform4fv(this.addr,n)}function rA(t,e){let n=Ha(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function sA(t,e){let n=Ha(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function oA(t,e){let n=Ha(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function aA(t,e){t.uniform1iv(this.addr,e)}function lA(t,e){t.uniform2iv(this.addr,e)}function cA(t,e){t.uniform3iv(this.addr,e)}function uA(t,e){t.uniform4iv(this.addr,e)}function hA(t,e){t.uniform1uiv(this.addr,e)}function dA(t,e){t.uniform2uiv(this.addr,e)}function fA(t,e){t.uniform3uiv(this.addr,e)}function pA(t,e){t.uniform4uiv(this.addr,e)}function mA(t,e,n){let i=this.cache,r=e.length,s=Wh(n,r);Jn(i,s)||(t.uniform1iv(this.addr,s),Qn(i,s));for(let o=0;o!==r;++o)n.setTexture2D(e[o]||I_,s[o])}function gA(t,e,n){let i=this.cache,r=e.length,s=Wh(n,r);Jn(i,s)||(t.uniform1iv(this.addr,s),Qn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||U_,s[o])}function xA(t,e,n){let i=this.cache,r=e.length,s=Wh(n,r);Jn(i,s)||(t.uniform1iv(this.addr,s),Qn(i,s));for(let o=0;o!==r;++o)n.setTextureCube(e[o]||O_,s[o])}function yA(t,e,n){let i=this.cache,r=e.length,s=Wh(n,r);Jn(i,s)||(t.uniform1iv(this.addr,s),Qn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||N_,s[o])}function vA(t){switch(t){case 5126:return eA;case 35664:return tA;case 35665:return nA;case 35666:return iA;case 35674:return rA;case 35675:return sA;case 35676:return oA;case 5124:case 35670:return aA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return uA;case 5125:return hA;case 36294:return dA;case 36295:return fA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return xA;case 36289:case 36303:case 36311:case 36292:return yA}}var fm=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=KT(n.type)}},pm=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=vA(n.type)}},mm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,n[a.id],i)}}},Yp=/(\w+)(\])?(\[|\.)?/g;function Zv(t,e){t.seq.push(e),t.map[e.id]=e}function _A(t,e,n){let i=t.name,r=i.length;for(Yp.lastIndex=0;;){let s=Yp.exec(i),o=Yp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Zv(n,c===void 0?new fm(a,t,e):new pm(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new mm(a),Zv(n,f)),n=f}}}var Ia=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(n,r),o=e.getUniformLocation(n,s.name);_A(s,o,this)}}setValue(e,n,i,r){let s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){let r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){let a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in n&&i.push(o)}return i}};function jv(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var MA=37297,SA=0;function EA(t,e){let n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}function wA(t){let e=an.getPrimaries(an.workingColorSpace),n=an.getPrimaries(t),i;switch(e===n?i="":e===yh&&n===xh?i="LinearDisplayP3ToLinearSRGB":e===xh&&n===yh&&(i="LinearSRGBToLinearDisplayP3"),t){case rs:case Gh:return[i,"LinearTransferOETF"];case hi:case qm:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",t),[i,"LinearTransferOETF"]}}function Jv(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),r=t.getShaderInfoLog(e).trim();if(i&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+EA(t.getShaderSource(e),o)}else return r}function bA(t,e){let n=wA(e);return`vec4 ${t}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}function TA(t,e){let n;switch(e){case WS:n="Linear";break;case XS:n="Reinhard";break;case YS:n="OptimizedCineon";break;case qS:n="ACESFilmic";break;case ZS:n="AgX";break;case $S:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}function AA(t){return[t.extensionDerivatives||t.envMapCubeUVHeight||t.bumpMap||t.normalMapTangentSpace||t.clearcoatNormalMap||t.flatShading||t.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(t.extensionFragDepth||t.logarithmicDepthBuffer)&&t.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",t.extensionDrawBuffers&&t.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(t.extensionShaderTextureLOD||t.envMap||t.transmission)&&t.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ra).join(`
`)}function CA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Ra).join(`
`)}function RA(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function PA(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=t.getActiveAttrib(e,r),o=s.name,a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Ra(t){return t!==""}function Qv(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kv(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LA=/^[ \t]*#include +<([\w\d./]+)>/gm;function gm(t){return t.replace(LA,DA)}var IA=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function DA(t,e){let n=Ut[e];if(n===void 0){let i=IA.get(e);if(i!==void 0)n=Ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return gm(n)}var NA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e_(t){return t.replace(NA,UA)}function UA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function t_(t){let e="precision "+t.precision+` float;
precision `+t.precision+" int;";return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function OA(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===g_?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===yS?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ts&&(e="SHADOWMAP_TYPE_VSM"),e}function FA(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Da:case Na:e="ENVMAP_TYPE_CUBE";break;case Vh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kA(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Na&&(e="ENVMAP_MODE_REFRACTION"),e}function zA(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Xm:e="ENVMAP_BLENDING_MULTIPLY";break;case VS:e="ENVMAP_BLENDING_MIX";break;case GS:e="ENVMAP_BLENDING_ADD";break}return e}function BA(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function HA(t,e,n,i){let r=t.getContext(),s=n.defines,o=n.vertexShader,a=n.fragmentShader,l=OA(n),c=FA(n),h=kA(n),f=zA(n),d=BA(n),p=n.isWebGL2?"":AA(n),v=CA(n),y=RA(s),g=r.createProgram(),u,x,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ra).join(`
`),u.length>0&&(u+=`
`),x=[p,"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y].filter(Ra).join(`
`),x.length>0&&(x+=`
`)):(u=[t_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors&&n.isWebGL2?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0&&n.isWebGL2?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),x=[p,t_(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,y,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.useLegacyLights?"#define LEGACY_LIGHTS":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Hs?"#define TONE_MAPPING":"",n.toneMapping!==Hs?Ut.tonemapping_pars_fragment:"",n.toneMapping!==Hs?TA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,bA("linearToOutputTexel",n.outputColorSpace),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ra).join(`
`)),o=gm(o),o=Qv(o,n),o=Kv(o,n),a=gm(a),a=Qv(a,n),a=Kv(a,n),o=e_(o),a=e_(a),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,u=[v,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,x=["precision mediump sampler2DArray;","#define varying in",n.glslVersion===_v?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===_v?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let M=m+u+o,R=m+x+a,C=jv(r,r.VERTEX_SHADER,M),P=jv(r,r.FRAGMENT_SHADER,R);r.attachShader(g,C),r.attachShader(g,P),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function O(J){if(t.debug.checkShaderErrors){let _e=r.getProgramInfoLog(g).trim(),U=r.getShaderInfoLog(C).trim(),G=r.getShaderInfoLog(P).trim(),j=!0,ne=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(j=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,C,P);else{let Z=Jv(r,C,"vertex"),Q=Jv(r,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Program Info Log: `+_e+`
`+Z+`
`+Q)}else _e!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_e):(U===""||G==="")&&(ne=!1);ne&&(J.diagnostics={runnable:j,programLog:_e,vertexShader:{log:U,prefix:u},fragmentShader:{log:G,prefix:x}})}r.deleteShader(C),r.deleteShader(P),E=new Ia(r,g),T=PA(r,g)}let E;this.getUniforms=function(){return E===void 0&&O(this),E};let T;this.getAttributes=function(){return T===void 0&&O(this),T};let H=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=r.getProgramParameter(g,MA)),H},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=SA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=P,this}var VA=0,xm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new ym(e),n.set(e,i)),i}},ym=class{constructor(e){this.id=VA++,this.code=e,this.usedTimes=0}};function GA(t,e,n,i,r,s,o){let a=new Jl,l=new xm,c=[],h=r.isWebGL2,f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(E){return E===0?"uv":`uv${E}`}function g(E,T,H,J,_e){let U=J.fog,G=_e.geometry,j=E.isMeshStandardMaterial?J.environment:null,ne=(E.isMeshStandardMaterial?n:e).get(E.envMap||j),Z=ne&&ne.mapping===Vh?ne.image.height:null,Q=v[E.type];E.precision!==null&&(p=r.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let ue=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xe=ue!==void 0?ue.length:0,me=0;G.morphAttributes.position!==void 0&&(me=1),G.morphAttributes.normal!==void 0&&(me=2),G.morphAttributes.color!==void 0&&(me=3);let q,K,ze,qe;if(Q){let dn=kr[Q];q=dn.vertexShader,K=dn.fragmentShader}else q=E.vertexShader,K=E.fragmentShader,l.update(E),ze=l.getVertexShaderID(E),qe=l.getFragmentShaderID(E);let Je=t.getRenderTarget(),wt=_e.isInstancedMesh===!0,Rt=_e.isBatchedMesh===!0,Qe=!!E.map,Wt=!!E.matcap,z=!!ne,Kn=!!E.aoMap,tt=!!E.lightMap,St=!!E.bumpMap,Ke=!!E.normalMap,ln=!!E.displacementMap,Tt=!!E.emissiveMap,A=!!E.metalnessMap,S=!!E.roughnessMap,X=E.anisotropy>0,fe=E.clearcoat>0,he=E.iridescence>0,ae=E.sheen>0,nt=E.transmission>0,Ne=X&&!!E.anisotropyMap,$e=fe&&!!E.clearcoatMap,ct=fe&&!!E.clearcoatNormalMap,xt=fe&&!!E.clearcoatRoughnessMap,ce=he&&!!E.iridescenceMap,jt=he&&!!E.iridescenceThicknessMap,Pt=ae&&!!E.sheenColorMap,Et=ae&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,Ce=!!E.specularColorMap,Ze=!!E.specularIntensityMap,Ht=nt&&!!E.transmissionMap,Ot=nt&&!!E.thicknessMap,bt=!!E.gradientMap,ge=!!E.alphaMap,N=E.alphaTest>0,re=!!E.alphaHash,be=!!E.extensions,mt=!!G.attributes.uv1,it=!!G.attributes.uv2,sn=!!G.attributes.uv3,en=Hs;return E.toneMapped&&(Je===null||Je.isXRRenderTarget===!0)&&(en=t.toneMapping),{isWebGL2:h,shaderID:Q,shaderType:E.type,shaderName:E.name,vertexShader:q,fragmentShader:K,defines:E.defines,customVertexShaderID:ze,customFragmentShaderID:qe,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Rt,instancing:wt,instancingColor:wt&&_e.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Je===null?t.outputColorSpace:Je.isXRRenderTarget===!0?Je.texture.colorSpace:rs,map:Qe,matcap:Wt,envMap:z,envMapMode:z&&ne.mapping,envMapCubeUVHeight:Z,aoMap:Kn,lightMap:tt,bumpMap:St,normalMap:Ke,displacementMap:d&&ln,emissiveMap:Tt,normalMapObjectSpace:Ke&&E.normalMapType===aE,normalMapTangentSpace:Ke&&E.normalMapType===T_,metalnessMap:A,roughnessMap:S,anisotropy:X,anisotropyMap:Ne,clearcoat:fe,clearcoatMap:$e,clearcoatNormalMap:ct,clearcoatRoughnessMap:xt,iridescence:he,iridescenceMap:ce,iridescenceThicknessMap:jt,sheen:ae,sheenColorMap:Pt,sheenRoughnessMap:Et,specularMap:Ae,specularColorMap:Ce,specularIntensityMap:Ze,transmission:nt,transmissionMap:Ht,thicknessMap:Ot,gradientMap:bt,opaque:E.transparent===!1&&E.blending===Pa,alphaMap:ge,alphaTest:N,alphaHash:re,combine:E.combine,mapUv:Qe&&y(E.map.channel),aoMapUv:Kn&&y(E.aoMap.channel),lightMapUv:tt&&y(E.lightMap.channel),bumpMapUv:St&&y(E.bumpMap.channel),normalMapUv:Ke&&y(E.normalMap.channel),displacementMapUv:ln&&y(E.displacementMap.channel),emissiveMapUv:Tt&&y(E.emissiveMap.channel),metalnessMapUv:A&&y(E.metalnessMap.channel),roughnessMapUv:S&&y(E.roughnessMap.channel),anisotropyMapUv:Ne&&y(E.anisotropyMap.channel),clearcoatMapUv:$e&&y(E.clearcoatMap.channel),clearcoatNormalMapUv:ct&&y(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&y(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&y(E.iridescenceMap.channel),iridescenceThicknessMapUv:jt&&y(E.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&y(E.sheenColorMap.channel),sheenRoughnessMapUv:Et&&y(E.sheenRoughnessMap.channel),specularMapUv:Ae&&y(E.specularMap.channel),specularColorMapUv:Ce&&y(E.specularColorMap.channel),specularIntensityMapUv:Ze&&y(E.specularIntensityMap.channel),transmissionMapUv:Ht&&y(E.transmissionMap.channel),thicknessMapUv:Ot&&y(E.thicknessMap.channel),alphaMapUv:ge&&y(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Ke||X),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,vertexUv1s:mt,vertexUv2s:it,vertexUv3s:sn,pointsUvs:_e.isPoints===!0&&!!G.attributes.uv&&(Qe||ge),fog:!!U,useFog:E.fog===!0,fogExp2:U&&U.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:_e.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&H.length>0,shadowMapType:t.shadowMap.type,toneMapping:en,useLegacyLights:t._useLegacyLights,decodeVideoTexture:Qe&&E.map.isVideoTexture===!0&&an.getTransfer(E.map.colorSpace)===En,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===jn,flipSided:E.side===Vi,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionDerivatives:be&&E.extensions.derivatives===!0,extensionFragDepth:be&&E.extensions.fragDepth===!0,extensionDrawBuffers:be&&E.extensions.drawBuffers===!0,extensionShaderTextureLOD:be&&E.extensions.shaderTextureLOD===!0,extensionClipCullDistance:be&&E.extensions.clipCullDistance&&i.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()}}function u(E){let T=[];if(E.shaderID?T.push(E.shaderID):(T.push(E.customVertexShaderID),T.push(E.customFragmentShaderID)),E.defines!==void 0)for(let H in E.defines)T.push(H),T.push(E.defines[H]);return E.isRawShaderMaterial===!1&&(x(T,E),m(T,E),T.push(t.outputColorSpace)),T.push(E.customProgramCacheKey),T.join()}function x(E,T){E.push(T.precision),E.push(T.outputColorSpace),E.push(T.envMapMode),E.push(T.envMapCubeUVHeight),E.push(T.mapUv),E.push(T.alphaMapUv),E.push(T.lightMapUv),E.push(T.aoMapUv),E.push(T.bumpMapUv),E.push(T.normalMapUv),E.push(T.displacementMapUv),E.push(T.emissiveMapUv),E.push(T.metalnessMapUv),E.push(T.roughnessMapUv),E.push(T.anisotropyMapUv),E.push(T.clearcoatMapUv),E.push(T.clearcoatNormalMapUv),E.push(T.clearcoatRoughnessMapUv),E.push(T.iridescenceMapUv),E.push(T.iridescenceThicknessMapUv),E.push(T.sheenColorMapUv),E.push(T.sheenRoughnessMapUv),E.push(T.specularMapUv),E.push(T.specularColorMapUv),E.push(T.specularIntensityMapUv),E.push(T.transmissionMapUv),E.push(T.thicknessMapUv),E.push(T.combine),E.push(T.fogExp2),E.push(T.sizeAttenuation),E.push(T.morphTargetsCount),E.push(T.morphAttributeCount),E.push(T.numDirLights),E.push(T.numPointLights),E.push(T.numSpotLights),E.push(T.numSpotLightMaps),E.push(T.numHemiLights),E.push(T.numRectAreaLights),E.push(T.numDirLightShadows),E.push(T.numPointLightShadows),E.push(T.numSpotLightShadows),E.push(T.numSpotLightShadowsWithMaps),E.push(T.numLightProbes),E.push(T.shadowMapType),E.push(T.toneMapping),E.push(T.numClippingPlanes),E.push(T.numClipIntersection),E.push(T.depthPacking)}function m(E,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),E.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),E.push(a.mask)}function M(E){let T=v[E.type],H;if(T){let J=kr[T];H=IE.clone(J.uniforms)}else H=E.uniforms;return H}function R(E,T){let H;for(let J=0,_e=c.length;J<_e;J++){let U=c[J];if(U.cacheKey===T){H=U,++H.usedTimes;break}}return H===void 0&&(H=new HA(t,T,E,s),c.push(H)),H}function C(E){if(--E.usedTimes===0){let T=c.indexOf(E);c[T]=c[c.length-1],c.pop(),E.destroy()}}function P(E){l.remove(E)}function O(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:M,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:c,dispose:O}}function WA(){let t=new WeakMap;function e(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,a){t.get(s)[o]=a}function r(){t=new WeakMap}return{get:e,remove:n,update:i,dispose:r}}function XA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function n_(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function i_(){let t=[],e=0,n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(f,d,p,v,y,g){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:v,renderOrder:f.renderOrder,z:y,group:g},t[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=y,u.group=g),e++,u}function a(f,d,p,v,y,g){let u=o(f,d,p,v,y,g);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):n.push(u)}function l(f,d,p,v,y,g){let u=o(f,d,p,v,y,g);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,d){n.length>1&&n.sort(f||XA),i.length>1&&i.sort(d||n_),r.length>1&&r.sort(d||n_)}function h(){for(let f=e,d=t.length;f<d;f++){let p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function YA(){let t=new WeakMap;function e(i,r){let s=t.get(i),o;return s===void 0?(o=new i_,t.set(i,[o])):r>=s.length?(o=new i_,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function qA(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new w,color:new Dt};break;case"SpotLight":n={position:new w,direction:new w,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new w,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new w,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":n={color:new Dt,position:new w,halfWidth:new w,halfHeight:new w};break}return t[e.id]=n,n}}}function $A(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var ZA=0;function jA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function JA(t,e){let n=new qA,i=$A(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new w);let s=new w,o=new Un,a=new Un;function l(h,f){let d=0,p=0,v=0;for(let J=0;J<9;J++)r.probe[J].set(0,0,0);let y=0,g=0,u=0,x=0,m=0,M=0,R=0,C=0,P=0,O=0,E=0;h.sort(jA);let T=f===!0?Math.PI:1;for(let J=0,_e=h.length;J<_e;J++){let U=h[J],G=U.color,j=U.intensity,ne=U.distance,Z=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=G.r*j*T,p+=G.g*j*T,v+=G.b*j*T;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)r.probe[Q].addScaledVector(U.sh.coefficients[Q],j);E++}else if(U.isDirectionalLight){let Q=n.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*T),U.castShadow){let ue=U.shadow,xe=i.get(U);xe.shadowBias=ue.bias,xe.shadowNormalBias=ue.normalBias,xe.shadowRadius=ue.radius,xe.shadowMapSize=ue.mapSize,r.directionalShadow[y]=xe,r.directionalShadowMap[y]=Z,r.directionalShadowMatrix[y]=U.shadow.matrix,M++}r.directional[y]=Q,y++}else if(U.isSpotLight){let Q=n.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(G).multiplyScalar(j*T),Q.distance=ne,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,r.spot[u]=Q;let ue=U.shadow;if(U.map&&(r.spotLightMap[P]=U.map,P++,ue.updateMatrices(U),U.castShadow&&O++),r.spotLightMatrix[u]=ue.matrix,U.castShadow){let xe=i.get(U);xe.shadowBias=ue.bias,xe.shadowNormalBias=ue.normalBias,xe.shadowRadius=ue.radius,xe.shadowMapSize=ue.mapSize,r.spotShadow[u]=xe,r.spotShadowMap[u]=Z,C++}u++}else if(U.isRectAreaLight){let Q=n.get(U);Q.color.copy(G).multiplyScalar(j),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),r.rectArea[x]=Q,x++}else if(U.isPointLight){let Q=n.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity*T),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let ue=U.shadow,xe=i.get(U);xe.shadowBias=ue.bias,xe.shadowNormalBias=ue.normalBias,xe.shadowRadius=ue.radius,xe.shadowMapSize=ue.mapSize,xe.shadowCameraNear=ue.camera.near,xe.shadowCameraFar=ue.camera.far,r.pointShadow[g]=xe,r.pointShadowMap[g]=Z,r.pointShadowMatrix[g]=U.shadow.matrix,R++}r.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=n.get(U);Q.skyColor.copy(U.color).multiplyScalar(j*T),Q.groundColor.copy(U.groundColor).multiplyScalar(j*T),r.hemi[m]=Q,m++}}x>0&&(e.isWebGL2?t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_FLOAT_1,r.rectAreaLTC2=Re.LTC_FLOAT_2):(r.rectAreaLTC1=Re.LTC_HALF_1,r.rectAreaLTC2=Re.LTC_HALF_2):t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_FLOAT_1,r.rectAreaLTC2=Re.LTC_FLOAT_2):t.has("OES_texture_half_float_linear")===!0?(r.rectAreaLTC1=Re.LTC_HALF_1,r.rectAreaLTC2=Re.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),r.ambient[0]=d,r.ambient[1]=p,r.ambient[2]=v;let H=r.hash;(H.directionalLength!==y||H.pointLength!==g||H.spotLength!==u||H.rectAreaLength!==x||H.hemiLength!==m||H.numDirectionalShadows!==M||H.numPointShadows!==R||H.numSpotShadows!==C||H.numSpotMaps!==P||H.numLightProbes!==E)&&(r.directional.length=y,r.spot.length=u,r.rectArea.length=x,r.point.length=g,r.hemi.length=m,r.directionalShadow.length=M,r.directionalShadowMap.length=M,r.pointShadow.length=R,r.pointShadowMap.length=R,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=M,r.pointShadowMatrix.length=R,r.spotLightMatrix.length=C+P-O,r.spotLightMap.length=P,r.numSpotLightShadowsWithMaps=O,r.numLightProbes=E,H.directionalLength=y,H.pointLength=g,H.spotLength=u,H.rectAreaLength=x,H.hemiLength=m,H.numDirectionalShadows=M,H.numPointShadows=R,H.numSpotShadows=C,H.numSpotMaps=P,H.numLightProbes=E,r.version=ZA++)}function c(h,f){let d=0,p=0,v=0,y=0,g=0,u=f.matrixWorldInverse;for(let x=0,m=h.length;x<m;x++){let M=h[x];if(M.isDirectionalLight){let R=r.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),d++}else if(M.isSpotLight){let R=r.spot[v];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(u),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(u),v++}else if(M.isRectAreaLight){let R=r.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(u),a.identity(),o.copy(M.matrixWorld),o.premultiply(u),a.extractRotation(o),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let R=r.point[p];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(u),p++}else if(M.isHemisphereLight){let R=r.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(u),g++}}}return{setup:l,setupView:c,state:r}}function r_(t,e){let n=new JA(t,e),i=[],r=[];function s(){i.length=0,r.length=0}function o(f){i.push(f)}function a(f){r.push(f)}function l(f){n.setup(i,f)}function c(f){n.setupView(i,f)}return{init:s,state:{lightsArray:i,shadowsArray:r,lights:n},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function QA(t,e){let n=new WeakMap;function i(s,o=0){let a=n.get(s),l;return a===void 0?(l=new r_(t,e),n.set(s,[l])):o>=a.length?(l=new r_(t,e),a.push(l)):l=a[o],l}function r(){n=new WeakMap}return{get:i,dispose:r}}var vm=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_m=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},KA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e2=`uniform sampler2D shadow_pass;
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
}`;function t2(t,e,n){let i=new Kl,r=new lt,s=new lt,o=new si,a=new vm({depthPacking:oE}),l=new _m,c={},h=n.maxTextureSize,f={[Gs]:Vi,[Vi]:Gs,[jn]:jn},d=new as({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:KA,fragmentShader:e2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new hn;v.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Tn(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=g_;let u=this.type;this.render=function(C,P,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;let E=t.getRenderTarget(),T=t.getActiveCubeFace(),H=t.getActiveMipmapLevel(),J=t.state;J.setBlending(Bs),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let _e=u!==ts&&this.type===ts,U=u===ts&&this.type!==ts;for(let G=0,j=C.length;G<j;G++){let ne=C[G],Z=ne.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;r.copy(Z.mapSize);let Q=Z.getFrameExtents();if(r.multiply(Q),s.copy(Z.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/Q.x),r.x=s.x*Q.x,Z.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/Q.y),r.y=s.y*Q.y,Z.mapSize.y=s.y)),Z.map===null||_e===!0||U===!0){let xe=this.type!==ts?{minFilter:Ri,magFilter:Ri}:{};Z.map!==null&&Z.map.dispose(),Z.map=new ss(r.x,r.y,xe),Z.map.texture.name=ne.name+".shadowMap",Z.camera.updateProjectionMatrix()}t.setRenderTarget(Z.map),t.clear();let ue=Z.getViewportCount();for(let xe=0;xe<ue;xe++){let me=Z.getViewport(xe);o.set(s.x*me.x,s.y*me.y,s.x*me.z,s.y*me.w),J.viewport(o),Z.updateMatrices(ne,xe),i=Z.getFrustum(),M(P,O,Z.camera,ne,this.type)}Z.isPointLightShadow!==!0&&this.type===ts&&x(Z,O),Z.needsUpdate=!1}u=this.type,g.needsUpdate=!1,t.setRenderTarget(E,T,H)};function x(C,P){let O=e.update(y);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ss(r.x,r.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,t.setRenderTarget(C.mapPass),t.clear(),t.renderBufferDirect(P,null,O,d,y,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,t.setRenderTarget(C.map),t.clear(),t.renderBufferDirect(P,null,O,p,y,null)}function m(C,P,O,E){let T=null,H=O.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(H!==void 0)T=H;else if(T=O.isPointLight===!0?l:a,t.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let J=T.uuid,_e=P.uuid,U=c[J];U===void 0&&(U={},c[J]=U);let G=U[_e];G===void 0&&(G=T.clone(),U[_e]=G,P.addEventListener("dispose",R)),T=G}if(T.visible=P.visible,T.wireframe=P.wireframe,E===ts?T.side=P.shadowSide!==null?P.shadowSide:P.side:T.side=P.shadowSide!==null?P.shadowSide:f[P.side],T.alphaMap=P.alphaMap,T.alphaTest=P.alphaTest,T.map=P.map,T.clipShadows=P.clipShadows,T.clippingPlanes=P.clippingPlanes,T.clipIntersection=P.clipIntersection,T.displacementMap=P.displacementMap,T.displacementScale=P.displacementScale,T.displacementBias=P.displacementBias,T.wireframeLinewidth=P.wireframeLinewidth,T.linewidth=P.linewidth,O.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let J=t.properties.get(T);J.light=O}return T}function M(C,P,O,E,T){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&T===ts)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,C.matrixWorld);let _e=e.update(C),U=C.material;if(Array.isArray(U)){let G=_e.groups;for(let j=0,ne=G.length;j<ne;j++){let Z=G[j],Q=U[Z.materialIndex];if(Q&&Q.visible){let ue=m(C,Q,E,T);C.onBeforeShadow(t,C,P,O,_e,ue,Z),t.renderBufferDirect(O,null,_e,ue,C,Z),C.onAfterShadow(t,C,P,O,_e,ue,Z)}}}else if(U.visible){let G=m(C,U,E,T);C.onBeforeShadow(t,C,P,O,_e,G,null),t.renderBufferDirect(O,null,_e,G,C,null),C.onAfterShadow(t,C,P,O,_e,G,null)}}let J=C.children;for(let _e=0,U=J.length;_e<U;_e++)M(J[_e],P,O,E,T)}function R(C){C.target.removeEventListener("dispose",R);for(let O in c){let E=c[O],T=C.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}function n2(t,e,n){let i=n.isWebGL2;function r(){let N=!1,re=new si,be=null,mt=new si(0,0,0,0);return{setMask:function(it){be!==it&&!N&&(t.colorMask(it,it,it,it),be=it)},setLocked:function(it){N=it},setClear:function(it,sn,en,zn,dn){dn===!0&&(it*=zn,sn*=zn,en*=zn),re.set(it,sn,en,zn),mt.equals(re)===!1&&(t.clearColor(it,sn,en,zn),mt.copy(re))},reset:function(){N=!1,be=null,mt.set(-1,0,0,0)}}}function s(){let N=!1,re=null,be=null,mt=null;return{setTest:function(it){it?Rt(t.DEPTH_TEST):Qe(t.DEPTH_TEST)},setMask:function(it){re!==it&&!N&&(t.depthMask(it),re=it)},setFunc:function(it){if(be!==it){switch(it){case US:t.depthFunc(t.NEVER);break;case OS:t.depthFunc(t.ALWAYS);break;case FS:t.depthFunc(t.LESS);break;case fh:t.depthFunc(t.LEQUAL);break;case kS:t.depthFunc(t.EQUAL);break;case zS:t.depthFunc(t.GEQUAL);break;case BS:t.depthFunc(t.GREATER);break;case HS:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}be=it}},setLocked:function(it){N=it},setClear:function(it){mt!==it&&(t.clearDepth(it),mt=it)},reset:function(){N=!1,re=null,be=null,mt=null}}}function o(){let N=!1,re=null,be=null,mt=null,it=null,sn=null,en=null,zn=null,dn=null;return{setTest:function(Zt){N||(Zt?Rt(t.STENCIL_TEST):Qe(t.STENCIL_TEST))},setMask:function(Zt){re!==Zt&&!N&&(t.stencilMask(Zt),re=Zt)},setFunc:function(Zt,oi,nr){(be!==Zt||mt!==oi||it!==nr)&&(t.stencilFunc(Zt,oi,nr),be=Zt,mt=oi,it=nr)},setOp:function(Zt,oi,nr){(sn!==Zt||en!==oi||zn!==nr)&&(t.stencilOp(Zt,oi,nr),sn=Zt,en=oi,zn=nr)},setLocked:function(Zt){N=Zt},setClear:function(Zt){dn!==Zt&&(t.clearStencil(Zt),dn=Zt)},reset:function(){N=!1,re=null,be=null,mt=null,it=null,sn=null,en=null,zn=null,dn=null}}}let a=new r,l=new s,c=new o,h=new WeakMap,f=new WeakMap,d={},p={},v=new WeakMap,y=[],g=null,u=!1,x=null,m=null,M=null,R=null,C=null,P=null,O=null,E=new Dt(0,0,0),T=0,H=!1,J=null,_e=null,U=null,G=null,j=null,ne=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Q=0,ue=t.getParameter(t.VERSION);ue.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(ue)[1]),Z=Q>=1):ue.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(ue)[1]),Z=Q>=2);let xe=null,me={},q=t.getParameter(t.SCISSOR_BOX),K=t.getParameter(t.VIEWPORT),ze=new si().fromArray(q),qe=new si().fromArray(K);function Je(N,re,be,mt){let it=new Uint8Array(4),sn=t.createTexture();t.bindTexture(N,sn),t.texParameteri(N,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(N,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let en=0;en<be;en++)i&&(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)?t.texImage3D(re,0,t.RGBA,1,1,mt,0,t.RGBA,t.UNSIGNED_BYTE,it):t.texImage2D(re+en,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,it);return sn}let wt={};wt[t.TEXTURE_2D]=Je(t.TEXTURE_2D,t.TEXTURE_2D,1),wt[t.TEXTURE_CUBE_MAP]=Je(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(wt[t.TEXTURE_2D_ARRAY]=Je(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),wt[t.TEXTURE_3D]=Je(t.TEXTURE_3D,t.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Rt(t.DEPTH_TEST),l.setFunc(fh),Tt(!1),A(Fy),Rt(t.CULL_FACE),Ke(Bs);function Rt(N){d[N]!==!0&&(t.enable(N),d[N]=!0)}function Qe(N){d[N]!==!1&&(t.disable(N),d[N]=!1)}function Wt(N,re){return p[N]!==re?(t.bindFramebuffer(N,re),p[N]=re,i&&(N===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=re),N===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=re)),!0):!1}function z(N,re){let be=y,mt=!1;if(N)if(be=v.get(re),be===void 0&&(be=[],v.set(re,be)),N.isWebGLMultipleRenderTargets){let it=N.texture;if(be.length!==it.length||be[0]!==t.COLOR_ATTACHMENT0){for(let sn=0,en=it.length;sn<en;sn++)be[sn]=t.COLOR_ATTACHMENT0+sn;be.length=it.length,mt=!0}}else be[0]!==t.COLOR_ATTACHMENT0&&(be[0]=t.COLOR_ATTACHMENT0,mt=!0);else be[0]!==t.BACK&&(be[0]=t.BACK,mt=!0);mt&&(n.isWebGL2?t.drawBuffers(be):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(be))}function Kn(N){return g!==N?(t.useProgram(N),g=N,!0):!1}let tt={[vo]:t.FUNC_ADD,[_S]:t.FUNC_SUBTRACT,[MS]:t.FUNC_REVERSE_SUBTRACT};if(i)tt[Hy]=t.MIN,tt[Vy]=t.MAX;else{let N=e.get("EXT_blend_minmax");N!==null&&(tt[Hy]=N.MIN_EXT,tt[Vy]=N.MAX_EXT)}let St={[SS]:t.ZERO,[ES]:t.ONE,[wS]:t.SRC_COLOR,[Kp]:t.SRC_ALPHA,[PS]:t.SRC_ALPHA_SATURATE,[CS]:t.DST_COLOR,[TS]:t.DST_ALPHA,[bS]:t.ONE_MINUS_SRC_COLOR,[em]:t.ONE_MINUS_SRC_ALPHA,[RS]:t.ONE_MINUS_DST_COLOR,[AS]:t.ONE_MINUS_DST_ALPHA,[LS]:t.CONSTANT_COLOR,[IS]:t.ONE_MINUS_CONSTANT_COLOR,[DS]:t.CONSTANT_ALPHA,[NS]:t.ONE_MINUS_CONSTANT_ALPHA};function Ke(N,re,be,mt,it,sn,en,zn,dn,Zt){if(N===Bs){u===!0&&(Qe(t.BLEND),u=!1);return}if(u===!1&&(Rt(t.BLEND),u=!0),N!==vS){if(N!==x||Zt!==H){if((m!==vo||C!==vo)&&(t.blendEquation(t.FUNC_ADD),m=vo,C=vo),Zt)switch(N){case Pa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ky:t.blendFunc(t.ONE,t.ONE);break;case zy:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case By:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ky:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case zy:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case By:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,R=null,P=null,O=null,E.set(0,0,0),T=0,x=N,H=Zt}return}it=it||re,sn=sn||be,en=en||mt,(re!==m||it!==C)&&(t.blendEquationSeparate(tt[re],tt[it]),m=re,C=it),(be!==M||mt!==R||sn!==P||en!==O)&&(t.blendFuncSeparate(St[be],St[mt],St[sn],St[en]),M=be,R=mt,P=sn,O=en),(zn.equals(E)===!1||dn!==T)&&(t.blendColor(zn.r,zn.g,zn.b,dn),E.copy(zn),T=dn),x=N,H=!1}function ln(N,re){N.side===jn?Qe(t.CULL_FACE):Rt(t.CULL_FACE);let be=N.side===Vi;re&&(be=!be),Tt(be),N.blending===Pa&&N.transparent===!1?Ke(Bs):Ke(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),l.setFunc(N.depthFunc),l.setTest(N.depthTest),l.setMask(N.depthWrite),a.setMask(N.colorWrite);let mt=N.stencilWrite;c.setTest(mt),mt&&(c.setMask(N.stencilWriteMask),c.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),c.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),X(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Rt(t.SAMPLE_ALPHA_TO_COVERAGE):Qe(t.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(N){J!==N&&(N?t.frontFace(t.CW):t.frontFace(t.CCW),J=N)}function A(N){N!==gS?(Rt(t.CULL_FACE),N!==_e&&(N===Fy?t.cullFace(t.BACK):N===xS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Qe(t.CULL_FACE),_e=N}function S(N){N!==U&&(Z&&t.lineWidth(N),U=N)}function X(N,re,be){N?(Rt(t.POLYGON_OFFSET_FILL),(G!==re||j!==be)&&(t.polygonOffset(re,be),G=re,j=be)):Qe(t.POLYGON_OFFSET_FILL)}function fe(N){N?Rt(t.SCISSOR_TEST):Qe(t.SCISSOR_TEST)}function he(N){N===void 0&&(N=t.TEXTURE0+ne-1),xe!==N&&(t.activeTexture(N),xe=N)}function ae(N,re,be){be===void 0&&(xe===null?be=t.TEXTURE0+ne-1:be=xe);let mt=me[be];mt===void 0&&(mt={type:void 0,texture:void 0},me[be]=mt),(mt.type!==N||mt.texture!==re)&&(xe!==be&&(t.activeTexture(be),xe=be),t.bindTexture(N,re||wt[N]),mt.type=N,mt.texture=re)}function nt(){let N=me[xe];N!==void 0&&N.type!==void 0&&(t.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Ne(){try{t.compressedTexImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $e(){try{t.compressedTexImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{t.texSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{t.texSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function jt(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(){try{t.texStorage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{t.texStorage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{t.texImage2D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ce(){try{t.texImage3D.apply(t,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ze(N){ze.equals(N)===!1&&(t.scissor(N.x,N.y,N.z,N.w),ze.copy(N))}function Ht(N){qe.equals(N)===!1&&(t.viewport(N.x,N.y,N.z,N.w),qe.copy(N))}function Ot(N,re){let be=f.get(re);be===void 0&&(be=new WeakMap,f.set(re,be));let mt=be.get(N);mt===void 0&&(mt=t.getUniformBlockIndex(re,N.name),be.set(N,mt))}function bt(N,re){let mt=f.get(re).get(N);h.get(re)!==mt&&(t.uniformBlockBinding(re,mt,N.__bindingPointIndex),h.set(re,mt))}function ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),i===!0&&(t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null)),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},xe=null,me={},p={},v=new WeakMap,y=[],g=null,u=!1,x=null,m=null,M=null,R=null,C=null,P=null,O=null,E=new Dt(0,0,0),T=0,H=!1,J=null,_e=null,U=null,G=null,j=null,ze.set(0,0,t.canvas.width,t.canvas.height),qe.set(0,0,t.canvas.width,t.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:Rt,disable:Qe,bindFramebuffer:Wt,drawBuffers:z,useProgram:Kn,setBlending:Ke,setMaterial:ln,setFlipSided:Tt,setCullFace:A,setLineWidth:S,setPolygonOffset:X,setScissorTest:fe,activeTexture:he,bindTexture:ae,unbindTexture:nt,compressedTexImage2D:Ne,compressedTexImage3D:$e,texImage2D:Ae,texImage3D:Ce,updateUBOMapping:Ot,uniformBlockBinding:bt,texStorage2D:Pt,texStorage3D:Et,texSubImage2D:ct,texSubImage3D:xt,compressedTexSubImage2D:ce,compressedTexSubImage3D:jt,scissor:Ze,viewport:Ht,reset:ge}}function i2(t,e,n,i,r,s,o){let a=r.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,S){return p?new OffscreenCanvas(A,S):_h("canvas")}function y(A,S,X,fe){let he=1;if((A.width>fe||A.height>fe)&&(he=fe/Math.max(A.width,A.height)),he<1||S===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let ae=S?am:Math.floor,nt=ae(he*A.width),Ne=ae(he*A.height);f===void 0&&(f=v(nt,Ne));let $e=X?v(nt,Ne):f;return $e.width=nt,$e.height=Ne,$e.getContext("2d").drawImage(A,0,0,nt,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+nt+"x"+Ne+")."),$e}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function g(A){return Mv(A.width)&&Mv(A.height)}function u(A){return a?!1:A.wrapS!==br||A.wrapT!==br||A.minFilter!==Ri&&A.minFilter!==hr}function x(A,S){return A.generateMipmaps&&S&&A.minFilter!==Ri&&A.minFilter!==hr}function m(A){t.generateMipmap(A)}function M(A,S,X,fe,he=!1){if(a===!1)return S;if(A!==null){if(t[A]!==void 0)return t[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ae=S;if(S===t.RED&&(X===t.FLOAT&&(ae=t.R32F),X===t.HALF_FLOAT&&(ae=t.R16F),X===t.UNSIGNED_BYTE&&(ae=t.R8)),S===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(ae=t.R8UI),X===t.UNSIGNED_SHORT&&(ae=t.R16UI),X===t.UNSIGNED_INT&&(ae=t.R32UI),X===t.BYTE&&(ae=t.R8I),X===t.SHORT&&(ae=t.R16I),X===t.INT&&(ae=t.R32I)),S===t.RG&&(X===t.FLOAT&&(ae=t.RG32F),X===t.HALF_FLOAT&&(ae=t.RG16F),X===t.UNSIGNED_BYTE&&(ae=t.RG8)),S===t.RGBA){let nt=he?gh:an.getTransfer(fe);X===t.FLOAT&&(ae=t.RGBA32F),X===t.HALF_FLOAT&&(ae=t.RGBA16F),X===t.UNSIGNED_BYTE&&(ae=nt===En?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(ae=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(ae=t.RGB5_A1)}return(ae===t.R16F||ae===t.R32F||ae===t.RG16F||ae===t.RG32F||ae===t.RGBA16F||ae===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function R(A,S,X){return x(A,X)===!0||A.isFramebufferTexture&&A.minFilter!==Ri&&A.minFilter!==hr?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function C(A){return A===Ri||A===Gy||A===xp?t.NEAREST:t.LINEAR}function P(A){let S=A.target;S.removeEventListener("dispose",P),E(S),S.isVideoTexture&&h.delete(S)}function O(A){let S=A.target;S.removeEventListener("dispose",O),H(S)}function E(A){let S=i.get(A);if(S.__webglInit===void 0)return;let X=A.source,fe=d.get(X);if(fe){let he=fe[S.__cacheKey];he.usedTimes--,he.usedTimes===0&&T(A),Object.keys(fe).length===0&&d.delete(X)}i.remove(A)}function T(A){let S=i.get(A);t.deleteTexture(S.__webglTexture);let X=A.source,fe=d.get(X);delete fe[S.__cacheKey],o.memory.textures--}function H(A){let S=A.texture,X=i.get(A),fe=i.get(S);if(fe.__webglTexture!==void 0&&(t.deleteTexture(fe.__webglTexture),o.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(X.__webglFramebuffer[he]))for(let ae=0;ae<X.__webglFramebuffer[he].length;ae++)t.deleteFramebuffer(X.__webglFramebuffer[he][ae]);else t.deleteFramebuffer(X.__webglFramebuffer[he]);X.__webglDepthbuffer&&t.deleteRenderbuffer(X.__webglDepthbuffer[he])}else{if(Array.isArray(X.__webglFramebuffer))for(let he=0;he<X.__webglFramebuffer.length;he++)t.deleteFramebuffer(X.__webglFramebuffer[he]);else t.deleteFramebuffer(X.__webglFramebuffer);if(X.__webglDepthbuffer&&t.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&t.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let he=0;he<X.__webglColorRenderbuffer.length;he++)X.__webglColorRenderbuffer[he]&&t.deleteRenderbuffer(X.__webglColorRenderbuffer[he]);X.__webglDepthRenderbuffer&&t.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let he=0,ae=S.length;he<ae;he++){let nt=i.get(S[he]);nt.__webglTexture&&(t.deleteTexture(nt.__webglTexture),o.memory.textures--),i.remove(S[he])}i.remove(S),i.remove(A)}let J=0;function _e(){J=0}function U(){let A=J;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),J+=1,A}function G(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function j(A,S){let X=i.get(A);if(A.isVideoTexture&&ln(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let fe=A.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ze(X,A,S);return}}n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+S)}function ne(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){ze(X,A,S);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+S)}function Z(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){ze(X,A,S);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+S)}function Q(A,S){let X=i.get(A);if(A.version>0&&X.__version!==A.version){qe(X,A,S);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+S)}let ue={[im]:t.REPEAT,[br]:t.CLAMP_TO_EDGE,[rm]:t.MIRRORED_REPEAT},xe={[Ri]:t.NEAREST,[Gy]:t.NEAREST_MIPMAP_NEAREST,[xp]:t.NEAREST_MIPMAP_LINEAR,[hr]:t.LINEAR,[jS]:t.LINEAR_MIPMAP_NEAREST,[Zl]:t.LINEAR_MIPMAP_LINEAR},me={[lE]:t.NEVER,[pE]:t.ALWAYS,[cE]:t.LESS,[A_]:t.LEQUAL,[uE]:t.EQUAL,[fE]:t.GEQUAL,[hE]:t.GREATER,[dE]:t.NOTEQUAL};function q(A,S,X){if(X?(t.texParameteri(A,t.TEXTURE_WRAP_S,ue[S.wrapS]),t.texParameteri(A,t.TEXTURE_WRAP_T,ue[S.wrapT]),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,ue[S.wrapR]),t.texParameteri(A,t.TEXTURE_MAG_FILTER,xe[S.magFilter]),t.texParameteri(A,t.TEXTURE_MIN_FILTER,xe[S.minFilter])):(t.texParameteri(A,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(A,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),(A===t.TEXTURE_3D||A===t.TEXTURE_2D_ARRAY)&&t.texParameteri(A,t.TEXTURE_WRAP_R,t.CLAMP_TO_EDGE),(S.wrapS!==br||S.wrapT!==br)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),t.texParameteri(A,t.TEXTURE_MAG_FILTER,C(S.magFilter)),t.texParameteri(A,t.TEXTURE_MIN_FILTER,C(S.minFilter)),S.minFilter!==Ri&&S.minFilter!==hr&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(t.texParameteri(A,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(A,t.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let fe=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Ri||S.minFilter!==xp&&S.minFilter!==Zl||S.type===zs&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===jl&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||i.get(S).__currentAnisotropy)&&(t.texParameterf(A,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy)}}function K(A,S){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",P));let fe=S.source,he=d.get(fe);he===void 0&&(he={},d.set(fe,he));let ae=G(S);if(ae!==A.__cacheKey){he[ae]===void 0&&(he[ae]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,X=!0),he[ae].usedTimes++;let nt=he[A.__cacheKey];nt!==void 0&&(he[A.__cacheKey].usedTimes--,nt.usedTimes===0&&T(S)),A.__cacheKey=ae,A.__webglTexture=he[ae].texture}return X}function ze(A,S,X){let fe=t.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(fe=t.TEXTURE_2D_ARRAY),S.isData3DTexture&&(fe=t.TEXTURE_3D);let he=K(A,S),ae=S.source;n.bindTexture(fe,A.__webglTexture,t.TEXTURE0+X);let nt=i.get(ae);if(ae.version!==nt.__version||he===!0){n.activeTexture(t.TEXTURE0+X);let Ne=an.getPrimaries(an.workingColorSpace),$e=S.colorSpace===dr?null:an.getPrimaries(S.colorSpace),ct=S.colorSpace===dr||Ne===$e?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let xt=u(S)&&g(S.image)===!1,ce=y(S.image,xt,!1,r.maxTextureSize);ce=Tt(S,ce);let jt=g(ce)||a,Pt=s.convert(S.format,S.colorSpace),Et=s.convert(S.type),Ae=M(S.internalFormat,Pt,Et,S.colorSpace,S.isVideoTexture);q(fe,S,jt);let Ce,Ze=S.mipmaps,Ht=a&&S.isVideoTexture!==!0&&Ae!==w_,Ot=nt.__version===void 0||he===!0,bt=R(S,ce,jt);if(S.isDepthTexture)Ae=t.DEPTH_COMPONENT,a?S.type===zs?Ae=t.DEPTH_COMPONENT32F:S.type===ks?Ae=t.DEPTH_COMPONENT24:S.type===So?Ae=t.DEPTH24_STENCIL8:Ae=t.DEPTH_COMPONENT16:S.type===zs&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Eo&&Ae===t.DEPTH_COMPONENT&&S.type!==Ym&&S.type!==ks&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=ks,Et=s.convert(S.type)),S.format===Ua&&Ae===t.DEPTH_COMPONENT&&(Ae=t.DEPTH_STENCIL,S.type!==So&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=So,Et=s.convert(S.type))),Ot&&(Ht?n.texStorage2D(t.TEXTURE_2D,1,Ae,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,Ae,ce.width,ce.height,0,Pt,Et,null));else if(S.isDataTexture)if(Ze.length>0&&jt){Ht&&Ot&&n.texStorage2D(t.TEXTURE_2D,bt,Ae,Ze[0].width,Ze[0].height);for(let ge=0,N=Ze.length;ge<N;ge++)Ce=Ze[ge],Ht?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Pt,Et,Ce.data):n.texImage2D(t.TEXTURE_2D,ge,Ae,Ce.width,Ce.height,0,Pt,Et,Ce.data);S.generateMipmaps=!1}else Ht?(Ot&&n.texStorage2D(t.TEXTURE_2D,bt,Ae,ce.width,ce.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,ce.width,ce.height,Pt,Et,ce.data)):n.texImage2D(t.TEXTURE_2D,0,Ae,ce.width,ce.height,0,Pt,Et,ce.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ht&&Ot&&n.texStorage3D(t.TEXTURE_2D_ARRAY,bt,Ae,Ze[0].width,Ze[0].height,ce.depth);for(let ge=0,N=Ze.length;ge<N;ge++)Ce=Ze[ge],S.format!==Tr?Pt!==null?Ht?n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,ce.depth,Pt,Ce.data,0,0):n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ge,Ae,Ce.width,Ce.height,ce.depth,0,Ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?n.texSubImage3D(t.TEXTURE_2D_ARRAY,ge,0,0,0,Ce.width,Ce.height,ce.depth,Pt,Et,Ce.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ge,Ae,Ce.width,Ce.height,ce.depth,0,Pt,Et,Ce.data)}else{Ht&&Ot&&n.texStorage2D(t.TEXTURE_2D,bt,Ae,Ze[0].width,Ze[0].height);for(let ge=0,N=Ze.length;ge<N;ge++)Ce=Ze[ge],S.format!==Tr?Pt!==null?Ht?n.compressedTexSubImage2D(t.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Pt,Ce.data):n.compressedTexImage2D(t.TEXTURE_2D,ge,Ae,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Ce.width,Ce.height,Pt,Et,Ce.data):n.texImage2D(t.TEXTURE_2D,ge,Ae,Ce.width,Ce.height,0,Pt,Et,Ce.data)}else if(S.isDataArrayTexture)Ht?(Ot&&n.texStorage3D(t.TEXTURE_2D_ARRAY,bt,Ae,ce.width,ce.height,ce.depth),n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Pt,Et,ce.data)):n.texImage3D(t.TEXTURE_2D_ARRAY,0,Ae,ce.width,ce.height,ce.depth,0,Pt,Et,ce.data);else if(S.isData3DTexture)Ht?(Ot&&n.texStorage3D(t.TEXTURE_3D,bt,Ae,ce.width,ce.height,ce.depth),n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Pt,Et,ce.data)):n.texImage3D(t.TEXTURE_3D,0,Ae,ce.width,ce.height,ce.depth,0,Pt,Et,ce.data);else if(S.isFramebufferTexture){if(Ot)if(Ht)n.texStorage2D(t.TEXTURE_2D,bt,Ae,ce.width,ce.height);else{let ge=ce.width,N=ce.height;for(let re=0;re<bt;re++)n.texImage2D(t.TEXTURE_2D,re,Ae,ge,N,0,Pt,Et,null),ge>>=1,N>>=1}}else if(Ze.length>0&&jt){Ht&&Ot&&n.texStorage2D(t.TEXTURE_2D,bt,Ae,Ze[0].width,Ze[0].height);for(let ge=0,N=Ze.length;ge<N;ge++)Ce=Ze[ge],Ht?n.texSubImage2D(t.TEXTURE_2D,ge,0,0,Pt,Et,Ce):n.texImage2D(t.TEXTURE_2D,ge,Ae,Pt,Et,Ce);S.generateMipmaps=!1}else Ht?(Ot&&n.texStorage2D(t.TEXTURE_2D,bt,Ae,ce.width,ce.height),n.texSubImage2D(t.TEXTURE_2D,0,0,0,Pt,Et,ce)):n.texImage2D(t.TEXTURE_2D,0,Ae,Pt,Et,ce);x(S,jt)&&m(fe),nt.__version=ae.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function qe(A,S,X){if(S.image.length!==6)return;let fe=K(A,S),he=S.source;n.bindTexture(t.TEXTURE_CUBE_MAP,A.__webglTexture,t.TEXTURE0+X);let ae=i.get(he);if(he.version!==ae.__version||fe===!0){n.activeTexture(t.TEXTURE0+X);let nt=an.getPrimaries(an.workingColorSpace),Ne=S.colorSpace===dr?null:an.getPrimaries(S.colorSpace),$e=S.colorSpace===dr||nt===Ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let ct=S.isCompressedTexture||S.image[0].isCompressedTexture,xt=S.image[0]&&S.image[0].isDataTexture,ce=[];for(let ge=0;ge<6;ge++)!ct&&!xt?ce[ge]=y(S.image[ge],!1,!0,r.maxCubemapSize):ce[ge]=xt?S.image[ge].image:S.image[ge],ce[ge]=Tt(S,ce[ge]);let jt=ce[0],Pt=g(jt)||a,Et=s.convert(S.format,S.colorSpace),Ae=s.convert(S.type),Ce=M(S.internalFormat,Et,Ae,S.colorSpace),Ze=a&&S.isVideoTexture!==!0,Ht=ae.__version===void 0||fe===!0,Ot=R(S,jt,Pt);q(t.TEXTURE_CUBE_MAP,S,Pt);let bt;if(ct){Ze&&Ht&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ot,Ce,jt.width,jt.height);for(let ge=0;ge<6;ge++){bt=ce[ge].mipmaps;for(let N=0;N<bt.length;N++){let re=bt[N];S.format!==Tr?Et!==null?Ze?n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N,0,0,re.width,re.height,Et,re.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N,Ce,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N,0,0,re.width,re.height,Et,Ae,re.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N,Ce,re.width,re.height,0,Et,Ae,re.data)}}}else{bt=S.mipmaps,Ze&&Ht&&(bt.length>0&&Ot++,n.texStorage2D(t.TEXTURE_CUBE_MAP,Ot,Ce,ce[0].width,ce[0].height));for(let ge=0;ge<6;ge++)if(xt){Ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ce[ge].width,ce[ge].height,Et,Ae,ce[ge].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ce,ce[ge].width,ce[ge].height,0,Et,Ae,ce[ge].data);for(let N=0;N<bt.length;N++){let be=bt[N].image[ge].image;Ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N+1,0,0,be.width,be.height,Et,Ae,be.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N+1,Ce,be.width,be.height,0,Et,Ae,be.data)}}else{Ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Et,Ae,ce[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,Ce,Et,Ae,ce[ge]);for(let N=0;N<bt.length;N++){let re=bt[N];Ze?n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N+1,0,0,Et,Ae,re.image[ge]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,N+1,Ce,Et,Ae,re.image[ge])}}}x(S,Pt)&&m(t.TEXTURE_CUBE_MAP),ae.__version=he.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Je(A,S,X,fe,he,ae){let nt=s.convert(X.format,X.colorSpace),Ne=s.convert(X.type),$e=M(X.internalFormat,nt,Ne,X.colorSpace);if(!i.get(S).__hasExternalTextures){let xt=Math.max(1,S.width>>ae),ce=Math.max(1,S.height>>ae);he===t.TEXTURE_3D||he===t.TEXTURE_2D_ARRAY?n.texImage3D(he,ae,$e,xt,ce,S.depth,0,nt,Ne,null):n.texImage2D(he,ae,$e,xt,ce,0,nt,Ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,A),Ke(S)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,he,i.get(X).__webglTexture,0,St(S)):(he===t.TEXTURE_2D||he>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,fe,he,i.get(X).__webglTexture,ae),n.bindFramebuffer(t.FRAMEBUFFER,null)}function wt(A,S,X){if(t.bindRenderbuffer(t.RENDERBUFFER,A),S.depthBuffer&&!S.stencilBuffer){let fe=a===!0?t.DEPTH_COMPONENT24:t.DEPTH_COMPONENT16;if(X||Ke(S)){let he=S.depthTexture;he&&he.isDepthTexture&&(he.type===zs?fe=t.DEPTH_COMPONENT32F:he.type===ks&&(fe=t.DEPTH_COMPONENT24));let ae=St(S);Ke(S)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,fe,S.width,S.height):t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,fe,S.width,S.height)}else t.renderbufferStorage(t.RENDERBUFFER,fe,S.width,S.height);t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.RENDERBUFFER,A)}else if(S.depthBuffer&&S.stencilBuffer){let fe=St(S);X&&Ke(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,fe,t.DEPTH24_STENCIL8,S.width,S.height):Ke(S)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,fe,t.DEPTH24_STENCIL8,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,t.DEPTH_STENCIL,S.width,S.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.RENDERBUFFER,A)}else{let fe=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let he=0;he<fe.length;he++){let ae=fe[he],nt=s.convert(ae.format,ae.colorSpace),Ne=s.convert(ae.type),$e=M(ae.internalFormat,nt,Ne,ae.colorSpace),ct=St(S);X&&Ke(S)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ct,$e,S.width,S.height):Ke(S)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ct,$e,S.width,S.height):t.renderbufferStorage(t.RENDERBUFFER,$e,S.width,S.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Rt(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);let fe=i.get(S.depthTexture).__webglTexture,he=St(S);if(S.depthTexture.format===Eo)Ke(S)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,fe,0,he):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,fe,0);else if(S.depthTexture.format===Ua)Ke(S)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,fe,0,he):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function Qe(A){let S=i.get(A),X=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Rt(S.__webglFramebuffer,A)}else if(X){S.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer[fe]),S.__webglDepthbuffer[fe]=t.createRenderbuffer(),wt(S.__webglDepthbuffer[fe],A,!1)}else n.bindFramebuffer(t.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=t.createRenderbuffer(),wt(S.__webglDepthbuffer,A,!1);n.bindFramebuffer(t.FRAMEBUFFER,null)}function Wt(A,S,X){let fe=i.get(A);S!==void 0&&Je(fe.__webglFramebuffer,A,A.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&Qe(A)}function z(A){let S=A.texture,X=i.get(A),fe=i.get(S);A.addEventListener("dispose",O),A.isWebGLMultipleRenderTargets!==!0&&(fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture()),fe.__version=S.version,o.memory.textures++);let he=A.isWebGLCubeRenderTarget===!0,ae=A.isWebGLMultipleRenderTargets===!0,nt=g(A)||a;if(he){X.__webglFramebuffer=[];for(let Ne=0;Ne<6;Ne++)if(a&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[Ne]=[];for(let $e=0;$e<S.mipmaps.length;$e++)X.__webglFramebuffer[Ne][$e]=t.createFramebuffer()}else X.__webglFramebuffer[Ne]=t.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)X.__webglFramebuffer[Ne]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(ae)if(r.drawBuffers){let Ne=A.texture;for(let $e=0,ct=Ne.length;$e<ct;$e++){let xt=i.get(Ne[$e]);xt.__webglTexture===void 0&&(xt.__webglTexture=t.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&A.samples>0&&Ke(A)===!1){let Ne=ae?S:[S];X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let $e=0;$e<Ne.length;$e++){let ct=Ne[$e];X.__webglColorRenderbuffer[$e]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[$e]);let xt=s.convert(ct.format,ct.colorSpace),ce=s.convert(ct.type),jt=M(ct.internalFormat,xt,ce,ct.colorSpace,A.isXRRenderTarget===!0),Pt=St(A);t.renderbufferStorageMultisample(t.RENDERBUFFER,Pt,jt,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+$e,t.RENDERBUFFER,X.__webglColorRenderbuffer[$e])}t.bindRenderbuffer(t.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),wt(X.__webglDepthRenderbuffer,A,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(he){n.bindTexture(t.TEXTURE_CUBE_MAP,fe.__webglTexture),q(t.TEXTURE_CUBE_MAP,S,nt);for(let Ne=0;Ne<6;Ne++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let $e=0;$e<S.mipmaps.length;$e++)Je(X.__webglFramebuffer[Ne][$e],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,$e);else Je(X.__webglFramebuffer[Ne],A,S,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0);x(S,nt)&&m(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(ae){let Ne=A.texture;for(let $e=0,ct=Ne.length;$e<ct;$e++){let xt=Ne[$e],ce=i.get(xt);n.bindTexture(t.TEXTURE_2D,ce.__webglTexture),q(t.TEXTURE_2D,xt,nt),Je(X.__webglFramebuffer,A,xt,t.COLOR_ATTACHMENT0+$e,t.TEXTURE_2D,0),x(xt,nt)&&m(t.TEXTURE_2D)}n.unbindTexture()}else{let Ne=t.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(a?Ne=A.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),n.bindTexture(Ne,fe.__webglTexture),q(Ne,S,nt),a&&S.mipmaps&&S.mipmaps.length>0)for(let $e=0;$e<S.mipmaps.length;$e++)Je(X.__webglFramebuffer[$e],A,S,t.COLOR_ATTACHMENT0,Ne,$e);else Je(X.__webglFramebuffer,A,S,t.COLOR_ATTACHMENT0,Ne,0);x(S,nt)&&m(Ne),n.unbindTexture()}A.depthBuffer&&Qe(A)}function Kn(A){let S=g(A)||a,X=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let fe=0,he=X.length;fe<he;fe++){let ae=X[fe];if(x(ae,S)){let nt=A.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:t.TEXTURE_2D,Ne=i.get(ae).__webglTexture;n.bindTexture(nt,Ne),m(nt),n.unbindTexture()}}}function tt(A){if(a&&A.samples>0&&Ke(A)===!1){let S=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],X=A.width,fe=A.height,he=t.COLOR_BUFFER_BIT,ae=[],nt=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ne=i.get(A),$e=A.isWebGLMultipleRenderTargets===!0;if($e)for(let ct=0;ct<S.length;ct++)n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let ct=0;ct<S.length;ct++){ae.push(t.COLOR_ATTACHMENT0+ct),A.depthBuffer&&ae.push(nt);let xt=Ne.__ignoreDepthValues!==void 0?Ne.__ignoreDepthValues:!1;if(xt===!1&&(A.depthBuffer&&(he|=t.DEPTH_BUFFER_BIT),A.stencilBuffer&&(he|=t.STENCIL_BUFFER_BIT)),$e&&t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[ct]),xt===!0&&(t.invalidateFramebuffer(t.READ_FRAMEBUFFER,[nt]),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[nt])),$e){let ce=i.get(S[ct]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ce,0)}t.blitFramebuffer(0,0,X,fe,0,0,X,fe,he,t.NEAREST),c&&t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ae)}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),$e)for(let ct=0;ct<S.length;ct++){n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.RENDERBUFFER,Ne.__webglColorRenderbuffer[ct]);let xt=i.get(S[ct]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ne.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ct,t.TEXTURE_2D,xt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}}function St(A){return Math.min(r.maxSamples,A.samples)}function Ke(A){let S=i.get(A);return a&&A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ln(A){let S=o.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Tt(A,S){let X=A.colorSpace,fe=A.format,he=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===sm||X!==rs&&X!==dr&&(an.getTransfer(X)===En?a===!1?e.has("EXT_sRGB")===!0&&fe===Tr?(A.format=sm,A.minFilter=hr,A.generateMipmaps=!1):S=Mh.sRGBToLinear(S):(fe!==Tr||he!==Vs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}this.allocateTextureUnit=U,this.resetTextureUnits=_e,this.setTexture2D=j,this.setTexture2DArray=ne,this.setTexture3D=Z,this.setTextureCube=Q,this.rebindTextures=Wt,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Kn,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=Ke}function r2(t,e,n){let i=n.isWebGL2;function r(s,o=dr){let a,l=an.getTransfer(o);if(s===Vs)return t.UNSIGNED_BYTE;if(s===v_)return t.UNSIGNED_SHORT_4_4_4_4;if(s===__)return t.UNSIGNED_SHORT_5_5_5_1;if(s===JS)return t.BYTE;if(s===QS)return t.SHORT;if(s===Ym)return t.UNSIGNED_SHORT;if(s===y_)return t.INT;if(s===ks)return t.UNSIGNED_INT;if(s===zs)return t.FLOAT;if(s===jl)return i?t.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(s===KS)return t.ALPHA;if(s===Tr)return t.RGBA;if(s===eE)return t.LUMINANCE;if(s===tE)return t.LUMINANCE_ALPHA;if(s===Eo)return t.DEPTH_COMPONENT;if(s===Ua)return t.DEPTH_STENCIL;if(s===sm)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(s===nE)return t.RED;if(s===M_)return t.RED_INTEGER;if(s===iE)return t.RG;if(s===S_)return t.RG_INTEGER;if(s===E_)return t.RGBA_INTEGER;if(s===yp||s===vp||s===_p||s===Mp)if(l===En)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(s===yp)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===vp)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===_p)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Mp)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(s===yp)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===vp)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===_p)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Mp)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Wy||s===Xy||s===Yy||s===qy)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(s===Wy)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Xy)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Yy)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qy)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===w_)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===$y||s===Zy)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(s===$y)return l===En?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(s===Zy)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===jy||s===Jy||s===Qy||s===Ky||s===ev||s===tv||s===nv||s===iv||s===rv||s===sv||s===ov||s===av||s===lv||s===cv)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(s===jy)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Jy)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Qy)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Ky)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ev)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===tv)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===nv)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===iv)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===rv)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sv)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===ov)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===av)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===lv)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cv)return l===En?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Sp||s===uv||s===hv)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(s===Sp)return l===En?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===uv)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===hv)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===rE||s===dv||s===fv||s===pv)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(s===Sp)return a.COMPRESSED_RED_RGTC1_EXT;if(s===dv)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===fv)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pv)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===So?i?t.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):t[s]!==void 0?t[s]:null}return{convert:r}}var Mm=class extends tr{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},is=class extends Ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},s2={type:"move"},Yl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=n.getJointPose(y,i),u=this._getHandJoint(c,y);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(s2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new is;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Sm=class extends Ws{constructor(e,n){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,v=null,y=n.getContextAttributes(),g=null,u=null,x=[],m=[],M=new lt,R=null,C=new tr;C.layers.enable(1),C.viewport=new si;let P=new tr;P.layers.enable(2),P.viewport=new si;let O=[C,P],E=new Mm;E.layers.enable(1),E.layers.enable(2);let T=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let K=x[q];return K===void 0&&(K=new Yl,x[q]=K),K.getTargetRaySpace()},this.getControllerGrip=function(q){let K=x[q];return K===void 0&&(K=new Yl,x[q]=K),K.getGripSpace()},this.getHand=function(q){let K=x[q];return K===void 0&&(K=new Yl,x[q]=K),K.getHandSpace()};function J(q){let K=m.indexOf(q.inputSource);if(K===-1)return;let ze=x[K];ze!==void 0&&(ze.update(q.inputSource,q.frame,c||o),ze.dispatchEvent({type:q.type,data:q.inputSource}))}function _e(){r.removeEventListener("select",J),r.removeEventListener("selectstart",J),r.removeEventListener("selectend",J),r.removeEventListener("squeeze",J),r.removeEventListener("squeezestart",J),r.removeEventListener("squeezeend",J),r.removeEventListener("end",_e),r.removeEventListener("inputsourceschange",U);for(let q=0;q<x.length;q++){let K=m[q];K!==null&&(m[q]=null,x[q].disconnect(K))}T=null,H=null,e.setRenderTarget(g),p=null,d=null,f=null,r=null,u=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(M.width,M.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",J),r.addEventListener("selectstart",J),r.addEventListener("selectend",J),r.addEventListener("squeeze",J),r.addEventListener("squeezestart",J),r.addEventListener("squeezeend",J),r.addEventListener("end",_e),r.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(M),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let K={antialias:r.renderState.layers===void 0?y.antialias:!0,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,n,K),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),u=new ss(p.framebufferWidth,p.framebufferHeight,{format:Tr,type:Vs,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil})}else{let K=null,ze=null,qe=null;y.depth&&(qe=y.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,K=y.stencil?Ua:Eo,ze=y.stencil?So:ks);let Je={colorFormat:n.RGBA8,depthFormat:qe,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Je),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),u=new ss(d.textureWidth,d.textureHeight,{format:Tr,type:Vs,depthTexture:new Ph(d.textureWidth,d.textureHeight,ze,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0});let wt=e.properties.get(u);wt.__ignoreDepthValues=d.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),me.setContext(r),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function U(q){for(let K=0;K<q.removed.length;K++){let ze=q.removed[K],qe=m.indexOf(ze);qe>=0&&(m[qe]=null,x[qe].disconnect(ze))}for(let K=0;K<q.added.length;K++){let ze=q.added[K],qe=m.indexOf(ze);if(qe===-1){for(let wt=0;wt<x.length;wt++)if(wt>=m.length){m.push(ze),qe=wt;break}else if(m[wt]===null){m[wt]=ze,qe=wt;break}if(qe===-1)break}let Je=x[qe];Je&&Je.connect(ze)}}let G=new w,j=new w;function ne(q,K,ze){G.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(ze.matrixWorld);let qe=G.distanceTo(j),Je=K.projectionMatrix.elements,wt=ze.projectionMatrix.elements,Rt=Je[14]/(Je[10]-1),Qe=Je[14]/(Je[10]+1),Wt=(Je[9]+1)/Je[5],z=(Je[9]-1)/Je[5],Kn=(Je[8]-1)/Je[0],tt=(wt[8]+1)/wt[0],St=Rt*Kn,Ke=Rt*tt,ln=qe/(-Kn+tt),Tt=ln*-Kn;K.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(Tt),q.translateZ(ln),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert();let A=Rt+ln,S=Qe+ln,X=St-Tt,fe=Ke+(qe-Tt),he=Wt*Qe/S*A,ae=z*Qe/S*A;q.projectionMatrix.makePerspective(X,fe,he,ae,A,S),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}function Z(q,K){K===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(K.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;E.near=P.near=C.near=q.near,E.far=P.far=C.far=q.far,(T!==E.near||H!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),T=E.near,H=E.far);let K=q.parent,ze=E.cameras;Z(E,K);for(let qe=0;qe<ze.length;qe++)Z(ze[qe],K);ze.length===2?ne(E,C,P):E.projectionMatrix.copy(C.projectionMatrix),Q(q,E,K)};function Q(q,K,ze){ze===null?q.matrix.copy(K.matrixWorld):(q.matrix.copy(ze.matrixWorld),q.matrix.invert(),q.matrix.multiply(K.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(K.projectionMatrix),q.projectionMatrixInverse.copy(K.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=om*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)};let ue=null;function xe(q,K){if(h=K.getViewerPose(c||o),v=K,h!==null){let ze=h.views;p!==null&&(e.setRenderTargetFramebuffer(u,p.framebuffer),e.setRenderTarget(u));let qe=!1;ze.length!==E.cameras.length&&(E.cameras.length=0,qe=!0);for(let Je=0;Je<ze.length;Je++){let wt=ze[Je],Rt=null;if(p!==null)Rt=p.getViewport(wt);else{let Wt=f.getViewSubImage(d,wt);Rt=Wt.viewport,Je===0&&(e.setRenderTargetTextures(u,Wt.colorTexture,d.ignoreDepthValues?void 0:Wt.depthStencilTexture),e.setRenderTarget(u))}let Qe=O[Je];Qe===void 0&&(Qe=new tr,Qe.layers.enable(Je),Qe.viewport=new si,O[Je]=Qe),Qe.matrix.fromArray(wt.transform.matrix),Qe.matrix.decompose(Qe.position,Qe.quaternion,Qe.scale),Qe.projectionMatrix.fromArray(wt.projectionMatrix),Qe.projectionMatrixInverse.copy(Qe.projectionMatrix).invert(),Qe.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),Je===0&&(E.matrix.copy(Qe.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),qe===!0&&E.cameras.push(Qe)}}for(let ze=0;ze<x.length;ze++){let qe=m[ze],Je=x[ze];qe!==null&&Je!==void 0&&Je.update(qe,K,c||o)}ue&&ue(q,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null}let me=new L_;me.setAnimationLoop(xe),this.setAnimationLoop=function(q){ue=q},this.dispose=function(){}}};function o2(t,e){function n(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,P_(t)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function r(g,u,x,m,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(g,u):u.isMeshToonMaterial?(s(g,u),f(g,u)):u.isMeshPhongMaterial?(s(g,u),h(g,u)):u.isMeshStandardMaterial?(s(g,u),d(g,u),u.isMeshPhysicalMaterial&&p(g,u,M)):u.isMeshMatcapMaterial?(s(g,u),v(g,u)):u.isMeshDepthMaterial?s(g,u):u.isMeshDistanceMaterial?(s(g,u),y(g,u)):u.isMeshNormalMaterial?s(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,x,m):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,n(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Vi&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,n(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Vi&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,n(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,n(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let x=e.get(u).envMap;if(x&&(g.envMap.value=x,g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap){g.lightMap.value=u.lightMap;let m=t._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=u.lightMapIntensity*m,n(u.lightMap,g.lightMapTransform)}u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,x,m){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*x,g.scale.value=m*.5,u.map&&(g.map.value=u.map,n(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,n(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,n(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function d(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,g.roughnessMapTransform)),e.get(u).envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function p(g,u,x){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Vi&&g.clearcoatNormalScale.value.negate())),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function y(g,u){let x=e.get(u).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function a2(t,e,n,i){let r={},s={},o=[],a=n.isWebGL2?t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(x,m){let M=m.program;i.uniformBlockBinding(x,M)}function c(x,m){let M=r[x.id];M===void 0&&(v(x),M=h(x),r[x.id]=M,x.addEventListener("dispose",g));let R=m.program;i.updateUBOMapping(x,R);let C=e.render.frame;s[x.id]!==C&&(d(x),s[x.id]=C)}function h(x){let m=f();x.__bindingPointIndex=m;let M=t.createBuffer(),R=x.__size,C=x.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,R,C),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,m,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let m=r[x.id],M=x.uniforms,R=x.__cache;t.bindBuffer(t.UNIFORM_BUFFER,m);for(let C=0,P=M.length;C<P;C++){let O=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,T=O.length;E<T;E++){let H=O[E];if(p(H,C,E,R)===!0){let J=H.__offset,_e=Array.isArray(H.value)?H.value:[H.value],U=0;for(let G=0;G<_e.length;G++){let j=_e[G],ne=y(j);typeof j=="number"||typeof j=="boolean"?(H.__data[0]=j,t.bufferSubData(t.UNIFORM_BUFFER,J+U,H.__data)):j.isMatrix3?(H.__data[0]=j.elements[0],H.__data[1]=j.elements[1],H.__data[2]=j.elements[2],H.__data[3]=0,H.__data[4]=j.elements[3],H.__data[5]=j.elements[4],H.__data[6]=j.elements[5],H.__data[7]=0,H.__data[8]=j.elements[6],H.__data[9]=j.elements[7],H.__data[10]=j.elements[8],H.__data[11]=0):(j.toArray(H.__data,U),U+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,J,H.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(x,m,M,R){let C=x.value,P=m+"_"+M;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{let O=R[P];if(typeof C=="number"||typeof C=="boolean"){if(O!==C)return R[P]=C,!0}else if(O.equals(C)===!1)return O.copy(C),!0}return!1}function v(x){let m=x.uniforms,M=0,R=16;for(let P=0,O=m.length;P<O;P++){let E=Array.isArray(m[P])?m[P]:[m[P]];for(let T=0,H=E.length;T<H;T++){let J=E[T],_e=Array.isArray(J.value)?J.value:[J.value];for(let U=0,G=_e.length;U<G;U++){let j=_e[U],ne=y(j),Z=M%R;Z!==0&&R-Z<ne.boundary&&(M+=R-Z),J.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=M,M+=ne.storage}}}let C=M%R;return C>0&&(M+=R-C),x.__size=M,x.__cache={},this}function y(x){let m={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(m.boundary=4,m.storage=4):x.isVector2?(m.boundary=8,m.storage=8):x.isVector3||x.isColor?(m.boundary=16,m.storage=12):x.isVector4?(m.boundary=16,m.storage=16):x.isMatrix3?(m.boundary=48,m.storage=48):x.isMatrix4?(m.boundary=64,m.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),m}function g(x){let m=x.target;m.removeEventListener("dispose",g);let M=o.indexOf(m.__bindingPointIndex);o.splice(M,1),t.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function u(){for(let x in r)t.deleteBuffer(r[x]);o=[],r={},s={}}return{bind:l,update:c,dispose:u}}var ec=class{constructor(e={}){let{canvas:n=gE(),context:i=null,depth:r=!0,stencil:s=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=o;let p=new Uint32Array(4),v=new Int32Array(4),y=null,g=null,u=[],x=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this._useLegacyLights=!1,this.toneMapping=Hs,this.toneMappingExposure=1;let m=this,M=!1,R=0,C=0,P=null,O=-1,E=null,T=new si,H=new si,J=null,_e=new Dt(0),U=0,G=n.width,j=n.height,ne=1,Z=null,Q=null,ue=new si(0,0,G,j),xe=new si(0,0,G,j),me=!1,q=new Kl,K=!1,ze=!1,qe=null,Je=new Un,wt=new lt,Rt=new w,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Wt(){return P===null?ne:1}let z=i;function Kn(b,F){for(let W=0;W<b.length;W++){let Y=b[W],V=n.getContext(Y,F);if(V!==null)return V}return null}try{let b={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r160"),n.addEventListener("webglcontextlost",ge,!1),n.addEventListener("webglcontextrestored",N,!1),n.addEventListener("webglcontextcreationerror",re,!1),z===null){let F=["webgl2","webgl","experimental-webgl"];if(m.isWebGL1Renderer===!0&&F.shift(),z=Kn(F,b),z===null)throw Kn(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&z instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),z.getShaderPrecisionFormat===void 0&&(z.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let tt,St,Ke,ln,Tt,A,S,X,fe,he,ae,nt,Ne,$e,ct,xt,ce,jt,Pt,Et,Ae,Ce,Ze,Ht;function Ot(){tt=new TT(z),St=new _T(z,tt,e),tt.init(St),Ce=new r2(z,tt,St),Ke=new n2(z,tt,St),ln=new RT(z),Tt=new WA,A=new i2(z,tt,Ke,Tt,St,Ce,ln),S=new ST(m),X=new bT(m),fe=new FE(z,St),Ze=new yT(z,tt,fe,St),he=new AT(z,fe,ln,Ze),ae=new DT(z,he,fe,ln),Pt=new IT(z,St,A),xt=new MT(Tt),nt=new GA(m,S,X,tt,St,Ze,xt),Ne=new o2(m,Tt),$e=new YA,ct=new QA(tt,St),jt=new xT(m,S,X,Ke,ae,d,l),ce=new t2(m,ae,St),Ht=new a2(z,ln,St,Ke),Et=new vT(z,tt,ln,St),Ae=new CT(z,tt,ln,St),ln.programs=nt.programs,m.capabilities=St,m.extensions=tt,m.properties=Tt,m.renderLists=$e,m.shadowMap=ce,m.state=Ke,m.info=ln}Ot();let bt=new Sm(m,z);this.xr=bt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=tt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=tt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(b){b!==void 0&&(ne=b,this.setSize(G,j,!1))},this.getSize=function(b){return b.set(G,j)},this.setSize=function(b,F,W=!0){if(bt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=b,j=F,n.width=Math.floor(b*ne),n.height=Math.floor(F*ne),W===!0&&(n.style.width=b+"px",n.style.height=F+"px"),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(G*ne,j*ne).floor()},this.setDrawingBufferSize=function(b,F,W){G=b,j=F,ne=W,n.width=Math.floor(b*W),n.height=Math.floor(F*W),this.setViewport(0,0,b,F)},this.getCurrentViewport=function(b){return b.copy(T)},this.getViewport=function(b){return b.copy(ue)},this.setViewport=function(b,F,W,Y){b.isVector4?ue.set(b.x,b.y,b.z,b.w):ue.set(b,F,W,Y),Ke.viewport(T.copy(ue).multiplyScalar(ne).floor())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,F,W,Y){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,F,W,Y),Ke.scissor(H.copy(xe).multiplyScalar(ne).floor())},this.getScissorTest=function(){return me},this.setScissorTest=function(b){Ke.setScissorTest(me=b)},this.setOpaqueSort=function(b){Z=b},this.setTransparentSort=function(b){Q=b},this.getClearColor=function(b){return b.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(b=!0,F=!0,W=!0){let Y=0;if(b){let V=!1;if(P!==null){let He=P.texture.format;V=He===E_||He===S_||He===M_}if(V){let He=P.texture.type,st=He===Vs||He===ks||He===Ym||He===So||He===v_||He===__,ft=jt.getClearColor(),vt=jt.getClearAlpha(),At=ft.r,_t=ft.g,Ct=ft.b;st?(p[0]=At,p[1]=_t,p[2]=Ct,p[3]=vt,z.clearBufferuiv(z.COLOR,0,p)):(v[0]=At,v[1]=_t,v[2]=Ct,v[3]=vt,z.clearBufferiv(z.COLOR,0,v))}else Y|=z.COLOR_BUFFER_BIT}F&&(Y|=z.DEPTH_BUFFER_BIT),W&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",ge,!1),n.removeEventListener("webglcontextrestored",N,!1),n.removeEventListener("webglcontextcreationerror",re,!1),$e.dispose(),ct.dispose(),Tt.dispose(),S.dispose(),X.dispose(),ae.dispose(),Ze.dispose(),Ht.dispose(),nt.dispose(),bt.dispose(),bt.removeEventListener("sessionstart",dn),bt.removeEventListener("sessionend",Zt),qe&&(qe.dispose(),qe=null),oi.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function N(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let b=ln.autoReset,F=ce.enabled,W=ce.autoUpdate,Y=ce.needsUpdate,V=ce.type;Ot(),ln.autoReset=b,ce.enabled=F,ce.autoUpdate=W,ce.needsUpdate=Y,ce.type=V}function re(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function be(b){let F=b.target;F.removeEventListener("dispose",be),mt(F)}function mt(b){it(b),Tt.remove(b)}function it(b){let F=Tt.get(b).programs;F!==void 0&&(F.forEach(function(W){nt.releaseProgram(W)}),b.isShaderMaterial&&nt.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,W,Y,V,He){F===null&&(F=Qe);let st=V.isMesh&&V.matrixWorld.determinant()<0,ft=lc(b,F,W,Y,V);Ke.setMaterial(Y,st);let vt=W.index,At=1;if(Y.wireframe===!0){if(vt=he.getWireframeAttribute(W),vt===void 0)return;At=2}let _t=W.drawRange,Ct=W.attributes.position,An=_t.start*At,Li=(_t.start+_t.count)*At;He!==null&&(An=Math.max(An,He.start*At),Li=Math.min(Li,(He.start+He.count)*At)),vt!==null?(An=Math.max(An,0),Li=Math.min(Li,vt.count)):Ct!=null&&(An=Math.max(An,0),Li=Math.min(Li,Ct.count));let Bn=Li-An;if(Bn<0||Bn===1/0)return;Ze.setup(V,Y,ft,W,vt);let fr,fn=Et;if(vt!==null&&(fr=fe.get(vt),fn=Ae,fn.setIndex(fr)),V.isMesh)Y.wireframe===!0?(Ke.setLineWidth(Y.wireframeLinewidth*Wt()),fn.setMode(z.LINES)):fn.setMode(z.TRIANGLES);else if(V.isLine){let Lt=Y.linewidth;Lt===void 0&&(Lt=1),Ke.setLineWidth(Lt*Wt()),V.isLineSegments?fn.setMode(z.LINES):V.isLineLoop?fn.setMode(z.LINE_LOOP):fn.setMode(z.LINE_STRIP)}else V.isPoints?fn.setMode(z.POINTS):V.isSprite&&fn.setMode(z.TRIANGLES);if(V.isBatchedMesh)fn.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)fn.renderInstances(An,Bn,V.count);else if(W.isInstancedBufferGeometry){let Lt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ya=Math.min(W.instanceCount,Lt);fn.renderInstances(An,Bn,Ya)}else fn.render(An,Bn)};function sn(b,F,W){b.transparent===!0&&b.side===jn&&b.forceSinglePass===!1?(b.side=Vi,b.needsUpdate=!0,No(b,F,W),b.side=Gs,b.needsUpdate=!0,No(b,F,W),b.side=jn):No(b,F,W)}this.compile=function(b,F,W=null){W===null&&(W=b),g=ct.get(W),g.init(),x.push(g),W.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),b!==W&&b.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights(m._useLegacyLights);let Y=new Set;return b.traverse(function(V){let He=V.material;if(He)if(Array.isArray(He))for(let st=0;st<He.length;st++){let ft=He[st];sn(ft,W,V),Y.add(ft)}else sn(He,W,V),Y.add(He)}),x.pop(),g=null,Y},this.compileAsync=function(b,F,W=null){let Y=this.compile(b,F,W);return new Promise(V=>{function He(){if(Y.forEach(function(st){Tt.get(st).currentProgram.isReady()&&Y.delete(st)}),Y.size===0){V(b);return}setTimeout(He,10)}tt.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let en=null;function zn(b){en&&en(b)}function dn(){oi.stop()}function Zt(){oi.start()}let oi=new L_;oi.setAnimationLoop(zn),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(b){en=b,bt.setAnimationLoop(b),b===null?oi.stop():oi.start()},bt.addEventListener("sessionstart",dn),bt.addEventListener("sessionend",Zt),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(F),F=bt.getCamera()),b.isScene===!0&&b.onBeforeRender(m,b,F,P),g=ct.get(b,x.length),g.init(),x.push(g),Je.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),q.setFromProjectionMatrix(Je),ze=this.localClippingEnabled,K=xt.init(this.clippingPlanes,ze),y=$e.get(b,u.length),y.init(),u.push(y),nr(b,F,0,m.sortObjects),y.finish(),m.sortObjects===!0&&y.sort(Z,Q),this.info.render.frame++,K===!0&&xt.beginShadows();let W=g.state.shadowsArray;if(ce.render(W,b,F),K===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset(),jt.render(y,b),g.setupLights(m._useLegacyLights),F.isArrayCamera){let Y=F.cameras;for(let V=0,He=Y.length;V<He;V++){let st=Y[V];$s(y,b,st,st.viewport)}}else $s(y,b,F);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(m,b,F),Ze.resetDefaultState(),O=-1,E=null,x.pop(),x.length>0?g=x[x.length-1]:g=null,u.pop(),u.length>0?y=u[u.length-1]:y=null};function nr(b,F,W,Y){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)g.pushLight(b),b.castShadow&&g.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||q.intersectsSprite(b)){Y&&Rt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Je);let st=ae.update(b),ft=b.material;ft.visible&&y.push(b,st,ft,W,Rt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||q.intersectsObject(b))){let st=ae.update(b),ft=b.material;if(Y&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Rt.copy(b.boundingSphere.center)):(st.boundingSphere===null&&st.computeBoundingSphere(),Rt.copy(st.boundingSphere.center)),Rt.applyMatrix4(b.matrixWorld).applyMatrix4(Je)),Array.isArray(ft)){let vt=st.groups;for(let At=0,_t=vt.length;At<_t;At++){let Ct=vt[At],An=ft[Ct.materialIndex];An&&An.visible&&y.push(b,st,An,W,Rt.z,Ct)}}else ft.visible&&y.push(b,st,ft,W,Rt.z,null)}}let He=b.children;for(let st=0,ft=He.length;st<ft;st++)nr(He[st],F,W,Y)}function $s(b,F,W,Y){let V=b.opaque,He=b.transmissive,st=b.transparent;g.setupLightsView(W),K===!0&&xt.setGlobalState(m.clippingPlanes,W),He.length>0&&Do(V,He,F,W),Y&&Ke.viewport(T.copy(Y)),V.length>0&&Pr(V,F,W),He.length>0&&Pr(He,F,W),st.length>0&&Pr(st,F,W),Ke.buffers.depth.setTest(!0),Ke.buffers.depth.setMask(!0),Ke.buffers.color.setMask(!0),Ke.setPolygonOffset(!1)}function Do(b,F,W,Y){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;let He=St.isWebGL2;qe===null&&(qe=new ss(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")?jl:Vs,minFilter:Zl,samples:He?4:0})),m.getDrawingBufferSize(wt),He?qe.setSize(wt.x,wt.y):qe.setSize(am(wt.x),am(wt.y));let st=m.getRenderTarget();m.setRenderTarget(qe),m.getClearColor(_e),U=m.getClearAlpha(),U<1&&m.setClearColor(16777215,.5),m.clear();let ft=m.toneMapping;m.toneMapping=Hs,Pr(b,W,Y),A.updateMultisampleRenderTarget(qe),A.updateRenderTargetMipmap(qe);let vt=!1;for(let At=0,_t=F.length;At<_t;At++){let Ct=F[At],An=Ct.object,Li=Ct.geometry,Bn=Ct.material,fr=Ct.group;if(Bn.side===jn&&An.layers.test(Y.layers)){let fn=Bn.side;Bn.side=Vi,Bn.needsUpdate=!0,Zs(An,W,Y,Li,Bn,fr),Bn.side=fn,Bn.needsUpdate=!0,vt=!0}}vt===!0&&(A.updateMultisampleRenderTarget(qe),A.updateRenderTargetMipmap(qe)),m.setRenderTarget(st),m.setClearColor(_e,U),m.toneMapping=ft}function Pr(b,F,W){let Y=F.isScene===!0?F.overrideMaterial:null;for(let V=0,He=b.length;V<He;V++){let st=b[V],ft=st.object,vt=st.geometry,At=Y===null?st.material:Y,_t=st.group;ft.layers.test(W.layers)&&Zs(ft,F,W,vt,At,_t)}}function Zs(b,F,W,Y,V,He){b.onBeforeRender(m,F,W,Y,V,He),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(m,F,W,Y,b,He),V.transparent===!0&&V.side===jn&&V.forceSinglePass===!1?(V.side=Vi,V.needsUpdate=!0,m.renderBufferDirect(W,F,Y,V,b,He),V.side=Gs,V.needsUpdate=!0,m.renderBufferDirect(W,F,Y,V,b,He),V.side=jn):m.renderBufferDirect(W,F,Y,V,b,He),b.onAfterRender(m,F,W,Y,V,He)}function No(b,F,W){F.isScene!==!0&&(F=Qe);let Y=Tt.get(b),V=g.state.lights,He=g.state.shadowsArray,st=V.state.version,ft=nt.getParameters(b,V.state,He,F,W),vt=nt.getProgramCacheKey(ft),At=Y.programs;Y.environment=b.isMeshStandardMaterial?F.environment:null,Y.fog=F.fog,Y.envMap=(b.isMeshStandardMaterial?X:S).get(b.envMap||Y.environment),At===void 0&&(b.addEventListener("dispose",be),At=new Map,Y.programs=At);let _t=At.get(vt);if(_t!==void 0){if(Y.currentProgram===_t&&Y.lightsStateVersion===st)return Xa(b,ft),_t}else ft.uniforms=nt.getUniforms(b),b.onBuild(W,ft,m),b.onBeforeCompile(ft,m),_t=nt.acquireProgram(ft,vt),At.set(vt,_t),Y.uniforms=ft.uniforms;let Ct=Y.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ct.clippingPlanes=xt.uniform),Xa(b,ft),Y.needsLights=qh(b),Y.lightsStateVersion=st,Y.needsLights&&(Ct.ambientLightColor.value=V.state.ambient,Ct.lightProbe.value=V.state.probe,Ct.directionalLights.value=V.state.directional,Ct.directionalLightShadows.value=V.state.directionalShadow,Ct.spotLights.value=V.state.spot,Ct.spotLightShadows.value=V.state.spotShadow,Ct.rectAreaLights.value=V.state.rectArea,Ct.ltc_1.value=V.state.rectAreaLTC1,Ct.ltc_2.value=V.state.rectAreaLTC2,Ct.pointLights.value=V.state.point,Ct.pointLightShadows.value=V.state.pointShadow,Ct.hemisphereLights.value=V.state.hemi,Ct.directionalShadowMap.value=V.state.directionalShadowMap,Ct.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ct.spotShadowMap.value=V.state.spotShadowMap,Ct.spotLightMatrix.value=V.state.spotLightMatrix,Ct.spotLightMap.value=V.state.spotLightMap,Ct.pointShadowMap.value=V.state.pointShadowMap,Ct.pointShadowMatrix.value=V.state.pointShadowMatrix),Y.currentProgram=_t,Y.uniformsList=null,_t}function ac(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Ia.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function Xa(b,F){let W=Tt.get(b);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function lc(b,F,W,Y,V){F.isScene!==!0&&(F=Qe),A.resetTextureUnits();let He=F.fog,st=Y.isMeshStandardMaterial?F.environment:null,ft=P===null?m.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:rs,vt=(Y.isMeshStandardMaterial?X:S).get(Y.envMap||st),At=Y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,_t=!!W.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ct=!!W.morphAttributes.position,An=!!W.morphAttributes.normal,Li=!!W.morphAttributes.color,Bn=Hs;Y.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Bn=m.toneMapping);let fr=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,fn=fr!==void 0?fr.length:0,Lt=Tt.get(Y),Ya=g.state.lights;if(K===!0&&(ze===!0||b!==E)){let fi=b===E&&Y.id===O;xt.setState(Y,b,fi)}let yn=!1;Y.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ya.state.version||Lt.outputColorSpace!==ft||V.isBatchedMesh&&Lt.batching===!1||!V.isBatchedMesh&&Lt.batching===!0||V.isInstancedMesh&&Lt.instancing===!1||!V.isInstancedMesh&&Lt.instancing===!0||V.isSkinnedMesh&&Lt.skinning===!1||!V.isSkinnedMesh&&Lt.skinning===!0||V.isInstancedMesh&&Lt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Lt.instancingColor===!1&&V.instanceColor!==null||Lt.envMap!==vt||Y.fog===!0&&Lt.fog!==He||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==xt.numPlanes||Lt.numIntersection!==xt.numIntersection)||Lt.vertexAlphas!==At||Lt.vertexTangents!==_t||Lt.morphTargets!==Ct||Lt.morphNormals!==An||Lt.morphColors!==Li||Lt.toneMapping!==Bn||St.isWebGL2===!0&&Lt.morphTargetsCount!==fn)&&(yn=!0):(yn=!0,Lt.__version=Y.version);let zr=Lt.currentProgram;yn===!0&&(zr=No(Y,F,V));let uc=!1,ls=!1,gt=!1,Hn=zr.getUniforms(),Lr=Lt.uniforms;if(Ke.useProgram(zr.program)&&(uc=!0,ls=!0,gt=!0),Y.id!==O&&(O=Y.id,ls=!0),uc||E!==b){Hn.setValue(z,"projectionMatrix",b.projectionMatrix),Hn.setValue(z,"viewMatrix",b.matrixWorldInverse);let fi=Hn.map.cameraPosition;fi!==void 0&&fi.setValue(z,Rt.setFromMatrixPosition(b.matrixWorld)),St.logarithmicDepthBuffer&&Hn.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Hn.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,ls=!0,gt=!0)}if(V.isSkinnedMesh){Hn.setOptional(z,V,"bindMatrix"),Hn.setOptional(z,V,"bindMatrixInverse");let fi=V.skeleton;fi&&(St.floatVertexTextures?(fi.boneTexture===null&&fi.computeBoneTexture(),Hn.setValue(z,"boneTexture",fi.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(Hn.setOptional(z,V,"batchingTexture"),Hn.setValue(z,"batchingTexture",V._matricesTexture,A));let cs=W.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0&&St.isWebGL2===!0)&&Pt.update(V,W,zr),(ls||Lt.receiveShadow!==V.receiveShadow)&&(Lt.receiveShadow=V.receiveShadow,Hn.setValue(z,"receiveShadow",V.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Lr.envMap.value=vt,Lr.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),ls&&(Hn.setValue(z,"toneMappingExposure",m.toneMappingExposure),Lt.needsLights&&cc(Lr,gt),He&&Y.fog===!0&&Ne.refreshFogUniforms(Lr,He),Ne.refreshMaterialUniforms(Lr,Y,ne,j,qe),Ia.upload(z,ac(Lt),Lr,A)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Ia.upload(z,ac(Lt),Lr,A),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Hn.setValue(z,"center",V.center),Hn.setValue(z,"modelViewMatrix",V.modelViewMatrix),Hn.setValue(z,"normalMatrix",V.normalMatrix),Hn.setValue(z,"modelMatrix",V.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let fi=Y.uniformsGroups;for(let I=0,L=fi.length;I<L;I++)if(St.isWebGL2){let k=fi[I];Ht.update(k,zr),Ht.bind(k,zr)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return zr}function cc(b,F){b.ambientLightColor.needsUpdate=F,b.lightProbe.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function qh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,F,W){Tt.get(b.texture).__webglTexture=F,Tt.get(b.depthTexture).__webglTexture=W;let Y=Tt.get(b);Y.__hasExternalTextures=!0,Y.__hasExternalTextures&&(Y.__autoAllocateDepthBuffer=W===void 0,Y.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(b,F){let W=Tt.get(b);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,W=0){P=b,R=F,C=W;let Y=!0,V=null,He=!1,st=!1;if(b){let vt=Tt.get(b);vt.__useDefaultFramebuffer!==void 0?(Ke.bindFramebuffer(z.FRAMEBUFFER,null),Y=!1):vt.__webglFramebuffer===void 0?A.setupRenderTarget(b):vt.__hasExternalTextures&&A.rebindTextures(b,Tt.get(b.texture).__webglTexture,Tt.get(b.depthTexture).__webglTexture);let At=b.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(st=!0);let _t=Tt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(_t[F])?V=_t[F][W]:V=_t[F],He=!0):St.isWebGL2&&b.samples>0&&A.useMultisampledRTT(b)===!1?V=Tt.get(b).__webglMultisampledFramebuffer:Array.isArray(_t)?V=_t[W]:V=_t,T.copy(b.viewport),H.copy(b.scissor),J=b.scissorTest}else T.copy(ue).multiplyScalar(ne).floor(),H.copy(xe).multiplyScalar(ne).floor(),J=me;if(Ke.bindFramebuffer(z.FRAMEBUFFER,V)&&St.drawBuffers&&Y&&Ke.drawBuffers(b,V),Ke.viewport(T),Ke.scissor(H),Ke.setScissorTest(J),He){let vt=Tt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,W)}else if(st){let vt=Tt.get(b.texture),At=F||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,vt.__webglTexture,W||0,At)}O=-1},this.readRenderTargetPixels=function(b,F,W,Y,V,He,st){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=Tt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&st!==void 0&&(ft=ft[st]),ft){Ke.bindFramebuffer(z.FRAMEBUFFER,ft);try{let vt=b.texture,At=vt.format,_t=vt.type;if(At!==Tr&&Ce.convert(At)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ct=_t===jl&&(tt.has("EXT_color_buffer_half_float")||St.isWebGL2&&tt.has("EXT_color_buffer_float"));if(_t!==Vs&&Ce.convert(_t)!==z.getParameter(z.IMPLEMENTATION_COLOR_READ_TYPE)&&!(_t===zs&&(St.isWebGL2||tt.has("OES_texture_float")||tt.has("WEBGL_color_buffer_float")))&&!Ct){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-Y&&W>=0&&W<=b.height-V&&z.readPixels(F,W,Y,V,Ce.convert(At),Ce.convert(_t),He)}finally{let vt=P!==null?Tt.get(P).__webglFramebuffer:null;Ke.bindFramebuffer(z.FRAMEBUFFER,vt)}}},this.copyFramebufferToTexture=function(b,F,W=0){let Y=Math.pow(2,-W),V=Math.floor(F.image.width*Y),He=Math.floor(F.image.height*Y);A.setTexture2D(F,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,b.x,b.y,V,He),Ke.unbindTexture()},this.copyTextureToTexture=function(b,F,W,Y=0){let V=F.image.width,He=F.image.height,st=Ce.convert(W.format),ft=Ce.convert(W.type);A.setTexture2D(W,0),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,W.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,W.unpackAlignment),F.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Y,b.x,b.y,V,He,st,ft,F.image.data):F.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Y,b.x,b.y,F.mipmaps[0].width,F.mipmaps[0].height,st,F.mipmaps[0].data):z.texSubImage2D(z.TEXTURE_2D,Y,b.x,b.y,st,ft,F.image),Y===0&&W.generateMipmaps&&z.generateMipmap(z.TEXTURE_2D),Ke.unbindTexture()},this.copyTextureToTexture3D=function(b,F,W,Y,V=0){if(m.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let He=b.max.x-b.min.x+1,st=b.max.y-b.min.y+1,ft=b.max.z-b.min.z+1,vt=Ce.convert(Y.format),At=Ce.convert(Y.type),_t;if(Y.isData3DTexture)A.setTexture3D(Y,0),_t=z.TEXTURE_3D;else if(Y.isDataArrayTexture||Y.isCompressedArrayTexture)A.setTexture2DArray(Y,0),_t=z.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Y.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,Y.unpackAlignment);let Ct=z.getParameter(z.UNPACK_ROW_LENGTH),An=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Li=z.getParameter(z.UNPACK_SKIP_PIXELS),Bn=z.getParameter(z.UNPACK_SKIP_ROWS),fr=z.getParameter(z.UNPACK_SKIP_IMAGES),fn=W.isCompressedTexture?W.mipmaps[V]:W.image;z.pixelStorei(z.UNPACK_ROW_LENGTH,fn.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,fn.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,b.min.x),z.pixelStorei(z.UNPACK_SKIP_ROWS,b.min.y),z.pixelStorei(z.UNPACK_SKIP_IMAGES,b.min.z),W.isDataTexture||W.isData3DTexture?z.texSubImage3D(_t,V,F.x,F.y,F.z,He,st,ft,vt,At,fn.data):W.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),z.compressedTexSubImage3D(_t,V,F.x,F.y,F.z,He,st,ft,vt,fn.data)):z.texSubImage3D(_t,V,F.x,F.y,F.z,He,st,ft,vt,At,fn),z.pixelStorei(z.UNPACK_ROW_LENGTH,Ct),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,An),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Li),z.pixelStorei(z.UNPACK_SKIP_ROWS,Bn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,fr),V===0&&Y.generateMipmaps&&z.generateMipmap(_t),Ke.unbindTexture()},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ke.unbindTexture()},this.resetState=function(){R=0,C=0,P=null,Ke.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorSpace=e===qm?"display-p3":"srgb",n.unpackColorSpace=an.workingColorSpace===Gh?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===hi?wo:b_}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===wo?hi:rs}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},Em=class extends ec{};Em.prototype.isWebGL1Renderer=!0;var Lh=class extends Ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n}};var Xs=class extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},s_=new w,o_=new w,a_=new Un,qp=new Oa,rh=new To,wm=class extends Ei{constructor(e=new hn,n=new Xs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)s_.fromBufferAttribute(n,r-1),o_.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=s_.distanceTo(o_);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rh.copy(i.boundingSphere),rh.applyMatrix4(r),rh.radius+=s,e.ray.intersectsSphere(rh)===!1)return;a_.copy(r).invert(),qp.copy(e.ray).applyMatrix4(a_);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new w,h=new w,f=new w,d=new w,p=this.isLineSegments?2:1,v=i.index,g=i.attributes.position;if(v!==null){let u=Math.max(0,o.start),x=Math.min(v.count,o.start+o.count);for(let m=u,M=x-1;m<M;m+=p){let R=v.getX(m),C=v.getX(m+1);if(c.fromBufferAttribute(g,R),h.fromBufferAttribute(g,C),qp.distanceSqToSegment(c,h,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let O=e.ray.origin.distanceTo(d);O<e.near||O>e.far||n.push({distance:O,point:f.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,o.start),x=Math.min(g.count,o.start+o.count);for(let m=u,M=x-1;m<M;m+=p){if(c.fromBufferAttribute(g,m),h.fromBufferAttribute(g,m+1),qp.distanceSqToSegment(c,h,d,f)>l)continue;d.applyMatrix4(this.matrixWorld);let C=e.ray.origin.distanceTo(d);C<e.near||C>e.far||n.push({distance:C,point:f.clone().applyMatrix4(this.matrixWorld),index:m,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}},l_=new w,c_=new w,Ys=class extends wm{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)l_.fromBufferAttribute(n,r),c_.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+l_.distanceTo(c_);e.setAttribute("lineDistance",new $t(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var tc=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},u_=new Un,bm=new Oa,sh=new To,oh=new w,Ih=class extends Ei{constructor(e=new hn,n=new tc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),sh.copy(i.boundingSphere),sh.applyMatrix4(r),sh.radius+=s,e.ray.intersectsSphere(sh)===!1)return;u_.copy(r).invert(),bm.copy(e.ray).applyMatrix4(u_);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=d,y=p;v<y;v++){let g=c.getX(v);oh.fromBufferAttribute(f,g),h_(oh,g,l,r,e,n,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,y=p;v<y;v++)oh.fromBufferAttribute(f,v),h_(oh,v,l,r,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function h_(t,e,n,i,r,s,o){let a=bm.distanceSqToPoint(t);if(a<n){let l=new w;bm.closestPointToPoint(t,l),l.applyMatrix4(i);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Cr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,n){let i=this.getUtoTmapping(e);return this.getPoint(i,n)}getPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPoint(i/e));return n}getSpacedPoints(e=5){let n=[];for(let i=0;i<=e;i++)n.push(this.getPointAt(i/e));return n}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,n){let i=this.getLengths(),r=0,s=i.length,o;n?o=n:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(e,n){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=n||(o.isVector2?new lt:new w);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,n){let i=this.getUtoTmapping(e);return this.getTangent(i,n)}computeFrenetFrames(e,n){let i=new w,r=[],s=[],o=[],a=new w,l=new Un;for(let p=0;p<=e;p++){let v=p/e;r[p]=this.getTangentAt(v,new w)}s[0]=new w,o[0]=new w;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(Si(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(n===!0){let p=Math.acos(Si(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Dh=class extends Cr{constructor(e=0,n=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=n,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,n){let i=n||new lt,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*f+this.aX,c=d*f+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tm=class extends Dh{constructor(e,n,i,r,s,o){super(e,n,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zm(){let t=0,e=0,n=0,i=0;function r(s,o,a,l){t=s,e=a,n=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,f){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return t+e*s+n*o+i*a}}}var ah=new w,$p=new Zm,Zp=new Zm,jp=new Zm,nc=class extends Cr{constructor(e=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=n,this.curveType=i,this.tension=r}getPoint(e,n=new w){let i=n,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(ah.subVectors(r[0],r[1]).add(r[0]),c=ah);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ah.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ah),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),$p.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,v,y,g),Zp.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,v,y,g),jp.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,v,y,g)}else this.curveType==="catmullrom"&&($p.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Zp.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),jp.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set($p.calc(l),Zp.calc(l),jp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new w().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function d_(t,e,n,i,r){let s=(i-e)*.5,o=(r-n)*.5,a=t*t,l=t*a;return(2*n-2*i+s+o)*l+(-3*n+3*i-2*s-o)*a+s*t+n}function l2(t,e){let n=1-t;return n*n*e}function c2(t,e){return 2*(1-t)*t*e}function u2(t,e){return t*t*e}function ql(t,e,n,i){return l2(t,e)+c2(t,n)+u2(t,i)}function h2(t,e){let n=1-t;return n*n*n*e}function d2(t,e){let n=1-t;return 3*n*n*t*e}function f2(t,e){return 3*(1-t)*t*t*e}function p2(t,e){return t*t*t*e}function $l(t,e,n,i,r){return h2(t,e)+d2(t,n)+f2(t,i)+p2(t,r)}var Am=class extends Cr{constructor(e=new lt,n=new lt,i=new lt,r=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new lt){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($l(e,r.x,s.x,o.x,a.x),$l(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cm=class extends Cr{constructor(e=new w,n=new w,i=new w,r=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=n,this.v2=i,this.v3=r}getPoint(e,n=new w){let i=n,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set($l(e,r.x,s.x,o.x,a.x),$l(e,r.y,s.y,o.y,a.y),$l(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rm=class extends Cr{constructor(e=new lt,n=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=n}getPoint(e,n=new lt){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new lt){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends Cr{constructor(e=new w,n=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=n}getPoint(e,n=new w){let i=n;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,n){return this.getPoint(e,n)}getTangent(e,n=new w){return n.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,n){return this.getTangent(e,n)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pm=class extends Cr{constructor(e=new lt,n=new lt,i=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new lt){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ql(e,r.x,s.x,o.x),ql(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nh=class extends Cr{constructor(e=new w,n=new w,i=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=n,this.v2=i}getPoint(e,n=new w){let i=n,r=this.v0,s=this.v1,o=this.v2;return i.set(ql(e,r.x,s.x,o.x),ql(e,r.y,s.y,o.y),ql(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lm=class extends Cr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,n=new lt){let i=n,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(d_(a,l.x,c.x,h.x,f.x),d_(a,l.y,c.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let n=0,i=e.points.length;n<i;n++){let r=e.points[n];this.points.push(new lt().fromArray(r))}return this}},m2=Object.freeze({__proto__:null,ArcCurve:Tm,CatmullRomCurve3:nc,CubicBezierCurve:Am,CubicBezierCurve3:Cm,EllipseCurve:Dh,LineCurve:Rm,LineCurve3:ic,QuadraticBezierCurve:Pm,QuadraticBezierCurve3:Nh,SplineCurve:Lm});var Uh=class t extends hn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],d=[],p=[],v=0,y=[],g=i/2,u=0;x(),o===!1&&(e>0&&m(!0),n>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function x(){let M=new w,R=new w,C=0,P=(n-e)/i;for(let O=0;O<=s;O++){let E=[],T=O/s,H=T*(n-e)+e;for(let J=0;J<=r;J++){let _e=J/r,U=_e*l+a,G=Math.sin(U),j=Math.cos(U);R.x=H*G,R.y=-T*i+g,R.z=H*j,f.push(R.x,R.y,R.z),M.set(G,P,j).normalize(),d.push(M.x,M.y,M.z),p.push(_e,1-T),E.push(v++)}y.push(E)}for(let O=0;O<r;O++)for(let E=0;E<s;E++){let T=y[E][O],H=y[E+1][O],J=y[E+1][O+1],_e=y[E][O+1];h.push(T,H,_e),h.push(H,J,_e),C+=6}c.addGroup(u,C,0),u+=C}function m(M){let R=v,C=new lt,P=new w,O=0,E=M===!0?e:n,T=M===!0?1:-1;for(let J=1;J<=r;J++)f.push(0,g*T,0),d.push(0,T,0),p.push(.5,.5),v++;let H=v;for(let J=0;J<=r;J++){let U=J/r*l+a,G=Math.cos(U),j=Math.sin(U);P.x=E*j,P.y=g*T,P.z=E*G,f.push(P.x,P.y,P.z),d.push(0,T,0),C.x=G*.5+.5,C.y=j*.5*T+.5,p.push(C.x,C.y),v++}for(let J=0;J<r;J++){let _e=R+J,U=H+J;M===!0?h.push(U,U+1,_e):h.push(U+1,U,_e),O+=3}c.addGroup(u,O,M===!0?1:2),u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var lh=new w,ch=new w,Jp=new w,uh=new Mo,Oh=class extends hn{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){let r=Math.pow(10,4),s=Math.cos(dh*n),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],f=new Array(3),d={},p=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);let{a:y,b:g,c:u}=uh;if(y.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),u.fromBufferAttribute(a,c[2]),uh.getNormal(Jp),f[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,f[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,f[2]=`${Math.round(u.x*r)},${Math.round(u.y*r)},${Math.round(u.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let x=0;x<3;x++){let m=(x+1)%3,M=f[x],R=f[m],C=uh[h[x]],P=uh[h[m]],O=`${M}_${R}`,E=`${R}_${M}`;E in d&&d[E]?(Jp.dot(d[E].normal)<=s&&(p.push(C.x,C.y,C.z),p.push(P.x,P.y,P.z)),d[E]=null):O in d||(d[O]={index0:c[x],index1:c[m],normal:Jp.clone()})}}for(let v in d)if(d[v]){let{index0:y,index1:g}=d[v];lh.fromBufferAttribute(a,y),ch.fromBufferAttribute(a,g),p.push(lh.x,lh.y,lh.z),p.push(ch.x,ch.y,ch.z)}this.setAttribute("position",new $t(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var rc=class t extends hn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new w,d=new w,p=[],v=[],y=[],g=[];for(let u=0;u<=i;u++){let x=[],m=u/i,M=0;u===0&&o===0?M=.5/n:u===i&&l===Math.PI&&(M=-.5/n);for(let R=0;R<=n;R++){let C=R/n;f.x=-e*Math.cos(r+C*s)*Math.sin(o+m*a),f.y=e*Math.cos(o+m*a),f.z=e*Math.sin(r+C*s)*Math.sin(o+m*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(C+M,1-m),x.push(c++)}h.push(x)}for(let u=0;u<i;u++)for(let x=0;x<n;x++){let m=h[u][x+1],M=h[u][x],R=h[u+1][x],C=h[u+1][x+1];(u!==0||o>0)&&p.push(m,M,C),(u!==i-1||l<Math.PI)&&p.push(M,R,C)}this.setIndex(p),this.setAttribute("position",new $t(v,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fh=class t extends hn{constructor(e=new Nh(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),n=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:n,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(n,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,l=new w,c=new lt,h=new w,f=[],d=[],p=[],v=[];y(),this.setIndex(v),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function y(){for(let m=0;m<n;m++)g(m);g(s===!1?n:0),x(),u()}function g(m){h=e.getPointAt(m/n,h);let M=o.normals[m],R=o.binormals[m];for(let C=0;C<=r;C++){let P=C/r*Math.PI*2,O=Math.sin(P),E=-Math.cos(P);l.x=E*M.x+O*R.x,l.y=E*M.y+O*R.y,l.z=E*M.z+O*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function u(){for(let m=1;m<=n;m++)for(let M=1;M<=r;M++){let R=(r+1)*(m-1)+(M-1),C=(r+1)*m+(M-1),P=(r+1)*m+M,O=(r+1)*(m-1)+M;v.push(R,C,O),v.push(C,P,O)}}function x(){for(let m=0;m<=n;m++)for(let M=0;M<=r;M++)c.x=m/n,c.y=M/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new t(new m2[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var za=class extends os{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=T_,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Xm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function hh(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function g2(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var Ba=class{constructor(e,n,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=n[++i],e<r)break t}o=n.length;break n}if(!(e>=s)){let a=n[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=n[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<n[a]?o=a:i=a+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)n[o]=i[s+o];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Im=class extends Ba{constructor(e,n,i,r){super(e,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mv,endingEnd:mv}}intervalChanged_(e,n,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case gv:s=e,a=2*n-i;break;case xv:s=r.length-2,a=n+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gv:o=e,l=2*i-n;break;case xv:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=n}let c=(i-n)*.5,h=this.valueSize;this._weightPrev=c/(n-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(i-n)/(r-n),y=v*v,g=y*v,u=-d*g+2*d*y-d*v,x=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*v+1,m=(-1-p)*g+(1.5+p)*y+.5*v,M=p*g-p*y;for(let R=0;R!==a;++R)s[R]=u*o[h+R]+x*o[c+R]+m*o[l+R]+M*o[f+R];return s}},Dm=class extends Ba{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-n)/(r-n),f=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*h;return s}},Nm=class extends Ba{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Rr=class{constructor(e,n,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hh(n,this.TimeBufferType),this.values=hh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:hh(e.times,Array),values:hh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Im(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case ph:n=this.InterpolantFactoryMethodDiscrete;break;case mh:n=this.InterpolantFactoryMethodLinear;break;case Ep:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ph;case this.InterpolantFactoryMethodLinear:return mh;case this.InterpolantFactoryMethodSmooth:return Ep}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=e}return this}trim(e,n){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>n;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&g2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ep,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,d=f-i,p=f+i;for(let v=0;v!==i;++v){let y=n[f+v];if(y!==n[d+v]||y!==n[p+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let p=0;p!==i;++p)n[d+p]=n[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)n[l+c]=n[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=n.slice(0,o*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}};Rr.prototype.TimeBufferType=Float32Array;Rr.prototype.ValueBufferType=Float32Array;Rr.prototype.DefaultInterpolation=mh;var Ao=class extends Rr{};Ao.prototype.ValueTypeName="bool";Ao.prototype.ValueBufferType=Array;Ao.prototype.DefaultInterpolation=ph;Ao.prototype.InterpolantFactoryMethodLinear=void 0;Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Um=class extends Rr{};Um.prototype.ValueTypeName="color";var Om=class extends Rr{};Om.prototype.ValueTypeName="number";var Fm=class extends Ba{constructor(e,n,i,r){super(e,n,i,r)}interpolate_(e,n,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-n)/(r-n),c=e*a;for(let h=c+a;c!==h;c+=4)Gi.slerpFlat(s,0,o,c-a,o,c,l);return s}},sc=class extends Rr{InterpolantFactoryMethodLinear(e){return new Fm(this.times,this.values,this.getValueSize(),e)}};sc.prototype.ValueTypeName="quaternion";sc.prototype.DefaultInterpolation=mh;sc.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Rr{};Co.prototype.ValueTypeName="string";Co.prototype.ValueBufferType=Array;Co.prototype.DefaultInterpolation=ph;Co.prototype.InterpolantFactoryMethodLinear=void 0;Co.prototype.InterpolantFactoryMethodSmooth=void 0;var km=class extends Rr{};km.prototype.ValueTypeName="vector";var zm=class{constructor(e,n,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],v=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null}}},x2=new zm,Bm=class{constructor(e){this.manager=e!==void 0?e:x2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Bm.DEFAULT_MATERIAL_NAME="__DEFAULT";var kh=class extends Ei{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),n}};var Qp=new Un,f_=new w,p_=new w,Hm=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kl,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new si(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let n=this.camera,i=this.matrix;f_.setFromMatrixPosition(e.matrixWorld),n.position.copy(f_),p_.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(p_),n.updateMatrixWorld(),Qp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qp),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vm=class extends Hm{constructor(){super(new ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends kh{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ei.DEFAULT_UP),this.updateMatrix(),this.target=new Ei,this.shadow=new Vm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zh=class extends kh{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var jm="\\[\\]\\.:\\/",y2=new RegExp("["+jm+"]","g"),Jm="[^"+jm+"]",v2="[^"+jm.replace("\\.","")+"]",_2=/((?:WC+[\/:])*)/.source.replace("WC",Jm),M2=/(WCOD+)?/.source.replace("WCOD",v2),S2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jm),E2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jm),w2=new RegExp("^"+_2+M2+S2+E2+"$"),b2=["material","materials","bones","map"],Gm=class{constructor(e,n,i){let r=i||bn.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},bn=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y2,"")}static parseTrackName(e){let n=w2.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);b2.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===n||a.uuid===n)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[n++]=i[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bn.Composite=Gm;bn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bn.prototype.GetterByBindingType=[bn.prototype._getValue_direct,bn.prototype._getValue_array,bn.prototype._getValue_arrayElement,bn.prototype._getValue_toArray];bn.prototype.SetterByBindingTypeAndVersioning=[[bn.prototype._setValue_direct,bn.prototype._setValue_direct_setNeedsUpdate,bn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_array,bn.prototype._setValue_array_setNeedsUpdate,bn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_arrayElement,bn.prototype._setValue_arrayElement_setNeedsUpdate,bn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bn.prototype._setValue_fromArray,bn.prototype._setValue_fromArray_setNeedsUpdate,bn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z2=new Float32Array(1);var Po=class{constructor(e,n,i=0,r=1/0){this.ray=new Oa(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Jl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}intersectObject(e,n=!0,i=[]){return Wm(e,this,i,n),i.sort(m_),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Wm(e[r],this,i,n);return i.sort(m_),i}};function m_(t,e){return t.distance-e.distance}function Wm(t,e,n,i){if(t.layers.test(e.layers)&&t.raycast(e,n),i===!0){let r=t.children;for(let s=0,o=r.length;s<o;s++)Wm(r[s],e,n,!0)}}var Bh=class extends Ys{constructor(e=10,n=10,i=4473924,r=8947848){i=new Dt(i),r=new Dt(r);let s=n/2,o=e/n,a=e/2,l=[],c=[];for(let d=0,p=0,v=-a;d<=n;d++,v+=o){l.push(-a,0,v,a,0,v),l.push(v,0,-a,v,0,a);let y=d===s?i:r;y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3,y.toArray(c,p),p+=3}let h=new hn;h.setAttribute("position",new $t(l,3)),h.setAttribute("color",new $t(c,3));let f=new Xs({vertexColors:!0,toneMapped:!1});super(h,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Hh=class extends Ys{constructor(e=1){let n=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new hn;r.setAttribute("position",new $t(n,3)),r.setAttribute("color",new $t(i,3));let s=new Xs({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,n,i){let r=new Dt,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(n),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");function Km(t){if(t==null||t===void 0)return null;if(typeof t=="number"&&!Number.isNaN(t))return t;let e=String(t);if(e.startsWith("F_")){let i=parseInt(e.slice(2),10);return Number.isNaN(i)?null:i}let n=parseInt(e,10);return Number.isNaN(n)?null:n}function A2(t){return Array.isArray(t)?t.map(Km).filter(e=>e!=null):[]}var F_=[{id:"iso",icon:"\u2B21",label:"Solid",mode:"solid"},{id:"section",icon:"\u2298",label:"Section",mode:"section"},{id:"wire",icon:"\u25FB",label:"Wireframe",mode:"wireframe"},{id:"xray",icon:"\u25C8",label:"X-Ray",mode:"xray"}],C2=-Math.asin(1/Math.sqrt(3)),R2=-Math.PI/4,P2=(t,e,n)=>({rx:Math.atan2(-e,Math.sqrt(t*t+n*n)),ry:Math.atan2(-t,n)});function Wa([t,e,n],i){if(!i)return[t,e,n];let r=new w(t,e,n);return r.applyQuaternion(i),[r.x,r.y,r.z]}function qs(t,e,n,i,r){let s=i&&i.z_axis?i.z_axis[0]:0,o=i&&i.z_axis?i.z_axis[1]:1,a=i&&i.z_axis?i.z_axis[2]:0,l=i&&i.y_axis?i.y_axis[0]:0,c=i&&i.y_axis?i.y_axis[1]:0,h=i&&i.y_axis?i.y_axis[2]:1,f=i&&i.x_axis?i.x_axis[0]:1,d=i&&i.x_axis?i.x_axis[1]:0,p=i&&i.x_axis?i.x_axis[2]:0,v=f*t+l*n+s*e,y=d*t+c*n+o*e,g=p*t+h*n+a*e,u=Wa([v,y,g],r);return P2(u[0],u[1],u[2])}function k_(t,e){return[{id:"iso",label:"Iso",...qs(1,1,1,t,e)},{id:"front",label:"Front",...qs(0,1,0,t,e)},{id:"back",label:"Back",...qs(0,-1,0,t,e)},{id:"top",label:"Top",...qs(0,0,1,t,e)},{id:"bot",label:"Bot",...qs(0,0,-1,t,e)},{id:"left",label:"Left",...qs(-1,0,0,t,e)},{id:"right",label:"Right",...qs(1,0,0,t,e)}]}var Va=[{id:"HOLE",icon:"\u25CB",color:"#1B72C4"},{id:"EDGE",icon:"\u2310",color:"#F59E0B"},{id:"THREAD",icon:"\u2307",color:"#8B5CF6"},{id:"CHAMFER",icon:"\u25FA",color:"#EF4444"},{id:"FILLET",icon:"\u25DC",color:"#10B981"},{id:"SLOT",icon:"\u25AD",color:"#E8501A"},{id:"BOSS",icon:"\u2B1F",color:"#06B6D4"},{id:"FACE",icon:"\u25A3",color:"#6B7280"},{id:"DATUM_A",icon:"\u25BD",color:"#D97706"},{id:"DATUM_B",icon:"\u25BD",color:"#B45309"},{id:"DATUM_C",icon:"\u25BD",color:"#92400E"}],L2=0,I2=[[.72,.36],[.36,.72],[-.36,.72],[-.72,.36],[-.72,-.36],[-.36,-.72],[.36,-.72],[.72,-.36]],D2=[{id:"top",label:"TOP",n:[0,0,1],u:[1,0,0],v:[0,1,0],fill:"rgba(255, 255, 255, 0.95)",hfill:"rgba(219, 234, 254, 0.95)"},{id:"bot",label:"BOTTOM",n:[0,0,-1],u:[-1,0,0],v:[0,1,0],fill:"rgba(255, 255, 255, 0.95)",hfill:"rgba(219, 234, 254, 0.95)"},{id:"front",label:"FRONT",n:[0,1,0],u:[1,0,0],v:[0,0,1],fill:"rgba(255, 255, 255, 0.95)",hfill:"rgba(219, 234, 254, 0.95)"},{id:"back",label:"BACK",n:[0,-1,0],u:[-1,0,0],v:[0,0,1],fill:"rgba(255, 255, 255, 0.95)",hfill:"rgba(219, 234, 254, 0.95)"},{id:"right",label:"RIGHT",n:[1,0,0],u:[0,1,0],v:[0,0,1],fill:"rgba(255, 255, 255, 0.95)",hfill:"rgba(219, 234, 254, 0.95)"},{id:"left",label:"LEFT",n:[-1,0,0],u:[0,-1,0],v:[0,0,1],fill:"rgba(255, 255, 255, 0.95)",hfill:"rgba(219, 234, 254, 0.95)"}],N2=[{id:"edge_tf",pts:[[.36,1,.72],[-.36,1,.72],[-.36,.72,1],[.36,.72,1]]},{id:"edge_tb",pts:[[-.36,1,-.72],[.36,1,-.72],[.36,.72,-1],[-.36,.72,-1]]},{id:"edge_tl",pts:[[-.72,1,.36],[-.72,1,-.36],[-1,.72,-.36],[-1,.72,.36]]},{id:"edge_tr",pts:[[.72,1,-.36],[.72,1,.36],[1,.72,.36],[1,.72,-.36]]},{id:"edge_bf",pts:[[-.36,-1,.72],[.36,-1,.72],[.36,-.72,1],[-.36,-.72,1]]},{id:"edge_bb",pts:[[.36,-1,-.72],[-.36,-1,-.72],[-.36,-.72,-1],[.36,-.72,-1]]},{id:"edge_bl",pts:[[-.72,-1,-.36],[-.72,-1,.36],[-1,-.72,.36],[-1,-.72,-.36]]},{id:"edge_br",pts:[[.72,-1,.36],[.72,-1,-.36],[1,-.72,-.36],[1,-.72,.36]]},{id:"edge_fl",pts:[[-.72,.36,1],[-.72,-.36,1],[-1,-.36,.72],[-1,.36,.72]]},{id:"edge_fr",pts:[[.72,-.36,1],[.72,.36,1],[1,.36,.72],[1,-.36,.72]]},{id:"edge_bl_vert",pts:[[-.72,-.36,-1],[-.72,.36,-1],[-1,.36,-.72],[-1,-.36,-.72]]},{id:"edge_br_vert",pts:[[.72,.36,-1],[.72,-.36,-1],[1,-.36,-.72],[1,.36,-.72]]}],U2=[{id:"corner_tfr",c:[1,1,1]},{id:"corner_tfl",c:[-1,1,1]},{id:"corner_tbr",c:[1,1,-1]},{id:"corner_tbl",c:[-1,1,-1]},{id:"corner_bfr",c:[1,-1,1]},{id:"corner_bfl",c:[-1,-1,1]},{id:"corner_bbr",c:[1,-1,-1]},{id:"corner_bbl",c:[-1,-1,-1]}],Xh=new w,z_=new Un,B_=new w,O2=new w(0,0,0),H_=new w;function Ga([t,e,n],i,r){return B_.set(Math.cos(i)*Math.sin(r),Math.sin(i),Math.cos(i)*Math.cos(r)),H_.set(-Math.sin(i)*Math.sin(r),Math.cos(i),-Math.sin(i)*Math.cos(r)),z_.lookAt(B_,O2,H_).invert(),Xh.set(t,e,n).applyMatrix4(z_),[Xh.x,Xh.y,Xh.z]}function F2([t,e,n]){return[[t*.36,e,n*.72],[t*.72,e,n*.36],[t,e*.72,n*.36],[t,e*.36,n*.72],[t*.72,e*.36,n],[t*.36,e*.72,n]]}function W_(t,e,n,i,r,s,o){let a=D2.map(h=>{let d=I2.map(([u,x])=>{let m=[h.n[0]+h.u[0]*u+h.v[0]*x,h.n[1]+h.u[1]*u+h.v[1]*x,h.n[2]+h.u[2]*u+h.v[2]*x];return Wa(m,o)}).map(u=>Ga(u,t,e)),p=d.map(([u,x,m])=>{let M=3.8/(3.8+m);return[i+u*M*s,r-x*M*s,m]}),v=Wa(h.n,o),y=Ga(v,t,e),g=d.reduce((u,x)=>u+x[2],0)/8;return{id:h.id,type:"face",label:h.label,pts:p,rn:y,avgZ:g,fill:h.fill,hfill:h.hfill,u:h.u,v:h.v,n:h.n}}),l=N2.map(h=>{let f=h.pts.map(u=>Wa(u,o)),d=f.map(u=>Ga(u,t,e)),p=d.map(([u,x,m])=>{let M=3.8/(3.8+m);return[i+u*M*s,r-x*M*s,m]}),v=[f.reduce((u,x)=>u+x[0],0)/4,f.reduce((u,x)=>u+x[1],0)/4,f.reduce((u,x)=>u+x[2],0)/4],y=Ga(v,t,e),g=d.reduce((u,x)=>u+x[2],0)/4;return{id:h.id,type:"edge",pts:p,rn:y,avgZ:g,fill:"rgba(243, 244, 246, 0.9)",hfill:"rgba(191, 219, 254, 0.95)",n:v}}),c=U2.map(h=>{let d=F2(h.c).map(u=>Wa(u,o)).map(u=>Ga(u,t,e)),p=d.map(([u,x,m])=>{let M=3.8/(3.8+m);return[i+u*M*s,r-x*M*s,m]}),v=Wa(h.c,o),y=Ga(v,t,e),g=d.reduce((u,x)=>u+x[2],0)/6;return{id:h.id,type:"corner",pts:p,rn:y,avgZ:g,fill:"rgba(229, 231, 235, 0.9)",hfill:"rgba(147, 197, 253, 0.95)",n:h.c}});return[...a,...l,...c]}function k2(t,e,n,i,r){if(!t)return;let s=t.getContext("2d"),o=t.width,a=o/2,l=o/2,c=o*.35;s.clearRect(0,0,o,o),W_(e,n,o,a,l,c,r).filter(d=>d.rn[2]>0).sort((d,p)=>d.avgZ-p.avgZ).forEach(d=>{s.beginPath(),s.moveTo(d.pts[0][0],d.pts[0][1]);for(let p=1;p<d.pts.length;p++)s.lineTo(d.pts[p][0],d.pts[p][1]);if(s.closePath(),s.fillStyle=d.id===i?d.hfill:d.fill,s.fill(),s.strokeStyle="#cccccc",s.lineWidth=1,s.stroke(),d.type==="face"){let p=d.pts.reduce((y,g)=>y+g[0],0)/8,v=d.pts.reduce((y,g)=>y+g[1],0)/8;s.save(),s.font="bold 10px system-ui, sans-serif",s.fillStyle=d.id===i?"#1E3A5F":"#374151",s.textAlign="center",s.textBaseline="middle",s.fillText(d.label,p,v),s.restore()}})}function V_(t,e,n,i,r,s){let o=n/2,a=n/2,l=n*.35,c=W_(i,r,n,o,a,l,s),h=(d,p,v)=>{let y=!1;for(let g=0,u=v.length-1;g<v.length;u=g++){let x=v[g][0],m=v[g][1],M=v[u][0],R=v[u][1];m>p!=R>p&&d<(M-x)*(p-m)/(R-m)+x&&(y=!y)}return y};return c.filter(d=>d.rn[2]>0).sort((d,p)=>p.avgZ-d.avgZ).find(d=>h(t,e,d.pts))||null}function G_(t,e,n,i=null){if(!t?.faces?.length)return[];let r=[],s=h=>Math.round(h*100)/100,o=(h,f,d)=>{if(h.length<2)return;h.sort((x,m)=>x.pos-m.pos);let p=[];for(let x of h){let m=p[p.length-1];m&&Math.abs(x.pos-m.pos)<.5?(m.count++,m.pos+=(x.pos-m.pos)/m.count,m.cx+=(x.cx-m.cx)/m.count,m.cy+=(x.cy-m.cy)/m.count,m.cz+=(x.cz-m.cz)/m.count):p.push({...x,count:1})}if(p.length<2)return;let v=h[0].axChar,y=[];for(let x=0;x<p.length-1;x++){let m=d(p[x+1].pos-p[x].pos);m<.2||y.push({dist:m,cx:(p[x].cx+p[x+1].cx)/2,cy:(p[x].cy+p[x+1].cy)/2,cz:(p[x].cz+p[x+1].cz)/2})}y.sort((x,m)=>m.dist-x.dist);for(let x of y.slice(0,5))f.push({annotation_type:"LINEAR",feature_class:"STEP",name:`${x.dist}`,nominal_mm:x.dist,centroid:{x:x.cx,y:x.cy,z:x.cz},axis:v});let g=d(p[p.length-1].pos-p[0].pos);y.some(x=>Math.abs(x.dist-g)<.1)||f.push({annotation_type:"LINEAR",feature_class:"TOTAL",name:`${g}`,nominal_mm:g,centroid:{x:(p[0].cx+p[p.length-1].cx)/2,y:(p[0].cy+p[p.length-1].cy)/2,z:(p[0].cz+p[p.length-1].cz)/2},axis:v})},a=new Map;for(let h of t.faces){if(h.type!=="CYLINDER"||!h.radius||!h.axisDir)continue;let f=h.axisDir,d=Math.abs(f[0]),p=Math.abs(f[1]),v=Math.abs(f[2]),y=d>=p&&d>=v?"X":p>=v?"Y":"Z",[g,u,x]=h.center,m=g*f[0]+u*f[1]+x*f[2],M=`${Math.round(g-m*f[0])}_${Math.round(u-m*f[1])}_${Math.round(x-m*f[2])}`,R=`${Math.round(h.radius*10)/10}_${y}_${M}`;a.has(R)||a.set(R,{r:h.radius,axChar:y,ax:[...f],faces:[]}),a.get(R).faces.push(h)}for(let[,h]of a){let f=h.faces.length,d=h.faces.reduce((m,M)=>m+M.center[0],0)/f,p=h.faces.reduce((m,M)=>m+M.center[1],0)/f,v=h.faces.reduce((m,M)=>m+M.center[2],0)/f,y=1/0,g=-1/0;for(let m of h.faces)for(let M=0;M<m.verts.length;M+=3){let R=m.verts[M]*h.ax[0]+m.verts[M+1]*h.ax[1]+m.verts[M+2]*h.ax[2];R<y&&(y=R),R>g&&(g=R)}let u=s(h.r*2),x=s(Math.abs(g-y));r.push({annotation_type:"HOLE",feature_class:"CYLINDER",name:`\u2300${u}`,nominal_mm:u,diameter_mm:u,depth_mm:x,centroid:{x:d,y:p,z:v},axis:h.axChar,end:"+"})}let l=new Set;for(let h of t.faces){if(h.type!=="CONE")continue;let f=h.semiAngle?Math.round(h.semiAngle*180/Math.PI):45,d=Math.round((h.radius||0)*10)/10,p=`${f}_${d}`;if(l.has(p))continue;l.add(p);let v=h.axisDir||[0,0,1],y=Math.abs(v[0]),g=Math.abs(v[1]),u=y>=g&&y>=Math.abs(v[2])?"X":g>=Math.abs(v[2])?"Y":"Z";r.push({annotation_type:"CHAMFER",feature_class:"CONE",name:`${f}\xB0`,nominal_mm:d*2||1,diameter_mm:d*2||1,chamfer_angle_deg:f,depth_mm:d||.5,centroid:{x:h.center[0],y:h.center[1],z:h.center[2]},axis:u,end:"+"})}if(i){let h=i.normal,f=Math.abs(h.x),d=Math.abs(h.y),p=Math.abs(h.z),v=Math.max(f,d,p),y=f===v?"X":d===v?"Y":"Z",g=[];for(let u of t.faces){if(u.type!=="PLANE"||!u.normal)continue;let x=u.normal,m=x[0]*h.x+x[1]*h.y+x[2]*h.z;if(Math.abs(m)>.85){let M=u.center[0]*h.x+u.center[1]*h.y+u.center[2]*h.z;g.push({pos:M,cx:u.center[0],cy:u.center[1],cz:u.center[2],axChar:y})}}o(g,r,s)}else for(let h of["X","Y","Z"]){let f=[];for(let d of t.faces){if(d.type!=="PLANE"||!d.normal)continue;let p=d.normal,v=Math.abs(p[0]),y=Math.abs(p[1]),g=Math.abs(p[2]),u=Math.max(v,y,g);if(u<.7||(v===u?"X":y===u?"Y":"Z")!==h)continue;let m=d.center[0]*p[0]+d.center[1]*p[1]+d.center[2]*p[2];f.push({pos:m,cx:d.center[0],cy:d.center[1],cz:d.center[2],axChar:h})}o(f,r,s)}let c=[...a.values()].map(h=>{let f=h.faces.length;return{axChar:h.axChar,cx:h.faces.reduce((d,p)=>d+p.center[0],0)/f,cy:h.faces.reduce((d,p)=>d+p.center[1],0)/f,cz:h.faces.reduce((d,p)=>d+p.center[2],0)/f,r:h.r}});for(let h=0;h<c.length;h++)for(let f=h+1;f<c.length;f++){let d=c[h],p=c[f];if(d.axChar!==p.axChar)continue;let v=p.cx-d.cx,y=p.cy-d.cy,g=p.cz-d.cz,u=s(Math.sqrt(v*v+y*y+g*g));if(u<1)continue;let x=Math.abs(v)>=Math.abs(y)&&Math.abs(v)>=Math.abs(g)?"X":Math.abs(y)>=Math.abs(g)?"Y":"Z";r.push({annotation_type:"LINEAR",feature_class:"HOLE_DIST",name:`${u}`,nominal_mm:u,centroid:{x:(d.cx+p.cx)/2,y:(d.cy+p.cy)/2,z:(d.cz+p.cz)/2},axis:x})}if(e&&n)for(let[h,f]of[["X",e.x],["Y",e.y],["Z",e.z]]){if(f<.5)continue;r.some(p=>p.annotation_type==="LINEAR"&&p.axis===h&&Math.abs(p.nominal_mm-s(f))<.5)||r.push({annotation_type:"LINEAR",feature_class:"BBOX",name:`${s(f)}`,nominal_mm:s(f),centroid:{x:n.x,y:n.y,z:n.z},axis:h})}return r}function Qm(t,e,n=new w(0,0,1),i=null){i&&i.alignQuaternion&&(n=n.clone().applyQuaternion(i.alignQuaternion)),n=n.clone().normalize();let r=0,s=new w(0,0,1);[new w(1,0,0),new w(0,1,0),new w(0,0,1)].forEach(g=>{let u=Math.abs(n.dot(g));u>r&&(r=u,s=g.clone().multiplyScalar(Math.sign(n.dot(g))||1))}),n=s;let o=new w(1,0,0);Math.abs(n.dot(o))>.9&&(o=new w(0,1,0)),o.cross(n).normalize();let a=new w().crossVectors(n,o).normalize(),l=1/0,c=-1/0,h=1/0,f=-1/0,d=1/0,p=-1/0;if(e&&e.attributes&&e.attributes.position){let g=e.attributes.position,u=new w;for(let x=0;x<g.count;x++){u.fromBufferAttribute(g,x);let m=u.dot(o),M=u.dot(a),R=u.dot(n);m<l&&(l=m),m>c&&(c=m),M<h&&(h=M),M>f&&(f=M),R<d&&(d=R),R>p&&(p=R)}}let v={width:c-l||0,depth:f-h||0,height:p-d||0,minRight:l,maxRight:c,minFwd:h,maxFwd:f,minVert:d,maxVert:p,stepRightAxis:o,stepForwardAxis:a,stepVerticalAxis:n,stepVerticalOrigin:new w(0,0,0)},y=[];if(t&&t.faces){for(let g of t.faces)if(g.type==="CYLINDER"&&g.radius&&g.axisDir){let u=g.radius*2;if(u>1&&!y.some(x=>Math.abs(x.dia-u)<.5)){let x=new w(g.axisOrigin&&g.axisOrigin[0]?g.axisOrigin[0]:0,g.axisOrigin&&g.axisOrigin[1]?g.axisOrigin[1]:0,g.axisOrigin&&g.axisOrigin[2]?g.axisOrigin[2]:0);i&&(i.initialOffset&&x.sub(i.initialOffset),i.alignOffset&&x.sub(i.alignOffset),i.alignQuaternion&&x.applyQuaternion(i.alignQuaternion));let m=new w(g.axisDir&&g.axisDir[0]?g.axisDir[0]:0,g.axisDir&&g.axisDir[1]?g.axisDir[1]:0,g.axisDir&&g.axisDir[2]?g.axisDir[2]:0);i&&i.alignQuaternion&&m.applyQuaternion(i.alignQuaternion),y.push({type:"cylinder",dia:u,center:x,axis:m})}}}return y.sort((g,u)=>u.dia-g.dia),{overall:v,features:y.slice(0,3)}}function eg({model:t,onAnnotationsChange:e,autoFeatures:n=[],datumFrame:i=null,onDatumFrameChange:r=null,onFaceDistanceMeasurementsChange:s,hideWireframe:o=!1,activeDimName:a="",activeDimInspect:l=!0,showOnlySetBase:c=!1,autoStartMeasure:h=!1,hideSetBase:f=!1,restoredMeasurement:d=null}){let p=(0,D.useRef)(null),v=(0,D.useRef)(null),y=(0,D.useRef)(null),g=(0,D.useRef)(null),u=(0,D.useRef)({rotation:{x:C2,y:R2},zoom:1,isDragging:!1,prevMouse:{x:0,y:0},snapTarget:null,datum:null,datumLocked:!1}),x=(0,D.useRef)({active:!1,startX:0,startY:0,curX:0,curY:0}),m=(0,D.useRef)(null),M=(0,D.useRef)(null),R=(0,D.useRef)(!0),C=(0,D.useRef)([]),P=(0,D.useRef)([]),O=(0,D.useRef)([]),E=(0,D.useRef)(null),T=(0,D.useRef)(!1),H=(0,D.useRef)(!0),J=(0,D.useRef)(!0),_e=(0,D.useRef)(!1),U=(0,D.useRef)(null),G=(0,D.useRef)(!1),j=(0,D.useRef)([]),ne=(0,D.useRef)({collarNominal:22,shaftNominal:13.98,topRefZ:10,shaftCenterZ:38}),[Z,Q]=(0,D.useState)("empty"),[ue,xe]=(0,D.useState)(!1),[me,q]=(0,D.useState)("iso"),[K,ze]=(0,D.useState)(!1),[qe,Je]=(0,D.useState)("draw"),[wt,Rt]=(0,D.useState)("HOLE"),[Qe,Wt]=(0,D.useState)([]),[z,Kn]=(0,D.useState)(null),[tt,St]=(0,D.useState)(!1),[Ke,ln]=(0,D.useState)(!0),[Tt,A]=(0,D.useState)(!1),[S,X]=(0,D.useState)(!1),[fe,he]=(0,D.useState)(!1),[ae,nt]=(0,D.useState)(!1),[Ne,$e]=(0,D.useState)([]),[ct,xt]=(0,D.useState)(!f&&(!i||!i.z_axis||!i.origin)),[ce,jt]=(0,D.useState)(!1),[Pt,Et]=(0,D.useState)(null),[Ae,Ce]=(0,D.useState)([]),[Ze,Ht]=(0,D.useState)("face"),[Ot,bt]=(0,D.useState)([]),[ge,N]=(0,D.useState)(!1),[re,be]=(0,D.useState)(null),[mt,it]=(0,D.useState)(""),sn=(0,D.useRef)([]),en=(0,D.useRef)([]),zn=(0,D.useRef)(!1),dn=(0,D.useRef)({active:!1,dimId:null,startX:0,startY:0,baseOffsetX:0,baseOffsetY:0}),Zt=o?F_.filter(I=>I.id!=="wire"):F_,[oi,nr]=(0,D.useState)(!0),[$s,Do]=(0,D.useState)("Convex Fillet");(0,D.useEffect)(()=>{nr(l)},[l]),(0,D.useEffect)(()=>{f&&xt(!1)},[f]),(0,D.useEffect)(()=>{let I=Ae.length===1?Ae[0]&&typeof Ae[0]=="object"?Ae[0].faceIdx:Ae[0]:null;if(I!==null&&y.current?.brepData?.faces){let L=y.current.brepData.faces[I];L&&(L.isConvex===!0?Do("Convex Fillet"):L.isConvex===!1?Do("Concave Radius"):Do("Blend"))}},[Ae]),(0,D.useEffect)(()=>{if(!p.current)return;let I=p.current,L=I.clientWidth||400,k=I.clientHeight||320,B=new Lh;B.background=new Dt(15790837);let $=2,Le=L/k,oe=new ka(-$*Le,$*Le,$,-$,.001,50);oe.position.set(0,0,10),oe.lookAt(0,0,0);let de=new ec({antialias:!0});de.setSize(L,k),de.setPixelRatio(window.devicePixelRatio),de.localClippingEnabled=!0,I.appendChild(de.domElement),B.add(new zh(16777215,.8));let ie=new Ro(16777215,.35);ie.position.set(2,4,3),B.add(ie);let Se=new Ro(16777215,.2);Se.position.set(-3,2,-2),B.add(Se);let Oe=new Ro(16777215,.15);Oe.position.set(0,-3,1),B.add(Oe);let Ie=new Ro(16777215,.25);oe.add(Ie),B.add(oe);let Ue=new Bh(10,20,13751771,15067115);Ue.position.y=-1.5,B.add(Ue),U.current=Ue;let We=new is;We.name="__world_origin";let pt=new Hh(.5);pt.material.linewidth=2,pt.renderOrder=999,We.add(pt);let ut=new rc(.025,16,16),et=new Pi({color:1120295,depthTest:!1}),rt=new Tn(ut,et);rt.renderOrder=1e3,We.add(rt),B.add(We);let te=u.current,Fe=de.domElement,je=ve=>{te.isDragging=!0,te.prevMouse={x:ve.clientX,y:ve.clientY}},ht=ve=>{!te.isDragging||te._dimDragging||(te.rotation.y+=(ve.clientX-te.prevMouse.x)*.01,te.rotation.x+=(ve.clientY-te.prevMouse.y)*.01,te.prevMouse={x:ve.clientX,y:ve.clientY})},yt=()=>{te.isDragging=!1,te.datumLocked&&te.datum&&(te.snapTarget={x:te.datum.rx,y:te.datum.ry})};Fe.addEventListener("pointerdown",je),document.addEventListener("pointermove",ht),document.addEventListener("pointerup",yt),Fe.addEventListener("wheel",ye);function ye(ve){te.zoom=Math.max(.3,Math.min(5,te.zoom+ve.deltaY*.001));let Ve=$*te.zoom*Math.max(1,1.16*I.clientHeight/I.clientWidth),Pe=I.clientWidth/I.clientHeight;oe.left=-Ve*Pe,oe.right=Ve*Pe,oe.top=Ve,oe.bottom=-Ve,oe.updateProjectionMatrix()}let Ee=()=>{if(g.current=requestAnimationFrame(Ee),te.snapTarget){let _=te.snapTarget.x-te.rotation.x,dt=te.snapTarget.y-te.rotation.y;Math.abs(_)<.002&&Math.abs(dt)<.002?(te.rotation.x=te.snapTarget.x,te.rotation.y=te.snapTarget.y,te.snapTarget=null):(te.rotation.x+=_*.18,te.rotation.y+=dt*.18)}if(te.datum&&te.datumLocked){let _=Math.abs(te.rotation.x-te.datum.rx)<.05&&Math.abs(te.rotation.y-te.datum.ry)<.05;_!==R.current&&(R.current=_,ln(_))}{let _=-te.rotation.x,dt=-te.rotation.y,Mt=10,zt=new w(0,0,0),Ft=y.current;if(Ft?.geo){Ft.geo.computeBoundingBox(),Ft.geo.boundingBox.getCenter(zt);let tn=Ft.transform?.scale||1;zt.multiplyScalar(tn)}oe.position.set(zt.x+Mt*Math.cos(_)*Math.sin(dt),zt.y+Mt*Math.sin(_),zt.z+Mt*Math.cos(_)*Math.cos(dt)),oe.up.set(-Math.sin(_)*Math.sin(dt),Math.cos(_),-Math.sin(_)*Math.cos(dt)),oe.lookAt(zt)}let ve=y.current?.group;de.render(B,oe);let Ve=v.current,Pe=y.current?.transform,Be=C.current;if(Ve&&Pe){let _=Ve.getContext("2d"),dt=Ve.width,Mt=Ve.height;_.clearRect(0,0,dt,Mt);let zt=O.current||[],Ft=Be.concat(zt);H.current&&P.current.forEach((ot,vn)=>{if(!(!ot.rx||Math.abs(te.rotation.x-ot.rx)<.05&&Math.abs(te.rotation.y-ot.ry)<.05))return;let nn=te.zoom,_n=(ot.zoom||1)/nn,De=dt/2,se=Mt/2,kt=De+(ot.x-De)*_n,Nt=se+(ot.y-se)*_n,Jt=ot.w*_n,Vt=ot.h*_n,Me=Va.find(ke=>ke.id===ot.type),ee=Me?.color||"#1B72C4";_.strokeStyle=ee,_.lineWidth=2,_.setLineDash([]),_.strokeRect(kt,Nt,Jt,Vt),_.fillStyle=ee+"22",_.fillRect(kt,Nt,Jt,Vt);let we=`${Me?.icon||""} ${ot.type} \xB7 ${vn+1}`;_.font="bold 11px monospace";let Te=_.measureText(we).width,le=kt+4,Ge=Nt<20?Nt+Vt-4:Nt-4;_.fillStyle=ee,_.fillRect(le-2,Ge-13,Te+8,16),_.fillStyle="#fff",_.fillText(we,le+2,Ge)});let tn=(ot,vn,ei)=>{if(!ve?.matrixWorld)return null;let nn=new w(ot,vn,ei);Pe.initialOffset&&nn.sub(Pe.initialOffset),Pe.alignOffset&&nn.sub(Pe.alignOffset),Pe.alignQuaternion&&nn.applyQuaternion(Pe.alignQuaternion),nn.multiplyScalar(Pe.scale);let _n=nn.applyMatrix4(ve.matrixWorld).clone().project(oe);return _n.z>1?null:{x:(_n.x+1)/2*dt,y:(-_n.y+1)/2*Mt}},On=ot=>{if(!ot||!ve?.matrixWorld)return null;let nn=ot.clone().multiplyScalar(Pe.scale).applyMatrix4(ve.matrixWorld).clone().project(oe);return nn.z>1?null:{x:(nn.x+1)/2*dt,y:(-nn.y+1)/2*Mt}};if(_e.current){let ot=On(new w(0,0,0));ot&&(_.beginPath(),_.arc(ot.x,ot.y,8,0,Math.PI*2),_.strokeStyle="#D97706",_.lineWidth=2,_.stroke(),_.beginPath(),_.arc(ot.x,ot.y,2,0,Math.PI*2),_.fillStyle="#D97706",_.fill(),_.beginPath(),_.moveTo(ot.x-12,ot.y),_.lineTo(ot.x+12,ot.y),_.moveTo(ot.x,ot.y-12),_.lineTo(ot.x,ot.y+12),_.strokeStyle="#D97706",_.lineWidth=1.5,_.stroke(),_.font="bold 10px monospace",_.fillStyle="#D97706",_.fillText("ORIGIN (0,0,0)",ot.x+16,ot.y+3))}if(H.current&&Ft.length>0&&ve&&ve.matrixWorld){let ot=-te.rotation.x,vn=-te.rotation.y,ei=Math.cos(ot)*Math.sin(vn),nn=Math.sin(ot),Kt=Math.cos(ot)*Math.cos(vn),_n={X:[1,0,0],Y:[0,1,0],Z:[0,0,1]};Ft.filter(Me=>Me.annotation_type==="LINEAR").forEach(Me=>{if(!Me.centroid)return;let ee=_n[Me.axis]||[0,0,1],we=ee[0]*ei+ee[1]*nn+ee[2]*Kt;if(Math.abs(we)>.85)return;let Te=Me.nominal_mm/2,le=tn(Me.centroid.x-ee[0]*Te,Me.centroid.y-ee[1]*Te,Me.centroid.z-ee[2]*Te),Ge=tn(Me.centroid.x+ee[0]*Te,Me.centroid.y+ee[1]*Te,Me.centroid.z+ee[2]*Te);if(!le||!Ge)return;let ke=Math.atan2(Ge.y-le.y,Ge.x-le.x)+Math.PI/2,at=6;_.strokeStyle="#3B82F6",_.lineWidth=1.5,_.setLineDash([5,3]),_.beginPath(),_.moveTo(le.x,le.y),_.lineTo(Ge.x,Ge.y),_.stroke(),_.setLineDash([]),[[le.x,le.y],[Ge.x,Ge.y]].forEach(([qt,pn])=>{_.beginPath(),_.moveTo(qt+at*Math.cos(ke),pn+at*Math.sin(ke)),_.lineTo(qt-at*Math.cos(ke),pn-at*Math.sin(ke)),_.stroke()});let Xt=(le.x+Ge.x)/2+4,Yt=(le.y+Ge.y)/2-6;_.font="bold 10px monospace",_.fillStyle="#3B82F6",_.fillText(`${Me.name}: ${Me.nominal_mm}`,Xt,Yt)});let De=new Map;Ft.filter(Me=>Me.annotation_type!=="LINEAR").forEach(Me=>{if(!Me.centroid)return;if(Me.axis){let we=_n[Me.axis];if(we){let Te=we[0]*ei+we[1]*nn+we[2]*Kt;if((Me.annotation_type==="HOLE"||Me.feature_class==="CYLINDER"?Math.abs(Te):Te)<.3)return}}let ee=Me.annotation_type==="CHAMFER"?`CHAMFER_${Me.chamfer_angle_deg}_${Me.depth_mm}`:Me.annotation_type==="FILLET"?`FILLET_${Me.diameter_mm}`:`HOLE_${Me.diameter_mm}_${Me.depth_mm}`;De.has(ee)||De.set(ee,[]),De.get(ee).push(Me)});let se=[];De.forEach(Me=>{let ee=Me[0],we=tn(ee.centroid.x,ee.centroid.y,ee.centroid.z);if(!we)return;let Te=tn(ee.centroid.x+ee.diameter_mm/2,ee.centroid.y,ee.centroid.z),le=Te?Math.max(8,Math.abs(Te.x-we.x)):14,Ge=Me.length>1?`${Me.length}x `:"";se.push({feat:{...ee,ref_id:Ge+(ee.ref_id||"")},sc:we,radiusPx:le})}),se.sort((Me,ee)=>Me.sc.y-ee.sc.y);let kt=[],Nt=[];se.forEach((Me,ee)=>{ee%2===0?Nt.push(Me):kt.push(Me)});let Jt=Me=>{let ee=-999;Me.forEach(we=>{let Te=we.radiusPx,le=we.sc.y-Te*.4,Ge=le-20;Ge<ee+28&&(Ge=ee+28),we.ly1=le,we.ly2=Ge,ee=Ge})};Jt(kt),Jt(Nt);let Vt=(Me,ee)=>{let{feat:we,sc:Te,radiusPx:le,ly1:Ge,ly2:ke}=Me,at=we.annotation_type==="CHAMFER"?"#EF4444":we.annotation_type==="FILLET"?"#10B981":"#1B72C4";_.beginPath(),_.arc(Te.x,Te.y,le,0,Math.PI*2),_.strokeStyle=at,_.lineWidth=1.4,_.setLineDash([4,3]),_.stroke(),_.setLineDash([]);let Xt=45+le,Yt=Te.x+(ee?le:-le),qt=Yt+(ee?Xt:-Xt),pn=ee?55:-55;_.beginPath(),_.moveTo(Yt,Ge),_.lineTo(qt,ke),_.lineTo(qt+pn,ke),_.strokeStyle=at,_.lineWidth=1,_.stroke();let cn=we.depth_mm>0?` \u2193${we.depth_mm}`:"",un=we.annotation_type==="CHAMFER"?`${we.chamfer_angle_deg}\xB0\xD7${we.depth_mm}`:we.annotation_type==="FILLET"?`R${(we.diameter_mm/2).toFixed(2)}`:`${we.ref_id?we.ref_id+" ":""}\xD8${we.diameter_mm}${cn}`;_.font="11px monospace",_.fillStyle=at;let Xn=_.measureText(un).width,mn=ee?qt+3:qt+pn-Xn-3;_.fillText(un,mn,ke-3)};Nt.forEach(Me=>Vt(Me,!0)),kt.forEach(Me=>Vt(Me,!1))}if(T.current){let ot=.5/Pe.scale,vn=On(new w(0,0,0)),ei=On(new w(ot,0,0)),nn=On(new w(0,ot,0)),Kt=On(new w(0,0,ot)),_n=(De,se,kt,Nt)=>{if(!De||!se)return;_.beginPath(),_.moveTo(De.x,De.y),_.lineTo(se.x,se.y),_.strokeStyle=kt,_.lineWidth=2.5,_.setLineDash([]),_.stroke();let Jt=Math.atan2(se.y-De.y,se.x-De.x);_.beginPath(),_.moveTo(se.x,se.y),_.lineTo(se.x-8*Math.cos(Jt-.4),se.y-8*Math.sin(Jt-.4)),_.lineTo(se.x-8*Math.cos(Jt+.4),se.y-8*Math.sin(Jt+.4)),_.closePath(),_.fillStyle=kt,_.fill(),_.font="bold 11px monospace",_.fillStyle=kt,_.fillText(Nt,se.x+4,se.y-4)};vn&&(_.beginPath(),_.arc(vn.x,vn.y,3,0,Math.PI*2),_.fillStyle="#111",_.fill()),_n(vn,ei,"#EF4444","X"),_n(vn,nn,"#22C55E","Y"),_n(vn,Kt,"#3B82F6","Z")}if(J.current&&_e.current&&Ft.length>0&&ve?.matrixWorld){let ot=y.current?.basePlane;if(!ot)return;let vn=ot.normal,ei="#F59E0B",Kt=vn.clone().applyQuaternion(Pe.alignQuaternion).normalize().clone().negate(),De=new w(0,0,-1).applyQuaternion(oe.quaternion).clone().transformDirection(ve.matrixWorld.clone().invert()).normalize(),se=Math.abs(Kt.dot(De))>.75,kt=[];if(!se){let ee=Ft.length>12?0:4,we=0;Ft.forEach(Te=>{if(Te.feature_class==="TOTAL_LENGTH"||Te.feature_class==="TOTAL"){let le=Te.nominal_mm,Ge=Kt.clone().multiplyScalar(le),ke=new w(0,0,0),at=On(Ge),Xt=On(ke);at&&Xt&&kt.push({height:le,cPx:at,fPx:Xt,featLabel:Te.name||"Total Length",isOverall:!0})}else if(Te.centroid&&Te.annotation_type!=="LINEAR"){let le=Te.annotation_type==="HOLE"||Te.feature_class==="CYLINDER";if(le&&we>=ee)return;let ke=new w(Te.centroid.x,Te.centroid.y,Te.centroid.z).clone();Pe.initialOffset&&ke.sub(Pe.initialOffset),Pe.alignOffset&&ke.sub(Pe.alignOffset),Pe.alignQuaternion&&ke.applyQuaternion(Pe.alignQuaternion);let at=ke.dot(Kt);if(at<.5)return;let Xt=ke.clone().sub(Kt.clone().multiplyScalar(at)),Yt=On(ke),qt=On(Xt);Yt&&qt&&(kt.push({height:at,cPx:Yt,fPx:qt,featLabel:Te.ref_id||Te.name||"FEAT",isOverall:!1}),le&&we++)}})}let Nt=.1,Jt=[];kt.forEach(ee=>{let we=Jt.find(Te=>Math.abs(Te.height-ee.height)<Nt&&Te.isOverall===ee.isOverall);we?we.labels.includes(ee.featLabel)||we.labels.push(ee.featLabel):Jt.push({height:ee.height,cPx:ee.cPx,fPx:ee.fPx,labels:[ee.featLabel],isOverall:ee.isOverall})});let Vt=Jt.map(ee=>{let we="",Te=ee.labels,le=[],Ge="";if(Te.forEach(ke=>{let at=ke.match(/^([A-Za-z_]+)_(\d+)$/);at&&(Ge=at[1]+"_",le.push(parseInt(at[2],10)))}),Te.length>3){let ke="Features";Te.every(at=>at.startsWith("HOLE")||at.includes("\xD8"))&&(ke="HOLE"),we=`${Te.length}x ${ke}`}else le.length>1&&le.length===Te.length?(le.sort((ke,at)=>ke-at),we=`${Ge}${le[0]}-${le[le.length-1]}`):we=Te.join(", ");return{height:ee.height,cPx:ee.cPx,fPx:ee.fPx,featLabel:we,isOverall:ee.isOverall}});if(Vt.length>0){let ee=0,we=0;Vt.forEach(le=>{ee+=le.cPx.x,we+=le.cPx.y});let Te={x:ee/Vt.length,y:we/Vt.length};Vt.forEach(le=>{let Ge=le.fPx.x-le.cPx.x,ke=le.fPx.y-le.cPx.y,at=Math.sqrt(Ge*Ge+ke*ke)||1;le.ux=Ge/at,le.uy=ke/at;let Xt=-le.uy,Yt=le.ux,qt=le.cPx.x-Te.x,pn=le.cPx.y-Te.y;qt*Xt+pn*Yt<0&&(Xt=-Xt,Yt=-Yt),le.ox=Xt,le.oy=Yt,le.offsetDist=80}),Vt.sort((le,Ge)=>le.height-Ge.height);for(let le=0;le<Vt.length;le++)for(let Ge=0;Ge<le;Ge++){let ke=Vt[Ge],at=Vt[le];if(ke.ox*at.ox+ke.oy*at.oy>.7){let Yt=Math.min(ke.cPx.y,ke.fPx.y),qt=Math.max(ke.cPx.y,ke.fPx.y),pn=Math.min(at.cPx.y,at.fPx.y),cn=Math.max(at.cPx.y,at.fPx.y);Yt<=cn&&pn<=qt&&(at.offsetDist=Math.max(at.offsetDist,ke.offsetDist+50))}}Vt.forEach(le=>{let{height:Ge,cPx:ke,fPx:at,featLabel:Xt,ox:Yt,oy:qt,offsetDist:pn}=le,cn={x:ke.x+Yt*pn,y:ke.y+qt*pn},un={x:at.x+Yt*pn,y:at.y+qt*pn},Xn=6,mn=4;_.strokeStyle="rgba(71, 85, 105, 0.45)",_.lineWidth=1,_.setLineDash([]),_.beginPath(),_.moveTo(ke.x+Yt*Xn,ke.y+qt*Xn),_.lineTo(cn.x+Yt*mn,cn.y+qt*mn),_.stroke(),_.beginPath(),_.moveTo(at.x+Yt*Xn,at.y+qt*Xn),_.lineTo(un.x+Yt*mn,un.y+qt*mn),_.stroke(),_.strokeStyle="#0891B2",_.lineWidth=1.2,_.beginPath(),_.moveTo(cn.x,cn.y),_.lineTo(un.x,un.y),_.stroke();let Yn=Math.atan2(cn.y-un.y,cn.x-un.x),Xi=(Rn,Pn,Ui)=>{_.beginPath(),_.moveTo(Rn,Pn),_.lineTo(Rn-7*Math.cos(Ui-.25),Pn-7*Math.sin(Ui-.25)),_.lineTo(Rn-7*Math.cos(Ui+.25),Pn-7*Math.sin(Ui+.25)),_.closePath(),_.fillStyle="#0891B2",_.fill()};Xi(cn.x,cn.y,Yn),Xi(un.x,un.y,Yn+Math.PI),_.beginPath(),_.arc(ke.x,ke.y,3.5,0,Math.PI*2),_.fillStyle=ei,_.fill();let ti=`${Ge.toFixed(2)}`,Yi=Xt;_.font="bold 10px system-ui, sans-serif";let Cn=_.measureText(ti).width;_.font="8px system-ui, sans-serif";let pi=_.measureText(Yi).width,Vn=Math.max(Cn,pi),ai=20,Ni=(cn.x+un.x)/2,qn=(cn.y+un.y)/2,on=Yn;on>Math.PI/2&&(on-=Math.PI),on<-Math.PI/2&&(on+=Math.PI),_.save(),_.translate(Ni,qn),_.rotate(on),_.fillStyle="#F0F2F5",_.fillRect(-Vn/2-4,-ai/2,Vn+8,ai),_.font="700 8px system-ui, sans-serif",_.fillStyle="#64748B",_.textAlign="center",_.textBaseline="middle",_.fillText(Yi,0,-5),_.font="bold 10px system-ui, sans-serif",_.fillStyle="#0E7490",_.fillText(ti,0,5),_.restore(),_.textAlign="left",_.textBaseline="alphabetic"})}if(y.current?.geo&&ne.current?.overall){let{overall:ee,features:we}=ne.current,Te=(mn,Yn,Xi,ti=20,Yi=!1)=>{let Cn=On(mn),pi=On(Yn);if(!Cn||!pi)return;let Vn=pi.x-Cn.x,ai=pi.y-Cn.y,Ni=Math.sqrt(Vn*Vn+ai*ai)||1,qn=-ai/Ni,on=Vn/Ni;Yi?qn<0&&(qn=-qn,on=-on):on>0&&(qn=-qn,on=-on);let Rn={x:Cn.x+qn*ti,y:Cn.y+on*ti},Pn={x:pi.x+qn*ti,y:pi.y+on*ti};_.strokeStyle="rgba(71, 85, 105, 0.45)",_.lineWidth=1,_.beginPath(),_.moveTo(Cn.x+qn*4,Cn.y+on*4),_.lineTo(Rn.x,Rn.y),_.moveTo(pi.x+qn*4,pi.y+on*4),_.lineTo(Pn.x,Pn.y),_.stroke(),_.strokeStyle="#0891B2",_.lineWidth=1.2,_.beginPath(),_.moveTo(Rn.x,Rn.y),_.lineTo(Pn.x,Pn.y),_.stroke();let Ui=($h,Zh,dc)=>{_.beginPath(),_.moveTo($h,Zh),_.lineTo($h-6*Math.cos(dc-.25),Zh-6*Math.sin(dc-.25)),_.lineTo($h-6*Math.cos(dc+.25),Zh-6*Math.sin(dc+.25)),_.closePath(),_.fillStyle="#0891B2",_.fill()},js=Math.atan2(Pn.y-Rn.y,Pn.x-Rn.x);Ui(Rn.x,Rn.y,js),Ui(Pn.x,Pn.y,js+Math.PI);let us=(Rn.x+Pn.x)/2,Uo=(Rn.y+Pn.y)/2;_.font="bold 10px system-ui, sans-serif";let hs=_.measureText(Xi).width;_.fillStyle="#F0F2F5",_.fillRect(us-hs/2-4,Uo-8,hs+8,16),_.fillStyle="#0E7490",_.textAlign="center",_.textBaseline="middle",_.fillText(Xi,us,Uo)},le=ee.stepVerticalAxis.clone(),Ge=ee.stepRightAxis.clone(),ke=ee.stepForwardAxis.clone(),Xt=ee.stepVerticalOrigin.clone().clone().add(Ge.clone().multiplyScalar((ee.minRight+ee.maxRight)/2)).add(ke.clone().multiplyScalar((ee.minFwd+ee.maxFwd)/2)),Yt=Xt.clone().add(le.clone().multiplyScalar(ee.minVert)),qt=Xt.clone().add(le.clone().multiplyScalar(ee.maxVert));ee.height>.1&&Te(Yt,qt,`H ${ee.height.toFixed(1)}`,40,!0);let pn=Xt.clone().add(Ge.clone().multiplyScalar(ee.minRight)),cn=Xt.clone().add(Ge.clone().multiplyScalar(ee.maxRight));ee.width>.1&&Te(pn,cn,`W ${ee.width.toFixed(1)}`,30,!1);let un=Xt.clone().add(ke.clone().multiplyScalar(ee.minFwd)),Xn=Xt.clone().add(ke.clone().multiplyScalar(ee.maxFwd));ee.depth>.1&&Te(un,Xn,`D ${ee.depth.toFixed(1)}`,50,!1),we&&we.length>0&&we.forEach((mn,Yn)=>{if(mn&&mn.type==="cylinder"&&mn.center){let Xi=mn.center.clone().sub(Ge.clone().multiplyScalar(mn.dia/2)),ti=mn.center.clone().add(Ge.clone().multiplyScalar(mn.dia/2));Te(Xi,ti,`\xD8${mn.dia.toFixed(2)}`,20+Yn*15,!1)}}),_.textAlign="left",_.textBaseline="alphabetic"}}let Ii=j.current,Wi=y.current?.basePlane;if(Ii.length>0&&Wi){let ot="#A78BFA",vn="#C4B5FD";Ii.forEach(nn=>{let Kt=tn(nn.sx,nn.sy,nn.sz);if(!Kt)return;let _n=new w(nn.fx,nn.fy,nn.fz),De=tn(_n.x,_n.y,_n.z);if(!De)return;_.beginPath(),_.moveTo(Kt.x,Kt.y),_.lineTo(De.x,De.y),_.strokeStyle=ot,_.lineWidth=1.5,_.setLineDash([6,3]),_.stroke(),_.setLineDash([]);let se=Math.atan2(De.y-Kt.y,De.x-Kt.x)+Math.PI/2;[[Kt.x,Kt.y],[De.x,De.y]].forEach(([le,Ge])=>{_.beginPath(),_.moveTo(le+6*Math.cos(se),Ge+6*Math.sin(se)),_.lineTo(le-6*Math.cos(se),Ge-6*Math.sin(se)),_.strokeStyle=ot,_.lineWidth=1.8,_.stroke()}),_.beginPath(),_.arc(Kt.x,Kt.y,5,0,Math.PI*2),_.fillStyle=vn,_.fill(),_.beginPath(),_.arc(De.x,De.y,3,0,Math.PI*2),_.fillStyle=ot,_.fill();let kt=(Kt.x+De.x)/2+8,Nt=(Kt.y+De.y)/2,Jt=`${nn.height.toFixed(2)} mm`;_.font="bold 12px system-ui, monospace";let Me=_.measureText(Jt).width+14,ee=22,we=kt,Te=Nt-ee/2;_.beginPath(),_.roundRect?_.roundRect(we,Te,Me,ee,4):_.rect(we,Te,Me,ee),_.fillStyle="rgba(15,10,35,0.92)",_.fill(),_.strokeStyle=ot,_.lineWidth=1.2,_.stroke(),_.fillStyle=vn,_.textAlign="center",_.textBaseline="middle",_.fillText(Jt,we+Me/2,Te+ee/2),_.textAlign="left",_.textBaseline="alphabetic",_.font="bold 9px system-ui",_.fillStyle=ot,_.fillText(nn.label,Kt.x+8,Kt.y-8)})}let Di=en.current||[],qa=["Angle","Taper Angle","Included Angle"],hc=Di.filter(ot=>qa.includes(ot.distType));if(Di.length>0){let ot="#0891B2",vn="rgba(71, 85, 105, 0.55)",ei="#22D3EE",nn="#ea580c",Kt=(se,kt,Nt)=>{_.beginPath(),_.moveTo(se,kt),_.lineTo(se-8*Math.cos(Nt-.3),kt-8*Math.sin(Nt-.3)),_.lineTo(se-8*Math.cos(Nt+.3),kt-8*Math.sin(Nt+.3)),_.closePath(),_.fill()};Di.forEach(se=>{if(["Angle","Taper Angle","Included Angle"].includes(se.distType))return;let Nt=dn.current.active&&dn.current.dimId===se.id,Jt=Nt?nn:ot,Vt=se.annotationOffset?.x??0,Me=se.annotationOffset?.y??0;if(se.distType==="Diameter"||se.distType==="Inner Diameter"||se.distType==="Outer Diameter"||!se.cenB){if(!se.cenA)return;let Cn=tn(se.cenA.x,se.cenA.y,se.cenA.z);if(!Cn)return;_.beginPath(),_.arc(Cn.x,Cn.y,4,0,Math.PI*2),_.fillStyle=ei,_.fill();let pi=Cn.x+Vt,Vn=Cn.y+Me,ai=pi+40;_.beginPath(),_.moveTo(Cn.x,Cn.y),_.lineTo(pi,Vn),_.lineTo(ai,Vn),_.strokeStyle=Jt,_.lineWidth=1.2,_.setLineDash([]),_.stroke();let Ni=`${se.label}: \u2300${se.distance.toFixed(3)} mm`;_.font="bold 11px system-ui, sans-serif";let on=_.measureText(Ni).width+12,Rn=20,Pn=ai,Ui=Vn-Rn/2;_.beginPath(),_.roundRect?_.roundRect(Pn,Ui,on,Rn,4):_.rect(Pn,Ui,on,Rn),_.fillStyle=Nt?"rgba(234,88,12,0.95)":"rgba(8,145,178,0.95)",_.fill(),_.fillStyle="#fff",_.textAlign="center",_.textBaseline="middle",_.fillText(Ni,Pn+on/2,Ui+Rn/2),_.textAlign="left",_.textBaseline="alphabetic",se._hitRegion={x:Cn.x,y:Cn.y,mx:Pn+on/2,my:Ui+Rn/2,pw:on,ph:Rn,bx:Pn,by:Ui};return}let we=tn(se.cenA.x,se.cenA.y,se.cenA.z),Te=tn(se.cenB.x,se.cenB.y,se.cenB.z);if(!we||!Te)return;let le={x:we.x+Vt,y:we.y+Me},Ge={x:Te.x+Vt,y:Te.y+Me};_.strokeStyle=vn,_.lineWidth=1,_.setLineDash([]);let ke=5,at=5,Xt=Math.sqrt(Vt*Vt+Me*Me)||1,Yt=Vt/Xt,qt=Me/Xt;_.beginPath(),_.moveTo(we.x+Yt*ke,we.y+qt*ke),_.lineTo(le.x+Yt*at,le.y+qt*at),_.stroke(),_.beginPath(),_.moveTo(Te.x+Yt*ke,Te.y+qt*ke),_.lineTo(Ge.x+Yt*at,Ge.y+qt*at),_.stroke(),_.strokeStyle=Jt,_.lineWidth=1.4,_.beginPath(),_.moveTo(le.x,le.y),_.lineTo(Ge.x,Ge.y),_.stroke();let pn=Math.atan2(Ge.y-le.y,Ge.x-le.x);_.fillStyle=Jt,Kt(le.x,le.y,pn+Math.PI),Kt(Ge.x,Ge.y,pn),_.beginPath(),_.arc(we.x,we.y,3.5,0,Math.PI*2),_.fillStyle=ei,_.fill(),_.beginPath(),_.arc(Te.x,Te.y,3.5,0,Math.PI*2),_.fillStyle=ei,_.fill();let cn=(le.x+Ge.x)/2,un=(le.y+Ge.y)/2,Xn=`${se.label}: ${se.distance.toFixed(3)} mm`;_.font="bold 11px system-ui, sans-serif";let Yn=_.measureText(Xn).width+12,Xi=20,ti=cn-Yn/2,Yi=un-Xi/2;_.beginPath(),_.roundRect?_.roundRect(ti,Yi,Yn,Xi,4):_.rect(ti,Yi,Yn,Xi),_.fillStyle=Nt?"rgba(234,88,12,0.95)":"rgba(8,145,178,0.95)",_.fill(),_.fillStyle="#ffffff",_.textAlign="center",_.textBaseline="middle",_.fillText(Xn,cn,un),_.textAlign="left",_.textBaseline="alphabetic",se._hitRegion={mx:cn,my:un,pw:Yn,ph:Xi,bx:ti,by:Yi}});let _n=["Angle","Taper Angle","Included Angle"];Di.filter(se=>_n.includes(se.distType)).forEach(se=>{if(!se.cenA)return;let kt=dn.current.active&&dn.current.dimId===se.id,Nt=kt?"#ea580c":"#7C3AED",Jt=se.annotationOffset?.x??0,Vt=se.annotationOffset?.y??0,Me=tn(se.cenA.x,se.cenA.y,se.cenA.z);if(!Me)return;if(!se.cenB){let Vn=Me.x+Jt,ai=Me.y+Vt,Ni=36,qn=se.distance/2*(Math.PI/180),on=Math.PI/2;_.strokeStyle=Nt,_.lineWidth=1.5,_.setLineDash([]),_.beginPath(),_.moveTo(Vn,ai),_.lineTo(Vn+Ni*Math.cos(on-qn),ai+Ni*Math.sin(on-qn)),_.stroke(),_.beginPath(),_.moveTo(Vn,ai),_.lineTo(Vn+Ni*Math.cos(on+qn),ai+Ni*Math.sin(on+qn)),_.stroke();let Rn=Ni*.65;_.beginPath(),_.arc(Vn,ai,Rn,on-qn,on+qn),_.stroke(),_.strokeStyle="rgba(167,139,250,0.5)",_.lineWidth=1,_.setLineDash([4,3]),_.beginPath(),_.moveTo(Me.x,Me.y),_.lineTo(Vn,ai),_.stroke(),_.setLineDash([]),_.beginPath(),_.arc(Me.x,Me.y,3.5,0,Math.PI*2),_.fillStyle="#A78BFA",_.fill();let Pn=`${se.label}: ${se.distance.toFixed(2)}\xB0 (${se.distType})`;_.font="bold 11px system-ui, sans-serif";let js=_.measureText(Pn).width+12,us=20,Uo=Vn-js/2,hs=ai+Ni+6;_.beginPath(),_.roundRect?_.roundRect(Uo,hs,js,us,4):_.rect(Uo,hs,js,us),_.fillStyle=kt?"rgba(234,88,12,0.95)":"rgba(124,58,237,0.92)",_.fill(),_.fillStyle="#fff",_.textAlign="center",_.textBaseline="middle",_.fillText(Pn,Vn,hs+us/2),_.textAlign="left",_.textBaseline="alphabetic",se._hitRegion={mx:Vn,my:hs+us/2,pw:js,ph:us,bx:Uo,by:hs};return}let ee=tn(se.cenB.x,se.cenB.y,se.cenB.z);if(!ee)return;let we={x:(Me.x+ee.x)/2+Jt,y:(Me.y+ee.y)/2+Vt},Te=Math.max(32,Math.hypot(ee.x-Me.x,ee.y-Me.y)*.38),le=Math.atan2(Me.y-we.y,Me.x-we.x),Ge=Math.atan2(ee.y-we.y,ee.x-we.x);_.strokeStyle="rgba(124,58,237,0.4)",_.lineWidth=1,_.setLineDash([4,3]),_.beginPath(),_.moveTo(Me.x,Me.y),_.lineTo(we.x+Te*Math.cos(le),we.y+Te*Math.sin(le)),_.stroke(),_.beginPath(),_.moveTo(ee.x,ee.y),_.lineTo(we.x+Te*Math.cos(Ge),we.y+Te*Math.sin(Ge)),_.stroke(),_.setLineDash([]);let ke=Ge-le;for(;ke<-Math.PI;)ke+=2*Math.PI;for(;ke>Math.PI;)ke-=2*Math.PI;_.strokeStyle=Nt,_.lineWidth=1.8,_.beginPath(),_.arc(we.x,we.y,Te,le,le+ke,ke<0),_.stroke(),_.fillStyle=Nt;let at=le+Math.PI/2*Math.sign(ke),Xt=le+ke-Math.PI/2*Math.sign(ke),Yt=we.x+Te*Math.cos(le),qt=we.y+Te*Math.sin(le),pn=we.x+Te*Math.cos(le+ke),cn=we.y+Te*Math.sin(le+ke);_.beginPath(),_.moveTo(Yt,qt),_.lineTo(Yt-7*Math.cos(at-.35),qt-7*Math.sin(at-.35)),_.lineTo(Yt-7*Math.cos(at+.35),qt-7*Math.sin(at+.35)),_.closePath(),_.fill(),_.beginPath(),_.moveTo(pn,cn),_.lineTo(pn-7*Math.cos(Xt-.35),cn-7*Math.sin(Xt-.35)),_.lineTo(pn-7*Math.cos(Xt+.35),cn-7*Math.sin(Xt+.35)),_.closePath(),_.fill(),_.beginPath(),_.arc(Me.x,Me.y,3.5,0,Math.PI*2),_.fillStyle="#A78BFA",_.fill(),_.beginPath(),_.arc(ee.x,ee.y,3.5,0,Math.PI*2),_.fillStyle="#A78BFA",_.fill();let un=le+ke/2,Xn=we.x+(Te+18)*Math.cos(un),mn=we.y+(Te+18)*Math.sin(un),Yn=`${se.label}: ${se.distance.toFixed(2)}\xB0`;_.font="bold 11px system-ui, sans-serif";let ti=_.measureText(Yn).width+12,Yi=20,Cn=Xn-ti/2,pi=mn-Yi/2;_.beginPath(),_.roundRect?_.roundRect(Cn,pi,ti,Yi,4):_.rect(Cn,pi,ti,Yi),_.fillStyle=kt?"rgba(234,88,12,0.95)":"rgba(124,58,237,0.92)",_.fill(),_.fillStyle="#fff",_.textAlign="center",_.textBaseline="middle",_.fillText(Yn,Xn,mn),_.textAlign="left",_.textBaseline="alphabetic",se._hitRegion={mx:Xn,my:mn,pw:ti,ph:Yi,bx:Cn,by:pi}})}}let It=y.current?.transform?.alignQuaternion;k2(m.current,-te.rotation.x,-te.rotation.y,M.current,It)};Ee();let Xe=new ResizeObserver(()=>{let ve=I.clientWidth,Ve=I.clientHeight;if(ve>0&&Ve>0){de.setSize(ve,Ve);let Pe=$*te.zoom*Math.max(1,1.16*I.clientHeight/I.clientWidth),Be=ve/Ve;oe.left=-Pe*Be,oe.right=Pe*Be,oe.top=Pe,oe.bottom=-Pe,oe.updateProjectionMatrix()}});return Xe.observe(I),y.current={scene:B,camera:oe,renderer:de,group:null,geo:null},()=>{cancelAnimationFrame(g.current),Xe.disconnect(),Fe.removeEventListener("pointerdown",je),Fe.removeEventListener("wheel",ye),document.removeEventListener("pointermove",ht),document.removeEventListener("pointerup",yt),y.current?.group&&y.current.group.traverse(ve=>{ve.geometry&&ve.geometry.dispose(),ve.material&&(Array.isArray(ve.material)?ve.material.forEach(Ve=>Ve.dispose()):ve.material.dispose())}),de.dispose(),I.contains(de.domElement)&&I.removeChild(de.domElement)}},[]),(0,D.useEffect)(()=>{C.current=n},[n]),(0,D.useEffect)(()=>{P.current=Qe},[Qe]),(0,D.useEffect)(()=>{E.current=i},[i]),(0,D.useEffect)(()=>{T.current=Tt},[Tt]),(0,D.useEffect)(()=>{H.current=S},[S]),(0,D.useEffect)(()=>{J.current=fe},[fe]),(0,D.useEffect)(()=>{_e.current=ce},[ce]),(0,D.useEffect)(()=>{G.current=ae},[ae]),(0,D.useEffect)(()=>{j.current=Ne},[Ne]),(0,D.useEffect)(()=>{sn.current=Ae},[Ae]),(0,D.useEffect)(()=>{en.current=Ot},[Ot]),(0,D.useEffect)(()=>{zn.current=ge},[ge]),(0,D.useEffect)(()=>{if(!Ot.length||!Ot.some(k=>!k.annotationOffset||k.annotationOffset.x===0&&k.annotationOffset.y===0))return;let L=requestAnimationFrame(()=>{bt(k=>k.map(B=>B.annotationOffset&&(B.annotationOffset.x!==0||B.annotationOffset.y!==0)?B:{...B,annotationOffset:W(B.cenA,B.cenB,B.distType)}))});return()=>cancelAnimationFrame(L)},[Ot.length]),(0,D.useEffect)(()=>{h&&N(!0)},[h]),(0,D.useEffect)(()=>{if(!d){bt([]),Ce([]);return}if(Z!=="loaded")return;let I=y.current;if(!I?.brepData)return;let L=Km(d.faceA);if(L==null)return;let k=Km(d.faceB),B=I.brepData.faces[L],$=k!=null?I.brepData.faces[k]:null;if(!B?.center)return;let Le=new w(B.center[0],B.center[1],B.center[2]),oe=$?.center?new w($.center[0],$.center[1],$.center[2]):null,de=d.distType||(oe?"Perpendicular":"Outer Diameter"),ie=d.distance??d.nominal_3d??0,Se={key:`F_${L}`,type:"face",clickPt:Le,faceIdx:L},Oe=oe?[Se,{key:`F_${k}`,type:"face",clickPt:oe,faceIdx:k}]:[Se],Ie={id:`restored_${a||L}`,label:a||"Linked dim",faceA:Se.key,faceB:oe?`F_${k}`:null,faceAIdx:L,faceBIdx:k,cenA:{x:Le.x,y:Le.y,z:Le.z},cenB:oe?{x:oe.x,y:oe.y,z:oe.z}:null,distance:ie,distType:de,inspect:!0,annotationOffset:{x:0,y:0},displayLabel:`${a||"Linked dim"}: ${ie.toFixed(3)} mm`,_restored:!0};Ce(Oe),bt([Ie]),be(null)},[d,Z,a,i]),(0,D.useEffect)(()=>{i&&i.z_axis&&i.origin&&xt(!1)},[i]),(0,D.useEffect)(()=>{let I=L=>{(L.message?.includes("ResizeObserver")||L.message?.includes("Resize observer")||L.reason&&(L.reason.message?.includes("ResizeObserver")||L.reason.message?.includes("Resize observer")))&&(L.stopImmediatePropagation(),L.preventDefault())};return window.addEventListener("error",I),window.addEventListener("unhandledrejection",I),()=>{window.removeEventListener("error",I),window.removeEventListener("unhandledrejection",I)}},[]),(0,D.useEffect)(()=>{let I=y.current;if(!(!I?.group||!I?.brepData||!I?.transform)&&(I.featureHighlights&&I.featureHighlights.forEach(L=>I.group.remove(L)),I.featureHighlights=[],n&&n.length>0)){let L=I.transform,k=L.alignQuaternion,B=L.initialOffset,$=L.alignOffset,Le=I.geo?._nordicScale||1;n.forEach(oe=>{oe.face_ids&&A2(oe.face_ids).forEach(de=>{let ie=I.brepData.faces[de];if(!ie)return;let Se=[],Oe=ie.verts,Ie=ie.tris;for(let et=0;et<Ie.length/3;et++)for(let rt of[Ie[et*3],Ie[et*3+1],Ie[et*3+2]]){let te=new w(Oe[rt*3]-B.x-$.x,Oe[rt*3+1]-B.y-$.y,Oe[rt*3+2]-B.z-$.z).applyQuaternion(k);Se.push(te.x,te.y,te.z)}if(Se.length===0)return;let Ue=new hn;Ue.setAttribute("position",new $t(Se,3)),Ue.computeVertexNormals();let We=me==="section"?new Nn(new w(-1,0,0),0):null,pt=new Pi({color:9133302,transparent:!0,opacity:.55,side:jn,depthWrite:!1,clippingPlanes:We?[We]:[]}),ut=new Tn(Ue,pt);ut.name="__feature_surface_highlight",ut.scale.setScalar(Le*1.0008),I.featureHighlights.push(ut),I.group.add(ut)})})}},[n,Z,me]),(0,D.useEffect)(()=>{let I=y.current;if(!I?.group||!I?.brepData||!I?.transform)return;I.distanceHighlights&&I.distanceHighlights.forEach(de=>I.group.remove(de)),I.distanceHighlights=[],Ae.length===0&&I.faceMeasHighlights&&(I.faceMeasHighlights.forEach(de=>I.group.remove(de)),I.faceMeasHighlights=[]);let L=I.transform,k=L.alignQuaternion,B=L.initialOffset,$=L.alignOffset,Le=I.geo?._nordicScale||1,oe=(de,ie,Se)=>{let Oe=I.brepData.faces[de];if(!Oe)return null;let Ie=[],Ue=Oe.verts,We=Oe.tris;for(let te=0;te<We.length/3;te++)for(let Fe of[We[te*3],We[te*3+1],We[te*3+2]]){let je=new w(Ue[Fe*3]-B.x-$.x,Ue[Fe*3+1]-B.y-$.y,Ue[Fe*3+2]-B.z-$.z).applyQuaternion(k);Ie.push(je.x,je.y,je.z)}if(Ie.length===0)return null;let pt=new hn;pt.setAttribute("position",new $t(Ie,3)),pt.computeVertexNormals();let ut=me==="section"?new Nn(new w(-1,0,0),0):null,et=new Pi({color:ie,transparent:!0,opacity:Se,side:jn,depthWrite:!1,clippingPlanes:ut?[ut]:[]}),rt=new Tn(pt,et);return rt.scale.setScalar(Le*1.0006),rt};Ae.forEach(de=>{let ie=de&&typeof de=="object"?de.faceIdx:de;if(ie==null)return;let Se=oe(ie,1096065,.65);Se&&(I.distanceHighlights.push(Se),I.group.add(Se))})},[Ae,Ot,ge,Z,me]);let Pr=(0,D.useRef)(s);(0,D.useEffect)(()=>{Pr.current=s},[s]),(0,D.useEffect)(()=>{Pr.current&&Pr.current(Ot)},[Ot]),(0,D.useEffect)(()=>{t&&y.current&&Ct(t)},[t]),(0,D.useEffect)(()=>{if(!y.current?.geo)return;let I=Zt.find(L=>L.id===me)?.mode??me;_t(I,y.current.geo)},[me,Zt,Ze]),(0,D.useEffect)(()=>{let I=L=>{L.key==="Escape"&&(xe(!1),ze(!1))};return document.addEventListener("keydown",I),()=>document.removeEventListener("keydown",I)},[]),(0,D.useEffect)(()=>{let I=L=>{!ge&&!ae||L.target.tagName!=="INPUT"&&(L.key==="4"&&Ht("angle"),L.key==="1"&&Ht("vertex"),L.key==="2"&&Ht("edge"),L.key==="3"&&Ht("face"))};return document.addEventListener("keydown",I),()=>document.removeEventListener("keydown",I)},[ge,ae]),(0,D.useEffect)(()=>{let I=v.current,L=p.current;if(!I||!L)return;let k=new ResizeObserver(()=>{I.width=L.clientWidth,I.height=L.clientHeight,Zs()});return k.observe(L),()=>k.disconnect()},[Qe]),(0,D.useEffect)(()=>{Zs()},[Qe,K]);let Zs=(0,D.useCallback)(()=>{let I=v.current;if(!I)return;let L=I.getContext("2d");L.clearRect(0,0,I.width,I.height),Qe.forEach((k,B)=>{let $=Va.find(Oe=>Oe.id===k.type),Le=$?.color||"#1B72C4";L.strokeStyle=Le,L.lineWidth=2,L.setLineDash([]),L.strokeRect(k.x,k.y,k.w,k.h),L.fillStyle=Le+"22",L.fillRect(k.x,k.y,k.w,k.h);let oe=`${$?.icon||""} ${k.type} \xB7 ${B+1}`;L.font="bold 11px monospace";let de=L.measureText(oe).width,ie=k.x+4,Se=k.y<20?k.y+k.h-4:k.y-4;L.fillStyle=Le,L.fillRect(ie-2,Se-13,de+8,16),L.fillStyle="#fff",L.fillText(oe,ie+2,Se)})},[Qe]);function No(I){I.preventDefault();let L=v.current.getBoundingClientRect(),k=I.clientX-L.left,B=I.clientY-L.top,$=Qe.slice().reverse().find(Le=>k>=Le.x&&k<=Le.x+Le.w&&B>=Le.y&&B<=Le.y+Le.h);$&&At($.id)}function ac(I){let L=y.current;if(!L?.group||!L?.camera)return;let k=v.current.getBoundingClientRect(),B=new lt((I.clientX-k.left)/k.width*2-1,-((I.clientY-k.top)/k.height)*2+1),$=new Po;$.setFromCamera(B,L.camera);let Le=$.intersectObjects(L.group.children,!0);if(me==="section"){let et=new Nn(new w(-1,0,0),0);Le=Le.filter(rt=>{let te=rt.point.clone().applyMatrix4(rt.object.matrixWorld.clone().invert());return et.distanceToPoint(te)>=0})}let oe=Le.find(et=>et.face&&!et.object.name.startsWith("__"));if(!oe)return;let de=oe.face.normal.clone();de.clone().applyEuler(L.group.rotation).dot($.ray.direction)>0&&de.negate();let Se=Math.atan2(de.y,Math.sqrt(de.x*de.x+de.z*de.z)),Oe=Math.atan2(de.x,de.z),Ie=-Se,Ue=-Oe,We=et=>Math.round(et/(Math.PI/2))*(Math.PI/2),pt=We(Ie),ut=We(Ue);Lt({rx:pt,ry:ut,label:"Face"}),Je("draw"),r?.([de.x,de.y,de.z])}function Xa(){let I=U.current;I&&(I.rotation.set(0,0,0),I.quaternion.set(0,0,0,1),I.position.set(0,-1.5,0))}function lc(I){let L=U.current;if(!L)return;L.rotation.set(0,0,0),L.position.set(0,0,0);let k=new w(0,1,0),B=new w(Math.abs(I.x),Math.abs(I.y),Math.abs(I.z)),$=new Gi().setFromUnitVectors(k,B);L.quaternion.copy($)}function cc(I,L,k){let B=I.index,$=I.attributes.position,Le=B?B.count:$.count,oe=L.x!==0?"x":L.y!==0?"y":"z",de=[];for(let Ue=0;Ue<Le;Ue+=3){let We=B?B.getX(Ue):Ue,pt=B?B.getX(Ue+1):Ue+1,ut=B?B.getX(Ue+2):Ue+2,et=new w().fromBufferAttribute($,We),rt=new w().fromBufferAttribute($,pt),te=new w().fromBufferAttribute($,ut);Math.abs(et[oe])<.05&&Math.abs(rt[oe])<.05&&Math.abs(te[oe])<.05&&de.push(et.x,et.y,et.z,rt.x,rt.y,rt.z,te.x,te.y,te.z)}if(de.length===0)return null;let ie=new hn;ie.setAttribute("position",new $t(de,3)),ie.computeVertexNormals();let Se=me==="section"?new Nn(new w(-1,0,0),0):null,Oe=new Pi({color:14251782,transparent:!0,opacity:.4,side:jn,depthWrite:!1,clippingPlanes:Se?[Se]:[]}),Ie=new Tn(ie,Oe);return Ie.name="__base_highlight",Ie.scale.setScalar(k),Ie}function qh(I){let L=y.current;if(!L?.group||!L?.camera||!L?.geo||!L?.scene)return;let k=p.current.getBoundingClientRect(),B=new lt((I.clientX-k.left)/k.width*2-1,-((I.clientY-k.top)/k.height)*2+1);L.scene.updateMatrixWorld(!0);let $=new Po;$.setFromCamera(B,L.camera);let Le=$.intersectObjects(L.group.children,!0);if(me==="section"){let ye=new Nn(new w(-1,0,0),0);Le=Le.filter(Ee=>{let Xe=Ee.point.clone().applyMatrix4(Ee.object.matrixWorld.clone().invert());return ye.distanceToPoint(Xe)>=0})}let oe=Le.find(ye=>ye.face&&!ye.object.name.startsWith("__"));if(!oe)return;let de=L.geo,ie=de.attributes.position,Se=oe.face,Oe=Se.normal.clone();Oe.clone().applyEuler(L.group.rotation).dot($.ray.direction)>0&&Oe.negate();let Ue=new w().fromBufferAttribute(ie,Se.a),We=new w().fromBufferAttribute(ie,Se.b),pt=new w().fromBufferAttribute(ie,Se.c),ut=new w().addVectors(Ue,We).add(pt).divideScalar(3),et=[],rt=.999,te=.1,Fe=new Set,je=de.index,ht=je?je.count:ie.count;for(let ye=0;ye<ht;ye+=3){let Ee=je?je.getX(ye):ye,Xe=je?je.getX(ye+1):ye+1,ve=je?je.getX(ye+2):ye+2,Ve=new w().fromBufferAttribute(ie,Ee),Pe=new w().fromBufferAttribute(ie,Xe),Be=new w().fromBufferAttribute(ie,ve),It=new w,_=new w,dt=new w;if(_.subVectors(Be,Pe),dt.subVectors(Ve,Pe),It.crossVectors(_,dt).normalize(),It.dot(Oe)>rt){let Mt=new w().addVectors(Ve,Pe).add(Be).divideScalar(3);Math.abs(Mt.clone().sub(ut).dot(Oe))<te&&(Fe.has(Ee)||(Fe.add(Ee),et.push(Ve)),Fe.has(Xe)||(Fe.add(Xe),et.push(Pe)),Fe.has(ve)||(Fe.add(ve),et.push(Be)))}}let yt=new w;et.length>0?(et.forEach(ye=>yt.add(ye)),yt.divideScalar(et.length)):yt=ut,Et({hitNormal:Oe,centroid:yt,faceCenter:ut})}function b(I){if(!Pt)return;let{hitNormal:L,centroid:k}=Pt,B=y.current;if(!B?.geo||!B?.group)return;let $=B.geo,Le=$.index,oe=k.clone().negate();$.translate(oe.x,oe.y,oe.z);let de=new Gi().setFromUnitVectors(L,I);$.applyQuaternion(de);let ie=de.clone();$.computeBoundingBox();let Se=$.boundingBox,Oe=new w,Ie=I.x!==0?"x":I.y!==0?"y":"z";Oe[Ie]=-Se.min[Ie],$.translate(Oe.x,Oe.y,Oe.z),$.computeBoundingBox(),$.computeVertexNormals();let Ue=B.transform?.scale||1,We=B.transform?.initialOffset||new w(0,0,0),pt=B.transform?.alignOffset||new w(0,0,0),ut=B.transform?.alignQuaternion||new Gi,et=ut.clone().premultiply(ie),rt=ut.clone().invert(),te=et.clone().invert(),Fe=oe.clone().applyQuaternion(rt),je=Oe.clone().applyQuaternion(te),ht=pt.clone().sub(Fe).sub(je);B.transform={initialOffset:We,alignOffset:ht,alignQuaternion:et,scale:Ue};let yt=new w(0,0,0).applyQuaternion(te).add(ht).add(We);if(B.basePlane={normal:I.clone().applyQuaternion(te),point:yt},B.brepData){let Pe=L.clone().applyQuaternion(rt).negate();ne.current=Qm(B.brepData,$,Pe,B.transform)}B.baseHighlight=cc($,I,Ue);let ye=Zt.find(Pe=>Pe.id===me)?.mode??me;_t(ye,$),lc(I);let Ee=new w;$.boundingBox.getSize(Ee);let Xe=new w;$.boundingBox.getCenter(Xe),O.current=G_(B.brepData,Ee,Xe,B.basePlane),jt(!0),xt(!1),Et(null);let ve=L.clone().applyQuaternion(rt),Ve=k.clone().applyQuaternion(rt).add(pt).add(We);r?.({z_axis:[ve.x,ve.y,ve.z],origin:[Ve.x,Ve.y,Ve.z],target_normal:[I.x,I.y,I.z]})}function F(I){let L=y.current;if(!L?.group||!L?.camera||!L?.geo||!L?.scene)return;let k=p.current.getBoundingClientRect(),B=new lt((I.clientX-k.left)/k.width*2-1,-((I.clientY-k.top)/k.height)*2+1);L.scene.updateMatrixWorld(!0);let $=new Po,Le=2*(u.current?.zoom||1),oe=p.current.clientHeight||600;$.params.Line={threshold:6*(2*Le)/oe},$.setFromCamera(B,L.camera);let de=$.intersectObjects(L.group.children,!0);if(me==="section"){let Fe=new Nn(new w(-1,0,0),0);de=de.filter(je=>{let ht=je.point.clone().applyMatrix4(je.object.matrixWorld.clone().invert());return Fe.distanceToPoint(ht)>=0})}if(!de.length)return;let ie=L.geo,Se=L.transform,Oe=Se.alignQuaternion.clone().invert(),Ie=Se.alignQuaternion,Ue=Se.initialOffset,We=Se.alignOffset,pt=null,ut=null,et=null,rt=null;if(Ze==="vertex"){let Fe=de.find(Pe=>Pe.face&&!Pe.object.name.startsWith("__"));if(!Fe)return;let je=Fe.point.clone().applyMatrix4(Fe.object.matrixWorld.clone().invert()),ht=Fe.object.geometry.attributes.position,yt=1/0,ye=new w,Ee=new w;for(let Pe=0;Pe<ht.count;Pe++){Ee.fromBufferAttribute(ht,Pe);let Be=Ee.distanceTo(je);Be<yt&&(yt=Be,ye.copy(Ee))}pt=ye.clone().applyQuaternion(Oe).add(We).add(Ue),ut=`V_${ye.x.toFixed(2)}_${ye.y.toFixed(2)}_${ye.z.toFixed(2)}`;let Xe=Fe.object.scale.x,ve=new rc(.04,16,16),Ve=new Pi({color:15357964,depthTest:!1});et=new Tn(ve,Ve),et.position.copy(ye).multiplyScalar(Xe),et.renderOrder=2e3,et.name="__facemeas_highlight"}else if(Ze==="edge"){let Fe=de.find(Pe=>!Pe.face&&Pe.object.isLineSegments&&!Pe.object.name.startsWith("__"));if(!Fe)return;let je=Fe.index??0,ht=Fe.object._edgeIndexMap,yt=Fe.object.scale.x,ye=L.brepData,Ee=L.transform,Xe;if(ht&&ye&&Ee){let Pe=ht[je],Be=ye.edges[Pe];if(Be){let It=Be.points,_=Ee.alignQuaternion,dt=Ee.initialOffset,Mt=Ee.alignOffset,zt=[];for(let Ft=0;Ft<It.length;Ft+=3){let tn=new w(It[Ft]-dt.x-Mt.x,It[Ft+1]-dt.y-Mt.y,It[Ft+2]-dt.z-Mt.z).applyQuaternion(_).multiplyScalar(yt);zt.push(tn)}if(zt.length>=2){Xe=new nc(zt);let Ft=Math.floor(It.length/3/2)*3;pt=new w(It[Ft]-dt.x-Mt.x,It[Ft+1]-dt.y-Mt.y,It[Ft+2]-dt.z-Mt.z).applyQuaternion(_).clone().applyQuaternion(Oe).add(Mt).add(dt),ut=`E_${Pe}`}}}if(!Xe){let Pe=Fe.object.geometry.attributes.position,Be=new w().fromBufferAttribute(Pe,je),It=new w().fromBufferAttribute(Pe,je+1),_=new w().addVectors(Be,It).multiplyScalar(.5);pt=_.clone().applyQuaternion(Oe).add(We).add(Ue),ut=`E_${_.x.toFixed(2)}_${_.y.toFixed(2)}_${_.z.toFixed(2)}`;let dt=Be.clone().multiplyScalar(yt),Mt=It.clone().multiplyScalar(yt);Xe=new ic(dt,Mt)}let ve=new Fh(Xe,32,.015,6,!1),Ve=new Pi({color:15357964,depthTest:!1});et=new Tn(ve,Ve),et.renderOrder=2e3,et.name="__facemeas_highlight"}else{let Fe=de.find(ve=>ve.face&&!ve.object.name.startsWith("__"));if(!Fe||!L.brepData||!L.triFaceMap||(rt=L.triFaceMap[Fe.faceIndex??0],rt===void 0)||Ze==="angle"&&!L.brepData.faces[rt].normal)return;ut=`F_${rt}`;let je=L.brepData.faces[rt];if(!je)return;pt=new w(je.center[0],je.center[1],je.center[2]);let ht=[],yt=je.verts,ye=je.tris;for(let ve=0;ve<ye.length/3;ve++)for(let Ve of[ye[ve*3],ye[ve*3+1],ye[ve*3+2]]){let Pe=new w(yt[Ve*3]-Ue.x-We.x,yt[Ve*3+1]-Ue.y-We.y,yt[Ve*3+2]-Ue.z-We.z).applyQuaternion(Ie);ht.push(Pe.x,Pe.y,Pe.z)}let Ee=new hn;Ee.setAttribute("position",new $t(ht,3)),Ee.computeVertexNormals();let Xe=me==="section"?new Nn(new w(-1,0,0),0):null;et=new Tn(Ee,new Pi({color:1096065,transparent:!0,opacity:.45,side:jn,depthWrite:!1,clippingPlanes:Xe?[Xe]:[]})),et.name="__facemeas_highlight",et.scale.setScalar(ie._nordicScale||1)}if(!pt)return;if(L.faceMeasHighlights||(L.faceMeasHighlights=[]),Ae.some(Fe=>Fe.key===ut)){Ce(Fe=>Fe.filter(je=>je.key!==ut));return}L.group.add(et),L.faceMeasHighlights.push(et);let te=[...Ae,{key:ut,type:Ze==="angle"?"face":Ze,clickPt:pt,faceIdx:rt}];if(te.length===1)Ce(te);else if(te.length===2){let Fe=te[0],je=te[1],ht=Fe.clickPt.distanceTo(je.clickPt),yt="Point-to-Point",ye=null,Ee=null,Xe=null;if(Ze==="angle"&&Fe.type==="face"&&je.type==="face"&&L.brepData){let Be=parseInt(Fe.key.split("_")[1],10),It=parseInt(je.key.split("_")[1],10),_=L.brepData.faces[Be],dt=L.brepData.faces[It];if(_?.normal&&dt?.normal){let Mt=new w(_.normal[0],_.normal[1],_.normal[2]).normalize(),zt=new w(dt.normal[0],dt.normal[1],dt.normal[2]).normalize(),Ft=Math.max(-1,Math.min(1,Mt.dot(zt)));ye=Math.acos(Ft)*(180/Math.PI),ye>90&&(ye=180-ye),ht=ye,yt="Angle",Ee={x:Mt.x,y:Mt.y,z:Mt.z},Xe={x:zt.x,y:zt.y,z:zt.z}}}else if(Fe.type==="face"&&je.type==="face"&&L.brepData){let Be=parseInt(Fe.key.split("_")[1],10),It=parseInt(je.key.split("_")[1],10),_=L.brepData.faces[Be],dt=L.brepData.faces[It];if(_&&dt){let Mt=_.normal?new w(_.normal[0],_.normal[1],_.normal[2]).normalize():null,zt=dt.normal?new w(dt.normal[0],dt.normal[1],dt.normal[2]).normalize():null;_.type==="PLANE"&&dt.type==="PLANE"&&Mt&&zt&&Math.abs(Mt.dot(zt))>.99?(ht=Math.abs(Fe.clickPt.clone().sub(je.clickPt).dot(Mt)),yt="Perpendicular"):_.type==="PLANE"&&Mt?(ht=Math.abs(je.clickPt.clone().sub(Fe.clickPt).dot(Mt)),yt="Plane-to-Point"):dt.type==="PLANE"&&zt&&(ht=Math.abs(Fe.clickPt.clone().sub(je.clickPt).dot(zt)),yt="Point-to-Plane")}}else{let Be=It=>It.charAt(0).toUpperCase()+It.slice(1);yt=`${Be(Fe.type)}-to-${Be(je.type)}`}let Ve=yt==="Angle"?`Angle: ${ht.toFixed(2)}\xB0`:`${yt==="Point-to-Point"?"Dist":yt}: ${ht.toFixed(3)} mm`,Pe=a||`M${Ot.length+1}`;be({faceA:Fe.key,faceB:je.key,cenA:Fe.clickPt,cenB:je.clickPt,distance:ht,distType:yt,normalA:Ee,normalB:Xe,displayLabel:Ve}),it(Pe),Ce(te)}}function W(I,L,k){let B=y.current,$=v.current;if(!B?.camera||!$)return{x:0,y:-110};let Le=110,oe=pt=>{let ut=new w(pt.x,pt.y,pt.z);return ut.project(B.camera),{x:(ut.x+1)/2*$.width,y:(-ut.y+1)/2*$.height}},de=oe(I);if(!L)return{x:70,y:-40};let ie=oe(L),Se=ie.x-de.x,Oe=ie.y-de.y,Ie=Math.sqrt(Se*Se+Oe*Oe)||1,Ue=-Oe/Ie,We=Se/Ie;return We>0&&(Ue=-Ue,We=-We),{x:Ue*Le,y:We*Le}}function Y(){if(!re)return;let I=["Angle","Taper Angle","Included Angle"].includes(re.distType),L=mt.trim()||`M${Ot.length+1}`,k=W(re.cenA,re.cenB,re.distType),B={id:`FDM${Date.now()}`,label:L,faceA:re.faceA,faceB:re.faceB,cenA:{x:re.cenA.x,y:re.cenA.y,z:re.cenA.z},cenB:re.cenB?{x:re.cenB.x,y:re.cenB.y,z:re.cenB.z}:null,distance:re.distance,distType:re.distType,normalA:re.normalA??null,normalB:re.normalB??null,inspect:oi,annotationOffset:k,displayLabel:I?`${L}: ${re.distance.toFixed(2)}\xB0`:`${L}: ${re.distance.toFixed(3)} mm`};bt($=>[...$,B]),be(null),Ce([])}function V(){be(null),Ce([])}function He(I){let L=y.current;if(!L?.group||!L?.camera||!L?.geo||!L?.basePlane||!L?.transform||!L?.scene)return;let k=p.current.getBoundingClientRect(),B=new lt((I.clientX-k.left)/k.width*2-1,-((I.clientY-k.top)/k.height)*2+1);L.scene.updateMatrixWorld(!0);let $=new Po,Le=2*(u.current?.zoom||1),oe=p.current.clientHeight||600;$.params.Line={threshold:5*(2*Le)/oe},$.setFromCamera(B,L.camera);let de=$.intersectObjects(L.group.children,!0);if(me==="section"){let ye=new Nn(new w(-1,0,0),0);de=de.filter(Ee=>{let Xe=Ee.point.clone().applyMatrix4(Ee.object.matrixWorld.clone().invert());return ye.distanceToPoint(Xe)>=0})}if(!de.length)return;let ie=de.find(ye=>!ye.face&&ye.object.isLineSegments&&!ye.object.name.startsWith("__")),Se=de.find(ye=>ye.face&&!ye.object.name.startsWith("__")),Oe=ie&&(!Se||ie.distance<=Se.distance+.05)?ie:Se;if(!Oe)return;let Ie=!Oe.face,Ue=L.geo,We=L.transform,pt=We.alignQuaternion.clone().invert(),{normal:ut,point:et}=L.basePlane;L.faceMeasHighlights||(L.faceMeasHighlights=[]);let rt,te,Fe=null;if(Ie){rt=Oe.point.clone().applyMatrix4(Oe.object.matrixWorld.clone().invert()).applyQuaternion(pt).add(We.alignOffset).add(We.initialOffset);let Ee=Oe.object.geometry.attributes.position,Xe=Oe.index??0,ve=new w().fromBufferAttribute(Ee,Xe),Ve=new w().fromBufferAttribute(Ee,Xe+1),Pe=new hn;Pe.setAttribute("position",new $t([ve.x,ve.y,ve.z,Ve.x,Ve.y,Ve.z],3));let Be=me==="section"?new Nn(new w(-1,0,0),0):null;te=new Ys(Pe,new Xs({color:12891645,linewidth:3,clippingPlanes:Be?[Be]:[]})),te.name="__facemeas_highlight",te.scale.setScalar(Oe.object.scale.x)}else if(L.brepData&&L.triFaceMap){let ye=L.triFaceMap[Oe.faceIndex??0],Ee=L.brepData.faces[ye];if(!Ee)return;Fe=Ee.type,rt=new w(Ee.center[0],Ee.center[1],Ee.center[2]);let Xe=[],ve=Ee.verts,Ve=Ee.tris,Pe=We.alignQuaternion,Be=We.initialOffset,It=We.alignOffset;for(let Mt=0;Mt<Ve.length/3;Mt++)for(let zt of[Ve[Mt*3],Ve[Mt*3+1],Ve[Mt*3+2]]){let Ft=new w(ve[zt*3]-Be.x-It.x,ve[zt*3+1]-Be.y-It.y,ve[zt*3+2]-Be.z-It.z).applyQuaternion(Pe);Xe.push(Ft.x,Ft.y,Ft.z)}let _=new hn;_.setAttribute("position",new $t(Xe,3)),_.computeVertexNormals();let dt=me==="section"?new Nn(new w(-1,0,0),0):null;te=new Tn(_,new Pi({color:10980346,transparent:!0,opacity:.45,side:jn,depthWrite:!1,clippingPlanes:dt?[dt]:[]})),te.name="__facemeas_highlight",te.scale.setScalar(Ue._nordicScale||1)}else{let ye=Ue.attributes.position,Ee=Ue.index,Xe=Ee?Ee.count/3:ye.count/3,ve=new Int32Array(Xe),Ve=new Int32Array(Xe),Pe=new Int32Array(Xe),Be=new Float32Array(Xe),It=new Float32Array(Xe),_=new Float32Array(Xe);for(let De=0;De<Xe;De++){let se=Ee?Ee.getX(De*3):De*3,kt=Ee?Ee.getX(De*3+1):De*3+1,Nt=Ee?Ee.getX(De*3+2):De*3+2;ve[De]=se,Ve[De]=kt,Pe[De]=Nt;let Jt=ye.getX(se),Vt=ye.getY(se),Me=ye.getZ(se),ee=ye.getX(kt),we=ye.getY(kt),Te=ye.getZ(kt),le=ye.getX(Nt),Ge=ye.getY(Nt),ke=ye.getZ(Nt),at=le-ee,Xt=Ge-we,Yt=ke-Te,qt=Jt-ee,pn=Vt-we,cn=Me-Te,un=Xt*cn-Yt*pn,Xn=Yt*qt-at*cn,mn=at*pn-Xt*qt,Yn=Math.sqrt(un*un+Xn*Xn+mn*mn)||1;Be[De]=un/Yn,It[De]=Xn/Yn,_[De]=mn/Yn}let dt=1e-4,Mt=new Map,zt=new Int32Array(ye.count);for(let De=0;De<ye.count;De++){let se=`${Math.round(ye.getX(De)/dt)}_${Math.round(ye.getY(De)/dt)}_${Math.round(ye.getZ(De)/dt)}`;Mt.has(se)||Mt.set(se,De),zt[De]=Mt.get(se)}let Ft=new Map;for(let De=0;De<Xe;De++){let se=zt[ve[De]],kt=zt[Ve[De]],Nt=zt[Pe[De]];for(let[Jt,Vt]of[[se,kt],[kt,Nt],[se,Nt]]){let Me=Jt<Vt?`${Jt}_${Vt}`:`${Vt}_${Jt}`,ee=Ft.get(Me);ee===void 0?Ft.set(Me,De):ee!==De&&Ft.set(Me,[ee,De])}}let tn=Array.from({length:Xe},()=>[]);for(let De of Ft.values())Array.isArray(De)&&(tn[De[0]].push(De[1]),tn[De[1]].push(De[0]));let On=.866,Ii=Oe.faceIndex??0,Wi=new Uint8Array(Xe),Di=[],qa=[Ii];for(Wi[Ii]=1;qa.length;){let De=qa.shift();Di.push(De);for(let se of tn[De])Wi[se]||Be[De]*Be[se]+It[De]*It[se]+_[De]*_[se]>On&&(Wi[se]=1,qa.push(se))}let hc=0,ot=0,vn=0,ei=[];for(let De of Di){let se=ve[De],kt=Ve[De],Nt=Pe[De],Jt=ye.getX(se),Vt=ye.getY(se),Me=ye.getZ(se),ee=ye.getX(kt),we=ye.getY(kt),Te=ye.getZ(kt),le=ye.getX(Nt),Ge=ye.getY(Nt),ke=ye.getZ(Nt);hc+=(Jt+ee+le)/3,ot+=(Vt+we+Ge)/3,vn+=(Me+Te+ke)/3,ei.push(Jt,Vt,Me,ee,we,Te,le,Ge,ke)}hc/=Di.length,ot/=Di.length,vn/=Di.length,rt=new w(hc,ot,vn).applyQuaternion(pt).add(We.alignOffset).add(We.initialOffset);let Kt=new hn;Kt.setAttribute("position",new $t(ei,3)),Kt.computeVertexNormals();let _n=me==="section"?new Nn(new w(-1,0,0),0):null;te=new Tn(Kt,new Pi({color:10980346,transparent:!0,opacity:.45,side:jn,depthWrite:!1,clippingPlanes:_n?[_n]:[]})),te.name="__facemeas_highlight",te.scale.setScalar(Ue._nordicScale||1)}let je=rt.clone().sub(et).dot(ut),ht=Math.abs(je),yt=rt.clone().sub(ut.clone().multiplyScalar(je));L.faceMeasHighlights.push(te),L.group.add(te),$e(ye=>[...ye,{id:`FM${Date.now()}`,label:`F${ye.length+1}`,sx:rt.x,sy:rt.y,sz:rt.z,fx:yt.x,fy:yt.y,fz:yt.z,height:ht,faceType:Fe}])}function st(I){if(I.button===1){let B=u.current;B.isDragging=!0,B.prevMouse={x:I.clientX,y:I.clientY};return}if(!K&&!ge&&!ae&&!ct){let B=v.current.getBoundingClientRect(),$=I.clientX-B.left,Le=I.clientY-B.top,oe=16,de=en.current||[];for(let ie of de){if(!ie._hitRegion)continue;let{mx:Se,my:Oe,pw:Ie,ph:Ue,bx:We,by:pt}=ie._hitRegion,ut=$>=We-4&&$<=We+Ie+4&&Le>=pt-4&&Le<=pt+Ue+4,et=ie._hitRegion.x!=null&&Math.hypot($-ie._hitRegion.x,Le-ie._hitRegion.y)<oe;if(ut||et){I.stopPropagation();let rt=dn.current;rt.active=!0,rt.dimId=ie.id,rt.startX=$,rt.startY=Le,rt.baseOffsetX=ie.annotationOffset?.x??0,rt.baseOffsetY=ie.annotationOffset?.y??0,u.current.isDragging=!1,u.current._dimDragging=!0;return}}}if(!K){if(ge){F(I);return}if(ae){He(I);return}ct&&!f&&qh(I);return}if(qe==="align"){ac(I);return}if(qe!=="draw")return;let L=u.current;if(L.datumLocked&&L.datum&&!R.current)return;let k=v.current.getBoundingClientRect();x.current={active:!0,startX:I.clientX-k.left,startY:I.clientY-k.top,curX:I.clientX-k.left,curY:I.clientY-k.top}}function ft(I){let L=v.current.getBoundingClientRect(),k=I.clientX-L.left,B=I.clientY-L.top;if(dn.current.active){let Ie=dn.current,Ue=k-Ie.startX,We=B-Ie.startY;bt(pt=>pt.map(ut=>ut.id===Ie.dimId?{...ut,annotationOffset:{x:Ie.baseOffsetX+Ue,y:Ie.baseOffsetY+We}}:ut));return}if(!K||!x.current.active)return;x.current.curX=k,x.current.curY=B,Zs();let{startX:$,startY:Le,curX:oe,curY:de}=x.current,Se=v.current.getContext("2d"),Oe=Va.find(Ie=>Ie.id===wt);Se.strokeStyle=Oe?.color||"#1B72C4",Se.lineWidth=2,Se.setLineDash([5,3]),Se.strokeRect($,Le,oe-$,de-Le),Se.setLineDash([])}function vt(I){if(dn.current.active){dn.current.active=!1,dn.current.dimId=null,u.current._dimDragging=!1,Pr.current&&Pr.current(en.current);return}if(!K||!x.current.active)return;x.current.active=!1;let{startX:L,startY:k,curX:B,curY:$}=x.current,Le=B-L,oe=$-k;if(Math.abs(Le)<8||Math.abs(oe)<8)return;let de=u.current,ie={id:++L2,type:wt,x:Math.min(L,B),y:Math.min(k,$),w:Math.abs(Le),h:Math.abs(oe),rx:de.rotation.x,ry:de.rotation.y,zoom:de.zoom};Wt(Se=>{let Oe=[...Se,ie];return e?.(Oe),Oe})}function At(I){Wt(L=>{let k=L.filter(B=>B.id!==I);return e?.(k),k})}function _t(I,L){let{scene:k}=y.current,B=k.getObjectByName("__part_group");B&&k.remove(B);let $=new is;$.name="__part_group";let Le=L._nordicScale||1,oe=y.current?.brepData,de=y.current?.transform;function ie(Ie,Ue){let We=me==="section"?new Nn(new w(-1,0,0),0):null,pt=new Xs({color:Ie,transparent:!0,opacity:Ue,clippingPlanes:We?[We]:[]}),ut;if(oe&&de){let et=[],rt=[],te=de.alignQuaternion,Fe=de.initialOffset,je=de.alignOffset;for(let yt=0;yt<oe.edges.length;yt++){let Ee=oe.edges[yt].points;for(let Xe=0;Xe+3<Ee.length;Xe+=3){let ve=new w(Ee[Xe]-Fe.x-je.x,Ee[Xe+1]-Fe.y-je.y,Ee[Xe+2]-Fe.z-je.z).applyQuaternion(te),Ve=new w(Ee[Xe+3]-Fe.x-je.x,Ee[Xe+4]-Fe.y-je.y,Ee[Xe+5]-Fe.z-je.z).applyQuaternion(te);et.push(ve.x,ve.y,ve.z,Ve.x,Ve.y,Ve.z),rt.push(yt,yt)}}let ht=new hn;ht.setAttribute("position",new $t(et,3)),ut=new Ys(ht,pt),ut._edgeIndexMap=rt}else ut=new Ys(new Oh(L,15),pt);return ut.scale.setScalar(Le*1.0005),ut}let Se=Ze==="edge"?0:2236962,Oe=Ze==="edge"?.7:.8;if(I==="solid"){let Ie=new za({color:13682877,specular:2631720,shininess:8,side:jn}),Ue=new Tn(L,Ie);Ue.scale.setScalar(Le),$.add(Ue,ie(Se,Oe))}else if(I==="section"){let Ie=new Nn(new w(-1,0,0),0),Ue=new za({color:13682877,specular:2631720,shininess:8,side:jn,clippingPlanes:[Ie]}),We=new Tn(L,Ue);We.scale.setScalar(Le),$.add(We,ie(Se,Oe))}else if(I==="wireframe"){let Ie=new Pi({color:3900150,wireframe:!0}),Ue=new Tn(L,Ie);Ue.scale.setScalar(Le),$.add(Ue)}else if(I==="xray"){let Ie=new za({color:13156532,specular:1118481,shininess:6,transparent:!0,opacity:.3,side:jn,depthWrite:!1}),Ue=new Tn(L,Ie);Ue.scale.setScalar(Le),$.add(Ue,ie(Ze==="edge"?0:1798852,.7))}if(Ze==="vertex"){let Ie=[],Ue=y.current?.brepData,We=y.current?.transform;if(Ue&&We){let rt=We.alignQuaternion,te=We.initialOffset,Fe=We.alignOffset;for(let je of Ue.edges){let ht=je.points;if(ht&&ht.length>=3){let yt=new w(ht[0]-te.x-Fe.x,ht[1]-te.y-Fe.y,ht[2]-te.z-Fe.z).applyQuaternion(rt);if(Ie.push(yt.x,yt.y,yt.z),ht.length>=6){let ye=new w(ht[ht.length-3]-te.x-Fe.x,ht[ht.length-2]-te.y-Fe.y,ht[ht.length-1]-te.z-Fe.z).applyQuaternion(rt);Ie.push(ye.x,ye.y,ye.z);let Ee=Math.floor(ht.length/3/2)*3;if(Ee>0&&Ee<ht.length-3){let Xe=new w(ht[Ee]-te.x-Fe.x,ht[Ee+1]-te.y-Fe.y,ht[Ee+2]-te.z-Fe.z).applyQuaternion(rt);Ie.push(Xe.x,Xe.y,Xe.z)}}}}}let pt=new hn;Ie.length>0?pt.setAttribute("position",new $t(Ie,3)):pt.setAttribute("position",L.attributes.position);let ut=new tc({color:0,size:5,sizeAttenuation:!1,depthTest:!0}),et=new Ih(pt,ut);et.scale.setScalar(Le),et.name="__vertex_helper",$.add(et)}y.current?.baseHighlight&&$.add(y.current.baseHighlight),y.current?.faceMeasHighlights&&y.current.faceMeasHighlights.forEach(Ie=>$.add(Ie)),y.current?.pendingFaceHighlights&&y.current.pendingFaceHighlights.forEach(Ie=>$.add(Ie)),y.current?.featureHighlights&&y.current.featureHighlights.forEach(Ie=>$.add(Ie)),y.current?.distanceHighlights&&y.current.distanceHighlights.forEach(Ie=>$.add(Ie)),k.add($),y.current.group=$}async function Ct(I){Q("loading"),Xa();try{console.log("[Model3DViewer] Loading model:",{path:I.path,name:I.name,ext:I.ext});let L=An(I.data);if(!L)throw new Error("parse failed");console.log("[Model3DViewer] Model loaded successfully"),L.computeBoundingBox();let k=new w;L.boundingBox.getSize(k);let B=3/Math.max(k.x,k.y,k.z),$=new w;if(L.boundingBox.getCenter($),L.translate(-$.x,-$.y,-$.z),L._nordicScale=B,y.current.transform={initialOffset:$.clone(),alignOffset:new w(0,0,0),alignQuaternion:new Gi,scale:B},y.current.geo=L,y.current.brepData=L._brepData||null,y.current.triFaceMap=L._triFaceMap||null,O.current=G_(L._brepData,k,$),ne.current=Qm(L._brepData,L,new w(0,0,1),y.current.transform),console.log("DETECTED DIMS:",ne.current,"BBOX:",k),y.current.baseHighlight=null,y.current.faceMeasHighlights=[],$e([]),i&&i.z_axis&&i.origin){let oe=new w(...i.z_axis),de=new w(...i.origin),ie=i.target_normal?new w(...i.target_normal):new w(0,0,-1),Oe=de.clone().sub($).clone().negate();L.translate(Oe.x,Oe.y,Oe.z);let Ie=new Gi().setFromUnitVectors(oe,ie);L.applyQuaternion(Ie),L.computeBoundingBox();let Ue=L.boundingBox,We=new w,pt=ie.x!==0?"x":ie.y!==0?"y":"z";We[pt]=-Ue.min[pt],L.translate(We.x,We.y,We.z),L.computeBoundingBox(),L.computeVertexNormals();let ut=We.clone().applyQuaternion(Ie.clone().invert()),et=new w(0,0,0).sub(Oe).sub(ut);y.current.transform={initialOffset:$.clone(),alignOffset:et,alignQuaternion:Ie,scale:B};let rt=new w(0,0,0).applyQuaternion(Ie.clone().invert()).add(et).add($);if(y.current.basePlane={normal:ie.clone().applyQuaternion(Ie.clone().invert()),point:rt},L._brepData){let te=oe.clone().negate();ne.current=Qm(L._brepData,L,te,y.current.transform)}y.current.baseHighlight=cc(L,ie,B),lc(ie),jt(!0),xt(!1)}else xt(!1),jt(!1);let Le=Zt.find(oe=>oe.id===me)?.mode??me;_t(Le,L),Q("loaded")}catch(L){console.error("Model load error:",L),Q("error")}}function An(I){let L=0;for(let de of I.faces)L+=de.tris.length/3;let k=new Float32Array(L*9),B=new Float32Array(L*9),$=new Int32Array(L),Le=0;for(let de=0;de<I.faces.length;de++){let ie=I.faces[de],Se=ie.verts,Oe=ie.tris,Ie=Oe.length/3,Ue=ie.type==="CYLINDER",We=ie.type==="CONE",pt=ie.type==="PLANE",ut=ie.axisOrigin&&ie.axisOrigin[0]?ie.axisOrigin[0]:0,et=ie.axisOrigin&&ie.axisOrigin[1]?ie.axisOrigin[1]:0,rt=ie.axisOrigin&&ie.axisOrigin[2]?ie.axisOrigin[2]:0,te=ie.axisDir&&ie.axisDir[0]?ie.axisDir[0]:0,Fe=ie.axisDir&&ie.axisDir[1]?ie.axisDir[1]:0,je=ie.axisDir&&ie.axisDir[2]?ie.axisDir[2]:1,ht=ie.normal&&ie.normal[0]?ie.normal[0]:0,yt=ie.normal&&ie.normal[1]?ie.normal[1]:0,ye=ie.normal&&ie.normal[2]?ie.normal[2]:1,Ee=null;if(!Ue&&!We&&!pt){let Xe=Se.length/3;Ee=new Float32Array(Xe*3);for(let ve=0;ve<Ie;ve++){let Ve=Oe[ve*3],Pe=Oe[ve*3+1],Be=Oe[ve*3+2],It=Se[Pe*3]-Se[Ve*3],_=Se[Pe*3+1]-Se[Ve*3+1],dt=Se[Pe*3+2]-Se[Ve*3+2],Mt=Se[Be*3]-Se[Ve*3],zt=Se[Be*3+1]-Se[Ve*3+1],Ft=Se[Be*3+2]-Se[Ve*3+2],tn=_*Ft-dt*zt,On=dt*Mt-It*Ft,Ii=It*zt-_*Mt,Wi=Math.sqrt(tn*tn+On*On+Ii*Ii)||1;tn/=Wi,On/=Wi,Ii/=Wi;for(let Di of[Ve,Pe,Be])Ee[Di*3]+=tn,Ee[Di*3+1]+=On,Ee[Di*3+2]+=Ii}for(let ve=0;ve<Xe;ve++){let Ve=Math.sqrt(Ee[ve*3]**2+Ee[ve*3+1]**2+Ee[ve*3+2]**2)||1;Ee[ve*3]/=Ve,Ee[ve*3+1]/=Ve,Ee[ve*3+2]/=Ve}}for(let Xe=0;Xe<Ie;Xe++){let ve=Oe[Xe*3],Ve=Oe[Xe*3+1],Pe=Oe[Xe*3+2],Be=Le*9;if(k[Be]=Se[ve*3],k[Be+1]=Se[ve*3+1],k[Be+2]=Se[ve*3+2],k[Be+3]=Se[Ve*3],k[Be+4]=Se[Ve*3+1],k[Be+5]=Se[Ve*3+2],k[Be+6]=Se[Pe*3],k[Be+7]=Se[Pe*3+1],k[Be+8]=Se[Pe*3+2],Ue||We)for(let It=0;It<3;It++){let _=Oe[Xe*3+It],dt=Se[_*3]-ut,Mt=Se[_*3+1]-et,zt=Se[_*3+2]-rt,Ft=dt*te+Mt*Fe+zt*je,tn=dt-Ft*te,On=Mt-Ft*Fe,Ii=zt-Ft*je,Wi=Math.sqrt(tn*tn+On*On+Ii*Ii)||1;B[Be+It*3]=tn/Wi,B[Be+It*3+1]=On/Wi,B[Be+It*3+2]=Ii/Wi}else pt?(B[Be]=ht,B[Be+1]=yt,B[Be+2]=ye,B[Be+3]=ht,B[Be+4]=yt,B[Be+5]=ye,B[Be+6]=ht,B[Be+7]=yt,B[Be+8]=ye):(B[Be]=Ee[ve*3],B[Be+1]=Ee[ve*3+1],B[Be+2]=Ee[ve*3+2],B[Be+3]=Ee[Ve*3],B[Be+4]=Ee[Ve*3+1],B[Be+5]=Ee[Ve*3+2],B[Be+6]=Ee[Pe*3],B[Be+7]=Ee[Pe*3+1],B[Be+8]=Ee[Pe*3+2]);$[Le]=de,Le++}}let oe=new hn;return oe.setAttribute("position",new di(k,3)),oe.setAttribute("normal",new di(B,3)),oe._brepData=I,oe._triFaceMap=$,oe}async function Li(I){if(!window.nordic)return fr();let L=await window.nordic.readSTL(I);if(!L.success)throw new Error(L.error);return Bn(Uint8Array.from(atob(L.data),k=>k.charCodeAt(0)).buffer)}function Bn(I){let L=new DataView(I),k=L.getUint32(80,!0),B=new hn,$=new Float32Array(k*9),Le=new Float32Array(k*9),oe=84;for(let de=0;de<k;de++){let ie=L.getFloat32(oe,!0),Se=L.getFloat32(oe+4,!0),Oe=L.getFloat32(oe+8,!0);oe+=12;for(let Ie=0;Ie<3;Ie++){let Ue=de*9+Ie*3;$[Ue]=L.getFloat32(oe,!0),$[Ue+1]=L.getFloat32(oe+4,!0),$[Ue+2]=L.getFloat32(oe+8,!0),Le[Ue]=ie,Le[Ue+1]=Se,Le[Ue+2]=Oe,oe+=12}oe+=2}return B.setAttribute("position",new di($,3)),B.setAttribute("normal",new di(Le,3)),B}function fr(){return new Uh(.65,.65,3.5,16)}(0,D.useEffect)(()=>{u.current.datum=z,u.current.datumLocked=tt,tt&&z&&(u.current.snapTarget={x:z.rx,y:z.ry}),R.current=!z||!tt,ln(R.current)},[z,tt]);function fn(I,L){u.current.snapTarget={x:I,y:L}}function Lt(I){Kn(I),St(!0),u.current.snapTarget={x:I.rx,y:I.ry}}function Ya(){if(Kn(null),St(!1),R.current=!0,ln(!0),Xa(),y.current&&(y.current.baseHighlight=null,y.current.scene?.getObjectByName("__part_group")&&y.current.geo)){let L=Zt.find(k=>k.id===me)?.mode??me;_t(L,y.current.geo)}}function yn(I){let L=m.current;if(!L)return null;let k=L.getBoundingClientRect(),B=L.width/k.width;return{mx:(I.clientX-k.left)*B,my:(I.clientY-k.top)*B,S:L.width}}function zr(I){let L=yn(I);if(!L)return;let k=u.current,B=y.current?.transform?.alignQuaternion,$=V_(L.mx,L.my,L.S,-k.rotation.x,-k.rotation.y,B);if(!$)return;let Le=qs($.n[0],$.n[1],$.n[2],E.current,B);fn(Le.rx,Le.ry)}function uc(I){let L=yn(I);if(!L)return;let k=u.current,B=y.current?.transform?.alignQuaternion,$=V_(L.mx,L.my,L.S,-k.rotation.x,-k.rotation.y,B);M.current=$?$.id:null}let ls=Ae.length===1?Ae[0]&&typeof Ae[0]=="object"?Ae[0].faceIdx:Ae[0]:null,gt=ls!==null&&y.current?.brepData?.faces?y.current.brepData.faces[ls]:null,Hn=gt&&(gt.type==="CYLINDER"||gt.type==="CONE"||gt.type==="TORUS"),Lr=gt&&gt.type==="CONE"&&gt.semiAngle!=null,cs=Lr?Math.abs(gt.semiAngle)*(180/Math.PI):0,fi=cs*2;return D.default.createElement("div",{className:`model3d-viewer${ue?" model3d-viewer--fullscreen":""}${K?" model3d-viewer--annotating":""}`},Z==="loaded"&&D.default.createElement("div",{className:"model3d-toolbar",style:{justifyContent:c?"flex-end":"space-between"}},!c&&(K?D.default.createElement("div",{className:"model3d-toolbar-group"},D.default.createElement("span",{style:{fontSize:"11px",fontWeight:"bold",color:"var(--text-secondary)"}},"\u270F\uFE0F ANNOTATION MODE")):D.default.createElement("div",{className:"model3d-toolbar-group"},Zt.map(I=>D.default.createElement("button",{key:I.id,className:`model3d-toolbar-btn ${me===I.id?"active":""}`,onClick:()=>q(I.id),title:I.label},D.default.createElement("span",{className:"rail-icon"},I.icon),D.default.createElement("span",{className:"rail-label"},I.label))))),D.default.createElement("div",{className:"model3d-toolbar-group"},!c&&(()=>{let I=y.current?.transform?.alignQuaternion;return k_(i,I).map(L=>D.default.createElement("button",{key:L.id,className:"model3d-toolbar-btn",onClick:()=>fn(L.rx,L.ry),title:`Snap to ${L.label} view`},L.label))})(),!c&&D.default.createElement("div",{className:"model3d-toolbar-separator"}),!c&&D.default.createElement("button",{className:`model3d-toolbar-btn${Tt?" active":""}`,onClick:()=>A(I=>!I),title:"Toggle datum frame axes"},"Axes"),!c&&D.default.createElement("button",{className:`model3d-toolbar-btn${ge?" active":""}`,onClick:()=>{Ce([]),Ht("face"),N(I=>Ze==="angle"||!I),xt(!1),nt(!1)},title:"Measure distance between two faces",style:{color:"var(--blue)",fontWeight:"bold"}},"\u{1F4CF} Measure Faces"),!c&&D.default.createElement("button",{className:`model3d-toolbar-btn${ge&&Ze==="angle"?" active":""}`,onClick:()=>{N(!0),Ht("angle"),xt(!1),nt(!1),Ce([])},title:"Measure angle between two faces",style:{color:"#7C3AED",fontWeight:"bold"}},"\u2220 Measure Angle"),!f&&D.default.createElement("button",{className:`model3d-toolbar-btn${ct?" active":""}`,onClick:()=>{xt(!0),jt(!1),nt(!1),N(!1)},title:"Identify the base of the product",style:{color:"#D97706",fontWeight:"bold"}},"\u{1F4CD} Set Base"))),D.default.createElement("div",{className:"model3d-viewport",style:{flex:1,position:"relative",minHeight:0,display:"flex",flexDirection:"column"}},Z==="loaded"&&ge&&D.default.createElement("div",{className:"model3d-base-banner",style:{background:"var(--bg-surface)",borderColor:"var(--blue-border)",boxShadow:"0 4px 20px rgba(249, 115, 22, 0.15)",pointerEvents:"auto"}},D.default.createElement("span",{className:"base-banner-icon",style:{color:"var(--blue)"}},"\u{1F4CF}"),D.default.createElement("div",{className:"base-banner-text-group"},D.default.createElement("div",{className:"base-banner-title",style:{color:"var(--text-primary)"}},Ze==="angle"?"Angle between flat faces":"Measure by "+Ze),D.default.createElement("div",{className:"base-banner-sub",style:{color:"var(--text-secondary)"}},Ae.length===0?"Select the first "+(Ze==="angle"?"flat face":Ze):Hn?`Selected ${gt.type} (R ${gt.radius.toFixed(3)} mm / \u2300 ${(gt.radius*2).toFixed(3)} mm). Click second face or save parameters.`:"Select the second "+(Ze==="angle"?"flat face":Ze))),Hn&&(()=>{let I=gt.radius*2,L=0;if(gt.axisDir&&gt.verts){let k=new w(gt.axisDir[0],gt.axisDir[1],gt.axisDir[2]).normalize(),B=gt.verts,$=1/0,Le=-1/0;for(let oe=0;oe<B.length/3;oe++){let ie=new w(B[oe*3],B[oe*3+1],B[oe*3+2]).dot(k);ie<$&&($=ie),ie>Le&&(Le=ie)}Le>$&&(L=Le-$)}return D.default.createElement("div",{style:{display:"flex",gap:6,marginLeft:"auto",marginRight:10,alignItems:"center"}},Lr&&D.default.createElement("div",{style:{display:"flex",gap:6,alignItems:"center",padding:"2px 8px",background:"rgba(124,58,237,0.10)",borderRadius:5,border:"1px dashed rgba(124,58,237,0.5)"}},D.default.createElement("span",{style:{fontSize:11,color:"#c4b5fd",fontWeight:600}},"\u2220 Draft: ",D.default.createElement("strong",{style:{color:"#e9d5ff"}},cs.toFixed(2),"\xB0"),"\xA0\xA0Included: ",D.default.createElement("strong",{style:{color:"#e9d5ff"}},fi.toFixed(2),"\xB0")),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>{be({faceA:Ae[0]?.key??Ae[0],faceB:null,cenA:new w(gt.center[0],gt.center[1],gt.center[2]),cenB:null,distance:cs,distType:"Taper Angle",normalA:gt.axisDir?{x:gt.axisDir[0],y:gt.axisDir[1],z:gt.axisDir[2]}:null,normalB:null,displayLabel:`Draft: ${cs.toFixed(2)}\xB0`}),it(a||`TAPER${Ot.filter(k=>k.distType==="Taper Angle").length+1}`),Ce([])},style:{background:"rgba(124,58,237,0.85)",borderColor:"rgba(124,58,237,0.9)",color:"#fff",fontWeight:"bold",cursor:"pointer"}},"\u2220 Save Draft Angle"),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>{be({faceA:Ae[0]?.key??Ae[0],faceB:null,cenA:new w(gt.center[0],gt.center[1],gt.center[2]),cenB:null,distance:fi,distType:"Included Angle",normalA:gt.axisDir?{x:gt.axisDir[0],y:gt.axisDir[1],z:gt.axisDir[2]}:null,normalB:null,displayLabel:`Included: ${fi.toFixed(2)}\xB0`}),it(a||`INCL${Ot.filter(k=>k.distType==="Included Angle").length+1}`),Ce([])},style:{background:"rgba(124,58,237,0.85)",borderColor:"rgba(124,58,237,0.9)",color:"#fff",fontWeight:"bold",cursor:"pointer"}},"\u2220 Save Included")),D.default.createElement("div",{style:{display:"flex",alignItems:"center",gap:6,background:"rgba(255,255,255,0.05)",padding:"2px 8px",borderRadius:4,border:"1px dashed var(--border-mid)"}},D.default.createElement("select",{value:$s,onChange:k=>Do(k.target.value),style:{padding:"4px 6px",fontSize:11,background:"var(--bg-subtle, #2d2d2d)",color:"var(--text-primary, #fff)",border:"1px solid var(--border-mid, #444)",borderRadius:4,cursor:"pointer"}},D.default.createElement("option",{value:"Convex Fillet"},"Convex Fillet"),D.default.createElement("option",{value:"Concave Radius"},"Concave Radius"),D.default.createElement("option",{value:"Blend"},"Blend"),D.default.createElement("option",{value:"Other"},"Other")),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>{let k=gt.radius;be({faceA:Ae[0],faceB:null,cenA:new w(gt.center[0],gt.center[1],gt.center[2]),cenB:null,distance:k,distType:$s,displayLabel:`R ${k.toFixed(3)} mm`}),it(a||`${$s.replace(/\s+/g,"")}${Ot.filter(B=>B.distType===$s).length+1}`),Ce([])},style:{background:"#ea580c",borderColor:"#ea580c",color:"#fff",fontWeight:"bold",cursor:"pointer"}},"R Save Radius")),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>{be({faceA:Ae[0],faceB:null,cenA:new w(gt.center[0],gt.center[1],gt.center[2]),cenB:null,distance:I,distType:"Inner Diameter",displayLabel:`\u2300 ID ${I.toFixed(3)} mm`}),it(a||`ID${Ot.filter(k=>k.distType==="Inner Diameter").length+1}`),Ce([])},style:{background:"var(--blue)",borderColor:"var(--blue-border)",color:"#fff",fontWeight:"bold",cursor:"pointer"}},"\u2300 Save Inner Dia"),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>{be({faceA:Ae[0],faceB:null,cenA:new w(gt.center[0],gt.center[1],gt.center[2]),cenB:null,distance:I,distType:"Outer Diameter",displayLabel:`\u2300 OD ${I.toFixed(3)} mm`}),it(a||`OD${Ot.filter(k=>k.distType==="Outer Diameter").length+1}`),Ce([])},style:{background:"var(--blue)",borderColor:"var(--blue-border)",color:"#fff",fontWeight:"bold",cursor:"pointer"}},"\u2300 Save Outer Dia"),L>0&&D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>{be({faceA:Ae[0],faceB:null,cenA:new w(gt.center[0],gt.center[1],gt.center[2]),cenB:null,distance:L,distType:"Cylinder Length",displayLabel:`L ${L.toFixed(3)} mm`}),it(a||`L${Ot.filter(k=>k.distType==="Cylinder Length").length+1}`),Ce([])},style:{background:"var(--blue)",borderColor:"var(--blue-border)",color:"#fff",fontWeight:"bold",cursor:"pointer"}},"\u2195 Save Hole Length"))})(),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>{Ce([]),bt([])},style:{marginLeft:Hn?"0":"auto",marginRight:10,background:"var(--bg-hover)",borderColor:"var(--border-mid)",color:"var(--text-primary)",cursor:"pointer"}},"Reset"),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:()=>N(!1),style:{background:"var(--bg-hover)",borderColor:"var(--border-mid)",color:"var(--text-primary)",cursor:"pointer"}},"\u2715 Exit")),Z==="loaded"&&ct&&!Pt&&!f&&D.default.createElement("div",{className:"model3d-base-banner"},D.default.createElement("span",{className:"base-banner-icon"},"\u{1F4CD}"),D.default.createElement("div",{className:"base-banner-text-group"},D.default.createElement("div",{className:"base-banner-title"},"Identify Product Base"),D.default.createElement("div",{className:"base-banner-sub"},"Click any flat surface on the model to align its center to (0,0,0)."))),Z==="loaded"&&Pt&&!f&&D.default.createElement("div",{className:"model3d-plane-dialog"},D.default.createElement("div",{className:"plane-dialog-header"},D.default.createElement("span",{className:"plane-dialog-icon"},"\u{1F4D0}"),D.default.createElement("span",{className:"plane-dialog-title"},"Select Reference Plane")),D.default.createElement("div",{className:"plane-dialog-body"},"Choose which default coordinate plane the selected base should be parallel to (inspired by SOLIDWORKS mates)."),D.default.createElement("div",{className:"plane-dialog-options"},D.default.createElement("button",{className:"plane-option-btn",onClick:()=>b(new w(0,0,-1))},D.default.createElement("span",null,"Top Plane (XY Plane)"),D.default.createElement("span",{className:"plane-axis-badge"},"Z Axis")),D.default.createElement("button",{className:"plane-option-btn",onClick:()=>b(new w(0,-1,0))},D.default.createElement("span",null,"Front Plane (XZ Plane)"),D.default.createElement("span",{className:"plane-axis-badge"},"Y Axis")),D.default.createElement("button",{className:"plane-option-btn",onClick:()=>b(new w(-1,0,0))},D.default.createElement("span",null,"Right Plane (YZ Plane)"),D.default.createElement("span",{className:"plane-axis-badge"},"X Axis")))),Z==="loaded"&&re&&D.default.createElement("div",{className:"model3d-plane-dialog",style:{width:"280px"}},D.default.createElement("div",{className:"plane-dialog-header"},D.default.createElement("span",{className:"plane-dialog-icon"},"\u{1F4CF}"),D.default.createElement("span",{className:"plane-dialog-title"},"Name Dimension")),D.default.createElement("div",{className:"plane-dialog-body",style:{display:"flex",flexDirection:"column",gap:"8px"}},D.default.createElement("div",{style:{fontSize:"11px",color:"#4b5563"}},re.distType==="Angle"||re.distType==="Taper Angle"||re.distType==="Included Angle"?D.default.createElement(D.default.Fragment,null,re.distType,": ",D.default.createElement("strong",null,re.distance.toFixed(2),"\xB0")):D.default.createElement(D.default.Fragment,null,"Measured distance: ",D.default.createElement("strong",null,re.distance.toFixed(3)," mm")," (",re.distType,")")),D.default.createElement("input",{type:"text",value:mt,onChange:I=>it(I.target.value),placeholder:"e.g. Width, Height, M1",style:{width:"100%",padding:"8px 10px",border:"1px solid #d1d5db",borderRadius:"6px",fontSize:"12px",background:"#fff",color:"#1f2937",boxSizing:"border-box"},autoFocus:!0,onKeyDown:I=>{I.key==="Enter"?Y():I.key==="Escape"&&V()}})),D.default.createElement("div",{className:"plane-dialog-footer",style:{display:"flex",gap:"8px",justifyContent:"flex-end",marginTop:"8px"}},D.default.createElement("button",{className:"plane-dialog-cancel",onClick:V},"Cancel"),D.default.createElement("button",{style:{padding:"6px 12px",background:"var(--blue, #3b82f6)",border:"none",borderRadius:"6px",color:"#fff",fontSize:"11px",fontWeight:"600",cursor:"pointer"},onClick:Y},"Save"))),(ge||ae)&&D.default.createElement("div",{style:{position:"absolute",bottom:"46px",left:"12px",display:"flex",gap:"4px",background:"rgba(15, 23, 42, 0.85)",padding:"4px",borderRadius:"8px",backdropFilter:"blur(8px)",border:"1px solid rgba(255, 255, 255, 0.15)",zIndex:100}},[{id:"vertex",icon:"\u26AB",keyHint:"1"},{id:"edge",icon:"\u2571",keyHint:"2"},{id:"face",icon:"\u2B1C",keyHint:"3"},{id:"angle",icon:"\u2220",keyHint:"4"}].map(I=>D.default.createElement("button",{key:I.id,"aria-label":I.id,onClick:()=>{Ce([]),N(!0),Ht(I.id)},style:{background:Ze===I.id?"var(--blue, #3b82f6)":"transparent",border:"none",color:"#fff",padding:"6px 12px",borderRadius:"6px",fontSize:"11px",fontWeight:"600",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",transition:"all 0.2s ease",boxShadow:Ze===I.id?"0 2px 4px rgba(0, 0, 0, 0.2)":"none"},title:`Switch to ${I.id} selection (Hotkey: ${I.keyHint})`},D.default.createElement("span",null,I.icon),D.default.createElement("span",{style:{textTransform:"capitalize"}},I.id),D.default.createElement("span",{style:{fontSize:"9px",opacity:.5,marginLeft:"2px",padding:"1px 3px",background:"rgba(255,255,255,0.15)",borderRadius:"3px"}},I.keyHint)))),D.default.createElement("div",{ref:p,className:"model3d-canvas"}),D.default.createElement("canvas",{ref:v,className:`model3d-overlay-canvas${K&&qe==="draw"||ct||ge?" active":""}${K&&qe==="align"?" align-mode":""}${ae?" face-meas-mode":""}`,onMouseDown:st,onMouseMove:ft,onMouseUp:vt,onMouseLeave:()=>{x.current.active=!1,Zs()},onContextMenu:No}),K&&D.default.createElement("div",{className:"model3d-annotation-bar"},D.default.createElement("div",{className:"model3d-datum-row"},D.default.createElement("span",{className:"model3d-datum-label"},"DATUM"),z?D.default.createElement(D.default.Fragment,null,D.default.createElement("span",{className:"model3d-datum-set-label"},"\u25BD ",z.label),D.default.createElement("button",{className:`model3d-datum-lock-btn${tt?" locked":""}`,onClick:()=>St(I=>!I),title:tt?"Unlock \u2014 free rotate":"Lock \u2014 spring back to datum"},tt?"\u{1F512} Locked":"\u{1F513} Unlocked"),D.default.createElement("button",{className:"model3d-datum-clear-btn",onClick:Ya},"\xD7 Clear"),tt&&D.default.createElement("span",{className:`model3d-datum-align-badge${Ke?" aligned":""}`},Ke?"\u2713 Aligned":"\u21BA Rotate to align\u2026")):D.default.createElement(D.default.Fragment,null,D.default.createElement("button",{className:`model3d-datum-snap-btn${qe==="align"?" picking":""}`,onClick:()=>Je(I=>I==="align"?"draw":"align"),title:"Click any face on the model to align view to it"},qe==="align"?"\u2295 Click a face\u2026":"\u2295 Pick Face"),D.default.createElement("span",{className:"model3d-datum-sep"},"or"),(()=>{let I=y.current?.transform?.alignQuaternion;return k_(i,I).map(L=>D.default.createElement("button",{key:L.id,className:"model3d-datum-snap-btn",onClick:()=>Lt(L)},L.label))})())),D.default.createElement("div",{className:"model3d-anno-top-row"},D.default.createElement("div",{className:"model3d-mode-toggle"},D.default.createElement("button",{className:`model3d-mode-btn${qe==="draw"?" active":""}`,onClick:()=>Je("draw"),title:"Draw bounding boxes"},"\u270F Draw"),D.default.createElement("button",{className:`model3d-mode-btn${qe==="rotate"?" active":""}`,onClick:()=>Je("rotate"),title:"Drag to rotate \u2014 releases spring back to datum"},"\u21BA Rotate")),qe==="draw"&&D.default.createElement("div",{className:"model3d-palette"},Va.map(I=>D.default.createElement("button",{key:I.id,className:`model3d-palette-btn${wt===I.id?" active":""}`,style:{"--ft-color":I.color},onClick:()=>Rt(I.id),title:I.id},D.default.createElement("span",null,I.icon),D.default.createElement("span",null,I.id)))),D.default.createElement("button",{className:"model3d-anno-done",onClick:()=>{ze(!1),Je("draw")}},"\u2713 Done",Qe.length>0?` (${Qe.length})`:"")),D.default.createElement("div",{className:"model3d-anno-bottom-row"},Qe.length===0?D.default.createElement("span",{className:"model3d-bbox-hint"},qe==="align"?"\u2295 Click any face on the model to align view perfectly to it":tt&&z&&!Ke?"\u21BA Rotate the part \u2014 snaps back to datum on release":qe==="draw"?"Click-drag to draw a box \xB7 Right-click to delete":"Drag to rotate \xB7 releases to datum"):D.default.createElement("div",{className:"model3d-anno-chips-row"},Qe.map((I,L)=>{let k=Va.find(B=>B.id===I.type);return D.default.createElement("span",{key:I.id,className:"model3d-anno-chip",style:{borderColor:k?.color,color:k?.color}},k?.icon," ",I.type," \xB7 ",L+1,D.default.createElement("button",{className:"model3d-anno-chip-del",onClick:()=>At(I.id),title:"Delete"},"\xD7"))}),D.default.createElement("span",{className:"model3d-bbox-hint",style:{marginLeft:6}},"Right-click box to delete")))),Z==="loaded"&&n.length>0&&!K&&D.default.createElement("div",{className:"model3d-feature-count"},"\u25CE ",n.length," feature",n.length>1?"s":""," detected"),Z==="loaded"&&!K&&S&&Qe.length>0&&D.default.createElement("div",{className:"model3d-anno-list"},Qe.map((I,L)=>{let k=Va.find(B=>B.id===I.type);return D.default.createElement("span",{key:I.id,className:"model3d-anno-chip",style:{borderColor:k?.color,color:k?.color}},k?.icon," ",I.type," \xB7 ",L+1,D.default.createElement("button",{className:"model3d-anno-chip-del",onClick:()=>At(I.id),title:"Remove"},"\xD7"))})),Z==="empty"&&D.default.createElement("div",{className:"model3d-overlay"},D.default.createElement("div",{className:"model3d-placeholder-icon"},"\u2B21"),D.default.createElement("div",{className:"model3d-placeholder-text"},"No model loaded"),D.default.createElement("div",{className:"model3d-placeholder-sub"},"Load .stp or .stl to preview")),Z==="loading"&&D.default.createElement("div",{className:"model3d-overlay"},D.default.createElement("div",{className:"model3d-loading-icon"},"\u2B21"),D.default.createElement("div",{className:"model3d-placeholder-text"},"Loading model\u2026")),Z==="loaded"&&!K&&D.default.createElement("div",{className:"model3d-status-bar"},D.default.createElement("span",{className:"model3d-status-text model3d-ok"},"\u2713 ",Zt.find(I=>I.id===me)?.label," \xB7 Drag to rotate \xB7 Scroll to zoom")),Z==="error"&&D.default.createElement("div",{className:"model3d-overlay"},D.default.createElement("div",{className:"model3d-placeholder-icon",style:{color:"var(--red)"}},"\u2715"),D.default.createElement("div",{className:"model3d-placeholder-text"},"Failed to load model")),Z==="loaded"&&D.default.createElement("canvas",{ref:m,className:"model3d-viewcube",width:100,height:100,onClick:zr,onMouseMove:uc,onMouseLeave:()=>{M.current=null},title:"Click a face, edge, or corner to snap view"}),Z==="loaded"&&!K&&D.default.createElement("button",{className:"model3d-fs-btn",onClick:()=>xe(I=>!I),title:ue?"Exit fullscreen (Esc)":"Fullscreen"},ue?"\u2715":"\u2922")))}var Io=t=>document.getElementById(t),z2=(0,Y_.createRoot)(Io("viewer")),Lo,tg=0;async function Yh(t){let e=++tg;Lo?.terminate();let n=t?.name||"M14 bolt.step",i=n.split(".").pop().toLowerCase();Io("status").textContent="Opening "+n+"\u2026";let r=s=>{e===tg&&(Io("status").textContent=s,Lo?.terminate())};try{if(!["stl","stp","step"].includes(i)||t?.size>25e6)throw Error("Choose an STL or STEP under 25 MB.");let s=t||await fetch("assets/play/bolt.step");if(s.ok===!1)throw Error("Sample unavailable. Open your own model.");let o=await s.arrayBuffer();if(e!==tg)return;Lo=new Worker("assets/play/parse.js"),Lo.onerror=()=>r("Unable to open model. Try another file."),Lo.onmessage=({data:a})=>{if(a.error)return r(a.error);Lo.terminate(),Io("status").textContent="",Io("part").textContent=n+"  \xB7  "+a.size.map(l=>+l.toFixed(3)).join(" \xD7 ")+" mm",z2.render(X_.default.createElement(eg,{key:e,model:{name:n,ext:i,path:n,data:a}}))},Lo.postMessage({bytes:o,ext:i},[o])}catch(s){r(s.message)}}Io("file").onchange=t=>{t.target.files.length&&Yh(t.target.files[0]),t.target.value=""};Io("sample").onclick=()=>Yh();document.ondragover=t=>t.preventDefault();document.ondrop=t=>{t.preventDefault(),t.dataTransfer.files[0]&&Yh(t.dataTransfer.files[0])};Yh();})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
